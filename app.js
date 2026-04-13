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
  .get("/api/products", (req, res) => {
    const productos = [
      { id: 1, nombre: "Producto 1", precio: 100 },
      { id: 2, nombre: "Producto 2", precio: 200 },
      { id: 3, nombre: "Producto 3", precio: 300 },
    ];
    res.json(productos); // Responde con un array de productos en formato JSON
  })
  .use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: "¡Algo salió mal!" });
  })
  .listen(PORT, () => {
    console.log(`Servidor ejecutándose en el puerto ${PORT}`);
  });
