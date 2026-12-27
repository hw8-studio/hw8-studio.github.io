import * as T from './three.module.min.js'
import {GLTFLoader} from './GLTFLoader.js'
import {MeshoptDecoder} from './meshopt_decoder.module.js'
export async function hall(parent){
 const loader=new T.TextureLoader()
 const [{scene},light,detail,wood,floor,court]=await Promise.all([
 new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync('./hall.glb'),
 ...['light','detail','ashoak','porcelain','court'].map(n=>loader.loadAsync('./'+n+'.webp'))])
 for(const atlas of [light,detail]){
  atlas.channel=1;atlas.flipY=false;atlas.generateMipmaps=false;atlas.minFilter=T.LinearFilter
 }
 court.colorSpace=T.SRGBColorSpace
 for(const map of [wood,floor]){
  map.wrapS=map.wrapT=T.RepeatWrapping;map.flipY=false;map.colorSpace=T.SRGBColorSpace
  map.generateMipmaps=true;map.minFilter=T.LinearMipmapLinearFilter;map.anisotropy=4
 }
 scene.updateMatrixWorld()
 const signs=await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync('./letters.glb')
 signs.scene.traverse(o=>{if(o.isMesh)o.material=new T.MeshBasicMaterial({color:0xf5f2e8})})
 scene.traverse(o=>{
  if(!o.isMesh)return
  const {name,color}=o.material
  const positions=o.geometry.attributes.position,pt=new T.Vector3(),inv=o.matrixWorld.clone().invert()
  for(let i=0;i<positions.count;i++){
   pt.fromBufferAttribute(positions,i).applyMatrix4(o.matrixWorld)
   if(Math.abs(pt.x-2)<.22&&Math.abs(pt.z-14.77)<.25&&pt.y<1.5&&name!=="Floor"){
    pt.x-=.47;pt.z+=.71;pt.applyMatrix4(inv);positions.setXYZ(i,pt.x,pt.y,pt.z)
   }
  }
  // Leave the actual entrance open for the exterior camera.
  if(['Sky','Anthracite'].includes(name)){
   const g=o.geometry,idx=g.index.array,pos=g.attributes.position,v=new T.Vector3(),keep=[]
   for(let i=0;i<idx.length;i+=3){
    v.fromBufferAttribute(pos,idx[i]).applyMatrix4(o.matrixWorld)
    if(v.z<15.9)keep.push(idx[i],idx[i+1],idx[i+2])
   }
   g.setIndex(keep)
  }
  if(name==='Sky'){
   const g=o.geometry,pos=g.attributes.position,uv=g.attributes.uv,v=new T.Vector3()
   for(let i=0;i<pos.count;i++){
    v.fromBufferAttribute(pos,i).applyMatrix4(o.matrixWorld)
    uv.setXY(i,v.x<0?(v.z<7.5?(7-v.z)/6:(16-v.z)/8):(v.z-1)/6,.5+(v.y-1.85)/4)
   }
   o.material=new T.MeshBasicMaterial({map:court,side:T.DoubleSide})
   return
  }
  const map={Oak:wood,Floor:floor}[name]||null
  o.material=new T.MeshBasicMaterial({name,map,color:name==='LED'?0xfff4da:color,side:T.DoubleSide,lightMap:['LED','Sky'].includes(name)?null:(o.parent.name.startsWith("Architecture")?light:detail),lightMapIntensity:Math.PI*8*2**(-1.85)})
  if(name!=='LED') finish(o.material)
 })
 parent.add(scene,signs.scene)
 // The camera passes through the clear central bay. Sliding leaves park
 // behind the side lights. Keep the street beyond the glazing.
 const profile=new T.MeshBasicMaterial({color:0x394244})
 const glass=new T.MeshBasicMaterial({color:0x9cc3c9,transparent:true,opacity:.18,depthWrite:false})
 const trim=new T.MeshBasicMaterial({color:0xcad3cd})
 const pane=(x,y,z,w,h,d,m=profile)=>{
  const o=new T.Mesh(new T.BoxGeometry(w,h,d),m)
  o.position.set(x,y,z);parent.add(o)
 }
 for(const sign of [-1,1]){
  for(const x of [1.11,2.21,4.14,6.07,7.97])pane(sign*x,1.8,15.98,.075,3.6,.105)
  pane(sign*4.55,1.77,16,6.88,3.54,.014,glass)
  pane(sign*4.55,.09,15.97,6.88,.18,.12)
  pane(sign*4.55,1.34,15.95,6.88,.045,.009,trim)
  pane(sign*1.65,1.21,15.86,1.09,2.42,.02,glass)
  for(const x of [1.11,2.19])pane(sign*x,1.21,15.86,.05,2.42,.06)
  for(const y of [.06,2.39])pane(sign*1.65,y,15.86,1.12,.09,.06)
 }
 pane(0,2.5,15.97,16,.12,.14)
 pane(0,3.53,15.97,16,.14,.12)
 pane(0,3,16,2.16,.94,.015,glass)
 pane(0,2.48,15.85,4.52,.19,.24)
 pane(0,2.45,15.71,.32,.08,.07)
 const street=await loader.loadAsync('./streetD.jpg')
 street.colorSpace=T.SRGBColorSpace
 // Project the paving onto the ground, with the distant facade on a curved backdrop.
 const outside=new T.ShaderMaterial({
  uniforms:{photo:{value:street}},side:T.DoubleSide,
  vertexShader:`varying vec3 pos;
   void main(){pos=position;gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);}`,
  fragmentShader:`uniform sampler2D photo;varying vec3 pos;
   void main(){
    vec3 d=pos-vec3(0.,1.6,12.);
    float farZ=max(2.,d.z);
    float u=.5-.19444*clamp(d.x/farZ,-2.55,2.55);
    float v=.5+d.y*.46667/farZ;
    gl_FragColor=texture2D(photo,vec2(u,clamp(v,.01,.99)));
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`
 })
 const envelope=new T.BoxGeometry(76,38,34)
 envelope.translate(0,18.99,33)
 const walls=envelope.index.array,indices=[]
 for(let i=0;i<walls.length;i+=3){
  if([0,1,2].some(k=>envelope.attributes.position.getZ(walls[i+k])>16.1))indices.push(...walls.slice(i,i+3))
 }
 envelope.setIndex(indices);parent.add(new T.Mesh(envelope,outside))
 // A continuous landscape of layered hills in the clinic colours.
 function landscape(x,z,w,h,angle,seed){
  const sheet=document.createElement('canvas')
  sheet.width=1536;sheet.height=Math.round(1536*h/w)
  const g=sheet.getContext('2d'),H=sheet.height
  g.fillStyle='#efe6d2';g.fillRect(0,0,1536,H)
  g.fillStyle='#dc9960';g.beginPath();g.arc(460+seed*157,H*.32,H*.165,0,Math.PI*2);g.fill()
  for(let i=0;i<6;i++){
   g.fillStyle=['#d9ceae','#a4b9ad','#779e94','#4b8279','#285f59','#123f3c'][i]
   g.beginPath();g.moveTo(0,H)
   for(let u=0;u<=1536;u+=2){
    g.lineTo(u,H*(.38+i*.094+.125*Math.sin(u*.003+i*1.24+seed)+.035*Math.cos(u*.012+i+seed)))
   }
   g.lineTo(1536,H);g.fill()
  }
  g.strokeStyle='#a57f55';g.lineWidth=28;g.strokeRect(0,0,1536,H)
  const map=new T.CanvasTexture(sheet);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  const art=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map}))
  art.rotation.y=angle;art.position.set(x,1.66,z);parent.add(art)
 }
 landscape(7.87,12.25,3.8,1.33,-Math.PI/2,1)
 landscape(-.36,7.88,2.54,1.16,Math.PI,2)
 landscape(-4.3,7.88,4.1,1.36,Math.PI,3)
 landscape(6.34,7.88,2.12,.86,Math.PI,4)
 parent.userData.reflect=texture=>scene.traverse(o=>{
  if(o.isMesh&&o.material.name==='Quartz'){
   Object.assign(o.material,{envMap:texture,combine:T.AddOperation,reflectivity:.06,needsUpdate:true})
  }
 })
}

// Evaluate reflections at the intersection of the mirror ray and the actual
// emitter plane. Widen the highlights with distance for satin porcelain.
function finish(material){
 const floor=material.name==='Floor'
 material.customProgramCacheKey=()=>material.name
 material.onBeforeCompile=shader=>{
  shader.vertexShader='varying vec3 clinicPos;\n'+shader.vertexShader.replace('#include <project_vertex>',`
   #include <project_vertex>
   clinicPos=(modelMatrix*vec4(transformed,1.)).xyz;
  `)
  shader.fragmentShader='varying vec3 clinicPos;\n'+shader.fragmentShader.replace('texture2D( lightMap, vLightMapUv );','texture2D( lightMap, vLightMapUv ); if(distance(clinicPos.xz,vec2(2.,14.8))<.43 && clinicPos.y<.01){lightMapTexel.rgb=texture2D(lightMap,vLightMapUv+dFdx(vLightMapUv)*(1.05/max(length(dFdx(clinicPos.xz)),.00001))).rgb;} lightMapTexel.rgb *= lightMapTexel.rgb;').replace('#include <opaque_fragment>',`
   vec2 pt=clinicPos.xz;
   float room=(1.-smoothstep(7.6,8.1,pt.y))*smoothstep(1.35,1.65,abs(pt.x-3.));
   ${floor?`
   vec2 bed=abs(pt-vec2(pt.x<1.5?-1.:6.3,2.6))-vec2(.91,.34);
   vec2 desk=abs(pt-(pt.x<1.5?vec2(-5.,3.):vec2(6.55,7.36)))-vec2(.89,.35);
   float gap=min(length(max(bed,0.)),length(max(desk,0.)));
   outgoingLight*=1.-.39*exp(-gap*gap*9.);
   vec3 ray=normalize(clinicPos-cameraPosition);
   ray.y=max(.025,abs(ray.y));
   vec2 hit=pt+ray.xz*3.09/ray.y;
   float radius=min(length(hit-vec2(-3.15,10.)),length(hit-vec2(.22,10.)));
   float band=(radius-.68)/(.105+.06/ray.y);
   float hallZone=smoothstep(8.,9.,pt.y);
   outgoingLight+=vec3(1.,.84,.59)*.103*exp(-band*band)*hallZone;
   vec2 pane=clinicPos.yz+ray.yz*(8.+pt.x)/max(.001,-ray.x);
   float edge=min(min(pane.x,3.54-pane.x),min(pane.y-8.,16.-pane.y));
   outgoingLight+=vec3(.17,.18,.19)*smoothstep(-.85,.85,edge)*hallZone;
   ` : ''}
   ${material.name==='Quartz'?`
   // Reception quartz only. Keep the baked contact shadows on the worktop.
   if(pt.y>9.2 && pt.y<10.6){
     float y=clinicPos.y;
     vec3 n=normalize(cross(dFdx(clinicPos),dFdy(clinicPos)));
     float diffuse=.76-.065*(pt.x+1.55)/5.2+.07*y+.09*n.y-.055*n.x;
     float lip=.18*exp(-abs(y-1.04)*33.);
     float base=.09*exp(-abs(y-.12)*21.);
     vec3 white=vec3(1.,.992,.954)*(diffuse-lip-base);
     float contact=smoothstep(.35,.91,n.y)*step(1.11,y);
     outgoingLight=mix(white,outgoingLight,.06+.68*contact);
   }
   ` : ''}
   // Compress highlights before sRGB conversion, preserving grout contrast.
   vec3 low=min(outgoingLight,vec3(.57));
   vec3 high=max(outgoingLight-low,0.);
   outgoingLight=mix(outgoingLight,low+.32*high/(.32+high),room);
   #include <opaque_fragment>
  `)
 }
}
