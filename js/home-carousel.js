// Homepage "How we help" cards: one card at a time, sliding on every 8 seconds until the visitor clicks.
// The countdown only runs while the cards are on screen, waits while keyboard focus is inside them,
// and never starts for visitors who ask for reduced motion. Without this file the row can still be swiped.
(function () {
  const root = document.querySelector('[data-carousel]');
  if (!root) return;
  const track = root.querySelector('.how-track');
  const cards = [...track.children];
  const tabs = [...root.querySelectorAll('[data-go]')];
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  const WAIT = 8000;
  let current = 0;
  let timer;
  let settle;
  let stopped = calm.matches;
  let focused = false;
  let visible = !('IntersectionObserver' in window);

  const mark = (i) => {
    current = i;
    tabs.forEach((tab, n) => {
      if (n === i) tab.setAttribute('aria-current', 'true');
      else tab.removeAttribute('aria-current');
    });
  };

  // Past either end it comes round to the other
  const go = (i) => {
    const target = (i + cards.length) % cards.length;
    mark(target);
    track.scrollTo({ left: cards[target].offsetLeft, behavior: calm.matches ? 'auto' : 'smooth' });
  };

  // (Re)start the countdown, unless something says to hold still
  const run = () => {
    clearInterval(timer);
    if (stopped || focused || !visible) return;
    timer = setInterval(() => { if (!document.hidden) go(current + 1); }, WAIT);
  };

  const nearest = () => cards.reduce((best, card, i) =>
    Math.abs(card.offsetLeft - track.scrollLeft) < Math.abs(cards[best].offsetLeft - track.scrollLeft) ? i : best, 0);

  tabs.forEach((tab, i) => tab.addEventListener('click', () => go(i)));
  root.querySelectorAll('[data-step]').forEach((button) =>
    button.addEventListener('click', () => go(current + Number(button.dataset.step))));

  // Any click or tap on the cards, tabs or arrows ends the automatic sliding
  root.addEventListener('click', () => { stopped = true; run(); });

  root.addEventListener('focusin', (e) => {
    if (!e.target.matches(':focus-visible')) return;
    focused = true;
    run();
    const i = cards.findIndex((card) => card.contains(e.target));
    if (i > -1 && i !== current) go(i);
  });
  root.addEventListener('focusout', (e) => {
    if (root.contains(e.relatedTarget)) return;
    focused = false;
    run();
  });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      const now = entry.intersectionRatio >= 0.35;
      if (now === visible) return;
      visible = now;
      run();
    }, { threshold: [0, 0.35] }).observe(track);
  }

  // Swipes and trackpads: don't move under a finger, and give the new card its full 8 seconds
  track.addEventListener('touchstart', () => clearInterval(timer), { passive: true });
  track.addEventListener('touchend', run, { passive: true });
  track.addEventListener('touchcancel', run, { passive: true });
  track.addEventListener('wheel', run, { passive: true });
  track.addEventListener('scroll', () => {
    clearTimeout(settle);
    settle = setTimeout(() => mark(nearest()), 120);
  }, { passive: true });
  window.addEventListener('resize', () => track.scrollTo({ left: cards[current].offsetLeft, behavior: 'auto' }));

  mark(nearest());
  run();
})();
