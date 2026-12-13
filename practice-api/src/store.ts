import { PGlite } from '@electric-sql/pglite';
import { readFile } from 'node:fs/promises';
import { createHash, randomUUID } from 'node:crypto';
import { Problem, type Draft, type Patch } from './validation.js';
export type Order = { id: string; customerId: string; status: 'pending' | 'confirmed'; version: number };
export class Store {
  private constructor(readonly db: PGlite) {}
  static async create(snapshot?: Blob) {
    const db = new PGlite(snapshot ? {loadDataDir:snapshot} : undefined); // in-memory, no filesystem or network DB
    try {
      await db.exec(await readFile(new URL('./schema.sql', import.meta.url), 'utf8'));
      return new Store(db);
    } catch (error) {
      await db.close().catch(() => {});
      throw error;
    }
  }
  async ready() { await this.db.query('SELECT 1'); }
  async snapshot() { return this.db.dumpDataDir(); }
  async close() { await this.db.close(); }
  async create(owner: string, key: string, input: Draft): Promise<Order> {
    return (await this.createResult(owner, key, input)).order;
  }
  async createResult(owner: string, key: string, input: Draft, beforeWrite?: () => Promise<void>) {

    const hash = createHash('sha256').update(JSON.stringify(input)).digest('hex');
    return this.db.transaction(async tx => {
      // The bounded in-process probe holds the embedded transaction here so a
      // competing request cannot probe or write before the replay decision.
      // Do not copy this locking choice into a service that performs network I/O.
      const old = await tx.query<{request_hash: string; response: Order}>(
        'SELECT request_hash, response FROM order_requests WHERE owner_id=$1 AND request_key=$2', [owner, key]);
      if (old.rows[0]) {
        if (old.rows[0].request_hash !== hash) throw new Problem(409, 'Idempotency conflict');
        return {order:old.rows[0].response, replayed:true};
      }
      if (beforeWrite) await beforeWrite();
      const order: Order = {id: randomUUID(), customerId: input.customerId, status: 'pending', version: 1};
      await tx.query('INSERT INTO orders(id,owner_id,customer_id) VALUES($1,$2,$3)', [order.id, owner, input.customerId]);
      for (const item of input.items) {
        await tx.query('INSERT INTO order_items(order_id,sku,quantity) VALUES($1,$2,$3)', [order.id,item.sku,item.quantity]);
      }
      await tx.query('INSERT INTO order_requests(owner_id,request_key,request_hash,response) VALUES($1,$2,$3,$4::jsonb)',
        [owner,key,hash,JSON.stringify(order)]);
      return {order,replayed:false};
    });
  }
  async get(owner: string, id: string): Promise<Order> {
    const rows = await this.db.query<Order>(
      'SELECT id, customer_id AS "customerId", status, version FROM orders WHERE id=$1 AND owner_id=$2', [id,owner]);
    if (!rows.rows[0]) throw new Problem(404, 'Order not found');
    return rows.rows[0];
  }
  async list(owner: string, limit: number, status?: string) {
    const rows = await this.db.query<Order>(
      `SELECT id, customer_id AS "customerId", status, version FROM orders
       WHERE owner_id=$1 AND ($2::text IS NULL OR status=$2)
       ORDER BY created_at DESC, id DESC LIMIT $3`, [owner,status ?? null,limit]);
    return {data: rows.rows};
  }
  async patch(owner: string, id: string, patch: Patch): Promise<Order> {
    const rows = await this.db.query<Order>(
      `UPDATE orders SET status=$1,version=version+1 WHERE id=$2 AND owner_id=$3 AND version=$4
       RETURNING id,customer_id AS "customerId",status,version`, [patch.status,id,owner,patch.expectedVersion]);
    if (!rows.rows[0]) {
      await this.get(owner,id);
      throw new Problem(409,'Order version conflict');
    }
    return rows.rows[0];
  }
}
