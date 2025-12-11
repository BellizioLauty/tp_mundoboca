// src/api/controllers/sales.controller.js
const productModel = require('../models/product.model');
const salesModel = require('../models/sales.model');
const { readJson, writeJson } = require('../utils/file');
const { DATA_FILES } = require('../config');

exports.createSale = (req, res) => {
  const data = readJson(DATA_FILES.sales);
  const body = req.body;
  const nextId = salesModel.nextId();
  if(!body.items || !body.items.length) return res.status(400).json({ error: 'carrito vacio' });
  let total = 0;
  for(const it of body.items){
    const q = parseInt(it.quantity||0);
    const pprice = parseInt(it.price||0);
    total += pprice * q;
  }
  const sale = { id: nextId, userName: body.userName||'invitado', items: body.items, total, date: new Date().toISOString() };

  // restar stock
  const products = productModel.all();
  for(const it of sale.items){
    const prod = products.find(p => p.id === parseInt(it.id));
    if(prod){
      prod.stock = Math.max(0, (prod.stock||0) - (parseInt(it.quantity)||0));
    }
  }
  writeJson(DATA_FILES.products, products);

  salesModel.save(sale);
  res.json({ ok:true, saleId: sale.id, total });
};

exports.list = (req, res) => {
  const data = salesModel.all();
  res.json(data);
};

exports.exportCsv = (req, res) => {
  const data = salesModel.all();
  let csv = 'id,userName,date,total,items\n';
  for(const s of data){
    const items = s.items.map(i=>i.quantity+'x'+i.name).join('|');
    csv += `${s.id},"${s.userName}","${s.date}",${s.total},"${items}"\n`;
  }
  res.header('Content-Type','text/csv');
  res.attachment('ventas.csv');
  res.send(csv);
};
