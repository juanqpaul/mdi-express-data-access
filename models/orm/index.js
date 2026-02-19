// models/index.js
const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('mdi_db', 'cougar', 'wild', {
  host: 'localhost',
  dialect: 'mysql',
  logging: false,
});

module.exports = sequelize;
