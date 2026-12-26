
{ const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Each clip plays only while it is on screen, unless the visitor paused it.
  const seen = new IntersectionObserver(es => es.forEach(({ target: v, isIntersecting: on }) => {
    if (!on) v.pause(); else if (!still && !v.dataset.held) v.play().catch(() => {});
  }), { threshold: .35 });
  document.querySelectorAll('.clip').forEach(c => {
    const v = c.querySelector('video'), b = c.querySelector('button');
    const show = () => { b.setAttribute('aria-label', v.paused ? 'Play video' : 'Pause video'); c.classList.toggle('on', !v.paused); };
    v.addEventListener('play', show); v.addEventListener('pause', show);
    b.addEventListener('click', () => { if (v.paused) { delete v.dataset.held; v.play().catch(show); } else { v.dataset.held = 1; v.pause(); } });
    seen.observe(v);
  }); }
{ const m = document.getElementById('menu'), l = document.getElementById('links');
  const set = o => { m.setAttribute('aria-expanded', o); l.classList.toggle('open', o); };
  m.addEventListener('click', () => set(m.getAttribute('aria-expanded') !== 'true'));
  l.addEventListener('click', e => e.target.closest('a') && set(false));
  addEventListener('keydown', e => { if (e.key === 'Escape') set(false); }); }

const words=[...document.querySelectorAll('.words a')];
const steps=[...document.querySelectorAll('.step')];
const follow=()=>{const now=steps.filter(x=>x.getBoundingClientRect().top<innerHeight*.45).pop()||steps[0];words.forEach(a=>a.hash==='#'+now.id?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'))};
addEventListener('scroll',follow,{passive:true});addEventListener('resize',follow);follow();

/* Booking calendar: loads quietly just after the page, so it is ready by the time the visitor arrives and grows to its full height, so it never scrolls inside itself */
const cal=document.querySelector('.cal iframe');
const shown=()=>cal.parentNode.classList.add('ready');
addEventListener('load',()=>setTimeout(()=>{cal.src=cal.dataset.src+'&embed_domain='+encodeURIComponent(location.hostname||'39iifs.com')},1500));
cal.addEventListener('load',()=>cal.src&&setTimeout(shown,90000));
addEventListener('message',e=>{if(e.origin==='https://calendly.com'&&e.data&&e.data.event==='calendly.event_type_viewed')shown();if(e.origin==='https://calendly.com'&&e.data&&e.data.event==='calendly.page_height'){const h=parseInt(e.data.payload.height);if(h>200){cal.style.height=h+'px';shown()}}});

/* Testimonials: slide by swipe, arrows or client logo */
{const row=document.querySelector('.awards'),cards=[...row.children],picks=[...document.querySelectorAll('.pick')],prev=document.querySelector('.prev'),next=document.querySelector('.next');let at=0;
const spot=i=>cards[i].offsetLeft-cards[0].offsetLeft;
const mark=()=>{const x=row.scrollLeft,end=x>=row.scrollWidth-row.clientWidth-4;at=end?cards.length-1:cards.reduce((m,_,i)=>Math.abs(spot(i)-x)<Math.abs(spot(m)-x)?i:m,0);picks.forEach((b,i)=>b.setAttribute('aria-pressed',i===at));cards.forEach((c,i)=>c.classList.toggle('lit',i===at));prev.disabled=at===0;next.disabled=at===cards.length-1};
const go=i=>row.scrollTo({left:spot(i),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
picks.forEach((b,i)=>b.addEventListener('click',()=>go(i)));cards.forEach((c,i)=>c.addEventListener('click',()=>i!==at&&go(i)));prev.addEventListener('click',()=>go(at-1));next.addEventListener('click',()=>go(at+1));
row.addEventListener('scroll',mark,{passive:true});addEventListener('resize',mark);mark()}
