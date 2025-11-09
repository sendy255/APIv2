const express = require('express');
const helmet = require('helmet');
const morgan = require('morgan');
const cors = require('cors');
const dotenv = require('dotenv');

// Cargar variables de entorno
dotenv.config();

// Importar rutas
const empleadoRoutes = require('./routes/empleado.routes');
const sucursalRoutes = require('./routes/sucursal.routes');

const app = express();

// Middlewares
app.use(helmet());
app.use(morgan('dev'));

// CONFIGURAR CORS - IMPORTANTE
app.use(cors({
    origin: '*', // En producción, especifica tu dominio
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());

// Ruta de prueba
app.get('/', (req, res) => {
    res.json({ 
        message: 'API v2 funcionando correctamente',
        version: '2.0.0'
    });
});

// Rutas de la API
app.use('/apiv2/empleado', empleadoRoutes);
app.use('/apiv2/sucursal', sucursalRoutes);

// Manejo de rutas no encontradas
app.use((req, res) => {
    res.status(404).json({ message: 'Ruta no encontrada' });
});

// Puerto
const PORT = process.env.PORT || 8800;

app.listen(PORT, () => {
    console.log(`🚀 Servidor escuchando en el puerto ${PORT}`);
    console.log(`📍 http://localhost:${PORT}`);
});