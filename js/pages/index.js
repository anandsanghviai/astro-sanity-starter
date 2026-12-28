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

  // Contact bar: visible once the opening buttons have scrolled away, hidden from the contact section onwards.
  var dock = document.getElementById('contactDock');
  var hero = document.getElementById('heroActions');
  var contact = document.getElementById('contact');
  if (!dock || !hero || !contact) return;
  function update() {
    dock.hidden = hero.getBoundingClientRect().bottom > 0 || contact.getBoundingClientRect().top < window.innerHeight;
  }
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
})();
