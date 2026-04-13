const formulario = document.getElementById("formulario");
const respuesta = document.getElementById("respuesta");

// Escuchar el evento de envío del formulario
formulario.addEventListener("submit", (event) => {
  event.preventDefault();

  const nombre = document.getElementById("nombre").value;

  fetch("/saludo", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ nombre }),
  })
    .then((res) => res.json())
    .then((data) => {
      respuesta.textContent = data.mensaje;
    })
    .catch((error) => {
      console.error("Error:", error);
      respuesta.textContent = "Ocurrió un error.";
    });
});
