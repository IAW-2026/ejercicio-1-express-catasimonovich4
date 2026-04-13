const express = require("express");
const path = require("path");
const app = express();

const PORT = process.env.PORT || 3000;

app
  .use(express.json())
  .use(express.urlencoded({ extended: true }))
  .use(express.static(path.join(__dirname, "public")))
  .get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
  })
  // Ruta API para recibir datos del formulario
  .post("/api/contacto", (req, res) => {
    const { nombre, mensaje } = req.body;

    res.json({
      respuesta: `Hola ${nombre}, recibimos tu mensaje: "${mensaje}"`,
    });
  })
  .use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: "¡Algo salió mal!" });
  })
  .listen(PORT, () => {
    console.log(`Servidor ejecutándose en el puerto ${PORT}`);
  });
