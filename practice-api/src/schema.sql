-- Disposable practice database only. No shared database connection exists.
CREATE TABLE IF NOT EXISTS orders (
 id uuid PRIMARY KEY,
 owner_id text NOT NULL,
 customer_id uuid NOT NULL,
 status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','confirmed')),
 version integer NOT NULL DEFAULT 1 CHECK (version > 0),
 created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS order_items (
 order_id uuid NOT NULL REFERENCES orders(id),
 sku text NOT NULL CHECK (length(btrim(sku)) BETWEEN 1 AND 40),
 quantity integer NOT NULL CHECK (quantity BETWEEN 1 AND 100),
 PRIMARY KEY (order_id, sku)
);
CREATE TABLE IF NOT EXISTS order_requests (
 owner_id text NOT NULL,
 request_key uuid NOT NULL,
 request_hash text NOT NULL,
 response jsonb NOT NULL,
 PRIMARY KEY (owner_id, request_key)
);
