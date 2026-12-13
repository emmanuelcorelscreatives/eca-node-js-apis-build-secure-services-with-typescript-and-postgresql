# Lesson 30: offline integration walkthrough

This runnable **Fastify/PGlite profile** practices the original reliability
sequence without Express, Keycloak, a live PostgreSQL server or HTTP calls to an
availability stub. The original lesson's Express/pg integration and commands
remain separate. The default companion still follows lesson 26 (201/201); this
opt-in profile uses lesson 30 status codes and returns the saved creation body
on replay. The original lesson 30 outline may instead reload current order state.

From `practice-api/` with the lockfile packages already in an npm cache:

```sh
npm ci --offline --ignore-scripts --no-audit --no-fund
npm run check
npm test
npm run demo:stage30
```

Stop if offline install reports a dependency miss. No dependencies are added for
this lab. `src/stage30-demo.ts` provides a synthetic principal, valid draft,
request keys, and an in-process availability function. It asserts:

| Step | Expected | Stored state |
| --- | --- | --- |
| Fresh key, available | 201 | One order, items and saved receipt |
| Same key, same normalized draft | 200, same creation body | No second write or dependency call |
| Same key, changed quantity or customer | 409 | No write or dependency call |
| Fresh key, unavailable dependency | 503 | No order or receipt for that key |
| Committed key, dependency still unavailable | 200 | Original receipt replayed |

`test/reliability.test.ts` also checks a timed-out function, a malformed result,
a valid `available:false` (409), the non-consumption of a failed key, and a
fixed-window 429 using an injected clock. `test/stage30-contract.test.ts` checks
observed responses against [the stage-30 schema](openapi-stage30.json).

Auth identifies the owner. The optional fixed-window limiter counts authenticated
requests reaching the create handler, including replays and invalid drafts, and
caps its in-memory subject map. Per-subject exhaustion is 429; no free entry is
503. A window can expire before a later replay. This is a bounded exercise, not
shared admission control. The repository checks the owner/key receipt and hashes
the entire normalized draft, including customerId, before checking availability.
The bounded in-process probe runs inside the embedded transaction to serialize
the exercise; do not hold a production database transaction open across remote
I/O. A timer bounds the caller's wait and signals cancellation; an adapter must
cooperate to stop its own work. Neither setup tests network cancellation, real
availability, multi-connection locking, or availability reservation.
