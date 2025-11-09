const mysql = require('mysql');
require('dotenv').config();

const connection = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB,
    port: process.env.DB_PORT
});

connection.connect((error) => {
    if (error) {
        console.error('Error al conectar con MySQL:', error);
        process.exit(1);
    }
    console.log('✓ Conectado a MySQL');
});

module.exports = connection;