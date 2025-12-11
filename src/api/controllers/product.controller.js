// src/api/controllers/product.controller.js
const path = require('path');
const productModel = require('../models/product.model');
const { readJson, writeJson } = require('../utils/file');
const { DATA_FILES } = require('../config');

exports.getAllActive = (req, res) => {
  const all = productModel.all();
  const filtered = all.filter(p => p.active);
  res.json({ total: filtered.length, products: filtered });
};

exports.getPaginated = (req, res) => {
  const all = productModel.all();
  const page = parseInt(req.query.page||'1');
  const limit = parseInt(req.query.limit||'6');
  const category = req.query.category || 'all';
  let filtered = all.filter(p => p.active);
  if(category && category !== 'all') filtered = filtered.filter(p => p.category === category);
  const total = filtered.length;
  const start = (page-1)*limit;
  const slice = filtered.slice(start, start+limit);
  res.json({ total, page, perPage: limit, products: slice });
};

exports.getById = (req, res) => {
  const p = productModel.findById(req.params.id);
  if(!p) return res.status(404).json({ error: 'no existe' });
  res.json(p);
};

exports.create = (req, res) => {
  const all = productModel.all();
  const nextId = productModel.nextId();
  const body = req.body;
  const image = req.file ? '/uploads/' + req.file.filename : (body.image || '');
  const item = {
    id: nextId,
    name: body.name || 'sin nombre',
    desc: body.desc || '',
    price: parseInt(body.price || 0),
    category: body.category || 'general',
    image,
    active: true,
    stock: parseInt(body.stock || 50)
  };
  productModel.save(item);
  res.redirect('/admin/dashboard');
};

exports.update = (req, res) => {
  const id = parseInt(req.params.id);
  const p = productModel.findById(id);
  if(!p) return res.status(404).send('no existe');
  const b = req.body;
  const changes = {
    name: b.name || p.name,
    desc: b.desc || p.desc,
    price: parseInt(b.price||p.price),
    category: b.category || p.category,
    stock: parseInt(b.stock||p.stock),
  };
  if(req.file) changes.image = '/uploads/' + req.file.filename;
  productModel.update(id, changes);
  res.redirect('/admin/dashboard');
};

exports.hide = (req, res) => {
  const id = parseInt(req.params.id);
  const p = productModel.findById(id);
  if(!p) return res.status(404).send('no existe');
  productModel.update(id, { active: false });
  res.redirect('/admin/dashboard');
};

exports.activate = (req, res) => {
  const id = parseInt(req.params.id);
  const p = productModel.findById(id);
  if(!p) return res.status(404).send('no existe');
  productModel.update(id, { active: true });
  res.redirect('/admin/dashboard');
};
