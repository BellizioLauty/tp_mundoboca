// src/api/routes/admin.routes.js
const express = require('express');
const router = express.Router();
const adminController = require('../controllers/admin.controller');
const productController = require('../controllers/product.controller');
const upload = require('../middlewares/upload');
const ensureAdmin = require('../middlewares/ensureAdmin'); // ✅ CORRECTO

// views
router.get('/login', adminController.loginView);
router.post('/login', adminController.loginPost);
router.get('/logout', adminController.logout);

// dashboard & product views
router.get('/dashboard', ensureAdmin, adminController.dashboard);
router.get('/product/new', ensureAdmin, adminController.newProductView);
router.get('/product/edit/:id', ensureAdmin, adminController.editProductView);
router.get('/export-sales', ensureAdmin, adminController.exportSales);

// product actions
router.post('/product', ensureAdmin, upload.single('image'), (req, res) => productController.create(req, res));
router.put('/product/:id', ensureAdmin, upload.single('image'), (req, res) => productController.update(req, res));
router.post('/product/:id/activate', ensureAdmin, (req, res) => productController.activate(req, res));
router.post('/product/:id/delete', ensureAdmin, (req, res) => productController.hide(req, res));

module.exports = router;
