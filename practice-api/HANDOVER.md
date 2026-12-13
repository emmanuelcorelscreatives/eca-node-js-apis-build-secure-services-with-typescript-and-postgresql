# Local companion capstone handover

## Scope and first run

This handover is for **Fastify HTTP injection + PGlite**, not the original
Express/Keycloak service and not a deployable service. Start at [README](README.md).
From this directory, Node.js 24 and npm are the only prerequisites:

```sh
npm ci --ignore-scripts
npm run check
npm test
npm run demo
npm run demo:stage30
```

Expected: all eleven tests pass; the demo asserts readiness, normalized draft,
create, replay and owner read. Installation needs registry access; test/demo
need no credentials, listener or external database. A fresh fixture is created
per test. `src/fixture.ts` creates signing keys and synthetic subjects, not an
identity provider or real accounts. `test/capstone.test.ts` validates observed
JSON responses for **every implemented operation** against `openapi.json` using
Ajv 2020. This is operation coverage, not exhaustive response/edge-case coverage.
The original lesson-34 YAML does not describe this companion.

For cached-only reproduction, substitute `npm ci --offline --ignore-scripts
--no-audit --no-fund` (one command) and stop on a cache miss. The lesson-30 demo
uses an opt-in profile with its own [guide](STAGE30.md) and [schema](openapi-stage30.json);
the default `openapi.json` contract remains 201/201.

## Source and contract map

| Concern | Source | Check |
| --- | --- | --- |
| Request/auth/error handling | src/app.ts | test/orders.test.ts; test/capstone.test.ts |
| Strict runtime inputs | src/validation.ts | unit test; invalid request tests |
| DB schema and atomic writes | src/schema.sql; src/store.ts | rollback, row-count and replay tests |
| API schema | openapi.json | capstone response-schema test |
| Entry walkthrough | src/demo.ts; src/stage30-demo.ts | npm run demo; npm run demo:stage30 |
| Bounded dependency and admission | src/reliability.ts | test/reliability.test.ts; test/stage30-contract.test.ts |
| Snapshot rehearsal | src/store.ts | test/reliability.test.ts |
| Decisions | docs/DECISIONS.md | compare stated policy to tests |
| Operations boundary | docs/OPERATIONS.md | no deployment implied |
| Course-wide gaps | ../COURSE-COVERAGE.md | 49 objective-by-objective rows |

## Controlled failure walkthrough

- **Duplicate:** same owner/key/normalized body yields 201 twice, same ID and
  one stored order. Different body under the same key yields 409.
- **Denied access:** another valid synthetic subject receives 404 for read and
  change. Owner can still read unchanged data. No admin route exists here.
- **DB write failure:** direct repository call inside the isolated test bypasses
  API validation; quantity zero violates the SQL check. Parent, item and replay
  tables stay empty. Corrected retry succeeds.
- **Readiness fault:** a mocked `ready()` failure gives readiness 503 while
  health stays 200. This is not a real database outage or reconnection test.

- **Restore rehearsal:** dump a quiescent synthetic PGlite instance into an
  in-memory archive; load it into a second instance without overwriting the first.
  Compare order/line items and ownership, replay the existing receipt without
  invoking availability, then mutate the restored copy and prove the original
  is unchanged. This is same-runtime fixture evidence, not a real outage,
  production backup/restore or cutover.

Read `test/orders.test.ts` and `test/reliability.test.ts` for retained assertions. No curl commands target this
app: it never listens. No service is stopped to inject these faults.

## Native capstone boundary

The [saved lessons 44–49 guide](../modules/09/CAPSTONE-GUIDE.md) describes a
separately assembled native deployment. This companion supplies no native image,
PostgreSQL archive, backup/cutover record or independent native review. A parent
archive readback confirms source/receipt identity, not a deployed release.

## Acceptance and evidence

Keep a reviewer-controlled record **outside the tested commit**: exact full
commit, checkout/archive digest if used, UTC time, Node/npm versions, commands,
exit statuses, retained sanitized output, and limitations. Rerun after changing
tracked source, contract or dependencies. The parent verified the earlier local
companion archive; that does not verify this successor or constitute a full
course/deployment signoff. [Earlier local check scope](LOCAL-VERIFICATION.md)
is historical; use the commands above to verify the current version.

Local acceptance requires all documented commands succeed and the working tree
is clean. Full-course acceptance additionally requires original migration,
Keycloak, role, dependency, log, shutdown, rollout and recovery evidence identified
in the ledger. Do not mark those PASS based on these eleven tests.
