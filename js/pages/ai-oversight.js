// Moved from ai-oversight.html (inline script) for the Content Security Policy.
function toggleBranch(button) {
      const branch = button.nextElementSibling.nextElementSibling;
      if (!branch) return;
      if (branch.style.display === "none") {
        branch.style.display = "block";
        button.textContent = "➖";
      } else {
        branch.style.display = "none";
        button.textContent = "➕";
      }
    }

// Click handlers, moved from inline onclick attributes for the Content Security Policy.
document.addEventListener('click', function (event) {
  var el;
  if ((el = event.target.closest('[data-toggle-branch]'))) { toggleBranch(el); return; }
});
