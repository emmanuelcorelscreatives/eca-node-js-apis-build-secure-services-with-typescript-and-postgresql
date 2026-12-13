Node.js APIs: Build Secure Services with TypeScript and PostgreSQL — Lesson 42: Guided build: Operations and delivery
Resource: RUNBOOK.md
Purpose: A fill-in operating guide with release gates and commands that can be followed in order.

# Local deployment runbook

Scope: simulated single-host Docker Compose deployment. Record a separate destination, approver, credential source, and evidence location before using an organizational environment.

Prerequisites: Docker with Compose; Git; curl; openssl; a POSIX-compatible shell; package-lock.json; verified npm run build and npm run migrate scripts; compiled dist/server.js; service listening on 0.0.0.0:3000; GET /health and GET /ready; working migration history. Run from the project root. Keep all commands in the same shell so RELEASE remains set. Do not run a new database with an old volume and an arbitrarily changed password.

1. Prepare a local-only secret if this is a new database. Ensure .env.deploy is ignored by Git. Do not overwrite it when reusing an existing database.
umask 077
# New isolated database only; skip this block for an existing volume.
# Run as a block. If it exits nonzero, STOP; never proceed with a stale file.
(
  set -eu
  test ! -e .env.deploy && test ! -L .env.deploy || exit 1
  password=$(openssl rand -hex 24)
  test "${#password}" -eq 48
  set -C
  printf 'POSTGRES_PASSWORD=%s\n' "$password" > .env.deploy
  chmod 600 .env.deploy
)

2. Confirm a clean tree. git status --porcelain must have no entries. Stop if it has entries.
git status --porcelain
export RELEASE=$(git rev-parse --short=12 HEAD)
docker compose --env-file .env.deploy config --quiet
Record full commit ID: __________
Record release tag: __________

3. Build and identify the image. Stop on any failure. Use a dedicated Compose
project/volume and confirm the loopback port is available in the authorized
lab. Confirm the actual startup prerequisites and migration runner/files are
in this image; the optional companion cannot satisfy these prerequisites.
docker compose --env-file .env.deploy build api
docker image inspect "orders-api:${RELEASE}" --format '{{.Id}}'
Record image ID from actual output: __________

4. Start and check only PostgreSQL. Stop and inspect db status or logs if the wait fails.
docker compose --env-file .env.deploy up -d --wait db
Record observed database readiness: __________

5. Apply the existing migration command using the same image. Stop if it exits unsuccessfully; keep the database volume intact.
docker compose --env-file .env.deploy run --rm --no-deps migrate
Record observed migration result: __________

6. Start the API and smoke-test both checks. Stop promotion if any command fails.
Confirm the image ID still matches step 3; do not rebuild or pull between the
migration and API steps. Both checks should report 200. They establish process
and database readiness only, not authenticated order access or schema compatibility.
docker compose --env-file .env.deploy up -d --wait api
curl -fsS -o /dev/null -w '%{http_code}\n' http://127.0.0.1:8080/health
curl -fsS -o /dev/null -w '%{http_code}\n' http://127.0.0.1:8080/ready
Record actual response codes and time: __________

7. Check state and recent logs. Record only non-secret operational evidence.
docker compose --env-file .env.deploy ps
docker compose --env-file .env.deploy logs --since 5m --tail 50 api
Record observed state, relevant errors, and correlation IDs: __________
Decision and operator: __________

8. For this local exercise, stop the API without deleting the database volume; inspect its final state and logs.
docker compose --env-file .env.deploy stop api
docker compose --env-file .env.deploy ps -a
docker compose --env-file .env.deploy logs --tail 50 api
Record observed shutdown result: __________

Command behavior and file conventions are grounded in Docker's Compose interpolation, configuration validation, one-off run, and readiness documentation. ([docs.docker.com](https://docs.docker.com/compose/how-tos/environment-variables/variable-interpolation?utm_source=openai)) PostgreSQL image storage and credential initialization follow the official image guidance; the database health check uses PostgreSQL's pg_isready utility. ([hub.docker.com](https://hub.docker.com/_/postgres?utm_source=openai))

Verified course plan date: 2026-11-03