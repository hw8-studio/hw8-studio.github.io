const $=(s,r=document)=>r.querySelector(s),calm=matchMedia('(prefers-reduced-motion:reduce)').matches
// Улица: 3D, а при отказе графики остаётся обычная лента фасадов
const stage=$('.stage'),cap=$('.cap'),info=JSON.parse($('#shops').textContent)
function webgl(){try{return !!document.createElement('canvas').getContext('webgl2')}catch{return false}}
if(webgl()){
 document.documentElement.classList.add('gl')
 import('./street.js').then(async m=>{
  const dots=[...document.querySelectorAll('.stops button')]
  const s=await m.start(stage,i=>{
   stage.classList.toggle('walking',i>=0);dots.forEach((d,j)=>d.setAttribute('aria-current',j==i))
   if(i<0)return
   cap.classList.remove('in');setTimeout(()=>{const q=info[i];$('h3',cap).textContent=q.kind;$('p',cap).textContent=q.what;const a=$('a',cap);a.href=q.url;a.textContent=q.cta;cap.classList.add('in')},calm?0:170)})
  stage.classList.add('ready');window.__street=s
  // Свайп вбок ведёт к соседнему дому, вверх и вниз остаётся обычная прокрутка
  let x0=0,y0=0,id=null
  stage.addEventListener('pointerdown',e=>{if(e.pointerType!='mouse'&&e.isPrimary){id=e.pointerId;x0=e.clientX;y0=e.clientY}})
  stage.addEventListener('pointercancel',()=>id=null)
  stage.addEventListener('pointerup',e=>{if(e.pointerId!==id)return;id=null;const dx=e.clientX-x0,dy=e.clientY-y0
   if(Math.abs(dx)<44||Math.abs(dx)<Math.abs(dy)*1.4)return
   const now=dots.findIndex(d=>d.getAttribute('aria-current')=='true'),to=now+(dx<0?1:-1)
   if(to<0)scrollTo({top:0,behavior:calm?'auto':'smooth'});else if(to<dots.length)s.go(to)})
  dots.forEach((d,i)=>d.onclick=()=>s.go(i));$('.walkon').onclick=()=>s.go(0)
  $('a',cap).onclick=e=>{const u=e.currentTarget.getAttribute('href');if(e.metaKey||e.ctrlKey||e.shiftKey||u[0]=='#')return;e.preventDefault();s.enter(()=>location.href=u)}
 }).catch(e=>{console.warn(e);document.documentElement.classList.remove('gl')})
}
const street=$('.street'),arrows=[...document.querySelectorAll('[data-go]')]
arrows.forEach(b=>b.onclick=()=>street.scrollBy({left:b.dataset.go*$('.shop').offsetWidth,behavior:calm?'auto':'smooth'}))

// Появление разделов и счётчик цены
const seen=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;seen.unobserve(e.target);e.target.classList.add('seen')
 const n=$('[data-count]',e.target);if(n&&!calm){const to=+n.dataset.count,t0=performance.now();(function f(t){const k=Math.min(1,(t-t0)/1100);n.textContent=Math.round(to*(1.5-.5*(1-(1-k)**4)));if(k<1)requestAnimationFrame(f)})(t0)}}),{threshold:.25})
document.querySelectorAll('.rise').forEach(e=>seen.observe(e))

// Живая демонстрация автоматизации: ничего не уходит с этой страницы
const form=$('#demo'),phone=$('.phone ol'),sheet=$('.sheet tbody'),wire=$('.wire');let busy=false
const wait=t=>new Promise(r=>setTimeout(r,calm?0:t)),el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
form.onsubmit=async e=>{e.preventDefault();if(busy)return;busy=true
 const who=form.kto.value.trim().slice(0,40)||'Anna',what=form.co.value.slice(0,60),now=new Date().toLocaleTimeString('pl-PL',{hour:'2-digit',minute:'2-digit'})
 const b=$('button',form);b.textContent='Wysłane';wire.classList.remove('go');void wire.offsetWidth;wire.classList.add('go');await wait(750)
 const li=el('li');li.append(el('b','','Nowe zapytanie'),el('span','',who+': '+what),el('small','',now));phone.prepend(li);while(phone.children.length>3)phone.lastChild.remove();await wait(700)
 const tr=el('tr');[now,who,what,'oddzwonić'].forEach(x=>tr.append(el('td','',x)));sheet.prepend(tr);while(sheet.children.length>4)sheet.lastChild.remove();await wait(700)
 const r=el('li','reply');r.append(el('b','','Odpowiedź do klienta'),el('span','','Cześć '+who+', mamy Twoje zapytanie. Odezwiemy się dziś.'),el('small','',now));phone.prepend(r);while(phone.children.length>3)phone.lastChild.remove()
 $('#demostat').textContent='Zapytanie trafiło na telefon i do arkusza, a klient dostał odpowiedź.';await wait(500);b.textContent='Wyślij jeszcze raz';busy=false}

// Przy każdej witrynie dopiero z bliska pojawia się jej plakat i źródło filmu.
const films=new IntersectionObserver(entries=>{
 for(const {target,isIntersecting} of entries){
  if(!isIntersecting)continue
  films.unobserve(target)
  target.poster=target.dataset.poster
  target.preload="metadata"
  target.src=target.dataset.src
 }
},{rootMargin:'120px'})
document.querySelectorAll('#pracownie video').forEach(video=>films.observe(video))

const lesson=$('.lesson-player video')
const lessons=[...document.querySelectorAll('[data-lesson]')]
lessons.forEach(button=>button.addEventListener('click',()=>{
 if(button.getAttribute('aria-pressed')==='true')return
 const n=button.dataset.lesson
 lesson.pause()
 lesson.muted=true
 lesson.poster=lesson.dataset.poster='media/lekcja'+n+'.webp'
 lesson.src=lesson.dataset.src='media/lekcja'+n+'.mp4'
 lesson.setAttribute('aria-label','Lekcja '+n)
 lessons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)))
}))
