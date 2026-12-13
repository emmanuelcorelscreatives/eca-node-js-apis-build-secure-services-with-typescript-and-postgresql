Node.js APIs: Build Secure Services with TypeScript and PostgreSQL — Lesson 44: Documentation
Resource: README.md reference example
Purpose: A repository entry-point example to adapt to the service's actual scripts, configuration, and contract before publishing.

# Order service

A Node.js and TypeScript API for orders, backed by PostgreSQL. For copyable request examples, see `docs/endpoints.md`. This reference guide uses the route and field names of its accompanying example contract; replace them wherever your checked-in contract differs.

## Prerequisites

- A Node.js version accepted by the `engines` setting in `package.json`, and npm.
- A reachable PostgreSQL development database and credentials for that database.
- Development access to the identity provider configured for this service, for protected requests.
- The `package-lock.json` committed with this project.

Run the following commands from the repository root, which contains `package.json`:

```sh
node --version
npm --version
npm ci
```

## Environment record

The names below must match the service's startup configuration. The shared `.env.example` records names, not credentials. The saved video uses
`AUTH_*` in its illustrative project; this download uses `OIDC_*` to match
lesson 20. Verify which names your actual startup code reads. The plain setting
assignments in the text handout are the file contents; omit its title and footer. Provide values using the mechanism supported by the project's development and migration scripts.

| Setting | Required | Purpose | Handling |
| --- | --- | --- | --- |
| `PORT` | Yes | Local listening port; this example uses `3000`. | Not a secret. |
| `DATABASE_URL` | Yes | Connection to the intended development database. | Treat as a secret if it contains a password; obtain from the development database configuration. |
| `OIDC_ISSUER` | Yes | Issuer accepted by the service's token validation. | Obtain from the development identity configuration. |
| `OIDC_AUDIENCE` | Yes | Audience accepted by the service's token validation. | Obtain from the development identity configuration. |

For the sample commands below, use port `3000` or change the request address to match `PORT`. If the project scripts load a local `.env` file, create it from `.env.example` and fill it with your own development values. On macOS or Linux, the copy command is `cp .env.example .env`; in PowerShell, use `Copy-Item .env.example .env`. Do not overwrite an existing `.env` or commit it. If the scripts do not load that file, supply these settings through the project's supported environment setup instead.

## Start locally

Make the PostgreSQL development database available. Confirm that `DATABASE_URL` identifies the database you intend to change: the migration command acts on that database. With the required settings available to both scripts, run the script names checked in under `scripts` in `package.json`. In this reference project they are listed below. Lesson 42 instead illustrates
`migrate`; these names are not aliases. Stop if your target manifest does not
contain the named script and document the actual command. The optional
Fastify/PGlite companion has neither a listening development server nor a
migration script.

```sh
npm run db:migrate
npm run dev
```

For deployment ordering and operational checks, use the project's delivery runbook rather than treating these local commands as deployment instructions.

## First request

With the local service running on port `3000`, use the health path declared in the checked-in contract. For this reference contract:

```sh
curl -i http://localhost:3000/health
```

Inspect the returned status and headers against that contract. A process-health response and a dependency-readiness response answer different questions; document the service's readiness path separately if it exposes one. Protected order examples are in `docs/endpoints.md`.

Verified course plan date: 2026-11-03
