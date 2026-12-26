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
const advance=()=>meter.textContent=Math.floor(++count*100/20)+"%"
advance()
const [oak,stone,roof,plaster,jade,wood,park,exitMap,...labels]=await Promise.all(
 ['0','floor','roof','wall','jade','wood','park','exit','door1','door2','4','5','6','9'].map(async name=>{
 let t=await loader.loadAsync('./maps/'+name+'.webp')
 t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;advance();return t
 }))
let walls=[],plants=[],blocks=[],groups=new Map(),cube=new T.BoxGeometry(),cyl=new T.CylinderGeometry(.5,.5,1,32),leaf=new T.SphereGeometry(.5,10,8)
const white=0xf5f2e9,green=0x155752,ink=0x253938,brass=0xb48b51,seat=0x79a59a
function obj(x,y,z,w,h,d,m,geo=cube,ry=0,rz=0){
let key=geo.uuid+String(m.uuid||m)
if(!groups.has(key))groups.set(key,[geo,m.isMaterial?m:new T.MeshStandardMaterial(m.isTexture?{map:m}:{color:m}),[]])
let o=new T.Object3D;o.position.set(x,y,z);o.scale.set(w,h,d);o.rotation.set(0,ry,rz);o.updateMatrix();groups.get(key)[2].push(o.matrix)}
const shapes=new Map()
function soft(x,y,z,w,h,d,m,b=.06,angle=0){
 let key=[w,h,d,b].join()
 if(!shapes.has(key))shapes.set(key,new RoundedBoxGeometry(w,h,d,2,b))
 obj(x,y,z,1,1,1,m,shapes.get(key),angle)
}

function block(x,z,w,d){blocks.push([x,z,w,d])}
function wall(x,z,w,d,m=white,h=3.6){obj(x,h/2,z,w,h,d,h<3?m:m===white?plaster:m===green?jade:m===oak?wood:m);block(x,z,w,d)
if(h>3){
 walls.push(blocks.at(-1))
 for(let [y,t] of [[.055,.11],[3.57,.06]])obj(x,y,z,w+.032,t,d+.032,0xcac5b9)
}}
function sign(x,y,z,w,h,label,color='#fffaf0',bg='',rot=0){
let t=labels.shift()
let a=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t,transparent:true}));a.position.set(x,y,z);a.rotation.y=rot;s.add(a)}
for(const texture of [oak,stone,roof,plaster,jade,wood,park,exitMap,...labels]){r.initTexture(texture);await nextFrame()}
advance()
obj(0,-.05,8,16,.1,16,new T.MeshBasicMaterial({map:stone}))
obj(0,3.65,8,16,.1,16,new T.MeshBasicMaterial({map:roof}))
let lit=new T.MeshBasicMaterial({color:0xfffdf1})
for(let x=-7;x<=7;x+=2)for(let z=1;z<16;z+=3){
obj(x,3.594,z,.22,.02,.22,ink,cyl);obj(x,3.58,z,.19,.02,.19,lit,cyl)}
for(let x of [-7.95,7.95])wall(x,8,.1,16)
wall(0,.05,16,.1)
wall(-3.25,8,9.5,.16,green);wall(6.25,8,3.5,.16,oak)
const lintel=new T.BoxGeometry().rotateX(Math.PI/2)
for(let x of [1.5,4.5]){
// One extrusion per partition, with continuous plaster coordinates on both faces.
for(const [z,d] of [[2.5,5],[7.25,1.5]]){
 block(x,z,.15,d);walls.push(blocks.at(-1))
 obj(x,.055,z,.182,.11,d,0xcac5b9)
}
const profile=new T.Shape()
profile.moveTo(0,0)
for(const [u,v] of [[5,0],[5,2.5],[6.5,2.5],[6.5,0],[8,0],[8,3.6],[0,3.6]])profile.lineTo(u,v)
const partition=new T.ExtrudeGeometry(profile,{depth:.15,bevelEnabled:false})
const {position,uv}=partition.attributes
for(let i=0;i<position.count;i++)uv.setXY(i,position.getX(i)/8,position.getY(i)/3.6)
obj(x+.075,0,0,1,1,1,plaster,partition,-Math.PI/2)
obj(x,3.57,4,.182,.06,8,0xcac5b9)
let dir=x===1.5?1:-1

for(let side of [-1,1]){
 let a=x+side*.094
 for(let z of [4.99,6.51])obj(a,1.25,z,.038,2.5,.1,oak)
 obj(a,2.55,5.75,.1,1.62,.038,oak,cube,Math.PI/2,Math.PI/2)
 obj(a+side*.008,1.24,6.78,.044,.138,.106,white)
 obj(a+side*.041,1.24,6.78,.012,.09,.07,0xd3cfc5)
}
for(let z of [5.02,6.48])obj(x,1.23,z,.15,2.46,.04,oak)
obj(x,2.48,5.75,.15,.04,1.5,oak,lintel)
// Two sliding panels parked along the room wall
for(let side of [-1,1]){
 let a=x-dir*.146,z=5.75+side*1.065
 obj(a,1.235,z,.055,2.43,.71,oak);block(a,z,.055,.71)
 obj(a-dir*.037,1.25,z,.009,2.14,.55,white)
 for(let y of [.24,1.23,2.25])obj(a-dir*.04,y,z+side*.33,.024,.1,.036,brass,cyl)
 obj(a-dir*.065,1.16,z-side*.24,.038,.36,.038,ink,cyl)
 for(let y of [1,1.32])obj(a-dir*.04,y,z-side*.24,.06,.025,.025,ink)
}
obj(x-dir*.17,2.49,5.75,.088,.08,2.9,ink)
sign(x+dir*.09,1.65,4.06,1.65,.36,dir===1?'Gabinet 01':'Gabinet 02','#ffffff','#185851',dir*Math.PI/2)
obj(x+dir*.08,.92,2.5,.05,.13,5,oak)}
sign(3,1.8,.11,2,.48,'01   +   02','#195852')
sign(6.25,1.85,8.115,2.45,.36,'←  Gabinety  01 – 02','#213735')
// The solid partition completely occludes the battens from the exam room.
const battens=new T.InstancedMesh(new T.BoxGeometry(.062,3.6,.09),new T.MeshStandardMaterial({map:oak}),49)
for(let i=0;i<49;i++)battens.setMatrixAt(i,new T.Matrix4().makeTranslation(-7.9+i*.095,1.8,8.13))
s.add(battens)
s.onBeforeRender=(_,scene,camera)=>{battens.visible=camera.position.z>=8||camera.position.x>1.5}
sign(-1.25,2.02,8.115,3.25,.55,'Rejestracja')
for(let a of [.16,.55])obj(-1.25,2.76,8.12,a,a===.16?.55:.16,.05,lit)
block(-1.55,10,5.3,1)
obj(-1.55,.0675,9.985,5.21,.135,1.01,ink)
obj(-1.55,.158,10.46,5.2,.056,.052,oak)
obj(-1.55,.59,10.36,5.2,.92,.16,oak)
for(let x of [-4.09,.99])obj(x,.59,9.875,.12,.92,.79,oak)
for(let i=0;i<80;i++){
 let x=-4.115+i*.065
 if(x< -1.705||x>.745)obj(x,.59,10.46,.032,.92,.04,oak)
}
obj(-.48,.59,10.46,2.4,.92,.04,white)
soft(-1.55,1.09,10,5.24,.08,1,white,.012)
function monitor(x,z){
obj(x,1.22,z,.06,.36,.06,ink);soft(x,1.39,z,.62,.37,.056,ink,.02);obj(x,1.39,z+.03,.07,.07,.01,brass,cyl)}
monitor(-.52,9.8);monitor(-2.8,9.8)
for(let x of [-3.15,.22]){
obj(x,3.36,10,.014,.48,.014,ink,cyl)
let a=new T.Mesh(new T.TorusGeometry(.68,.035,10,60),lit);a.position.set(x,3.09,10);a.rotation.x=Math.PI/2;s.add(a)
let rim=new T.Mesh(new T.TorusGeometry(.68,.038,12,72),new T.MeshStandardMaterial({color:brass}));rim.position.set(x,3.14,10);rim.rotation.x=Math.PI/2;s.add(rim)}
advance();await nextFrame()
function plant(x,z,k=1){
plants.push([x,z,k]);block(x,z,.72*k,.72*k);obj(x,.3*k,z,.57*k,.6*k,.57*k,white,cyl);obj(x,.61*k,z,.51*k,.02,.51*k,ink,cyl)
for(let i=0;i<46;i++){let a=rand()*6.28,b=rand()*1.25,h=k*(.55+rand()*.84)
obj(x+Math.cos(a)*b*.21*k,.6*k+h*.42,z-Math.sin(a)*b*.21*k,.18*k,h,.07*k,[0x285846,0x598053,0x839c52][i%3],leaf,a,-b*.5)}}
plant(-5.17,10,1.12);plant(5.5,9.25);plant(-3.94,1);plant(-6.9,1)
for(let x of [-5,5]){
block(x,12.7,.58,.58)
obj(x,2.25,12.7,.58,2.7,.58,0x59817a)
obj(x,.45,12.7,.58,.9,.58,oak);obj(x,.9,12.7,.582,.023,.582,brass)
obj(x,.055,12.7,.602,.11,.602,ink)}
function chair(x,z,m,left=false){
block(x,z,.88,.88)
for(let a of [-.29,.29])for(let b of [-.27,.27])obj(x+a,.19,z+b,.052,.38,.052,ink,cyl)
function pad(u,y,v,w,h,d,b){soft(x+(left?v:u),y,z+(left?-u:v),w,h,d,m,b,left?Math.PI/2:0)}
pad(0,.415,0,.86,.23,.82,.075)
pad(0,.73,-.325,.86,.74,.21,.091)
pad(0,.534,.055,.63,.13,.66,.06)
for(let a of [-.355,.355])pad(a,.59,.015,.15,.45,.765,.068)}
for(let z of [11.65,12.68,13.71])chair(-7.26,z,z===12.68?0xd48958:seat,true)
for(let x of [5.7,6.75])chair(x,11.3,seat)
for(let x of [-6.15,6.4]){
block(x,12.95,1,1);obj(x,.24,12.95,.36,.48,.36,oak,cyl);obj(x,.5,12.95,1,.07,1,white,cyl)
obj(x,.55,12.95,.32,.035,.23,green,cube,.35);plant(x<0?-7.22:x,15.04)}
for(let x of [-1,6.3]){
await nextFrame()
block(x,2.6,2.36,.86);soft(x,.45,2.6,1.85,.76,.64,white)
await nextFrame()
soft(x,.89,2.6,2.3,.18,.84,seat)
soft(x+.78,1.03,2.6,.61,.17,.7,white)
wall(x,.39,2.65,.51,oak,.85);obj(x,.88,.39,2.72,.07,.57,white)
for(let a of [-.9,0,.9]){obj(x+a,1.95,.315,.88,.96,.42,white);obj(x+a,1.49,.535,.32,.028,.04,ink)}
// Inset basin, mixer and pharmacy cabinet
let a=x-.68
soft(a,.934,.42,.76,.062,.46,white,.03)
soft(a,.965,.42,.61,.018,.34,0x829c99,.008)
obj(a,.973,.45,.06,.008,.06,ink,cyl)
obj(a,1.08,.22,.036,.31,.036,ink,cyl)
obj(a,1.22,.32,.036,.034,.23,ink)
obj(a,1.19,.42,.036,.08,.036,ink,cyl)
for(let w of [.065,.29])obj(x,1.97,.532,w,w<.1?.29:.065,.012,green)
for(let i=0;i<6;i++){
 let xx=x+.33+i*.126
 obj(xx,1.015,.39,.093,.19,.093,i%2?white:0xb27548,cyl)
 obj(xx,1.12,.39,.071,.04,.071,green,cyl)
}
// Examination light with articulated arm
let l=x+.86
obj(l,.046,1.86,.42,.09,.42,ink,cyl);block(l,1.86,.42,.42)
obj(l,.93,1.86,.048,1.8,.048,ink,cyl)
obj(l-.27,2.04,1.86,.055,.74,.055,white,cube,0,.84)
for(let [xx,y] of [[l,1.8],[l-.54,2.28]])obj(xx,y,1.86,.12,.12,.12,ink,leaf)
obj(l-.54,2.28,2.22,.06,.06,.74,ink)
obj(l-.54,2.18,2.58,.05,.22,.05,ink,cyl)
obj(l-.54,2.05,2.58,.52,.14,.52,white,cyl,0,.4)
obj(l-.51,1.98,2.58,.46,.03,.46,lit,cyl,0,.4)
// Privacy curtain
let q=x<0?-2.91:7.66
block(q,2.4,.16,2)
for(let z of [1.4,3.4]){
 obj(q,1,z,.037,2,.037,ink,cyl);obj(q,.03,z,.4,.06,.08,ink)}
obj(q,2,2.4,.04,.04,2.06,ink)
for(let i=0;i<32;i++)obj(q+.024*(i%2),1.13,1.43+i*.062,.068,1.69,.085,i%2?0xaac7bc:0xc2d7cd,cyl)
}
for(let [x,z] of [[-5,3],[6.55,7.36]]){
wall(x,z,1.85,.78,oak,.74);soft(x,.76,z,1.92,.055,.84,white,.02)
obj(x,.98,z,.05,.38,.06,ink);soft(x,1.18,z,.64,.39,.06,ink,.02)
obj(x,1.18,z-.032,.6,.35,.01,0x88afbc);obj(x,.8,z-.28,.48,.025,.15,ink)
let a=z-.99
block(x,a,.64,.64)
obj(x,.26,a,.07,.5,.07,ink,cyl)
for(let i=0;i<3;i++)obj(x,.026,a,.68,.052,.054,ink,cube,i*Math.PI/3)
soft(x,.51,a,.59,.13,.56,green)
soft(x,.8,a-.24,.57,.67,.11,green)
}
for(let x of [-7.95,-6.2,-4.45,-2.7,-1,1,2.7,4.45,6.2,7.95])obj(x,1.8,15.94,.065,3.6,.1,ink)
for(let y of [2.78,3.54])obj(0,y,15.94,16,.08,.1,ink)
for(let side of [-1,1]){
 obj(side*4.5,.048,15.94,7,.096,.1,ink)
 obj(side*.5,.035,15.94,1,.07,.07,ink)
 obj(side*.019,1.39,15.94,.038,2.76,.065,ink)
 for(let y of [.34,2.39])obj(side*.965,y,15.88,.05,.16,.05,brass,cyl)
 for(let dz of [-1,1]){
 obj(side*.146,1.23,15.94+dz*.104,.038,.77,.038,brass,cyl)
 for(let y of [.9,1.56])obj(side*.146,y,15.94+dz*.05,.03,.03,.11,brass)
 }}
labels.push(labels[0]);labels[0]=exitMap
sign(0,3.12,15.86,2,.42,'Wyjście','#fff','#155752',Math.PI)
sign(0,3.12,16.02,2,.42,'Wejście')
advance();await nextFrame()
const garden=new T.Mesh(new T.PlaneGeometry(64,16),new T.MeshBasicMaterial({map:park}))
garden.position.set(0,4.05,25);garden.rotation.y=Math.PI;s.add(garden)
const paving=new T.MeshBasicMaterial({color:0xe1dccf})
obj(0,-.1,21,65,.16,10,new T.MeshBasicMaterial({color:0xa69e90}))
for(let i=-16;i<16;i++)for(let j=0;j<9;j++)
 obj(i+ .5,-.043,16.5+j,.987,.082,.987,paving)
for(let side of [-1,1]){
 obj(8*side,.17,19.5,12,.34,1,0xcac1ab)
 for(let i=0;i<32;i++)
 obj(side*(2.35+i*.36),.47,19.5,.84,.42+rand()*.45,.86,[0x678550,0x829858,0x59744c][i%3],leaf)
}
const glass=new T.MeshBasicMaterial({color:0xb4e3e1,transparent:true,opacity:.09,depthWrite:false})
obj(0,1.8,15.95,16,3.6,.012,glass)

// Printed displays share textures across workstations
function display(title,rows){
 const canvas=document.createElement('canvas');canvas.width=640;canvas.height=360
 const ctx=canvas.getContext('2d')
 ctx.fillStyle='#135653';ctx.fillRect(0,0,640,360)
 ctx.fillStyle='#fff9eb';ctx.font='bold 45px sans-serif';ctx.fillText(title,36,68)
 rows.forEach((v,i)=>{
 ctx.fillStyle=i%2?'#ecbc81':'#d7efe5';ctx.fillRect(36,100+80*i,568,68)
 ctx.fillStyle='#174544';ctx.font='bold 30px sans-serif';ctx.fillText(v,60,145+80*i)})
 let map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace
 return new T.MeshBasicMaterial({map})
}
const schedule=display('Rejestracja',['09:30        Gabinet 01','09:45        Gabinet 02','10:00        Gabinet 01'])
for(let x of [-.52,-2.8]){
 obj(x,1.39,9.769,.57,.324,.004,schedule,cube,Math.PI)
 obj(x,1.141,9.81,.27,.021,.18,ink)
 obj(x,1.148,9.61,.456,.034,.155,ink)
 for(let i=0;i<14;i++)for(let j=0;j<4;j++)obj(x-.2+i*.031,1.17,9.56+j*.032,.026,.012,.026,0x657472)
 obj(x,.96,9.89,1.57,.06,.75,oak)
 block(x,8.91,.56,.52)
 obj(x,.26,8.91,.08,.52,.08,ink,cyl)
 obj(x,.033,8.91,.48,.066,.48,ink,cyl)
 soft(x,.53,8.91,.56,.14,.51,seat)
 soft(x,.81,8.687,.54,.63,.1,seat,.047)
 for(let i=0;i<3;i++)obj(x+.48,1.14+i*.009,9.77,.23,.009,.31,i===1?green:white,cube,i*.09)
}
for(let x of [-3.8,-1.65,.63]){
 for(let y of [.165,.5,.88])obj(x,y,9.89,.44,.036,.78,oak)
 for(let a of [-.22,.22])obj(x+a,.52,9.89,.035,.78,.78,oak)
 for(let j=0;j<4;j++)obj(x-.14+j*.09,.683,9.72,.077,.32,.38,j===2?green:white)
}
obj(6.2,2.53,8.11,1.2,.68,.04,ink)
obj(6.2,2.53,8.14,1.15,.63,.012,display('Kolejka',['A 014        Gabinet 01','A 015        Gabinet 02','A 016        Rejestracja']),cube,0)
for(let [z,d,m] of [[8.125,.49,brass],[8.15,.44,white]])obj(.76,2.63,z,d,.04,d,m,cyl,Math.PI/2,Math.PI/2)
for(let i=0;i<12;i++){
 let a=i*Math.PI/6
 obj(.76+.18*Math.sin(a),2.63+.18*Math.cos(a),8.175,.02,.02,.012,ink)
}
obj(.76,2.69,8.18,.014,.15,.014,ink)
obj(.714,2.63,8.18,.11,.015,.013,ink)
for(let x of [-6.15,6.4]){
 for(let j=0;j<3;j++)obj(x+.17, .547+j*.018,13.18,.18,.018,.235,[white,brass,green][j],cube,j*.14)
 obj(x+.17,.577,13.18,.132,.004,.025,white,cube,.28)
}
// Sanitiser and coat stand
block(2,14.8,.4,.4)
obj(2,.035,14.8,.4,.07,.4,ink,cyl)
obj(2,.61,14.8,.052,1.2,.052,ink,cyl)
function pump(x,y,z){
 soft(x,y,z,.135,.235,.12,white,.025)
 obj(x,y+.14,z,.044,.055,.044,green,cyl)
 obj(x,y+.17,z+.034,.037,.019,.106,green)
 obj(x,y,z+.061,.088,.062,.005,green)
}
obj(2,1.03,14.68,.23,.04,.26,ink)
pump(2,1.166,14.66)
block(-6.92,9.15,.54,.54)
obj(-6.92,.045,9.15,.51,.09,.51,ink,cyl)
obj(-6.92,.96,9.15,.068,1.92,.068,oak,cyl)
for(let i=0;i<6;i++)obj(-6.92,1.56+i*.05,9.15,.034,.52,.034,brass,cyl,i*1.047,1.04)
for(let x of [-1,6.3]){
 for(let i=-1;i<=1;i++){
 obj(x+i*.88,.45,.657,.867,.78,.025,oak)
 obj(x+i*.88,.76,.69,.27,.021,.042,ink)
 obj(x+i*.88,1.95,.53,.867,.928,.01,white)
 }
 pump(x-.10,1.035,.46)
 let a=x-1.28
 block(a,1.32,.37,.37)
 obj(a,.234,1.32,.36,.468,.36,white,cyl)
 obj(a,.476,1.32,.38,.034,.38,ink,cyl)
 obj(a,.503,1.32,.35,.024,.35,seat,cyl)
 obj(x-.22,.985,2.6,1.8,.012,.72,white)
 obj(x-1.12,1.008,2.6,.098,.724,.098,white,cyl,Math.PI/2,Math.PI/2)
}
for(let x of [-5,3,6.3]){
 obj(x,3.06,.124,.89,.34,.044,white)
 for(let j=0;j<8;j++)obj(x,2.94+j*.034,.149,.8,.013,.012,ink)
 for(let y of x===3?[.32]:[.32,1.21]){
 obj(x,y,.135,.21,.115,.06,white)
 for(let a of [-.065,-.032,.032,.065])obj(x+a,y,.174,.013,.014,.01,ink)
 }}
for(let x of [-3.04,-.55,1.08,4.87,7.53])obj(x,1.825,8.102,.009,3.41,.01,0x725440)

// Two original landscape prints, one per blank wall.
function printLandscape(x,z,side,w,h,evening){
 const paper=document.createElement('canvas')
 paper.width=1200;paper.height=Math.round(1200*h/w)
 const g=paper.getContext('2d'),H=paper.height
 g.fillStyle='#fffaee';g.fillRect(0,0,1200,H)
 g.beginPath();g.rect(64,64,1072,H-128);g.clip()
 g.fillStyle=evening?'#efd5ba':'#dce8df';g.fillRect(0,0,1200,H)
 g.fillStyle=evening?'#be6142':'#dfa65a'
 g.beginPath();g.arc(evening?830:380,H*.34,115,0,2*Math.PI);g.fill()
 const colors=evening?['#cb9870','#9e7561','#586d62','#234848']:['#abc6b8','#76a296','#437a74','#174a49']
 colors.forEach((color,i)=>{
  g.fillStyle=color;g.beginPath();g.moveTo(0,H)
  for(let u=0;u<=1200;u+=2){
   const t=u/1200+i*2+side
   g.lineTo(u,H*(.46+i*.115+.099*Math.sin(t*5)+.03*Math.sin(t*14)+.006*Math.cos(t*39)))
  }
  g.lineTo(1200,H);g.fill()
 })
 const map=new T.CanvasTexture(paper);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 obj(x+side*.025,1.63,z,.04,h+.044,w+.044,ink)
 const print=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map}))
 print.position.set(x+side*.051,1.63,z);print.rotation.y=side*Math.PI/2;s.add(print)
}
printLandscape(-7.9,3.16,1,2.18,1.12,false)
printLandscape(1.425,2.25,-1,.76,1,true)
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
if(dirty){
 let {x,z}=p
 spot.selectedIndex=z<8?(x<1.5?4:x>4.5?5:3):Math.abs(x)>4.4?2:z>13.6?0:x>1.8&&x<4.5&&z<11.8?3:1
 c.rotation.set(pitch,yaw,0,'YXZ');r.render(s,c);here.setAttribute('cx',p.x+8);here.setAttribute('cy',p.z);dirty=false}}
window.state=()=>[p.x,p.z,yaw,r.info.render.calls];frame(0);const gl=r.getContext(),sync=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0);gl.flush()
while(sync && gl.clientWaitSync(sync,0,0)===gl.TIMEOUT_EXPIRED)await nextFrame()
gl.deleteSync(sync);advance();await nextFrame()
splash.classList.add("open")
splash.addEventListener("transitionend",e=>{if(e.target===splash||e.target.classList.contains("door"))splash.remove()})
setTimeout(()=>splash.remove(),1050)
