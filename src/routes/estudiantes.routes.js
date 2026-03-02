const express = require('express');
const router = express.Router();

const {
  obtenerEstudiantes,
  crearEstudiante
} = require('../controllers/estudiantes.controller');

router.get('/', obtenerEstudiantes);

router.post('/', crearEstudiante);

module.exports = router;