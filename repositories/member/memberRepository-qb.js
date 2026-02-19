// repositories/member/memberRepository-qb.js
const knex = require('../../models/qb/knex');

exports.findAll = async () => {
  return await knex('member').select('*');
};

exports.insert = async (member) => {
  const [id] = await knex('member').insert(member);
  return id;
};
