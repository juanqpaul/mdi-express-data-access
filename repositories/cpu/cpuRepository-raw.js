// repositories/cpu/cpuRepository-raw.js
const pool = require('../../models/raw/db');

exports.findAll = async () => {
  const [rows] = await pool.query('SELECT * FROM cpu');
  return rows;
};

exports.insert = async (cpu) => {
  const [result] = await pool.query(
    `INSERT INTO cpu (name_cpu, release_cpu, core_cpu, thread_cpu, maxghz_cpu, minghz_cpu, type_code_cpu, manf_code_cpu)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      cpu.name_cpu,
      cpu.release_cpu,
      cpu.core_cpu,
      cpu.thread_cpu,
      cpu.maxghz_cpu,
      cpu.minghz_cpu,
      cpu.type_code_cpu,
      cpu.manf_code_cpu,
    ]
  );
  return result.insertId;
};
