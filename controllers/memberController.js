// controllers/memberController.js
const memberService = require('../services/memberService'); 

exports.getAllMembers = async (req, res) => {
  try {
    const members = await memberService.getAllMembers();
    res.json(members);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Member 조회 실패' });
  }
};

exports.createMember = async (req, res) => {
  try {
    const id_member = await memberService.createMember(req.body);
    res.json({ id_member });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Member 추가 실패' });
  }
};
