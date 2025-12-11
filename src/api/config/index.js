// src/api/config/index.js
const path = require('path');

const ROOT = path.join(__dirname, '..', '..');
const DATA_DIR = path.join(ROOT, 'data');

module.exports = {
  ROOT,
  DATA_DIR,
  DATA_FILES: {
    products: path.join(DATA_DIR, 'products.json'),
    sales: path.join(DATA_DIR, 'sales.json'),
    users: path.join(DATA_DIR, 'users.json'),
  },
};
