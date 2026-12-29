// After Netlify accepts the form it redirects back with ?submitted=true
if (new URLSearchParams(location.search).get('submitted') === 'true') {
  const thanks = document.getElementById('pilotThanks');
  document.getElementById('pilotForm').hidden = true;
  thanks.hidden = false;
  thanks.focus();
}
