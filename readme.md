# ARCHIE

**ARCHIE** es una revista web de curiosidades, arte y dramas históricos ("datos innecesarios con los que ser insoportable"), con un diseño de collage. Está maquetada en HTML y CSS (PEC 04) a partir de un diseño previo en Figma, y ampliada con interacciones en JavaScript (PEC 05).

- **Web publicada:** https://archie-sigma-bay.vercel.app/
- **Repositorio:** https://github.com/nuriaabeguer/Archie

## Cómo ver el proyecto

Es una web estática: no hay que instalar nada. Abre `index.html` con la extensión Live Preview de Visual Studio Code, o directamente en el navegador. Hace falta conexión a internet para cargar los iconos (Remix Icon) y la fuente IBM Plex Mono.

## Tecnologías

- **HTML5 semántico:** `header`, `nav`, `main`, `section`, `article` y `footer`.
- **CSS propio** en un único archivo (`css/index.css`): variables en `:root`, CSS anidado y nomenclatura BEM.
- **JavaScript** en archivos externos (`js/`), cargados con `defer`. Todas las interacciones se enlazan con `addEventListener`; no hay JavaScript dentro del HTML (`onclick`, etc.).
- **Tipografías:** Overused Grotesk (local, en `fonts/`, formato `woff2`) e IBM Plex Mono (Google Fonts).
- **Iconos:** [Remix Icon](https://remixicon.com/).
- **Imágenes** en AVIF, WebP y JPG/PNG mediante `<picture>`, con `alt` y carga diferida (`loading="lazy"`).

## Estructura de carpetas

```
/
├── index.html
├── collection.html
├── about.html
├── (22 páginas de artículo: arbitro.html, basura.html, ...)
├── css/
│   └── index.css
├── js/
│   ├── index.js        (menú emergente, en las 25 páginas)
│   ├── random.js       (datos de los 22 archivos + archivo aleatorio, en las 25 páginas)
│   ├── comments.js     (popup de Me gusta / No me gusta, en los 22 artículos)
│   ├── collection.js   (filtros de la colección, solo en collection.html)
│   ├── silla.js        (silla giratoria, solo en silla.html)
│   └── postits.js      (parallax del hero, solo en index.html)
├── fonts/
│   └── overusedgrotesk-vf.woff2
└── media/
```

## Páginas

En total son **25 páginas**.

| Página | Contenido |
|---|---|
| `index.html` | Inicio: hero con collage, último archivo, tarjeta informativa, últimos archivos, archivo aleatorio, favoritos, about y formulario de contacto. |
| `collection.html` | Colección con los 22 archivos y los filtros. |
| `about.html` | About Us: qué es ARCHIE, investigación, intereses y filosofía. |

**Artículos (22):** `arbitro`, `basura`, `caravaggio`, `chandal`, `cleopatra`, `eiffel`, `emu`, `farolas`, `granada`, `helechos`, `manet`, `mosca`, `papa`, `perro`, `pink`, `plegables`, `purpura`, `romanos`, `silla`, `vater`, `veronesse` y `zendaya` (todas con extensión `.html`).

Los artículos comparten estructura: hero del archivo, bloques de texto con imágenes y post-its dentro de un `<article>`, comentarios con popup de valoración, otros favoritos y footer con formulario. Cada página tiene su propio `title` y metadatos Open Graph para compartirla.

## Componentes

### Estructura general
- **`.section` y `.block`:** cada página se construye con secciones (`.section`, que pone el padding lateral y vertical) que contienen un bloque centrado (`.block`, con ancho máximo de 80 rem).
- **Variables CSS** en `:root`: colores (`--color-light`, `--color-dark`, `--color-yellow`, `--color-green`), escala de espacios (`--size-xxs` a `--size-xxl`), tipografías (`--font-h1`, `--font-h2`, `--font-p`, etc.) y sombra.
- **Clases de encabezado** (`.heading-h1` a `.heading-h4`): dan a un encabezado el aspecto de otro sin romper la jerarquía HTML.

### Navegación
- **Header** (`.header`, `.header__nav`): logo y botón de menú, fijos en la parte superior.
- **Menú emergente** (`#popup-menu`, `.popup-menu__top`, `.popup-menu__nav`, `.menu-link`): pantalla completa con los enlaces principales y los secundarios (`.span-row`). Se abre y se cierra con JavaScript añadiendo y quitando la clase `.active`, y también se cierra al pulsar cualquiera de sus enlaces.

### Elementos reutilizables
- **Botones** (`.btn`, `.btn--dark`, `.btn--light`, `.btn--dark-small`) y **enlaces** (`.link`), con estados `hover`, `active` y `focus-visible`.
- **Títulos en "río"** (`.title-row`): las palabras de un título se reparten en fila a lo ancho y bajan de línea en pantallas pequeñas.
- **Tarjetas con imagen y hover** (`.image__content--text`, `.image-hover`): al pasar el ratón aparece una segunda imagen (con filtro amarillo) y el título.
- **Post-its** (`.postit__*`, `.postits__group`): imágenes en posición absoluta y ligeramente giradas, que dan el aspecto de collage.

### Secciones
- **Hero con collage** (`.hero`, `.hero__image`): composición de imágenes con posiciones absolutas, adaptada a móvil.
- **Último archivo** (`.yellow`, `.span-row-random`): franja amarilla con el archivo destacado.
- **Tarjeta informativa** (`.info__card`), **últimos archivos** (`.last`), **favoritos** (`.favorites__cards`: 1 columna en móvil, 2 en tablet y 3 en escritorio) y **archivo aleatorio**.
- **Colección** (`.banner-small`, `.filtros`, `.archives`): banner, filtros y rejilla de archivos; las tarjetas se generan con JavaScript.
- **About** (`.hero-about`, `.introduction`, `.investigation`, `.intereses`, `.philosophy`): secciones con rejillas que pasan a una columna en móvil.
- **Artículos** (`.hero-archives`, `.big-hero-archives`, `.archive-blood`, `.archive-flex`, `.archive-grid`): hero y bloques de texto con imagen. En `.archive-flex`, la clase `.siguiente` invierte el orden (imagen a la izquierda) solo a partir de 700 px, para que en móvil el texto quede siempre entre dos imágenes.
- **Comentarios** (`.comments`, `.comments__vote`, `.comments__popup`), **footer** (`.footer`) y **formulario de contacto** (`.form`), con un `label` asociado a cada campo.

## Interacciones con JavaScript (PEC 05)

El JavaScript usa selección de elementos del DOM (`getElementById`, `querySelectorAll`), eventos (`click`, `scroll`, `mouseenter`, `mouseleave`) y manipulación de clases, atributos y estilos.

| Interacción | Archivo | Dónde aparece |
|---|---|---|
| Menú emergente | `js/index.js` | Las 25 páginas |
| Archivo aleatorio | `js/random.js` | Botón del menú en las 25 páginas; botón DESCUBRIR en `index.html` |
| Popup de Me gusta / No me gusta | `js/comments.js` | Los 22 artículos |
| Filtros de la colección | `js/collection.js` | `collection.html` |
| Silla giratoria | `js/silla.js` | `silla.html` |
| Parallax del hero | `js/postits.js` | `index.html` |

### Menú emergente
El botón **E** del header abre el menú (añade la clase `.active` a `#popup-menu`) y el botón de cerrar lo cierra (la quita). Con `querySelectorAll` y `forEach`, cada enlace del menú también lo cierra al pulsarlo, para que los enlaces a una sección de la misma página funcionen bien.

### Archivo aleatorio
`js/random.js` contiene el array `ARCHIVOS` con los 22 archivos. Cada uno es un objeto con su número, su página, sus imágenes (normal y hover), sus textos alternativos, su título, su nombre y si es favorito.

Los botones con la clase `.archive-random` (el del menú y el botón DESCUBRIR de la home) escuchan el `click`. Se calcula una posición al azar entre 0 y el último elemento del array (`Math.random` y `Math.round`, limitada a la última posición) y se redirige a la página de ese archivo con `window.location.href`. La tarjeta de Tess no forma parte del array, así que nunca sale en el aleatorio. El enlace "Archivo aleatorio" del footer lleva a la sección `#random` de la home, donde está el botón.

### Popup de Me gusta / No me gusta
En cada artículo, los dos botones de valoración comparten la clase `.comments__vote`. Con `querySelectorAll` y `forEach` se escucha el `click` de ambos, y al pulsar cualquiera se añade la clase `.active` a `#comments__popup`, que muestra el mensaje "Gracias por darnos tu opinión" sobre un fondo difuminado. El botón de cerrar (`#comments__close-popup`) quita la clase `.active`. El popup solo agradece la opinión: no guarda los votos.

### Filtros de la colección
Las tarjetas de `collection.html` no están escritas a mano: se generan a partir del array `ARCHIVOS` con `forEach`, `createElement`, `innerHTML` y `appendChild`. Una función recibe una lista de archivos, vacía el contenedor y dibuja las tarjetas de esa lista. Cada filtro la llama con una lista distinta:

- **Más recientes:** el array tal cual (del archivo 22 al 1).
- **Más antiguos:** una copia invertida del array (`toReversed()`), sin modificar el original.
- **Favoritos:** los archivos con `favorito: true` (con `filter`).
- **??????:** vacía la lista y muestra solo la tarjeta de Tess.

Al cargar la página se muestran los 22 archivos y la tarjeta de Tess al final.

### Silla giratoria
En `silla.html`, la foto de la silla cambia entre 6 vistas (perfil derecho, lateral derecho, trasero, lateral izquierdo, perfil izquierdo y frontal) para simular que gira. Un `setInterval` cambia la imagen cada pocos cientos de milisegundos: actualiza el `src` de la `<img>` y el `srcset` de los dos `<source>` de `<picture>` (AVIF y WebP), para que el navegador cargue siempre el formato correcto. Al pasar el ratón por encima (`mouseenter`) se detiene con `clearInterval`, y al salir (`mouseleave`) se reanuda.

### Parallax del hero
En la home, las imágenes del hero tienen una de tres clases: `.lento`, `.medio` o `.rapido`. Con el evento `scroll`, cada grupo se desplaza en vertical (`translateY`) una fracción distinta del scroll, y esa diferencia de velocidad da sensación de profundidad. En CSS, una `transition` de 0,2 s suaviza el movimiento.

```mermaid
flowchart TD
    subgraph Aleatorio
        click["Clic en un botón .archive-random<br/>(menú o DESCUBRIR)"] --> pos["Posición al azar entre 0 y el último<br/>elemento de ARCHIVOS"]
        pos --> go["window.location.href = ARCHIVOS[posición].pagina"]
        go --> articulo["Se abre un archivo al azar"]
    end

    subgraph Popup
        voto["Clic en ME GUSTA / NO ME GUSTA<br/>(.comments__vote)"] --> abrir["#comments__popup recibe .active"]
        abrir --> cerrar["Clic en cerrar<br/>(se quita .active)"]
    end

    subgraph Filtros
        recientes["MÁS RECIENTES"] --> dibujar["Vaciar la lista<br/>y dibujar tarjetas"]
        antiguos["MÁS ANTIGUOS<br/>(copia invertida)"] --> dibujar
        favoritos["FAVORITOS<br/>(filter favorito)"] --> dibujar
        tessf["??????"] --> solotess["Vaciar la lista<br/>y dibujar solo Tess"]
    end
```

## Bloques de la PEC 04 que dependían de JavaScript

En la PEC 04 identifiqué varios bloques que necesitaban JavaScript. Estado en esta entrega:

| Bloque | Dónde | Estado |
|---|---|---|
| Filtros de la colección | `collection.html` (`.filtros`) | **Terminado.** Más recientes, más antiguos, favoritos y `??????`. |
| Archivo aleatorio | `index.html` (botón DESCUBRIR) y botón del menú | **Terminado.** Lleva a un artículo elegido al azar. |
| Botones Me gusta / No me gusta | Los 22 artículos (`.comments__vote`) | **Terminado.** Abren un popup de agradecimiento. |
| Archivo del día | Menú emergente y footer de las 25 páginas | Enlace directo al archivo más reciente (`basura.html`), sin JavaScript. |

He priorizado las interacciones que más aportan a la navegación y a la experiencia: menú, filtros, archivo aleatorio, popup de valoración, silla giratoria y parallax.

Limitaciones conocidas: los enlaces de Instagram abren la cuenta en una pestaña nueva; los botones de Me gusta / No me gusta no guardan los votos; los comentarios son texto fijo; y el formulario de contacto no envía datos a ningún sitio en esta entrega.

## Cambios respecto al diseño

La maquetación sigue la estructura, los colores, las tipografías y la composición del diseño de Figma, pero **no es 100 % fiel en paddings, espacios y tamaños**. Los he ajustado para conseguir un mejor comportamiento responsive. Los cambios principales son:

- **Paddings, márgenes y espacios:** se han unificado en una escala de variables (`--size-*`) y se reducen en móvil, por lo que no coinciden al píxel con las medidas de Figma.
- **Tamaños:** la tipografía, las imágenes y los elementos se adaptan con `clamp()` y unidades relativas (`rem`, `vw`, `%`) en lugar de valores fijos.
- **Alturas:** las alturas fijas se han sustituido por `min-height` para evitar desbordamientos.
- **Composición responsive:** en móvil, el hero y las rejillas se reorganizan (una sola columna, elementos reordenados y títulos que bajan de línea).
- **Rejilla de favoritos:** pasa de 3 a 2 y a 1 columna según el ancho, para evitar scroll horizontal.
- **Imágenes:** algunas imágenes del diseño original no se han incluido, porque quedaban mejor sin ellas en la maquetación responsive.
- **Encabezados:** se respeta la jerarquía `h1`, `h2`, `h3`... en todas las páginas, y las clases `.heading-hN` conservan el aspecto del diseño.
- **Accesibilidad:** todos los enlaces y botones tienen `title`, las imágenes tienen `alt` descriptivo y los elementos interactivos tienen estados de foco.

## Navegación

El header y el menú emergente, presentes en todas las páginas, llevan a Inicio, Colección y About Us. La colección enlaza a los 22 artículos, el inicio enlaza a 5 artículos destacados y los artículos enlazan a otros favoritos (Cleopatra, Emú y Helechos).

```mermaid
flowchart TD
    menu["Menú (header y popup)<br/>presente en las 25 páginas"]
    index["index.html<br/>Inicio"]
    collection["collection.html<br/>Colección"]
    about["about.html<br/>About Us"]
    destacados["Artículos destacados<br/>cleopatra, emu, helechos, manet, silla"]
    articulos["22 páginas de artículo<br/>arbitro, basura, caravaggio, ..."]
    favoritos["Otros favoritos<br/>cleopatra, emu, helechos"]

    menu --> index
    menu --> collection
    menu --> about

    index --> collection
    index --> about
    index --> destacados
    about --> index
    about --> collection

    collection --> articulos
    destacados --> articulos
    articulos --> favoritos
    favoritos --> articulos
```

## Ayuda externa y fuentes

Borra esta sección si el módulo no pide declararlo.

- Partes puntuales del CSS se resolvieron con ayuda de una IA (el ajuste de `grid-template-columns` y el ancho con `min()` para evitar scroll horizontal en móvil). Está indicado con un comentario en el propio código.
- Consulté la documentación de MDN para `backdrop-filter` (el desenfoque del popup de Me gusta).