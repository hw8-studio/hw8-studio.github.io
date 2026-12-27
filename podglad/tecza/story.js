if(!checkDemo()) throw Error('Demo wygasło')
const $=q=>document.querySelector(q), canvas=$('canvas'),ctx=canvas.getContext('2d',{alpha:false})
canvas.style.background="center 36% / cover url("+poster.href+")"
const hall=$('iframe'),go=$('#go'),down=$('#down'),section=$('section')
const mobile=matchMedia('(max-aspect-ratio:4/5)'),reduce=matchMedia('(prefers-reduced-motion: reduce)')
// The manifest and the image directories switch together via podmien.sh.
const plan=framesData.H.plan,end=plan?.frames??688
const subtitles=['DH Tęcza, 4 kondygnacje w centrum Kielc','Osobny wjazd dla dostaw i transportu medycznego','rejestracja, punkt pobrań, apteka','gabinety specjalistów','diagnostyka i rehabilitacja','administracja']
const chapters=plan?plan.chapters.map(([a,b,title],i)=>
 [a,b+1,i?Math.round((a+b)/2):1,i?title:title+' możliwości',subtitles[i]]
):[
 [1,68,1,'3390 m² możliwości','DH Tęcza, 4 kondygnacje w centrum Kielc'],
 [68,180,115,'Logistyka od podwórza','Osobny wjazd dla dostaw i transportu medycznego'],
 [180,251,215,'Centrum medyczne'],
 [251,349,286,'Parter','rejestracja, punkt pobrań, apteka'],
 [349,436,373,'I piętro','gabinety specjalistów'],
 [436,523,460,'II piętro','diagnostyka i rehabilitacja'],
 [523,622,545,'III piętro','administracja'],
 [622,689,664,'Wejdź do środka']
]
const max=()=>document.documentElement.scrollHeight-innerHeight
function seek(t){scrollTo({top:(t-1)/(end-1)*max(),behavior:reduce.matches?'instant':'smooth'})}
const bars=chapters.map(([a,b,t,title])=>{
 const el=document.createElement('button');el.ariaLabel=title;el.onclick=()=>seek(t);$('nav').append(el);return el
})
let ready=false,pending=false,inside=false,failed=false,doorTimer
function enter(){
 if(failed)return
 if(!ready){pending=true;go.firstChild.nodeValue='Ładowanie… ';return}
 pending=false;inside=true;document.body.classList.add('inside');hall.contentDocument.documentElement.classList.remove('idle')
 $('main').inert=true;hall.inert=false;hall.contentWindow.focus()
}
window.returnToStory=()=>{
 inside=false;hall.inert=true;hall.contentDocument.documentElement.classList.add('idle');$('main').inert=false;document.body.classList.remove('inside')
 if(scrollY>=max()-2)scrollTo(0,max()*.965)
 window.focus()
}
window.hallReady=()=>{ready=true;hall.classList.add('ready');go.firstChild.nodeValue='Przejdź do spaceru ';if(pending)enter()}
window.hallError=()=>{failed=true;go.textContent='Spacer niedostępny · WebGL 2'}
go.onclick=enter
down.onclick=()=>chapter===7?enter():seek(chapters[chapter+1][2])
let source,cache,blobs,decoding,desired=0,painted=-1,revision=0
function decode(i){
 if(!blobs[i]||cache.has(i)||decoding.has(i)||decoding.size>=3)return
 const token=revision
 decoding.add(i)
 createImageBitmap(blobs[i]).then(img=>{
  if(token!==revision){img.close();return}
  cache.set(i,img)
  if(cache.size>(mobile.matches?9:18)){
   const far=[...cache.keys()].sort((a,b)=>Math.abs(a-desired)-Math.abs(b-desired)).pop()
   cache.get(far).close();cache.delete(far)
  }
  wake()
 }).catch(()=>{blobs[i]=null}).finally(()=>{if(token===revision)decoding.delete(i)})
}
async function load(){
 const token=++revision
 cache?.forEach(img=>img.close())
 source=framesData[mobile.matches?'V':'H'];cache=new Map;blobs=[];decoding=new Set;painted=-1
 const {times,dir}=source
 async function fetchFrame(i){
  try{
   const r=await fetch(dir+'/'+times[i]+'.webp',{mode:"no-cors",credentials:"include"})
   if(!r.ok)return
   const blob=await r.blob()
   if(token===revision){blobs[i]=blob;wake()}
  }catch{}
 }
 await fetchFrame(0)
 if(token!==revision)return
 decode(0)
 if(!hall.hasAttribute('src'))hall.src='hall/'
 for(const sparse of [true,false]){
  const queue=times.map((_,i)=>i).filter(i=>i&&(!(i%8)===sparse))
  await Promise.all(Array.from({length:5},async()=>{while(queue.length&&token===revision)await fetchFrame(queue.shift())}))
 }
}
const clamp=x=>Math.min(1,Math.max(0,x))
let chapter=-1,pos=1,target=1,v=0,last=0,raf=0
function wake(){if(!raf)raf=requestAnimationFrame(draw)}
function draw(now){
 raf=0
 const dt=Math.min(.04,(now-last)/1000);last=now
 const delta=pos-target,k=v+24*delta,f=Math.exp(-24*dt)
 pos=target+(delta+k*dt)*f;v=(v-24*k*dt)*f
 if(reduce.matches||Math.abs(pos-target)+Math.abs(v)<.025){pos=target;v=0}else wake()
 const t=reduce.matches?chapters.find(([,b])=>Math.round(pos)<b)[2]:pos
 const {times}=source,w=canvas.width,h=canvas.height
 const distance=i=>Math.abs(times[i]-t)
 desired=times.reduce((best,_,i)=>distance(i)<distance(best)?i:best,0)
 const near=times.map((_,i)=>i).filter(i=>blobs[i]).sort((a,b)=>distance(a)-distance(b))
 for(const i of near.slice(0,5))decode(i)
 const i=near.find(i=>cache.has(i))
 if(i===undefined)return
 const frame=times[i]
 const j=chapters.findIndex(([,b])=>frame<b),[a,b,,title,sub]=chapters[j]
 if(j!==chapter){
  chapter=j;const floor=/^(Parter|I{1,3} piętro)$/.test(title)
  document.body.classList.toggle('floors',floor)
  section.dataset.scene=floor?'floor':title==='Centrum medyczne'?2:j;$('h1').textContent=title;if(!j){const number=document.createElement('em');number.textContent='3390 m²';$('h1').replaceChildren(number,' możliwości')};$('p').textContent=sub||''
  $('small').textContent=floor?'Propozycja podziału funkcji, układ przykładowy':''
  down.lastChild.nodeValue=j===7?' Wejdź':' Przewiń'
 }
 const fadeFrames=Math.min(11,Math.floor((b-a)/4))
 const fade=reduce.matches?1:Math.min(j?clamp((frame-a+.5)/fadeFrames):1,j===7?1:clamp((b-frame-.5)/fadeFrames))
 section.style.opacity=fade;section.style.transform='translateY('+((1-fade)*(frame-a<fadeFrames?14:-14))+'px)'
 bars.forEach((bar,i)=>bar.style.setProperty('--progress',100*(i<j?1:i===j?Math.max(.09,(frame-a)/(b-a-1)):0)+'%'))
 if(target===end&&pos>end-2&&!inside&&!doorTimer&&(reduce.matches||frame===end)){
  doorTimer=setTimeout(()=>{if(target===end&&!inside)enter()},reduce.matches?0:160)
 }
 if(painted===i)return
 painted=i;canvas.style.background="none"
 const img=cache.get(i),s=mobile.matches&&source.draft?w/img.width:Math.max(w/img.width,h/img.height)
 const H=img.height*s,y=(h-H)*(mobile.matches?.36:.5)
 if(y>0){
  // Letterbox temporary renders without stretching the paving or sky.
  ctx.fillStyle='#283334'
  ctx.fillRect(0,0,w,h)
 }
 ctx.drawImage(img,(w-img.width*s)/2,y,img.width*s,H)
 canvas.dataset.frame=frame
}
function scrollStory(){
 target=1+(end-1)*clamp(scrollY/max());wake()
 if(scrollY>=max()-1){target=end;return}
 clearTimeout(doorTimer);doorTimer=null
 if(!inside&&pending){pending=false;go.firstChild.nodeValue='Przejdź do spaceru '}
}
function resize(){
 const d=Math.min(1.6,devicePixelRatio)
 canvas.width=innerWidth*d;canvas.height=innerHeight*d;painted=-1;scrollStory()
}
// Свайп вбок ведёт к соседней главе, вверх и вниз остаётся обычная прокрутка
let swipe
const film=$('main')
film.addEventListener('touchstart',e=>{const t=e.touches[0];swipe=e.touches.length===1?[t.clientX,t.clientY]:null},{passive:true})
film.addEventListener('touchcancel',()=>swipe=null,{passive:true})
film.addEventListener('touchend',e=>{
 if(!swipe||inside)return
 const t=e.changedTouches[0],dx=t.clientX-swipe[0],dy=t.clientY-swipe[1];swipe=null
 // При «Уменьшении движения» кадры не летят за пальцем, поэтому свайп вверх тоже сразу меняет главу
 const side=Math.abs(dx)>=Math.abs(dy)*1.4,d=side?dx:reduce.matches?dy:0
 if(Math.abs(d)<44)return
 const next=chapter+(d<0?1:-1)
 if(next>7)enter();else if(next>=0)seek(chapters[next][2])
},{passive:true})
mobile.onchange=load;reduce.onchange=wake;onresize=resize;onscroll=scrollStory
load();resize()
