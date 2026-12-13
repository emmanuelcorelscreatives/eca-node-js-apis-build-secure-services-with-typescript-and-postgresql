# Lessons 38–43: operations exercises and evidence

Choose the target before applying a command. The staged repository is a lesson
collection with an optional Fastify/PGlite companion; it is not an assembled
Express/pg deployment. The original networked exercises below require their own
explicitly authorized, isolated environment. If unavailable, record **NOT RUN**.
Never point these exercises at a host or shared database.

| Lesson | Saved target and input | Expected result and evidence |
| --- | --- | --- |
| [38: Logging](lessons/38-structured-logs/README.md) | Express/Pino, server-generated ID, two synthetic GET probes | Two distinct response IDs, one completed response event per request, matching IDs and fixed operation, no probe values, full URLs, headers or bodies in the captured log window. A denied GET does not prove a valid create event was correlated. |
| [39: Health/readiness](lessons/39-health-and-readiness/README.md) | Express and the same pg pool used by repositories; reachable → unavailable → recovered disposable PostgreSQL | Health stays `200 {status:"ok"}` while the process responds. Ready is `200 {status:"ready"}` → `503 {status:"unavailable"}` → `200 {status:"ready"}`. Check `Cache-Control: no-store` and actual query deadline behavior. Connection acquisition and query timeouts are separate; do not report a measured combined bound without evidence. |
| [40: Shutdown](lessons/40-graceful-shutdown/README.md) | Separate Node HTTP/pg demo, submitted `/slow` request, single targeted signal | In-flight response `200 done`; signal → HTTP drain → pool closure; ordinary process exit. A new connection after shutdown does not get served. A quick exit without an overlapping request is not drain proof. |
| [41: Release gate](lessons/41-deployment-and-migration-rollout/README.md) | Candidate manifest/scripts/lockfile, inspected tarball, two disposable database baselines | Bind actual tarball hash to commit. Empty DB reaches candidate schema. Prior-state DB applies exactly pending versions, retains fixture rows, and a repeat run applies none. Verify the preceding service against the upgraded schema before approving a mixed-version rollout; stop if incompatible or untested. |
| [42: Deployment](lessons/42-guided-build-operations-and-delivery/README.md) | Standalone Compose template for existing build/migrate scripts and compiled service; one tagged image | Configuration verified → DB wait → one-off migration success → same image starts → both checks 200. Stop on any failed gate. Retain the volume and record actual state/logs. No auth or data-integrity inference from process probes alone. |
| [43: Operational failures](lessons/43-challenge-and-review-operations-and-delivery/README.md) | Separate Node lifecycle demo and PostgreSQL 18 DDL exercise; not the Express/pg service | Missing setting logs structured failure and exits nonzero; stalled stop and recovered drain distinguish logs and container status; failed single-transaction DDL leaves no schema/marker; corrected DDL creates the marker. Lifecycle demo never queries PostgreSQL. |

## Worked interpretation checks

- **Logs:** A completed 401 is a valid correlation probe, not an authentication
  success. Scan the whole bounded log window, including unrelated logger paths,
  for the synthetic values. A fixed middleware operation label is not a raw URI.
- **Readiness:** `pg_isready` in the DB service checks the server; it does not
  prove that the API's actual credentials, query or migrations work. The API's
  `SELECT 1` is a connectivity check, not a schema or order-transaction check.
  Distinguish HTTP 503 from a client timeout/connection error with no response.
- **Shutdown:** Observe an actual request-start marker and client overlap. A
  successful stop command alone can also accompany a forced kill. Capture the
  response, ordered events and actual process/container exit separately. Use
  `/slow` only in its standalone exercise. Lesson 40's three-second request
  and 15-second deadline are not lesson 43's 20-second simulated request and
  Compose stop deadlines.
- **Migration rollout:** Inspect the actual installed artifact, not just a
  source directory. The `npm pack` artifact in lesson 41 and the image in
  lesson 42 are different outputs; tie each to its own revision and digest/ID.
  Run the actual migration command from the correct packaged work directory.
  Record exact migration versions, expected representative rows and compatibility
  before promotion, not just exit zero. Do not edit an already applied migration.
- **Operations challenge:** A startup failure from a one-off container does not
  replace the baseline instance. For migration failure check the error is from
  the intended statement, not a collision with a previously recovered schema.
  This lab can prove DDL transactional behavior only; it has no release metadata
  and no order API. Never reset an existing volume to recreate the initial state.

## Optional companion boundary

[Fastify/PGlite](../../practice-api/docs/OPERATIONS.md) uses injected requests,
logging disabled, embedded SQL, and teardown in the test process. Its historical
readiness fault test is not a pg outage/recovery, and `app.close()` is not
an observed socket drain. It has no listening socket, Dockerfile, migration
runner, deployable image or Express/Pino request logs. Its test and snapshot
receipts cannot fill the native exercise worksheet fields.
