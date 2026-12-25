// Moved from connect.html (inline script) for the Content Security Policy.
document.addEventListener('DOMContentLoaded', function () {
      // Copy-to-clipboard for code blocks
      document.querySelectorAll('.copy-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var target = document.getElementById(btn.getAttribute('data-copy-target'));
          if (!target) return;
          navigator.clipboard.writeText(target.innerText).then(function () {
            var original = btn.textContent;
            btn.textContent = 'Copied';
            setTimeout(function () { btn.textContent = original; }, 1500);
          });
        });
      });

      // After Netlify accepts the waitlist form it redirects back with ?submitted=true
      var params = new URLSearchParams(location.search);
      if (params.get('submitted') === 'true') {
        var form = document.getElementById('waitlistForm');
        var thanks = document.getElementById('waitlistThanks');
        if (form && thanks) { form.hidden = true; thanks.hidden = false; }
      }
    });
