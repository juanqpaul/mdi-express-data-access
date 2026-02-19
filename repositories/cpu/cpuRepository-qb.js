// repositories/cpu/cpuRepository-qb.js
const knex = require('../../models/qb/knex');

exports.findAll = async () => {
  return await knex('cpu').select('*');
};

exports.insert = async (cpu) => {
  const [id] = await knex('cpu').insert(cpu);
  return id;
};
