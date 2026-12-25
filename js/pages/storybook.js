// Moved from storybook.html (inline script) for the Content Security Policy.
// Each story's <template> is the single source: it is rendered as the preview and shown as the code,
  // so the snippet can never drift from what's on screen. Runs before the deferred scripts below,
  // so site.js and knowledge-graph.js find the rendered components.
  function dedent(text) {
    const lines = text.replace(/^\n+|\s+$/g, '').split('\n');
    const indent = Math.min(...lines.filter(line => line.trim()).map(line => line.match(/^ */)[0].length));
    return lines.map(line => line.slice(indent)).join('\n');
  }

  document.querySelectorAll('[data-story]').forEach(story => {
    const source = story.querySelector('template');
    const preview = story.querySelector('.sb-preview');
    // Scoped to .sb-code pre code: several stories also use inline <code> in their description text,
    // and story.querySelector('code') would grab that one instead of the actual snippet block.
    story.querySelector('.sb-code pre code').textContent = dedent(source.innerHTML);
    const rendered = source.content.cloneNode(true);
    // The live header already owns #menuButton / #mobileMenu; previews must not duplicate ids
    if (!story.hasAttribute('data-keep-ids')) rendered.querySelectorAll('[id]').forEach(el => el.removeAttribute('id'));
    // Previews stay visible at rest; only the motion story demonstrates the reveal
    if (!story.hasAttribute('data-keep-motion')) rendered.querySelectorAll('.fade-up').forEach(el => el.classList.remove('fade-up'));
    preview.append(rendered);
  });

  document.querySelectorAll('.sb-copy').forEach(button => {
    button.addEventListener('click', () => {
      const code = button.parentElement.querySelector('code');
      const done = label => { button.textContent = label; setTimeout(() => { button.textContent = 'Copy'; }, 1600); };
      navigator.clipboard.writeText(code.textContent).then(() => done('Copied'), () => {
        const range = document.createRange();
        range.selectNodeContents(code);
        const selection = getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        done('Selected — press Ctrl+C');
      });
    });
  });

  const TOKENS = [
    ['--bg', 'Page background'], ['--bg-alt', 'Alternate section band'], ['--surface', 'Cards and tiles'],
    ['--text', 'Body text'], ['--muted', 'Secondary text'], ['--line', 'Hairlines and borders'], ['--accent', 'Links, eyebrows, focus']
  ];
  function renderTokens() {
    const values = getComputedStyle(document.documentElement);
    document.getElementById('tokenGrid').replaceChildren(...TOKENS.map(([name, use]) => {
      const card = document.createElement('div');
      card.className = 'sb-swatch text-sm';
      const chip = document.createElement('div');
      chip.className = 'sb-swatch-chip';
      chip.style.background = `var(${name})`;
      const label = document.createElement('div');
      label.className = 'p-3';
      label.innerHTML = `<div class="font-semibold font-mono text-xs"></div><div class="muted text-xs mt-1"></div><div class="text-xs mt-1 tabular-nums"></div>`;
      label.children[0].textContent = name;
      label.children[1].textContent = use;
      label.children[2].textContent = values.getPropertyValue(name).trim();
      card.append(chip, label);
      return card;
    }));
  }
  renderTokens();
  new MutationObserver(renderTokens).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

  const stylesheet = document.querySelector('link[href*="arthashield.css"]');
  document.getElementById('cssVersion').textContent = stylesheet.getAttribute('href');

  // Highlight the section being read in the sidebar
  const navLinks = [...document.querySelectorAll('.sb-nav a')];
  const reading = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navLinks.forEach(link => link.classList.toggle('is-here', link.getAttribute('href') === `#${entry.target.id}`));
    });
  }, { rootMargin: '-30% 0px -60% 0px' });
  document.querySelectorAll('.sb-story').forEach(section => reading.observe(section));
