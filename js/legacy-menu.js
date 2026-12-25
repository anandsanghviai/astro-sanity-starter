(function(){
    var mb=document.getElementById('menuButton'), mm=document.getElementById('mobileMenu');
    if(mb&&mm){mb.addEventListener('click',function(){mm.classList.toggle('max-h-0');mm.classList.toggle('max-h-screen');});}
    var mrb=document.getElementById('mobileResourcesBtn'), mrm=document.getElementById('mobileResourcesMenu'), mra=document.getElementById('mobileResourcesArrow');
    if(mrb&&mrm){mrb.addEventListener('click',function(){mrm.classList.toggle('max-h-0');mrm.classList.toggle('max-h-96');if(mra)mra.classList.toggle('rotate-180');});}
    var drb=document.getElementById('desktopResourcesBtn'), drm=document.getElementById('desktopResourcesMenu'), dra=document.getElementById('desktopResourcesArrow');
    if(drb&&drm){drb.addEventListener('click',function(){drm.classList.toggle('max-h-0');drm.classList.toggle('max-h-96');if(dra)dra.classList.toggle('rotate-180');});}
  })();
