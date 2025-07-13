CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TABLE userss (
    id SERIAL NOT NULL PRIMARY KEY,
    uuid UUID NOT NULL DEFAULT gen_random_uuid() UNIQUE,
    email VARCHAR(120) UNIQUE NOT NULL,
    username VARCHAR(50) UNIQUE,
    firstName VARCHAR(50) NOT NULL,
    lastName VARCHAR(50),
    contact VARCHAR(15),
    accounts TEXT[],
    password TEXT,
    provider VARCHAR(10),
    country TEXT,
    currency VARCHAR(5) NOT NULL DEFAULT 'IDR',
    createdAt TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updatedAt TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE accountss (
    id SERIAL NOT NULL PRIMARY KEY,
    uuid UUID NOT NULL DEFAULT gen_random_uuid() UNIQUE,
    user_id INTEGER NOT NULL REFERENCES userss(id) ON DELETE CASCADE,
    account_name VARCHAR(50) NOT NULL,
    account_number VARCHAR(50) NOT NULL,
    account_balance NUMERIC(10, 2) NOT NULL,
    createdAt TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updatedAt TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE transactionss (
    id SERIAL NOT NULL PRIMARY KEY,
    uuid UUID NOT NULL DEFAULT gen_random_uuid() UNIQUE,
    user_id INTEGER NOT NULL REFERENCES userss(id) ON DELETE CASCADE,
    description TEXT NOT NULL,
    status VARCHAR(10) NOT NULL DEFAULT 'Pending',
    source VARCHAR(100) NOT NULL,
    amount NUMERIC(10, 2) NOT NULL,
    type VARCHAR(10) NOT NULL DEFAULT 'income',
    createdAt TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updatedAt TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE settingss (
    id SERIAL NOT NULL PRIMARY KEY,
    uuid UUID NOT NULL DEFAULT gen_random_uuid() UNIQUE,
    user_id INTEGER NOT NULL REFERENCES userss(id) ON DELETE CASCADE,
    key TEXT NOT NULL,
    value TEXT NOT NULL,
    createdAt TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updatedAt TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- 1️⃣ Create a user (hashed password: Test001123)
INSERT INTO userss (
    email,
    username,
    firstName,
    lastName,
    contact,
    password,
    provider,
    country
) VALUES (
    'john.doe@example.com',
    'johndoe',
    'John',
    'Doe',
    '+628123456789',
    '$2a$10$t35xPzDk5WgmkzMFq6X9MeB/ZUUqpFNi9.Mk48aK6BqcETyGvKG4q',
    'local',
    'Indonesia'
);

-- IMPORTANT: Make sure to verify the inserted user id, usually 1 if empty table

-- 2️⃣ Create accounts (assuming user_id = 1)
INSERT INTO accountss (
    user_id,
    account_name,
    account_number,
    account_balance
) VALUES
    (1, 'Main Wallet', 'ACC123456789', 2500.00),
    (1, 'Savings', 'ACC987654321', 5000.00);

-- 3️⃣ Create transactions
INSERT INTO transactionss (
    user_id,
    description,
    status,
    source,
    amount,
    type
) VALUES
    (1, 'Salary Payment', 'Completed', 'Employer Inc.', 2500.00, 'income'),
    (1, 'Grocery Shopping', 'Completed', 'Supermarket', 150.00, 'expense'),
    (1, 'Transfer to Savings', 'Pending', 'Main Wallet', 500.00, 'expense');

-- 4️⃣ Create settings
INSERT INTO settingss (
    user_id,
    key,
    value
) VALUES
    (1, 'theme', 'dark'),
    (1, 'language', 'en'),
    (1, 'notifications', 'enabled');
