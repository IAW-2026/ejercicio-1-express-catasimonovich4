const express = require("express");
const path = require("path");
const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

const PORT = process.env.PORT || 3000;

// Ruta principal
app.get("/", (req, res) => {
  res.send(`
    <html>
      <head>
        <title>Inicio</title>
        <link rel="stylesheet" href="/styles.css" />
      </head>
      <body>
        <main class="card">
          <h1>Página principal</h1>
          <p>Bienvenido a mi sitio hecho con Express.</p>
          <nav>
            <a href="/acerca">Acerca del sitio</a>
            <a href="/contacto">Contacto</a>
          </nav>
        </main>
      </body>
    </html>
  `);
});

// Ruta acerca
app.get("/acerca", (req, res) => {
  res.send(`
    <html>
      <head>
        <title>Acerca</title>
        <link rel="stylesheet" href="/styles.css" />
      </head>
      <body>
        <main class="card">
          <h1>Acerca del sitio</h1>
          <p>Este sitio fue creado para practicar rutas en Express.</p>
          <nav>
            <a href="/">Ir al inicio</a>
            <a href="/contacto">Contacto</a>
          </nav>
        </main>
      </body>
    </html>
  `);
});

// Ruta contacto
app.get("/contacto", (req, res) => {
  res.send(`
    <html>
      <head>
        <title>Contacto</title>
        <link rel="stylesheet" href="/styles.css" />
      </head>
      <body>
        <main class="card">
          <h1>Contacto</h1>
          <p>Email: ejemplo@correo.com</p>
          <nav>
            <a href="/">Ir al inicio</a>
            <a href="/acerca">Acerca del sitio</a>
          </nav>
        </main>
      </body>
    </html>
  `);
});

// Middleware básico para manejo de errores
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "¡Algo salió mal!" });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en el puerto ${PORT}`);
});
