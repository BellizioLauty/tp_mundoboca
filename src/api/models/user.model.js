// src/api/models/user.model.js
const { readJson, writeJson } = require('../utils/file');
const { DATA_FILES } = require('../config');

function all(){ return readJson(DATA_FILES.users); }
function findByEmail(email){ return all().find(u => u.email === email); }
function save(u){ const list = all(); list.push(u); writeJson(DATA_FILES.users, list); }
module.exports = { all, findByEmail, save };
