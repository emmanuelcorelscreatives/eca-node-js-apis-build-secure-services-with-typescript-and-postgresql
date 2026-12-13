import { test } from 'node:test';
import { equal, deepStrictEqual } from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import Ajv2020 from 'ajv/dist/2020.js';
import { fixture, sampleDraft, sampleKey } from '../src/fixture.js';

test('stage30: profile contract covers created, replay, conflict, unavailable and admission responses', async t => {
  const spec = JSON.parse(await readFile(new URL('../openapi-stage30.json',import.meta.url),'utf8'));
  const ajv = new Ajv2020.default({strict:true});
  ajv.addFormat('uuid',/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i);
  const defs=JSON.parse(JSON.stringify(spec.components.schemas).replaceAll('#/components/schemas/','#/$defs/'));
  ajv.addSchema({$id:'urn:course:stage30',$defs:defs});
  let stopped=false;
  let now=0;
  const env=await fixture({availability:async()=>{
    if(stopped) throw new Error('synthetic unavailable');
    return {available:true};
  },timeoutMs:100,limit:{max:5,windowMs:100,capacity:1,now:()=>now}});
  t.after(()=>env.close());
  const headers={authorization:`Bearer ${await env.token('alice')}`,'idempotency-key':sampleKey};
  async function create(status:number,key=sampleKey,payload=sampleDraft) {
    const response=await env.app.inject({method:'POST',url:'/orders',headers:{...headers,'idempotency-key':key},payload});
    equal(response.statusCode,status);
    const media=status>=400?'application/problem+json':'application/json';
    equal(String(response.headers['content-type']).split(';')[0],media);
    const ref=spec.paths['/orders'].post.responses[status].content[media].schema.$ref;
    const validate=ajv.compile({$ref:`urn:course:stage30${ref.replace('#/components/schemas/','#/$defs/')}`});
    equal(validate(response.json()),true,JSON.stringify(validate.errors));
    return response.json();
  }
  const first=await create(201);
  deepStrictEqual(await create(200),first);
  await create(409,sampleKey,{...sampleDraft,customerId:'650e8400-e29b-41d4-a716-446655440000'});
  stopped=true;
  await create(503,'22222222-2222-4222-8222-222222222222');
  deepStrictEqual(await create(200),first);
  await create(429);
  now=100;
  deepStrictEqual(await create(200),first);
});
