const schemaSql = `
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
    tanker_type VARCHAR(50),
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
    category VARCHAR(50),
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
`;

const insertSql = `
INSERT INTO customers (name_address, phone, current_balance) VALUES ('AKRAM gali no.14', '3188361838', 5000) ON CONFLICT (phone) DO UPDATE SET current_balance = EXCLUDED.current_balance;
INSERT INTO customers (name_address, phone, current_balance) VALUES ('AL-JANNAT WELFARE', '3452737902', 3500) ON CONFLICT (phone) DO UPDATE SET current_balance = EXCLUDED.current_balance;
INSERT INTO customers (name_address, phone, current_balance) VALUES ('RIYAZ gali no.4', NULL, 4500) ON CONFLICT (phone) DO UPDATE SET current_balance = EXCLUDED.current_balance;
INSERT INTO customers (name_address, phone, current_balance) VALUES ('MEEDO USTAAD', '3191677388', 2000) ON CONFLICT (phone) DO UPDATE SET current_balance = EXCLUDED.current_balance;
INSERT INTO customers (name_address, phone, current_balance) VALUES ('SAJID GEO CLUB', '3022867440', 2500) ON CONFLICT (phone) DO UPDATE SET current_balance = EXCLUDED.current_balance;
INSERT INTO customers (name_address, phone, current_balance) VALUES ('MAZHAR THALLAY WALA', '3154952585', 13500) ON CONFLICT (phone) DO UPDATE SET current_balance = EXCLUDED.current_balance;
INSERT INTO customers (name_address, phone, current_balance) VALUES ('ARIF S-AREA', '3130253667', 3000) ON CONFLICT (phone) DO UPDATE SET current_balance = EXCLUDED.current_balance;
INSERT INTO customers (name_address, phone, current_balance) VALUES ('ASHIQ WATER TANKER', '3118047938', 18000) ON CONFLICT (phone) DO UPDATE SET current_balance = EXCLUDED.current_balance;
INSERT INTO customers (name_address, phone, current_balance) VALUES ('IRFAN NAVY WALA', NULL, 5500) ON CONFLICT (phone) DO UPDATE SET current_balance = EXCLUDED.current_balance;
INSERT INTO customers (name_address, phone, current_balance) VALUES ('ARIF PnT', '3002675874', 10000) ON CONFLICT (phone) DO UPDATE SET current_balance = EXCLUDED.current_balance;
INSERT INTO customers (name_address, phone, current_balance) VALUES ('ASAD ELECTRICION', '3238255484', 5000) ON CONFLICT (phone) DO UPDATE SET current_balance = EXCLUDED.current_balance;
INSERT INTO customers (name_address, phone, current_balance) VALUES ('UMAR BALOCH', '3181188710', 5000) ON CONFLICT (phone) DO UPDATE SET current_balance = EXCLUDED.current_balance;
INSERT INTO customers (name_address, phone, current_balance) VALUES ('SHEHANSHAH 1500', NULL, 1500) ON CONFLICT (phone) DO UPDATE SET current_balance = EXCLUDED.current_balance;
INSERT INTO customers (name_address, phone, current_balance) VALUES ('QARI QUBAH MASJID', '3442504743', 3500) ON CONFLICT (phone) DO UPDATE SET current_balance = EXCLUDED.current_balance;
INSERT INTO customers (name_address, phone, current_balance) VALUES ('IRFAN POLICE WALA', '3462077223', 4000) ON CONFLICT (phone) DO UPDATE SET current_balance = EXCLUDED.current_balance;
INSERT INTO customers (name_address, phone, current_balance) VALUES ('FAIZAN MURGI WALA', '3140277272', 1500) ON CONFLICT (phone) DO UPDATE SET current_balance = EXCLUDED.current_balance;
INSERT INTO customers (name_address, phone, current_balance) VALUES ('gali no.6', '3122045534', 4500) ON CONFLICT (phone) DO UPDATE SET current_balance = EXCLUDED.current_balance;
INSERT INTO customers (name_address, phone, current_balance) VALUES ('RAVI BANGASH gali', '3118442665', 4500) ON CONFLICT (phone) DO UPDATE SET current_balance = EXCLUDED.current_balance;
INSERT INTO customers (name_address, phone, current_balance) VALUES ('ISHAQ K SAMNY LADIES gali no.35', NULL, 4500) ON CONFLICT (phone) DO UPDATE SET current_balance = EXCLUDED.current_balance;
INSERT INTO customers (name_address, phone, current_balance) VALUES ('GHOUS PAK HOTEL K SATH', NULL, 4500) ON CONFLICT (phone) DO UPDATE SET current_balance = EXCLUDED.current_balance;
INSERT INTO customers (name_address, phone, current_balance) VALUES ('QARI MEHBOOB', NULL, 4000) ON CONFLICT (phone) DO UPDATE SET current_balance = EXCLUDED.current_balance;
INSERT INTO customers (name_address, phone, current_balance) VALUES ('WELDING WALI GALI AMAA', '3271325399', 7000) ON CONFLICT (phone) DO UPDATE SET current_balance = EXCLUDED.current_balance;
INSERT INTO customers (name_address, phone, current_balance) VALUES ('MUNEER MASIH', NULL, 4000) ON CONFLICT (phone) DO UPDATE SET current_balance = EXCLUDED.current_balance;
INSERT INTO customers (name_address, phone, current_balance) VALUES ('RASHID D.C OFFICE', '3111277792', 3000) ON CONFLICT (phone) DO UPDATE SET current_balance = EXCLUDED.current_balance;
INSERT INTO customers (name_address, phone, current_balance) VALUES ('SAEED QURESHI', '3332457839', 3000) ON CONFLICT (phone) DO UPDATE SET current_balance = EXCLUDED.current_balance;
INSERT INTO customers (name_address, phone, current_balance) VALUES ('SOLAR WALY CHACHA', '3313683317', 3000) ON CONFLICT (phone) DO UPDATE SET current_balance = EXCLUDED.current_balance;
INSERT INTO customers (name_address, phone, current_balance) VALUES ('NISAR gali no.4', NULL, 5000) ON CONFLICT (phone) DO UPDATE SET current_balance = EXCLUDED.current_balance;
INSERT INTO customers (name_address, phone, current_balance) VALUES ('ACHU CYLNCER WALA', NULL, 6600) ON CONFLICT (phone) DO UPDATE SET current_balance = EXCLUDED.current_balance;
INSERT INTO customers (name_address, phone, current_balance) VALUES ('JAMEEL S-AREA', '3333555355', 0) ON CONFLICT (phone) DO UPDATE SET current_balance = EXCLUDED.current_balance;
INSERT INTO customers (name_address, phone, current_balance) VALUES ('QARI SAHAB', NULL, 5000) ON CONFLICT (phone) DO UPDATE SET current_balance = EXCLUDED.current_balance;
INSERT INTO customers (name_address, phone, current_balance) VALUES ('ASAD gali no.23', NULL, 5000) ON CONFLICT (phone) DO UPDATE SET current_balance = EXCLUDED.current_balance;
INSERT INTO customers (name_address, phone, current_balance) VALUES ('ABDULLAH FAIZI gali no.9', NULL, 2000) ON CONFLICT (phone) DO UPDATE SET current_balance = EXCLUDED.current_balance;
INSERT INTO customers (name_address, phone, current_balance) VALUES ('WAHAB PANI WALA', NULL, 700) ON CONFLICT (phone) DO UPDATE SET current_balance = EXCLUDED.current_balance;
INSERT INTO customers (name_address, phone, current_balance) VALUES ('SAKHI BHAI BAZAR WALY', '3022318721', 4000) ON CONFLICT (phone) DO UPDATE SET current_balance = EXCLUDED.current_balance;
INSERT INTO customers (name_address, phone, current_balance) VALUES ('ASIF JHON gali no.25', '3432001394', 5000) ON CONFLICT (phone) DO UPDATE SET current_balance = EXCLUDED.current_balance;
INSERT INTO customers (name_address, phone, current_balance) VALUES ('SAJID gali no.8', NULL, 5000) ON CONFLICT (phone) DO UPDATE SET current_balance = EXCLUDED.current_balance;
INSERT INTO customers (name_address, phone, current_balance) VALUES ('MOOSA gali no.15', '314218205', 1000) ON CONFLICT (phone) DO UPDATE SET current_balance = EXCLUDED.current_balance;
INSERT INTO customers (name_address, phone, current_balance) VALUES ('ZEESHAN ROBBAN gali no.13', NULL, 5000) ON CONFLICT (phone) DO UPDATE SET current_balance = EXCLUDED.current_balance;
INSERT INTO customers (name_address, phone, current_balance) VALUES ('JAMEEL S-AREA', NULL, 5000) ON CONFLICT (phone) DO UPDATE SET current_balance = EXCLUDED.current_balance;
INSERT INTO customers (name_address, phone, current_balance) VALUES ('BUTT BUILDING WALA', NULL, 15750) ON CONFLICT (phone) DO UPDATE SET current_balance = EXCLUDED.current_balance;
INSERT INTO customers (name_address, phone, current_balance) VALUES ('ABRO KA LARKO', NULL, 2000) ON CONFLICT (phone) DO UPDATE SET current_balance = EXCLUDED.current_balance;
INSERT INTO customers (name_address, phone, current_balance) VALUES ('MUNEER BHATTI gali no.5', NULL, 4000) ON CONFLICT (phone) DO UPDATE SET current_balance = EXCLUDED.current_balance;
INSERT INTO customers (name_address, phone, current_balance) VALUES ('MUEEZ S-AREA', NULL, 500) ON CONFLICT (phone) DO UPDATE SET current_balance = EXCLUDED.current_balance;
INSERT INTO customers (name_address, phone, current_balance) VALUES ('AKMAL SAHAB HEAD COUNSTABLE', NULL, 4500) ON CONFLICT (phone) DO UPDATE SET current_balance = EXCLUDED.current_balance;
INSERT INTO customers (name_address, phone, current_balance) VALUES ('MUNEER ALI MECHANIC gali', NULL, 9000) ON CONFLICT (phone) DO UPDATE SET current_balance = EXCLUDED.current_balance;
INSERT INTO customers (name_address, phone, current_balance) VALUES ('JALAAL WALI GALI KAMRAN', NULL, 4500) ON CONFLICT (phone) DO UPDATE SET current_balance = EXCLUDED.current_balance;
INSERT INTO customers (name_address, phone, current_balance) VALUES ('BUDHA SUZUKI WALA 3000', NULL, 3000) ON CONFLICT (phone) DO UPDATE SET current_balance = EXCLUDED.current_balance;
INSERT INTO customers (name_address, phone, current_balance) VALUES ('SAMI BHAI WELDING', NULL, 0) ON CONFLICT (phone) DO UPDATE SET current_balance = EXCLUDED.current_balance;
INSERT INTO customers (name_address, phone, current_balance) VALUES ('gali no.24', '3171039864', 5000) ON CONFLICT (phone) DO UPDATE SET current_balance = EXCLUDED.current_balance;
INSERT INTO customers (name_address, phone, current_balance) VALUES ('UMAR FRIENDS BIRYANI', '3009251490', 7000) ON CONFLICT (phone) DO UPDATE SET current_balance = EXCLUDED.current_balance;
INSERT INTO customers (name_address, phone, current_balance) VALUES ('WAHAB PANI WALA', NULL, 4300) ON CONFLICT (phone) DO UPDATE SET current_balance = EXCLUDED.current_balance;
INSERT INTO customers (name_address, phone, current_balance) VALUES ('GHULAM ALI gali no.4', NULL, 2500) ON CONFLICT (phone) DO UPDATE SET current_balance = EXCLUDED.current_balance;
INSERT INTO customers (name_address, phone, current_balance) VALUES ('LADIES PPP', NULL, 18500) ON CONFLICT (phone) DO UPDATE SET current_balance = EXCLUDED.current_balance;
INSERT INTO customers (name_address, phone, current_balance) VALUES ('NISAR HARDWARE', '3208718491', 12300) ON CONFLICT (phone) DO UPDATE SET current_balance = EXCLUDED.current_balance;
INSERT INTO customers (name_address, phone, current_balance) VALUES ('DR.ADNAN 11000', '3112940623', 11000) ON CONFLICT (phone) DO UPDATE SET current_balance = EXCLUDED.current_balance;
INSERT INTO customers (name_address, phone, current_balance) VALUES ('MUNEER BHAI PnT', '3132092592', 5000) ON CONFLICT (phone) DO UPDATE SET current_balance = EXCLUDED.current_balance;
INSERT INTO customers (name_address, phone, current_balance) VALUES ('ATIF JALAAL WALI GALI', NULL, 4500) ON CONFLICT (phone) DO UPDATE SET current_balance = EXCLUDED.current_balance;
INSERT INTO customers (name_address, phone, current_balance) VALUES ('ASLAM BHAI gali no.10', '3036392280', 32500) ON CONFLICT (phone) DO UPDATE SET current_balance = EXCLUDED.current_balance;
INSERT INTO customers (name_address, phone, current_balance) VALUES ('FARAASAT BHAI PnT', NULL, 0) ON CONFLICT (phone) DO UPDATE SET current_balance = EXCLUDED.current_balance;
INSERT INTO customers (name_address, phone, current_balance) VALUES ('SAMSON KHOKHAR', '3009227856', 24500) ON CONFLICT (phone) DO UPDATE SET current_balance = EXCLUDED.current_balance;
INSERT INTO customers (name_address, phone, current_balance) VALUES ('ARSHAD gali no.11', '3222961505', 11000) ON CONFLICT (phone) DO UPDATE SET current_balance = EXCLUDED.current_balance;
INSERT INTO customers (name_address, phone, current_balance) VALUES ('SHUMAILA CHRISTIAN', NULL, 10000) ON CONFLICT (phone) DO UPDATE SET current_balance = EXCLUDED.current_balance;
INSERT INTO customers (name_address, phone, current_balance) VALUES ('PATRAS KHOKHAR', NULL, 9000) ON CONFLICT (phone) DO UPDATE SET current_balance = EXCLUDED.current_balance;
INSERT INTO customers (name_address, phone, current_balance) VALUES ('AKHTAR PATHAN', NULL, 51000) ON CONFLICT (phone) DO UPDATE SET current_balance = EXCLUDED.current_balance;
INSERT INTO customers (name_address, phone, current_balance) VALUES ('DHOBI SAMNAY WALA', NULL, 4000) ON CONFLICT (phone) DO UPDATE SET current_balance = EXCLUDED.current_balance;
INSERT INTO customers (name_address, phone, current_balance) VALUES ('KHALID DOODH WALA', NULL, 3500) ON CONFLICT (phone) DO UPDATE SET current_balance = EXCLUDED.current_balance;
INSERT INTO customers (name_address, phone, current_balance) VALUES ('SALEEM MOBILE PIPE FACTORY', NULL, 9500) ON CONFLICT (phone) DO UPDATE SET current_balance = EXCLUDED.current_balance;
INSERT INTO customers (name_address, phone, current_balance) VALUES ('SAEED PATHAN', NULL, 31500) ON CONFLICT (phone) DO UPDATE SET current_balance = EXCLUDED.current_balance;
INSERT INTO customers (name_address, phone, current_balance) VALUES ('SAFDAR gali no.2', NULL, 4500) ON CONFLICT (phone) DO UPDATE SET current_balance = EXCLUDED.current_balance;
INSERT INTO customers (name_address, phone, current_balance) VALUES ('PnT B-5 AIJAZ BHAI', '3233336916', 20000) ON CONFLICT (phone) DO UPDATE SET current_balance = EXCLUDED.current_balance;
INSERT INTO customers (name_address, phone, current_balance) VALUES ('IMRAN gali no.25', '3453294651', 4500) ON CONFLICT (phone) DO UPDATE SET current_balance = EXCLUDED.current_balance;
INSERT INTO customers (name_address, phone, current_balance) VALUES ('AMEEN CHURCH CHRISTIAN ABADI', '3113846810', 6000) ON CONFLICT (phone) DO UPDATE SET current_balance = EXCLUDED.current_balance;
INSERT INTO customers (name_address, phone, current_balance) VALUES ('USMAN FILTER WALA', '3082411820', 6000) ON CONFLICT (phone) DO UPDATE SET current_balance = EXCLUDED.current_balance;
INSERT INTO customers (name_address, phone, current_balance) VALUES ('LADIES gali no.13', NULL, 9500) ON CONFLICT (phone) DO UPDATE SET current_balance = EXCLUDED.current_balance;
INSERT INTO customers (name_address, phone, current_balance) VALUES ('ABDUL SATTAR ABRO', '3002740858', 21000) ON CONFLICT (phone) DO UPDATE SET current_balance = EXCLUDED.current_balance;
INSERT INTO customers (name_address, phone, current_balance) VALUES ('TANVEER BRABAR WALA GHAR', NULL, 4500) ON CONFLICT (phone) DO UPDATE SET current_balance = EXCLUDED.current_balance;
INSERT INTO customers (name_address, phone, current_balance) VALUES ('PADRI JACKOB', '3069167771', 5000) ON CONFLICT (phone) DO UPDATE SET current_balance = EXCLUDED.current_balance;
INSERT INTO customers (name_address, phone, current_balance) VALUES ('SHAIR WALI BUILDING SUNNY BHAI', NULL, 4500) ON CONFLICT (phone) DO UPDATE SET current_balance = EXCLUDED.current_balance;
INSERT INTO customers (name_address, phone, current_balance) VALUES ('JABIN ASLAM PANI WALI GALI', '3442924160', 5000) ON CONFLICT (phone) DO UPDATE SET current_balance = EXCLUDED.current_balance;
INSERT INTO customers (name_address, phone, current_balance) VALUES ('AZHAR TOWER WALI GALI', NULL, 8600) ON CONFLICT (phone) DO UPDATE SET current_balance = EXCLUDED.current_balance;
INSERT INTO customers (name_address, phone, current_balance) VALUES ('SAJID KA BHAI gali no.8', NULL, 5000) ON CONFLICT (phone) DO UPDATE SET current_balance = EXCLUDED.current_balance;
INSERT INTO customers (name_address, phone, current_balance) VALUES ('SALEEM MAMU WALA HOTEL', NULL, 3500) ON CONFLICT (phone) DO UPDATE SET current_balance = EXCLUDED.current_balance;
INSERT INTO customers (name_address, phone, current_balance) VALUES ('ARSHAD BHAI NIMKO WALA', '3132478842', 5000) ON CONFLICT (phone) DO UPDATE SET current_balance = EXCLUDED.current_balance;
`;

module.exports = { schemaSql, insertSql };
