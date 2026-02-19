// repositories/member/memberRepository-raw.js
const pool = require('../../models/raw/db');

exports.findAll = async () => {
  const [rows] = await pool.query('SELECT * FROM member');
  return rows;
};

exports.insert = async (member) => {
  const [result] = await pool.query(
    `INSERT INTO member (name_member, email_member, role_member)
     VALUES (?, ?, ?)`,
    [
      member.name_member,
      member.email_member,
      member.role_member,
    ]
  );
  return result.insertId;
};
