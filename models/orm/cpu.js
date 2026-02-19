// models/cpu.js
const { DataTypes } = require('sequelize');
const sequelize = require('./index');

const Cpu = sequelize.define('Cpu', {
  id_cpu: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  name_cpu: DataTypes.STRING,
  release_cpu: { type: DataTypes.INTEGER, allowNull: false },
  core_cpu: DataTypes.INTEGER,
  thread_cpu: DataTypes.INTEGER,
  maxghz_cpu: DataTypes.FLOAT,
  minghz_cpu: DataTypes.FLOAT,
  type_code_cpu: { type: DataTypes.STRING, defaultValue: 'UNDEFINED' },
  manf_code_cpu: { type: DataTypes.STRING, defaultValue: 'UNDEFINED' },
}, {
  tableName: 'cpu',
  timestamps: false,
});

module.exports = Cpu;
