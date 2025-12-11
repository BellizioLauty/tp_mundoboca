// src/api/routes/sales.routes.js
const express = require('express');
const router = express.Router();
const salesController = require('../controllers/sales.controller');

router.post('/', salesController.createSale);
router.get('/', salesController.list);
router.get('/export', salesController.exportCsv);

module.exports = router;
