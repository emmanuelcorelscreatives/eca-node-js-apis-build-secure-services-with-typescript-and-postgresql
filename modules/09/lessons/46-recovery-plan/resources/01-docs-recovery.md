Node.js APIs: Build Secure Services with TypeScript and PostgreSQL — Lesson 46: Recovery plan
Resource: docs/recovery.md
Purpose: Example recovery runbook to adapt to the orders API deployment and complete with observed incident details.

# Orders API recovery

Example deployment: Docker Compose services `api` and `db`; candidate API image `orders-api:1.8.3`; previous API image `orders-api:1.8.2`. Replace the example tags, addresses, and backup path with verified values for your deployment.

## Trigger and known-good state

Trigger: order creation fails after the API image changes to `orders-api:1.8.3`.

Known-good state: `orders-api:1.8.2` with the present database, only if a previous successful order check is recorded and the old image remains compatible with the present schema. Do not infer compatibility from the tag alone.

Incident owner: [name or on-call role]
Failure window: [start and end, with timezone]
Writes continuing? [yes/no/unknown]
Last confirmed successful order check: [time and outcome]

## Contain and choose a path

1. Pause further promotions and automated redeployments. Notify the incident coordinator. Preserve relevant service and request logs without copying credentials or customer payloads here.
2. Determine whether the release changed only the API image, changed the schema, or damaged stored data. Identify any legitimate writes since the change.
3. Image-only change, compatible schema: use the image rollback below; retain current database data.
4. Incompatible schema but sound data: use the forward-fix path below. Do not start an incompatible old image.
5. Damaged or unrecoverable data: use the separate-database restore path only after confirming a tested backup and agreeing how to handle writes after its capture.

Decision and approval: [path, reason, approver, time]

## Image rollback: unchanged database example

Run from the deployment directory. Use the same verified Compose project and
variable source as the original deployment for every command below. If the
project uses lesson 42's `.env.deploy` or a project flag, supply that exact local
configuration consistently; the bare examples assume those inputs are already
selected. Confirm the actual port (lesson 42 publishes 8080, not 3000). `compose.recovery.yaml` must select the verified previous image. Check service state and the proposed image before making a change:

```sh
docker compose -f compose.yaml ps --all
docker compose -f compose.yaml logs --tail=50 api
docker image inspect orders-api:1.8.2 --format '{{.Id}}'
docker compose -f compose.yaml -f compose.recovery.yaml config --images
```

Stop if the local image ID does not match the retained known-good record, the
resolved configuration is unexpected, or the database is incompatible. A tag
alone is never proof of the selected bytes. With incident approval:

```sh
docker compose -f compose.yaml -f compose.recovery.yaml up -d --no-deps --no-build --pull never api
```

Verify the running API container's image ID equals the recorded known-good ID
before treating the smoke checks as rollback evidence. Keep the database service
and storage unchanged.

Update the deployment's normal desired configuration to the approved image through its established change process so the next rollout does not restore the failing candidate.

Recheck using the deployment's actual service address; port 3000 is only this example:

```sh
docker compose -f compose.yaml -f compose.recovery.yaml ps --all
curl --fail-with-body http://localhost:3000/health
curl --fail-with-body http://localhost:3000/ready
```

Repeat the approved, controlled order-creation check with the designated test account and cleanup procedure. Confirm that creation succeeds, the same account can read the resulting order, and recent API logs do not repeat the triggering failure. A healthy process alone is insufficient. If any check fails, keep the incident open and reassess.

Recheck time and observed outcomes: [complete during incident]

## Forward fix: database changed, data retained

1. Keep promotions paused. Establish which migration actually ran and whether current orders remain sound.
2. Prepare a new versioned migration or application change that restores compatibility while preserving current orders. Do not rely on editing an already-applied migration.
3. Test the proposed change on a copy of the affected state. Apply it through the established migration and deployment process only after approval.
4. Recheck readiness, the controlled order operation, and recent API failures. If checks fail, halt promotion and reassess; do not claim recovery.

Change, approval, and observed rechecks: [complete during incident]

## Restore: damaged data

Use this path only with an identified, successfully test-restored, pre-change PostgreSQL custom-format backup. Record its capture time and location. Identify and agree how to reconcile legitimate writes after that time. Stop or redirect writes before an approved cutover. Never restore directly over the live database as an exploratory step.

Use a separately approved restore session. Pin the backup artifact hash, capture
time, source PostgreSQL version, and compatible restore tools. Check destination
host, port, role, intended maintenance DB for `createdb`, and the new database
name against an independent allowlist or operator review. Do not inherit an
unverified `PG*` environment or target the application database. The following
illustrative commands assume that separately verified connection context. Stop
at any error, including if the target already exists; do not continue over that
target, use `--clean`, or cut traffic over from this example. `--list` only checks
the archive catalog; it does not prove successful restoration:

```sh
pg_restore --list backups/orders-before-change.dump
createdb orders_recovery
pg_restore --exit-on-error --no-owner --dbname=orders_recovery backups/orders-before-change.dump
```

Confirm the restore completed without errors and capture the actual tool status.
Review required roles/grants separately; `--no-owner` does not certify their
correctness. Check migration history, orders and items against the approved
backup baseline. Document replay/reconciliation of writes after capture (or an
approved data-loss decision), and retain the old target for rollback. A PGlite
snapshot rehearsal is not a PostgreSQL archive/restore or cutover check. Validate orders and items in the separate database against the backup's expected state; account for every legitimate write since backup capture. Obtain explicit approval before changing the application's database target. Recheck readiness and the controlled order operation after cutover. If backup integrity, reconciliation, or validation is uncertain, keep traffic off the restored target and escalate.

Backup capture time and test-restore record: [complete during incident]
Intervening writes and reconciliation decision: [complete during incident]
Cutover approval and observed rechecks: [complete during incident]

## Close the recovery record

Chosen path: [complete during incident]
Action taken and time: [complete during incident]
Health, readiness, order-operation, and log observations: [complete during incident]
Incident owner confirmation: [complete during incident]

Verified course plan date: 2026-11-03
