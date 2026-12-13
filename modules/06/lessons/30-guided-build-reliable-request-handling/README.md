# 30. Guided build: Reliable request handling

[Course index](../../../../README.md)

## Learning objective

Add duplicate protection and an external-service boundary to the order API.

## Materials

- [Order reliability integration patch](resources/01-Order-reliability-integration-patch.txt) — Adapt the migration and service branches to the existing order schema, validator, authentication, repository, and public error types.
- [Local availability stub](resources/02-Local-availability-stub.txt) — Provide a reachable read-only dependency during the guided walkthrough, then stop it to observe the unavailable path.
- [Guided request commands](resources/03-Guided-request-commands.txt) — Send one create, a matching replay, a changed-payload conflict, and a fresh request after stopping the availability stub.

## Offline practice option

[Run the offline lesson-30 integration](../../../../practice-api/STAGE30.md)
with cached dependencies, a synthetic availability function and an embedded
disposable database. It is separate from the original Express/pg HTTP walkthrough
above. Compare the status sequence and the stored-state assertions.

## Check your understanding

The service now has integrated safeguards for retries and external calls.

## Next lesson

Next, repeat a logical request and inspect the resulting orders.
