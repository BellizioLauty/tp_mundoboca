// src/api/models/sales.model.js
const { readJson, writeJson } = require('../utils/file');
const { DATA_FILES } = require('../config');

function all(){
  return readJson(DATA_FILES.sales);
}
function save(sale){
  const list = all();
  list.push(sale);
  writeJson(DATA_FILES.sales, list);
}
function nextId(){
  const list = all();
  return list.length ? Math.max(...list.map(x=>x.id))+1 : 1;
}
module.exports = { all, save, nextId };
