const express = require('express');
const mysql = require('mysql2');

const app = express();
const PORT = 3000;

// Configuración de la conexión a MySQL
const db = mysql.createConnection({
    host: 'db',
    user: 'root',
    password: '1234',
    database: 'pfo2docker'
});

db.connect(err => {
    if (err) {
        console.error('Error al conectar a MySQL:', err);
        process.exit(1);
    }
    console.log('Conectado a MySQL');
});

// Ruta principal
app.get('/', (req, res) => {
    db.query('SELECT * FROM alumnos', (err, results) => {
        if (err) {
            return res.status(500).send('Error al consultar la base de datos');
        }

        let html = '<h1>Lista de Alumnos</h1>';
        results.forEach(row => {
            html += `${row.id} - ${row.nombre}<br>`;
        });
        res.send(html);
    });
});

app.listen(PORT, () => console.log(`Servidor web corriendo en http://localhost:${PORT}`));