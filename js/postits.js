const VELOCIDAD_LENTA = document.querySelectorAll('.lento')
const VELOCIDAD_MEDIA = document.querySelectorAll('.medio')
const VELOCIDAD_RAPIDA = document.querySelectorAll('.rapido')



window.addEventListener('scroll', () => {
    const LENTO = scrollY / 2
    const MEDIO = scrollY / 3
    const RAPIDO = scrollY / 5

    VELOCIDAD_LENTA.forEach((element) => {
        element.style.transform = `translateY(${LENTO}px)`
    })
    VELOCIDAD_MEDIA.forEach((element) => {
        element.style.transform = `translateY(${MEDIO}px)`
    })
    VELOCIDAD_RAPIDA.forEach((element) => {
        element.style.transform = `translateY(${RAPIDO}px)`
    })
})


/*

- Me quitan la inclinacion, que hago??
- Parte de la rúbrica:
    - Lightbox / Acordeón / Tabs: Has implementado los módulos como Lightbox / Acordeón / Tabs acorde al diseño

*/