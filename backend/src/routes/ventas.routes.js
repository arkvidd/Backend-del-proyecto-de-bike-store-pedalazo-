const express = require('express');
const router = express.Router();
const { getVentas } = require('../controllers/ventas.controller');
const auth = require('../middleware/auth');

router.get('/', auth, getVentas);

module.exports = router;
