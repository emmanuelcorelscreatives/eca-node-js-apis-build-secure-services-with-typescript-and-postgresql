# 46. Recovery plan

[Course index](../../../../README.md)

## Learning objective

Document restore or forward-fix steps for a failed service change.

## Materials

- [docs/recovery.md](resources/01-docs-recovery.md) — Example recovery runbook to adapt to the orders API deployment and complete with observed incident details.
- [compose.recovery.yaml](resources/02-compose.recovery.yaml) — Example Docker Compose override that selects only the previously verified API image during an approved image-only rollback.

## Native capstone evidence

Use the [capstone guide](../../CAPSTONE-GUIDE.md) to resolve script, fixture,
recovery and independent-review gates. Expected results are not observed native
acceptance; preserve missing gates as NOT RUN.

## Check your understanding

A failed change has a documented path back to a verified state.

## Next lesson

Next, tie test results and the deployed version to a specific commit.
