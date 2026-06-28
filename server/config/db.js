// config/db.js
// MySQL database connection configuration using mysql2

const mysql = require('mysql2');
require('dotenv').config();

// Create a connection pool for better performance and reliability
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'feedback_db',
  port: process.env.DB_PORT || 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

// Promisify pool for async/await usage
const db = pool.promise();

// Test database connection on startup
(async () => {
  try {
    const conn = await db.getConnection();
    console.log('✅ MySQL Database connected successfully');
    conn.release();
  } catch (err) {
    console.error('❌ MySQL connection failed:', err.message);
    process.exit(1);
  }
})();

module.exports = db;
