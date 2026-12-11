const { Pool } = require('pg');

const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'kt3user',
  password: process.env.DB_PASSWORD || 'kt3pass',
  database: process.env.DB_NAME || 'kt3db',
  port: process.env.DB_PORT || 5432,
});

afterAll(async () => {
  await pool.end();
});

test('Подключение к PostgreSQL работает', async () => {
  const res = await pool.query('SELECT 1 AS ok');
  expect(res.rows[0].ok).toBe(1);
});
