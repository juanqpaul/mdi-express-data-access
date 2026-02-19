// services/cpuService.js
const cpuRepository = require('../repositories/cpu/cpuRepository-raw'); 
// const cpuRepository = require('../repositories/cpu/cpuRepository-qb'); 
// const cpuRepository = require('../repositories/cpu/cpuRepository-orm'); 

exports.getAllCpus = async () => {
  return await cpuRepository.findAll();
};

exports.createCpu = async (cpuData) => {
  return await cpuRepository.insert(cpuData);
};
