// services/memberService.js
const memberRepository = require('../repositories/member/memberRepository-raw');
// const memberRepository = require('../repositories/member/memberRepository-qb');
// const memberRepository = require('../repositories/member//memberRepository-orm');

exports.getAllMembers = async () => {
  return await memberRepository.findAll();
};

exports.createMember = async (memberData) => {
  return await memberRepository.insert(memberData);
};
