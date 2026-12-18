
const VELOCIDAD_LENTA = document.querySelectorAll('.lento')
const VELOCIDAD_MEDIA = document.querySelectorAll('.medio')
const VELOCIDAD_RAPIDA = document.querySelectorAll('.rapido')



window.addEventListener('scroll', () => {
    VELOCIDAD_LENTA.forEach((element) => {
        const LENTO = scrollY / 2
        element.style.transform = `translateY(${LENTO}px)`
    })
    VELOCIDAD_MEDIA.forEach((element) => {
        const MEDIO = scrollY / 3

        element.style.transform = `translateY(${MEDIO}px)`
    })
    VELOCIDAD_RAPIDA.forEach((element) => {
        const RAPIDO = scrollY / 5
        element.style.transform = `translateY(${RAPIDO}px)`
    })
})




/*

- Me quitan la inclinacion, que hago??
- Parte de la rúbrica:
    - Lightbox / Acordeón / Tabs: Has implementado los módulos como Lightbox / Acordeón / Tabs acorde al diseño

*/