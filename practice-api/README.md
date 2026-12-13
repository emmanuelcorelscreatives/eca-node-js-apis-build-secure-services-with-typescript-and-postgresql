# Runnable orders practice companion

This additive companion connects lessons 4–5, 9, 16–19, 22–23, 26–27,
28–30, 32–34, 39 and 45–49. The original resources remain illustrative, independent snapshots;
**this is not a claim that all 49 lessons now form a single production application**.

## Reproduce safely

Prerequisite: Node.js 24 and npm. From this directory:

```sh
npm ci --ignore-scripts
npm run check
npm test
npm run demo
```

Dependencies are local and locked. Installation uses the npm registry; subsequent
checks do not need a network connection. No environment variables, credentials,
DATABASE_URL, Docker, database server or port are used. Fastify's `inject` runs
HTTP parsing/routing in-process without listening. PGlite executes actual
PostgreSQL SQL in an ephemeral in-memory WASM instance. Every integration test
creates its own database and RSA signing keys and closes them in teardown.
Synthetic bearer credentials are never logged. Nothing persists after exit.
Do not use the fixture signer as an authentication service.

See [the capstone handover](HANDOVER.md), [OpenAPI](openapi.json), and
[all 49 lesson coverage boundaries](../COURSE-COVERAGE.md).

Expected: typecheck exits 0; eleven tests pass; demo reports readiness 200,
validation 200 (trimmed NOTEBOOK), create/replay 201/201 with identical order,
then owned read 200. Fixture signing keys and order IDs are generated per run. Inspect `test/` for
assertions on actual persisted rows, not just HTTP codes.

For cached-only setup use `npm ci --offline --ignore-scripts --no-audit --no-fund`
instead, and stop on a cache miss.

## Default reference contract

| Endpoint | Input | Result |
| --- | --- | --- |
| GET /health | none | 200 `{status:"ok"}` |
| GET /ready | none | 200 ready / 503 unavailable |
| POST /orders/validate | bearer + draft | 200 normalized draft; **no write** |
| POST /orders | bearer + UUID Idempotency-Key + draft | 201 compact order; identical replay also 201 |
| GET /orders | bearer; optional limit 1–50 and pending/confirmed status | 200 `{data: [...]}` owner-only, newest first |
| GET /orders/:id | bearer + UUID | 200 compact owned order; 404 for missing or other owner |
| PATCH /orders/:id | bearer + UUID; `{status,expectedVersion}` | 200 updated order; stale version 409 |

Draft: `{customerId: UUID, items: [{sku: string, quantity: integer}]}`.
SKU is trimmed, length 1–40; quantity 1–100; 1–20 distinct SKUs.
Unknown fields, type coercion, duplicate trimmed SKUs and repeated/unsupported
query filters are rejected. Compact order is `{id,customerId,status,version}`.
Owner is always the verified JWT subject, never customerId or client input.
`customerId` here is synthetic business metadata, not a provisioned customer
record. Only pending/confirmed statuses exist. There is no customer CRUD,
pricing, stock checking, transition policy, cursor or createdFrom filter.

Protected endpoints require an RS256 JWT with the fixed trusted issuer,
audience, expiry and non-empty subject. An injected verification key is mandatory;
there is no authentication bypass. Errors use `application/problem+json` with
`type,title,status,detail`; 401 includes `WWW-Authenticate: Bearer`. Unexpected
errors expose no SQL/token/body details. Health/readiness are public.

SQL uses bound parameters. Parent, items and replay receipt are committed in
one transaction; an item constraint failure leaves all three tables empty.
Idempotency is scoped by owner and UUID key, with a hash of validated normalized
input. Item order remains significant; identical semantics in reordered arrays
need a new key. Changed input under a used key gets 409. Replay returns the
original creation response even after an update. Version-checked SQL updates
prevent lost writes; foreign-owner failures do not disclose existence.

## Exercises and solution checks

1. **Validation (lesson 9):** change quantity to `"2"`, add `unitPrice`, or repeat
   `" NOTEBOOK "`. Predict 400, no persisted rows. See unit and contract tests.
2. **Ownership (lessons 22–23):** obtain Bob's fixture token and read/patch Alice's
   order. Expect 404 for both and an empty Bob collection before his own create.
   Anonymous requests get 401, not 404. See owner-scope integration test.
3. **Atomicity (lesson 19):** bypass validation *only inside the disposable test*
   with a second quantity of zero. Expect SQLSTATE 23514 and zero parents,
   items and receipts; a corrected retry can succeed. See rollback test.
4. **Replay/versioning (lessons 26–27):** submit two concurrent identical creates;
   expect one order. Patch twice with version 1; one 200, one 409, final version 2.
   Creating again with the original key returns the original version-1 receipt.
5. **Readiness (lesson 39):** inject a failing readiness method in the test, not
   by stopping a host service. Health stays 200; readiness becomes 503.

These executable tests are the worked solutions. Capture your command output,
not fixture token values. Compare the row assertions before modifying the code.

## Deliberate differences and remaining work

The lessons contain evolving examples (Express vs this in-process Fastify
harness; alternative error bodies; 403 vs owner-hiding 404; differing status
sets and replay 200/201 policies). This companion deliberately chooses one
contract above; it does not silently rewrite those historical examples.

PGlite is **not** evidence for remote PostgreSQL pool lifecycle, multi-connection
contention, migrations on an existing live database, real network faults or
production performance. Its single connection serializes transactions. Porting
the repository to `pg` requires a reviewed migration runner, one checked-out
client per transaction, and explicit concurrent unique-key claim reconciliation.
Do not point this schema at a production database.

The opt-in [lesson 30 profile](STAGE30.md) adds functional dependency deadlines
and in-memory admission. The capstone tests also restore a synthetic in-memory
snapshot into a separate instance. Neither verifies a real network dependency,
distributed limiter or production recovery. OIDC discovery/JWKS rotation, real
credential provisioning, log redaction, graceful socket drain, deployment and
exhaustive OpenAPI edge-case coverage are not validated here.
The capstone test does validate observed JSON response schemas for every
implemented operation; it is not the original external-service contract suite. No listener or deploy
command is supplied by design. Keep the lesson resources for those additional
exercises; this companion alone is not release/security readiness evidence.
