# 12. Guided build: Contracts and validation

[Course index](../../../../README.md)

## Learning objective

Implement validated CRUD endpoints and publish their API contract.

## Materials

- [Project setup and request walkthrough](resources/01-Project-setup-and-request-walkthrough.txt) — Create the project, run the service, and exercise its published order contract.
- [tsconfig.json](resources/02-tsconfig.json) — Type-check the TypeScript service with Node-compatible modules.
- [src/server.ts](resources/03-src-server.ts.txt) — Complete runnable in-memory service with validated order CRUD, customer reads, and a served contract.
- [openapi.yaml](resources/04-openapi.yaml) — Retrievable OpenAPI contract for every implemented operation and its request and response shapes.

## Check your understanding

Clients can use documented CRUD endpoints with runtime-validated requests.

## Next lesson

Next, test malformed payloads and unsupported filters against that contract.
