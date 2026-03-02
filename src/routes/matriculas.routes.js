const express = require('express');
const router = express.Router();

const {
    obtenerMatriculas,
    crearMatricula,
    eliminarMatricula
} = require('../controllers/matriculas.controller');

router.get('/', obtenerMatriculas);
router.post('/', crearMatricula);
router.delete('/:id', eliminarMatricula);

module.exports = router;