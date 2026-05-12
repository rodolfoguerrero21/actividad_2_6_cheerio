const libroService = require('../services/libroService');

const obtenerLibros = (req, res) => {

    try {

        const libros = libroService.obtenerLibros();

        res.json({
            exito: true,
            total: libros.length,
            datos: libros
        });

    } catch (error) {

        res.status(500).json({
            exito: false,
            mensaje: 'Error al obtener libros'
        });

    }

};

const obtenerDisponibles = (req, res) => {

    try {

        const libros = libroService.obtenerLibrosDisponibles();

        res.json({
            exito: true,
            total: libros.length,
            datos: libros
        });

    } catch (error) {

        res.status(500).json({
            exito: false,
            mensaje: 'Error al obtener libros disponibles'
        });

    }

};

const obtenerPorCategoria = (req, res) => {

    try {

        const categoria = req.params.categoria;

        const libros = libroService.obtenerLibrosPorCategoria(categoria);

        if (libros.length === 0) {

            return res.status(404).json({
                exito: false,
                mensaje: 'No se encontraron libros para esta categoría'
            });

        }

        res.json({
            exito: true,
            total: libros.length,
            datos: libros
        });

    } catch (error) {

        res.status(500).json({
            exito: false,
            mensaje: 'Error al obtener libros por categoría'
        });

    }

};

module.exports = {
    obtenerLibros,
    obtenerDisponibles,
    obtenerPorCategoria
};