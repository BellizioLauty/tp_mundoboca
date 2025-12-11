// src/api/controllers/admin.controller.js
const productModel = require('../models/product.model');
const userModel = require('../models/user.model');
const { readJson } = require('../utils/file');
const { DATA_FILES } = require('../config');

exports.loginView = (req, res) => {
  res.render('login', { error: req.query.error });
};

exports.loginPost = async (req, res) => {
  const { email, password } = req.body;
  const users = userModel.all();
  const u = users.find(x => x.email === email);
  if(!u) return res.redirect('/admin/login?error=1');
  const ok = await require('bcrypt').compare(password, u.password);
  if(!ok) return res.redirect('/admin/login?error=1');
  req.session.user = { id: u.id, email: u.email, name: u.name, role: u.role };
  res.redirect('/admin/dashboard');
};

exports.logout = (req, res) => {
  req.session.destroy(()=>res.redirect('/'));
};

exports.dashboard = (req, res) => {
  const prods = productModel.all();
  res.render('dashboard', { products: prods, user: req.session.user });
};

exports.newProductView = (req, res) => res.render('product_form', { product: null });
exports.editProductView = (req, res) => {
  const prods = productModel.all();
  const p = prods.find(x => x.id === parseInt(req.params.id));
  if(!p) return res.redirect('/admin/dashboard');
  res.render('product_form', { product: p });
};

exports.exportSales = (req, res) => res.redirect('/api/sales/export');
