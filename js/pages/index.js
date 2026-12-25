// Moved from index.html (inline script) for the Content Security Policy.
if (new URLSearchParams(location.search).get('submitted') === 'true') {
    var thanks = document.getElementById('contactThanks');
    if (thanks) thanks.hidden = false;
    // Wait for the Tailwind CDN to finish styling, or the jump lands short of the section
    window.addEventListener('load', function () { document.getElementById('contact').scrollIntoView(); });
  }
