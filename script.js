// Dark mode

const toggle = document.getElementById('tema')
const html = document.documentElement

const temaSalvo = localStorage.getItem('tema')

if(temaSalvo === 'dark') {
    html.dataset.theme = 'dark'
    toggle.checked = true
}

toggle.addEventListener('change', () => {
    if(toggle.checked) {
        html.dataset.theme = 'dark'
        localStorage.setItem('tema', 'dark')
    } else {
        html.dataset.theme = 'light'
        localStorage.setItem('tema', 'light')
    }
})
