# Lessons 32–37: choose the right test target

The source lessons use several deliberately different test targets. Do not
merge their schemas, tokens, response envelopes or test runners. The staged
course repository has examples and an optional companion, **not** the assembled
Express/Keycloak/pg service. Use your own authorized, isolated service checkout
for native acceptance. If any prerequisite is missing, mark the check **NOT RUN**.

| Lesson | Saved exercise and inputs | Expected result and limit |
| --- | --- | --- |
| [32](lessons/32-unit-tests/README.md) | Pure TypeScript price function; Vitest; two lines with subtotals 9,999 and 10,000 cents | `{subtotalCents:9999,discountCents:0,totalCents:9999}` and `{subtotalCents:10000,discountCents:1000,totalCents:9000}`. No server/auth/storage. This is not lesson 36’s 550-cent subtotal or the companion’s draft validation. |
| [33](lessons/33-integration-tests/README.md) | Standalone `pg` + PostgreSQL 17 Testcontainers + `node:test`; UUID orders, `customer_id`, and `amount_cents` | Exactly two migration entries; rerun retains the existing order; two positive item amounts persist; zero second amount raises SQLSTATE `23514` and leaves neither failed row nor items. This schema has no identity mapping. |
| [34](lessons/34-contract-tests/README.md) | External Vitest read contract; four requests for the same existing order on the already integrated service | `200`, `401`, `401`, `404` against the corrected download. Native acceptance requires real development issuer credentials, a second mapped principal and a proven owned row. See the setup below. |
| [35](lessons/35-dependency-review/README.md) | Inspect the target service’s own manifest/lockfile and trace verified subject and order ID to the owner SQL | Record installed version, chain and reachable behavior separately from advisory status. No stale companion audit constitutes a native-package result. |
| [36](lessons/36-guided-build-testing-and-security-review/README.md) | Separate Fastify injection + `pg` + PostgreSQL 17 Alpine + Vitest; integer IDs, `owner_id`, and local-only test authentication stub | Owner gets 200 with `totalCents:250`; other fixture principal gets 404 with `{code:'NOT_FOUND'}`; duplicate item SKU raises `23505`, leaving zero parent and item rows. This does not verify bearer tokens via Keycloak. |
| [37](lessons/37-challenge-and-review-testing-and-security-review/README.md) | Review the actual integrated suite; success, ownership denial, a real state conflict, and a write that fails after the first item | Each row must include fixture, request, exact response and before/after state. Lesson 36 has no create/update HTTP route or conflict test and cannot cover all four paths. |

## Lesson 34: target-specific fixture and contract gate

This is a **contract-testing** lesson, not a new identity implementation. Use the
already authorized native test service; do not provision accounts or start any
service to fill a worksheet. Record the target revision, actual test/start
scripts, isolated migration level, expected order ID type and published schema.
If unavailable, mark the native case **NOT RUN**.

- For the existing Express/Keycloak/pg track, use the issuer and audience already
  configured in lesson 20 (`OIDC_ISSUER`, `OIDC_AUDIENCE`) and two pre-provisioned
  authorized test users. Each must pass an identity/own-order positive control.
  Preserve the lesson-24 `customers.identity_subject` mapping or its documented
  equivalent. Lesson 20 sets `res.locals.identity`; lesson 24 consumes
  `res.locals.principal`. Check that the actual application has an explicit
  verified-subject adapter; none is supplied as assembled application code here.
  Roles and admin checks are outside this four-case order-read suite. Do not
  fabricate a principal to satisfy a native acceptance record.
- Use an actual owner-seeded order as `TEST_ORDER_ID`. `TEST_OWNER_TOKEN` and
  `TEST_OTHER_TOKEN` must be distinct **valid access tokens for distinct verified
  subjects**, not ID tokens or an expired second credential. Owner response
  must match the expected fixture customer as well as the documented shape.
  The supplied matcher only checks nonempty customerId, so this positive-control
  comparison must be recorded separately. Keep credentials out of saved output.
- The saved lesson-34 scenes **2, 4 and 9** describe 403/FORBIDDEN. The corrected
  download intentionally uses **404/NOT_FOUND** to match lessons 22/24 and 37.
  The video remains unchanged and is not current response evidence. This
  download expects strict `200 {id,customerId,status}`, `401` with
  `{error:{code:'UNAUTHORIZED',message}}`, and missing/unowned `404` with
  `{error:{code:'NOT_FOUND',message}}`, all `application/json`. Lesson 20's
  identity-probe `{error:'unauthorized'}` is not this order contract. Resolve
  service/envelope drift before applying these assertions, not by accepting
  whatever happened to be returned.
- Run the supplied selected-file command only when the target runner is already
  installed. Record each of the four outcomes, test exit code, non-skipped count,
  revision and sanitized fixture controls. A 401 for the second subject, unrelated
  missing-route 404, missing runner or setup failure does not verify ownership.
  No listener or Keycloak principal exists in the optional companion; its
  `problem+json` envelope cannot satisfy this external contract unchanged.

## Lesson 35: worked defensive input review

**Input:** Express `/orders/:id` path parameter and verified subject. **Trace:**
validate the identifier for the actual column type; authenticated middleware
establishes the principal; the repository binds the ID and subject as separate
parameters; the ownership join determines visibility. **Close only when:** the
real route mounts the correct verified principal, owner and non-owner controls
exercise the same stored row, and the not-found envelope contains no order
fields. Static review can identify controls but cannot prove middleware wiring.
For the optional companion the analogous bounded filter path is
`listSchema` → `Store.list` → fixed ordering and bound values, with no native
`customers.identity_subject` join. No live advisory refresh is implied here.

## Lesson 37: answer key and state evidence

| Path | Exercise | Expected and required proof |
| --- | --- | --- |
| Success | Use the actual native create contract with one mapped caller and two distinct valid items. | Contract success (e.g. 201 if documented); query the returned order ID under the mapped customer and compare both item identifiers and stored values. A successful read alone is not creation proof. |
| Denial | Start from the lesson-34 positive controls. Keep the order ID fixed and use the other verified principal. | Same owner-hiding 404 envelope, no protected fields, followed by the owner’s successful read. Require the actual expected customer mapping, not just a nonempty ID. |
| Conflict | Pick **one** implemented mechanism: documented same-key changed draft or stale version on a record already updated. | Contract 409 plus unchanged persisted order/items or the winning version. A valid replay may succeed and is not a conflict. Do not use a malformed payload for this test. |
| Database failure | Use the existing isolated native write fixture that reaches a second item insert. Verify the known constraint and preserve the actual HTTP error assertion. | Query the mapped customer’s order IDs and corresponding item rows before/after, ordered by stable keys. Compare identities and values, not just counts; also check the known failed order/item IDs are absent when available. Read using the test pool after completion, not through the failed transaction’s client. A 400/401 before any write, or a repository exception with no HTTP request, does not meet this row’s HTTP-and-state gate. |

Keep checks isolated from concurrent writes and use only synthetic test data
within the authorized native environment. Review the protected code as supplied;
no intentional authorization or transaction weakening is required by this guide.

## Optional companion evidence only

[Fastify/PGlite practice](../../practice-api/README.md) uses injection, a
same-process synthetic signer and embedded SQL. Its UUID orders and
`application/problem+json` do not match lesson 34’s external JSON contract.
The lesson-36 example is also distinct: real disposable pg plus stubbed auth,
integer IDs and a top-level `code`. Neither variant proves an Express route
consumes a genuine Keycloak principal, nor does it establish real PostgreSQL
migration/rollback acceptance of the assembled Express service.
