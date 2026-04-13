const boton = document.getElementById("boton-frase");
const resultado = document.getElementById("resultado");

boton.addEventListener("click", () => {
  fetch("/frase")
    .then((response) => response.json())
    .then((data) => {
      resultado.textContent = data.frase;
    })
    .catch((error) => {
      console.error("Error:", error);
      resultado.textContent = "No se pudo obtener la frase.";
    });
});
