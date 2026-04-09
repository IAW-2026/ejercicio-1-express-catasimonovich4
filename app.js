const express = require("express");
const path = require("path");
const app = express();

const PORT = process.env.PORT || 3000;

let contadorVisitas = 0;
let mensajesGuardados = [];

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
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Contador de visitas</title>
      <link rel="stylesheet" href="/styles.css">
    </head>
    <body>
      <div class="container">
        <h1>Página principal</h1>
        <p>Esta página fue visitada ${contadorVisitas} veces desde que se inició el servidor.</p>
        <a href="/contacto">Ir a contacto</a>
        <a href="/encuesta">Ir a encuesta</a>
        <a href="/mensajes">Ir a mensajes</a>
      </div>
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
  .get("/encuesta", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "encuesta.html"));
  })
  .get("/mensajes", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "mensajes.html"));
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
  .post("/encuesta", (req, res) => {
    const { lenguaje } = req.body;

    res.send(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Resultado de encuesta</title>
      <link rel="stylesheet" href="/styles.css">
    </head>
    <body>
      <div class="container">
        <h1>Gracias por responder</h1>
        <p>Tu lenguaje favorito seleccionado fue: <strong>${lenguaje}</strong></p>
        <a href="/encuesta">Responder de nuevo</a>
      </div>
    </body>
    </html>
  `);
  })
  .post("/mensajes", (req, res) => {
    const { mensaje } = req.body;

    mensajesGuardados.push(mensaje);

    const listaMensajes = mensajesGuardados
      .map((mensajeActual, indice) => `<li>${mensajeActual}</li>`)
      .join("");

    res.send(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Mensajes guardados</title>
      <link rel="stylesheet" href="/styles.css">
    </head>
    <body>
      <div class="container">
        <h1>Mensajes acumulados</h1>
        <p>Tu mensaje se guardo correctamente.</p>
        <ul class="lista-mensajes">${listaMensajes}</ul>
        <a href="/mensajes">Enviar otro mensaje</a>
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
