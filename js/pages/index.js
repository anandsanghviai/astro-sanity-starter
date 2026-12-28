// Moved from index.html (inline script) for the Content Security Policy.
if (new URLSearchParams(location.search).get('submitted') === 'true') {
    var thanks = document.getElementById('contactThanks');
    if (thanks) thanks.hidden = false;
    // Wait for the Tailwind CDN to finish styling, or the jump lands short of the section
    window.addEventListener('load', function () { (thanks || document.getElementById('contact')).scrollIntoView({ block: 'center' }); });
  }

// Contact links with data-interest preselect that choice in the form; ?interest=consulting|cal does the same for shared links.
(function () {
  function choose(key) {
    document.querySelectorAll('#contact input[name="interest"]').forEach(function (radio) {
      if (radio.dataset.key === key) radio.checked = true;
    });
  }
  choose(new URLSearchParams(location.search).get('interest'));
  document.querySelectorAll('a[data-interest]').forEach(function (link) {
    link.addEventListener('click', function () { choose(link.dataset.interest); });
  });

  // Contact icon: visible once the opening buttons have scrolled away, hidden from the contact section onwards.
  // It follows the section being read, so the form opens with the matching topic.
  var dock = document.getElementById('contactDock');
  var hero = document.getElementById('heroActions');
  var contact = document.getElementById('contact');
  if (!dock || !hero || !contact) return;
  var label = dock.querySelector('.talk-label');
  var topics = [
    { key: 'consulting', section: document.getElementById('consulting'), text: 'Discuss consulting' },
    { key: 'cal', section: document.getElementById('platform'), text: 'Ask about CAL' }
  ];
  var shown = null;
  function type() {
    dock.classList.remove('is-typing');
    void dock.offsetWidth; // restart the animation
    dock.classList.add('is-typing');
  }
  function update() {
    var view = window.innerHeight;
    var start = hero.getBoundingClientRect().bottom;
    var end = contact.getBoundingClientRect().top - view;
    dock.hidden = start > 0 || end < 0;
    if (dock.hidden) { shown = null; return; }
    dock.style.setProperty('--p', (-start / (end - start)).toFixed(3));
    var topic = topics.find(function (t) {
      var box = t.section && t.section.getBoundingClientRect();
      return box && box.top < view / 2 && box.bottom > view / 2;
    });
    var key = topic ? topic.key : '';
    if (key === shown) return;
    shown = key;
    label.textContent = topic ? topic.text : "Let's talk";
    dock.setAttribute('aria-label', topic ? topic.text : 'Start a conversation');
    type();
  }
  dock.addEventListener('click', function () { if (shown) choose(shown); });
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
})();
