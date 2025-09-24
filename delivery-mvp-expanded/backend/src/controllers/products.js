const { Product } = require('../models');

exports.listByStore = async (req, res) => {
  const storeId = req.params.storeId;
  const products = await Product.findAll({ where: { storeId }});
  res.json(products);
};

exports.create = async (req, res) => {
  const { storeId, name, price, stock } = req.body;
  if(!storeId || !name) return res.status(400).json({ error: 'storeId and name required' });
  const p = await Product.create({ storeId, name, price, stock });
  res.json(p);
};

exports.update = async (req, res) => {
  const p = await Product.findByPk(req.params.id);
  if(!p) return res.status(404).json({ error: 'not found' });
  await p.update(req.body);
  res.json(p);
};

exports.remove = async (req, res) => {
  const p = await Product.findByPk(req.params.id);
  if(!p) return res.status(404).json({ error: 'not found' });
  await p.destroy();
  res.json({ ok: true });
};
