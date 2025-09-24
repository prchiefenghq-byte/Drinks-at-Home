const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { User } = require('../models');
const JWT_SECRET = process.env.JWT_SECRET || 'secret123';

router.post('/signup', async (req, res) => {
  const { name, email, phone, password, role } = req.body;
  if(!email || !password) return res.status(400).json({ error: 'email & password required' });
  try {
    const hash = await bcrypt.hash(password, 8);
    const user = await User.create({ name, email, phone, passwordHash: hash, role: role || 'customer' });
    return res.json({ id: user.id, email: user.email });
  } catch(e) { return res.status(500).json({ error: e.message }); }
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  if(!email || !password) return res.status(400).json({ error: 'email & password required' });
  const user = await User.findOne({ where: { email }});
  if(!user) return res.status(400).json({ error: 'invalid credentials' });
  const ok = await bcrypt.compare(password, user.passwordHash);
  if(!ok) return res.status(400).json({ error: 'invalid credentials' });
  const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, { expiresIn: '7d' });
  res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role }});
});

module.exports = router;
