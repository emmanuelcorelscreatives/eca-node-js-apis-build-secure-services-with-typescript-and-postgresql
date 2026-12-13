Node.js APIs: Build Secure Services with TypeScript and PostgreSQL — Lesson 43: Challenge and review: Operations and delivery
Resource: ops43/exercise/V043__broken.sql and V043__review.sql
Purpose: Separate failing and corrected SQL inputs for a transaction and recovery check.

Save the first block as ops43/exercise/V043__broken.sql:
CREATE SCHEMA ops_review;
CREATE TABLE ops_review.review_marker (id integer PRIMARY KEY);
SELECT 1 / 0;

Save the second block as ops43/exercise/V043__review.sql:
CREATE SCHEMA ops_review;
CREATE TABLE ops_review.review_marker (id integer PRIMARY KEY);

These files are for a fresh, isolated exercise database. Run the corrected file only after confirming the failed transaction left the proposed schema unapplied. Do not apply either file to the course service database.

Verified course plan date: 2026-11-03