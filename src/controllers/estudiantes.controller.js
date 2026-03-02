const db = require('../config/db');

const obtenerEstudiantes = async (req, res) => {
  try {
    const resultado = await db.query('SELECT * FROM estudiantes');
    res.json(resultado.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al obtener estudiantes' });
  }
};

const crearEstudiante = async (req, res) => {
  try {
    const { nombre, email } = req.body;

    const resultado = await db.query(
      'INSERT INTO estudiantes(nombre,email) VALUES($1,$2) RETURNING *',
      [nombre, email]
    );

    res.status(201).json(resultado.rows[0]);

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al crear estudiante' });
  }
};

module.exports = {
  obtenerEstudiantes,
  crearEstudiante
};