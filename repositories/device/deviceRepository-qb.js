// repositories/device/deviceRepository-qb.js
const knex = require('../../models/qb/knex');

exports.findAll = async () => {
  return await knex('device').select('*');
};

exports.insert = async (device) => {
  const [id] = await knex('device').insert(device);
  return id;
};
