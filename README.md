# ViLu · Proyecto final

Tienda real de productos hechos a mano (pulseras, madera pintada y chocolates) de mi familia. Parte de la maqueta de la PEC 04 (HTML/CSS) y de la PEC 05 (JavaScript) y, en el proyecto final, se revisa punto por punto contra la rúbrica: imágenes, CSS, accesibilidad, rendimiento y buenas prácticas.

- **Diseño de referencia (Figma):** https://www.figma.com/design/UUvqklo233TfwOTHh3o7bu/LuVi---Bisuteria-y-Moda-Infantil
- **Tecnologías:** HTML5 semántico, CSS (un único archivo, `css/main.css`, metodología BEM) y JavaScript vanilla en un archivo externo (`js/main.js`, cargado con `defer`). **Sin frameworks ni librerías externas.**
- **Sitio publicado:** https://tiendas-vilu.creatuapp.es/

## Páginas

El sitio tiene 6 páginas (en la PEC 04 eran 5; se añadió "Nuestra Historia"):

- **Inicio** (`index.html`)
- **Tienda** (`tienda.html`)
- **Taller** (`taller.html`)
- **Personalizados** (`personalizados.html`)
- **Nuestra Historia** (`nuestra-historia.html`)
- **Contacto** (`contacto.html`)

## Interacciones de JavaScript

Todo el JavaScript vive en `js/main.js`, organizado por secciones numeradas (una por interacción). Ningún evento usa `onclick` en el HTML: todo está conectado con `addEventListener`.

| # | Interacción | Dónde | Cómo funciona |
|---|---|---|---|
| 1 | Menú hamburguesa responsive | Las 6 páginas (header) | El botón añade/quita una clase con `classList.toggle` que muestra u oculta el menú por debajo de 1280 px (también se cierra con `Escape` o pulsando el fondo), y cambia sus 3 líneas a una "X" con `rotate` + `opacity`. Se actualiza `aria-expanded` para accesibilidad. |
| 2 | Lightbox de la galería | `taller.html` (sección "Momentos") | Al hacer clic en una foto de la galería se abre un `<dialog>` a pantalla ampliada con `showModal()`, cambiando el `src` de la imagen grande. Botones de flecha para pasar de foto y una `X` para cerrar. |
| 3 | Acordeón de preguntas frecuentes | `contacto.html` | Usa el `<details>`/`<summary>` nativo de HTML (se abre y cierra solo); el JS solo escucha el evento `toggle` para cambiar el icono `+`/`−` y cerrar automáticamente las demás preguntas que estuvieran abiertas. |
| 4 | Filtros de categoría | `tienda.html` | Los chips de categoría filtran las tarjetas de producto comparando su `dataset.categoria`; se muestran/ocultan con `style.display` y se actualiza un contador de "productos visibles". |
| 5 | Carrusel de vídeos del proceso | `taller.html` | Flechas izquierda/derecha que desplazan la cuadrícula de vídeos con `marginLeft` (en píxeles), mostrando 1, 2 o 3 vídeos según el ancho de pantalla. Los botones se desactivan en los extremos y el vídeo que sonaba se pausa al desplazar. |
| 6 | Slider de vídeos | `nuestra-historia.html` | Un único vídeo visible a la vez (el resto ocultos con `opacity`), con flechas, puntos de navegación y un contador "x / 5". Da la vuelta en los extremos y pausa el vídeo anterior al cambiar. |
| 7 | Cesta de compra + pedido por WhatsApp | Las 6 páginas | El botón "+" de cada producto guarda `{nombre, precio, cantidad}` en un array en `localStorage` (clave `viluCarrito`), compartido entre las 6 páginas por ser el mismo origen. El icono del carrito abre un `<dialog>` con la lista (creada con `createElement`), botones `+` / `−` / Quitar por producto, el total (con la cesta vacía, la clase `carrito--vacio` oculta lista, total y botón desde el CSS) y un botón que arma el mensaje del pedido y lo envía por WhatsApp (`wa.me` + `encodeURIComponent`). |
| 8 | Validación de newsletter y formulario de contacto | Las 6 páginas (newsletter) / `contacto.html` (formulario) | Al enviar, se cancela el envío real (`preventDefault`), se comprueba que los campos no estén vacíos y que el correo tenga una `@` (con `indexOf`, sin expresiones regulares), y se muestra un mensaje de error o de éxito. Los formularios llevan `novalidate` para que salga este mensaje propio y no el del navegador; como `action="#"` es una demo, el mensaje de éxito lo indica. |

## Mejoras del proyecto final

Cada cambio se hizo en un commit propio (ver tabla más abajo):

- **Colores**: todos en variables CSS (`:root`); no queda ningún color suelto en el resto de la hoja.
- **Imágenes**: cada foto es un `<picture>` con 3 `<source media>` (móvil, tableta y escritorio) en WebP y un `<img>` de respaldo con `alt`, `width`, `height` y `loading="lazy"` (salvo la del lightbox). Ninguna imagen pesa más de 900 KB ni supera los 2000 px.
- **Enlaces y formularios**: enlaces con `title`, `target` y `rel` donde corresponde; todos los campos con `<label>`; formularios con `action` y `method`; todos los botones con `title`.
- **CSS**: sin `!important`, sin selectores vacíos, clases en BEM, especificidad máxima 31 y más del 90 % de las medidas en `rem`/`em` (quedan en `px` solo bordes finos, sombras y el `gap` del carrusel, que el JS necesita en píxeles); los `@media` están en `px`.
- **Hover, active y transiciones** en botones, enlaces, tarjetas y flechas (sección 29 del CSS), solo sobre las propiedades que cambian (nunca `all`).
- **JavaScript**: manejadores con nombre (`abrirCarrito`, `cerrarLightbox`, `enviarPedido`…), sin `onclick` en el HTML, y todo lo clicable es un `button` (también el fondo que cierra el menú móvil).
- **Responsive**: sin desbordamiento horizontal en las 6 páginas entre 320 y 2560 px; menú hamburguesa por debajo de 1280 px; portada, taller y "quiénes somos" apilados por debajo de 992 px.
- **Accesibilidad**: contraste AA en textos (tonos oscuros de terracota y salvia), puntos del slider con zona táctil de 24 px y `aria-expanded` en el menú.

### Resultados de Lighthouse (6 páginas, móvil y escritorio)

| Categoría | Resultado |
|---|---|
| Accesibilidad | 100 en las 6 páginas |
| Mejores prácticas | 100 |
| SEO | 100 |
| Rendimiento | 95–100 en móvil · 100 en escritorio |

### Resultados de Unlighthouse (sitio publicado)

Medido con [Unlighthouse](https://unlighthouse.dev) sobre el sitio publicado (`npx unlighthouse@beta --site https://tiendas-vilu.creatuapp.es/`), en móvil y con red limitada: media del sitio 100, con las 7 rutas aprobadas.

![Resultados de Unlighthouse sobre el sitio publicado: media 100, Accesibilidad 100, Rendimiento 98, Mejores prácticas 100 y SEO 100](docs/unlighthouse-resultados.png)

### Decisiones tomadas

- **`loading="lazy"` en todas las fotos**, también en la primera pantalla, porque así lo recomendó el profesor. Quitarlo en las primeras imágenes subiría el rendimiento móvil a 99–100, pero se mantiene la recomendación.
- **Iconos como `<img src="…svg">`**: no se usó `<symbol>`; queda como mejora futura.
- **Filtros de la tienda** con `style.display`, que es lo que vimos en clase.

## Bloques de la PEC 04 que quedaron pendientes y ya están resueltos

- ✅ Contador del carrito en el header → interacción 7.
- ✅ Validación del newsletter → interacción 8.
- ✅ Validación del formulario de contacto → interacción 8.
- ✅ Filtros por categoría en la Tienda → interacción 4 (y se quitó el botón "Ordenar por" que tenía la maqueta, porque ordenar un array así no se vio en el curso).
- ✅ El icono "+/−" de las preguntas frecuentes al abrirlas → interacción 3.

## Decisiones de diseño

- **Cesta de compra, opción sencilla.** Para esta PEC se optó por una cesta compartida entre páginas con `localStorage` (botón "+" → cesta → "Enviar pedido por WhatsApp"), en vez de un botón "Pedir por WhatsApp" independiente en cada producto. Esa segunda opción, más simple, se deja como alternativa para una posible versión futura del proyecto.
- **Sin librerías externas**, tal y como pide la rúbrica: todo el JavaScript es nativo (`querySelector`, `addEventListener`, `classList`, `localStorage`, etc.).
- **Validación de correo sin expresiones regulares**: se comprueba con `email.indexOf("@") === -1`, una técnica vista en el curso, en vez de una `regex`.

## Diagrama de páginas y navegación

```mermaid
graph LR
    Menu["Menú (header y footer)<br/>presente en las 6 páginas"]
    Menu --> Inicio[Inicio]
    Menu --> Tienda[Tienda]
    Menu --> Taller[Taller]
    Menu --> Personalizados[Personalizados]
    Menu --> Historia[Nuestra Historia]
    Menu --> Contacto[Contacto]

    Inicio -.->|"botón + en producto"| Carrito(("Cesta de compra<br/>localStorage"))
    Tienda -.->|"botón + en producto"| Carrito
    Carrito -->|"Enviar pedido"| WhatsApp(("WhatsApp"))

    Tienda -.->|"pedir por WhatsApp"| WhatsApp
    Personalizados -.->|"pedir por WhatsApp"| WhatsApp
    Contacto -.->|"formulario / WhatsApp"| WhatsApp
```

Las 6 páginas están conectadas por el mismo menú (header y footer). Desde Inicio y Tienda se puede añadir un producto a la cesta, que se mantiene al navegar entre páginas y termina en un pedido enviado por WhatsApp; desde Tienda, Personalizados y Contacto también hay enlaces directos a WhatsApp para pedidos sin pasar por la cesta.

## Evolución del proyecto

### PEC 05 (JavaScript)

| Hito | Qué se hizo | Commit |
|---|---|---|
| 0 | Número real de WhatsApp en todos los enlaces | `8f26b07` |
| 1 | Menú hamburguesa responsive | `5ca306f` |
| 2 | Lightbox en la galería de Taller | `d1cc1c1` |
| 3 | Acordeón de preguntas frecuentes | `4c8d09e` |
| 4 | Filtros de categoría en Tienda | `e9f1d4c` |
| 5 | Carrusel de vídeos del proceso | `529ea65` |
| 6 | Slider de vídeos en Nuestra Historia | `d9449d9` |
| 7 | Cesta de compra + pedido por WhatsApp | `4d37ae8` |
| 8 | Validación de newsletter y contacto | `2725083` |
| 9 | README de la PEC 05 | `a869608` |

### Proyecto final

| Qué se hizo | Commit |
|---|---|
| Colores con variables CSS | `b8f94b5` |
| `target`, `rel` y `title` en enlaces | `60e285c`, `b783c7e`, `2b1aa38` |
| Mensajes de demo en formularios y `novalidate` | `0db255f` |
| Botones + / − en la cesta | `aef8b75` |
| `title` en todos los botones | `ea6e132` |
| Eliminadas clases CSS sin uso | `013be2a` |
| Versiones móvil y WebP de las imágenes | `c47d252` |
| `picture` en el CSS base | `2abff8a`, `1ffa505` |
| `picture` en las 6 páginas | `11935c4`, `4955c94`, `5813006`, `b29984d`, `32c23ba`, `0b3c25d` |
| Hover, active y transiciones | `94de8ed` |
| Funciones con nombre en los eventos y clase `carrito--vacio` | `4f0a8ef` |
| Sin desbordes horizontales y adaptación a tableta | `4081d1b` |
| Contraste de colores y puntos del slider | `6fda8b3` |
| Fondo del menú móvil como `button` | `a93e591` |
| Contador de la tienda en singular ("1 producto") | `ab7418f` |
| Foto correcta del servilletero en la portada | `6f79a19` |
| Formato con Prettier | `2c7322d` |
| Medidas del slider y de los vídeos de `px` a `rem` | `6149ebb` |
| README final | `44b8353`, `24bd7cc` |
| Contraste de los pasos y proporción del logo del pie | `23c9ae4` |
| Comentarios del HTML (presentación, bloques comunes y propios de cada página) | `150d72c`, `8419d06`, `44770bb` |
| Comentarios del CSS (30 secciones numeradas) | `a0ca675`, `267909b`, `8fbf208`, `468de50` |
| Comentarios del JavaScript | `722343c`, `aa60243`, `a4ee0dc` |
| `width` y `height` en las fotos con carga diferida (CLS 0,05 → 0) | `99e6d17` |
| `autocomplete` en los campos de correo y contacto | `de7abc8` |
| Error del validador W3C y nombre accesible en los diálogos | `d7778bb` |
| `preload="metadata"` en los vídeos y su reversión (no reducía la descarga en Firefox y en Safari dejaba las tarjetas sin imagen) | `4096ece`, `93c5bce` |
| Memoria del proyecto en PDF | `832aa09` |

## Cambios que ya venían de la PEC 04

- **Personalizados no tenía diseño en Figma.** No existe esa página en el archivo, así que la armé yo reutilizando componentes de otras páginas (cabecera, categorías, pasos del proceso y el banner).
- **Iconos de "beneficios" en Tienda.** En el diseño había un icono de corazón y uno de WhatsApp que no encajaban con el texto, así que los cambié por un icono de regalo y uno de pago.
- **Iconos nuevos en Contacto.** Solicité a la IA que me creara (SVG) los iconos de correo, ubicación y reloj para las tarjetas de contacto, siguiendo el mismo estilo que ya tenía el icono de envío.
- **Catálogo de Tienda y galería de Taller.** Usé CSS Grid para que las tarjetas se repartan en filas y se adapten solas en móvil.
- **Preguntas frecuentes.** Hechas con `<details>`/`<summary>`, HTML nativo.
