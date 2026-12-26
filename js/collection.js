const FILTRO_RECIENTES = document.getElementById('recientes')
const FILTRO_ANTIGUOS = document.getElementById('antiguos')
const FILTRO_FAVORITOS = document.getElementById('favoritos')
const FILTRO_TESS = document.getElementById('tess')

const ARCHIVOS_OLD = ARCHIVOS.toReversed()
const ARCHIVOS_FAV = ARCHIVOS.filter(archivo => archivo.favorito == true)

let archivesContent = document.getElementById('posts-grid')

function createArchives(array) {
    archivesContent.innerHTML = ''
    array.forEach((element) => {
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
        archivesContent.appendChild(archivo)
    })
}


function tess() {
    let tess = document.createElement('li')
    tess.classList.add('image__content')
    tess.classList.add('image__content--text')
    tess.classList.add('archives__content')

    tess.innerHTML = `
        <a href="https://tess-nine-psi.vercel.app/" title="Tess" target="_blank" rel="noreferrer">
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
    archivesContent.appendChild(tess)
}


FILTRO_RECIENTES.addEventListener('click', () => {createArchives(ARCHIVOS)})
FILTRO_ANTIGUOS.addEventListener('click', () => {createArchives(ARCHIVOS_OLD)})
FILTRO_FAVORITOS.addEventListener('click', () => {createArchives(ARCHIVOS_FAV)})

FILTRO_TESS.addEventListener('click', () => {
    archivesContent.innerHTML = ''
    tess()
})

createArchives(ARCHIVOS)
tess()
