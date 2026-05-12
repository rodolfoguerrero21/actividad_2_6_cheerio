const express = require('express');

const router = express.Router();

const libroController = require('../controllers/libroController');

router.get('/libros', libroController.obtenerLibros);

router.get('/libros/disponibles', libroController.obtenerDisponibles);

router.get('/libros/categoria/:categoria', libroController.obtenerPorCategoria);

module.exports = router;