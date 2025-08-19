-- ========================================
-- Enable UUID generation
-- ========================================
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- ========================================
-- Sequence for order_number
-- ========================================
DROP SEQUENCE IF EXISTS order_number_seq CASCADE;
CREATE SEQUENCE IF NOT EXISTS order_number_seq START 1;

-- ========================================
-- Drop Tables (safe re-run)
-- ========================================
DROP TABLE IF EXISTS orderss_productss CASCADE;
DROP TABLE IF EXISTS orderss CASCADE;
DROP TABLE IF EXISTS orderss_statusess CASCADE;
DROP TABLE IF EXISTS orderss_typess CASCADE;
DROP TABLE IF EXISTS paymentss_methodss CASCADE;
DROP TABLE IF EXISTS productss CASCADE;
DROP TABLE IF EXISTS productss_categoriess CASCADE;
DROP TABLE IF EXISTS userss CASCADE;
DROP TABLE IF EXISTS roless CASCADE;

-- ========================================
-- Roles
-- ========================================
CREATE TABLE roless (
    id SERIAL PRIMARY KEY,
    uuid UUID NOT NULL DEFAULT gen_random_uuid() UNIQUE,
    name VARCHAR(30) NOT NULL
);

-- ========================================
-- Users
-- ========================================
CREATE TABLE userss (
    id SERIAL PRIMARY KEY,
    uuid UUID NOT NULL DEFAULT gen_random_uuid() UNIQUE,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(120) UNIQUE NOT NULL,
    username VARCHAR(50) UNIQUE NOT NULL, -- case-sensitive unique
    password TEXT NOT NULL,
    role_id INTEGER REFERENCES roless(id) ON DELETE SET NULL,
    createdAt TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updatedAt TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- ========================================
-- Product Categories
-- ========================================
CREATE TABLE productss_categoriess (
    id SERIAL PRIMARY KEY,
    uuid UUID NOT NULL DEFAULT gen_random_uuid() UNIQUE,
    name VARCHAR(50) NOT NULL,
    createdAt TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updatedAt TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- ========================================
-- Products
-- ========================================
CREATE TABLE productss (
    id SERIAL PRIMARY KEY,
    uuid UUID NOT NULL DEFAULT gen_random_uuid() UNIQUE,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    sku VARCHAR(50) UNIQUE,
    price NUMERIC(10,2) NOT NULL,
    stock_quantity INTEGER NOT NULL DEFAULT 0,
    category_id INTEGER REFERENCES productss_categoriess(id) ON DELETE SET NULL,
    created_by INTEGER REFERENCES userss(id) ON DELETE SET NULL,
    image VARCHAR(255),
    createdAt TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updatedAt TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- ========================================
-- Payment Methods
-- ========================================
CREATE TABLE paymentss_methodss (
    id SERIAL PRIMARY KEY,
    uuid UUID NOT NULL DEFAULT gen_random_uuid() UNIQUE,
    name VARCHAR(30) NOT NULL,
    createdAt TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updatedAt TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- ========================================
-- Order Types
-- ========================================
CREATE TABLE orderss_typess (
    id SERIAL PRIMARY KEY,
    uuid UUID NOT NULL DEFAULT gen_random_uuid() UNIQUE,
    name VARCHAR(30) NOT NULL,
    createdAt TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updatedAt TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- ========================================
-- Order Statuses
-- ========================================
CREATE TABLE orderss_statusess (
    id SERIAL PRIMARY KEY,
    uuid UUID NOT NULL DEFAULT gen_random_uuid() UNIQUE,
    name VARCHAR(30) NOT NULL,
    createdAt TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updatedAt TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- ========================================
-- Orders
-- ========================================
CREATE TABLE orderss (
    id SERIAL PRIMARY KEY,
    uuid UUID NOT NULL DEFAULT gen_random_uuid() UNIQUE,
    order_number VARCHAR(20) UNIQUE,
    payment_method_id INTEGER REFERENCES paymentss_methodss(id) ON DELETE SET NULL,
    order_type_id INTEGER REFERENCES orderss_typess(id) ON DELETE SET NULL,
    order_status_id INTEGER REFERENCES orderss_statusess(id) ON DELETE SET NULL,
    total_amount NUMERIC(12,2) NOT NULL,
    created_by INTEGER REFERENCES userss(id) ON DELETE SET NULL,
    createdAt TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updatedAt TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- ========================================
-- Order Items
-- ========================================
CREATE TABLE orderss_productss (
    id SERIAL PRIMARY KEY,
    uuid UUID NOT NULL DEFAULT gen_random_uuid() UNIQUE,
    order_id INTEGER NOT NULL REFERENCES orderss(id) ON DELETE CASCADE,
    product_id INTEGER REFERENCES productss(id) ON DELETE SET NULL,
    quantity INTEGER NOT NULL,
    note VARCHAR(50),
    unit_price NUMERIC(10,2) NOT NULL,
    total_price NUMERIC(12,2) NOT NULL,
    createdAt TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updatedAt TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- ========================================
-- Auto Order Number Function
-- ========================================
CREATE OR REPLACE FUNCTION generate_simple_order_number()
RETURNS TEXT AS $$
DECLARE
    seq_val INT;
BEGIN
    SELECT nextval('order_number_seq') INTO seq_val;
    RETURN 'ORD-' || LPAD(seq_val::TEXT, 7, '0');
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE FUNCTION set_simple_order_number()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.order_number IS NULL THEN
        NEW.order_number := generate_simple_order_number();
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_set_simple_order_number
BEFORE INSERT ON orderss
FOR EACH ROW
EXECUTE FUNCTION set_simple_order_number();

-- ========================================
-- Auto Update updatedAt
-- ========================================
CREATE OR REPLACE FUNCTION update_timestamp()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updatedAt = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_update_orderss
BEFORE UPDATE ON orderss
FOR EACH ROW
EXECUTE FUNCTION update_timestamp();

CREATE TRIGGER trg_update_productss
BEFORE UPDATE ON productss
FOR EACH ROW
EXECUTE FUNCTION update_timestamp();

CREATE TRIGGER trg_update_orderss_productss
BEFORE UPDATE ON orderss_productss
FOR EACH ROW
EXECUTE FUNCTION update_timestamp();

-- ========================================
-- Case-insensitive UNIQUE indexes (except username)
-- ========================================
CREATE UNIQUE INDEX roless_name_lower_idx
    ON roless (LOWER(name));

CREATE UNIQUE INDEX productss_categoriess_name_lower_idx
    ON productss_categoriess (LOWER(name));

CREATE UNIQUE INDEX productss_name_lower_idx
    ON productss (LOWER(name));

CREATE UNIQUE INDEX paymentss_methodss_name_lower_idx
    ON paymentss_methodss (LOWER(name));

CREATE UNIQUE INDEX orderss_typess_name_lower_idx
    ON orderss_typess (LOWER(name));

CREATE UNIQUE INDEX orderss_statusess_name_lower_idx
    ON orderss_statusess (LOWER(name));

-- ========================================
-- Indexes for all UUID columns
-- ========================================
CREATE INDEX idx_roless_uuid ON roless(uuid);
CREATE INDEX idx_userss_uuid ON userss(uuid);
CREATE INDEX idx_productss_categoriess_uuid ON productss_categoriess(uuid);
CREATE INDEX idx_productss_uuid ON productss(uuid);
CREATE INDEX idx_paymentss_methodss_uuid ON paymentss_methodss(uuid);
CREATE INDEX idx_orderss_typess_uuid ON orderss_typess(uuid);
CREATE INDEX idx_orderss_statusess_uuid ON orderss_statusess(uuid);
CREATE INDEX idx_orderss_uuid ON orderss(uuid);
CREATE INDEX idx_orderss_productss_uuid ON orderss_productss(uuid);

-- ========================================
-- Seed Data
-- ========================================
INSERT INTO roless (uuid, name)
VALUES
  (gen_random_uuid(), 'admin'),
  (gen_random_uuid(), 'cashier');

INSERT INTO userss (uuid, name, email, username, password, role_id)
VALUES
  (gen_random_uuid(), 'Admin User', 'admin@example.com', 'admin', '$2a$10$ZyQx03jrEl4Z6FEYDbSbv.aj8LyZjDhIN5RFGneB/sUOTkzQtb0uO', 1),
  (gen_random_uuid(), 'Cashier User', 'cashier@example.com', 'cashier', '$2a$10$ZyQx03jrEl4Z6FEYDbSbv.aj8LyZjDhIN5RFGneB/sUOTkzQtb0uO', 2);

INSERT INTO productss_categoriess (uuid, name)
VALUES
  (gen_random_uuid(), 'Makanan'),
  (gen_random_uuid(), 'Minuman'),
  (gen_random_uuid(), 'Snack');

INSERT INTO productss (uuid, name, description, sku, price, stock_quantity, category_id, created_by)
VALUES
  (gen_random_uuid(), 'Bakso', 'Bakso bulat', 'SKU001', 0.50, 100, 1, 1),
  (gen_random_uuid(), 'Mie Ayam', 'Ayam dikasih mie', 'SKU002', 1.20, 50, 1, 1),
  (gen_random_uuid(), 'Es Teh', '1L Teh', 'SKU003', 2.00, 30, 2, 2);

INSERT INTO paymentss_methodss (uuid, name)
VALUES
  (gen_random_uuid(), 'cash'),
  (gen_random_uuid(), 'qris');

INSERT INTO orderss_typess (uuid, name)
VALUES
  (gen_random_uuid(), 'Dine-in'),
  (gen_random_uuid(), 'Takeaway');

INSERT INTO orderss_statusess (uuid, name)
VALUES
  (gen_random_uuid(), 'pending'),
  (gen_random_uuid(), 'completed'),
  (gen_random_uuid(), 'cancelled');

INSERT INTO orderss (uuid, payment_method_id, order_status_id, order_type_id, total_amount, created_by)
VALUES (gen_random_uuid(), 1, 2, 1, 3.20, 2);

INSERT INTO orderss_productss (order_id, product_id, quantity, note, unit_price, total_price)
VALUES
  (1, 1, 2, 'Pedas 1', 0.50, 1.00),
  (1, 2, 2, '', 1.20, 2.40);
