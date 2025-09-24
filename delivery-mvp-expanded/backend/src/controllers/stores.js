const { Store } = require('../models');

exports.list = async (req, res) => {
  const stores = await Store.findAll();
  res.json(stores);
};

exports.create = async (req, res) => {
  const { name, description, address } = req.body;
  if(!name) return res.status(400).json({ error: 'name required' });
  const s = await Store.create({ name, description, address });
  res.json(s);
};

exports.update = async (req, res) => {
  const id = req.params.id;
  const s = await Store.findByPk(id);
  if(!s) return res.status(404).json({ error: 'not found' });
  await s.update(req.body);
  res.json(s);
};

exports.remove = async (req, res) => {
  const id = req.params.id;
  const s = await Store.findByPk(id);
  if(!s) return res.status(404).json({ error: 'not found' });
  await s.destroy();
  res.json({ ok: true });
};
