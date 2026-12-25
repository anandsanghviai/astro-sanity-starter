// Moved from compliance-agent.html (inline script) for the Content Security Policy.
document.getElementById('runCheck').addEventListener('click', () => {
      const txt = document.getElementById('inputText').value.trim();
      if (!txt) {
        alert("Please paste some text to analyze.");
        return;
      }
      // TODO: Replace this with real backend compliance API
      document.getElementById('results').classList.remove('hidden');
    });
