-- Single-session simulation of two stale decisions, not two concurrent connections.
CREATE TEMP TABLE concurrency_orders (
  id text PRIMARY KEY,
  owner_id text NOT NULL,
  status text NOT NULL,
  version integer NOT NULL DEFAULT 1
);

INSERT INTO concurrency_orders (id, owner_id, status)
VALUES ('order-42', 'customer-7', 'pending');

-- Two simulated clients read before either updates (same database session).
SELECT id, status, version FROM concurrency_orders WHERE id = 'order-42';
SELECT id, status, version FROM concurrency_orders WHERE id = 'order-42';

-- Both clients base their proposed changes on version 1.
UPDATE concurrency_orders
SET status = 'approved', version = version + 1
WHERE id = 'order-42' AND owner_id = 'customer-7' AND version = 1
RETURNING id, status, version;

UPDATE concurrency_orders
SET status = 'cancelled', version = version + 1
WHERE id = 'order-42' AND owner_id = 'customer-7' AND version = 1
RETURNING id, status, version;

SELECT id, status, version FROM concurrency_orders WHERE id = 'order-42';

-- A fresh decision, made after observing the newer version.
UPDATE concurrency_orders
SET status = 'cancelled', version = version + 1
WHERE id = 'order-42' AND owner_id = 'customer-7' AND version = 2
RETURNING id, status, version;

SELECT id, status, version FROM concurrency_orders WHERE id = 'order-42';

-- Run with: psql -f concurrency-demo.sql
-- The temporary table exists only for this database session.
