import * as T from './three.module.min.js'


const world=new T.Scene,s=new T.Group,c=new T.PerspectiveCamera(64,1,.45,300),r=new T.WebGLRenderer({canvas:surface,antialias:matchMedia('(pointer: fine)').matches&&innerWidth>=900&&!new URLSearchParams(location.search).has('lite')})
document.body.prepend(r.domElement)
world.add(s);s.visible=false
world.add(new T.HemisphereLight(0xfff9ef,0xffebde,1.52))
let sun=new T.DirectionalLight(0xfff2d9,1.66)
sun.position.set(-6,8,5);world.add(sun)
let seed=123,rand=()=> (seed=seed*16807%2147483647)/2147483647
const loader=new T.TextureLoader()
const nextFrame=()=>new Promise(resolve=>requestAnimationFrame(resolve))
const meter=document.getElementById("meter")
let count=0
const advance=()=>meter.textContent=Math.floor(++count*100/20)+"%"
advance()
let resized=true
function resizeView(){
 const w=window.visualViewport?.width||innerWidth,h=window.visualViewport?.height||innerHeight
 document.documentElement.style.setProperty('--view-height',h+'px')
 c.aspect=w/h;c.fov=c.aspect<1?82:63;c.updateProjectionMatrix()
 r.setPixelRatio(Math.min(new URLSearchParams(location.search).has("lite")?1:1.6,devicePixelRatio,Math.sqrt((matchMedia('(pointer: fine)').matches&&w>=900&&!new URLSearchParams(location.search).has('lite')?2073600:780000)/w/h)))
 r.setSize(w,h);resized=true
}
window.visualViewport?.addEventListener('resize',resizeView)
onresize=resizeView;resizeView()

const fine=matchMedia('(pointer: fine)'), reduced=matchMedia('(prefers-reduced-motion: reduce)')
const locked=()=>document.pointerLockElement===surface
let fallback=false,edgeX=0,edgeY=0,rx=0,ry=0,hintTimer
function stopLook(){edgeX=edgeY=rx=ry=0}
function hint(){
 clearTimeout(hintTimer)
 mouseHint.textContent=locked()?'Mysz: rozglądanie · WASD: ruch · Esc: kursor':'Kliknij, aby się rozglądać'
 if(locked())hintTimer=setTimeout(()=>mouseHint.textContent='',3000)
}
function denied(){if(!locked()){fallback=true;hint()}}
function captureMouse(){
 if(!fine.matches||locked()||plan.open)return
 stopLook()
 try{surface.requestPointerLock()?.catch(denied)}catch{denied()}
}
function releaseMouse(){
 stopLook()
 if(locked())document.exitPointerLock()
}
document.addEventListener('pointerlockerror',denied)
document.addEventListener('pointerlockchange',()=>{
 stopLook()
 if(locked()){
  fallback=false
  if(plan.open||!fine.matches)return releaseMouse()
 }
 hint()
})
skipTour.addEventListener('click',captureMouse)
backBuilding.addEventListener('click',releaseMouse)
fine.addEventListener('change',releaseMouse)
window.addEventListener('blur',stopLook)
hint()
if(fine.matches)document.querySelector('footer span').textContent='M · Plan piętra　 B · Budynek　 E · Przejdź'
// The terrazzo atlas already includes diffuse light and contact shadows.
const floor=new T.MeshStandardMaterial({color:0,emissive:0xfaf9f7,roughness:.54})
const film={boundary:[],present:()=>r.render(world,c)}
world.background=new T.Color(0xd8dedb)
const walls=[...film.boundary],blocks=[]
function block(x,z,w,d,solid=false){
 const rect=[x,z,w,d];blocks.push(rect)
 if(solid)walls.push(rect)
}
for(const x of [-7.95,7.95])block(x,8,.1,16,true)
block(0,.05,16,.1,true)
block(-3.25,8,9.5,.16,true);block(6.25,8,3.5,.16,true)
for(const x of [1.5,4.5]){
 block(x,2.5,.15,5,true);block(x,7.25,.15,1.5,true)
 for(const z of [5,6.5])block(x,z,.226,.12,true)
 for(const z of [4.685,6.815])block(x+(x<3?-.146:.146),z,.055,.71,true)
}
block(-5.62,8.13,4.63,.09,true)
block(-1.55,10,5.3,1.09)
for(const x of [-2.8,-.52])block(x,8.91,.56,.52)
for(const [x,z] of [[-5.17,10],[5.5,9.25],[-3.94,1],[-6.9,1],[-7.22,15.04],[6.4,15.04]])block(x,z,.72,.72)
for(const z of [11.65,12.68,13.71])block(-5.4,z,.88,.88)
for(const x of [5.7,6.75])block(x,11.3,.88,.88)
for(const x of [-4.28,6.4])block(x,12.95,1,1)
block(1.53,15.51,.4,.4);block(0,16,16,.12,true);block(-6.92,9.15,.54,.54)
for(const x of [-1,6.3]){
 block(x,2.6,2.36,.86);block(x,.41,2.72,.66)
 block(x+.86,1.86,.42,.42);block(x<0?-2.91:7.66,2.4,.16,2)
 block(x-1.28,1.32,.37,.37)
}
for(const [x,z] of [[-5,3],[6.55,7.36]]){
 block(x,z,1.92,.84);block(x,z-.99,.64,.64)
}
meter.textContent='55%'
let pts=[['Wejście',0,14.95,.28],['Rejestracja',1.42,12.33,.79],['Poczekalnia',-5.64,10.94,2.38],['Korytarz',3,8.98,0],['Gabinet 01',.65,5.75,.65],['Gabinet 02',5.61,5.78,-.31]]
let yaw=0,pitch=0,dirty=true,keys={},dx=0,dz=0,p=c.position
function jump(i){stopLook();spot.selectedIndex=(i+6)%6;let [,x,z,a]=pts[spot.selectedIndex];p.set(x,1.6,z);yaw=a;pitch=i===2?-.23:-.085;dirty=true;plan.close()}
pts.forEach(([name,x,z],i)=>{
spot.add(new Option('0'+(i+1)+'   '+name,i))
let b=document.createElement('button');b.textContent=name;let [u,v]=[[50,93],[37,56],[28,71],[69,36],[29,23],[87,23]][i]
b.style.left=u+'%';b.style.top=v+'%'
b.onclick=()=>jump(i);document.querySelector('article').append(b)})
prev.onclick=()=>jump(spot.selectedIndex-1);next.onclick=()=>jump(spot.selectedIndex+1);spot.onchange=()=>jump(+spot.value)
onkeydown=e=>keys[e.code]=1;onkeyup=e=>keys[e.code]=0;onblur=()=>{keys={}}
const walking=()=>fine.matches&&!film.active&&!plan.open
function look(x,y){
 rx+=x*.002;ry+=y*.002
}
function rotate(dt){
 const f=reduced.matches?1:1-Math.exp(-dt/.022)
 yaw-=rx*f+edgeX*dt*1.35
 pitch=T.MathUtils.clamp(pitch-ry*f-edgeY*dt*.85,-1,1)
 rx*=1-f;ry*=1-f
 if(Math.abs(rx)+Math.abs(ry)<.00001)rx=ry=0
 dirty=true
}
const edge=t=>Math.sign(t)*Math.max(0,(Math.abs(t)-.76)/.24)**2
surface.addEventListener('pointermove',e=>{
 if(!walking())return
 if(locked()){
  const samples=e.getCoalescedEvents?.()
  for(const sample of samples?.length?samples:[e]){
   const {movementX:x,movementY:y}=sample
   if(Math.abs(x)<=150&&Math.abs(y)<=150)look(x,y)
  }
 }else if(fallback&&!e.buttons){
  edgeX=edge(2*e.clientX/innerWidth-1)
  edgeY=edge(2*e.clientY/innerHeight-1)
 }
})
surface.addEventListener('mouseleave',()=>{edgeX=edgeY=0})
// Intersect the centre ray with door openings and visible navigation points.
function target(){
 const u=-Math.sin(yaw),v=-Math.cos(yaw),slope=Math.tan(pitch)
 let best=6,index=-1
 for(const [x,z,w,d] of walls){
  const a=(x-p.x)/(u||1e-9),b=(z-p.z)/(v||1e-9)
  const h=w/2/Math.abs(u||1e-9),k=d/2/Math.abs(v||1e-9)
  const near=Math.max(a-h,b-k)
  if(near>0&&near<=Math.min(a+h,b+k))best=Math.min(best,near)
 }
 for(const [x,i] of [[1.5,4],[4.5,5]]){
  const t=(x-p.x)/u,y=1.6+t*slope
  if(t>0&&t<best&&Math.abs(p.z+t*v-5.75)<.71&&y>0&&y<2.45){
   best=t;index=(i===4?u<0:u>0)?i:3
  }
 }
 pts.forEach(([,x,z],i)=>{
  const a=x-p.x,b=z-p.z,t=a*u+b*v
  if(t>.85&&t<best&&Math.abs(a*v-b*u)<.48&&Math.abs(t*slope+.35)<.75){
   index=i;best=t
  }
 })
 return index
}
function interact(){
 const i=target()
 if(i>=0)jump(i)
}
let dragged=false
surface.addEventListener('click',()=>{
 if(!walking()||dragged)return
 if(locked())interact()
 else{
  if(fallback)interact()
  captureMouse()
 }
})
function openPlan(){
 keys={};releaseMouse();plan.showModal()
}
if(fine.matches)document.querySelector('[onclick="plan.showModal()"]').onclick=openPlan
plan.addEventListener('close',hint)
window.addEventListener('keydown',e=>{
 if(!fine.matches||film.active||e.repeat||e.ctrlKey||e.altKey||e.metaKey)return
 if(e.code==='KeyM')plan.open?plan.close():openPlan()
 if(e.code==='KeyB'){plan.close();backBuilding.click()}
 if(e.code==='KeyE'&&!plan.open)interact()
})
for(let el of [stick,r.domElement]){
let a,b,active=null
for(const type of ['touchstart','touchmove'])
 el.addEventListener(type,e=>e.preventDefault(),{passive:false})
el.onpointerdown=e=>{
 if(el===surface&&fine.matches){
  dragged=false;edgeX=edgeY=0
  if(locked())return
 }
 if(active!==null)return
 if(el!==stick && e.pointerType==='touch' && (e.clientX<24 || e.clientX>el.clientWidth-24))return
 el.setPointerCapture(e.pointerId);active=e.pointerId;a=e.clientX;b=e.clientY
}
el.onpointermove=e=>{if(active!==e.pointerId || !el.hasPointerCapture(active))return
let x=e.clientX-a,y=e.clientY-b
if(el===stick){let l=Math.max(32,Math.hypot(x,y));dx=x/l;dz=y/l;stick.firstChild.style.transform='translate('+dx*30+'px,'+dz*30+'px)'}
else if(fine.matches&&e.pointerType==='mouse'){
 if(Math.hypot(x,y)>3||dragged){dragged=true;look(x,y);a+=x;b+=y}
}
else{yaw-=x*.004;pitch=T.MathUtils.clamp(pitch-y*.004,-1,1);a+=x;b+=y;dirty=true}}
function reset(){
 active=null
 if(el===stick){dx=dz=0;stick.firstChild.style.transform=''}
}
el.onpointerup=el.onpointercancel=el.onlostpointercapture=e=>{if(active===e.pointerId)reset()}
window.addEventListener('blur',reset)
document.addEventListener('visibilitychange',()=>{if(document.hidden){keys={};reset()}})
}
function clear(x,z){return Math.abs(x)<8&&z>0&&z<16.2&&!film.boundary.some(rect=>nearBlock(rect,x,z))&&!blocks.some(rect=>nearBlock(rect,x,z))}
function nearBlock(rect,x,z){
 const [a,b,w,d]=rect
 return Math.hypot(Math.max(0,Math.abs(x-a)-w/2),Math.max(0,Math.abs(z-b)-d/2))<(walls.includes(rect)?.35:.24)
}
const daylight=new T.PointLight(0xfff9ed,3,8);daylight.position.set(0,2.8,15.4);world.add(daylight)
for(let [x,z] of [[-1.6,9.5],[3,4],[-3,3],[6,3]]){let lamp=new T.PointLight(0xfff4dd,5,6);lamp.position.set(x,3.32,z);world.add(lamp)}
let last=0
function frame(t){
requestAnimationFrame(frame);let dt=Math.min(.06,(t-last)/1000);last=t
if(plan.open)return
if(rx||ry||edgeX||edgeY)rotate(dt)
if(resized){dirty=true;resized=false}
let k=a=>keys[a]||0,u=dx+k('KeyD')-k('KeyA'),v=dz+k('KeyS')-k('KeyW')+k('ArrowDown')-k('ArrowUp'),turn=k('ArrowLeft')-k('ArrowRight')
if(u||v||turn){yaw+=turn*dt*1.6;let a=Math.cos(yaw)*dt*2,b=Math.sin(yaw)*dt*2,x=p.x+a*u+b*v,z=p.z+a*v-b*u
if(clear(x,p.z))p.x=x;if(clear(p.x,z))p.z=z;dirty=true}
if(dirty){
 if(fine.matches){
  const i=target(),label=i<0?'':'E · '+pts[i][0]
  if(useHint.textContent!==label)useHint.textContent=label
 }
 let {x,z}=p
 spot.selectedIndex=z<8?(x<1.5?4:x>4.5?5:3):Math.abs(x)>4.4?2:z>13.6?0:x>1.8&&x<4.5&&z<11.8?3:1
 c.rotation.set(pitch,yaw,0,'YXZ');film.present();here.setAttribute('cx',p.x+8);here.setAttribute('cy',p.z);dirty=false}}

await (await import('./hall.js')).hall(s)
meter.textContent='90%'

s.visible=true;jump(0)
window.state=()=>[p.x,p.z,yaw,r.info.render.calls];
backBuilding.onclick=()=>{keys={};dx=dz=0;parent.returnToStory?.()}
requestAnimationFrame(t=>{
 frame(t)
 requestAnimationFrame(()=>parent.hallReady?.())
 stillFrame.remove()
 skipTour.disabled=false
 splash.classList.add('open')
 setTimeout(()=>splash.remove(),1000)
})
