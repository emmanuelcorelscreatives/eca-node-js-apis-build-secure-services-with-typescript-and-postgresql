# Node.js APIs: Build Secure Services with TypeScript and PostgreSQL

Emmanuel Corels Academy

Turn your JavaScript and TypeScript skills into a production-style back-end project. You’ll build one secure order-management API, improving it stage by stage rather than assembling disconnected examples. Guided builds and failure challenges help you verify what works, diagnose what does not, and retain evidence for your final handover. The course focuses on API implementation and operations; independent practice and project work extend beyond the 14 hours of video.

## Using these materials

Work through the modules in order. Each lesson page identifies its objective and supplied resources. Read setup instructions in each resource before running commands; examples can be lesson-specific rather than parts of one runnable application. Use an isolated practice environment and synthetic data, not production credentials or systems. Cloud and hosted-service exercises may incur charges; review prerequisites and cleanup instructions first.

Expected results in exercises are expectations, not a claim that a test was executed on your machine. Retain your observations and compare them with the stated checks.

## Runnable isolated practice

Use the [orders practice companion](practice-api/README.md) for a coherent
TypeScript API, strict input validation, embedded PostgreSQL transactions and
HTTP tests with no listening ports or external database. Its explicit contract,
exercise solutions and limitations distinguish it from the original lesson
snapshots below.

Consult the [49-lesson coverage ledger](COURSE-COVERAGE.md) before treating
any example as an integrated or verified capstone. The
[local companion handover](practice-api/HANDOVER.md) is deliberately not the
original Express/Keycloak deployment track.

## Curriculum

### 1. Opening orientation

- [1. Course Introduction and Landing-Page Video](modules/01/lessons/01-course-introduction-and-landing-page-video/README.md)

### 2. Stage 1: Service foundations

- [2. Runtime and async flow](modules/02/lessons/02-runtime-and-async-flow/README.md)
- [3. Project structure](modules/02/lessons/03-project-structure/README.md)
- [4. Configuration](modules/02/lessons/04-configuration/README.md)
- [5. First endpoint](modules/02/lessons/05-first-endpoint/README.md)
- [6. Guided build: Service foundations](modules/02/lessons/06-guided-build-service-foundations/README.md)
- [7. Challenge and review: Service foundations](modules/02/lessons/07-challenge-and-review-service-foundations/README.md)

### 3. Stage 2: Contracts and validation

- [8. Resource design](modules/03/lessons/08-resource-design/README.md)
- [9. Runtime schemas](modules/03/lessons/09-runtime-schemas/README.md)
- [10. Pagination and filtering](modules/03/lessons/10-pagination-and-filtering/README.md)
- [11. Error contracts](modules/03/lessons/11-error-contracts/README.md)
- [12. Guided build: Contracts and validation](modules/03/lessons/12-guided-build-contracts-and-validation/README.md)
- [13. Challenge and review: Contracts and validation](modules/03/lessons/13-challenge-and-review-contracts-and-validation/README.md)

### 4. Stage 3: PostgreSQL persistence

- [14. Schema and integrity](modules/04/lessons/14-schema-and-integrity/README.md)
- [15. Migrations](modules/04/lessons/15-migrations/README.md)
- [16. Repository queries](modules/04/lessons/16-repository-queries/README.md)
- [17. Transactions](modules/04/lessons/17-transactions/README.md)
- [18. Guided build: PostgreSQL persistence](modules/04/lessons/18-guided-build-postgresql-persistence/README.md)
- [19. Challenge and review: PostgreSQL persistence](modules/04/lessons/19-challenge-and-review-postgresql-persistence/README.md)

### 5. Stage 4: Authentication and authorization

- [20. Identity flow](modules/05/lessons/20-identity-flow/README.md)
- [21. Credential protection](modules/05/lessons/21-credential-protection/README.md)
- [22. Resource authorization](modules/05/lessons/22-resource-authorization/README.md)
- [23. Negative tests](modules/05/lessons/23-negative-tests/README.md)
- [24. Guided build: Authentication and authorization](modules/05/lessons/24-guided-build-authentication-and-authorization/README.md)
- [25. Challenge and review: Authentication and authorization](modules/05/lessons/25-challenge-and-review-authentication-and-authorization/README.md)

### 6. Stage 5: Reliable request handling

- [26. Idempotency](modules/06/lessons/26-idempotency/README.md)
- [27. Concurrency](modules/06/lessons/27-concurrency/README.md)
- [28. Rate limits](modules/06/lessons/28-rate-limits/README.md)
- [29. Dependency timeouts](modules/06/lessons/29-dependency-timeouts/README.md)
- [30. Guided build: Reliable request handling](modules/06/lessons/30-guided-build-reliable-request-handling/README.md)
- [31. Challenge and review: Reliable request handling](modules/06/lessons/31-challenge-and-review-reliable-request-handling/README.md)

### 7. Stage 6: Testing and security review

- [32. Unit tests](modules/07/lessons/32-unit-tests/README.md)
- [33. Integration tests](modules/07/lessons/33-integration-tests/README.md)
- [34. Contract tests](modules/07/lessons/34-contract-tests/README.md)
- [35. Dependency review](modules/07/lessons/35-dependency-review/README.md)
- [36. Guided build: Testing and security review](modules/07/lessons/36-guided-build-testing-and-security-review/README.md)
- [37. Challenge and review: Testing and security review](modules/07/lessons/37-challenge-and-review-testing-and-security-review/README.md)

### 8. Stage 7: Operations and delivery

- [38. Structured logs](modules/08/lessons/38-structured-logs/README.md)
- [39. Health and readiness](modules/08/lessons/39-health-and-readiness/README.md)
- [40. Graceful shutdown](modules/08/lessons/40-graceful-shutdown/README.md)
- [41. Deployment and migration rollout](modules/08/lessons/41-deployment-and-migration-rollout/README.md)
- [42. Guided build: Operations and delivery](modules/08/lessons/42-guided-build-operations-and-delivery/README.md)
- [43. Challenge and review: Operations and delivery](modules/08/lessons/43-challenge-and-review-operations-and-delivery/README.md)

### 9. Stage 8: Capstone API handover

- [44. Documentation](modules/09/lessons/44-documentation/README.md)
- [45. Failure injection](modules/09/lessons/45-failure-injection/README.md)
- [46. Recovery plan](modules/09/lessons/46-recovery-plan/README.md)
- [47. Release evidence](modules/09/lessons/47-release-evidence/README.md)
- [48. Guided build: Capstone API handover](modules/09/lessons/48-guided-build-capstone-api-handover/README.md)
- [49. Challenge and review: Capstone API handover](modules/09/lessons/49-challenge-and-review-capstone-api-handover/README.md)
