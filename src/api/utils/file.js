// src/api/utils/file.js
const fs = require('fs');

function readJson(p){
  if(!fs.existsSync(p)) return [];
  try { return JSON.parse(fs.readFileSync(p, 'utf8')); }
  catch(e){ return []; }
}
function writeJson(p, d){ fs.writeFileSync(p, JSON.stringify(d, null, 2)); }

module.exports = { readJson, writeJson };
