# 29. Dependency timeouts

[Course index](../../../../README.md)

## Learning objective

Apply a timeout and predictable failure response at an external-service boundary.

## Materials

- [Dependency timeout implementation](resources/01-Dependency-timeout-implementation.txt) — Provides the complete boundary, error, route, wiring, and stalled-dependency demonstration code used in the lesson.
- [Dependency timeout demonstration commands](resources/02-Dependency-timeout-demonstration-commands.txt) — Runs the stalled dependency, starts the API, and verifies timeout and immediate-unavailability responses.
- [External dependency timeout checklist](resources/03-External-dependency-timeout-checklist.txt) — Provides a compact review for each outbound service boundary.

## Check your understanding

An unresponsive external dependency no longer leaves a request waiting indefinitely.

## Next lesson

Next, integrate duplicate protection and the dependency boundary into the service.
