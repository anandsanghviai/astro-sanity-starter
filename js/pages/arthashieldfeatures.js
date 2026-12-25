// Moved from arthashieldfeatures.html (inline script) for the Content Security Policy.
const cmdkButton = document.getElementById('cmdk');
  const cmdkModal = document.getElementById('cmdkModal');
  const cmdkInput = document.getElementById('cmdkInput');
  function openCommandBar() { cmdkModal.classList.remove('hidden'); cmdkModal.classList.add('flex'); cmdkInput.focus(); }
  function closeCommandBar() { cmdkModal.classList.add('hidden'); cmdkModal.classList.remove('flex'); }
  cmdkButton.addEventListener('click', openCommandBar);
  window.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openCommandBar(); }
    if (e.key === 'Escape') closeCommandBar();
  });
  cmdkModal.firstElementChild.addEventListener('click', closeCommandBar);

  const runButton = document.getElementById('run');
  const output = document.getElementById('output');
  runButton.addEventListener('click', () => {
    output.classList.remove('hidden');
    output.querySelectorAll(':scope > div').forEach((el, i) => {
      el.style.opacity = 0;
      el.style.transform = 'translateY(8px)';
      setTimeout(() => {
        el.style.transition = 'all .5s cubic-bezier(.2,.8,.2,1)';
        el.style.opacity = 1;
        el.style.transform = 'translateY(0)';
      }, i * 120);
    });
  });
