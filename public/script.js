const formulario = document.getElementById("formulario-contacto");
const respuesta = document.getElementById("respuesta");

formulario.addEventListener("submit", (event) => {
  event.preventDefault();

  const nombre = document.getElementById("nombre").value;
  const mensaje = document.getElementById("mensaje").value;

  fetch("/api/contacto", {
    method: "POST", // Especifica que se está realizando una solicitud POST
    headers: {
      "Content-Type": "application/json", // Especifica que el cuerpo de la solicitud está en formato JSON
    },
    body: JSON.stringify({ nombre, mensaje }), // Convierte los datos del formulario a una cadena JSON para enviarlos al servidor
  }) //Envia una solicitud POST a la ruta /api/contacto con los datos del formulario en formato JSON.
    // Luego, maneja la respuesta del servidor y actualiza el contenido del elemento con id "respuesta" con el mensaje recibido o un mensaje de error si ocurre algún problema.
    .then((res) => res.json())
    .then((data) => {
      respuesta.textContent = data.respuesta; // Actualiza el contenido del elemento con id "respuesta" con el mensaje recibido del servidor.
    })
    .catch((error) => {
      console.error("Error:", error);
      respuesta.textContent = "Ocurrió un error al enviar el formulario.";
    });
});
