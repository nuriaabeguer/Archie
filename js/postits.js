
const VELOCIDAD_LENTA = document.querySelectorAll('.lento')
const VELOCIDAD_MEDIA = document.querySelectorAll('.medio')
const VELOCIDAD_RAPIDA = document.querySelectorAll('.rapido')



window.addEventListener('scroll', () => {
    VELOCIDAD_LENTA.forEach((element) => {
        lento = scrollY / 2
        element.style.transform = `translateY(${lento}px)`
    })
    VELOCIDAD_MEDIA.forEach((element) => {
        medio = scrollY / 3

        element.style.transform = `translateY(${medio}px)`
    })
    VELOCIDAD_RAPIDA.forEach((element) => {
        rapido = scrollY / 5
        element.style.transform = `translateY(${rapido}px)`
    })
})
