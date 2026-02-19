// controllers/cpuController.js
const cpuService = require('../services/cpuService'); 

exports.getAllCpus = async (req, res) => {
  try {
    const cpus = await cpuService.getAllCpus();
    res.json(cpus);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'CPU 조회 실패' });
  }
};

exports.createCpu = async (req, res) => {
  try {
    const id_cpu = await cpuService.createCpu(req.body);
    res.json({ id_cpu });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'CPU 추가 실패' });
  }
};
