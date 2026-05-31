-- PostgreSQL Schema for Water Tanker Management System

-- Create Customers table
CREATE TABLE IF NOT EXISTS customers (
    id SERIAL PRIMARY KEY,
    name_address TEXT NOT NULL,
    phone VARCHAR(20) UNIQUE,
    cnic VARCHAR(20),
    current_balance DECIMAL(12, 2) DEFAULT 0.00
);

-- Create Transactions table (Bookings)
CREATE TABLE IF NOT EXISTS transactions (
    id SERIAL PRIMARY KEY,
    customer_id INTEGER REFERENCES customers(id),
    tanker_type VARCHAR(50), -- Triple, Double, Single, Small
    amount_charged DECIMAL(12, 2),
    amount_paid DECIMAL(12, 2),
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    status VARCHAR(20) DEFAULT 'Pending'
);

-- Indexes for faster lookups
CREATE INDEX IF NOT EXISTS idx_customers_phone ON customers(phone);
CREATE INDEX IF NOT EXISTS idx_transactions_customer_id ON transactions(customer_id);

-- Create Expenses table
CREATE TABLE IF NOT EXISTS expenses (
    id SERIAL PRIMARY KEY,
    description TEXT NOT NULL,
    amount DECIMAL(12, 2) NOT NULL,
    category VARCHAR(50), -- Fuel, Maintenance, Salary, Other
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create Tanker Types table (Dynamic Configuration)
CREATE TABLE IF NOT EXISTS tanker_settings (
    id SERIAL PRIMARY KEY,
    name VARCHAR(50) UNIQUE NOT NULL,
    t_key VARCHAR(50) NOT NULL,
    rate DECIMAL(12, 2) NOT NULL,
    icon VARCHAR(10) DEFAULT '🚛'
);

-- Seed Initial Tanker Types
INSERT INTO tanker_settings (name, t_key, rate, icon) VALUES 
('Tanker', 'tanker', 4000, '🚛'),
('Shehzore', 'shehzore', 3000, '🚚'),
('half suzuki', 'half_suzuki', 600, '🚙'),
('1 suzuki', 'one_suzuki', 1000, '🚐'),
('1.5 suzuki', 'one_five_suzuki', 2000, '🏎️')
ON CONFLICT (name) DO NOTHING;
