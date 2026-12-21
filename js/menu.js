const menuButton = document.querySelector('.menu-toggle');
const menuLinks = document.getElementById('menu-links');
const mobileMenu = window.matchMedia('(max-width: 1020px)');

function closeMenu() {
    menuButton.setAttribute('aria-expanded', 'false');
}

menuButton.hidden = false;
menuButton.addEventListener('click', () => {
    const open = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!open));
});

document.addEventListener('click', event => {
    if (!menuButton.contains(event.target)) closeMenu();
});

document.addEventListener('focusin', event => {
    if (!menuLinks.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
});

document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
        closeMenu();
        menuButton.focus();
    }
});

mobileMenu.addEventListener('change', closeMenu);
window.addEventListener('pageshow', closeMenu);
