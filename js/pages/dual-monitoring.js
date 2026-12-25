// Moved from dual-monitoring.html (inline script) for the Content Security Policy.
function switchView(view) {
        const monView = document.getElementById('view-monitoring');
        const pdiView = document.getElementById('view-pdi');
        const monTab = document.getElementById('tab-monitoring');
        const pdiTab = document.getElementById('tab-pdi');
        const title = document.getElementById('page-title');
        const desc = document.getElementById('page-desc');

        if (view === 'monitoring') {
            // Show Monitoring
            monView.classList.remove('view-hidden');
            pdiView.classList.add('view-hidden');
            // Toggle Tabs
            monTab.classList.add('tab-active');
            monTab.classList.remove('text-slate-500');
            pdiTab.classList.remove('tab-active');
            pdiTab.classList.add('text-slate-500');
            // Update Text
            title.innerText = "Continuous Posture Monitoring";
            desc.innerText = "Real-time mapping and gap analysis of live infrastructure.";
        } else {
            // Show PDI
            pdiView.classList.remove('view-hidden');
            monView.classList.add('view-hidden');
            // Toggle Tabs
            pdiTab.classList.add('tab-active');
            pdiTab.classList.remove('text-slate-500');
            monTab.classList.remove('tab-active');
            monTab.classList.add('text-slate-500');
            // Update Text
            title.innerText = "Pre-Deployment Gate Audit";
            desc.innerText = "Validating build #AS-99283 against SCF policy before production.";
        }
    }

    // Dropdown Logic
    const desktopResourcesBtn = document.getElementById('desktopResourcesBtn');
    const desktopResourcesMenu = document.getElementById('desktopResourcesMenu');
    desktopResourcesBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        desktopResourcesMenu.style.maxHeight = desktopResourcesMenu.style.maxHeight === '0px' || desktopResourcesMenu.style.maxHeight === '' ? '300px' : '0px';
    });
    window.onclick = () => desktopResourcesMenu.style.maxHeight = '0px';

// Click handlers, moved from inline onclick attributes for the Content Security Policy.
document.addEventListener('click', function (event) {
  var el;
  if ((el = event.target.closest('[data-switch-view]'))) { switchView(el.dataset.switchView); return; }
});
