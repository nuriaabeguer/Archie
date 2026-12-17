const ARCHIVOS = [
    {
        numero: 22,
        pagina: 'basura.html',
        imagen: 'collection-basura',
        imagenHover: 'collection-basura-hover',
        alt: 'Contenedores de Madrid',
        altHover: 'Contenedores de Madrid - Filtro amarillo',
        title: 'El drama estético de los contenedores de basura',
        nombre: 'EL DRAMA ESTÉTICO DE LOS CONTENEDORES DE BASURA',
        favorite: false
    },

    {
        numero: 21,
        pagina: 'manet.html',
        imagen: 'collection-torero',
        imagenHover: 'collection-torero-hover',
        alt: 'Torero Muerto, Manet',
        altHover: 'Torero Muerto, Manet - Filtro amarillo',
        title: 'El drama estético de los contenedores de basura',
        nombre: 'MANET: HOMBRE DE MECHA (MUY) CORTA Y LARGO EGO',
        favorite: true
    },

    {
        numero: 20,
        pagina: 'silla.html',
        imagen: 'collection-silla',
        imagenHover: 'collection-silla-hover',
        alt: 'Egg Chair',
        altHover: 'Egg Chair - Filtro amarillo',
        title: 'La mejor silla de la historia (según nosotros)',
        nombre: 'LA MEJOR SILLA DE LA HISTORIA (SEGÚN NOSOTROS)',
        favorite: true
    },

    {
        numero: 19,
        pagina: 'pink.html',
        imagen: 'collection-barbie',
        imagenHover: 'collection-barbie-hover',
        alt: 'Barbie',
        altHover: 'Barbie - Filtro amarillo',
        title: 'La (absurda) guerra de los colores',
        nombre: 'LA (ABSURDA) GUERRA DE LOS COLORES',
        favorite: false
    },

    {
        numero: 18,
        pagina: 'cleopatra.html',
        imagen: 'collection-cleopatra',
        imagenHover: 'collection-cleopatra-hover',
        alt: 'Retrato Cleopatra',
        altHover: 'Retrato Cleopatra - Filtro amarillo',
        title: 'Cleopatra y su traumático drama amoroso (y de estado)',
        nombre: 'CLEOPATRA Y SU TRAUMÁTICO DRAMA AMOROSO (Y DE ESTADO)',
        favorite: true
    },

    {
        numero: 17,
        pagina: 'romanos.html',
        imagen: 'collection-romano',
        imagenHover: 'collection-romano-hover',
        alt: 'Encaustica romana',
        altHover: 'Encaustica romana - Filtro amarillo',
        title: 'Los romanos y el noble arte de no cocinar',
        nombre: 'LOS ROMANOS Y EL NOBLE ARTE DE NO COCINAR',
        favorite: false
    },

    {
        numero: 16,
        pagina: 'mosca.html',
        imagen: 'collection-mosca',
        imagenHover: 'collection-mosca-hover',
        alt: 'Retrato mosca',
        altHover: 'Retrato mosca - Filtro amarillo',
        title: 'Las moscas: Una obra maestra',
        nombre: 'LAS MOSCAS: UNA OBRA MAESTRA',
        favorito: false
    },

    {
        numero: 15,
        pagina: 'eiffel.html',
        imagen: 'collection-eiffel',
        imagenHover: 'collection-eiffel-hover',
        alt: 'Torre Eiffel',
        altHover: 'Torre Eiffel - Filtro amarillo',
        title: 'Aquel que intentó vender la Torre Eiffel (dos veces)',
        nombre: 'AQUEL QUE INTENTÓ VENDER LA TORRE EIFFEL (DOS VECES)',
        favorito: false
    },

    {
        numero: 14,
        pagina: 'zendaya.html',
        imagen: 'collection-zendaya',
        imagenHover: 'collection-zendaya-hover',
        alt: 'Zendaya',
        altHover: 'Zendaya - Filtro amarillo',
        title: '¿Es Zendaya un monumento histórico en vida?',
        nombre: '¿ES ZENDAYA UN MONUMENTO HISTÓRICO EN VIDA?',
        favorito: false
    },

    {
        numero: 13,
        pagina: 'chandal.html',
        imagen: 'collection-hilton',
        imagenHover: 'collection-hilton-hover',
        alt: 'Paris Hilton',
        altHover: 'Paris Hilton - Filtro amarillo',
        title: 'Como convertir un chándal en alta costura',
        nombre: 'COMO CONVERTIR UN CHÁNDAL EN ALTA COSTURA',
        favorito: false
    },

    {
        numero: 12,
        pagina: 'caravaggio.html',
        imagen: 'collection-caravaggio',
        imagenHover: 'collection-caravaggio-hover',
        alt: 'La muerte de la Virgen, Caravaggio',
        altHover: 'La muerte de la Virgen, Caravaggio - Filtro amarillo',
        title: 'Caravaggio: el terror de los encargos religiosos',
        nombre: 'CARAVAGGIO: EL TERROR DE LOS ENCARGOS RELIGIOSOS',
        favorito: false
    },

    {
        numero: 11,
        pagina: 'vater.html',
        imagen: 'collection-vater',
        imagenHover: 'collection-vater-hover',
        alt: 'La Fuente, Duchamp',
        altHover: 'La Fuente, Duchamp - Filtro amarillo',
        title: 'El váter, toda una obra maestra',
        nombre: 'EL VÁTER, TODA UNA OBRA DE ARTE',
        favorito: false
    },

    {
        numero: 10,
        pagina: 'plegables.html',
        imagen: 'collection-plegable',
        imagenHover: 'collection-plegable-hover',
        alt: 'Silla plegable',
        altHover: 'Silla plegable - Filtro amarillo',
        title: 'El drama de los muebles plegables',
        nombre: 'EL DRAMA DE LOS MUEBLES PLEGABLES',
        favorito: false
    },

    {
        numero: 9,
        pagina: 'purpura.html',
        imagen: 'collection-purpura',
        imagenHover: 'collection-purpura-hover',
        alt: 'Ilustración tinte púrpura',
        altHover: 'Ilustración tinte púrpura - Filtro amarillo',
        title: 'La conquista de los caracoles (Más o menos)',
        nombre: 'LA CONQUISTA DE LOS CARACOLES (MÁS O MENOS)',
        favorito: false
    },

    {
        numero: 8,
        pagina: 'veronesse.html',
        imagen: 'collection-veronesse',
        imagenHover: 'collection-veronesse-hover',
        alt: 'Última cena, Veronese',
        altHover: 'Última cena, Veronese - Filtro amarillo',
        title: 'Como vacilar a la inquisición con Veronese',
        nombre: 'COMO VACILAR A LA INQUISICIÓN CON VERONESE',
        favorito: true
    },

    {
        numero: 7,
        pagina: 'perro.html',
        imagen: 'collection-perro',
        imagenHover: 'collection-perro-hover',
        alt: 'Perro medieval',
        altHover: 'Perro medieval - Filtro amarillo',
        title: 'Los ¿perros? medievales: un estudio de anatomía',
        nombre: 'LOS ¿PERROS? MEDIEVALES: UN ESTUDIO DE ANATOMÍA',
        favorito: false
    },

    {
        numero: 6,
        pagina: 'helechos.html',
        imagen: 'collection-helechos',
        imagenHover: 'collection-helechos-hover',
        alt: 'Ilustración fanáticos helechos',
        altHover: 'Ilustración fanáticos helechos - Filtro amarillo',
        title: 'La humanidad y su obsesión con los helechos',
        nombre: 'LA HUMANIDAD Y SU OBSESIÓN CON LOS HELECHOS',
        favorito: true
    },

    {
        numero: 5,
        pagina: 'arbitro.html',
        imagen: 'collection-arbitro',
        imagenHover: 'collection-arbitro-hover',
        alt: 'arbitro',
        altHover: 'arbitro - Filtro amarillo',
        title: 'Un apellido fuera de juego en la España franquista',
        nombre: 'UN APELLIDO FUERA DE JUEGO EN LA ESPAÑA FRANQUISTA',
        favorito: false
    },

    {
        numero: 4,
        pagina: 'papa.html',
        imagen: 'collection-papa',
        imagenHover: 'collection-papa-hover',
        alt: 'Cuadro juicio Papa',
        altHover: 'Cuadro juicio Papa - Filtro amarillo',
        title: 'Ni muerto le dejan tranquilo',
        nombre: 'NI MUERTO LE DEJAN TRANQUILO',
        favorito: false
    },

    {
        numero: 3,
        pagina: 'emu.html',
        imagen: 'collection-emu',
        imagenHover: 'collection-emu-hover',
        alt: 'Periodico emu',
        altHover: 'Periodico emu - Filtro amarillo',
        title: 'La guerra de los emus',
        nombre: 'AUSTRALIA Y SU GUERRA CONTRA LOS EMÚS',
        favorito: true
    },

    {
        numero: 2,
        pagina: 'farolas.html',
        imagen: 'collection-farola',
        imagenHover: 'collection-farola-hover',
        alt: 'Hombre cambiando bombilla',
        altHover: 'Hombre cambiando bombilla - Filtro amarillo',
        title: '¿Quien pueso una bombilla encima de un palo?',
        nombre: '¿QUIÉN PUSO UNA BOMBILLA ENCIMA DE UN PALO?',
        favorito: false
    },

    {
        numero: 1,
        pagina: 'granada.html',
        imagen: 'collection-granada',
        imagenHover: 'collection-granada-hover',
        alt: 'Cuadro granadas',
        altHover: 'Cuadro granadas - Filtro amarillo',
        title: '¿Qué fruta ganaría un concurso de arquitectura?',
        nombre: '¿QUÉ FRUTA GANARÍA UN CONCURSO DE ARQUITECTURA?',
        favorito: false
    }
]

let postsContent = document.getElementById('posts-grid')
let masAntiguos = document.getElementById('antiguos')
let favoritos = document.getElementById('favoritos')

ARCHIVOS.forEach((element) => {
    let archivo = document.createElement('li')
    archivo.classList.add('image__content')
    archivo.classList.add('image__content--text')
    archivo.classList.add('archives__content')

    archivo.innerHTML = `
        <a href="${element.pagina}" title="${element.title}">
            <picture class="picture">
                    <source srcset="./media/${element.imagen}.avif" type="image/avif">
                    <source srcset="./media/${element.imagen}.webp" type="image/webp">
                    <img class="image" src="./media/${element.imagen}.jpg" alt="${element.alt}" loading="lazy">
            </picture>
            <picture>
                <source srcset="./media/${element.imagenHover}.avif" type="image/avif">
                <source srcset="./media/${element.imagenHover}.webp" type="image/webp">
                <img class="image image-hover" src="./media/${element.imagenHover}.jpg" alt="${element.altHover}" loading="lazy">
            </picture>
            <div class="title archives__title">
                <span>ARCHIVO Nº-${element.numero}</span>
                <div class="title-row">
                    <h4>${element.nombre}</h4>
                </div>
            </div>
        </a>
    `
    postsContent.appendChild(archivo)
})

function tess() {
    let tess = document.createElement('li')
    tess.classList.add('image__content')
    tess.classList.add('image__content--text')
    tess.classList.add('archives__content')

    tess.innerHTML = `
        <a id="tess" href="#" title="Tess" target="_blank">
            <picture class="picture">
                <source srcset="./media/collection-tess.avif" type="image/avif">
                <source srcset="./media/collection-tess.webp" type="image/webp">
                <img class="image" src="./media/collection-tess.jpg" alt="Colección objetos" loading="lazy">
            </picture>
            <div class="title archives__title">
                <span>ERROR</span>
                <h4 class="mono">???????</h4>
            </div>
        </a>
    `
    postsContent.appendChild(tess)
}

tess()



if (favoritos == true) {
}

if (masAntiguos == true) {
    ARCHIVOS.reverse()
}



/*
    PREGUNTAS
- Y como hago lo de archivo random???
- No se como aplicar los filtros.
 */