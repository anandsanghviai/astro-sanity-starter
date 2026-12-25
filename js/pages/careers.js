// Moved from careers.html (inline script) for the Content Security Policy.
(function () {
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

  function initHeroNetwork() {
    const canvas = document.getElementById('heroNetwork');
    const context = canvas && canvas.getContext && canvas.getContext('2d');
    if (!context) return;
    const hero = canvas.parentElement;
    const LINK_DISTANCE = 140;
    const POINTER_DISTANCE = 170;
    const PULSE_DURATION = 1300;
    const PULSE_INTERVAL = 650;
    let width = 0, height = 0, nodes = [], pulses = [], palette = null;
    let frameId = null, lastFrameAt = 0, lastPulseAt = 0, isOnScreen = true, pointer = null;

    function readPalette() {
      palette = document.documentElement.classList.contains('dark')
        ? { node: '165,180,252', hub: '96,165,250', link: '148,163,184', pulse: '125,211,252', linkAlpha: .2, nodeAlpha: .75 }
        : { node: '37,99,235', hub: '79,70,229', link: '51,65,85', pulse: '37,99,235', linkAlpha: .13, nodeAlpha: .5 };
    }

    // Quiet in the middle so the headline stays readable, fading out toward the bottom edge
    function presence(x, y) {
      const dx = (x - width / 2) / (width * .36);
      const dy = (y - height * .45) / (height * .34);
      const fromCentre = Math.min(1, Math.hypot(dx, dy));
      const fromBottom = Math.min(1, Math.max(0, (height - y) / (height * .28)));
      return Math.max(.1, fromCentre * fromCentre) * fromBottom;
    }

    function buildNodes() {
      const count = Math.round(Math.min(110, Math.max(34, width * height / 12500)));
      nodes = Array.from({ length: count }, () => {
        const isHub = Math.random() < .09;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - .5) * .16,
          vy: (Math.random() - .5) * .16,
          radius: isHub ? 2.3 + Math.random() * 1.1 : .8 + Math.random() * 1.1,
          isHub,
        };
      });
      pulses = [];
    }

    function resize() {
      const rect = hero.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const widthChanged = Math.round(rect.width) !== width;
      width = Math.round(rect.width);
      height = Math.round(rect.height);
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      if (widthChanged || !nodes.length) buildNodes();
      draw();
    }

    function spawnPulse(from, hopsLeft) {
      const neighbours = nodes.filter(node => node !== from && Math.hypot(node.x - from.x, node.y - from.y) < LINK_DISTANCE);
      if (!neighbours.length) return;
      pulses.push({ from, to: neighbours[Math.floor(Math.random() * neighbours.length)], progress: 0, hopsLeft });
    }

    function step(elapsed) {
      nodes.forEach(node => {
        node.x += node.vx * elapsed / 16;
        node.y += node.vy * elapsed / 16;
        if (node.x < -20 || node.x > width + 20) node.vx *= -1;
        if (node.y < -20 || node.y > height + 20) node.vy *= -1;
      });
      pulses = pulses.filter(pulse => {
        pulse.progress += elapsed / PULSE_DURATION;
        if (pulse.progress < 1) return true;
        if (pulse.hopsLeft > 0) spawnPulse(pulse.to, pulse.hopsLeft - 1);
        return false;
      });
    }

    function draw() {
      context.clearRect(0, 0, width, height);
      nodes.forEach(node => { node.presence = presence(node.x, node.y); });

      context.lineWidth = .8;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i], b = nodes[j];
          const distance = Math.hypot(a.x - b.x, a.y - b.y);
          if (distance >= LINK_DISTANCE) continue;
          const alpha = (1 - distance / LINK_DISTANCE) * palette.linkAlpha * Math.min(a.presence, b.presence);
          context.strokeStyle = `rgba(${palette.link},${alpha})`;
          context.beginPath();
          context.moveTo(a.x, a.y);
          context.lineTo(b.x, b.y);
          context.stroke();
        }
      }

      if (pointer) {
        nodes.forEach(node => {
          const distance = Math.hypot(node.x - pointer.x, node.y - pointer.y);
          if (distance >= POINTER_DISTANCE) return;
          context.strokeStyle = `rgba(${palette.hub},${(1 - distance / POINTER_DISTANCE) * .35 * node.presence})`;
          context.beginPath();
          context.moveTo(pointer.x, pointer.y);
          context.lineTo(node.x, node.y);
          context.stroke();
        });
      }

      nodes.forEach(node => {
        const colour = node.isHub ? palette.hub : palette.node;
        if (node.isHub) {
          context.fillStyle = `rgba(${colour},${.12 * node.presence})`;
          context.beginPath();
          context.arc(node.x, node.y, node.radius * 3.2, 0, Math.PI * 2);
          context.fill();
        }
        context.fillStyle = `rgba(${colour},${palette.nodeAlpha * node.presence})`;
        context.beginPath();
        context.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        context.fill();
      });

      pulses.forEach(pulse => {
        const eased = pulse.progress < .5 ? 2 * pulse.progress * pulse.progress : 1 - Math.pow(-2 * pulse.progress + 2, 2) / 2;
        const x = pulse.from.x + (pulse.to.x - pulse.from.x) * eased;
        const y = pulse.from.y + (pulse.to.y - pulse.from.y) * eased;
        const alpha = Math.sin(pulse.progress * Math.PI) * presence(x, y);
        const glow = context.createRadialGradient(x, y, 0, x, y, 9);
        glow.addColorStop(0, `rgba(${palette.pulse},${.55 * alpha})`);
        glow.addColorStop(1, `rgba(${palette.pulse},0)`);
        context.fillStyle = glow;
        context.beginPath();
        context.arc(x, y, 9, 0, Math.PI * 2);
        context.fill();
        context.fillStyle = `rgba(255,255,255,${.9 * alpha})`;
        context.beginPath();
        context.arc(x, y, 1.4, 0, Math.PI * 2);
        context.fill();
      });
    }

    function tick(now) {
      const elapsed = Math.min(64, now - (lastFrameAt || now));
      lastFrameAt = now;
      if (now - lastPulseAt > PULSE_INTERVAL) {
        const hubs = nodes.filter(node => node.isHub);
        const source = hubs.length ? hubs[Math.floor(Math.random() * hubs.length)] : nodes[0];
        spawnPulse(source, 2);
        lastPulseAt = now;
      }
      step(elapsed);
      draw();
      frameId = requestAnimationFrame(tick);
    }

    function updateLoop() {
      const shouldRun = isOnScreen && !document.hidden && !reducedMotion.matches;
      if (shouldRun && frameId === null) {
        lastFrameAt = 0;
        frameId = requestAnimationFrame(tick);
      } else if (!shouldRun && frameId !== null) {
        cancelAnimationFrame(frameId);
        frameId = null;
        draw();
      }
    }

    readPalette();
    resize();
    new ResizeObserver(resize).observe(hero);
    new IntersectionObserver(entries => { isOnScreen = entries[0].isIntersecting; updateLoop(); }).observe(hero);
    document.addEventListener('visibilitychange', updateLoop);
    reducedMotion.addEventListener('change', updateLoop);
    new MutationObserver(() => { readPalette(); draw(); })
      .observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

    if (matchMedia('(pointer: fine)').matches) {
      hero.addEventListener('pointermove', event => {
        const rect = hero.getBoundingClientRect();
        pointer = { x: event.clientX - rect.left, y: event.clientY - rect.top };
      });
      hero.addEventListener('pointerleave', () => { pointer = null; });
    }
    updateLoop();
  }

  function initRoleCards() {
    const cards = [...document.querySelectorAll('[data-role-card]')];
    const toggleAll = document.getElementById('toggleAllRoles');

    function setOpen(card, isOpen) {
      card.classList.toggle('is-open', isOpen);
      card.querySelector('.role-toggle').setAttribute('aria-expanded', String(isOpen));
    }

    function syncToggleAll() {
      if (toggleAll) toggleAll.textContent = cards.every(card => card.classList.contains('is-open')) ? 'Collapse all' : 'Expand all';
    }

    cards.forEach(card => {
      card.querySelector('.role-toggle').addEventListener('click', () => {
        setOpen(card, !card.classList.contains('is-open'));
        syncToggleAll();
      });
    });

    if (toggleAll) {
      toggleAll.addEventListener('click', () => {
        const shouldOpen = !cards.every(card => card.classList.contains('is-open'));
        cards.forEach(card => setOpen(card, shouldOpen));
        syncToggleAll();
      });
    }

    function openFromHash() {
      const card = cards.find(candidate => '#' + candidate.id === location.hash);
      if (!card) return;
      setOpen(card, true);
      syncToggleAll();
    }
    openFromHash();
    window.addEventListener('hashchange', openFromHash);
  }

  function initTraits() {
    const traits = document.querySelectorAll('.trait');
    if (!('IntersectionObserver' in window)) {
      traits.forEach(trait => trait.classList.add('is-lit'));
      return;
    }
    const light = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-lit');
        light.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -30% 0px' });
    traits.forEach(trait => light.observe(trait));
  }

  function initApplicationForm() {
    const form = document.getElementById('applicationForm');
    if (!form) return;
    const MAX_FILE_BYTES = 5 * 1024 * 1024;
    const nameField = form.querySelector('[name="name"]');
    const opportunity = form.querySelector('[name="opportunity"]');
    const profileField = form.querySelector('[name="profile_url"]');
    const fileInput = form.querySelector('[name="cv"]');
    const dropzone = form.querySelector('[data-dropzone]');
    const fileName = form.querySelector('[data-file-name]');
    const fileError = document.getElementById('applicantCvError');
    const clearFile = form.querySelector('[data-file-clear]');
    const submitButton = form.querySelector('[type="submit"]');
    const submitLabel = form.querySelector('[data-submit-label]');
    const emptyFileText = fileName.textContent;

    if (new URLSearchParams(location.search).get('submitted') === 'true') {
      const thanks = document.getElementById('applyThanks');
      form.hidden = true;
      thanks.hidden = false;
      // The browser resets focus when it jumps to #apply on load, so focus the message once that has happened
      window.addEventListener('load', () => thanks.focus({ preventScroll: true }));
    }

    document.querySelectorAll('[data-apply]').forEach(link => {
      link.addEventListener('click', event => {
        opportunity.value = link.dataset.apply;
        opportunity.classList.remove('select-flash');
        void opportunity.offsetWidth;
        opportunity.classList.add('select-flash');
        // Keyboard activation (detail 0) moves focus into the form; a tap only scrolls, so phones don't pop the keyboard
        if (event.detail === 0) nameField.focus({ preventScroll: true });
      });
    });

    profileField.addEventListener('blur', () => {
      const value = profileField.value.trim();
      if (value && !/^https?:\/\//i.test(value)) profileField.value = 'https://' + value;
    });

    function formatSize(bytes) {
      return bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`;
    }

    function describeFile() {
      const file = fileInput.files[0];
      let problem = '';
      if (file && !/\.(pdf|docx?)$/i.test(file.name)) problem = `${file.name} is not a PDF or Word document.`;
      else if (file && file.size > MAX_FILE_BYTES) problem = `${file.name} is ${formatSize(file.size)} — the limit is 5 MB.`;
      fileInput.setCustomValidity(problem);
      fileError.textContent = problem;
      fileName.textContent = file ? `${file.name} · ${formatSize(file.size)}` : emptyFileText;
      clearFile.hidden = !file;
    }

    fileInput.addEventListener('change', describeFile);
    clearFile.addEventListener('click', () => {
      fileInput.value = '';
      describeFile();
      fileInput.focus();
    });

    ['dragenter', 'dragover'].forEach(type => dropzone.addEventListener(type, event => {
      event.preventDefault();
      dropzone.classList.add('is-dragging');
    }));
    ['dragleave', 'drop'].forEach(type => dropzone.addEventListener(type, event => {
      event.preventDefault();
      dropzone.classList.remove('is-dragging');
    }));
    dropzone.addEventListener('drop', event => {
      if (!event.dataTransfer.files.length) return;
      fileInput.files = event.dataTransfer.files;
      describeFile();
    });

    form.addEventListener('submit', () => {
      submitButton.disabled = true;
      submitButton.classList.add('opacity-70');
      submitLabel.textContent = 'Sending…';
    });
    // Coming back via the browser's back button restores the page from cache with the button still disabled
    window.addEventListener('pageshow', () => {
      submitButton.disabled = false;
      submitButton.classList.remove('opacity-70');
      submitLabel.textContent = 'Send Your Profile';
    });
  }

  initHeroNetwork();
  initRoleCards();
  initTraits();
  initApplicationForm();
})();
