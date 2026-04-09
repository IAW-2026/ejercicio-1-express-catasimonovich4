const express = require("express");
const path = require("path");
const app = express();

const PORT = process.env.PORT || 3000;

app
  .use(express.json())
  .use(express.urlencoded({ extended: true }))
  .get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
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
      <title>Datos recibidos</title>
      <link rel="stylesheet" href="/styles.css">
    </head>
    <body>
      <h1>Mensaje recibido</h1>
      <p><strong>Nombre:</strong> ${nombre}</p>
      <p><strong>Mensaje:</strong> ${mensaje}</p>
      <a href="/contacto">Volver al formulario</a>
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
