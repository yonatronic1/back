const { Pool } = require('pg');

const pool = new Pool({
  user: 'tutorconnect_user',
  host: 'localhost',
  database: 'tutorconnect',
  password: 'StrongPass123!',
  port: 5432,
});

module.exports = pool;
