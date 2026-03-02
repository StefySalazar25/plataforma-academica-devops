const { Pool } = require('pg');

const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  user: 'postgres',
  password: 'postgres',
  database: 'academico',
  port: 5432
});

module.exports = pool;