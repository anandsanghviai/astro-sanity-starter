// Moved from ongoing-monitoring.html (inline script) for the Content Security Policy.
// Toggle insight
    function toggleInsight(id) {
      const content = document.getElementById('insight-' + id);
      const arrow = document.getElementById('arrow-' + id);
      content.classList.toggle('hidden');
      arrow.classList.toggle('rotate-180');
    }

    // Toggle theme
    const toggleThemeBtn = document.getElementById('toggleTheme');
    toggleThemeBtn.addEventListener('click', () => {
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

// Click handlers, moved from inline onclick attributes for the Content Security Policy.
document.addEventListener('click', function (event) {
  var el;
  if ((el = event.target.closest('[data-toggle-insight]'))) { toggleInsight(el.dataset.toggleInsight); return; }
});
