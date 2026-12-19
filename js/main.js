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

/* 5. CARRUSEL DE VIDEOS (proceso) · taller.html */
const carrusel = document.querySelector(".taller-proceso__grid");

if (carrusel) {
  const videosProceso = carrusel.querySelectorAll(".taller-proceso__video");
  const itemsProceso = carrusel.querySelectorAll(".taller-proceso__item");
  const flechaProcesoIzq = document.querySelector(".taller-proceso__flecha--izquierda");
  const flechaProcesoDer = document.querySelector(".taller-proceso__flecha--derecha");
  let porPantalla = 3;
  let indiceProceso = 0;

  function calcularPorPantalla() {
    const ancho = window.innerWidth;
    if (ancho < 640) {
      porPantalla = 1;
    } else if (ancho < 1024) {
      porPantalla = 2;
    } else {
      porPantalla = 3;
    }
  }

  function moverCarrusel() {
    const anchoItem = itemsProceso[0].offsetWidth;
    const desplazamiento = indiceProceso * (anchoItem + 24);
    carrusel.style.marginLeft = "-" + desplazamiento + "px";

    flechaProcesoIzq.classList.toggle("inactive", indiceProceso === 0);
    flechaProcesoDer.classList.toggle(
      "inactive",
      indiceProceso >= videosProceso.length - porPantalla
    );
  }

  function pausarVideosProceso() {
    videosProceso.forEach((video) => video.pause());
  }

  calcularPorPantalla();
  moverCarrusel();

  flechaProcesoIzq.addEventListener("click", () => {
    if (indiceProceso > 0) {
      indiceProceso--;
      pausarVideosProceso();
      moverCarrusel();
    }
  });

  flechaProcesoDer.addEventListener("click", () => {
    if (indiceProceso < videosProceso.length - porPantalla) {
      indiceProceso++;
      pausarVideosProceso();
      moverCarrusel();
    }
  });

  window.addEventListener("resize", () => {
    calcularPorPantalla();
    indiceProceso = 0;
    moverCarrusel();
  });
}

/* 6. SLIDER DE VÍDEOS (Nuestra Historia) · nuestra-historia.html */
const sliderHistoria = document.querySelector(".historia-slider");

if (sliderHistoria) {
  const itemsHistoria = sliderHistoria.querySelectorAll(".historia-slider__item");
  const videosHistoria = sliderHistoria.querySelectorAll(".historia-slider__video");
  const flechaHistoriaIzq = sliderHistoria.querySelector(".historia-slider__flecha--izquierda");
  const flechaHistoriaDer = sliderHistoria.querySelector(".historia-slider__flecha--derecha");
  const puntosHistoria = document.querySelectorAll(".historia-slider__punto");
  const contadorHistoria = document.querySelector(".historia-slider__contador");
  let indiceHistoria = 0;

  function mostrarSlideHistoria() {
    itemsHistoria.forEach((item, index) => {
      item.classList.toggle("historia-slider__item--activo", index === indiceHistoria);
    });

    puntosHistoria.forEach((punto, index) => {
      punto.classList.toggle("historia-slider__punto--activo", index === indiceHistoria);
    });

    contadorHistoria.textContent = (indiceHistoria + 1) + " / " + itemsHistoria.length;

    videosHistoria.forEach((video) => video.pause());
  }

  flechaHistoriaIzq.addEventListener("click", () => {
    if (indiceHistoria === 0) {
      indiceHistoria = itemsHistoria.length - 1;
    } else {
      indiceHistoria = indiceHistoria - 1;
    }
    mostrarSlideHistoria();
  });

  flechaHistoriaDer.addEventListener("click", () => {
    if (indiceHistoria === itemsHistoria.length - 1) {
      indiceHistoria = 0;
    } else {
      indiceHistoria = indiceHistoria + 1;
    }
    mostrarSlideHistoria();
  });

  puntosHistoria.forEach((punto, index) => {
    punto.addEventListener("click", () => {
      indiceHistoria = index;
      mostrarSlideHistoria();
    });
  });
}
