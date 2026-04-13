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
  // Ruta que recibe el nombre y responde con un saludo
  .post("/saludo", (req, res) => {
    const { nombre } = req.body; // Extraemos el nombre del cuerpo de la solicitud

    res.json({
      mensaje: `Hola, ${nombre}`,
    });
  })
  .use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: "¡Algo salió mal!" });
  })
  .listen(PORT, () => {
    console.log(`Servidor ejecutándose en el puerto ${PORT}`);
  });
