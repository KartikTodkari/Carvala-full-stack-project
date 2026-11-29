const mysql = require('mysql2/promise')

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || 'manager',
  port: process.env.DB_PORT || 3306,
  database: process.env.DB_NAME || 'carwaladb',
  ssl: process.env.DB_HOST ? { minVersion: 'TLSv1.2', rejectUnauthorized: true } : null,
  connectionLimit: 10,
})

module.exports = pool

