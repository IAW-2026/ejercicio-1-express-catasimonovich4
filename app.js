const express = require("express");
const path = require("path");
const fs = require("fs");
const app = express();

const PORT = process.env.PORT || 3000;

let contadorVisitas = 0;

app
  .use(express.json())
  .use(express.urlencoded({ extended: true }))
  .get("/", (req, res) => {
    contadorVisitas++;
    res.send(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8">
      <title>Contador de visitas</title>
      <link rel="stylesheet" href="/styles.css">
    </head>
    <body>
      <h1>Página principal</h1>
      <p>Esta página fue visitada ${contadorVisitas} veces desde que se inició el servidor.</p>
    </body>
    </html>
  `);
  })
  .get("/styles.css", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "styles.css"));
  })
  .get("/contacto", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "contacto.html"));
  })
  .post("/contacto", (req, res) => {
    const { nombre, mensaje } = req.body;
    console.log(`Nuevo mensaje de contacto: ${nombre}: ${mensaje}`);
    res.send(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Datos recibidos</title>
      <link rel="stylesheet" href="/styles.css">
    </head>
    <body>
      <div class="container">
        <h1>Mensaje recibido</h1>
        <p><strong>Nombre:</strong> ${nombre}</p>
        <p><strong>Mensaje:</strong> ${mensaje}</p>
        <a href="/contacto">Volver al formulario</a>
      </div>
    </body>
    </html>
  `);
  })
  .use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: "¡Algo salió mal!" });
  })
  .listen(PORT, () => {
    console.log(`Servidor ejecutándose en el puerto ${PORT}`);
  });
