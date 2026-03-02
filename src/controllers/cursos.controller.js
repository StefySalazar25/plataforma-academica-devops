const pool = require('../config/db');
const { validationResult } = require('express-validator');

const obtenerCursos = async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT cursos.*, docentes.nombre AS docente_nombre
            FROM cursos
            LEFT JOIN docentes ON cursos.docente_id = docentes.id
            ORDER BY cursos.id
        `);

        res.json(result.rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const crearCurso = async (req, res) => {

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errores: errors.array() });
    }

    try {
        const { nombre, descripcion, docente_id } = req.body;

        const result = await pool.query(
            'INSERT INTO cursos (nombre, descripcion, docente_id) VALUES ($1, $2, $3) RETURNING *',
            [nombre, descripcion, docente_id]
        );

        res.status(201).json(result.rows[0]);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const actualizarCurso = async (req, res) => {

    try {
        const { id } = req.params;
        const { nombre, descripcion, docente_id } = req.body;

        const result = await pool.query(
            'UPDATE cursos SET nombre=$1, descripcion=$2, docente_id=$3 WHERE id=$4 RETURNING *',
            [nombre, descripcion, docente_id, id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Curso no encontrado' });
        }

        res.json(result.rows[0]);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const eliminarCurso = async (req, res) => {
    try {
        const { id } = req.params;

        const result = await pool.query(
            'DELETE FROM cursos WHERE id=$1 RETURNING *',
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Curso no encontrado' });
        }

        res.json({ mensaje: 'Curso eliminado correctamente' });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = {
    obtenerCursos,
    crearCurso,
    actualizarCurso,
    eliminarCurso
};