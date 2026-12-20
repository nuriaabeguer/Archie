const COMMENTS_BUTTONS = document.querySelectorAll('.comments__vote')
const COMMENTS_POPUP = document.getElementById('comments__popup')
const COMMENTS_CLOSE_POPUP = document.getElementById('comments__close-popup')

COMMENTS_BUTTONS.forEach((element) => {
    element.addEventListener('click', () => {
        COMMENTS_POPUP.classList.add('active')
    })
})

COMMENTS_CLOSE_POPUP.addEventListener('click', () => {
    COMMENTS_POPUP.classList.remove('active')
})
