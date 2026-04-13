const express = require('express');
const path = require('path');
const { faker } = require('@faker-js/faker');
const app = express();
const { productos } = require('./productos');
let visitCounter = 0;
let messages = [];

// Middleware para parsear JSON
app.use(express.json());

// Middleware para parsear datos de formularios (application/x-www-form-urlencoded)
app.use(express.urlencoded({ extended: true }));

// Middleware básico para manejo de errores
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: '¡Algo salió mal!' });
});

// Set resources path
app.use(express.static(path.join(__dirname, 'public')));

// Rutas
app.get('/', (req, res) => {
  visitCounter++;
  res.sendFile(path.join(__dirname, 'public', 'main.html'));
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
        <h2>Has seleccionado: ${language}</h2>
      </div>
    </body>
    </html>
  `);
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
          <h2>Has visitado la página principal ${visitCounter} veces.</h2>
        </div>
      </body>
    </html>
  `);
});

app.get('/mensajes', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'messages.html'));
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
  messages.push({ nombre, mensaje });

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
      </div>
    </body>
    </html>
  `);
});

app.get('/products', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'products.html'));
});

app.get('/frase', (req, res) => {
  const phrase = faker.hacker.phrase();
  const jsonResponse = { phrase };
  res.json(jsonResponse);
});

// APIS
app.get('/api/productos', (req, res) => {
  res.json(productos);
});

app.post('/api/contacto', (req, res) => {
  const { name, message } = req.body;
  res.json({ name, message });
});

// Iniciar servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en el puerto ${PORT}`);
});