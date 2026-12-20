const TRIGGER_MENU = document.getElementById('trigger-menu')
const POPUP_MENU = document.getElementById('popup-menu')
const CLOSE_MENU = document.getElementById('close-menu')

const MENU_LINKS = POPUP_MENU.querySelectorAll('a')


TRIGGER_MENU.addEventListener('click', () => {
    POPUP_MENU.classList.add('active')
})

CLOSE_MENU.addEventListener('click', () => {
    POPUP_MENU.classList.remove('active')
})


MENU_LINKS.forEach((link) => {
    link.addEventListener('click', () => {
        POPUP_MENU.classList.remove('active')
    })
})