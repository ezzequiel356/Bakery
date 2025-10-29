// server/db.js
const mysql = require('mysql2/promise');
const dotenv = require('dotenv');
dotenv.config();

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10
});

// Log de conexión al inicio
(async () => {
  try {
    const conn = await pool.getConnection();
    console.log('✅ MySQL OK:', await conn.query('SELECT 1 + 1 AS r'));
    conn.release();
  } catch (e) {
    console.error('❌ MySQL FAIL:', e.message);
  }
})();

module.exports = pool;
