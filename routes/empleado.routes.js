const express = require('express');
const router = express.Router();
const connection = require('../db/connection');
const { validationResult } = require('express-validator');
const empleadoValidator = require('../validators/empleado.validator');

// Middleware para manejar errores de validación
const handleValidationErrors = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    next();
};

// GET /apiv2/empleado - Obtener todos los empleados
router.get('/', (req, res) => {
    connection.query(
        'SELECT id, nombre, apellido, telefono, direccion, salario_base, idsucursal FROM empleado',
        (error, rows) => {
            if (error) {
                return res.status(500).json({ error: error.message });
            }
            res.status(200).json(rows);
        }
    );
});

// GET /apiv2/empleado/:id - Obtener un empleado por ID
router.get('/:id', empleadoValidator.id, handleValidationErrors, (req, res) => {
    const id = req.params.id;
    connection.query(
        'SELECT id, nombre, apellido, telefono, direccion, salario_base, idsucursal FROM empleado WHERE id = ?',
        [id],
        (error, rows) => {
            if (error) {
                return res.status(500).json({ error: error.message });
            }
            if (rows.length === 0) {
                return res.status(404).json({ message: 'Empleado no encontrado' });
            }
            res.status(200).json(rows[0]);
        }
    );
});

// POST /apiv2/empleado - Crear un empleado
router.post('/', empleadoValidator.crear, handleValidationErrors, (req, res) => {
    const { nombre, apellido, telefono, direccion, salario_base, idsucursal } = req.body;
    
    const nuevoEmpleado = {
        nombre,
        apellido,
        telefono: telefono || null,
        direccion: direccion || null,
        salario_base: salario_base || null,
        idsucursal: idsucursal || null
    };

    connection.query('INSERT INTO empleado SET ?', nuevoEmpleado, (error, results) => {
        if (error) {
            return res.status(500).json({ error: error.message });
        }
        res.status(201).json({
            message: 'Empleado creado exitosamente',
            id: results.insertId,
            empleado: { id: results.insertId, ...nuevoEmpleado }
        });
    });
});

// PUT /apiv2/empleado/:id - Actualizar un empleado
router.put('/:id', empleadoValidator.actualizar, handleValidationErrors, (req, res) => {
    const id = req.params.id;
    const datos = req.body;

    connection.query('UPDATE empleado SET ? WHERE id = ?', [datos, id], (error, results) => {
        if (error) {
            return res.status(500).json({ error: error.message });
        }
        if (results.affectedRows === 0) {
            return res.status(404).json({ message: 'Empleado no encontrado' });
        }
        res.status(200).json({ message: 'Empleado actualizado exitosamente' });
    });
});

// DELETE /apiv2/empleado/:id - Eliminar un empleado
router.delete('/:id', empleadoValidator.id, handleValidationErrors, (req, res) => {
    const id = req.params.id;
    
    connection.query('DELETE FROM empleado WHERE id = ?', [id], (error, results) => {
        if (error) {
            return res.status(500).json({ error: error.message });
        }
        if (results.affectedRows === 0) {
            return res.status(404).json({ message: 'Empleado no encontrado' });
        }
        res.status(200).json({ message: 'Empleado eliminado exitosamente' });
    });
});

// POST /apiv2/empleado/salario/:id - Calcular salario total
router.post('/salario/:id', empleadoValidator.salario, handleValidationErrors, (req, res) => {
    const id = req.params.id;
    const { bonos, descuentos } = req.body;

    connection.query('SELECT salario_base FROM empleado WHERE id = ?', [id], (error, rows) => {
        if (error) {
            return res.status(500).json({ error: error.message });
        }
        if (rows.length === 0) {
            return res.status(404).json({ message: 'Empleado no encontrado' });
        }

        const salarioBase = parseFloat(rows[0].salario_base) || 0;
        const salarioTotal = salarioBase + parseFloat(bonos) - parseFloat(descuentos);

        res.status(200).json({
            salario_base: salarioBase,
            bonos: parseFloat(bonos),
            descuentos: parseFloat(descuentos),
            salario_total: salarioTotal.toFixed(2)
        });
    });
});

// POST /apiv2/empleado/comision/:id - Calcular comisión
router.post('/comision/:id', empleadoValidator.comision, handleValidationErrors, (req, res) => {
    const id = req.params.id;
    const { venta_mensual } = req.body;

    connection.query('SELECT salario_base FROM empleado WHERE id = ?', [id], (error, rows) => {
        if (error) {
            return res.status(500).json({ error: error.message });
        }
        if (rows.length === 0) {
            return res.status(404).json({ message: 'Empleado no encontrado' });
        }

        const salarioBase = parseFloat(rows[0].salario_base) || 0;
        const ventaMensual = parseFloat(venta_mensual);
        const comision = (ventaMensual * 0.05) + (salarioBase * 0.05);

        res.status(200).json({
            salario_base: salarioBase,
            venta_mensual: ventaMensual,
            comision_venta: (ventaMensual * 0.05).toFixed(2),
            comision_salario: (salarioBase * 0.05).toFixed(2),
            comision_total: comision.toFixed(2)
        });
    });
});

// GET /apiv2/empleado/conteo - Contar empleados
router.get('/especial/conteo', (req, res) => {
    connection.query('SELECT COUNT(*) as total FROM empleado', (error, results) => {
        if (error) {
            return res.status(500).json({ error: error.message });
        }
        res.status(200).json({
            total: results[0].total,
            message: `Total de empleados: ${results[0].total}`
        });
    });
});

// GET /apiv2/empleado/empleadosucursal - Empleados con sucursal
router.get('/especial/empleadosucursal', (req, res) => {
    const query = `
        SELECT 
            e.id,
            e.nombre,
            e.apellido,
            e.telefono,
            e.direccion,
            e.salario_base,
            s.nombre AS sucursal
        FROM empleado e
        INNER JOIN sucursal s ON e.idsucursal = s.idsucursal
    `;
    
    connection.query(query, (error, rows) => {
        if (error) {
            return res.status(500).json({ error: error.message });
        }
        res.status(200).json(rows);
    });
});

module.exports = router;