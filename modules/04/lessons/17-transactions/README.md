# 17. Transactions

[Course index](../../../../README.md)

## Learning objective

Commit an order and its items together or roll back the entire write.

## Materials

- [Transactional order repository](resources/01-Transactional-order-repository.txt) — Complete TypeScript reference for inserting an order and all of its items through one PostgreSQL client and transaction.
- [Transaction demonstration script](resources/02-Transaction-demonstration-script.txt) — Runs a successful two-item order and a controlled item constraint failure, then verifies the resulting database count differences.
- [Transaction verification commands](resources/03-Transaction-verification-commands.txt) — Commands for running both transaction paths and checking the expected database effects.
- [Order transaction review checklist](resources/04-Order-transaction-review-checklist.txt) — A concise check that the complete order write has one valid commit path and one valid rollback path.

## Check your understanding

A multi-step order write either succeeds completely or leaves no partial order.

## Next lesson

Next, connect persistence to the API and make migrations and seeds repeatable.
