// src/api/models/product.model.js
const { readJson, writeJson } = require('../utils/file');
const { DATA_FILES } = require('../config');

function all(){
  return readJson(DATA_FILES.products);
}
function findById(id){
  return all().find(p => p.id === parseInt(id));
}
function save(product){
  const list = all();
  list.push(product);
  writeJson(DATA_FILES.products, list);
}
function update(id, changes){
  const list = all();
  const idx = list.findIndex(p => p.id === parseInt(id));
  if(idx === -1) return null;
  list[idx] = Object.assign({}, list[idx], changes);
  writeJson(DATA_FILES.products, list);
  return list[idx];
}
function nextId(){
  const list = all();
  return list.length ? Math.max(...list.map(x=>x.id))+1 : 1;
}
module.exports = { all, findById, save, update, nextId };
