# Companion decisions

| Decision | Reason and source | Check | Change impact |
| --- | --- | --- | --- |
| Hide unowned orders with 404 | Lessons 22/24; owner condition in every get/update SQL | cross-user read/patch and owner control | Update OpenAPI, tests and original handouts together if policy changes; do not expose order data. |
| UUID request/customer/order identifiers | One consistent synthetic companion contract | runtime Zod and schema validation | Original numeric-ID lesson 12 is not interchangeable. Customer field is metadata, not authenticated owner. |
| Saved 201 response on replay | Default follows lesson 26; the opt-in stage30 profile uses 200 with the saved body | identical replay and replay-after-update checks | Must deliberately change saved receipt semantics plus tests/docs if adopting another policy. |
| Optimistic version conflict 409 | Avoid unnoticed lost update | parallel version-1 patch yields one 200/one 409 | New transitions or retry rules need tests; no auto-overwrite. |
| Atomic parent/items/key receipt | No partial order or consumed failed key | check-violation rollback + corrected retry | PGlite serializes its connection; pg port needs concurrent key-claim handling on one checked-out client. |
| problem+json errors | Clear safe error categories | capstone JSON schema and exact invalid-response tests | Not compatible with original JSON error.code envelope without adapting callers. |
| No listener, credentials or external DB | Reproducible bounded practice | all checks use injection and ephemeral fixtures | Not deployment, OIDC discovery, persistent migration or pool lifecycle evidence. |

JWT subject is verified with a fixed issuer, audience and RS256 public key.
The fixture signer is test-only. Never accept customerId as owner or trust role
claims without an explicit trusted-role design. No administrative function exists
in this companion.
