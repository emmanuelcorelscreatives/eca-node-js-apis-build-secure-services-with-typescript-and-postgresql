# 27. Concurrency

[Course index](../../../../README.md)

## Learning objective

Apply an explicit conflict policy to competing order updates.

## Materials

- [concurrency-demo.sql](resources/01-concurrency-demo.sql) — Run two proposed updates based on the same order version in an isolated PostgreSQL temporary table.
- [order-update-conflict-policy.txt](resources/02-order-update-conflict-policy.txt) — Provide the repository query and handler outcomes to apply to the existing protected order update endpoint.

## Check your understanding

Competing updates produce a deliberate outcome instead of an unnoticed overwrite.

## Next lesson

Next, bound accidental or abusive request bursts.
