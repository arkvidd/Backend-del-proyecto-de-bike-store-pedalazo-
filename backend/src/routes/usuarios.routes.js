const express = require('express');
const router = express.Router();
const { getUsuarios } = require('../controllers/usuarios.controller');
const auth = require('../middleware/auth');

router.get('/', auth, getUsuarios);

module.exports = router;
