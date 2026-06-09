-- orders table (production)
CREATE TABLE orders (
  id              BIGSERIAL PRIMARY KEY,
  user_id         BIGINT NOT NULL REFERENCES users(id),
  status          VARCHAR(32) NOT NULL DEFAULT 'pending',
  total_cents     INTEGER NOT NULL,
  currency        CHAR(3) NOT NULL DEFAULT 'USD',
  legacy_order_ref VARCHAR(64),   -- deprecated: used by old Shopify integration
  created_at      TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_orders_user_id ON orders(user_id);
CREATE INDEX idx_orders_status  ON orders(status);
