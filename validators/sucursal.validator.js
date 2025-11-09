const { body, param } = require('express-validator');

const sucursalValidator = {
    crear: [
        body('nombre').notEmpty().withMessage('El nombre es requerido')
            .isLength({ min: 2, max: 100 }).withMessage('Nombre debe tener entre 2 y 100 caracteres'),
        body('direccion').optional({ checkFalsy: true })
            .isLength({ max: 255 }).withMessage('Dirección muy larga'),
        body('telefono').optional({ checkFalsy: true })
            .isLength({ min: 8, max: 15 }).withMessage('Teléfono debe tener entre 8 y 15 caracteres')
    ],
    
    actualizar: [
        param('id').isInt().withMessage('ID debe ser un número entero'),
        body('nombre').optional().isLength({ min: 2, max: 100 }),
        body('direccion').optional({ checkFalsy: true }).isLength({ max: 255 }),
        body('telefono').optional({ checkFalsy: true })
            .isLength({ min: 8, max: 15 })
    ],
    
    id: [
        param('id').isInt().withMessage('ID debe ser un número entero')
    ]
};

module.exports = sucursalValidator;