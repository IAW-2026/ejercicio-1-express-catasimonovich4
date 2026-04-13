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
  // Ruta que devuelve una frase aleatoria
  .get("/frase", (req, res) => {
    const frases = [
      "Hoy es un gran día para aprender algo nuevo.",
      "La práctica constante mejora cualquier habilidad.",
      "Los errores también enseñan.",
      "Paso a paso se resuelven los problemas.",
      "Cada ejercicio suma experiencia.",
    ];

    const indiceAleatorio = Math.floor(Math.random() * frases.length); // Genera un índice aleatorio
    const fraseAleatoria = frases[indiceAleatorio]; // Obtiene la frase correspondiente al índice aleatorio

    res.json({ frase: fraseAleatoria });
  })
  .use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: "¡Algo salió mal!" });
  })
  .listen(PORT, () => {
    console.log(`Servidor ejecutándose en el puerto ${PORT}`);
  });
