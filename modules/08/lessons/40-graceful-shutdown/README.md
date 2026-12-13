# 40. Graceful shutdown

[Course index](../../../../README.md)

## Learning objective

Drain in-flight work and close database connections during shutdown.

## Materials

- [Local shutdown demonstration](resources/01-Local-shutdown-demonstration.txt) — Runnable local exercise using Node.js HTTP shutdown and the pg pool lifecycle. ([nodejs.org](https://nodejs.org/api/http.html?utm_source=openai))
- [TypeScript shutdown wiring](resources/02-TypeScript-shutdown-wiring.txt) — Typed shutdown function for the existing HTTP server and shared PostgreSQL pool, with a bounded failure path. ([nodejs.org](https://nodejs.org/api/http.html?utm_source=openai))

## Exercise target and evidence

See the [operations guide](../../OPERATIONS-GUIDE.md) for the exact target,
expected observations and stop gates. The optional Fastify/PGlite companion
does not establish native operations acceptance.

## Check your understanding

The service has a deliberate path for finishing work and releasing connections.

## Next lesson

Next, sequence checks, migrations, and artifact promotion for a release.
