const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host: 'localhost',
  user: 'cougar',          // 방금 만든 사용자
  password: 'wild',        // cougar 계정 비밀번호
  database: 'mdi_db',      // 이미 생성된 DB
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

module.exports = pool;
