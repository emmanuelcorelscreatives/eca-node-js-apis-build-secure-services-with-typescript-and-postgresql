# Lessons 44–49: native handover versus local companion

The saved capstone is a specific service delivery, not a checklist score.
The course repository does not contain an assembled Express/Keycloak/pg release.
The optional [Fastify/PGlite companion](../../practice-api/HANDOVER.md) is a
separate bounded teaching target. Do not label native stages complete from its
injection tests, mocked outages, in-memory snapshot, Git tree or static checks.

| Lesson | Input and deliverable | Expected evidence and stop gate |
| --- | --- | --- |
| [44 Documentation](lessons/44-documentation/README.md) | Actual package scripts, runtime, environment names, order schema and fixture | Another developer can locate prerequisite/config sources, exact migration/start commands and a usable request. Saved AUTH_* names are illustrative; corrected OIDC_* names follow L20. Do not pretend either is read by the companion. |
| [45 Failure injection](lessons/45-failure-injection/README.md) | One dedicated native DB/API, owner order, two valid test subjects, fresh request key and identical draft | Baseline ready/owner read → DB-only outage observations → same DB reconnect/read; duplicate persists one intended order/items; valid non-owner receives contracted denial without protected data and owner still reads. An HTTP-less failure is not a 503. |
| [46 Recovery](lessons/46-recovery-plan/README.md) | Actual failed release, verified previous image ID/schema, or tested PostgreSQL backup with provenance and write history | Compatible image-only rollback retains DB; incompatible schema uses forward fix; data restore goes to a separate empty target with verified connection and post-capture-write reconciliation. No branch is accepted from a rule label alone. |
| [47 Release evidence](lessons/47-release-evidence/README.md) | Tag, full source hash, actual workflow attempt, delivered artifact and deployment when applicable | Exact tag→commit→executed checks and build→asset digest; deployment→same image digest if claimed. No published evidence is created by archiving local source. |
| [48 Handover](lessons/48-guided-build-capstone-api-handover/README.md) | Native app/lockfile/schema/integration tests, HANDOVER/STAGE-EVIDENCE/DECISIONS/OPERATIONS, external submission record | Paths and scripts exist; create/read contract and denial/replay policy agree; each stage has an applicable result or explicit NOT RUN. Fill missing gates, not optimistic statuses. |
| [49 Independent review](lessons/49-challenge-and-review-capstone-api-handover/README.md) | A second developer, fresh exact checkout, authorized isolated native configuration and fixture | Reviewer actually deploys and reproduces primary workflow plus outage/recovery, duplicate and denial checks without undocumented help. Self-rehearsal and parent static archive readback are not this native acceptance. |

## Concrete request fixture, not seed data

[review-order.json](examples/review-order.json) supplies one item with SKU-100 and
quantity 2. It is the **items-only, server-mapped customer** variant from L24.
Before use in a separately authorized environment, confirm SKU availability and
the exact POST schema; if a native contract requires customerId, supply the
actual authorized fixture mapping in a separate local copy. Do not add it to a
strict items-only request. The companion requires UUID customerId, so this file
is intentionally not its default request. It contains no credentials and seeds
no customer, SKU or database. There is no promise that it passes any unconfigured
native validator. Compare its purpose to the saved L49 scene-8 reference to
`fixtures/review-order.json`; choose and document the actual target path.

For duplicate checks record a fresh request key and keep owner/key/body identical.
Select one implemented replay contract: L26/default companion saves 201, the
stage30 profile uses 200. Do not use the example literal key for new logical
orders repeatedly. Compare fixture-scoped order IDs and actual item values,
not just a partial collection page or two matching response IDs.

## Recovery rehearsal: required proof, not an automatic decision function

1. Record symptom, changed components, migration history, current write state,
   known-good image ID/digest and tested DB compatibility. Without that evidence,
   STOP. A health response does not determine rollback safety.
2. For an image-only rollback, retain the same DB and select verified local
   image bytes without build/pull. Use the actual Compose project/config inputs
   from the deployment, record the running image ID and repeat readiness plus
   controlled authenticated order create/read and relevant safe log checks.
3. For sound data with an incompatible schema, prepare and test a new versioned
   forward fix on a separate state copy; never edit applied history.
4. For restore, record trusted archive digest/capture/tool versions, the dedicated
   destination connection/database, actual successful test-restore result,
   expected migration/order/item state and role/grant checks. Reconcile writes
   since capture, obtain an explicit cutover decision, retain the prior target,
   then recheck the ordinary order workflow. Archive listing is not restore
   proof. Restarting the original DB in L45/L49 is not backup recovery.

These steps are expectations for an authorized native exercise, not commands
executed by this course-material review. No classifier or prefilled PASS can
replace the missing artifact/database/independent-review receipts.

## Worked submission consistency check

Open the intended native manifest and inventory its actual scripts. L42's
`migrate`, L44/L48's `db:migrate` and L49's reference `start` are not aliases.
Record the exact migration entry point and fixture location in the handover,
then link the same schema used by the native integration tests. The companion
only has `check`, `test`, `demo`, and `demo:stage30`; it cannot satisfy a native
`build`, `db:migrate` or `start` gate. Keep failed or unrun stages visible.
