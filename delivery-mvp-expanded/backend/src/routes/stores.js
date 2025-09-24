const express = require('express');
const router = express.Router();
const stores = require('../controllers/stores');
const auth = require('../middleware/auth');
const admin = require('../middleware/admin');

router.get('/', stores.list);
router.post('/', auth, admin, stores.create);
router.put('/:id', auth, admin, stores.update);
router.delete('/:id', auth, admin, stores.remove);

module.exports = router;
