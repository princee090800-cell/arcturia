const menu=document.getElementById('menu'),nav=document.getElementById('nav');
if(menu){menu.onclick=()=>{const o=nav.classList.toggle('open');menu.setAttribute('aria-expanded',o)};
document.addEventListener('keydown',e=>{if(e.key==='Escape'){nav.classList.remove('open');menu.focus()}})}
const q=document.getElementById('q'),clear=document.getElementById('clear');
if(q){const items=[...document.querySelectorAll('[data-search]')],none=document.querySelector('.nores');
const norm=s=>s.toLowerCase().replace(/[-–—]/g,' ').replace(/\s+/g,' ').trim();
q.addEventListener('input',()=>{const v=norm(q.value);let shown=0;
items.forEach(el=>{const hit=!v||norm(el.dataset.search).includes(v);el.style.display=hit?'':'none';if(hit)shown++});
if(none)none.hidden=shown>0;if(clear)clear.hidden=!v});
if(clear)clear.onclick=()=>{q.value='';q.dispatchEvent(new Event('input'));q.focus()}}
const copy=document.getElementById('copy');
if(copy)copy.onclick=async()=>{const msg=document.getElementById('copymsg'),addr=document.getElementById('addr').textContent;
try{await navigator.clipboard.writeText(addr);msg.textContent='✓'}catch(e){msg.textContent=addr}};
