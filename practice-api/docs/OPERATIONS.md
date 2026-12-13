# Local operations boundary

The only supported operation here is the documented local install/check/test/demo
sequence in [HANDOVER](../HANDOVER.md). It starts no network service. Database
state and signing keys exist in test process memory only. Fixture teardown closes
Fastify and PGlite. Logging is disabled; that avoids emitting fixture secrets but
does not demonstrate request-correlated production log redaction.

**Stop gate:** any failed check means the local handover remains incomplete.
Preserve sanitized command output and diagnose the actual failure. Do not point
this schema at a shared DB, stop a host service, open a port, or run the original
Compose deployment merely to obtain a passing local record.

**Local reset:** rerun the process to construct a fresh fixture. This discards
synthetic state; it is not database backup, restore, rollback or incident recovery.
The capstone separately rehearses restoring a trusted, same-runtime synthetic
snapshot into another in-memory PGlite instance and comparing receipts, ownership
and items. It accepts no external archive or database configuration. No database
migration/deploy/build scripts exist in this companion; do not
substitute the original lesson-44 template script names here.

**Before any future deployable capstone:** implement/review external PostgreSQL
migrations/pooling/concurrency, Keycloak verifier wiring, trusted admin roles,
bounded dependencies/rate limits, structured safe logs, socket draining and
artifact rollout/recovery. Run the original objective-specific checks in an
explicitly authorized isolated environment; retain a version-matched record.
The course ledger lists the remaining boundaries. There is no live deployment,
image digest, backup or production release to roll back in this handover.
