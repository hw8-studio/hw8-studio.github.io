import * as T from './three.module.min.js'
import {RoundedBoxGeometry} from './round.js'
const s=new T.Scene,c=new T.PerspectiveCamera(64,1,.04,90),r=new T.WebGLRenderer({canvas:surface,antialias:true})
document.body.prepend(r.domElement)
s.background=new T.Color(0xfffbee)
s.add(new T.HemisphereLight(0xfff9ef,0xffebde,1.52))
let sun=new T.DirectionalLight(0xfff2d9,1.66)
sun.position.set(-6,8,5);s.add(sun)
let seed=123,rand=()=> (seed=seed*16807%2147483647)/2147483647
const loader=new T.TextureLoader()
const nextFrame=()=>new Promise(resolve=>requestAnimationFrame(resolve))
let count=0
const advance=()=>meter.textContent=Math.floor(++count*100/19)+"%"
advance()
const [oak,stone,roof,plaster,jade,wood,park,...labels]=await Promise.all(
 ['0','floor','roof','wall','jade','wood','park','door1','door2','4','5','6','9'].map(async name=>{
 let t=await loader.loadAsync('./maps/'+name+'.webp')
 t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;advance();return t
 }))
let blocks=[],groups=new Map(),cube=new T.BoxGeometry(),cyl=new T.CylinderGeometry(.5,.5,1,32),leaf=new T.SphereGeometry(.5,10,8)
const white=0xf5f2e9,green=0x155752,ink=0x253938,brass=0xb48b51,seat=0x79a59a
function obj(x,y,z,w,h,d,m,geo=cube,ry=0,rz=0){
let key=geo.uuid+String(m.uuid||m)
if(!groups.has(key))groups.set(key,[geo,m.isMaterial?m:new T.MeshStandardMaterial(m.isTexture?{map:m}:{color:m}),[]])
let o=new T.Object3D;o.position.set(x,y,z);o.scale.set(w,h,d);o.rotation.set(0,ry,rz);o.updateMatrix();groups.get(key)[2].push(o.matrix)}
function soft(x,y,z,w,h,d,m,b=.06){obj(x,y,z,1,1,1,m,new RoundedBoxGeometry(w,h,d,2,b))}

function block(x,z,w,d){blocks.push([x,z,w,d])}
function wall(x,z,w,d,m=white,h=3.6){obj(x,h/2,z,w,h,d,h<3?m:m===white?plaster:m===green?jade:m===oak?wood:m);block(x,z,w,d)}
function sign(x,y,z,w,h,label,color='#fffaf0',bg='',rot=0){
let t=labels.shift()
let a=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t,transparent:true}));a.position.set(x,y,z);a.rotation.y=rot;s.add(a)}
for(const texture of [oak,stone,roof,plaster,jade,wood,park,...labels]){r.initTexture(texture);await nextFrame()}
advance()
obj(0,-.05,8,16,.1,16,new T.MeshBasicMaterial({map:stone}))
obj(0,3.65,8,16,.1,16,new T.MeshBasicMaterial({map:roof}))
let lit=new T.MeshBasicMaterial({color:0xfffdf1})
for(let x=-7;x<=7;x+=2)for(let z=1;z<16;z+=3){
obj(x,3.594,z,.22,.02,.22,ink,cyl);obj(x,3.58,z,.19,.02,.19,lit,cyl)}
for(let x of [-7.95,7.95])wall(x,8,.1,16)
wall(0,.05,16,.1)
wall(-3.25,8,9.5,.16,green);wall(6.25,8,3.5,.16,oak)
for(let x of [1.5,4.5]){
wall(x,2.5,.15,5);wall(x,7.25,.15,1.5)
obj(x,3.05,5.75,.16,1.1,1.5,oak)
for(let z of [5,6.5])obj(x,1.25,z,.2,2.5,.08,oak)
let dir=x===1.5?1:-1
sign(x+dir*.09,1.65,4.06,1.65,.36,dir===1?'Gabinet 01':'Gabinet 02','#ffffff','#185851',dir*Math.PI/2)
obj(x+dir*.08,.92,2.5,.05,.13,5,oak)}
sign(3,1.8,.11,2,.48,'01   +   02','#195852')
sign(6.25,1.85,8.1,2.45,.36,'←  Gabinety  01 – 02','#213735')
for(let i=0;i<49;i++)obj(-7.9+i*.095,1.8,8.12,.062,3.6,.09,oak)
sign(-1.25,2.02,8.1,3.25,.55,'Rejestracja')
for(let a of [.16,.55])obj(-1.25,2.76,8.12,a,a===.16?.55:.16,.05,lit)
block(-1.55,10,5.3,1)
soft(-1.55,.55,10,5.2,1.04,.92,oak,.14)
for(let i=0;i<78;i++)if(-4+i*.063 < -1.67 || -4+i*.063 > .71)obj(-4+i*.063,.55,10.46,.032,.92,.035,oak)
soft(-1.55,1.09,10,5.32,.095,1.04,white)
soft(-.48,.61,10.52,2.4,1.04,.14,white)
function monitor(x,z){
obj(x,1.22,z,.06,.36,.06,ink);soft(x,1.39,z,.62,.37,.056,ink,.02);obj(x,1.39,z+.03,.07,.07,.01,brass,cyl)}
monitor(-.52,9.8);monitor(-2.8,9.8)
for(let x of [-3.15,.22]){
obj(x,3.36,10,.014,.48,.014,ink,cyl)
let a=new T.Mesh(new T.TorusGeometry(.68,.035,10,60),lit);a.position.set(x,3.09,10);a.rotation.x=Math.PI/2;s.add(a)
let rim=new T.Mesh(new T.TorusGeometry(.68,.038,12,72),new T.MeshStandardMaterial({color:brass}));rim.position.set(x,3.14,10);rim.rotation.x=Math.PI/2;s.add(rim)}
advance();await nextFrame()
function plant(x,z,k=1){
block(x,z,.55*k,.55*k);obj(x,.3*k,z,.57*k,.6*k,.57*k,white,cyl);obj(x,.61*k,z,.51*k,.02,.51*k,ink,cyl)
for(let i=0;i<46;i++){let a=rand()*6.28,b=rand()*1.25,h=k*(.55+rand()*.84)
obj(x+Math.cos(a)*b*.31*k,.6*k+h*.42,z-Math.sin(a)*b*.31*k,.18*k,h,.07*k,[0x285846,0x598053,0x839c52][i%3],leaf,a,-b*.69)}}
plant(-4.75,10,1.23);plant(5,9);plant(1,1);plant(7.3,1)
for(let x of [-5,5]){
wall(x,12.7,.58,.58,0x59817a)
obj(x,.45,12.7,.6,.9,.6,oak);obj(x,.92,12.7,.61,.035,.61,brass)}
function chair(x,z,m){
block(x,z,.76,.76)
for(let a of [-.3,.3])for(let b of [-.26,.26])obj(x+a,.2,z+b,.046,.4,.046,ink,cyl)
soft(x,.45,z,.84,.21,.78,m,.095);soft(x,.77,z-.34,.85,.66,.2,m,.095)
for(let a of [-.38,.38])soft(x+a,.62,z,.12,.34,.7,m)}
for(let z of [11.65,12.68,13.71]){let x=-7.26,m=z===12.68?0xd48958:seat;block(x,z,.8,.86);soft(x,.45,z,.78,.21,.84,m,.09);soft(x-.34,.77,z,.2,.66,.85,m,.095);for(let a of [-1,1]){soft(x,.62,z+a*.38,.7,.34,.12,m);for(let b of [-.26,.26])obj(x+b,.2,z+a*.3,.046,.4,.046,ink,cyl)}}
for(let x of [5.7,6.75])chair(x,11.3,x===-6?0xd48958:seat)
for(let x of [-6.15,6.4]){
block(x,12.95,1,1);obj(x,.24,12.95,.36,.48,.36,oak,cyl);obj(x,.5,12.95,1,.07,1,white,cyl)
obj(x,.55,12.95,.32,.035,.23,green,cube,.35);plant(x<0?-7.22:x,15.25)}
for(let x of [-1,6.3]){
await nextFrame()
block(x,2.6,2.36,.86);soft(x,.45,2.6,1.85,.76,.64,white)
await nextFrame()
soft(x,.89,2.6,2.3,.18,.84,seat)
soft(x+.78,1.03,2.6,.61,.17,.7,white)
wall(x,.38,2.65,.53,oak,.85);obj(x,.88,.38,2.72,.07,.59,white)
for(let a of [-.9,0,.9]){obj(x+a,1.95,.3,.88,.96,.42,white);obj(x+a,1.49,.52,.32,.028,.04,ink)}
// Inset basin, mixer and pharmacy cabinet
let a=x-.68
soft(a,.934,.42,.76,.062,.46,white,.03)
soft(a,.965,.42,.61,.018,.34,0x829c99,.008)
obj(a,.973,.45,.06,.008,.06,ink,cyl)
obj(a,1.08,.22,.036,.31,.036,ink,cyl)
obj(a,1.22,.32,.036,.034,.23,ink)
obj(a,1.19,.42,.036,.08,.036,ink,cyl)
for(let w of [.065,.29])obj(x,1.97,.519,w,w<.1?.29:.065,.012,green)
for(let i=0;i<6;i++){
 let xx=x+.33+i*.126
 obj(xx,1.015,.39,.093,.19,.093,i%2?white:0xb27548,cyl)
 obj(xx,1.12,.39,.071,.04,.071,green,cyl)
}
// Examination light with articulated arm
let l=x+.96
obj(l,.046,1.86,.42,.09,.42,ink,cyl);block(l,1.86,.42,.42)
obj(l,.93,1.86,.048,1.8,.048,ink,cyl)
obj(l-.27,2.04,1.86,.055,.74,.055,white,cube,0,.84)
for(let [xx,y] of [[l,1.8],[l-.54,2.28]])obj(xx,y,1.86,.12,.12,.12,ink,leaf)
obj(l-.54,2.28,2.22,.06,.06,.74,ink)
obj(l-.54,2.18,2.58,.05,.22,.05,ink,cyl)
obj(l-.54,2.05,2.58,.52,.14,.52,white,cyl,0,.4)
obj(l-.51,1.98,2.58,.46,.03,.46,lit,cyl,0,.4)
// Privacy curtain
let q=x<0?-2.91:7.69
block(q,2.4,.16,2)
for(let z of [1.4,3.4]){
 obj(q,1,z,.037,2,.037,ink,cyl);obj(q,.08,z,.4,.06,.08,ink)}
obj(q,2,2.4,.04,.04,2.06,ink)
for(let i=0;i<32;i++)obj(q+.024*(i%2),1.13,1.43+i*.062,.068,1.69,.085,i%2?0xaac7bc:0xc2d7cd,cyl)
}
for(let [x,z] of [[-5,3],[6.55,7.36]]){
wall(x,z,1.85,.78,oak,.74);soft(x,.76,z,1.92,.055,.84,white,.02)
obj(x,.98,z,.05,.38,.06,ink);soft(x,1.18,z,.64,.39,.06,ink,.02)
obj(x,1.18,z-.032,.6,.35,.01,0x88afbc);obj(x,.8,z-.28,.48,.025,.15,ink)
let a=z-.99
block(x,a,.64,.64)
obj(x,.26,a,.07,.45,.07,ink,cyl)
for(let i=0;i<3;i++)obj(x,.08,a,.68,.052,.054,ink,cube,i*Math.PI/3)
soft(x,.51,a,.59,.13,.56,green)
soft(x,.8,a-.24,.57,.67,.11,green)
}
for(let x=-8;x<=8;x+=1.6)obj(x,1.8,15.94,.075,3.6,.1,ink)
for(let y of [.12,2.78,3.54])obj(0,y,15.94,16,.08,.09,ink)
sign(0,3.12,15.86,2,.42,'Wejście','#fff','#155752',Math.PI)
advance();await nextFrame()
const garden=new T.Mesh(new T.PlaneGeometry(64,16),new T.MeshBasicMaterial({map:park}))
garden.position.set(0,2.1,25);garden.rotation.y=Math.PI;s.add(garden)
obj(0,-.08,20,45,.12,10,new T.MeshBasicMaterial({color:0xd9d8c8}))
const glass=new T.MeshBasicMaterial({color:0xb4e3e1,transparent:true,opacity:.16,depthWrite:false})
obj(0,1.8,15.95,16,3.6,.012,glass)
for(let x=-7.2;x<8;x+=1.6){
 obj(x,1,15.88,1.55,.026,.026,brass)
 obj(x,1.44,15.885,1.55,.075,.01,new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.38}))
}
for(let [geo,m,arr] of groups.values()){let mesh=new T.InstancedMesh(geo,m,arr.length);arr.forEach((v,i)=>mesh.setMatrixAt(i,v));s.add(mesh)}
advance();await nextFrame()
let pts=[['Wejście',0,14.95,.28],['Rejestracja',1.42,12.33,.79],['Poczekalnia',-5.64,10.94,2.38],['Korytarz',3,10.5,0],['Gabinet 01',.65,5.75,.65],['Gabinet 02',5.06,5.96,-.24]]
let yaw=0,pitch=0,dirty=true,keys={},dx=0,dz=0,p=c.position
function jump(i){spot.selectedIndex=(i+6)%6;let [,x,z,a]=pts[spot.selectedIndex];p.set(x,1.58,z);yaw=a;pitch=i===2?-.23:-.085;dirty=true;plan.close()}
pts.forEach(([name,x,z],i)=>{
spot.add(new Option('0'+(i+1)+'   '+name,i))
let b=document.createElement('button');b.textContent=name;let [u,v]=[[50,93],[37,56],[28,71],[69,36],[29,23],[87,23]][i]
b.style.left=u+'%';b.style.top=v+'%'
b.onclick=()=>jump(i);document.querySelector('article').append(b)})
prev.onclick=()=>jump(spot.selectedIndex-1);next.onclick=()=>jump(spot.selectedIndex+1);spot.onchange=()=>jump(+spot.value);jump(0)
function resizeView(){
 const w=window.visualViewport?.width||innerWidth,h=window.visualViewport?.height||innerHeight
 document.documentElement.style.setProperty('--view-height',h+'px')
 c.aspect=w/h;c.fov=c.aspect<1?82:63;c.updateProjectionMatrix()
 r.setPixelRatio(Math.min(1.6,devicePixelRatio,Math.sqrt(2100000/w/h)))
 r.setSize(w,h);dirty=true
}
window.visualViewport?.addEventListener('resize',resizeView)
onresize=resizeView;resizeView()
onkeydown=e=>keys[e.code]=1;onkeyup=e=>keys[e.code]=0;onblur=()=>{keys={}}
for(let el of [stick,r.domElement]){
let a,b,active=null
for(const type of ['touchstart','touchmove'])
 el.addEventListener(type,e=>e.preventDefault(),{passive:false})
el.onpointerdown=e=>{
 if(active!==null)return
 if(el!==stick && e.pointerType==='touch' && (e.clientX<24 || e.clientX>el.clientWidth-24))return
 el.setPointerCapture(e.pointerId);active=e.pointerId;a=e.clientX;b=e.clientY
}
el.onpointermove=e=>{if(active!==e.pointerId || !el.hasPointerCapture(active))return
let x=e.clientX-a,y=e.clientY-b
if(el===stick){let l=Math.max(32,Math.hypot(x,y));dx=x/l;dz=y/l;stick.firstChild.style.transform='translate('+dx*30+'px,'+dz*30+'px)'}
else{yaw-=x*.004;pitch=T.MathUtils.clamp(pitch-y*.004,-1,1);a+=x;b+=y;dirty=true}}
function reset(){
 active=null
 if(el===stick){dx=dz=0;stick.firstChild.style.transform=''}
}
el.onpointerup=el.onpointercancel=el.onlostpointercapture=e=>{if(active===e.pointerId)reset()}
window.addEventListener('blur',reset)
document.addEventListener('visibilitychange',()=>{if(document.hidden){keys={};reset()}})
}
function clear(x,z){return Math.abs(x)<7.62&&z>.38&&z<15.68&&!blocks.some(([a,b,w,d])=>Math.abs(x-a)<w/2+.24&&Math.abs(z-b)<d/2+.24)}
for(let [x,z] of [[-1.6,9.5],[3,4],[-3,3],[6,3]]){let lamp=new T.PointLight(0xfff4dd,5,6);lamp.position.set(x,3.32,z);s.add(lamp)}
let last=0
function frame(t){
requestAnimationFrame(frame);let dt=Math.min(.06,(t-last)/1000);last=t
if(plan.open)return
let k=a=>keys[a]||0,u=dx+k('KeyD')-k('KeyA'),v=dz+k('KeyS')-k('KeyW')+k('ArrowDown')-k('ArrowUp'),turn=k('ArrowLeft')-k('ArrowRight')
if(u||v||turn){yaw+=turn*dt*1.6;let a=Math.cos(yaw)*dt*2,b=Math.sin(yaw)*dt*2,x=p.x+a*u+b*v,z=p.z+a*v-b*u
if(clear(x,p.z))p.x=x;if(clear(p.x,z))p.z=z;dirty=true}
if(dirty){c.rotation.set(pitch,yaw,0,'YXZ');r.render(s,c);here.setAttribute('cx',p.x+8);here.setAttribute('cy',p.z);dirty=false}}
window.state=()=>[p.x,p.z,yaw,r.info.render.calls];frame(0);const gl=r.getContext(),sync=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0);gl.flush()
while(sync && gl.clientWaitSync(sync,0,0)===gl.TIMEOUT_EXPIRED)await nextFrame()
gl.deleteSync(sync);advance();await nextFrame()
splash.classList.add("open")
splash.addEventListener("transitionend",e=>{if(e.target===splash||e.target.classList.contains("door"))splash.remove()})
setTimeout(()=>splash.remove(),1050)
