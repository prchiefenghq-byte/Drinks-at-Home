const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const { Order, OrderItem } = require('../models');
const JWT_SECRET = process.env.JWT_SECRET || 'secret123';
const auth = require('../middleware/auth');

router.post('/', auth, async (req, res) => {
  try {
    const { items, addressId, storeId, paymentMethod } = req.body;
    if(!items || !items.length) return res.status(400).json({ error: 'no items' });
    let total = 0;
    for(const it of items){ total += Number(it.price) * it.quantity; }
    const order = await Order.create({ userId: req.user.id, storeId, totalAmount: total, paymentMethod, paymentStatus: 'unpaid' });
    for(const it of items){
      await OrderItem.create({ orderId: order.id, productName: it.name, quantity: it.quantity, price: it.price });
    }
    res.json({ orderId: order.id });
  } catch(e){ res.status(500).json({ error: e.message }); }
});

router.get('/:id', auth, async (req, res) => {
  const order = await Order.findByPk(req.params.id, { include: [OrderItem] });
  if(!order) return res.status(404).json({ error: 'not found' });
  res.json(order);
});

module.exports = router;
