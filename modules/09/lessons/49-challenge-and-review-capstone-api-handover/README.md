# 49. Challenge and review: Capstone API handover

[Course index](../../../../README.md)

## Learning objective

Verify that a second developer can deploy the service and reproduce its documented failure checks.

## Materials

- [Independent handover verification record](resources/01-Independent-handover-verification-record.txt) — Give a second developer a safe, repeatable place to compare the handover's claims with observed deployment and failure-check results.

## Contract and handover scope

See the [course coverage ledger](../../../../COURSE-COVERAGE.md) and
[local companion handover](../../../../practice-api/HANDOVER.md). The external
Express/Keycloak exercises and their JSON-envelope contract are not the
Fastify/PGlite in-process companion. Select one target contract before testing.
For the local handover, record deployment, a real database outage/recovery, and
external identity checks as **NOT RUN**, not PASS. Keep the original worksheet
for the separately assembled deployable service.

## Native capstone evidence

Use the [capstone guide](../../CAPSTONE-GUIDE.md) to resolve script, fixture,
recovery and independent-review gates. Expected results are not observed native
acceptance; preserve missing gates as NOT RUN.

## Check your understanding

A second developer can deploy the API and reproduce its documented failure checks.

## Next lesson

There is no following lesson; use the completed handover as the starting point for your next service.
