// Moved from SCF.html (inline script) for the Content Security Policy.
// Logic for Desktop Dropdown
    const desktopResourcesBtn = document.getElementById('desktopResourcesBtn');
    const desktopResourcesMenu = document.getElementById('desktopResourcesMenu');
    const desktopResourcesArrow = document.getElementById('desktopResourcesArrow');

    desktopResourcesBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = desktopResourcesMenu.style.maxHeight !== '0px' && desktopResourcesMenu.style.maxHeight !== '';
        desktopResourcesMenu.style.maxHeight = isOpen ? '0px' : '300px';
        desktopResourcesArrow.style.transform = isOpen ? 'rotate(0deg)' : 'rotate(180deg)';
    });

    // Logic for Mobile Menu
    const menuButton = document.getElementById('menuButton');
    const mobileMenu = document.getElementById('mobileMenu');

    menuButton.addEventListener('click', () => {
        const isOpen = mobileMenu.style.maxHeight !== '0px' && mobileMenu.style.maxHeight !== '';
        mobileMenu.style.maxHeight = isOpen ? '0px' : '600px';
    });

    // Logic for Mobile Submenu
    const mobileResourcesBtn = document.getElementById('mobileResourcesBtn');
    const mobileResourcesMenu = document.getElementById('mobileResourcesMenu');
    const mobileResourcesArrow = document.getElementById('mobileResourcesArrow');

    mobileResourcesBtn.addEventListener('click', () => {
        const isOpen = mobileResourcesMenu.style.maxHeight !== '0px' && mobileResourcesMenu.style.maxHeight !== '';
        mobileResourcesMenu.style.maxHeight = isOpen ? '0px' : '200px';
        mobileResourcesArrow.style.transform = isOpen ? 'rotate(0deg)' : 'rotate(180deg)';
    });

    // Global click listener to close dropdowns
    window.addEventListener('click', () => {
        desktopResourcesMenu.style.maxHeight = '0px';
        desktopResourcesArrow.style.transform = 'rotate(0deg)';
    });
