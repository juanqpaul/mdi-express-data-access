// models/knex.js
const knex = require('knex');

const db = knex({
  client: 'mysql2',
  connection: {
    host: 'localhost',
    user: 'cougar',       // DB 사용자
    password: 'wild',     // DB 비밀번호
    database: 'mdi_db'    // DB 이름
  },
  pool: { min: 0, max: 10 }
});

module.exports = db;
