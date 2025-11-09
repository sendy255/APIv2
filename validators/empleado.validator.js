const { body, param } = require('express-validator');

const empleadoValidator = {
    crear: [
        body('nombre').notEmpty().withMessage('El nombre es requerido')
            .isLength({ min: 2, max: 100 }).withMessage('Nombre debe tener entre 2 y 100 caracteres'),
        body('apellido').notEmpty().withMessage('El apellido es requerido')
            .isLength({ min: 2, max: 100 }).withMessage('Apellido debe tener entre 2 y 100 caracteres'),
        body('telefono').optional({ checkFalsy: true })
            .isLength({ min: 8, max: 15 }).withMessage('Teléfono debe tener entre 8 y 15 caracteres'),
        body('direccion').optional({ checkFalsy: true })
            .isLength({ max: 255 }).withMessage('Dirección muy larga'),
        body('salario_base').optional({ checkFalsy: true })
            .isFloat({ min: 0 }).withMessage('Salario debe ser un número positivo'),
        body('idsucursal').optional({ checkFalsy: true })
            .isInt({ min: 1 }).withMessage('ID de sucursal debe ser un número entero positivo')
    ],
    
    actualizar: [
        param('id').isInt().withMessage('ID debe ser un número entero'),
        body('nombre').optional().isLength({ min: 2, max: 100 }),
        body('apellido').optional().isLength({ min: 2, max: 100 }),
        body('telefono').optional({ checkFalsy: true })
            .isLength({ min: 8, max: 15 }),
        body('direccion').optional({ checkFalsy: true })
            .isLength({ max: 255 }),
        body('salario_base').optional({ checkFalsy: true })
            .isFloat({ min: 0 }),
        body('idsucursal').optional({ checkFalsy: true })
            .isInt({ min: 1 })
    ],
    
    id: [
        param('id').isInt().withMessage('ID debe ser un número entero')
    ],

    salario: [
        param('id').isInt().withMessage('ID debe ser un número entero'),
        body('bonos').isNumeric().withMessage('Bonos debe ser un número')
            .custom(value => parseFloat(value) >= 0).withMessage('Bonos debe ser positivo'),
        body('descuentos').isNumeric().withMessage('Descuentos debe ser un número')
            .custom(value => parseFloat(value) >= 0).withMessage('Descuentos debe ser positivo')
    ],

    comision: [
        param('id').isInt().withMessage('ID debe ser un número entero'),
        body('venta_mensual').isNumeric().withMessage('Venta mensual debe ser un número')
            .custom(value => parseFloat(value) >= 0).withMessage('Venta mensual debe ser positivo')
    ]
};

module.exports = empleadoValidator;