require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');
const fs = require('fs');
const path = require('path');
const ExcelJS = require('exceljs');
const { schemaSql, insertSql } = require('./db_init.sql');

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Database connection pool
const connectionString = process.env.DATABASE_URL || 
  (process.env.DB_USER ? `postgres://${process.env.DB_USER}:${process.env.DB_PASSWORD}@${process.env.DB_HOST}:${process.env.DB_PORT}/${process.env.DB_NAME}` : undefined);

const pool = new Pool({
  connectionString,
  ssl: (connectionString && !connectionString.includes('localhost')) ? { rejectUnauthorized: false } : false
});

// Database initialization logic
const initDb = async () => {
  try {
    const res = await pool.query("SELECT to_regclass('public.customers')");
    if (!res.rows[0].to_regclass) {
      console.log('Tables not found. Initializing database...');
      
      await pool.query(schemaSql);
      console.log('Schema created.');

      await pool.query(insertSql);
      console.log('Initial data seeded.');
    } else {
      // Migrate existing table to add status column if it doesn't exist
      try {
        await pool.query("ALTER TABLE transactions ADD COLUMN IF NOT EXISTS status VARCHAR(20) DEFAULT 'Pending'");
      } catch(e) {
        console.error('Migration failed:', e.message);
      }

      // Migrate updated_at
      try {
        await pool.query("ALTER TABLE transactions ADD COLUMN IF NOT EXISTS updated_at TIMESTAMP");
      } catch(e) {
        console.error('Migration updated_at failed:', e.message);
      }

      // Initialize expenses table
      try {
        await pool.query(`
          CREATE TABLE IF NOT EXISTS expenses (
            id SERIAL PRIMARY KEY,
            description TEXT NOT NULL,
            amount DECIMAL(12, 2) NOT NULL,
            category VARCHAR(50),
            timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
          )
        `);
      } catch(e) {
        console.error('Expense table init failed:', e.message);
      }

      // Initialize/Seed tanker_settings
      try {
        await pool.query(`
          CREATE TABLE IF NOT EXISTS tanker_settings (
            id SERIAL PRIMARY KEY,
            name VARCHAR(50) UNIQUE NOT NULL,
            t_key VARCHAR(50) NOT NULL,
            rate DECIMAL(12, 2) NOT NULL,
            icon VARCHAR(10) DEFAULT '🚛'
          )
        `);
        await pool.query(`
          INSERT INTO tanker_settings (name, t_key, rate, icon) VALUES 
          ('Tanker', 'tanker', 4000, '🚛'),
          ('Shehzore', 'shehzore', 3000, '🚚'),
          ('half suzuki', 'half_suzuki', 600, '🚙'),
          ('1 suzuki', 'one_suzuki', 1000, '🚐'),
          ('1.5 suzuki', 'one_five_suzuki', 2000, '🏎️')
          ON CONFLICT (name) DO NOTHING
        `);
      } catch(e) {
        console.error('Tanker settings init failed:', e.message);
      }
    }
  } catch (err) {
    console.error('Database initialization failed:', err);
  }
};

// Test connection and initialize
pool.query('SELECT NOW()', (err, res) => {
  if (err) {
    console.error('Database connection error:', err);
  } else {
    console.log('Database connected at:', res.rows[0].now);
    initDb();
  }
});

// 1. Customer Lookup Logic
app.get('/api/customers/search', async (req, res) => {
  const { query } = req.query;
  try {
    const result = await pool.query(
      `SELECT * FROM customers 
       WHERE phone = $1 
       OR name_address ILIKE $2 
       OR cnic = $3 
       LIMIT 10`,
      [query, `%${query}%`, query]
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
});

// 2. New Booking / Transaction
app.post('/api/bookings', async (req, res) => {
  const { customer_id, tanker_type, amount_charged, amount_paid, name_address, phone, cnic } = req.body;
  
  // Validations
  if (phone && !/^\d{11}$/.test(phone)) {
    return res.status(400).json({ error: 'Phone number must be exactly 11 digits' });
  }
  if (cnic && !/^\d{13}$/.test(cnic)) {
    return res.status(400).json({ error: 'CNIC must be exactly 13 digits' });
  }
  if (!name_address || name_address.trim() === '') {
    return res.status(400).json({ error: 'Name / Address is required' });
  }
  if (parseFloat(amount_paid) < 0) {
    return res.status(400).json({ error: 'Amount paid cannot be negative' });
  }

  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    
    let current_customer_id = customer_id;
    let existing_balance = 0;

    // Handle new customer case
    if (!current_customer_id) {
      const newCust = await client.query(
        'INSERT INTO customers (name_address, phone, cnic, current_balance) VALUES ($1, $2, $3, $4) RETURNING id',
        [name_address, phone || null, cnic || null, 0]
      );
      current_customer_id = newCust.rows[0].id;
    } else {
      const cust = await client.query('SELECT current_balance FROM customers WHERE id = $1', [current_customer_id]);
      existing_balance = parseFloat(cust.rows[0].current_balance);
    }

    // Insert transaction
    const transResult = await client.query(
      'INSERT INTO transactions (customer_id, tanker_type, amount_charged, amount_paid) VALUES ($1, $2, $3, $4) RETURNING *',
      [current_customer_id, tanker_type, amount_charged, amount_paid]
    );

    // Calculate new balance
    const new_balance = existing_balance + parseFloat(amount_charged) - parseFloat(amount_paid);
    
    // Update customer balance
    await client.query('UPDATE customers SET current_balance = $1 WHERE id = $2', [new_balance, current_customer_id]);
    
    await client.query('COMMIT');
    
    res.json({
      success: true,
      transaction: transResult.rows[0],
      new_balance: new_balance,
      existing_balance: existing_balance
    });
  } catch (err) {
    await client.query('ROLLBACK');
    console.error(err);
    res.status(500).json({ error: 'Transaction failed' });
  } finally {
    client.release();
  }
});

// Helper to get Current Shift Start in UTC based on PKT (UTC+5)
function getPKTShiftStart() {
  const now = new Date();
  const pktTime = new Date(now.getTime() + (5 * 60 * 60 * 1000));
  const hours = pktTime.getUTCHours();
  
  const shiftStartPKT = new Date(pktTime);
  shiftStartPKT.setUTCMinutes(0, 0, 0, 0);
  
  if (hours >= 8 && hours < 20) {
    shiftStartPKT.setUTCHours(8);
  } else if (hours >= 20) {
    shiftStartPKT.setUTCHours(20);
  } else {
    shiftStartPKT.setUTCDate(shiftStartPKT.getUTCDate() - 1);
    shiftStartPKT.setUTCHours(20);
  }
  
  return new Date(shiftStartPKT.getTime() - (5 * 60 * 60 * 1000));
}

// 3. Get Orders List
app.get('/api/orders', async (req, res) => {
  try {
    const shiftStart = getPKTShiftStart().toISOString();
    const result = await pool.query(
      `SELECT t.*, c.name_address, c.phone 
       FROM transactions t 
       JOIN customers c ON t.customer_id = c.id 
       WHERE t.status = 'Pending' 
          OR (t.status NOT IN ('Pending', 'Archived') AND COALESCE(t.updated_at, t.timestamp) >= $1)
       ORDER BY COALESCE(t.updated_at, t.timestamp) DESC 
       LIMIT 50`,
       [shiftStart]
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
});

// 4. Update Order Status
app.patch('/api/orders/:id/status', async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  try {
    await pool.query('UPDATE transactions SET status = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2', [status, id]);
    res.json({ success: true, status });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
});

// 5. Export Orders
app.get('/api/orders/export', async (req, res) => {
  const { period } = req.query;
  let dateFilter = '';
  
  if (period === 'day') {
    dateFilter = "WHERE t.timestamp >= CURRENT_DATE";
  } else if (period === 'month') {
    dateFilter = "WHERE t.timestamp >= date_trunc('month', CURRENT_DATE)";
  }

  try {
    const result = await pool.query(
      `SELECT t.id, c.name_address, c.phone, t.tanker_type, t.amount_charged, t.amount_paid, t.status, t.timestamp 
       FROM transactions t 
       JOIN customers c ON t.customer_id = c.id 
       ${dateFilter}
       ORDER BY t.timestamp DESC`
    );

    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet('Orders');

    worksheet.columns = [
      { header: 'ID', key: 'id', width: 10 },
      { header: 'Customer Name', key: 'customer', width: 30 },
      { header: 'Phone', key: 'phone', width: 15 },
      { header: 'Tanker Type', key: 'tanker_type', width: 20 },
      { header: 'Amount Charged', key: 'amount_charged', width: 15 },
      { header: 'Amount Paid', key: 'amount_paid', width: 15 },
      { header: 'Status', key: 'status', width: 15 },
      { header: 'Date', key: 'date', width: 25 }
    ];

    worksheet.getRow(1).font = { bold: true };
    worksheet.getRow(1).fill = {
      type: 'pattern',
      pattern: 'solid',
      fgColor: { argb: 'FFE0E0E0' }
    };

    result.rows.forEach(row => {
      worksheet.addRow({
        id: row.id,
        customer: row.name_address,
        phone: row.phone || 'N/A',
        tanker_type: row.tanker_type,
        amount_charged: row.amount_charged,
        amount_paid: row.amount_paid,
        status: row.status || 'Pending',
        date: new Date(row.timestamp).toLocaleString()
      });
    });

    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.setHeader('Content-Disposition', `attachment; filename="orders_${period || 'all'}.xlsx"`);

    await workbook.xlsx.write(res);
    res.end();
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
});

// 6. Daily Analytics (Updated to include Expenses)
app.get('/api/analytics/daily', async (req, res) => {
  const { period } = req.query;
  let dateFilter = 'WHERE timestamp >= CURRENT_DATE'; // default today

  if (period === 'yesterday') {
    dateFilter = 'WHERE timestamp >= CURRENT_DATE - 1 AND timestamp < CURRENT_DATE';
  } else if (period === 'week') {
    dateFilter = 'WHERE timestamp >= CURRENT_DATE - INTERVAL \'7 days\'';
  } else if (period === 'month') {
    dateFilter = "WHERE timestamp >= date_trunc('month', CURRENT_DATE)";
  } else if (period === 'all') {
    dateFilter = '';
  }

  try {
    const revenueRes = await pool.query(
      `SELECT 
        COUNT(*) as total_bookings,
        COALESCE(SUM(amount_charged), 0) as total_revenue,
        COALESCE(SUM(amount_paid), 0) as total_collected,
        COALESCE(SUM(amount_charged - amount_paid), 0) as total_pending
       FROM transactions 
       ${dateFilter}`
    );

    const expenseRes = await pool.query(
      `SELECT COALESCE(SUM(amount), 0) as total_expenses 
       FROM expenses 
       ${dateFilter}`
    );

    const revenue = revenueRes.rows[0];
    const expenses = expenseRes.rows[0].total_expenses;
    const net_profit = parseFloat(revenue.total_revenue) - parseFloat(expenses);

    res.json({
      ...revenue,
      total_expenses: expenses,
      net_profit: net_profit
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
});

// 7. Customer Ledger / History
app.get('/api/customers/:id/ledger', async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query(
      `SELECT tanker_type, amount_charged, amount_paid, (amount_charged - amount_paid) as balance_change, timestamp 
       FROM transactions 
       WHERE customer_id = $1 
       ORDER BY timestamp DESC`,
      [id]
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
});

// 8. Debtors List
app.get('/api/customers/debtors', async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT * FROM customers 
       WHERE current_balance > 0 
       ORDER BY current_balance DESC`
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
});

// 9. Daily Closing Report (Excel)
app.get('/api/reports/daily-closing', async (req, res) => {
  try {
    const analytics = await pool.query(
      `SELECT 
        COUNT(*) as total_bookings,
        COALESCE(SUM(amount_charged), 0) as total_revenue,
        COALESCE(SUM(amount_paid), 0) as total_collected,
        COALESCE(SUM(amount_charged - amount_paid), 0) as total_pending
       FROM transactions 
       WHERE timestamp >= CURRENT_DATE`
    );

    const orders = await pool.query(
      `SELECT t.*, c.name_address 
       FROM transactions t 
       JOIN customers c ON t.customer_id = c.id 
       WHERE t.timestamp >= CURRENT_DATE
       ORDER BY t.timestamp ASC`
    );

    const stats = analytics.rows[0];
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet('Daily Closing');

    // Title & Summary
    worksheet.mergeCells('A1:D1');
    worksheet.getCell('A1').value = `Daily Closing Report - ${new Date().toLocaleDateString()}`;
    worksheet.getCell('A1').font = { size: 16, bold: true };
    worksheet.getCell('A1').alignment = { horizontal: 'center' };

    worksheet.addRow([]);
    worksheet.addRow(['Summary Metrics']);
    worksheet.addRow(['Total Bookings', stats.total_bookings]);
    worksheet.addRow(['Total Revenue', `PKR ${stats.total_revenue}`]);
    worksheet.addRow(['Total Collected', `PKR ${stats.total_collected}`]);
    worksheet.addRow(['Total Outstanding', `PKR ${stats.total_pending}`]);
    worksheet.addRow([]);

    // Order Details
    worksheet.addRow(['Detail Orders']);
    const headerRow = worksheet.addRow(['Customer', 'Tanker', 'Charged', 'Paid', 'Status']);
    headerRow.font = { bold: true };

    orders.rows.forEach(order => {
      worksheet.addRow([
        order.name_address,
        order.tanker_type,
        order.amount_charged,
        order.amount_paid,
        order.status || 'Pending'
      ]);
    });

    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.setHeader('Content-Disposition', `attachment; filename="daily_closing_${new Date().toISOString().split('T')[0]}.xlsx"`);

    await workbook.xlsx.write(res);
    res.end();
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
});

// 9b. Shift Closing Report (Excel)
app.get('/api/reports/shift-closing', async (req, res) => {
  try {
    const shiftStart = getPKTShiftStart().toISOString();
    
    const analytics = await pool.query(
      `SELECT 
        COUNT(*) as total_bookings,
        COALESCE(SUM(amount_charged), 0) as total_revenue,
        COALESCE(SUM(amount_paid), 0) as total_collected,
        COALESCE(SUM(amount_charged - amount_paid), 0) as total_pending
       FROM transactions 
       WHERE timestamp >= $1`,
      [shiftStart]
    );

    const orders = await pool.query(
      `SELECT t.*, c.name_address 
       FROM transactions t 
       JOIN customers c ON t.customer_id = c.id 
       WHERE t.timestamp >= $1
       ORDER BY t.timestamp ASC`,
      [shiftStart]
    );

    const stats = analytics.rows[0];
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet('Shift Closing');

    // Title & Summary
    worksheet.mergeCells('A1:D1');
    worksheet.getCell('A1').value = `Shift Closing Report - ${new Date().toLocaleString()}`;
    worksheet.getCell('A1').font = { size: 16, bold: true };
    worksheet.getCell('A1').alignment = { horizontal: 'center' };

    worksheet.addRow([]);
    worksheet.addRow(['Summary Metrics']);
    worksheet.addRow(['Total Bookings', stats.total_bookings]);
    worksheet.addRow(['Total Revenue', `PKR ${stats.total_revenue}`]);
    worksheet.addRow(['Total Collected', `PKR ${stats.total_collected}`]);
    worksheet.addRow(['Total Outstanding', `PKR ${stats.total_pending}`]);
    worksheet.addRow([]);

    // Order Details
    worksheet.addRow(['Detail Orders']);
    const headerRow = worksheet.addRow(['Customer', 'Tanker', 'Charged', 'Paid', 'Status']);
    headerRow.font = { bold: true };

    orders.rows.forEach(order => {
      worksheet.addRow([
        order.name_address,
        order.tanker_type,
        order.amount_charged,
        order.amount_paid,
        order.status || 'Pending'
      ]);
    });

    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.setHeader('Content-Disposition', `attachment; filename="shift_closing_${new Date().toISOString().split('T')[0]}.xlsx"`);

    await workbook.xlsx.write(res);
    res.end();
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
});

// 9c. End Shift
app.post('/api/shift/end', async (req, res) => {
  try {
    await pool.query("UPDATE transactions SET status = 'Archived' WHERE status IN ('Placed', 'Completed')");
    res.json({ success: true, message: 'Shift ended and completed orders archived.' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
});

// 10. Expenses Endpoints
app.post('/api/expenses', async (req, res) => {
  const { description, amount, category } = req.body;
  try {
    const result = await pool.query(
      'INSERT INTO expenses (description, amount, category) VALUES ($1, $2, $3) RETURNING *',
      [description, amount, category]
    );
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
});

app.get('/api/expenses', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM expenses ORDER BY timestamp DESC LIMIT 50');
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
});

// 11. Tanker Settings
app.get('/api/settings/tankers', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM tanker_settings ORDER BY id ASC');
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});

module.exports = app;
