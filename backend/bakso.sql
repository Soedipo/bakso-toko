-- Enable UUID generation
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- Sequence for payment_number
CREATE SEQUENCE payment_number_seq START 1;


-- ========================================
-- Roles
-- ========================================
CREATE TABLE roless (
    id SERIAL PRIMARY KEY,
    uuid UUID NOT NULL DEFAULT gen_random_uuid() UNIQUE,
    name VARCHAR(30) UNIQUE NOT NULL
);

-- ========================================
-- Users
-- ========================================
CREATE TABLE userss (
    id SERIAL PRIMARY KEY,
    uuid UUID NOT NULL DEFAULT gen_random_uuid() UNIQUE,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(120) UNIQUE NOT NULL,
    username VARCHAR(50) UNIQUE NOT NULL,
    password TEXT NOT NULL,
    role_id INTEGER REFERENCES roless(id) ON DELETE SET NULL,
    createdAt TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updatedAt TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- ========================================
-- Payment Methods
-- ========================================
CREATE TABLE paymentss_methodss (
    id SERIAL PRIMARY KEY,
    uuid UUID NOT NULL DEFAULT gen_random_uuid() UNIQUE,
    name VARCHAR(30) UNIQUE NOT NULL
);

-- ========================================
-- Payment Statuses
-- ========================================
CREATE TABLE paymentss_statusess (
    id SERIAL PRIMARY KEY,
    uuid UUID NOT NULL DEFAULT gen_random_uuid() UNIQUE,
    name VARCHAR(30) UNIQUE NOT NULL
);

-- ========================================
-- Product Categories
-- ========================================
CREATE TABLE productss_categoriess (
    id SERIAL PRIMARY KEY,
    uuid UUID NOT NULL DEFAULT gen_random_uuid() UNIQUE,
    name VARCHAR(50) UNIQUE NOT NULL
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
-- Payments
-- ========================================
CREATE TABLE paymentss (
    id SERIAL PRIMARY KEY,
    uuid UUID NOT NULL DEFAULT gen_random_uuid() UNIQUE,
    payment_number VARCHAR(20) UNIQUE,
    payment_method_id INTEGER REFERENCES paymentss_methodss(id) ON DELETE SET NULL,
    status_id INTEGER REFERENCES paymentss_statusess(id) ON DELETE SET NULL,
    total_amount NUMERIC(12,2) NOT NULL,
    created_by INTEGER REFERENCES userss(id) ON DELETE SET NULL,
    createdAt TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updatedAt TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- ========================================
-- Payment Items
-- ========================================
CREATE TABLE paymentss_productss (
    id SERIAL PRIMARY KEY,
    uuid UUID NOT NULL DEFAULT gen_random_uuid() UNIQUE,
    payment_id INTEGER NOT NULL REFERENCES paymentss(id) ON DELETE CASCADE,
    product_id INTEGER REFERENCES productss(id) ON DELETE SET NULL,
    quantity INTEGER NOT NULL,
    unit_price NUMERIC(10,2) NOT NULL,
    total_price NUMERIC(12,2) NOT NULL,
    createdAt TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updatedAt TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- ========================================
-- Autonumber function
-- ========================================
CREATE OR REPLACE FUNCTION generate_simple_payment_number()
RETURNS TEXT AS $$
DECLARE
    nextval INT;
BEGIN
    nextval := nextval('payment_number_seq');
    RETURN 'ORD-' || LPAD(nextval::TEXT, 7, '0');
END;
$$ LANGUAGE plpgsql;

-- ========================================
-- Trigger Function & Trigger
-- ========================================
CREATE OR REPLACE FUNCTION set_simple_payment_number()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.payment_number IS NULL THEN
        NEW.payment_number := generate_simple_payment_number();
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_set_simple_payment_number
BEFORE INSERT ON paymentss
FOR EACH ROW
EXECUTE FUNCTION set_simple_payment_number();


-- ========================================
-- Seed Data
-- ========================================

-- Roles
INSERT INTO roless (uuid, name)
VALUES
  (gen_random_uuid(), 'admin'),
  (gen_random_uuid(), 'cashier');

-- Users
INSERT INTO userss (uuid, name, email, username, password, role_id)
VALUES
  (gen_random_uuid(), 'Admin User', 'admin@example.com', 'admin', '$2a$10$ZyQx03jrEl4Z6FEYDbSbv.aj8LyZjDhIN5RFGneB/sUOTkzQtb0uO', 1), -- Admin123
  (gen_random_uuid(), 'Cashier User', 'cashier@example.com', 'cashier', '$2a$10$ZyQx03jrEl4Z6FEYDbSbv.aj8LyZjDhIN5RFGneB/sUOTkzQtb0uO', 2); -- Admin123

-- Payment Methods
INSERT INTO paymentss_methodss (uuid, name)
VALUES
  (gen_random_uuid(), 'cash'),
  (gen_random_uuid(), 'qris');

-- Payment Statuses
INSERT INTO paymentss_statusess (uuid, name)
VALUES
  (gen_random_uuid(), 'pending'),
  (gen_random_uuid(), 'completed'),
  (gen_random_uuid(), 'cancelled');

-- Product Categories
INSERT INTO productss_categoriess (uuid, name)
VALUES
  (gen_random_uuid(), 'Makanan'),
  (gen_random_uuid(), 'Minuman'),
  (gen_random_uuid(), 'Snack');

-- Products
INSERT INTO productss (uuid, name, description, sku, price, stock_quantity, category_id, created_by)
VALUES
  (gen_random_uuid(), 'Bakso', 'Bakso bulat', 'SKU001', 0.50, 100, 1, 1),
  (gen_random_uuid(), 'Mie Ayam', 'Ayam dikasih mie', 'SKU002', 1.20, 50, 2, 1),
  (gen_random_uuid(), 'Es Teh', '1L Teh', 'SKU003', 2.00, 30, 3, 2);

-- Payment with Auto Payment Number
INSERT INTO paymentss (uuid, payment_method_id, status_id, total_amount, created_by)
VALUES (gen_random_uuid(), 1, 2, 3.20, 2);

-- Payment Items
INSERT INTO paymentss_productss (payment_id, product_id, quantity, unit_price, total_price)
VALUES
  (1, 1, 2, 0.50, 1.00),
  (1, 2, 2, 1.10, 2.20);



-- ========================================
-- Indexes to Improve Query Performance
-- ========================================

-- Faster lookup by SKU
CREATE INDEX idx_productss_sku ON productss(sku);

-- Faster filtering by product category
CREATE INDEX idx_productss_category_id ON productss(category_id);

-- Faster filtering by product creator
CREATE INDEX idx_productss_created_by ON productss(created_by);

-- Faster filtering payments by creation date
CREATE INDEX idx_paymentss_createdAt ON paymentss(createdAt);

-- Faster lookup payments by user
CREATE INDEX idx_paymentss_user_id ON paymentss(user_id);

-- Faster lookup payment items by payment
CREATE INDEX idx_paymentss_productss_payment_id ON paymentss_productss(payment_id);

-- Faster lookup payment items by product
CREATE INDEX idx_paymentss_productss_product_id ON paymentss_productss(product_id);

-- Faster lookup products by name (case insensitive search)
CREATE INDEX idx_productss_name_lower ON productss(LOWER(name));

-- Faster lookup users by username
CREATE INDEX idx_userss_username ON userss(username);

-- Faster lookup users by email
CREATE INDEX idx_userss_email ON userss(email);
