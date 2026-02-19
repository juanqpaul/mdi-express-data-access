// repositories/device/deviceRepository-orm.js
const Device = require('../../models/orm/device');

exports.findAll = async () => {
  return await Device.findAll();
};

exports.insert = async (device) => {
  const newDevice = await Device.create(device);
  return newDevice.id_device;
};
