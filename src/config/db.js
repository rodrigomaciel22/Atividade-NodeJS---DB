import mysql from 'mysql2/promise'
import dotenv from 'dotenv'

dotenv.config()

// Pool de conexões: reaproveita conexões abertas em vez de criar uma por requisição
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'classic_rock_store',
  waitForConnections: true,
  connectionLimit: 10,
})

export default pool
