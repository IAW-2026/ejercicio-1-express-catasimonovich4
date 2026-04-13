const button = document.getElementById("loadProducts");
const productList = document.getElementById("productList");

button.addEventListener("click", () => {
  fetch("/api/products") // Realiza una solicitud GET a la ruta /api/products
    .then((response) => response.json()) // Convierte la respuesta a formato JSON
    .then((products) => {
      // products es un array de productos recibido del servidor
      productList.innerHTML = ""; // Limpiar la lista antes de agregar nuevos productos

      products.forEach((product) => {
        const productItem = document.createElement("div");
        productItem.textContent = `${product.nombre} - $${product.precio}`;
        productList.appendChild(productItem);
      });
    })
    .catch((error) => {
      console.error("Error al cargar los productos:", error);
      productList.textContent = "Error al cargar los productos.";
    });
});

// Si quisieramos que carguen directamente cuando entramos a la pagina, sin necesidad
// de hacer click en el boton, simplemente llamamos a la funcion que carga los productos
// function loadProducts() {
//   fetch("/api/products") // Realiza una solicitud GET a la ruta /api/products
//     .then((response) => response.json()) // Convierte la respuesta a formato JSON
//     .then((products) => {
//       // products es un array de productos recibido del servidor
//       productList.innerHTML = ""; // Limpiar la lista antes de agregar nuevos productos

//       products.forEach((product) => {
//         const productItem = document.createElement("div");
//         productItem.textContent = `${product.nombre} - $${product.precio}`;
//         productList.appendChild(productItem);
//       });
//     })
//     .catch((error) => {
//       console.error("Error al cargar los productos:", error);
//       productList.textContent = "Error al cargar los productos.";
//     });
// }

// // Llamamos a la función para cargar los productos al cargar la página
// loadProducts();
