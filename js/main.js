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

/* 2. LIGHTBOX (galería "Momentos") · taller.html */
const lightbox = document.querySelector("#lightbox");

if (lightbox) {
  const fotos = document.querySelectorAll(".galeria__imagen");
  const lightboxImagen = lightbox.querySelector(".lightbox__imagen");
  const botonCerrar = lightbox.querySelector(".lightbox__cerrar");
  const botonAnterior = lightbox.querySelector(".lightbox__flecha--izquierda");
  const botonSiguiente = lightbox.querySelector(".lightbox__flecha--derecha");
  let indiceActual = 0;

  function mostrarFoto(indice) {
    indiceActual = indice;
    lightboxImagen.src = fotos[indiceActual].src;
    lightboxImagen.alt = fotos[indiceActual].alt;
  }

  function cambiarFoto(pasos) {
    const totalFotos = fotos.length;
    const nuevoIndice = (indiceActual + pasos + totalFotos) % totalFotos;
    mostrarFoto(nuevoIndice);
  }

  fotos.forEach((foto, indice) => {
    const botonFoto = foto.closest(".galeria__boton");
    botonFoto.addEventListener("click", () => {
      mostrarFoto(indice);
      lightbox.showModal();
    });
  });

  botonCerrar.addEventListener("click", () => lightbox.close());
  botonAnterior.addEventListener("click", () => cambiarFoto(-1));
  botonSiguiente.addEventListener("click", () => cambiarFoto(1));

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) {
      lightbox.close();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (!lightbox.open) return;
    if (e.key === "ArrowLeft") cambiarFoto(-1);
    if (e.key === "ArrowRight") cambiarFoto(1);
  });
}

/* 3. ACORDEÓN FAQ (cierra las demás) · contacto.html */
const preguntas = document.querySelectorAll(".pregunta");

preguntas.forEach((pregunta) => {
  pregunta.addEventListener("toggle", () => {
    const icono = pregunta.querySelector(".pregunta__icono");
    icono.textContent = pregunta.open ? "−" : "+";

    if (pregunta.open) {
      preguntas.forEach((otra) => {
        if (otra !== pregunta && otra.open) {
          otra.open = false;
        }
      });
    }
  });
});

/* 4. FILTROS DE TIENDA · tienda.html */
const chipsFiltro = document.querySelectorAll(".chip-filtro");
const productos = document.querySelectorAll(".producto-card");
const contadorProductos = document.querySelector(".catalogo__contador");

chipsFiltro.forEach((chip) => {
  chip.addEventListener("click", () => {
    chipsFiltro.forEach((otroChip) => {
      otroChip.classList.remove("chip-filtro--activo");
    });
    chip.classList.add("chip-filtro--activo");

    const categoria = chip.dataset.categoria;
    let visibles = 0;

    productos.forEach((producto) => {
      const coincide = categoria === "todo" || producto.dataset.categoria === categoria;
      producto.style.display = coincide ? "" : "none";
      if (coincide) visibles++;
    });

    if (contadorProductos) {
      contadorProductos.textContent = `${visibles} productos`;
    }
  });
});
