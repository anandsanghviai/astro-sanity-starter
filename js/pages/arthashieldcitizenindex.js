// Moved from arthashieldcitizenindex.html (inline script) for the Content Security Policy.
// Scroll animations
    const observer = new IntersectionObserver((entries)=>{
      entries.forEach(entry=>{ if(entry.isIntersecting){ entry.target.classList.add('in-view'); } });
    }, {threshold: 0.12});
    document.querySelectorAll('.fade-up').forEach(el=>observer.observe(el));
	
	  const menuButton = document.getElementById("menuButton");
	  const mobileMenu = document.getElementById("mobileMenu");

	  menuButton.addEventListener("click", () => {
		if (mobileMenu.classList.contains("max-h-0")) {
		  mobileMenu.classList.remove("max-h-0");
		  mobileMenu.classList.add("max-h-screen"); // expands smoothly
		} else {
		  mobileMenu.classList.add("max-h-0");
		  mobileMenu.classList.remove("max-h-screen");
		}
	  });
	  
	  const resBtn = document.getElementById('mobileResourcesBtn');
  const resMenu = document.getElementById('mobileResourcesMenu');
  const resArrow = document.getElementById('mobileResourcesArrow');

  resBtn.addEventListener('click', () => {
    if (resMenu.classList.contains('max-h-0')) {
      resMenu.classList.remove('max-h-0');
      resMenu.classList.add('max-h-96'); // expand dropdown
      resArrow.classList.add('rotate-180'); // arrow up
    } else {
      resMenu.classList.add('max-h-0');
      resMenu.classList.remove('max-h-96'); // collapse dropdown
      resArrow.classList.remove('rotate-180'); // arrow down
    }
  });
  
   const desktopBtn = document.getElementById('desktopResourcesBtn');
  const desktopMenu = document.getElementById('desktopResourcesMenu');
  const desktopArrow = document.getElementById('desktopResourcesArrow');

  desktopBtn.addEventListener('click', () => {
    if (desktopMenu.classList.contains('max-h-0')) {
      desktopMenu.classList.remove('max-h-0');
      desktopMenu.classList.add('max-h-96'); // expand
      desktopArrow.classList.add('rotate-180'); // arrow up
    } else {
      desktopMenu.classList.add('max-h-0');
      desktopMenu.classList.remove('max-h-96'); // collapse
      desktopArrow.classList.remove('rotate-180'); // arrow down
    }
  });

  // Optional: close dropdown if click outside
  document.addEventListener('click', (e) => {
    if (!desktopBtn.contains(e.target) && !desktopMenu.contains(e.target)) {
      desktopMenu.classList.add('max-h-0');
      desktopMenu.classList.remove('max-h-96');
      desktopArrow.classList.remove('rotate-180');
    }
  });
	  
  // FAQ toggle
  document.querySelectorAll(".faq-question").forEach(btn => {
    btn.addEventListener("click", () => {
      const answer = btn.nextElementSibling;
      const svg = btn.querySelector("svg");

      answer.classList.toggle("hidden");
      svg.classList.toggle("rotate-180");
    });
  });
