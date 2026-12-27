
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


/* The visitor starts the page: tapping what they want pulls the tangle into one clean line, to Think, Plan or Build */
{const box=document.querySelector('.untangle'),svg=box.querySelector('.thread'),line=svg.querySelector('path'),dot=svg.querySelector('circle'),wishes=box.querySelector('.wishes'),btns=[...wishes.querySelectorAll('button')],doors=[...box.querySelectorAll('.shot a')],chosen=document.querySelector('.chosen'),N=90,calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
let on=null,now=null,run=0;
const at=(el,y,x=.5)=>{const a=el.getBoundingClientRect(),b=box.getBoundingClientRect();return[a.left-b.left+a.width*x,a.top-b.top+a.height*y]};
const tangle=()=>{const phone=innerWidth<=700,[x,y0]=at(wishes,phone?0:.44),y=phone?y0+100:y0,w=phone?120:Math.min(wishes.offsetWidth*.17,190),h=phone?88:Math.min(wishes.offsetHeight*.4,130);return Array.from({length:N},(_,i)=>{const a=i/(N-1)*2*Math.PI;return[x+w*Math.sin(5*a-1.6)*(.74+.26*Math.cos(3*a)),y+h*Math.sin(7*a+1.1)*(.76+.24*Math.sin(2*a))]})};
const shot=()=>{const[a,b]=at(on,1),[c,d]=at(doors.find(x=>x.hash==='#'+on.dataset.to),innerWidth<=700?.5:.3,innerWidth<=700?.23:.5),m=(a+c)/2+(c>=a?60:-60),k=(b+d)/2;return Array.from({length:N},(_,i)=>{const t=i/(N-1),u=1-t;return[u*u*a+2*u*t*m+t*t*c,u*u*b+2*u*t*k+t*t*d]})};
const draw=p=>{now=p;let s='M'+p[0].map(v=>v.toFixed(1));for(let i=1;i<N-1;i++)s+='Q'+[...p[i],(p[i][0]+p[i+1][0])/2,(p[i][1]+p[i+1][1])/2].map(v=>v.toFixed(1));line.setAttribute('d',s+'L'+p[N-1].map(v=>v.toFixed(1)));dot.setAttribute('transform','translate('+p[N-1]+')')};
const goal=()=>on?shot():tangle();
const move=()=>{const from=now,to=goal(),id=++run,t0=performance.now();if(calm)return draw(to);const f=t=>{if(id!==run)return;const k=Math.min(1,Math.max(0,(t-t0)/900)),e=1-Math.pow(1-k,4);draw(from.map((p,i)=>[p[0]+(to[i][0]-p[0])*e,p[1]+(to[i][1]-p[1])*e]));if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)};
btns.forEach(b=>b.addEventListener('click',()=>{on=on===b?null:b;btns.forEach(x=>x.setAttribute('aria-pressed',x===on));box.classList.toggle('set',!!on);doors.forEach(d=>d.classList.toggle('hit',!!on&&d.hash==='#'+on.dataset.to));
document.querySelectorAll('.lists li').forEach(l=>l.classList.toggle('wish',!!on&&l.textContent===on.textContent));chosen.hidden=!on;chosen.textContent=on?on.textContent:'';move();const door=on&&doors.find(d=>d.classList.contains('hit'));if(door&&door.getBoundingClientRect().bottom>innerHeight)door.scrollIntoView({block:'center',behavior:calm?'auto':'smooth'})}));
draw(tangle());new ResizeObserver(()=>{run++;draw(goal())}).observe(box)}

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

/* Phone only: call and book stay within reach between the opening and the booking section */
const quick=document.querySelector('.quick'),top1=document.querySelector('.hero'),meet=document.querySelector('.meet');
const reach=()=>{quick.hidden=top1.getBoundingClientRect().bottom>80||meet.getBoundingClientRect().top<innerHeight*.8};
addEventListener('scroll',reach,{passive:true});addEventListener('resize',reach);reach();
