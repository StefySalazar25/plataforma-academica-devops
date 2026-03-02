const pool = require('../config/db');

const obtenerMatriculas = async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT 
                matriculas.id,
                estudiantes.nombre AS estudiante,
                cursos.nombre AS curso,
                matriculas.fecha
            FROM matriculas
            JOIN estudiantes ON matriculas.estudiante_id = estudiantes.id
            JOIN cursos ON matriculas.curso_id = cursos.id
            ORDER BY matriculas.id
        `);

        res.json(result.rows);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const crearMatricula = async (req, res) => {
    try {
        const { estudiante_id, curso_id } = req.body;

        const result = await pool.query(
            'INSERT INTO matriculas (estudiante_id, curso_id) VALUES ($1, $2) RETURNING *',
            [estudiante_id, curso_id]
        );

        res.status(201).json(result.rows[0]);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const eliminarMatricula = async (req, res) => {
    try {
        const { id } = req.params;

        const result = await pool.query(
            'DELETE FROM matriculas WHERE id=$1 RETURNING *',
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Matrícula no encontrada' });
        }

        res.json({ mensaje: 'Matrícula eliminada correctamente' });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = {
    obtenerMatriculas,
    crearMatricula,
    eliminarMatricula
};