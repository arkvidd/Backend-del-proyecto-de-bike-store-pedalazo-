const express = require('express');
const ProductosController = require('../controllers/productos.controller');
const auth = require('../middleware/auth');

const router = express.Router();
const productosController = new ProductosController();

router.get('/', auth, (req, res) => productosController.obtenerProductos(req, res));
router.get('/:id', auth, (req, res) => productosController.obtenerProductoPorId(req, res));
router.post('/', auth, (req, res) => productosController.agregarProducto(req, res));
router.put('/:id', auth, (req, res) => productosController.actualizarProducto(req, res));
router.delete('/:id', auth, (req, res) => productosController.eliminarProducto(req, res));

module.exports = router;
