const express = require('express');
const router = express.Router();
const connection = require('../db/connection');
const { validationResult } = require('express-validator');
const sucursalValidator = require('../validators/sucursal.validator');

const handleValidationErrors = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    next();
};

// GET /apiv2/sucursal - Obtener todas las sucursales
router.get('/', (req, res) => {
    connection.query('SELECT * FROM sucursal', (error, rows) => {
        if (error) {
            return res.status(500).json({ error: error.message });
        }
        res.status(200).json(rows);
    });
});

// POST /apiv2/sucursal - Crear sucursal
router.post('/', sucursalValidator.crear, handleValidationErrors, (req, res) => {
    const { nombre, direccion, telefono } = req.body;
    
    const nuevaSucursal = {
        nombre,
        direccion: direccion || null,
        telefono: telefono || null
    };

    connection.query('INSERT INTO sucursal SET ?', nuevaSucursal, (error, results) => {
        if (error) {
            return res.status(500).json({ error: error.message });
        }
        res.status(201).json({
            message: 'Sucursal creada exitosamente',
            id: results.insertId,
            sucursal: { idsucursal: results.insertId, ...nuevaSucursal }
        });
    });
});

// PUT /apiv2/sucursal/:id - Actualizar sucursal
router.put('/:id', sucursalValidator.actualizar, handleValidationErrors, (req, res) => {
    const id = req.params.id;
    const datos = req.body;

    connection.query('UPDATE sucursal SET ? WHERE idsucursal = ?', [datos, id], (error, results) => {
        if (error) {
            return res.status(500).json({ error: error.message });
        }
        if (results.affectedRows === 0) {
            return res.status(404).json({ message: 'Sucursal no encontrada' });
        }
        res.status(200).json({ message: 'Sucursal actualizada exitosamente' });
    });
});

// DELETE /apiv2/sucursal/:id - Eliminar sucursal
router.delete('/:id', sucursalValidator.id, handleValidationErrors, (req, res) => {
    const id = req.params.id;
    
    connection.query('DELETE FROM sucursal WHERE idsucursal = ?', [id], (error, results) => {
        if (error) {
            return res.status(500).json({ error: error.message });
        }
        if (results.affectedRows === 0) {
            return res.status(404).json({ message: 'Sucursal no encontrada' });
        }
        res.status(200).json({ message: 'Sucursal eliminada exitosamente' });
    });
});

module.exports = router;