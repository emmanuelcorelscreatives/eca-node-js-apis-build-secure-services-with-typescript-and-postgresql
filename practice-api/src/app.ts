import Fastify from 'fastify';
import { jwtVerify } from 'jose';
import { draftSchema, patchSchema, listSchema, uuidSchema, Problem } from './validation.js';
import { checkAvailability, CreateLimiter, validateReliability, type ReliabilityOptions } from './reliability.js';
import type { Store } from './store.js';
export const issuer = 'urn:course:orders';
export const audience = 'orders-api';
export function buildApp(store: Store, publicKey: CryptoKey, reliability?: ReliabilityOptions) {
  if (reliability) validateReliability(reliability);
  const limiter = reliability ? new CreateLimiter(reliability.limit.max, reliability.limit.windowMs,
    reliability.limit.capacity, reliability.limit.now ?? Date.now) : undefined;
  const app = Fastify({logger: false, bodyLimit: 16384});
  app.setErrorHandler((error, _req, reply) => {
    const code = error instanceof Error && 'code' in error ? error.code : undefined;
    const status = error instanceof Problem ? error.status :
      code === 'FST_ERR_CTP_INVALID_JSON_BODY' || code === 'FST_ERR_CTP_EMPTY_JSON_BODY' ? 400 :
      code === 'FST_ERR_CTP_BODY_TOO_LARGE' ? 413 :
      code === 'FST_ERR_CTP_INVALID_MEDIA_TYPE' ? 415 : 500;
    const title = error instanceof Problem ? error.title : status === 400 ? 'Invalid JSON' :
      status === 413 ? 'Payload too large' : status === 415 ? 'Unsupported media type' : 'Internal error';
    if (status === 401) reply.header('WWW-Authenticate', 'Bearer');
    reply.code(status).type('application/problem+json').send({
      type: `urn:orders:problem:${status}`, title, status, detail: title,
    });
  });
  app.setNotFoundHandler(async () => { throw new Problem(404, 'Route not found'); });
  app.get('/health', async () => ({status: 'ok'}));
  app.get('/ready', async (_req, reply) => {
    try { await store.ready(); return {status:'ready'}; }
    catch { return reply.code(503).send({status:'unavailable'}); }
  });
  app.register(async routes => {
    routes.decorateRequest('subject', '');
    routes.addHook('onRequest', async req => {
      const match = /^Bearer ([A-Za-z0-9._~-]{1,8192})$/.exec(req.headers.authorization ?? '');
      if (!match?.[1]) throw new Problem(401, 'Unauthorized');
      try {
        const { payload } = await jwtVerify(match[1], publicKey, {
          issuer, audience, algorithms:['RS256'], requiredClaims:['exp','sub'],
        });
        if (typeof payload.sub !== 'string' || !payload.sub) throw new Error('Missing subject');
        req.subject = payload.sub;
      } catch { throw new Problem(401, 'Unauthorized'); }
    });
    routes.post('/orders/validate', async req => {
      const parsed = draftSchema.safeParse(req.body);
      if (!parsed.success) throw new Problem(400,'Invalid request payload');
      return {valid:true, order:parsed.data};
    });
    routes.post('/orders', async (req, reply) => {
      limiter?.admit(req.subject);
      const parsed = draftSchema.safeParse(req.body);
      const key = uuidSchema.safeParse(req.headers['idempotency-key']);
      if (!parsed.success || !key.success) throw new Problem(400,'Invalid request payload or key');
      const result = await store.createResult(req.subject,key.data,parsed.data,
        reliability ? async () => {
          if (!await checkAvailability(reliability.availability, parsed.data.items, reliability.timeoutMs)) {
            throw new Problem(409, 'Order unavailable');
          }
        } : undefined);
      return reply.code(reliability && result.replayed ? 200 : 201).send(result.order);
    });
    routes.get('/orders', async req => {
      const parsed = listSchema.safeParse(req.query);
      if (!parsed.success) throw new Problem(400,'Invalid query');
      return store.list(req.subject,parsed.data.limit,parsed.data.status);
    });
    routes.get<{Params:{id:string}}>('/orders/:id', async req => {
      if (!uuidSchema.safeParse(req.params.id).success) throw new Problem(400,'Invalid order ID');
      return store.get(req.subject,req.params.id);
    });
    routes.patch<{Params:{id:string}}>('/orders/:id', async req => {
      const parsed = patchSchema.safeParse(req.body);
      if (!uuidSchema.safeParse(req.params.id).success || !parsed.success) throw new Problem(400,'Invalid patch');
      return store.patch(req.subject,req.params.id,parsed.data);
    });
  });
  return app; // Never listens; caller uses injection. No production configuration.
}
declare module 'fastify' { interface FastifyRequest {subject: string} }
