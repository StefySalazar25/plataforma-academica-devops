const pool = require('../config/db');
const { validationResult } = require('express-validator');

const obtenerDocentes = async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM docentes ORDER BY id');
        res.json(result.rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const crearDocente = async (req, res) => {

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errores: errors.array() });
    }

    try {
        const { nombre, email, especialidad } = req.body;

        const result = await pool.query(
            'INSERT INTO docentes (nombre, email, especialidad) VALUES ($1, $2, $3) RETURNING *',
            [nombre, email, especialidad]
        );

        res.status(201).json(result.rows[0]);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const actualizarDocente = async (req, res) => {

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errores: errors.array() });
    }

    try {
        const { id } = req.params;
        const { nombre, email, especialidad } = req.body;

        const result = await pool.query(
            'UPDATE docentes SET nombre=$1, email=$2, especialidad=$3 WHERE id=$4 RETURNING *',
            [nombre, email, especialidad, id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Docente no encontrado' });
        }

        res.json(result.rows[0]);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const eliminarDocente = async (req, res) => {
    try {
        const { id } = req.params;

        const result = await pool.query(
            'DELETE FROM docentes WHERE id=$1 RETURNING *',
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Docente no encontrado' });
        }

        res.json({ mensaje: 'Docente eliminado correctamente' });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = {
    obtenerDocentes,
    crearDocente,
    actualizarDocente,
    eliminarDocente
};