import { generateKeyPair, SignJWT } from 'jose';
import { buildApp, audience, issuer } from './app.js';
import type { ReliabilityOptions } from './reliability.js';
import { Store } from './store.js';

export const sampleDraft = {
  customerId: '550e8400-e29b-41d4-a716-446655440000',
  items: [{sku:'  NOTEBOOK  ',quantity:2},{sku:'PENCIL',quantity:3}],
};
export const sampleKey = '11111111-1111-4111-8111-111111111111';

export async function fixture(reliability?: ReliabilityOptions) {
  const {publicKey,privateKey} = await generateKeyPair('RS256');
  const store = await Store.create();
  const app = buildApp(store,publicKey,reliability);
  const token = (subject: string, options: {aud?:string; expiry?:string} = {}) => new SignJWT({})
    .setProtectedHeader({alg:'RS256'}).setIssuer(issuer).setAudience(options.aud ?? audience)
    .setSubject(subject).setExpirationTime(options.expiry ?? '5m').sign(privateKey);
  return {app,store,token,async close() { try {await app.close();} finally {await store.close();} }};
}
