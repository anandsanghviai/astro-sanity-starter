// Moved from pre-inspection-dashboard.html (inline script) for the Content Security Policy.
const toggleInsight = (id) => {
      const section = document.getElementById(`insight-${id}`);
      const arrow = document.getElementById(`arrow-${id}`);
      section.classList.toggle('hidden');
      arrow.classList.toggle('rotate-180');
    };

    document.getElementById("themeToggle").addEventListener("click", () => {
      document.documentElement.classList.toggle("dark");
    });

// Click handlers, moved from inline onclick attributes for the Content Security Policy.
document.addEventListener('click', function (event) {
  var el;
  if ((el = event.target.closest('[data-toggle-insight]'))) { toggleInsight(el.dataset.toggleInsight); return; }
});
