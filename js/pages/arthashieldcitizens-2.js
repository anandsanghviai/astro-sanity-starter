// Moved from arthashieldcitizens.html (inline script) for the Content Security Policy.
// Theme toggle
    const themeToggle = document.getElementById('themeToggle');
    const root = document.documentElement;
    const stored = localStorage.getItem('theme');
    if (stored === 'dark') {
      root.classList.add('dark');
    }
    themeToggle?.addEventListener('click', ()=>{
      root.classList.toggle('dark');
      localStorage.setItem('theme', root.classList.contains('dark') ? 'dark' : 'light');
    });

    // Command bar
    const cmdkBtn = document.getElementById('cmdk');
    const cmdkModal = document.getElementById('cmdkModal');
    const cmdkInput = document.getElementById('cmdkInput');
    function openCmdK(){ cmdkModal.classList.remove('hidden'); cmdkModal.classList.add('flex'); cmdkInput?.focus(); }
    function closeCmdK(){ cmdkModal.classList.add('hidden'); cmdkModal.classList.remove('flex'); }
    cmdkBtn?.addEventListener('click', openCmdK);
    window.addEventListener('keydown', (e)=>{
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k'){ e.preventDefault(); openCmdK(); }
      if (e.key === 'Escape'){ closeCmdK(); }
    });
    cmdkModal?.addEventListener('click', (e)=>{ if(e.target === cmdkModal) closeCmdK(); });

    // Demo run button
    const run = document.getElementById('run');
    const output = document.getElementById('output');
    run?.addEventListener('click', ()=>{
      output.classList.remove('hidden');
      // simple entrance animation
      output.querySelectorAll('div').forEach((el, i)=>{
        el.style.opacity = 0; el.style.transform='translateY(8px)';
        setTimeout(()=>{ el.style.transition = 'all .5s cubic-bezier(.2,.8,.2,1)'; el.style.opacity=1; el.style.transform='translateY(0)'; }, i*120);
      });
    });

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
	  
	  // Close menu when clicking a link
		document.querySelectorAll("#mobileMenu a").forEach(link => {
		  link.addEventListener("click", () => {
			mobileMenu.classList.add("max-h-0");
			mobileMenu.classList.remove("max-h-screen");
		  });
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
		  
		const chatInput = document.getElementById('chatInput');

		// Auto-expand textarea while typing
		chatInput.addEventListener('input', () => {
		  chatInput.style.height = 'auto';
		  chatInput.style.height = chatInput.scrollHeight + 'px';
		});

		// Enter = send, Shift+Enter = new line
		chatInput.addEventListener('keydown', (e) => {
		  if (e.key === "Enter" && !e.shiftKey) {
			e.preventDefault();
			console.log("Message Submitted:", chatInput.value);
			chatInput.value = "";
			chatInput.style.height = 'auto';
		  }
		});
