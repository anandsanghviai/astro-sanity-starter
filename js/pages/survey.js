// Moved from survey.html (inline script) for the Content Security Policy.
const surveyForm = document.getElementById('surveyForm');
  const track = document.getElementById('track');
  const slides = [...track.querySelectorAll('[data-slide]')];
  const navBar = document.querySelector('.nav-bar');
  const dots = document.getElementById('dots');
  const backButton = document.getElementById('backButton');
  const skipButton = document.getElementById('skipButton');
  const nextButton = document.getElementById('nextButton');
  const contactSlide = track.querySelector('[data-contact]');
  const contactError = contactSlide.querySelector('.contact-error');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let current = slides[0];

  // The in-slide submit button is only for visitors without JavaScript; with JS the Next button becomes Send
  contactSlide.querySelector('.no-js-submit').remove();

  if (new URLSearchParams(location.search).get('submitted') === 'true') {
    surveyForm.classList.add('hidden');
    navBar.classList.add('!hidden');
    document.getElementById('thanks').classList.remove('hidden');
  }

  const selectedValues = name => [...surveyForm.querySelectorAll(`[name="${name}"]:checked`)].map(input => input.value);

  // data-show-if="field=Value A|Value B": the slide only applies when one of those values is chosen
  function isApplicable(slide) {
    const condition = slide.dataset.showIf;
    if (!condition) return true;
    const [name, values] = condition.split('=');
    const chosen = selectedValues(name);
    return values.split('|').some(value => chosen.includes(value));
  }

  function isAnswered(slide) {
    return [...slide.querySelectorAll('input, textarea')].some(field =>
      (field.type === 'radio' || field.type === 'checkbox') ? field.checked : field.value.trim() !== '');
  }

  // Slides that no longer apply leave the carousel and their fields are disabled, so stale answers aren't sent
  function syncApplicability() {
    slides.forEach(slide => {
      const applies = isApplicable(slide);
      slide.hidden = !applies;
      slide.querySelectorAll('input, textarea').forEach(field => { field.disabled = !applies; });
    });
    refreshEmail();
    if (!current.hidden) track.scrollTo({ left: current.offsetLeft, behavior: 'instant' });
  }

  const visibleSlides = () => slides.filter(slide => !slide.hidden);
  const anyAnswered = () => visibleSlides().some(isAnswered);
  const questionSlides = () => visibleSlides().filter(slide => !slide.hasAttribute('data-intro'));
  const isLast = slide => { const list = visibleSlides(); return list[list.length - 1] === slide; };

  function refreshChrome() {
    const questions = questionSlides();
    const position = questions.indexOf(current) + 1;
    const isIntro = current.hasAttribute('data-intro');
    document.getElementById('progressLabel').textContent = isIntro ? '' : `${position} of ${questions.length}`;
    document.getElementById('progressFill').style.width = isIntro ? '0%' : `${Math.round((position / questions.length) * 100)}%`;
    navBar.style.visibility = isIntro ? 'hidden' : 'visible';
    backButton.style.visibility = position <= 1 ? 'hidden' : 'visible';
    // Children with their own visibility override the hidden bar, so the intro must hide Skip explicitly
    skipButton.style.visibility = isIntro || isAnswered(current) || isLast(current) ? 'hidden' : 'visible';
    nextButton.textContent = isLast(current) ? (anyAnswered() ? 'Send' : 'Finish') : 'Next';

    dots.replaceChildren(...questions.map((slide, index) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'dot' + (slide === current ? ' is-current' : '') + (isAnswered(slide) ? ' is-answered' : '');
      dot.setAttribute('aria-label', `Go to question ${index + 1}`);
      dot.addEventListener('click', () => goTo(slide));
      return dot;
    }));
  }

  function setCurrent(slide) {
    if (slide === current) return;
    current.classList.remove('is-current');
    current = slide;
    current.classList.add('is-current');
    contactError.classList.add('hidden');
    refreshChrome();
  }

  function goTo(slide) {
    setCurrent(slide);
    track.scrollTo({ left: slide.offsetLeft, behavior: reducedMotion ? 'instant' : 'smooth' });
    const textField = slide.querySelector('textarea, input[type=text]');
    if (textField && matchMedia('(hover: hover)').matches) setTimeout(() => textField.focus({ preventScroll: true }), 350);
  }

  function next() {
    if (isLast(current)) { surveyForm.requestSubmit(); return; }
    const list = visibleSlides();
    goTo(list[list.indexOf(current) + 1]);
  }

  function back() {
    const list = visibleSlides();
    const previous = list[list.indexOf(current) - 1];
    if (previous) goTo(previous);
  }

  // Swiping moves the carousel natively; this keeps "current" in step with whichever slide is on screen
  const onScreen = new IntersectionObserver(entries => {
    entries.forEach(entry => { if (entry.isIntersecting) setCurrent(entry.target); });
  }, { root: track, threshold: 0.6 });
  slides.forEach(slide => onScreen.observe(slide));

  track.querySelector('[data-intro] [data-next]').addEventListener('click', next);
  nextButton.addEventListener('click', next);
  skipButton.addEventListener('click', next);
  backButton.addEventListener('click', back);

  surveyForm.addEventListener('change', (event) => {
    const input = event.target;
    // "None of these" can't be combined with other choices
    if (input.type === 'checkbox' && input.checked) {
      const group = surveyForm.querySelectorAll(`[name="${input.name}"]`);
      if (input.hasAttribute('data-exclusive')) group.forEach(other => { if (other !== input) other.checked = false; });
      else group.forEach(other => { if (other.hasAttribute('data-exclusive')) other.checked = false; });
    }
    syncApplicability();
    refreshChrome();
    if (input.type === 'radio' && current.hasAttribute('data-auto') && !isLast(current)) setTimeout(next, 320);
  });
  surveyForm.addEventListener('input', refreshChrome);

  document.addEventListener('keydown', (event) => {
    if (surveyForm.classList.contains('hidden')) return;
    const target = event.target instanceof Element ? event.target : document.body;
    const typing = target.matches('textarea, input[type=text], input[type=email]');
    if (event.key === 'Enter') {
      if (target.tagName === 'TEXTAREA' && !(event.ctrlKey || event.metaKey)) return;
      if (target.matches('button, summary, a')) return;
      event.preventDefault();
      next();
      return;
    }
    if (typing || event.ctrlKey || event.metaKey || event.altKey) return;
    if (event.key === 'ArrowRight') { event.preventDefault(); next(); return; }
    if (event.key === 'ArrowLeft') { event.preventDefault(); back(); return; }
    const options = [...current.querySelectorAll('input[type=radio], input[type=checkbox]')]
      .filter(option => !option.disabled && !option.closest('.hidden'));
    const option = options[Number(event.key) - 1];
    if (option) {
      option.checked = option.type === 'radio' ? true : !option.checked;
      option.dispatchEvent(new Event('change', { bubbles: true }));
    }
  });

  // Email is optional. When given, it is checked as you type, common domain typos get a one-tap fix,
  // and the purpose choices appear — ticking one is the consent for that use.
  const emailField = document.getElementById('emailField');
  const emailHint = document.getElementById('emailHint');
  const emailOk = document.getElementById('emailOk');
  const emailPurposes = document.getElementById('emailPurposes');
  const purposeBoxes = [...emailPurposes.querySelectorAll('input')];
  const EMAIL_SHAPE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const COMMON_DOMAINS = ['gmail.com', 'yahoo.com', 'yahoo.co.in', 'outlook.com', 'hotmail.com', 'rediffmail.com', 'icloud.com'];

  function editDistance(a, b) {
    const row = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
      let diagonal = row[0];
      row[0] = i;
      for (let j = 1; j <= b.length; j++) {
        const above = row[j];
        row[j] = Math.min(row[j] + 1, row[j - 1] + 1, diagonal + (a[i - 1] === b[j - 1] ? 0 : 1));
        diagonal = above;
      }
    }
    return row[b.length];
  }

  function suggestedEmail(value) {
    const [user, domain] = value.toLowerCase().split('@');
    if (!user || !domain || COMMON_DOMAINS.includes(domain)) return null;
    const match = COMMON_DOMAINS.find(known => editDistance(domain, known) <= 2);
    return match ? `${user}@${match}` : null;
  }

  function refreshEmail() {
    const value = emailField.value.trim();
    const looksValid = EMAIL_SHAPE.test(value);
    emailOk.classList.toggle('hidden', !looksValid);
    emailPurposes.classList.toggle('hidden', !value);
    purposeBoxes.forEach(box => { box.disabled = !value; });
    const suggestion = looksValid ? suggestedEmail(value) : null;
    emailHint.replaceChildren();
    if (suggestion) {
      const fix = document.createElement('button');
      fix.type = 'button';
      fix.className = 'link-arrow';
      fix.textContent = suggestion;
      fix.addEventListener('click', () => { emailField.value = suggestion; refreshEmail(); refreshChrome(); emailField.focus(); });
      emailHint.append('Did you mean ', fix, '?');
    } else if (value && !looksValid && value.includes('@')) {
      emailHint.textContent = 'Keep going — that doesn’t look like a full email yet.';
    }
  }
  emailField.addEventListener('input', refreshEmail);

  surveyForm.addEventListener('submit', (event) => {
    syncApplicability();
    refreshEmail();
    // Someone who skipped everything gets a thank-you, not an empty row in the responses
    if (!anyAnswered()) {
      event.preventDefault();
      surveyForm.classList.add('hidden');
      navBar.classList.add('!hidden');
      document.getElementById('thanks').classList.remove('hidden');
      return;
    }
    const value = emailField.value.trim();
    let problem = '';
    if (value && !EMAIL_SHAPE.test(value)) problem = 'That email doesn’t look right — fix it or clear it to stay anonymous.';
    else if (value && !purposeBoxes.some(box => box.checked)) problem = 'Tick what we may use your email for — or clear it to stay anonymous.';
    if (problem) {
      event.preventDefault();
      goTo(contactSlide);
      contactError.textContent = problem;
      contactError.classList.remove('hidden');
    }
  });

  refreshEmail();

  syncApplicability();
  current.classList.add('is-current');
  refreshChrome();
