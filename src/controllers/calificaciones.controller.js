const Calificacion = require('../models/calificaciones.model');

exports.getAll = async (req, res) => {
  const data = await Calificacion.getAll();
  res.json(data);
};

exports.getById = async (req, res) => {
  const data = await Calificacion.getById(req.params.id);
  if (!data) return res.status(404).json({ error: 'No encontrada' });
  res.json(data);
};

exports.create = async (req, res) => {
  const { estudiante_id, curso_id, nota } = req.body;
  const nueva = await Calificacion.create(estudiante_id, curso_id, nota);
  res.status(201).json(nueva);
};

exports.update = async (req, res) => {
  const { nota } = req.body;
  const actualizada = await Calificacion.update(req.params.id, nota);
  res.json(actualizada);
};

exports.remove = async (req, res) => {
  await Calificacion.remove(req.params.id);
  res.json({ mensaje: 'Eliminada correctamente' });
};