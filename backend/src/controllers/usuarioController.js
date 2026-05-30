const Usuario = require("../models/Usuario");

const crearUsuario = async (req, res) => {
    try {
        const usuario = new Usuario(req.body);

        await usuario.save();

        res.json(usuario);

    } catch (error) {
        res.status(500).json(error);
    }
};

const listarUsuarios = async (req, res) => {
    const usuarios = await Usuario.find();

    res.json(usuarios);
};

module.exports = {
    crearUsuario,
    listarUsuarios
};

