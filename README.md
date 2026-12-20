# ViLu · PEC 05 · JavaScript e interactividad

Continuación de la PEC 04: misma maqueta y mismo repositorio, ahora con **JavaScript** para dar vida a los bloques que quedaron pendientes.

- **Diseño de referencia (Figma):** https://www.figma.com/design/UUvqklo233TfwOTHh3o7bu/LuVi---Bisuteria-y-Moda-Infantil
- **Tecnologías:** HTML5 semántico, CSS (un único archivo, `css/main.css`, metodología BEM) y JavaScript vanilla en un archivo externo (`js/main.js`). **Sin frameworks ni librerías externas.**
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
| 1 | Menú hamburguesa responsive | Las 6 páginas (header) | El botón añade/quita una clase con `classList.toggle` que muestra u oculta el menú en móvil, y cambia sus 3 líneas a una "X" con `rotate` + `opacity`. Se actualiza `aria-expanded` para accesibilidad. |
| 2 | Lightbox de la galería | `taller.html` (sección "Momentos") | Al hacer clic en una foto de la galería se abre un `<dialog>` a pantalla ampliada con `showModal()`, cambiando el `src` de la imagen grande. Botones de flecha para pasar de foto y una `X` para cerrar. |
| 3 | Acordeón de preguntas frecuentes | `contacto.html` | Usa el `<details>`/`<summary>` nativo de HTML (se abre y cierra solo); el JS solo escucha el evento `toggle` para cambiar el icono `+`/`−` y cerrar automáticamente las demás preguntas que estuvieran abiertas. |
| 4 | Filtros de categoría | `tienda.html` | Los chips de categoría filtran las tarjetas de producto comparando su `dataset.categoria`; se muestran/ocultan con `classList` y se actualiza un contador de "productos visibles". |
| 5 | Carrusel de vídeos del proceso | `taller.html` | Flechas izquierda/derecha que desplazan la cuadrícula de vídeos con `marginLeft` (en píxeles), mostrando 1, 2 o 3 vídeos según el ancho de pantalla. Los botones se desactivan en los extremos y el vídeo que sonaba se pausa al desplazar. |
| 6 | Slider de vídeos | `nuestra-historia.html` | Un único vídeo visible a la vez (el resto ocultos con `opacity`), con flechas, puntos de navegación y un contador "x / 5". Da la vuelta en los extremos y pausa el vídeo anterior al cambiar. |
| 7 | Cesta de compra + pedido por WhatsApp | Las 6 páginas | El botón "+" de cada producto guarda `{nombre, precio, cantidad}` en un array en `localStorage` (clave `viluCarrito`), compartido entre las 6 páginas por ser el mismo origen. El icono del carrito abre un `<dialog>` con la lista (creada con `createElement`), el total y un botón que arma el mensaje del pedido y lo envía por WhatsApp (`wa.me` + `encodeURIComponent`). |
| 8 | Validación de newsletter y formulario de contacto | Las 6 páginas (newsletter) / `contacto.html` (formulario) | Al enviar, se cancela el envío real (`preventDefault`), se comprueba que los campos no estén vacíos y que el correo tenga una `@` (con `indexOf`, sin expresiones regulares), y se muestra un mensaje de error o de éxito. |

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

## Evolución del proyecto (commits por hito)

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
| 9 | Este README | (commit de este cambio) |

## Cambios que ya venían de la PEC 04

- **Personalizados no tenía diseño en Figma.** No existe esa página en el archivo, así que la armé yo reutilizando componentes de otras páginas (cabecera, categorías, pasos del proceso y el banner).
- **Iconos de "beneficios" en Tienda.** En el diseño había un icono de corazón y uno de WhatsApp que no encajaban con el texto, así que los cambié por un icono de regalo y uno de pago.
- **Iconos nuevos en Contacto.** Dibujé a mano (SVG) los iconos de correo, ubicación y reloj para las tarjetas de contacto, siguiendo el mismo estilo que ya tenía el icono de envío.
- **Catálogo de Tienda y galería de Taller.** Usé CSS Grid para que las tarjetas se repartan en filas y se adapten solas en móvil.
- **Preguntas frecuentes.** Hechas con `<details>`/`<summary>`, HTML nativo.
