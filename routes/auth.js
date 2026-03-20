// Rutas para registro y login
const express = require('express');
const router = express.Router();
const Usuario = require('../models/Usuario');

// Registro de usuario
router.post('/registro', async (req, res) => {
    try {
        const { usuario, password } = req.body;

        const nuevoUsuario = new Usuario({ usuario, password });
        await nuevoUsuario.save();

        res.json({ mensaje: "Usuario registrado correctamente" });

    } catch (error) {
        res.status(400).json({ mensaje: "Error al registrar usuario" });
    }
});

// Login
router.post('/login', async (req, res) => {
    const { usuario, password } = req.body;

    const user = await Usuario.findOne({ usuario, password });

    if (user) {
        res.json({ mensaje: "Autenticación satisfactoria" });
    } else {
        res.status(401).json({ mensaje: "Error en la autenticación" });
    }
});

module.exports = router;