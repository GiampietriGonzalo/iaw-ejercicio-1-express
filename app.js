const express = require('express');
const path = require('path');
const app = express();
let visitCounter = 0;

// Middleware para parsear JSON
app.use(express.json());

// Middleware para parsear datos de formularios (application/x-www-form-urlencoded)
app.use(express.urlencoded({ extended: true }));

// Set resources path
app.use(express.static(path.join(__dirname, 'public')));

// Rutas
app.get('/', (req, res) => {
  visitCounter++;
  res.sendFile(path.join(__dirname, 'public', 'main.html'));
});

app.get('/contador', (req, res) => {
  res.send(`
    <html>
      <head>
        <title>Contador de visitas</title>
        <link rel="stylesheet" href="style.css"/>

        <script src="scripts.js" defer></script>
      </head>
      <body>
        <div id="topnav-container"></div>
        <div class="container">
          <h1>Contador de visitas</h1>
          <p>Has visitado la página principal ${visitCounter} veces.</p>
          <a class="button-link" href="/">Volver a inicio</a>
        </div>
      </body>
    </html>
  `);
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
      <script src="scripts.js" defer></script>
    </head>
    <body>
      <div id="topnav-container"></div>
      <div class="container">
        <h1>¡Gracias por tu mensaje ${nombre ? nombre : ''}!</h1>
        <div id="message-container">
          <p><strong>Tú mensaje:</strong> ${mensaje ? mensaje : ''}</p>
        </div>
        <div id="buttons-container">
          <a href="/contacto" class="button-link">Volver al formulario</a>
        </div>
      </div>
    </body>
    </html>
  `);
});

app.get('/selector-lenguajes', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'languagesSelector.html'));
});

app.post('/selector-lenguajes', (req, res) => {
  const { language } = req.body;

  res.send(`
    <!doctype html>
    <html lang="es">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>Lenguaje seleccionado</title>

      <link rel="stylesheet" href="style.css" />
      <script src="scripts.js" defer></script>
    </head>
    <body>
      <div id="topnav-container"></div>
      <div class="container">
        <h1>Lenguaje seleccionado</h1>
        <p>Has seleccionado: ${language}</p>
        <br>
        <div id="buttons-container">
          <a href="/selector-lenguajes" class="button-link">Volver al selector</a>
          <a href="/" class="button-link">Volver a inicio</a>
        </div>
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