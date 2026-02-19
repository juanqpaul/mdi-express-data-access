// services/deviceService.js
const deviceRepository = require('../repositories/device/deviceRepository-raw');
// const deviceRepository = require('../repositories/device/deviceRepository-qb');
// const deviceRepository = require('../repositories/device/deviceRepository-orm');

exports.getAllDevices = async () => {
  return await deviceRepository.findAll();
};

exports.createDevice = async (deviceData) => {
  return await deviceRepository.insert(deviceData);
};
