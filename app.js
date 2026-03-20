// Configuración principal del servidor
const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();

// Middlewares
app.use(cors());
app.use(bodyParser.json());

// Conexión a MongoDB
mongoose.connect('mongodb://localhost:27017/authDB')
    .then(() => console.log("Conectado a MongoDB"))
    .catch(err => console.log(err));

// Rutas
app.use('/api', require('./routes/auth'));

// Servidor
app.listen(3000, () => {
    console.log("Servidor corriendo en puerto 3000");
});