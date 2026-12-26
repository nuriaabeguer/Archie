const IMAGES = [
    'silla-perfil-derecho',
    'silla-lateral-derecho',
    'silla-trasero',
    'silla-lateral-izquierdo',
    'silla-perfil-izquierdo',
    'silla-frontal'
]

const TIMER = 400

const IMAGEN_ROTATIVA_PNG = document.getElementById('imagen-rotativa-png')
const IMAGEN_ROTATIVA_WEBP = document.getElementById('imagen-rotativa-webp')
const IMAGEN_ROTATIVA_AVIF = document.getElementById('imagen-rotativa-avif')

let currentImage = 0
let animInterval

function changeImage () {
    setTimeout(() => {
        currentImage++
        if (currentImage >= IMAGES.length) {
            currentImage = 0
        }

        IMAGEN_ROTATIVA_PNG.src = `./media/${IMAGES[currentImage]}.png`
        IMAGEN_ROTATIVA_WEBP.srcset = `./media/${IMAGES[currentImage]}.webp`
        IMAGEN_ROTATIVA_AVIF.srcset = `./media/${IMAGES[currentImage]}.avif`
    }, 100)
}

function startInterval() {
    animInterval = setInterval(changeImage, TIMER)
}

function stopInterval() {
    clearInterval(animInterval)
}

IMAGEN_ROTATIVA_PNG.addEventListener('mouseenter', stopInterval)
IMAGEN_ROTATIVA_PNG.addEventListener('mouseleave', startInterval)

startInterval()
