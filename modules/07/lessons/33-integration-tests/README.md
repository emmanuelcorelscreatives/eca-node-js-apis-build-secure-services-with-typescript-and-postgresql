# 33. Integration tests

[Course index](../../../../README.md)

## Learning objective

Run isolated PostgreSQL tests that verify migration and transaction behavior.

## Materials

- [Disposable PostgreSQL integration-test example](resources/01-Disposable-PostgreSQL-integration-test-example.txt) — Complete example files and commands for testing migrations and atomic order writes against an isolated PostgreSQL container.

## Test target and evidence

Use the supplied container URI only. The UUID/`amount_cents` schema exercises
migrations and atomicity; it is not the authorization schema from lesson 24.

See the [lessons 32–37 testing guide](../../TESTING-GUIDE.md) for setup,
expected results and evidence boundaries.

## Check your understanding

Database behavior is backed by tests that do not depend on existing learner data.

## Next lesson

Next, check HTTP response shapes and authentication behavior against the contract.
