# 37. Challenge and review: Testing and security review

[Course index](../../../../README.md)

## Learning objective

Verify and complete suite coverage for success, denial, conflict, and database failure paths.

## Materials

- [Four-path suite review](resources/01-Four-path-suite-review.txt) — Record the fixture, request, response assertion, state assertion, and observed result for each required path.
- [Failed-write assertion pattern](resources/02-Failed-write-assertion-pattern.txt) — Adapt the demonstrated database-state comparison to the existing PostgreSQL integration test.
- [Review run commands](resources/03-Review-run-commands.txt) — Run the edited integration file and then the complete Vitest suite.

## Test target and evidence

Use the actual integrated service; lesson 36 alone does not supply the
create/conflict HTTP paths. Keep **NOT RUN** for missing native gates.

See the [lessons 32–37 testing guide](../../TESTING-GUIDE.md) for setup,
expected results and evidence boundaries.

## Check your understanding

The suite verifies success, denial, conflict, and database failure paths.

## Next lesson

Next, add structured logs that help diagnose requests without exposing sensitive data.
