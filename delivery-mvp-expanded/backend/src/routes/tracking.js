const express = require('express');
const router = express.Router();
const { Tracking } = require('../models');

router.post('/:orderId', async (req, res) => {
  const { lat, lng, deliveryPartnerId } = req.body;
  const t = await Tracking.create({ orderId: req.params.orderId, lat, lng, deliveryPartnerId });
  res.json(t);
});

router.get('/:orderId', async (req, res) => {
  const list = await Tracking.findAll({ where: { orderId: req.params.orderId }, order: [['timestamp', 'DESC']], limit: 1 });
  res.json(list[0] || null);
});

module.exports = router;
