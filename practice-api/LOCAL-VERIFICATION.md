# Earlier local verification

Implementation commit: `e73b47cb60e559ab55d641ddaf118b10bcc3da46`.

## Verified locally

- Node.js 24.22.3; npm 11.19.1. Clean lockfile install (scripts disabled),
  strict typecheck, six tests and the walkthrough demo passed.
- Demo: ready 200; validation 200 with trimmed NOTEBOOK; create and replay
  201/201 with the same order; owner read 200.
- Tests cover input and query rejection, verified fixture identity,
  owner-only reads/writes, rollback, replay, version conflicts and readiness.
- Dependency audit reported zero advisories at test time; this is not a
  security certification. At that commit, all 91 original lesson resource hashes matched.
- The commands exited; no API listener, database service or worker remains.

## Next step

Review [the companion contract and limitations](README.md) and rerun
`npm ci --ignore-scripts && npm run check && npm test && npm run demo` from
`practice-api/` before distributing the companion. At that commit, original downloads were
unchanged; no existing download needs replacement for that additive change.
Lesson 23's standalone template still needs values if used independently;
the linked companion test needs none. Review historical handouts separately
before making claims about an integrated Express/Keycloak deployment,
external PostgreSQL concurrency, migration rollout or broader course readiness.
