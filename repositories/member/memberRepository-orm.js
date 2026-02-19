// repositories/member/memberRepository-orm.js
const Member = require('../../models/orm/member');

exports.findAll = async () => {
  return await Member.findAll();
};

exports.insert = async (member) => {
  const newMember = await Member.create(member);
  return newMember.id_member;
};
