// Moved from aboutus.html (inline script) for the Content Security Policy.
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
	  
  // FAQ toggle
  document.querySelectorAll(".faq-question").forEach(btn => {
    btn.addEventListener("click", () => {
      const answer = btn.nextElementSibling;
      const svg = btn.querySelector("svg");

      answer.classList.toggle("hidden");
      svg.classList.toggle("rotate-180");
    });
  });
