# 39. Health and readiness

[Course index](../../../../README.md)

## Learning objective

Distinguish process health from dependency readiness in service checks.

## Materials

- [Service check handlers](resources/01-Service-check-handlers.txt) — Copyable Express and TypeScript example for an existing app and PostgreSQL pool.
- [Local check sequence](resources/02-Local-check-sequence.txt) — Repeatable commands and expected distinctions for a local service whose Compose database service is named db.

## Exercise target and evidence

See the [operations guide](../../OPERATIONS-GUIDE.md) for the exact target,
expected observations and stop gates. The optional Fastify/PGlite companion
does not establish native operations acceptance.

## Check your understanding

Operators can tell whether the process is alive and whether its dependencies are ready.

## Next lesson

Next, shut the service down while handling in-flight work safely.
