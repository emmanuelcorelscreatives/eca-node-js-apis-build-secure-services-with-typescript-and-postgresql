# 26. Idempotency

[Course index](../../../../README.md)

## Learning objective

Prevent repeated logical create requests from producing extra orders.

## Materials

- [Order-create idempotency migration](resources/01-Order-create-idempotency-migration.txt) — Add the database-enforced key claim and saved create response.
- [Transactional create-and-replay function](resources/02-Transactional-create-and-replay-function.txt) — Provide a concrete TypeScript implementation to connect to the existing authenticated, validated order route.
- [Retry demonstration commands and checks](resources/03-Retry-demonstration-commands-and-checks.txt) — Exercise replay, changed-content conflict, and a genuinely new creation against the running service.

## Check your understanding

A retried create request has a defined path to the original outcome.

## Next lesson

Next, decide what happens when two clients update the same order.
