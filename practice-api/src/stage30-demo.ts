import { equal, deepStrictEqual } from 'node:assert/strict';
import { fixture, sampleDraft, sampleKey } from './fixture.js';

let calls = 0;
let available = true;
const env = await fixture({
  availability: async () => { calls++; if (!available) throw new Error('fixture stopped'); return {available:true}; },
  timeoutMs:100, limit:{max:10,windowMs:1000,capacity:10},
});
try {
  const headers = {authorization:`Bearer ${await env.token('student')}`,'idempotency-key':sampleKey};
  const create = (payload = sampleDraft, key = sampleKey) => env.app.inject({
    method:'POST',url:'/orders',headers:{...headers,'idempotency-key':key},payload,
  });
  const first = await create();
  const replay = await create();
  const changed = await create({...sampleDraft,items:[{sku:'NOTEBOOK',quantity:3}]});
  available = false;
  const stopped = await create(sampleDraft,'22222222-2222-4222-8222-222222222222');
  const committed = await create();
  deepStrictEqual([first.statusCode,replay.statusCode,changed.statusCode,stopped.statusCode,committed.statusCode], [201,200,409,503,200]);
  deepStrictEqual(first.json(),replay.json());
  deepStrictEqual(first.json(),committed.json());
  equal(calls,2);
  const count = await env.store.db.query('SELECT count(*)::int AS n FROM orders');
  deepStrictEqual(count.rows,[{n:1}]);
  console.log('Stage30 fixture: create 201; replay 200; changed input 409; stopped dependency/new key 503; committed replay 200; one order; two dependency calls.');
} finally { await env.close(); }
