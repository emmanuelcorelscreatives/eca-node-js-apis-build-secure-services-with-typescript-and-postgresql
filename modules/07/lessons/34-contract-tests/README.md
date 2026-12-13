# 34. Contract tests

[Course index](../../../../README.md)

## Learning objective

Verify API response shapes and authentication behavior against the published contract.

## Materials

- [openapi.yaml](resources/01-openapi.yaml) — Complete illustrative order-read contract for the demonstrated HTTP assertions; align its operation and response policy with the service's published contract.
- [tests/contract/orders.contract.test.ts](resources/02-tests-contract-orders.contract.test.ts.txt) — Run four read-only HTTP cases against a seeded test order and compare actual responses with the illustrative published contract.
- [Run order contract tests in Bash](resources/03-Run-order-contract-tests-in-Bash.txt) — Supply a seeded test order and two distinct valid test identities to the test process without storing credential values in source.

## Contract and handover scope

See the [course coverage ledger](../../../../COURSE-COVERAGE.md) and
[local companion handover](../../../../practice-api/HANDOVER.md). The external
Express/Keycloak exercises and their JSON-envelope contract are not the
Fastify/PGlite in-process companion. Select one target contract before testing.

## Test target and evidence

The corrected download expects owner-hiding 404/NOT_FOUND, not the
403/FORBIDDEN shown in the saved video. Prove both test identities and their
owned fixtures before interpreting the denial. Do not point this suite at the
Fastify/PGlite companion or lesson 36.

See the [lessons 32–37 testing guide](../../TESTING-GUIDE.md) for setup,
expected results and evidence boundaries.

## Check your understanding

Tests can detect when observable API behavior drifts from its contract.

## Next lesson

Next, inspect dependency risks and unsafe input paths.
