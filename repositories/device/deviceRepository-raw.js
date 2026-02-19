// repositories/device/deviceRepository-raw.js
const pool = require('../../models/raw/db');

exports.findAll = async () => {
  const [rows] = await pool.query('SELECT * FROM device');
  return rows;
};

exports.insert = async (device) => {
  const [result] = await pool.query(
    `INSERT INTO device (name_device, type_device, manf_device)
     VALUES (?, ?, ?)`,
    [
      device.name_device,
      device.type_device,
      device.manf_device,
    ]
  );
  return result.insertId;
};
