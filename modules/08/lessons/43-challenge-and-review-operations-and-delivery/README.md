# 43. Challenge and review: Operations and delivery

[Course index](../../../../README.md)

## Learning objective

Verify that startup, shutdown, and migration failures are visible and recoverable.

## Materials

- [ops43/compose.yaml](resources/01-ops43-compose.yaml) — Isolated Compose exercise for startup, shutdown, and PostgreSQL migration checks.
- [ops43/exercise/service.mjs](resources/02-ops43-exercise-service.mjs.txt) — Small runnable lifecycle target; its failure mode is controlled by exercise settings.
- [ops43/exercise/V043__broken.sql and V043__review.sql](resources/03-ops43-exercise-V043__broken.sql-and-V043__review.sql) — Separate failing and corrected SQL inputs for a transaction and recovery check.
- [ops43/review-notes.txt](resources/04-ops43-review-notes.txt) — Commands and blank fields for retaining failure input, observed output, recovery, and recheck.
- [Technical reference notes](resources/05-Technical-reference-notes.txt) — Source grounding for the exercise’s operational command behavior.

## Exercise target and evidence

See the [operations guide](../../OPERATIONS-GUIDE.md) for the exact target,
expected observations and stop gates. The optional Fastify/PGlite companion
does not establish native operations acceptance.

## Check your understanding

Startup, shutdown, and migration failures can be seen and recovered from.

## Next lesson

Next, document the API and its prerequisites for a second developer.
