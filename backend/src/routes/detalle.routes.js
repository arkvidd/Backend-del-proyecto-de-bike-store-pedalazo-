const express = require('express');
const router = express.Router();
const { getDetalle } = require('../controllers/detalle.controller');
const auth = require('../middleware/auth');

router.get('/', auth, getDetalle);

module.exports = router;
