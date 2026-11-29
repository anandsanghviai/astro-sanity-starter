// Shared page behaviour: scroll reveal, mobile menu, Resources dropdowns and the night-mode toggle.
// The pre-paint theme script stays inline in each page's <head> so there is no flash of the wrong theme.
(function () {
  if ('IntersectionObserver' in window) {
    const reveal = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          reveal.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.fade-up').forEach(el => reveal.observe(el));
  } else {
    document.querySelectorAll('.fade-up').forEach(el => el.classList.add('in-view'));
  }

  const menuButton = document.getElementById('menuButton');
  const mobileMenu = document.getElementById('mobileMenu');
  if (menuButton && mobileMenu) {
    menuButton.addEventListener('click', () => {
      mobileMenu.classList.toggle('max-h-0');
      const open = mobileMenu.classList.toggle('max-h-screen');
      menuButton.setAttribute('aria-expanded', String(open));
    });
    mobileMenu.querySelectorAll('a[href^="#"]').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('max-h-0');
        mobileMenu.classList.remove('max-h-screen');
        menuButton.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Ids follow `${prefix}${name}Btn`, `${prefix}${name}Menu` and `${prefix}${name}Arrow`
  function bindDropdown(prefix, name, closeOnOutsideClick) {
    const button = document.getElementById(`${prefix}${name}Btn`);
    const menu = document.getElementById(`${prefix}${name}Menu`);
    const arrow = document.getElementById(`${prefix}${name}Arrow`);
    if (!button || !menu || !arrow) return;
    const setOpen = (open) => {
      menu.classList.toggle('max-h-0', !open);
      menu.classList.toggle('max-h-96', open);
      arrow.classList.toggle('rotate-180', open);
      button.setAttribute('aria-expanded', String(open));
    };
    button.addEventListener('click', () => setOpen(menu.classList.contains('max-h-0')));
    menu.querySelectorAll('a[href^="#"]').forEach(link => link.addEventListener('click', () => setOpen(false)));
    if (!closeOnOutsideClick) return;
    document.addEventListener('click', (e) => {
      if (!button.contains(e.target) && !menu.contains(e.target)) setOpen(false);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') setOpen(false);
    });
  }
  ['Resources', 'Products', 'Nexus', 'Cal', 'Solutions', 'Industries'].forEach(name => {
    bindDropdown('mobile', name, false);
    bindDropdown('desktop', name, true);
  });

  // Mega menus: a [data-mega] button opens the panel named by its aria-controls; one open at a time
  const megaButtons = [...document.querySelectorAll('[data-mega]')];
  const megaPanels = megaButtons.map(btn => document.getElementById(btn.getAttribute('aria-controls')));
  const closeMegas = () => megaButtons.forEach((btn, i) => {
    btn.setAttribute('aria-expanded', 'false');
    megaPanels[i].classList.remove('is-open');
  });
  megaButtons.forEach((btn, i) => {
    btn.addEventListener('click', () => {
      const wasOpen = btn.getAttribute('aria-expanded') === 'true';
      closeMegas();
      if (wasOpen) return;
      btn.setAttribute('aria-expanded', 'true');
      megaPanels[i].classList.add('is-open');
    });
    megaPanels[i].querySelectorAll('a').forEach(link => link.addEventListener('click', closeMegas));
  });
  if (megaButtons.length) {
    document.addEventListener('click', (e) => {
      if (!megaButtons.some(b => b.contains(e.target)) && !megaPanels.some(p => p.contains(e.target))) closeMegas();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeMegas();
    });
  }

  document.querySelectorAll('.theme-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const isDark = document.documentElement.classList.toggle('dark');
      try { localStorage.setItem('theme', isDark ? 'dark' : 'light'); } catch (e) {}
    });
  });

  // Follow OS changes only until the visitor has picked a theme themselves
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    let saved = null;
    try { saved = localStorage.getItem('theme'); } catch (err) {}
    if (!saved) document.documentElement.classList.toggle('dark', e.matches);
  });
})();
