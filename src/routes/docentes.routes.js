const express = require('express');
const router = express.Router();
const { body } = require('express-validator');

const {
    obtenerDocentes,
    crearDocente,
    actualizarDocente,
    eliminarDocente
} = require('../controllers/docentes.controller');

router.get('/', obtenerDocentes);

router.post(
    '/',
    [
        body('nombre').notEmpty().withMessage('El nombre es obligatorio'),
        body('email').isEmail().withMessage('Debe ser un email válido'),
        body('especialidad').notEmpty().withMessage('La especialidad es obligatoria')
    ],
    crearDocente
);

router.put(
    '/:id',
    [
        body('nombre').notEmpty(),
        body('email').isEmail(),
        body('especialidad').notEmpty()
    ],
    actualizarDocente
);

router.delete('/:id', eliminarDocente);

module.exports = router;