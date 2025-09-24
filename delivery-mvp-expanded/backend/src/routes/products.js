const express = require('express');
const router = express.Router();
const products = require('../controllers/products');
const auth = require('../middleware/auth');
const admin = require('../middleware/admin');

router.get('/:storeId/products', products.listByStore);
router.post('/', auth, admin, products.create);
router.put('/:id', auth, admin, products.update);
router.delete('/:id', auth, admin, products.remove);

module.exports = router;
