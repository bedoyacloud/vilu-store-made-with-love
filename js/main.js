/* =========================================================
   ViLu · main.js (PEC 5)
   Un solo archivo para todas las páginas.
   Cada sección comprueba que sus elementos existen
   antes de usarlos (no todas las páginas tienen todo).
   ========================================================= */

/* 1. MENÚ MÓVIL (hamburguesa) · todas las páginas */
const cabecera = document.querySelector(".header");
const botonMenu = document.querySelector(".menu-boton");
const fondoMenu = document.querySelector(".menu-fondo");

function abrirCerrarMenu() {
  cabecera.classList.toggle("header--menu-abierto");
  const menuAbierto = cabecera.classList.contains("header--menu-abierto");
  botonMenu.setAttribute("aria-expanded", menuAbierto);
}

function cerrarMenu() {
  cabecera.classList.remove("header--menu-abierto");
  botonMenu.setAttribute("aria-expanded", false);
}

if (botonMenu) {
  botonMenu.addEventListener("click", abrirCerrarMenu);
  fondoMenu.addEventListener("click", cerrarMenu);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      cerrarMenu();
    }
  });
}
