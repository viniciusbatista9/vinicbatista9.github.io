document.addEventListener('DOMContentLoaded', () => {

    // Lógica para o menu hambúrguer no celular
    const hamburgerButton = document.getElementById('hamburger-button');
    const mainNav = document.getElementById('main-nav');

    if (hamburgerButton && mainNav) {
        hamburgerButton.addEventListener('click', () => {
            mainNav.classList.toggle('menu-open');
        });
    }

    // Lógica para os links de placeholder
    document.querySelectorAll('a[href="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            alert('Esta funcionalidade será adicionada em breve!');
        });
    });

});