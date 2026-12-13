import { deepStrictEqual, equal } from 'node:assert/strict';
import { fixture, sampleDraft, sampleKey } from './fixture.js';

const env = await fixture();
try {
  const authorization = `Bearer ${await env.token('student-alice')}`;
  const headers = {authorization,'idempotency-key':sampleKey};
  const ready = await env.app.inject({method:'GET',url:'/ready'});
  const validate = await env.app.inject({method:'POST',url:'/orders/validate',headers,payload:sampleDraft});
  const create = () => env.app.inject({method:'POST',url:'/orders',headers,payload:sampleDraft});
  const first = await create();
  const replay = await create();
  const read = await env.app.inject({method:'GET',url:`/orders/${first.json().id}`,headers});
  deepStrictEqual([ready.statusCode,validate.statusCode,first.statusCode,replay.statusCode,read.statusCode], [200,200,201,201,200]);
  equal(validate.json().order.items[0].sku, 'NOTEBOOK');
  deepStrictEqual(first.json(), replay.json());
  deepStrictEqual(first.json(), read.json());
  console.log('Readiness 200; draft validation 200 (NOTEBOOK); create/replay 201/201 with same order; read 200.');
} finally { await env.close(); }
