// controllers/deviceController.js
const deviceService = require('../services/deviceService'); 

exports.getAllDevices = async (req, res) => {
  try {
    const devices = await deviceService.getAllDevices();
    res.json(devices);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Device 조회 실패' });
  }
};

exports.createDevice = async (req, res) => {
  try {
    const id_device = await deviceService.createDevice(req.body);
    res.json({ id_device });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Device 추가 실패' });
  }
};
