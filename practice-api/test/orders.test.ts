import { deepStrictEqual, equal, match, rejects } from 'node:assert/strict';
import { test } from 'node:test';
import { fixture, sampleDraft, sampleKey } from '../src/fixture.js';
import { draftSchema } from '../src/validation.js';

async function setup(t: {after: (fn: () => Promise<void>) => void}) {
  const env = await fixture();
  t.after(() => env.close());
  const alice = {authorization:`Bearer ${await env.token('alice')}`,'idempotency-key':sampleKey};
  const bob = {authorization:`Bearer ${await env.token('bob')}`,'idempotency-key':sampleKey};
  const create = (payload: object = sampleDraft, headers = alice) => env.app.inject({method:'POST',url:'/orders',headers,payload});
  return {...env,alice,bob,create};
}

test('unit: strict draft schema trims SKU and rejects wrong types, extras and duplicates', () => {
  equal(draftSchema.parse(sampleDraft).items[0]?.sku, 'NOTEBOOK');
  for (const items of [[], [{sku:'X',quantity:0}], [{sku:'X',quantity:'2'}],
    [{sku:'X',quantity:1,price:2}], [{sku:' X ',quantity:2},{sku:'X',quantity:3}]]) {
    equal(draftSchema.safeParse({...sampleDraft,items}).success,false);
  }
});

test('contract: validation is read-only; invalid JSON and invalid body do not persist orders', async t => {
  const {app,alice,store,create} = await setup(t);
  const validate = await app.inject({method:'POST',url:'/orders/validate',headers:alice,payload:sampleDraft});
  equal(validate.statusCode,200);
  equal(validate.json().order.items[0].sku,'NOTEBOOK');
  const invalid = await create({...sampleDraft,items:[]});
  equal(invalid.statusCode,400);
  match(String(invalid.headers['content-type']),/^application\/problem\+json/);
  deepStrictEqual(invalid.json(),{type:'urn:orders:problem:400',status:400,title:'Invalid request payload or key',detail:'Invalid request payload or key'});
  const malformed = await app.inject({method:'POST',url:'/orders',headers:{...alice,'content-type':'application/json'},payload:'{'});
  equal(malformed.statusCode,400);
  const oversized = await app.inject({method:'POST',url:'/orders',headers:alice,payload:{text:'x'.repeat(17000)}});
  equal(oversized.statusCode,413);
  deepStrictEqual((await store.db.query('SELECT count(*)::int AS n FROM orders')).rows,[{n:0}]);
});

test('integration: simultaneous identical creates persist once; conflicts and owner scope hold', async t => {
  const {app,alice,bob,store,create} = await setup(t);
  const [first,replay] = await Promise.all([create(),create()]);
  equal(first.statusCode,201);
  equal(replay.statusCode,201);
  deepStrictEqual(replay.json(),first.json());
  deepStrictEqual((await store.db.query('SELECT sku, quantity FROM order_items ORDER BY sku')).rows,
    [{sku:'NOTEBOOK',quantity:2},{sku:'PENCIL',quantity:3}]);
  equal((await create({...sampleDraft,items:[{sku:'NOTEBOOK',quantity:3}]})).statusCode,409);
  const url = `/orders/${first.json().id}`;
  equal((await app.inject({method:'GET',url,headers:bob})).statusCode,404);
  equal((await app.inject({method:'PATCH',url,headers:bob,payload:{status:'confirmed',expectedVersion:1}})).statusCode,404);
  deepStrictEqual((await app.inject({method:'GET',url:'/orders',headers:bob})).json(),{data:[]});
  equal((await create(sampleDraft,bob)).statusCode,201);
  const query = await app.inject({method:'GET',url:'/orders?status=pending&limit=1',headers:alice});
  deepStrictEqual(query.json(),{data:[first.json()]});
  for (const suffix of ['limit=2&limit=3','limit=51','customerId=anything']) {
    equal((await app.inject({method:'GET',url:`/orders?${suffix}`,headers:alice})).statusCode,400);
  }
});

test('integration: item constraint failure rolls back parent, items and key', async t => {
  const {store} = await setup(t);
  const draft = draftSchema.parse(sampleDraft);
  // Exercise the DB integrity boundary directly, bypassing the API only in this disposable fixture.
  await rejects(store.create('alice',sampleKey,{...draft,items:[{sku:'OK',quantity:1},{sku:'INVALID',quantity:0}]}),{code:'23514'});
  for (const query of ['SELECT * FROM orders','SELECT * FROM order_items','SELECT * FROM order_requests']) {
    deepStrictEqual((await store.db.query(query)).rows,[]);
  }
  equal((await store.create('alice',sampleKey,draft)).version,1);
});

test('contract: verified identity and optimistic update', async t => {
  const {app,alice,create,token} = await setup(t);
  const url = `/orders/${(await create()).json().id}`;
  equal((await app.inject({method:'GET',url})).statusCode,401);
  for (const jwt of [await token('alice',{aud:'wrong-audience'}),await token('alice',{expiry:'-1m'})]) {
    const response = await app.inject({method:'GET',url,headers:{authorization:`Bearer ${jwt}`}});
    equal(response.statusCode,401);
    equal(response.headers['www-authenticate'],'Bearer');
  }
  const patch = () => app.inject({method:'PATCH',url,headers:alice,payload:{status:'confirmed',expectedVersion:1}});
  const parallel = await Promise.all([patch(),patch()]);
  deepStrictEqual(parallel.map(result => result.statusCode).sort(),[200,409]);
  const order = (await app.inject({method:'GET',url,headers:alice})).json();
  equal(order.version,2);
  equal(order.status,'confirmed');
  equal((await create()).json().version,1); // replay original response, not a fresh read
});

test('operations: liveness remains independent of readiness', async t => {
  const {app,store} = await setup(t);
  equal((await app.inject('/ready')).statusCode,200);
  t.mock.method(store,'ready',async () => { throw new Error('fixture dependency unavailable'); });
  equal((await app.inject('/health')).statusCode,200);
  const ready = await app.inject('/ready');
  equal(ready.statusCode,503);
  deepStrictEqual(ready.json(),{status:'unavailable'});
});
