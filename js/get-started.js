// Get Started: a five-step journey that recommends a NEXUS engagement or a CAL subscription,
// explains why, and submits through the page's Netlify form. Without JavaScript the steps show as one form.
(function () {
  const form = document.getElementById('gsForm');
  if (!form) return;

  // NEXUS tiers are ordered discover → design → transform (shown as AI Acceleration; the id is kept so existing links work), CAL tiers explore → professional → enterprise.
  // Challenge and outcome answers carry a data-level (0–2) that points at one of these tiers.
  const PACKAGES = {
    NEXUS: [
      { id: 'discover', name: 'NEXUS Discover', detail: 'Business Discovery & Opportunity Report · fixed-scope engagement',
        why: 'Discover defines the business challenge, assesses where you are today and identifies the opportunities worth pursuing.' },
      { id: 'design', name: 'NEXUS Design', detail: 'Product & Solution Blueprint · project-based engagement',
        why: 'Design turns an opportunity into a product vision, requirements, architecture and a prioritised roadmap.' },
      { id: 'transform', name: 'NEXUS AI Acceleration', detail: 'AI Adoption & Execution Roadmap · advisory engagement or retainer',
        why: 'AI Acceleration plans the rollout, operating model and governance for AI, with KPIs that track adoption, value and cost.' }
    ],
    CAL: [
      { id: 'explore', name: 'CAL Explore', detail: 'Plan AI initiatives and model their cost, timeline and risk',
        why: 'Explore helps you plan AI initiatives and estimate their cost, timeline and risk before you commit.' },
      { id: 'professional', name: 'CAL Professional', detail: 'Work board, agent registry, approvals and monitoring',
        why: 'Professional adds the work board, agent registry, maker-checker approvals and monitoring a team needs to run AI safely.' },
      { id: 'enterprise', name: 'CAL Enterprise', detail: 'Governance records and an organisation-wide rollout',
        why: 'Enterprise adds a governance record for every initiative and implementation support for an organisation-wide rollout.' }
    ]
  };
  const CONVERSATION = { id: 'conversation', name: 'Discovery conversation', detail: 'A first conversation to scope what you need' };
  const TOPICS = new Map([['dpdp', 'DPDP readiness'], ['rbi-ai', 'RBI AI guidance']]);

  const steps = [...form.querySelectorAll('.wizard-step')];
  const TOTAL = steps.length;
  const stepButtons = [...form.querySelectorAll('[data-goto]')];
  const back = document.getElementById('btnBack');
  const next = document.getElementById('btnNext');
  const submit = document.getElementById('btnSubmit');
  const error = document.getElementById('wizardError');
  const chip = document.getElementById('objectiveChip');
  const recoBox = document.getElementById('recoBox');
  const choicesBox = document.getElementById('packageChoices');

  let current = 1;
  let furthest = 1;
  let recommendation = null;
  let chosen = null;
  let manualChoice = null;

  form.noValidate = true;

  const offering = () => {
    const radio = form.querySelector('input[name="offering"]:checked');
    return radio ? radio.value : null;
  };
  const answer = name => form.querySelector(`[data-offering]:not([hidden]) input[name="${name}"]:checked`);
  const levelOf = input => (input && input.dataset.level !== '' ? Number(input.dataset.level) : null);
  const fieldValue = id => document.getElementById(id).value;
  const findPackage = id => [...PACKAGES[offering()], CONVERSATION].find(p => p.id === id);
  const setTopic = key => { document.getElementById('fTopic').value = TOPICS.get(key) || ''; };

  function el(tag, props, children) {
    const node = document.createElement(tag);
    Object.entries(props || {}).forEach(([key, value]) => {
      if (key === 'class') node.className = value;
      else if (key === 'text') node.textContent = value;
      else node.setAttribute(key, value);
    });
    (children || []).forEach(child => { if (child) node.append(child); });
    return node;
  }

  // Only the chosen offering's questions and request types are shown, required and submitted
  function syncOffering() {
    const off = offering();
    form.querySelectorAll('[data-offering]').forEach(group => {
      const active = group.dataset.offering === off;
      group.hidden = !active;
      group.querySelectorAll('input').forEach(input => {
        input.disabled = !active;
        if (!active) input.checked = false;
      });
    });
    form.querySelectorAll('#requestTypes [data-for]').forEach(label => {
      const active = label.dataset.for === 'ANY' || label.dataset.for === off;
      const input = label.querySelector('input');
      label.hidden = !active;
      input.disabled = !active;
      if (!active) input.checked = false;
    });
    if (manualChoice && off && !PACKAGES[off].some(p => p.id === manualChoice)) manualChoice = null;
    chip.textContent = off ? off + ' · Change' : '';
  }

  function messageFor(field) {
    if (field.type === 'radio') return 'Please choose one of the options.';
    if (field.type === 'checkbox') return 'Please confirm we may contact you about this request.';
    if (field.type === 'email' && field.validity.typeMismatch) return 'Please enter a valid work email address.';
    return 'Please complete the highlighted field.';
  }

  function validate(n, report) {
    const bad = [...steps[n - 1].querySelectorAll('input, select, textarea')]
      .find(field => !field.disabled && !field.checkValidity());
    if (bad && report) {
      error.textContent = messageFor(bad);
      error.hidden = false;
      if (bad.type !== 'radio') bad.setAttribute('aria-invalid', 'true');
      bad.focus();
    }
    return !bad;
  }

  function show(n, moveFocus = true) {
    current = n;
    furthest = Math.max(furthest, n);
    steps.forEach(step => step.classList.toggle('is-active', Number(step.dataset.step) === n));
    document.getElementById('stepCount').textContent = `Step ${n} of ${TOTAL}`;
    document.getElementById('stepBar').style.width = (n / TOTAL) * 100 + '%';
    stepButtons.forEach(button => {
      const target = Number(button.dataset.goto);
      button.disabled = target > furthest;
      if (target === n) button.setAttribute('aria-current', 'step');
      else button.removeAttribute('aria-current');
    });
    back.hidden = n === 1;
    next.hidden = n === TOTAL;
    submit.hidden = n !== TOTAL;
    chip.hidden = n === 1 || !offering();
    error.hidden = true;
    if (n === 4) renderRecommendation();
    if (n === 5) prepareRequest();
    if (moveFocus) {
      steps[n - 1].querySelector('.wizard-title').focus({ preventScroll: true });
      if (form.getBoundingClientRect().top < 0) document.getElementById('start').scrollIntoView();
    }
  }

  function goTo(n) {
    for (let s = 1; s < n; s++) {
      if (!validate(s, false)) {
        show(s);
        validate(s, true);
        return;
      }
    }
    show(n);
  }

  function computeRecommendation() {
    const off = offering();
    const tiers = PACKAGES[off];
    const challenge = answer('challenge');
    const outcome = answer('outcome');
    const c = levelOf(challenge);
    const o = levelOf(outcome);
    const why = [`You told us: “${challenge.value}”.`, `You want: “${outcome.value}”.`];

    if (c === null) {
      why.push('When needs are complex or still taking shape, a conversation is a better first step than a fixed package.');
      return { pkg: CONVERSATION, why };
    }
    if (Math.abs(c - o) >= 2) {
      why.push('Your starting point and the outcome you want are far apart, so it is worth scoping this together first.');
      return { pkg: CONVERSATION, why };
    }
    // NEXUS starts at the earlier stage, since later stages build on it; CAL matches the larger need
    const level = off === 'NEXUS' ? Math.min(c, o) : Math.max(c, o);
    const pkg = tiers[level];
    why.push(pkg.why);
    if (off === 'NEXUS' && o > c) why.push(`It lays the groundwork for ${tiers[o].name} when you are ready.`);
    if (off === 'CAL' && level < 2 && fieldValue('fSize') === 'More than 5,000 people') {
      why.push('With more than 5,000 people, talk to us about CAL Enterprise as you scale.');
    }
    if (off === 'CAL' && fieldValue('fTimeline') === 'Just exploring') {
      why.push('As you are still exploring, a product demonstration is a good first step.');
    }
    return { pkg, why };
  }

  function choose(pkg, byUser) {
    chosen = pkg;
    if (byUser) manualChoice = pkg.id;
    document.getElementById('fSelected').value = pkg.name;
    choicesBox.querySelectorAll('input').forEach(input => { input.checked = input.value === pkg.id; });
  }

  function renderRecommendation() {
    recommendation = computeRecommendation();
    const { pkg, why } = recommendation;
    document.getElementById('fRecommended').value = pkg.name;
    document.getElementById('fReason').value = why.join(' ');

    recoBox.replaceChildren(el('div', { class: 'reco' }, [
      el('span', { class: 'badge-gradient', text: 'Recommended for you' }),
      el('p', { class: 'reco-name', text: pkg.name }),
      el('p', { class: 'text-sm muted', text: pkg.detail }),
      el('p', { class: 'mega-label mt-5', text: 'Why this fits' }),
      el('ul', { class: 'plan-list' }, why.map(reason => el('li', { text: reason })))
    ]));

    choicesBox.replaceChildren(...[...PACKAGES[offering()], CONVERSATION].map(option => {
      const input = el('input', { type: 'radio', name: 'package_choice', value: option.id });
      input.addEventListener('change', () => choose(option, true));
      return el('label', { class: 'choice-card choice-compact' }, [
        input,
        el('span', { class: 'flex flex-wrap items-center gap-2' }, [
          el('span', { class: 'choice-title', text: option.name }),
          option.id === pkg.id ? el('span', { class: 'status status-live', text: 'Recommended' }) : null
        ]),
        el('span', { class: 'choice-desc', text: option.detail })
      ]);
    }));

    choose((manualChoice && findPackage(manualChoice)) || pkg, false);
  }

  function prepareRequest() {
    const off = offering();
    const isConversation = chosen.id === 'conversation';
    document.getElementById('requestTitle').textContent = isConversation
      ? 'Request a discovery conversation'
      : off === 'NEXUS' ? 'Request a consultation' : 'Request a demonstration or quote';
    const topic = fieldValue('fTopic');
    document.getElementById('requestSummary').textContent =
      `You chose ${chosen.name}: ${chosen.detail}.` + (topic ? ` Topic: ${topic}.` : '');

    if (!form.querySelector('input[name="request_type"]:checked')) {
      const preferred = isConversation ? 'Discovery conversation'
        : off === 'NEXUS' ? 'Consultation'
        : chosen.id === 'enterprise' ? 'Pricing quote' : 'Product demonstration';
      const radio = form.querySelector(`input[name="request_type"][value="${preferred}"]`);
      if (radio) radio.checked = true;
    }
    updateSubmitLabel();
  }

  function updateSubmitLabel() {
    const type = form.querySelector('input[name="request_type"]:checked');
    const labels = {
      'Consultation': 'Request consultation',
      'Product demonstration': 'Request demonstration',
      'Pricing quote': 'Request quote',
      'Discovery conversation': 'Request conversation'
    };
    submit.textContent = (type && labels[type.value]) || 'Send request';
  }

  function preselect(off, packageId, moveFocus, topicKey) {
    const radio = form.querySelector(`input[name="offering"][value="${off}"]`);
    if (!radio) return;
    radio.checked = true;
    syncOffering();
    setTopic(topicKey);
    manualChoice = PACKAGES[off].some(p => p.id === packageId) ? packageId : null;
    show(2, moveFocus);
  }

  // Events
  next.addEventListener('click', () => { if (validate(current, true)) goTo(current + 1); });
  back.addEventListener('click', () => show(Math.max(1, current - 1)));
  stepButtons.forEach(button => button.addEventListener('click', () => goTo(Number(button.dataset.goto))));
  chip.addEventListener('click', () => show(1));

  form.querySelectorAll('input[name="offering"]').forEach(radio => radio.addEventListener('change', () => {
    syncOffering();
    setTopic('');
    furthest = Math.min(furthest, 3);
    setTimeout(() => { if (current === 1) goTo(2); }, 250);
  }));
  form.querySelectorAll('input[name="request_type"]').forEach(radio => radio.addEventListener('change', updateSubmitLabel));
  form.addEventListener('input', (e) => {
    error.hidden = true;
    e.target.removeAttribute('aria-invalid');
  });
  form.addEventListener('change', () => { error.hidden = true; });

  form.addEventListener('submit', (e) => {
    if (current !== TOTAL) {
      e.preventDefault();
      next.click();
      return;
    }
    for (let n = 1; n <= TOTAL; n++) {
      if (!validate(n, false)) {
        e.preventDefault();
        show(n);
        validate(n, true);
        return;
      }
    }
    const type = form.querySelector('input[name="request_type"]:checked');
    try { sessionStorage.setItem('gs-summary', JSON.stringify({ pkg: chosen.name, type: type ? type.value : '' })); } catch (err) {}
  });

  document.querySelectorAll('[data-choose]').forEach(button => button.addEventListener('click', () => {
    const [off, id] = button.dataset.choose.split(':');
    preselect(off, id, true, button.dataset.topic);
    document.getElementById('start').scrollIntoView();
  }));

  // After Netlify accepts the form it redirects back with ?submitted=true
  const params = new URLSearchParams(location.search);
  if (params.get('submitted') === 'true') {
    const confirmation = document.getElementById('gsConfirm');
    form.hidden = true;
    confirmation.hidden = false;
    try {
      const saved = JSON.parse(sessionStorage.getItem('gs-summary') || 'null');
      if (saved && saved.pkg) {
        document.getElementById('gsConfirmSummary').textContent =
          `${saved.type ? saved.type + ' · ' : ''}${saved.pkg}. We'll reply by email to arrange next steps.`;
      }
      sessionStorage.removeItem('gs-summary');
    } catch (err) {}
    // Wait for the Tailwind CDN to finish styling, or the jump lands short of the section
    window.addEventListener('load', () => {
      document.getElementById('start').scrollIntoView();
      confirmation.focus({ preventScroll: true });
    });
    return;
  }

  syncOffering();
  const requested = (params.get('offering') || '').toUpperCase();
  if (requested === 'NEXUS' || requested === 'CAL') preselect(requested, params.get('package'), false, params.get('topic'));
  else show(1, false);

  // Section links such as #dpdp: jump again once the Tailwind CDN has finished styling
  window.addEventListener('load', () => {
    const target = location.hash && document.getElementById(location.hash.slice(1));
    if (target) target.scrollIntoView({ behavior: 'instant' });
  });
})();
