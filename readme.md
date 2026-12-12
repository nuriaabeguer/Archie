# ARCHIE

Maquetación en HTML y CSS de **ARCHIE**, una revista de curiosidades, arte y dramas históricos ("datos innecesarios con los que ser insoportable").
Proyecto de la PEC 04 (HTML y CSS), partiendo de un diseño realizado previamente en Figma.

## Tecnologías

- HTML5 semántico (`header`, `nav`, `main`, `section`, `footer`).
- CSS propio en un único archivo, con variables CSS (`:root`), CSS anidado y nomenclatura BEM.
- JavaScript mínimo (menú emergente).
- Tipografías: Overused Grotesk (local, en `fonts/`) e IBM Plex Mono (Google Fonts).
- Iconos: [Remix Icon](https://remixicon.com/).
- Imágenes en AVIF, WebP y JPG/PNG mediante `<picture>`, con `alt` y carga diferida (`loading="lazy"`).

## Estructura de carpetas

```
/
├── index.html
├── collection.html
├── about.html
├── (22 páginas de artículo)
├── css/
│   └── index.css
├── js/
│   └── index.js
├── fonts/
└── media/
```

## Páginas maquetadas

En total son **25 páginas**.

| Página | Descripción |
|---|---|
| `index.html` | Inicio: hero con collage, último archivo, últimos archivos, favoritos, archivo aleatorio y formulario de contacto. |
| `collection.html` | Colección con todos los archivos y los filtros. |
| `about.html` | About Us: qué es ARCHIE, intereses y filosofía. |

**Artículos (22):** `arbitro`, `basura`, `caravaggio`, `chandal`, `cleopatra`, `eiffel`, `emu`, `farolas`, `granada`, `helechos`, `manet`, `mosca`, `papa`, `perro`, `pink`, `plegables`, `purpura`, `romanos`, `silla`, `vater`, `veronesse` y `zendaya` (todas con extensión `.html`).
Comparten la misma estructura: hero del artículo, texto con imágenes y post-its, otros favoritos, comentarios y footer con formulario.

## Componentes creados

### Estructura general
- **`.section` y `.block`**: toda la página se construye con secciones (`.section`, que pone el padding lateral y vertical) que contienen un bloque centrado (`.block`, con ancho máximo de 80rem).
- **Variables CSS** en `:root`: colores (`--color-light`, `--color-dark`, `--color-yellow`, `--color-green`), escala de espacios (`--size-xxs` a `--size-xxl`), tipografías (`--font-h1`, `--font-h2`, `--font-p`, etc.) y sombra.

### Navegación
- **Header y navegación** (`.header`, `.header__nav`): logo y botón de menú, fijos en la parte superior.
- **Menú emergente** (`#popup-menu`, `.popup-menu__top`, `.popup-menu__nav`, `.menu-link`): pantalla completa con los enlaces principales y los enlaces secundarios (`.span-row`). Se abre y se cierra con JavaScript añadiendo y quitando la clase `.active`.

### Elementos reutilizables
- **Botones** (`.btn`, `.btn-dark`, `.btn-light`, `.btn-dark-small`) y **enlaces** (`.link`), con estado `hover`.
- **Títulos en "río"** (`.title-row`): palabras de un mismo título distribuidas en fila a lo ancho, que bajan de línea en pantallas pequeñas.
- **Tarjetas con imagen y hover** (`.image__content--text`, `.image-hover`): al pasar el ratón aparece una segunda imagen y el título.
- **Post-its** (`.postit-*`): imágenes en posición absoluta y ligeramente giradas, que dan el aspecto de collage.

### Secciones
- **Hero con collage** (`.hero`, `.hero__image`): composición de imágenes con posiciones absolutas, adaptada a móvil.
- **Último archivo** (`.yellow`, `.span-row-random`): franja amarilla con el archivo destacado.
- **Tarjeta informativa** (`.info__card`), **últimos archivos** (`.last`), **favoritos** (`.favorites__cards`) y **archivo aleatorio**.
- **Colección** (`.banner-small`, `.filtros`, `.archives`): banner, lista de filtros y rejilla de archivos.
- **About** (`.hero-about`, `.introduction`, `.investigation`, `.intereses`, `.philosophy`): secciones con rejillas que pasan a una columna en móvil.
- **Artículos** (`.hero-archives`, `.big-hero-archives`, `.archive-flex`, `.archive-gird`): hero del artículo y bloques de texto con imagen.
- **Comentarios** (`.comments`), **footer** (`.footer`) y **formulario** de contacto (`.form`).

## Cambios respecto al diseño

La maquetación es muy fiel al diseño de Figma. Los únicos cambios son ajustes para que la web funcione mejor en pantallas pequeñas:

- **Tamaños de tipografía**: se usan `clamp()` y unidades relativas (`rem`, `vw`) para que los títulos se adapten al ancho de pantalla.
- **Espacios, paddings y gaps**: se han unificado en una escala de variables (`--size-*`) y se reducen en móvil.
- **Alturas**: las alturas fijas se han sustituido por `min-height` para evitar desbordes.
- **Composición responsive**: en móvil, el hero y las rejillas se reorganizan (una sola columna, reordenación de elementos y títulos que bajan de línea).

## Navegación

El menú del header, que está en todas las páginas, lleva a Inicio, Colección y About Us. Desde el inicio se enlazan directamente algunos artículos, y la colección enlaza a los 22.

```mermaid
flowchart TD
    index["index.html<br/>Inicio"]
    collection["collection.html<br/>Colección"]
    about["about.html<br/>About Us"]
    destacados["Artículos destacados<br/>manet, helechos, emu"]
    articulos["22 páginas de artículo<br/>basura, silla, cleopatra, ..."]

    index <--> collection
    index <--> about
    collection <--> about
    index --> destacados
    collection --> articulos
    destacados --> index
    destacados --> collection
    destacados --> about
    articulos --> index
    articulos --> collection
    articulos --> about
```

## Cómo ver el proyecto

Es una web estática: basta con abrir `index.html` en el navegador.