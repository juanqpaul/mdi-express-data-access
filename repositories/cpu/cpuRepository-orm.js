// repositories/cpu/cpuRepository-orm.js
const Cpu = require('../../models/orm/cpu');

exports.findAll = async () => {
  return await Cpu.findAll();
};

exports.insert = async (cpu) => {
  const newCpu = await Cpu.create(cpu);
  return newCpu.id_cpu;
};
