// Moved from arthashieldcitizens.html (inline script) for the Content Security Policy.
const attachTrigger = document.getElementById('attachTrigger');
  const fileInput = document.getElementById('fileInput');
  const filePreview = document.getElementById('filePreview');

  attachTrigger.addEventListener('click', () => fileInput.click());

  fileInput.addEventListener('change', () => {
    filePreview.innerHTML = '';
    if (fileInput.files.length > 0) {
      filePreview.classList.remove('hidden');
      [...fileInput.files].forEach(file => {
        const row = document.createElement('div');
        row.textContent = "📎 " + file.name;
        filePreview.appendChild(row);
      });
    } else {
      filePreview.classList.add('hidden');
    }
  });
