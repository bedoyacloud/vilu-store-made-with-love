/* =========================================================
   ViLu · main.js (proyecto final)
   Un solo archivo para todas las páginas.
   Cada sección comprueba que sus elementos existen
   antes de usarlos (no todas las páginas tienen todo).
   ========================================================= */

/* 1. MENÚ MÓVIL (hamburguesa) · todas las páginas: abre y cierra el panel lateral */
const cabecera = document.querySelector(".header"); // Cabecera, botón hamburguesa y fondo del menú
const botonMenu = document.querySelector(".menu-boton");
const fondoMenu = document.querySelector(".menu-fondo");

function abrirCerrarMenu() {
  // Abre o cierra el menú móvil y actualiza aria-expanded. Evento: click en el botón hamburguesa
  cabecera.classList.toggle("header--menu-abierto");
  const menuAbierto = cabecera.classList.contains("header--menu-abierto");
  botonMenu.setAttribute("aria-expanded", menuAbierto);
}

function cerrarMenu() {
  // Cierra el menú móvil. Eventos: click en el fondo oscuro y tecla Escape
  cabecera.classList.remove("header--menu-abierto");
  botonMenu.setAttribute("aria-expanded", false);
}

if (botonMenu) {
  // Solo si la página tiene botón de menú: conecta los eventos
  botonMenu.addEventListener("click", abrirCerrarMenu);
  fondoMenu.addEventListener("click", cerrarMenu);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      cerrarMenu();
    }
  });
}

/* 2. LIGHTBOX (galería "Momentos") · taller.html: amplía la foto elegida con flechas y teclado */
const lightbox = document.querySelector("#lightbox"); // dialog del lightbox (solo en taller.html)

if (lightbox) {
  const fotos = document.querySelectorAll(".galeria__imagen");
  const lightboxImagen = lightbox.querySelector(".lightbox__imagen");
  const botonCerrar = lightbox.querySelector(".lightbox__cerrar");
  const botonAnterior = lightbox.querySelector(".lightbox__flecha--izquierda");
  const botonSiguiente = lightbox.querySelector(".lightbox__flecha--derecha");
  let indiceActual = 0;

  function mostrarFoto(indice) {
    // Muestra en el lightbox la foto con ese índice (copia el src y el alt de la miniatura)
    indiceActual = indice;
    lightboxImagen.src = fotos[indiceActual].src;
    lightboxImagen.alt = fotos[indiceActual].alt;
  }

  function cambiarFoto(pasos) {
    // Avanza (+1) o retrocede (-1) y da la vuelta: tras la última vuelve a la primera
    const totalFotos = fotos.length;
    const nuevoIndice = (indiceActual + pasos + totalFotos) % totalFotos;
    mostrarFoto(nuevoIndice);
  }

  fotos.forEach((foto, indice) => {
    // Cada foto de la galería abre el lightbox en su posición
    const botonFoto = foto.closest(".galeria__boton");
    botonFoto.addEventListener("click", () => {
      mostrarFoto(indice);
      lightbox.showModal();
    });
  });

  function cerrarLightbox() {
    // Cierra el lightbox. Evento: click en el botón cerrar
    lightbox.close();
  }

  function fotoAnterior() {
    // Foto anterior. Evento: click en la flecha izquierda
    cambiarFoto(-1);
  }

  function fotoSiguiente() {
    // Foto siguiente. Evento: click en la flecha derecha
    cambiarFoto(1);
  }

  botonCerrar.addEventListener("click", cerrarLightbox);
  botonAnterior.addEventListener("click", fotoAnterior);
  botonSiguiente.addEventListener("click", fotoSiguiente);

  lightbox.addEventListener("click", (e) => {
    // Cierra el lightbox al hacer clic fuera de la foto (en el fondo del dialog)
    if (e.target === lightbox) {
      lightbox.close();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (!lightbox.open) return; // Las flechas del teclado solo actúan con el lightbox abierto
    if (e.key === "ArrowLeft") cambiarFoto(-1);
    if (e.key === "ArrowRight") cambiarFoto(1);
  });
}

/* 3. ACORDEÓN FAQ (cierra las demás) · contacto.html: cambia el icono +/− y deja una abierta */
const preguntas = document.querySelectorAll(".pregunta"); // Todas las preguntas (elementos details)

preguntas.forEach((pregunta) => {
  pregunta.addEventListener("toggle", () => {
    // Al abrir o cerrar una pregunta: cambia el icono +/− y cierra las demás abiertas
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

/* 4. FILTROS DE TIENDA · tienda.html: muestra solo los productos de la categoría elegida */
const chipsFiltro = document.querySelectorAll(".chip-filtro"); // Botones de filtro de categoría
const productos = document.querySelectorAll(".producto-card");
const contadorProductos = document.querySelector(".catalogo__contador");

chipsFiltro.forEach((chip) => {
  chip.addEventListener("click", () => {
    // Al pulsar un chip: lo marca como activo y muestra solo los productos de su categoría
    chipsFiltro.forEach((otroChip) => {
      otroChip.classList.remove("chip-filtro--activo");
    });
    chip.classList.add("chip-filtro--activo");

    const categoria = chip.dataset.categoria;
    let visibles = 0; // Productos que se siguen mostrando

    productos.forEach((producto) => {
      const coincide =
        categoria === "todo" || producto.dataset.categoria === categoria;
      if (coincide) {
        producto.style.display = "";
        visibles++;
      } else {
        producto.style.display = "none";
      }
    });

    if (contadorProductos) {
      if (visibles === 1) {
        contadorProductos.textContent = "1 producto";
      } else {
        contadorProductos.textContent = visibles + " productos";
      }
    }
  });
});

/* 5. CARRUSEL DE VIDEOS (proceso) · taller.html: desplaza la fila de vídeos con las flechas */
const carrusel = document.querySelector(".taller-proceso__grid"); // Fila de vídeos que se desplaza

if (carrusel) {
  const videosProceso = carrusel.querySelectorAll(".taller-proceso__video");
  const itemsProceso = carrusel.querySelectorAll(".taller-proceso__item");
  const flechaProcesoIzq = document.querySelector(
    ".taller-proceso__flecha--izquierda",
  );
  const flechaProcesoDer = document.querySelector(
    ".taller-proceso__flecha--derecha",
  );
  let porPantalla = 3; // Vídeos visibles a la vez: 3, 2 o 1 según el ancho de la ventana
  let indiceProceso = 0; // Posición del primer vídeo visible

  function calcularPorPantalla() {
    // Cuántos vídeos caben: 1 (menos de 640px), 2 (menos de 1024px) o 3, como los @media del CSS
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
    // Desplaza la fila (margin-left negativo: ancho + 24px de gap) y desactiva las flechas en los extremos
    const anchoItem = itemsProceso[0].offsetWidth;
    const desplazamiento = indiceProceso * (anchoItem + 24);
    carrusel.style.marginLeft = "-" + desplazamiento + "px";

    flechaProcesoIzq.classList.toggle("inactive", indiceProceso === 0);
    flechaProcesoDer.classList.toggle(
      "inactive",
      indiceProceso >= videosProceso.length - porPantalla,
    );
  }

  function pausarVideosProceso() {
    // Pausa todos los vídeos antes de mover el carrusel
    videosProceso.forEach((video) => video.pause());
  }

  calcularPorPantalla();
  moverCarrusel();

  function procesoAnterior() {
    // Retrocede un vídeo. Evento: click en la flecha izquierda
    if (indiceProceso > 0) {
      indiceProceso--;
      pausarVideosProceso();
      moverCarrusel();
    }
  }

  function procesoSiguiente() {
    // Avanza un vídeo. Evento: click en la flecha derecha
    if (indiceProceso < videosProceso.length - porPantalla) {
      indiceProceso++;
      pausarVideosProceso();
      moverCarrusel();
    }
  }

  function ajustarCarrusel() {
    // Recalcula los vídeos por pantalla y vuelve al primero. Evento: resize de la ventana
    calcularPorPantalla();
    indiceProceso = 0;
    moverCarrusel();
  }

  flechaProcesoIzq.addEventListener("click", procesoAnterior);
  flechaProcesoDer.addEventListener("click", procesoSiguiente);
  window.addEventListener("resize", ajustarCarrusel);
}

/* 6. SLIDER DE VÍDEOS (Nuestra Historia) · nuestra-historia.html: flechas y puntos */
const sliderHistoria = document.querySelector(".historia-slider"); // Slider de vídeos de la historia

if (sliderHistoria) {
  const itemsHistoria = sliderHistoria.querySelectorAll(
    ".historia-slider__item",
  );
  const videosHistoria = sliderHistoria.querySelectorAll(
    ".historia-slider__video",
  );
  const flechaHistoriaIzq = sliderHistoria.querySelector(
    ".historia-slider__flecha--izquierda",
  );
  const flechaHistoriaDer = sliderHistoria.querySelector(
    ".historia-slider__flecha--derecha",
  );
  const puntosHistoria = document.querySelectorAll(".historia-slider__punto");
  const contadorHistoria = document.querySelector(".historia-slider__contador");
  let indiceHistoria = 0; // Posición del vídeo activo

  function mostrarSlideHistoria() {
    // Marca como activos el vídeo y el punto actuales, escribe el contador "1 / N" y pausa los vídeos
    itemsHistoria.forEach((item, index) => {
      item.classList.toggle(
        "historia-slider__item--activo",
        index === indiceHistoria,
      );
    });

    puntosHistoria.forEach((punto, index) => {
      punto.classList.toggle(
        "historia-slider__punto--activo",
        index === indiceHistoria,
      );
    });

    contadorHistoria.textContent =
      indiceHistoria + 1 + " / " + itemsHistoria.length;

    videosHistoria.forEach((video) => video.pause());
  }

  function slideAnterior() {
    // Vídeo anterior; desde el primero salta al último. Evento: click en la flecha izquierda
    if (indiceHistoria === 0) {
      indiceHistoria = itemsHistoria.length - 1;
    } else {
      indiceHistoria = indiceHistoria - 1;
    }
    mostrarSlideHistoria();
  }

  function slideSiguiente() {
    // Vídeo siguiente; desde el último vuelve al primero. Evento: click en la flecha derecha
    if (indiceHistoria === itemsHistoria.length - 1) {
      indiceHistoria = 0;
    } else {
      indiceHistoria = indiceHistoria + 1;
    }
    mostrarSlideHistoria();
  }

  flechaHistoriaIzq.addEventListener("click", slideAnterior);
  flechaHistoriaDer.addEventListener("click", slideSiguiente);

  puntosHistoria.forEach((punto, index) => {
    punto.addEventListener("click", () => {
      // Lleva directamente al vídeo de este punto
      indiceHistoria = index;
      mostrarSlideHistoria();
    });
  });
}

/* 7. CESTA DE COMPRA + PEDIDO POR WHATSAPP: carrito en localStorage, dialog y mensaje de WhatsApp */
const WHATSAPP_NUMERO = "34670526950"; // Número de WhatsApp de ViLu, con prefijo de país y sin +

function leerCarrito() {
  // Devuelve el carrito guardado en localStorage (clave viluCarrito) o una lista vacía
  const guardado = localStorage.getItem("viluCarrito");
  if (guardado) {
    return JSON.parse(guardado);
  } else {
    return [];
  }
}

function guardarCarrito(carrito) {
  // Guarda el carrito en localStorage como texto JSON
  localStorage.setItem("viluCarrito", JSON.stringify(carrito));
}

function actualizarContadorCarrito() {
  // Suma las cantidades y escribe el total en el globo de la cesta de cada cabecera
  const carrito = leerCarrito();
  let totalProductos = 0;

  carrito.forEach((item) => {
    totalProductos = totalProductos + item.cantidad;
  });

  const contadores = document.querySelectorAll(".cart__count");
  contadores.forEach((contador) => {
    contador.textContent = totalProductos;
  });
}

actualizarContadorCarrito();

/* Botón "+" de cada tarjeta de producto */
const tarjetasProducto = document.querySelectorAll(".producto-card");

tarjetasProducto.forEach((tarjeta) => {
  const botonAnadir = tarjeta.querySelector(".producto-card__anadir");

  if (botonAnadir) {
    botonAnadir.addEventListener("click", () => {
      // Añade el producto al carrito (suma 1 si ya estaba) y actualiza el contador
      const nombre = tarjeta
        .querySelector(".producto-card__nombre")
        .textContent.trim();
      const precio = Number(tarjeta.dataset.precio);

      const carrito = leerCarrito();
      const existente = carrito.find((item) => item.nombre === nombre);

      if (existente) {
        existente.cantidad = existente.cantidad + 1;
      } else {
        carrito.push({ nombre: nombre, precio: precio, cantidad: 1 });
      }

      guardarCarrito(carrito);
      actualizarContadorCarrito();
    });
  }
});

/* Dialog de la cesta */
const dialogoCarrito = document.querySelector("#carrito"); // dialog de la cesta
const botonesCart = document.querySelectorAll(".cart");

function cambiarCantidad(nombre, cambio) {
  // Suma o resta unidades; si llega a 0 quita el producto y repinta la cesta. Eventos: botones − y +
  const carrito = leerCarrito();
  const producto = carrito.find((item) => item.nombre === nombre);

  producto.cantidad = producto.cantidad + cambio;

  let nuevoCarrito = carrito;
  if (producto.cantidad <= 0) {
    nuevoCarrito = carrito.filter((item) => item.nombre !== nombre);
  }

  guardarCarrito(nuevoCarrito);
  actualizarContadorCarrito();
  pintarCarrito();
}

function pintarCarrito() {
  // Dibuja las líneas con createElement y calcula el total; si está vacía solo activa carrito--vacio
  const carrito = leerCarrito();
  const lista = dialogoCarrito.querySelector(".carrito__lista");
  const totalTexto = dialogoCarrito.querySelector(".carrito__total");

  lista.innerHTML = "";

  dialogoCarrito.classList.toggle("carrito--vacio", carrito.length === 0);

  if (carrito.length === 0) {
    return;
  }

  let total = 0;

  carrito.forEach((item) => {
    total = total + item.precio * item.cantidad;

    const li = document.createElement("li");
    li.className = "carrito__item";

    const infoDiv = document.createElement("div");
    const nombreSpan = document.createElement("span");
    nombreSpan.className = "carrito__item-nombre";
    nombreSpan.textContent = item.nombre;

    const cantidadSpan = document.createElement("span");
    cantidadSpan.className = "carrito__item-cantidad";
    cantidadSpan.textContent =
      item.cantidad + " x " + item.precio.toFixed(2) + " €";

    infoDiv.appendChild(nombreSpan);
    infoDiv.appendChild(document.createElement("br"));
    infoDiv.appendChild(cantidadSpan);

    const quitarBoton = document.createElement("button");
    quitarBoton.className = "carrito__item-quitar";
    quitarBoton.type = "button";
    quitarBoton.textContent = "Quitar";
    quitarBoton.addEventListener("click", () => {
      // Quita el producto entero de la cesta
      const carritoActual = leerCarrito();
      const nuevoCarrito = carritoActual.filter(
        (unItem) => unItem.nombre !== item.nombre,
      );
      guardarCarrito(nuevoCarrito);
      actualizarContadorCarrito();
      pintarCarrito();
    });

    li.appendChild(infoDiv);
    quitarBoton.setAttribute("title", "Quitar de la cesta");

    const menosBoton = document.createElement("button");
    menosBoton.className = "carrito__item-cantidad-boton";
    menosBoton.type = "button";
    menosBoton.textContent = "−";
    menosBoton.setAttribute("title", "Quitar una unidad");
    menosBoton.addEventListener("click", () => {
      // Resta una unidad
      cambiarCantidad(item.nombre, -1);
    });

    const masBoton = document.createElement("button");
    masBoton.className = "carrito__item-cantidad-boton";
    masBoton.type = "button";
    masBoton.textContent = "+";
    masBoton.setAttribute("title", "Añadir una unidad");
    masBoton.addEventListener("click", () => {
      // Suma una unidad
      cambiarCantidad(item.nombre, 1);
    });

    const accionesDiv = document.createElement("div");
    accionesDiv.className = "carrito__item-acciones";
    accionesDiv.appendChild(menosBoton);
    accionesDiv.appendChild(masBoton);
    accionesDiv.appendChild(quitarBoton);

    li.appendChild(accionesDiv);
    lista.appendChild(li);
  });

  totalTexto.textContent = total.toFixed(2) + " €";
}

if (dialogoCarrito) {
  // Solo en las páginas con cesta: conecta los botones
  function abrirCarrito() {
    // Repinta la cesta y abre el dialog. Evento: click en el botón de la cesta de la cabecera
    pintarCarrito();
    dialogoCarrito.showModal();
  }

  function cerrarCarrito() {
    // Cierra la cesta. Evento: click en el botón cerrar
    dialogoCarrito.close();
  }

  function enviarPedido() {
    // Crea el mensaje con líneas y total y abre WhatsApp (wa.me) con el texto escrito. Evento: click en Enviar pedido
    const carrito = leerCarrito();
    let mensaje = "Hola, quiero hacer este pedido:\n";
    let total = 0;

    carrito.forEach((item) => {
      total = total + item.precio * item.cantidad;
      mensaje =
        mensaje +
        "- " +
        item.cantidad +
        " x " +
        item.nombre +
        " (" +
        item.precio.toFixed(2) +
        " € c/u)\n";
    });

    mensaje = mensaje + "Total: " + total.toFixed(2) + " €";

    const url =
      "https://wa.me/" +
      WHATSAPP_NUMERO +
      "?text=" +
      encodeURIComponent(mensaje);
    window.open(url, "_blank");
  }

  botonesCart.forEach((boton) => {
    boton.addEventListener("click", abrirCarrito);
  });

  const botonCerrarCarrito = dialogoCarrito.querySelector(".carrito__cerrar");
  botonCerrarCarrito.addEventListener("click", cerrarCarrito);

  const botonEnviarWhatsApp = dialogoCarrito.querySelector(".carrito__enviar");
  botonEnviarWhatsApp.addEventListener("click", enviarPedido);
}

/* 8. VALIDACIÓN DE NEWSLETTER Y FORMULARIO DE CONTACTO: comprueba los campos (demostración) */
const formulariosNewsletter = document.querySelectorAll(".newsletter"); // Suscripción del pie

formulariosNewsletter.forEach((formulario) => {
  const mensajeNewsletter = formulario.querySelector(".newsletter__mensaje");

  formulario.addEventListener("submit", (e) => {
    // Valida el correo (no vacío y con @); es una demostración y no se guarda nada
    e.preventDefault();

    const email = formulario.querySelector(".newsletter__input").value.trim();

    if (email === "" || email.indexOf("@") === -1) {
      mensajeNewsletter.textContent = "Escribe un correo válido.";
      mensajeNewsletter.className =
        "newsletter__mensaje newsletter__mensaje--error";
      return;
    }

    mensajeNewsletter.textContent = "Demostración: no se guarda ningún correo.";
    mensajeNewsletter.className =
      "newsletter__mensaje newsletter__mensaje--exito";
    formulario.reset();
  });
});

const formularioContacto = document.querySelector(".formulario-contacto"); // Solo en contacto.html

if (formularioContacto) {
  const mensajeContacto = formularioContacto.querySelector(
    ".formulario-contacto__mensaje",
  );

  formularioContacto.addEventListener("submit", (e) => {
    // Comprueba nombre, correo y mensaje (no vacíos, correo con @); demostración, no envía datos
    e.preventDefault();

    const nombre = formularioContacto.querySelector("#nombre").value.trim();
    const email = formularioContacto.querySelector("#email").value.trim();
    const mensaje = formularioContacto.querySelector("#mensaje").value.trim();

    if (nombre === "" || email === "" || mensaje === "") {
      mensajeContacto.textContent =
        "Por favor, completa todos los campos obligatorios.";
      mensajeContacto.className =
        "formulario-contacto__mensaje formulario-contacto__mensaje--error";
      return;
    }

    if (email.indexOf("@") === -1) {
      mensajeContacto.textContent =
        "Escribe un correo válido (debe contener @).";
      mensajeContacto.className =
        "formulario-contacto__mensaje formulario-contacto__mensaje--error";
      return;
    }

    mensajeContacto.textContent = "Demostración: el mensaje no se envía.";
    mensajeContacto.className =
      "formulario-contacto__mensaje formulario-contacto__mensaje--exito";
    formularioContacto.reset();
  });
}
