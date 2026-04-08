const button = document.getElementById("btn");
const message = document.getElementById("message");

button.addEventListener("click", () => {
  message.textContent =
    "JavaScript cargado correctamente desde /public/script.js";
});
