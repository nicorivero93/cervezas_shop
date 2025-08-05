let carrito = JSON.parse(sessionStorage.getItem("carrito")) || {};

function actualizarContador() {
  const total = Object.values(carrito).reduce((a, b) => a + b, 0);
  document.getElementById("carrito-contador").textContent = total;
}

function agregarAlCarrito(nombre) {
  if (!carrito[nombre]) carrito[nombre] = 0;
  if (carrito[nombre] < 10) carrito[nombre]++;
  sessionStorage.setItem("carrito", JSON.stringify(carrito));
  actualizarContador();
}

function irACheckout() {
  window.location.href = "/checkout";
}

let posicionActual = 0;

function scrollGaleria(direccion) {
  const galeria = document.getElementById("galeria");
  const cardWidth = galeria.querySelector(".card").offsetWidth + 16; // 16 = gap
  const totalCards = galeria.querySelectorAll(".card").length;

  posicionActual += direccion;

  // límites
  const maxScroll = totalCards - 3;
  if (posicionActual < 0) posicionActual = 0;
  if (posicionActual > maxScroll) posicionActual = maxScroll;

  galeria.style.transform = `translateX(-${posicionActual * cardWidth}px)`;
}


document.addEventListener("DOMContentLoaded", () => {
  actualizarContador();

  fetch("/api/cervezas")
    .then(res => res.json())
    .then(data => {
      const galeria = document.getElementById("galeria");
      data.forEach(cerveza => {
        const div = document.createElement("div");
        div.className = "card";
        div.innerHTML = `
          <h3>${cerveza.nombre}</h3>
          <img src="/static/${cerveza.imagen}" />
          <p>${cerveza.descripcion}</p>
          <button onclick="agregarAlCarrito('${cerveza.nombre}')">Agregar al carrito</button>
        `;
        galeria.appendChild(div);
      });
    });
});
