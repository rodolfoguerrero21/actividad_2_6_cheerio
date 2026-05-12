const fs = require('fs');
const path = require('path');
const cheerio = require('cheerio');

const obtenerLibros = () => {

    const rutaArchivo = path.join(__dirname, '../../public/catalogo.html');

    const html = fs.readFileSync(rutaArchivo, 'utf-8');

    const $ = cheerio.load(html);

    const libros = [];

    $('.libro').each((index, element) => {

        const libro = {
            id: $(element).attr('data-id'),
            categoria: $(element).attr('data-categoria'),
            titulo: $(element).find('.titulo').text(),
            autor: $(element).find('.autor').text(),
            isbn: $(element).find('.isbn').text(),
            estado: $(element).find('.estado').text()
        };

        libros.push(libro);

    });

    return libros;
};

const obtenerLibrosDisponibles = () => {

    const libros = obtenerLibros();

    return libros.filter(libro =>
        libro.estado.toLowerCase() === 'disponible'
    );

};

const obtenerLibrosPorCategoria = (categoria) => {

    const libros = obtenerLibros();

    return libros.filter(libro =>
        libro.categoria.toLowerCase() === categoria.toLowerCase()
    );

};

module.exports = {
    obtenerLibros,
    obtenerLibrosDisponibles,
    obtenerLibrosPorCategoria
};