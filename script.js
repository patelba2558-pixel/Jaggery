document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.getElementById('mobile-menu');
    const navMenu = document.getElementById('nav-menu');
    const hasSubmenu = document.querySelector('.has-submenu');

    // Toggle Mobile Menu
    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
        
        // Disable scroll when menu open
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : 'auto';
    });

    // Toggle Submenu on Mobile Click
    hasSubmenu.addEventListener('click', (e) => {
        if (window.innerWidth < 992) {
            hasSubmenu.classList.toggle('active');
        }
    });

    // Close menu when clicking any link
    const links = document.querySelectorAll('.nav-links a:not(.has-submenu > a)');
    links.forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
    });
});