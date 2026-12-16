const archivos = [
    { 
        numero: 22, 
        pagina: 'basura.html', 
        imagen: 'collection-basura', 
        imagenHover:'collection-basura-hover', 
        alt: 'Contenedores de Madrid', 
        altHover: 'Contenedores de Madrid - Filtro amarillo', 
        title: 'El drama estético de los contenedores de basura', 
        nombre: 'EL DRAMA ESTÉTICO DE LOS CONTENEDORES DE BASURA',
        favorito: true
    },
    
    { 
        numero: 21, 
        pagina: 'manet.html', 
        imagen: 'collection-torero', 
        imagenHover:'collection-torero-hover', 
        alt: 'Torero Muerto, Manet', 
        altHover: 'Torero Muerto, Manet - Filtro amarillo', 
        title: 'El drama estético de los contenedores de basura', 
        nombre: 'MANET: HOMBRE DE MECHA (MUY) CORTA Y LARGO EGO'
    },

    { 
        numero: 20, 
        pagina: 'silla.html', 
        imagen: 'collection-silla', 
        imagenHover:'collection-silla-hover', 
        alt: 'Egg Chair', 
        altHover: 'Egg Chair - Filtro amarillo', 
        title: 'La mejor silla de la historia (según nosotros)', 
        nombre: 'LA MEJOR SILLA DE LA HISTORIA (SEGÚN NOSOTROS)'
    },
    
    { 
        numero: 19, 
        pagina: 'pink.html', 
        imagen: 'collection-barbie', 
        imagenHover:'collection-barbie-hover', 
        alt: 'Barbie', 
        altHover: 'Barbie - Filtro amarillo', 
        title: 'La (absurda) guerra de los colores', 
        nombre: 'LA (ABSURDA) GUERRA DE LOS COLORES'
    },

        { 
        numero: 18, 
        pagina: 'cleopatra.html', 
        imagen: 'collection-cleopatra', 
        imagenHover:'collection-cleopatra-hover', 
        alt: 'Retrato Cleopatra', 
        altHover: 'Retrato Cleopatra - Filtro amarillo', 
        title: 'Cleopatra y su traumático drama amoroso (y de estado)', 
        nombre: 'CLEOPATRA Y SU TRAUMÁTICO DRAMA AMOROSO (Y DE ESTADO)'
    },

    { 
        numero: 17, 
        pagina: 'romanos.html', 
        imagen: 'collection-romano', 
        imagenHover:'collection-romano-hover', 
        alt: 'Encaustica romana', 
        altHover: 'Encaustica romana - Filtro amarillo', 
        title: 'Los romanos y el noble arte de no cocinar', 
        nombre: 'LOS ROMANOS Y EL NOBLE ARTE DE NO COCINAR'
    },
]






let favoritos = archivos.filter(post => post.favorito)
console.log(favoritos)

/*
    PREGUNTAS

- Y como hago lo de archivo random??? Algo de math??
- Que hago con Tess?? Porque no entra dentro del boton random y es un filtro diferente -> Se queda en HTML

 */