const express = require('express');
const router = express.Router();

const cpuController = require('../controllers/cpuController');
const deviceController = require('../controllers/deviceController');
const memberController = require('../controllers/memberController');

// CPU
router.get('/api/cpus', cpuController.getAllCpus);
router.post('/api/cpus', cpuController.createCpu);

// Device
router.get('/api/devices', deviceController.getAllDevices);
router.post('/api/devices', deviceController.createDevice);

// Member
router.get('/api/members', memberController.getAllMembers);
router.post('/api/members', memberController.createMember);

module.exports = router;
