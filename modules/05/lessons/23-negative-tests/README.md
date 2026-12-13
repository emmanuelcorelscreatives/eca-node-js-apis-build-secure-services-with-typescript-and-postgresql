# 23. Negative tests

[Course index](../../../../README.md)

## Learning objective

Construct controlled cross-user access attempts that exercise authorization decisions.

## Materials

- [Cross-user authorization test](resources/01-Cross-user-authorization-test.txt) — A complete TypeScript test that verifies owner baselines and two controlled cross-user denials.
- [Negative-test setup commands](resources/02-Negative-test-setup-commands.txt) — Environment template, source-control exclusion, package command, and execution command for the demonstration.
- [Cross-user negative-test checklist](resources/03-Cross-user-negative-test-checklist.txt) — A compact review sheet for confirming that a negative authorization test reaches the intended ownership decision.

For an executable alternative to the template, use the [isolated orders companion](../../../../practice-api/README.md#exercises-and-solution-checks). Its test creates synthetic principals and fixture orders for you; no environment file, existing account or listening port is needed.

## Check your understanding

You have controlled requests that can reveal unauthorized cross-user access.

## Next lesson

Next, connect identity, credential handling, and authorization across the API.
