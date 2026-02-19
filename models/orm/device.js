// models/device.js
const { DataTypes } = require('sequelize');
const sequelize = require('./index');

const Device = sequelize.define('Device', {
  id_device: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  name_device: DataTypes.STRING,
  id_cpu: DataTypes.INTEGER,
  lineup_device: DataTypes.STRING,
  release_device: DataTypes.INTEGER,
  weight_device: DataTypes.FLOAT,
  type_code_device: { type: DataTypes.STRING, defaultValue: 'UNDEFINED' },
  manf_code_device: { type: DataTypes.STRING, defaultValue: 'UNDEFINED' },
}, {
  tableName: 'device',
  timestamps: false,
});

module.exports = Device;
