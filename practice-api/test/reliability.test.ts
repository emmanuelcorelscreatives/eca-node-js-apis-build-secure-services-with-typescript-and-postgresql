import { test } from 'node:test';
import { equal, deepStrictEqual, rejects } from 'node:assert/strict';
import { fixture, sampleDraft, sampleKey } from '../src/fixture.js';
import { checkAvailability, CreateLimiter, validateReliability } from '../src/reliability.js';
import { Store } from '../src/store.js';

test('stage30: timeout, invalid result, not available, and fixed-window functional limits', async () => {
  let aborted = false;
  await rejects(checkAvailability(async (_items,signal) => {
    signal.addEventListener('abort',()=>{aborted=true;});
    return new Promise(()=>{});
  },sampleDraft.items,10),{status:503});
  equal(aborted,true);
  for (const result of [null,{}, {available:'yes'}]) {
    await rejects(checkAvailability(async()=>result,sampleDraft.items,100),{status:503});
  }
  equal(await checkAvailability(async()=>({available:false}),sampleDraft.items,100),false);
  let clock = 0;
  const limit = new CreateLimiter(2,100,1,()=>clock);
  limit.admit('alice');limit.admit('alice');
  await rejects(async()=>limit.admit('alice'),{status:429});
  await rejects(async()=>limit.admit('bob'),{status:503});
  clock = 100;
  limit.admit('bob');
  await rejects(async()=>validateReliability({availability:async()=>({available:true}),timeoutMs:0,
    limit:{max:1,windowMs:100,capacity:2}}));
});

test('stage30: availability before writes, full normalized fingerprint, replay before dependency', async t => {
  let calls = 0;
  let state: 'ok'|'stopped'|'not-available'|'timeout' = 'ok';
  let clock = 0;
  const env = await fixture({availability:async()=>{
    calls++;
    if (state==='stopped') throw new Error('fixture detail must not be exposed');
    if (state==='timeout') return new Promise(()=>{});
    return {available:state==='ok'};
  },timeoutMs:10,limit:{max:20,windowMs:100,capacity:2,now:()=>clock}});
  t.after(()=>env.close());
  const headers = {authorization:`Bearer ${await env.token('alice')}`,'idempotency-key':sampleKey};
  const create = (payload = sampleDraft, key=sampleKey) => env.app.inject({method:'POST',url:'/orders',headers:{...headers,'idempotency-key':key},payload});
  const first = await create();equal(first.statusCode,201);
  equal((await create({...sampleDraft,items:sampleDraft.items.map(i=>({...i,sku:i.sku.trim()}))})).statusCode,200);
  equal((await create({...sampleDraft,customerId:'650e8400-e29b-41d4-a716-446655440000'})).statusCode,409);
  equal(calls,1);
  const fresh = '22222222-2222-4222-8222-222222222222';
  for (const [next,status] of [['stopped',503],['not-available',409],['timeout',503]] as const) {
    state=next;
    const response = await create(sampleDraft,fresh);equal(response.statusCode,status);
    equal(response.body.includes('fixture detail'),false);
    deepStrictEqual((await env.store.db.query('SELECT count(*)::int AS n FROM order_requests')).rows,[{n:1}]);
    deepStrictEqual((await env.store.db.query('SELECT count(*)::int AS n FROM orders')).rows,[{n:1}]);
    const replay = await create();equal(replay.statusCode,200);deepStrictEqual(replay.json(),first.json());
  }
  state='ok';
  equal((await create(sampleDraft,fresh)).statusCode,201); // failed key was not consumed
  // Functional limit: bounded requests, not a load or abuse experiment.
  clock=100;
  for(let i=0;i<20;i++) equal((await create()).statusCode,200);
  const before=calls;
  equal((await create()).statusCode,429);equal(calls,before);
  clock=200;
  equal((await create()).statusCode,200);
});

test('capstone: separate in-memory snapshot restore preserves rows, ownership and replay receipts', async t => {
  const source = await Store.create();
  t.after(()=>source.close());
  const input={...sampleDraft,items:sampleDraft.items.map(item=>({...item,sku:item.sku.trim()}))};
  const original = await source.create('alice',sampleKey,input);
  const snapshot = await source.snapshot();
  const restored = await Store.create(snapshot);
  t.after(()=>restored.close());
  deepStrictEqual(await restored.get('alice',original.id),original);
  await rejects(restored.get('bob',original.id),{status:404});
  const replay = await restored.createResult('alice',sampleKey,input,async()=>{throw new Error('must not call dependency');});
  equal(replay.replayed,true);deepStrictEqual(replay.order,original);
  await restored.patch('alice',original.id,{status:'confirmed',expectedVersion:1});
  equal((await restored.get('alice',original.id)).version,2);
  equal((await source.get('alice',original.id)).version,1);
  deepStrictEqual((await restored.db.query('SELECT sku,quantity FROM order_items ORDER BY sku')).rows,
    [{sku:'NOTEBOOK',quantity:2},{sku:'PENCIL',quantity:3}]);
});
