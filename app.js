const menuIcon = document.getElementById('menuIcon')
const navlinks = document.querySelector('.nav-links')

menuIcon.addEventListener('click', () => {
    navlinks.classList.toggle('active')

    menuIcon.innerHTML = navlinks.classList.contains('active') ?   '<i class="fa-solid fa-times"></i>' : '<i class="fa-solid fa-bars"></i>'
})