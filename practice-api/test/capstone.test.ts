import { test } from 'node:test';
import { equal, deepStrictEqual } from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import Ajv2020 from 'ajv/dist/2020.js';
import { fixture, sampleDraft, sampleKey } from '../src/fixture.js';

test('capstone: documented workflow and all operation responses match companion OpenAPI', async t => {
  const spec = JSON.parse(await readFile(new URL('../openapi.json',import.meta.url),'utf8'));
  const ajv = new Ajv2020.default({strict:true});
  ajv.addFormat('uuid',/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i);
  // Extract the OpenAPI schemas into a JSON Schema $defs document; keep
  // strict keyword checking instead of treating OpenAPI metadata as schemas.
  const defs = JSON.parse(JSON.stringify(spec.components.schemas).replaceAll('#/components/schemas/', '#/$defs/'));
  ajv.addSchema({$id:'urn:course:companion', $defs:defs});
  const env = await fixture();
  t.after(() => env.close());
  const alice = {authorization:`Bearer ${await env.token('alice')}`,'idempotency-key':sampleKey};
  const bob = {authorization:`Bearer ${await env.token('bob')}`};
  const seen = new Set<string>();
  async function check(path: string, method: 'GET'|'POST'|'PATCH', status: number, headers = {}, payload?: object, id?:string) {
    const response = await env.app.inject({method,url:id ? path.replace('{id}',id):path,headers,payload});
    equal(response.statusCode,status);
    const contract = spec.paths[path][method.toLowerCase()];
    const media = status >= 400 ? 'application/problem+json':'application/json';
    equal(String(response.headers['content-type']).split(';')[0],media);
    const schema = contract.responses[status].content[media].schema;
    const validate = ajv.compile({$ref:`urn:course:companion${schema.$ref.replace('#/components/schemas/', '#/$defs/')}`});
    equal(validate(response.json()),true,JSON.stringify(validate.errors));
    seen.add(`${method} ${path}`);
    return response.json();
  }
  await check('/health','GET',200);
  await check('/ready','GET',200);
  await check('/orders/validate','POST',200,alice,sampleDraft);
  const order = await check('/orders','POST',201,alice,sampleDraft);
  deepStrictEqual(await check('/orders','POST',201,alice,sampleDraft),order);
  await check('/orders','POST',409,alice,{...sampleDraft,items:[{sku:'NEW',quantity:1}]});
  await check('/orders','POST',400,alice,{...sampleDraft,items:[]});
  await check('/orders','GET',200,alice);
  await check('/orders/{id}','GET',200,alice,undefined,order.id);
  await check('/orders/{id}','GET',401,{},undefined,order.id);
  await check('/orders/{id}','GET',404,bob,undefined,order.id);
  await check('/orders/{id}','PATCH',404,bob,{status:'confirmed',expectedVersion:1},order.id);
  const before = await check('/orders/{id}','GET',200,alice,undefined,order.id);
  equal(before.version,1);
  await check('/orders/{id}','PATCH',200,alice,{status:'confirmed',expectedVersion:1},order.id);
  await check('/orders/{id}','PATCH',409,alice,{status:'confirmed',expectedVersion:1},order.id);
  const expected = Object.entries(spec.paths).flatMap(([path, ops])=>Object.keys(ops as object).map(method=>`${method.toUpperCase()} ${path}`));
  deepStrictEqual([...seen].sort(),expected.sort());
});
