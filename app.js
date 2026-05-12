const express = require('express');

const app = express();

const libroRoutes = require('./src/routes/libroRoutes');

const PORT = 3000;

app.get('/', (req, res) => {

    res.json({
        exito: true,
        mensaje: 'API Biblioteca IP Santo Tomás funcionando'
    });

});

app.use('/api', libroRoutes);

app.use((req, res) => {

    res.status(404).json({
        exito: false,
        mensaje: 'Ruta no encontrada'
    });

});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en puerto ${PORT}`);
});