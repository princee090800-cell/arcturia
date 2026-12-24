const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* loader */
const loader=document.getElementById('loader');
const loaderSeen=document.documentElement.classList.contains('loader-seen');
if(loader&&!RM&&!loaderSeen){document.body.classList.add('loading');
let hidden=false;
const hide=()=>{if(hidden)return;hidden=true;loader.classList.add('done');document.body.classList.remove('loading');setTimeout(()=>loader.remove(),450)};
addEventListener('load',()=>setTimeout(hide,650),{once:true});setTimeout(hide,800)}
else if(loader)loader.remove();
/* hero headline word stagger */
const h1=document.querySelector('.hero h1');
if(h1&&!RM){let i=0;const walk=n=>{[...n.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();
c.textContent.split(/(\s+)/).forEach(w=>{if(!w.trim()){f.append(w)}else{const s=document.createElement('span');s.className='w';s.textContent=w;s.style.animationDelay=(0.25+i++*0.11)+'s';f.append(s)}});c.replaceWith(f)}
else if(c.nodeType===1)walk(c)})};walk(h1)}
/* scroll reveal: auto-tag sections & items */
const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target)}}),{threshold:.12,rootMargin:'0px 0px -40px'});
document.querySelectorAll('main section:not(.hero),.strip div,.card,.step,.hours div,.faq,.counters>div,tbody tr,.topics li').forEach((el,i)=>{
el.classList.add('rv');if(el.matches('.split>*'))el.classList.add(el.previousElementSibling?'rv-r':'rv-l');
el.style.transitionDelay=((i%4)*0.09)+'s';io.observe(el)});
document.querySelectorAll('.split').forEach(s=>[...s.children].forEach((c,i)=>{c.classList.add('rv',i?'rv-r':'rv-l');io.observe(c)}));
/* animated counters (real facts) */
const cio=new IntersectionObserver(es=>es.forEach(en=>{if(!en.isIntersecting)return;cio.unobserve(en.target);
const end=+en.target.dataset.count,t0=performance.now();
const tick=t=>{const p=Math.min((t-t0)/1400,1);en.target.textContent=Math.round(end*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(tick)};
RM?en.target.textContent=end:requestAnimationFrame(tick)}),{threshold:.5});
document.querySelectorAll('[data-count]').forEach(el=>cio.observe(el));
/* progress bar, header shadow, back-to-top, parallax */
const prog=document.getElementById('progress'),hdr=document.querySelector('header'),topBtn=document.getElementById('top'),heroImg=document.querySelector('.heroimg img');
addEventListener('scroll',()=>{const y=scrollY,h=document.documentElement.scrollHeight-innerHeight;
if(prog)prog.style.width=(h>0?y/h*100:0)+'%';
if(hdr)hdr.classList.toggle('scrolled',y>10);
if(topBtn)topBtn.classList.toggle('show',y>600);
if(heroImg&&!RM&&y<900)heroImg.style.translate=`0 ${y*0.06}px`},{passive:true});
if(topBtn)topBtn.onclick=()=>scrollTo({top:0,behavior:RM?'auto':'smooth'});
/* card tilt + glow follow */
if(matchMedia('(hover:hover)').matches&&!RM)document.querySelectorAll('.card').forEach(c=>{
c.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
c.style.setProperty('--mx',x*100+'%');c.style.setProperty('--my',y*100+'%');
c.style.transform=`perspective(800px) rotateX(${(0.5-y)*7}deg) rotateY(${(x-0.5)*7}deg) translateY(-6px)`});
c.addEventListener('mouseleave',()=>c.style.transform='')});
/* button ripple */
document.querySelectorAll('.btn,.bottombar a').forEach(b=>b.addEventListener('click',e=>{
const r=b.getBoundingClientRect(),s=document.createElement('span');s.className='ripple';
const d=Math.max(r.width,r.height);s.style.cssText=`width:${d}px;height:${d}px;left:${e.clientX-r.left-d/2}px;top:${e.clientY-r.top-d/2}px`;
b.append(s);setTimeout(()=>s.remove(),650)}));
/* smooth page / language transition */
if(!RM)document.querySelectorAll('a[href]').forEach(a=>{const h=a.getAttribute('href');
if(!h||h.startsWith('#')||h.startsWith('tel:')||h.startsWith('mailto:')||a.target==='_blank')return;
a.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey)return;e.preventDefault();
document.body.classList.add('leaving');setTimeout(()=>location.href=h,270)})});
/* menu */
const menu=document.getElementById('menu'),nav=document.getElementById('nav');
if(menu){menu.onclick=()=>{const o=nav.classList.toggle('open');menu.setAttribute('aria-expanded',o)};
document.addEventListener('keydown',e=>{if(e.key==='Escape'){nav.classList.remove('open');menu.focus()}})}
/* search */
const q=document.getElementById('q'),clear=document.getElementById('clear');
if(q){const items=[...document.querySelectorAll('[data-search]')],none=document.querySelector('.nores');
const norm=s=>s.toLowerCase().replace(/[-–—]/g,' ').replace(/\s+/g,' ').trim();
q.addEventListener('input',()=>{const v=norm(q.value);let shown=0;
items.forEach(el=>{const hit=!v||norm(el.dataset.search).includes(v);el.style.display=hit?'':'none';if(hit){shown++;el.classList.add('in')}});
if(none)none.hidden=shown>0;if(clear)clear.hidden=!v});
if(clear)clear.onclick=()=>{q.value='';q.dispatchEvent(new Event('input'));q.focus()}}
/* copy address */
const copy=document.getElementById('copy');
if(copy)copy.onclick=async()=>{const msg=document.getElementById('copymsg'),addr=document.getElementById('addr').textContent;
try{await navigator.clipboard.writeText(addr);msg.textContent='✓'}catch(e){msg.textContent=addr}};
