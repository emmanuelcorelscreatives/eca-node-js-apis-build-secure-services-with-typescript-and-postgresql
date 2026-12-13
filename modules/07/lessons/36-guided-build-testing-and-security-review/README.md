# 36. Guided build: Testing and security review

[Course index](../../../../README.md)

## Learning objective

Create a suite that detects seeded authorization and transaction defects.

## Materials

- [Order review example](resources/01-Order-review-example.txt) — Copyable TypeScript, PostgreSQL migration, and tests for the demonstrated checks.
- [Security review record](resources/02-Security-review-record.txt) — Record observed evidence from the two controlled defect checks without pre-filling outcomes.

## Test target and evidence

This is a separate Fastify/pg test fixture with stubbed identity, not the
Express/Keycloak route or the PGlite companion. The current practice focuses
on assertions against the intact implementation; defect demonstrations in the
video are historical, not required steps for this handout.

See the [lessons 32–37 testing guide](../../TESTING-GUIDE.md) for setup,
expected results and evidence boundaries.

## Check your understanding

The suite can expose both an access-control defect and a partial-write defect.

## Next lesson

Next, check whether it also covers success, denial, conflict, and database failure.
