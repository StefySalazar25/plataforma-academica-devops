const express = require('express');
const router = express.Router();
const { body } = require('express-validator');

const {
    obtenerCursos,
    crearCurso,
    actualizarCurso,
    eliminarCurso
} = require('../controllers/cursos.controller');

router.get('/', obtenerCursos);

router.post(
    '/',
    [
        body('nombre').notEmpty().withMessage('El nombre es obligatorio'),
        body('docente_id').isInt().withMessage('Debe enviar un docente válido')
    ],
    crearCurso
);

router.put('/:id', actualizarCurso);

router.delete('/:id', eliminarCurso);

module.exports = router;