// Moved from ArthaSheild-FinOps.html (inline script) for the Content Security Policy.
// Toggle theme
    document.getElementById('toggleTheme').addEventListener('click', () => {
      document.documentElement.classList.toggle('dark');
    });

    // Copilot Chat sidebar
    const chatSidebar = document.getElementById('chatSidebar');
    document.getElementById('openChat').addEventListener('click', () => {
      chatSidebar.classList.remove('translate-x-full');
    });
    document.getElementById('closeChat').addEventListener('click', () => {
      chatSidebar.classList.add('translate-x-full');
    });
