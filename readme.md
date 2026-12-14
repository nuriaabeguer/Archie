# ARCHIE

Maquetación en HTML y CSS de **ARCHIE**, una revista de curiosidades, arte y dramas históricos ("datos innecesarios con los que ser insoportable").
Proyecto de la PEC 04 (HTML y CSS), partiendo de un diseño realizado previamente en Figma.

## Tecnologías

- HTML5 semántico (`header`, `nav`, `main`, `section`, `article`, `footer`).
- CSS propio en un único archivo (`css/index.css`), con variables CSS (`:root`), CSS anidado y nomenclatura BEM.
- JavaScript mínimo (menú emergente), con `defer` y `addEventListener`.
- Tipografías: Overused Grotesk (local, en `fonts/`, formato `woff2`) e IBM Plex Mono (Google Fonts).
- Iconos: [Remix Icon](https://remixicon.com/).
- Imágenes en AVIF, WebP y JPG/PNG mediante `<picture>`, con `alt` y carga diferida (`loading="lazy"`).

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
│   └── index.js
├── fonts/
│   └── overusedgrotesk-vf.woff2
└── media/
```

## Páginas maquetadas

En total son **25 páginas**.

| Página | Descripción |
|---|---|
| `index.html` | Inicio: hero con collage, último archivo, tarjeta informativa, últimos archivos, archivo aleatorio, favoritos, about y formulario de contacto. |
| `collection.html` | Colección con todos los archivos (22) y los filtros. |
| `about.html` | About Us: qué es ARCHIE, investigación, intereses y filosofía. |

**Artículos (22):** `arbitro`, `basura`, `caravaggio`, `chandal`, `cleopatra`, `eiffel`, `emu`, `farolas`, `granada`, `helechos`, `manet`, `mosca`, `papa`, `perro`, `pink`, `plegables`, `purpura`, `romanos`, `silla`, `vater`, `veronesse` y `zendaya` (todas con extensión `.html`).
Comparten la misma estructura: hero del artículo, bloques de texto con imágenes y post-its dentro de un `<article>`, comentarios, otros favoritos y footer con formulario. Cada una tiene su propio `title` y metadatos para compartir (Open Graph).

## Componentes creados

### Estructura general
- **`.section` y `.block`**: toda la página se construye con secciones (`.section`, que pone el padding lateral y vertical) que contienen un bloque centrado (`.block`, con ancho máximo de 80rem).
- **Variables CSS** en `:root`: colores (`--color-light`, `--color-dark`, `--color-yellow`, `--color-green`), escala de espacios (`--size-xxs` a `--size-xxl`), tipografías (`--font-h1`, `--font-h2`, `--font-p`, etc.) y sombra.
- **Clases de encabezado** (`.heading-h1` a `.heading-h4`): permiten dar a un encabezado el aspecto de otro sin romper la jerarquía HTML.

### Navegación
- **Header y navegación** (`.header`, `.header__nav`): logo y botón de menú, fijos en la parte superior.
- **Menú emergente** (`#popup-menu`, `.popup-menu__top`, `.popup-menu__nav`, `.menu-link`): pantalla completa con los enlaces principales y los secundarios (`.span-row`). Se abre y se cierra con JavaScript añadiendo y quitando la clase `.active`, y también se cierra al pulsar cualquiera de sus enlaces.

### Elementos reutilizables
- **Botones** (`.btn`, `.btn-dark`, `.btn-light`, `.btn-dark-small`) y **enlaces** (`.link`), con estados `hover`, `active` y `focus-visible`.
- **Títulos en "río"** (`.title-row`): palabras de un mismo título distribuidas en fila a lo ancho, que bajan de línea en pantallas pequeñas.
- **Tarjetas con imagen y hover** (`.image__content--text`, `.image-hover`): al pasar el ratón aparece una segunda imagen (con filtro amarillo) y el título.
- **Post-its** (`.postit__*`, `.postits__group`): imágenes en posición absoluta y ligeramente giradas, que dan el aspecto de collage.

### Secciones
- **Hero con collage** (`.hero`, `.hero__image`): composición de imágenes con posiciones absolutas, adaptada a móvil.
- **Último archivo** (`.yellow`, `.span-row-random`): franja amarilla con el archivo destacado.
- **Tarjeta informativa** (`.info__card`), **últimos archivos** (`.last`), **favoritos** (`.favorites__cards`, 1 columna en móvil, 2 en tablet y 3 en escritorio) y **archivo aleatorio**.
- **Colección** (`.banner-small`, `.filtros`, `.archives`): banner, lista de filtros y rejilla de archivos.
- **About** (`.hero-about`, `.introduction`, `.investigation`, `.intereses`, `.philosophy`): secciones con rejillas que pasan a una columna en móvil.
- **Artículos** (`.hero-archives`, `.big-hero-archives`, `.archive-blood`, `.archive-flex`, `.archive-grid`): hero del artículo y bloques de texto con imagen. En `.archive-flex`, la clase `.segundo` invierte el orden (imagen a la izquierda) solo a partir de 700 px, para que en móvil el texto quede siempre entre dos imágenes.
- **Comentarios** (`.comments`), **footer** (`.footer`) y **formulario** de contacto (`.form`), con `label` asociados a cada campo.

## Bloques interactivos (PEC 5)

Estos bloques dependen de JavaScript. En esta PEC dejo preparada la estructura HTML y los estilos, y los identifico en esta tabla para completarlos en la PEC 5.

| Bloque | Dónde | Qué se hará en la PEC 5 |
|---|---|---|
| Filtros de la colección | `collection.html` (`.filtros`) | Ordenar y filtrar las tarjetas: más recientes, más antiguos y favoritos. |
| Archivo aleatorio | `index.html` (botón DESCUBRIR de la sección `#random`) y enlace del menú y del footer | Llevar a un artículo elegido al azar. |
| Archivo del día | Menú emergente y footer de las 25 páginas | Llevar al archivo del día. |
| Me gusta / No me gusta | Los 22 artículos (`.comments__buttons`) | Contador de votos. |
| Comentarios | Los 22 artículos (`.comments`) | Añadir y mostrar comentarios. |
| Formulario de contacto | Footer de las 25 páginas (`#contacto`, con `action="#"`) | Validación y envío. |
| Enlaces de Instagram, Tess y `??????` | Menú y footer (Instagram), `collection.html` (Tess y filtro `??????`) | Todavía llevan a `#`; se les dará destino más adelante. |

El único bloque interactivo ya funcional es el **menú emergente** (`#popup-menu`), que se abre y se cierra con `js/index.js` añadiendo y quitando la clase `.active`.

## Cambios respecto al diseño

La maquetación sigue la estructura, los colores, las tipografías y la composición del diseño de Figma, pero **no es 100 % fiel en los paddings, los espacios y los tamaños**. He preferido ajustarlos para conseguir un mejor comportamiento responsive en distintos dispositivos. Los cambios principales son:

- **Paddings, márgenes y espacios**: se han unificado en una escala de variables (`--size-*`) y se reducen en móvil, por lo que no coinciden al píxel con las medidas de Figma.
- **Tamaños**: los tamaños de tipografía, imágenes y elementos se adaptan con `clamp()` y unidades relativas (`rem`, `vw`, `%`) en lugar de valores fijos.
- **Alturas**: las alturas fijas se han sustituido por `min-height` para evitar desbordamientos.
- **Composición responsive**: en móvil, el hero y las rejillas se reorganizan (una sola columna, reordenación de elementos y títulos que bajan de línea).
- **Rejilla de favoritos**: pasa de 3 a 2 y a 1 columna según el ancho, para evitar scroll horizontal.
- **Imágenes**: algunas imágenes que aparecían en el diseño original no se han incluido en la web final, porque quedaban mejor sin ellas en la maquetación responsive.
- **Encabezados**: se ha respetado la jerarquía `h1`, `h2`, `h3`... en todas las páginas, y se usan las clases `.heading-hN` para conservar el aspecto del diseño.
- **Accesibilidad**: todos los enlaces y botones tienen `title`, las imágenes tienen `alt` descriptivo y los elementos interactivos tienen estados de foco.

## Navegación

El header y el menú emergente, presentes en todas las páginas, llevan a Inicio, Colección y About Us. La colección enlaza a los 22 artículos, el inicio enlaza a 5 artículos destacados y todos los artículos enlazan a tres favoritos (Cleopatra, Emú y Helechos).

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

## Cómo ver el proyecto

La web está publicada en https://archie-sigma-bay.vercel.app/. En local, al ser una web estática, basta con abrir `index.html` en el navegador, o usar la extensión Live Server de VS Code.