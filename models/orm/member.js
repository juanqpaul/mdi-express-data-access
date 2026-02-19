// models/member.js
const { DataTypes } = require('sequelize');
const sequelize = require('./index');

const Member = sequelize.define('Member', {
  id_member: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  id: { type: DataTypes.STRING(50), allowNull: false, unique: true },
  pass: { type: DataTypes.STRING, allowNull: false },
  name: { type: DataTypes.STRING(100), allowNull: false },
  email: { type: DataTypes.STRING, allowNull: false, unique: true },
  regist_day: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
  role: { type: DataTypes.STRING(20), defaultValue: 'member' },
  status: { type: DataTypes.STRING(20), defaultValue: 'ACTIVE' },
  email_verified: { type: DataTypes.CHAR(1), defaultValue: 'N' },
  fail_count: { type: DataTypes.INTEGER, defaultValue: 0 },
  last_login: DataTypes.DATE,
  updated_at: DataTypes.DATE,
  deleted_at: DataTypes.DATE,
}, {
  tableName: 'member',
  timestamps: false,
});

module.exports = Member;
