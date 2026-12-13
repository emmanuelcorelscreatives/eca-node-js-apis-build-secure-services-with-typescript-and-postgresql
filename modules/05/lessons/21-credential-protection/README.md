# 21. Credential protection

[Course index](../../../../README.md)

## Learning objective

Handle tokens or sessions without logging credential secrets.

## Materials

- [src/credential-boundary.ts](resources/01-src-credential-boundary.ts.txt) — Complete Fastify example for passing a bearer token to an existing verifier while limiting diagnostic output.
- [test/credential-boundary.test.ts](resources/02-test-credential-boundary.test.ts.txt) — Inject accepted, rejected, missing, and verifier-failure requests; assert invented credentials do not appear in captured logs.
- [Run the credential-boundary check](resources/03-Run-the-credential-boundary-check.txt) — Run the example test in an existing Node.js TypeScript project using Node.js 22.18 or later.

## Check your understanding

Authentication material stays out of routine logs.

## Next lesson

Next, enforce ownership and role checks on the server.
