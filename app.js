const express = require('express');
const path = require('path');
const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Servir archivos estáticos desde la carpeta 'public'
app.use(express.static('public'));

// Rutas
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/acerca', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'about.html'));
});

app.get('/contacto', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'contact.html'));
});

// Ruta POST /contacto para procesar el formulario
app.post('/contacto', (req, res) => {
  const { nombre, mensaje } = req.body;
  res.send(`
    <!doctype html>
    <html lang="es">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>Contacto recibido</title>
      <link rel="stylesheet" href="style.css" />
    </head>
    <body>
      <div class="container">
        <h1>¡Gracias por tu mensaje ${nombre ? nombre : ''}!</h1>
        <div id="message-container">
          <p><strong>Tú mensaje:</strong> ${mensaje ? mensaje : ''}</p>
        </div>
          <a href="/contacto" class="button-link">Volver al formulario</a>
      </div>
    </body>
    </html>
  `);
});

// Middleware básico para manejo de errores
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: '¡Algo salió mal!' });
});

// Iniciar servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en el puerto ${PORT}`);
});