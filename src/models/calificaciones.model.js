const pool = require('../config/db');

const getAll = async () => {
  const result = await pool.query('SELECT * FROM calificaciones ORDER BY id');
  return result.rows;
};

const getById = async (id) => {
  const result = await pool.query(
    'SELECT * FROM calificaciones WHERE id = $1',
    [id]
  );
  return result.rows[0];
};

const create = async (estudiante_id, curso_id, nota) => {
  const result = await pool.query(
    `INSERT INTO calificaciones (estudiante_id, curso_id, nota)
     VALUES ($1, $2, $3)
     RETURNING *`,
    [estudiante_id, curso_id, nota]
  );
  return result.rows[0];
};

const update = async (id, nota) => {
  const result = await pool.query(
    `UPDATE calificaciones
     SET nota = $1
     WHERE id = $2
     RETURNING *`,
    [nota, id]
  );
  return result.rows[0];
};

const remove = async (id) => {
  await pool.query('DELETE FROM calificaciones WHERE id = $1', [id]);
};

module.exports = {
  getAll,
  getById,
  create,
  update,
  remove
};