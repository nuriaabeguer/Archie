let images = [
    'silla-perfil-derecho.png',
    'silla-lateral-derecho.png',
    'silla-trasero.png',
    'silla-lateral-izquierdo.png',
    'silla-perfil-izquierdo.png',
    'silla-frontal.png'
]

let currentIndex = 0
let animInterval

const TIMER = 1000
const IMAGEN_ROTATIVA = document.getElementById('imagen-rotativa')

function changeImage () {
    setTimeout(() => {
        currentIndex++
        if (currentIndex >= images.length) {
            currentIndex = 0
        }
        IMAGEN_ROTATIVA.src = images[currentIndex]
    }, 300)
}

function startInterval() {
    animInterval = setInterval(changeImage, TIMER)
}

function stopInterval() {
    clearInterval(animInterval)
}

IMAGEN_ROTATIVA.addEventListener('mouseenter', stopInterval)
IMAGEN_ROTATIVA.addEventListener('mouseleave', startInterval)

startInterval()