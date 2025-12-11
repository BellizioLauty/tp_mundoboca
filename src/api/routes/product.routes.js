// src/api/routes/product.routes.js
const express = require('express');
const router = express.Router();
const productController = require('../controllers/product.controller');
const upload = require('../middlewares/upload');

// API endpoints
router.get('/all', productController.getAllActive);
router.get('/', productController.getPaginated);
router.get('/:id', productController.getById);
router.post('/', upload.single('image'), productController.create);
router.put('/:id', upload.single('image'), productController.update);
router.delete('/:id', productController.hide);
router.post('/:id/activate', productController.activate);

module.exports = router;
