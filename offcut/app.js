var rc=0,MA=1,ac=2;var Ri=1,oc=2,ys=3,vi=0,ke=1,An=2,Li=0,Ms=1,EA=2,wA=3,SA=4,Ac=5;var Ui=100,lc=101,cc=102,hc=103,uc=104,fc=200,dc=201,pc=202,mc=203,bA=204,CA=205,gc=206,vc=207,xc=208,_c=209,yc=210,Mc=211,Ec=212,wc=213,Sc=214,oa=0,Aa=1,la=2,ts=3,ca=4,ha=5,ua=6,fa=7,BA=0,bc=1,Cc=2,Nn=0,TA=1,PA=2,IA=3,DA=4,RA=5,LA=6,UA=7;var FA=300,ei=301,xi=302,dr=303,pr=304,es=1e3,dn=1001,ns=1002,_e=1003,Qa=1004;var NA=1005;var De=1006,Bc=1007;var Fi=1008;var qe=1009,OA=1010,QA=1011,Es=1012,za=1013,En=1014,Je=1015,wn=1016,Ha=1017,ka=1018,Ni=1020,zA=35902,HA=35899,kA=1021,GA=1022,ln=1023,Rn=1026,On=1027,VA=1028,Ga=1029,_i=1030,Va=1031;var Wa=1033,mr=33776,gr=33777,vr=33778,xr=33779,Xa=35840,Ya=35841,qa=35842,Ja=35843,Ka=36196,ja=37492,Za=37496,$a=37488,to=37489,_r=37490,eo=37491,no=37808,io=37809,so=37810,ro=37811,ao=37812,oo=37813,Ao=37814,lo=37815,co=37816,ho=37817,uo=37818,fo=37819,po=37820,mo=37821,go=36492,vo=36494,xo=36495,_o=36283,yo=36284,yr=36285,Mo=36286;var Qs=2300,da=2301,ra=2302,lA=2303,cA=2400,hA=2401,uA=2402;var Tc=3200;var Eo=0,Pc=1,ni="",Ie="srgb",zs="srgb-linear",Hs="linear",he="srgb";var aa=7680;var Ic=519,Dc=512,Rc=513,Lc=514,WA=515,Uc=516,Fc=517,XA=518,YA=519,Nc=35044;var qA="300 es",pn=2e3,is=2001;function Vh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Wh={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Wh.Float16Array=Float16Array);function Xh(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ks(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Oc(){let i=ks("canvas");return i.style.display="block",i}var El={},ss=null;function JA(...i){let t="THREE."+i.shift();ss?ss("log",t,...i):console.log(t,...i)}function Qc(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function jt(...i){i=Qc(i);let t="THREE."+i.shift();if(ss)ss("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Kt(...i){i=Qc(i);let t="THREE."+i.shift();if(ss)ss("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Pn(...i){let t=i.join(" ");t in El||(El[t]=!0,jt(...i))}function zc(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Hc={[oa]:oa,[la]:ua,[ca]:ca,[ts]:ha,[Aa]:Aa,[ua]:la,[fa]:fa,[ha]:ts},Ln=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ue=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Fo=Math.PI/180,pa=180/Math.PI;function ws(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ue[i&255]+Ue[i>>8&255]+Ue[i>>16&255]+Ue[i>>24&255]+"-"+Ue[t&255]+Ue[t>>8&255]+"-"+Ue[t>>16&15|64]+Ue[t>>24&255]+"-"+Ue[e&63|128]+Ue[e>>8&255]+"-"+Ue[e>>16&255]+Ue[e>>24&255]+Ue[n&255]+Ue[n>>8&255]+Ue[n>>16&255]+Ue[n>>24&255]).toLowerCase()}function ae(i,t,e){return Math.max(t,Math.min(e,i))}function Yh(i,t){return(i%t+t)%t}function No(i,t,e){return(1-e)*i+e*t}function wo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function KA(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function qh(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=KA(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Jh(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=KA(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var gt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Un=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let A=n[s+0],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a+0],f=r[a+1],g=r[a+2],x=r[a+3];if(h!==x||A!==u||l!==f||c!==g){let p=A*u+l*f+c*g+h*x;p<0&&(u=-u,f=-f,g=-g,x=-x,p=-p);let d=1-o;if(p<.9995){let S=Math.acos(p),C=Math.sin(S);d=Math.sin(d*S)/C,o=Math.sin(o*S)/C,A=A*d+u*o,l=l*d+f*o,c=c*d+g*o,h=h*d+x*o}else{A=A*d+u*o,l=l*d+f*o,c=c*d+g*o,h=h*d+x*o;let S=1/Math.sqrt(A*A+l*l+c*c+h*h);A*=S,l*=S,c*=S,h*=S}}t[e]=A,t[e+1]=l,t[e+2]=c,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],A=n[s+1],l=n[s+2],c=n[s+3],h=r[a],u=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+c*h+A*f-l*u,t[e+1]=A*g+c*u+l*h-o*f,t[e+2]=l*g+c*f+o*u-A*h,t[e+3]=c*g-o*h-A*u-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,A=Math.sin,l=o(n/2),c=o(s/2),h=o(r/2),u=A(n/2),f=A(s/2),g=A(r/2);switch(a){case"XYZ":this._x=u*c*h+l*f*g,this._y=l*f*h-u*c*g,this._z=l*c*g+u*f*h,this._w=l*c*h-u*f*g;break;case"YXZ":this._x=u*c*h+l*f*g,this._y=l*f*h-u*c*g,this._z=l*c*g-u*f*h,this._w=l*c*h+u*f*g;break;case"ZXY":this._x=u*c*h-l*f*g,this._y=l*f*h+u*c*g,this._z=l*c*g+u*f*h,this._w=l*c*h-u*f*g;break;case"ZYX":this._x=u*c*h-l*f*g,this._y=l*f*h+u*c*g,this._z=l*c*g-u*f*h,this._w=l*c*h+u*f*g;break;case"YZX":this._x=u*c*h+l*f*g,this._y=l*f*h+u*c*g,this._z=l*c*g-u*f*h,this._w=l*c*h-u*f*g;break;case"XZY":this._x=u*c*h-l*f*g,this._y=l*f*h-u*c*g,this._z=l*c*g+u*f*h,this._w=l*c*h+u*f*g;break;default:jt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],A=e[9],l=e[2],c=e[6],h=e[10],u=n+o+h;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(c-A)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>h){let f=2*Math.sqrt(1+n-o-h);this._w=(c-A)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>h){let f=2*Math.sqrt(1+o-n-h);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(A+c)/f}else{let f=2*Math.sqrt(1+h-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(A+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,A=e._y,l=e._z,c=e._w;return this._x=n*c+a*o+s*l-r*A,this._y=s*c+a*A+r*o-n*l,this._z=r*c+a*l+n*A-s*o,this._w=a*c-n*o-s*A-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let A=1-e;if(o<.9995){let l=Math.acos(o),c=Math.sin(l);A=Math.sin(A*l)/c,e=Math.sin(e*l)/c,this._x=this._x*A+n*e,this._y=this._y*A+s*e,this._z=this._z*A+r*e,this._w=this._w*A+a*e,this._onChangeCallback()}else this._x=this._x*A+n*e,this._y=this._y*A+s*e,this._z=this._z*A+r*e,this._w=this._w*A+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(wl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(wl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,A=t.w,l=2*(a*s-o*n),c=2*(o*e-r*s),h=2*(r*n-a*e);return this.x=e+A*l+a*h-o*c,this.y=n+A*c+o*l-r*h,this.z=s+A*h+r*c-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,A=e.z;return this.x=s*A-r*o,this.y=r*a-n*A,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Oo.copy(this).projectOnVector(t),this.sub(Oo)}reflect(t){return this.sub(Oo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Oo=new W,wl=new Un,Yt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,A,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,A,l)}set(t,e,n,s,r,a,o,A,l){let c=this.elements;return c[0]=t,c[1]=s,c[2]=o,c[3]=e,c[4]=r,c[5]=A,c[6]=n,c[7]=a,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],A=n[6],l=n[1],c=n[4],h=n[7],u=n[2],f=n[5],g=n[8],x=s[0],p=s[3],d=s[6],S=s[1],C=s[4],y=s[7],B=s[2],E=s[5],m=s[8];return r[0]=a*x+o*S+A*B,r[3]=a*p+o*C+A*E,r[6]=a*d+o*y+A*m,r[1]=l*x+c*S+h*B,r[4]=l*p+c*C+h*E,r[7]=l*d+c*y+h*m,r[2]=u*x+f*S+g*B,r[5]=u*p+f*C+g*E,r[8]=u*d+f*y+g*m,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],A=t[6],l=t[7],c=t[8];return e*a*c-e*o*l-n*r*c+n*o*A+s*r*l-s*a*A}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],A=t[6],l=t[7],c=t[8],h=c*a-o*l,u=o*A-c*r,f=l*r-a*A,g=e*h+n*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=h*x,t[1]=(s*l-c*n)*x,t[2]=(o*n-s*a)*x,t[3]=u*x,t[4]=(c*e-s*A)*x,t[5]=(s*r-o*e)*x,t[6]=f*x,t[7]=(n*A-l*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let A=Math.cos(r),l=Math.sin(r);return this.set(n*A,n*l,-n*(A*a+l*o)+a+t,-s*l,s*A,-s*(-l*a+A*o)+o+e,0,0,1),this}scale(t,e){return Pn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Qo.makeScale(t,e)),this}rotate(t){return Pn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Qo.makeRotation(-t)),this}translate(t,e){return Pn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Qo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Qo=new Yt,Sl=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bl=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Kh(){let i={enabled:!0,workingColorSpace:zs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===he&&(s.r=jn(s.r),s.g=jn(s.g),s.b=jn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===he&&(s.r=$i(s.r),s.g=$i(s.g),s.b=$i(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ni?Hs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[zs]:{primaries:t,whitePoint:n,transfer:Hs,toXYZ:Sl,fromXYZ:bl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ie},outputColorSpaceConfig:{drawingBufferColorSpace:Ie}},[Ie]:{primaries:t,whitePoint:n,transfer:he,toXYZ:Sl,fromXYZ:bl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ie}}}),i}var Ae=Kh();function jn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function $i(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var zi,ma=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{zi===void 0&&(zi=ks("canvas")),zi.width=t.width,zi.height=t.height;let s=zi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=zi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ks("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=jn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(jn(e[n]/255)*255):e[n]=jn(e[n]);return{data:e,width:t.width,height:t.height}}else return jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},jh=0,rs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:jh++}),this.uuid=ws(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(zo(s[a].image)):r.push(zo(s[a]))}else r=zo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function zo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ma.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(jt("Texture: Unable to serialize Texture."),{})}var Zh=0,Ho=new W,ze=class i extends Ln{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=dn,s=dn,r=De,a=Fi,o=ln,A=qe,l=i.DEFAULT_ANISOTROPY,c=ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zh++}),this.uuid=ws(),this.name="",this.source=new rs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=A,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ho).x}get height(){return this.source.getSize(Ho).y}get depth(){return this.source.getSize(Ho).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){jt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==FA)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case es:t.x=t.x-Math.floor(t.x);break;case dn:t.x=t.x<0?0:1;break;case ns:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case es:t.y=t.y-Math.floor(t.y);break;case dn:t.y=t.y<0?0:1;break;case ns:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ze.DEFAULT_IMAGE=null;ze.DEFAULT_MAPPING=FA;ze.DEFAULT_ANISOTROPY=1;var me=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ae(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,A=t.elements,l=A[0],c=A[4],h=A[8],u=A[1],f=A[5],g=A[9],x=A[2],p=A[6],d=A[10];if(Math.abs(c-u)<.01&&Math.abs(h-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(c+u)<.1&&Math.abs(h+x)<.1&&Math.abs(g+p)<.1&&Math.abs(l+f+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let C=(l+1)/2,y=(f+1)/2,B=(d+1)/2,E=(c+u)/4,m=(h+x)/4,M=(g+p)/4;return C>y&&C>B?C<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(C),s=E/n,r=m/n):y>B?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=E/s,r=M/s):B<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(B),n=m/r,s=M/r),this.set(n,s,r,e),this}let S=Math.sqrt((p-g)*(p-g)+(h-x)*(h-x)+(u-c)*(u-c));return Math.abs(S)<.001&&(S=1),this.x=(p-g)/S,this.y=(h-x)/S,this.z=(u-c)/S,this.w=Math.acos((l+f+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ga=class extends Ln{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:De,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new me(0,0,t,e),this.scissorTest=!1,this.viewport=new me(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new ze({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:De,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],A=o.images?o.images[0]:o.image;A.width=t,A.height=e,A.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=A.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new rs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},nn=class extends ga{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Gs=class extends ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=_e,this.minFilter=_e,this.wrapR=dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var va=class extends ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=_e,this.minFilter=_e,this.wrapR=dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var pe=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,A,l,c,h,u,f,g,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,A,l,c,h,u,f,g,x,p)}set(t,e,n,s,r,a,o,A,l,c,h,u,f,g,x,p){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=A,d[2]=l,d[6]=c,d[10]=h,d[14]=u,d[3]=f,d[7]=g,d[11]=x,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Hi.setFromMatrixColumn(t,0).length(),r=1/Hi.setFromMatrixColumn(t,1).length(),a=1/Hi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),A=Math.cos(s),l=Math.sin(s),c=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let u=a*c,f=a*h,g=o*c,x=o*h;e[0]=A*c,e[4]=-A*h,e[8]=l,e[1]=f+g*l,e[5]=u-x*l,e[9]=-o*A,e[2]=x-u*l,e[6]=g+f*l,e[10]=a*A}else if(t.order==="YXZ"){let u=A*c,f=A*h,g=l*c,x=l*h;e[0]=u+x*o,e[4]=g*o-f,e[8]=a*l,e[1]=a*h,e[5]=a*c,e[9]=-o,e[2]=f*o-g,e[6]=x+u*o,e[10]=a*A}else if(t.order==="ZXY"){let u=A*c,f=A*h,g=l*c,x=l*h;e[0]=u-x*o,e[4]=-a*h,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*c,e[9]=x-u*o,e[2]=-a*l,e[6]=o,e[10]=a*A}else if(t.order==="ZYX"){let u=a*c,f=a*h,g=o*c,x=o*h;e[0]=A*c,e[4]=g*l-f,e[8]=u*l+x,e[1]=A*h,e[5]=x*l+u,e[9]=f*l-g,e[2]=-l,e[6]=o*A,e[10]=a*A}else if(t.order==="YZX"){let u=a*A,f=a*l,g=o*A,x=o*l;e[0]=A*c,e[4]=x-u*h,e[8]=g*h+f,e[1]=h,e[5]=a*c,e[9]=-o*c,e[2]=-l*c,e[6]=f*h+g,e[10]=u-x*h}else if(t.order==="XZY"){let u=a*A,f=a*l,g=o*A,x=o*l;e[0]=A*c,e[4]=-h,e[8]=l*c,e[1]=u*h+x,e[5]=a*c,e[9]=f*h-g,e[2]=g*h-f,e[6]=o*c,e[10]=x*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose($h,t,tu)}lookAt(t,e,n){let s=this.elements;return $e.subVectors(t,e),$e.lengthSq()===0&&($e.z=1),$e.normalize(),ai.crossVectors(n,$e),ai.lengthSq()===0&&(Math.abs(n.z)===1?$e.x+=1e-4:$e.z+=1e-4,$e.normalize(),ai.crossVectors(n,$e)),ai.normalize(),Dr.crossVectors($e,ai),s[0]=ai.x,s[4]=Dr.x,s[8]=$e.x,s[1]=ai.y,s[5]=Dr.y,s[9]=$e.y,s[2]=ai.z,s[6]=Dr.z,s[10]=$e.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],A=n[8],l=n[12],c=n[1],h=n[5],u=n[9],f=n[13],g=n[2],x=n[6],p=n[10],d=n[14],S=n[3],C=n[7],y=n[11],B=n[15],E=s[0],m=s[4],M=s[8],z=s[12],I=s[1],V=s[5],j=s[9],L=s[13],K=s[2],q=s[6],st=s[10],Z=s[14],tt=s[3],H=s[7],At=s[11],vt=s[15];return r[0]=a*E+o*I+A*K+l*tt,r[4]=a*m+o*V+A*q+l*H,r[8]=a*M+o*j+A*st+l*At,r[12]=a*z+o*L+A*Z+l*vt,r[1]=c*E+h*I+u*K+f*tt,r[5]=c*m+h*V+u*q+f*H,r[9]=c*M+h*j+u*st+f*At,r[13]=c*z+h*L+u*Z+f*vt,r[2]=g*E+x*I+p*K+d*tt,r[6]=g*m+x*V+p*q+d*H,r[10]=g*M+x*j+p*st+d*At,r[14]=g*z+x*L+p*Z+d*vt,r[3]=S*E+C*I+y*K+B*tt,r[7]=S*m+C*V+y*q+B*H,r[11]=S*M+C*j+y*st+B*At,r[15]=S*z+C*L+y*Z+B*vt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],A=t[9],l=t[13],c=t[2],h=t[6],u=t[10],f=t[14],g=t[3],x=t[7],p=t[11],d=t[15],S=A*f-l*u,C=o*f-l*h,y=o*u-A*h,B=a*f-l*c,E=a*u-A*c,m=a*h-o*c;return e*(x*S-p*C+d*y)-n*(g*S-p*B+d*E)+s*(g*C-x*B+d*m)-r*(g*y-x*E+p*m)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],A=t[2],l=t[6],c=t[10];return e*(a*c-o*l)-n*(r*c-o*A)+s*(r*l-a*A)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],A=t[6],l=t[7],c=t[8],h=t[9],u=t[10],f=t[11],g=t[12],x=t[13],p=t[14],d=t[15],S=e*o-n*a,C=e*A-s*a,y=e*l-r*a,B=n*A-s*o,E=n*l-r*o,m=s*l-r*A,M=c*x-h*g,z=c*p-u*g,I=c*d-f*g,V=h*p-u*x,j=h*d-f*x,L=u*d-f*p,K=S*L-C*j+y*V+B*I-E*z+m*M;if(K===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/K;return t[0]=(o*L-A*j+l*V)*q,t[1]=(s*j-n*L-r*V)*q,t[2]=(x*m-p*E+d*B)*q,t[3]=(u*E-h*m-f*B)*q,t[4]=(A*I-a*L-l*z)*q,t[5]=(e*L-s*I+r*z)*q,t[6]=(p*y-g*m-d*C)*q,t[7]=(c*m-u*y+f*C)*q,t[8]=(a*j-o*I+l*M)*q,t[9]=(n*I-e*j-r*M)*q,t[10]=(g*E-x*y+d*S)*q,t[11]=(h*y-c*E-f*S)*q,t[12]=(o*z-a*V-A*M)*q,t[13]=(e*V-n*z+s*M)*q,t[14]=(x*C-g*B-p*S)*q,t[15]=(c*B-h*C+u*S)*q,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,A=t.z,l=r*a,c=r*o;return this.set(l*a+n,l*o-s*A,l*A+s*o,0,l*o+s*A,c*o+n,c*A-s*a,0,l*A-s*o,c*A+s*a,r*A*A+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,A=e._w,l=r+r,c=a+a,h=o+o,u=r*l,f=r*c,g=r*h,x=a*c,p=a*h,d=o*h,S=A*l,C=A*c,y=A*h,B=n.x,E=n.y,m=n.z;return s[0]=(1-(x+d))*B,s[1]=(f+y)*B,s[2]=(g-C)*B,s[3]=0,s[4]=(f-y)*E,s[5]=(1-(u+d))*E,s[6]=(p+S)*E,s[7]=0,s[8]=(g+C)*m,s[9]=(p-S)*m,s[10]=(1-(u+x))*m,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Hi.set(s[0],s[1],s[2]).length(),o=Hi.set(s[4],s[5],s[6]).length(),A=Hi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),vn.copy(this);let l=1/a,c=1/o,h=1/A;return vn.elements[0]*=l,vn.elements[1]*=l,vn.elements[2]*=l,vn.elements[4]*=c,vn.elements[5]*=c,vn.elements[6]*=c,vn.elements[8]*=h,vn.elements[9]*=h,vn.elements[10]*=h,e.setFromRotationMatrix(vn),n.x=a,n.y=o,n.z=A,this}makePerspective(t,e,n,s,r,a,o=pn,A=!1){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),g,x;if(A)g=r/(a-r),x=a*r/(a-r);else if(o===pn)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===is)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=pn,A=!1){let l=this.elements,c=2/(e-t),h=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),g,x;if(A)g=1/(a-r),x=a/(a-r);else if(o===pn)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===is)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Hi=new W,vn=new pe,$h=new W(0,0,0),tu=new W(1,1,1),ai=new W,Dr=new W,$e=new W,Cl=new pe,Bl=new Un,Zn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],A=s[1],l=s[5],c=s[9],h=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(A,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ae(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(A,r));break;case"ZYX":this._y=Math.asin(-ae(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(A,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ae(A,-1,1)),Math.abs(A)<.9999999?(this._x=Math.atan2(-c,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,f),this._y=0);break;default:jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Cl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Cl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Bl.setFromEuler(this),this.setFromQuaternion(Bl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Zn.DEFAULT_ORDER="XYZ";var as=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},eu=0,Tl=new W,ki=new Un,Wn=new pe,Rr=new W,Ds=new W,nu=new W,iu=new Un,Pl=new W(1,0,0),Il=new W(0,1,0),Dl=new W(0,0,1),Rl={type:"added"},su={type:"removed"},Gi={type:"childadded",child:null},ko={type:"childremoved",child:null},Go=!0,Vo=!0,Xe=class i extends Ln{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:eu++}),this.uuid=ws(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new W,e=new Zn,n=new Un,s=new W(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pe},normalMatrix:{value:new Yt}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=Go,this.matrixWorldAutoUpdate=Vo,this.matrixWorldNeedsUpdate=!1,this.layers=new as,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ki.setFromAxisAngle(t,e),this.quaternion.multiply(ki),this}rotateOnWorldAxis(t,e){return ki.setFromAxisAngle(t,e),this.quaternion.premultiply(ki),this}rotateX(t){return this.rotateOnAxis(Pl,t)}rotateY(t){return this.rotateOnAxis(Il,t)}rotateZ(t){return this.rotateOnAxis(Dl,t)}translateOnAxis(t,e){return Tl.copy(t).applyQuaternion(this.quaternion),this.position.add(Tl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Pl,t)}translateY(t){return this.translateOnAxis(Il,t)}translateZ(t){return this.translateOnAxis(Dl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Wn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Rr.copy(t):Rr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ds.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wn.lookAt(Ds,Rr,this.up):Wn.lookAt(Rr,Ds,this.up),this.quaternion.setFromRotationMatrix(Wn),s&&(Wn.extractRotation(s.matrixWorld),ki.setFromRotationMatrix(Wn),this.quaternion.premultiply(ki.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Kt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Rl),Gi.child=t,this.dispatchEvent(Gi),Gi.child=null):Kt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(su),ko.child=t,this.dispatchEvent(ko),ko.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Wn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Wn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Wn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Rl),Gi.child=t,this.dispatchEvent(Gi),Gi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ds,t,nu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ds,iu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,A){return o[A.uuid]===void 0&&(o[A.uuid]=A.toJSON(t)),A.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let A=o.shapes;if(Array.isArray(A))for(let l=0,c=A.length;l<c;l++){let h=A[l];r(t.shapes,h)}else r(t.shapes,A)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let A=0,l=this.material.length;A<l;A++)o.push(r(t.materials,this.material[A]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let A=this.animations[o];s.animations.push(r(t.animations,A))}}if(e){let o=a(t.geometries),A=a(t.materials),l=a(t.textures),c=a(t.images),h=a(t.shapes),u=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),A.length>0&&(n.materials=A),l.length>0&&(n.textures=l),c.length>0&&(n.images=c),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let A=[];for(let l in o){let c=o[l];delete c.metadata,A.push(c)}return A}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Pn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Go}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Pn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Go=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Pn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Vo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Pn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Vo=t}};Xe.DEFAULT_UP=new W(0,1,0);var We=class extends Xe{constructor(){super(),this.isGroup=!0,this.type="Group"}},ru={type:"move"},os=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new We,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new We,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new We,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,A=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,n),d=this._getHandJoint(l,x);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=c.position.distanceTo(h.position),f=.02,g=.005;l.inputState.pinching&&u>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else A!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(A.matrix.fromArray(r.transform.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale),A.matrixWorldNeedsUpdate=!0,r.linearVelocity?(A.hasLinearVelocity=!0,A.linearVelocity.copy(r.linearVelocity)):A.hasLinearVelocity=!1,r.angularVelocity?(A.hasAngularVelocity=!0,A.angularVelocity.copy(r.angularVelocity)):A.hasAngularVelocity=!1,A.eventsEnabled&&A.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ru)))}return o!==null&&(o.visible=s!==null),A!==null&&(A.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new We;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},kc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xn={h:0,s:0,l:0},wi={h:0,s:0,l:0};function Wo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var te=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ie){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ae.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ae.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ae.workingColorSpace){if(t=Yh(t,1),e=ae(e,0,1),n=ae(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Wo(a,r,t+1/3),this.g=Wo(a,r,t),this.b=Wo(a,r,t-1/3)}return Ae.colorSpaceToWorking(this,s),this}setStyle(t,e=Ie){function n(r){r!==void 0&&parseFloat(r)<1&&jt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:jt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ie){let n=kc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=jn(t.r),this.g=jn(t.g),this.b=jn(t.b),this}copyLinearToSRGB(t){return this.r=$i(t.r),this.g=$i(t.g),this.b=$i(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ie){return Ae.workingToColorSpace(Fe.copy(this),t),Math.round(ae(Fe.r*255,0,255))*65536+Math.round(ae(Fe.g*255,0,255))*256+Math.round(ae(Fe.b*255,0,255))}getHexString(t=Ie){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ae.workingColorSpace){Ae.workingToColorSpace(Fe.copy(this),e);let n=Fe.r,s=Fe.g,r=Fe.b,a=Math.max(n,s,r),o=Math.min(n,s,r),A,l,c=(o+a)/2;if(o===a)A=0,l=0;else{let h=a-o;switch(l=c<=.5?h/(a+o):h/(2-a-o),a){case n:A=(s-r)/h+(s<r?6:0);break;case s:A=(r-n)/h+2;break;case r:A=(n-s)/h+4;break}A/=6}return t.h=A,t.s=l,t.l=c,t}getRGB(t,e=Ae.workingColorSpace){return Ae.workingToColorSpace(Fe.copy(this),e),t.r=Fe.r,t.g=Fe.g,t.b=Fe.b,t}getStyle(t=Ie){Ae.workingToColorSpace(Fe.copy(this),t);let e=Fe.r,n=Fe.g,s=Fe.b;return t!==Ie?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(xn),this.setHSL(xn.h+t,xn.s+e,xn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(xn),t.getHSL(wi),xn.s===0&&(xn.h=wi.h),wi.s===0&&(wi.h=xn.h);let n=No(xn.h,wi.h,e),s=No(xn.s,wi.s,e),r=No(xn.l,wi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fe=new te;te.NAMES=kc;var As=class extends Xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zn,this.environmentIntensity=1,this.environmentRotation=new Zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},_n=new W,Xn=new W,Xo=new W,Yn=new W,Vi=new W,Wi=new W,Ll=new W,Yo=new W,qo=new W,Jo=new W,Ko=new me,jo=new me,Zo=new me,Vs=class i{constructor(t=new W,e=new W,n=new W){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),_n.subVectors(t,e),s.cross(_n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){_n.subVectors(s,e),Xn.subVectors(n,e),Xo.subVectors(t,e);let a=_n.dot(_n),o=_n.dot(Xn),A=_n.dot(Xo),l=Xn.dot(Xn),c=Xn.dot(Xo),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;let u=1/h,f=(l*A-o*c)*u,g=(a*c-o*A)*u;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Yn)===null?!1:Yn.x>=0&&Yn.y>=0&&Yn.x+Yn.y<=1}static getInterpolation(t,e,n,s,r,a,o,A){return this.getBarycoord(t,e,n,s,Yn)===null?(A.x=0,A.y=0,"z"in A&&(A.z=0),"w"in A&&(A.w=0),null):(A.setScalar(0),A.addScaledVector(r,Yn.x),A.addScaledVector(a,Yn.y),A.addScaledVector(o,Yn.z),A)}static getInterpolatedAttribute(t,e,n,s,r,a){return Ko.setScalar(0),jo.setScalar(0),Zo.setScalar(0),Ko.fromBufferAttribute(t,e),jo.fromBufferAttribute(t,n),Zo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ko,r.x),a.addScaledVector(jo,r.y),a.addScaledVector(Zo,r.z),a}static isFrontFacing(t,e,n,s){return _n.subVectors(n,e),Xn.subVectors(t,e),_n.cross(Xn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return _n.subVectors(this.c,this.b),Xn.subVectors(this.a,this.b),_n.cross(Xn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Vi.subVectors(s,n),Wi.subVectors(r,n),Yo.subVectors(t,n);let A=Vi.dot(Yo),l=Wi.dot(Yo);if(A<=0&&l<=0)return e.copy(n);qo.subVectors(t,s);let c=Vi.dot(qo),h=Wi.dot(qo);if(c>=0&&h<=c)return e.copy(s);let u=A*h-c*l;if(u<=0&&A>=0&&c<=0&&A-c>0)return a=A/(A-c),e.copy(n).addScaledVector(Vi,a);Jo.subVectors(t,r);let f=Vi.dot(Jo),g=Wi.dot(Jo);if(g>=0&&f<=g)return e.copy(r);let x=f*l-A*g;if(x<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(Wi,o);let p=c*g-f*h;if(p<=0&&h-c>=0&&f-g>=0)return Ll.subVectors(r,s),o=(h-c)/(h-c+(f-g)),e.copy(s).addScaledVector(Ll,o);let d=1/(p+x+u);return a=x*d,o=u*d,e.copy(n).addScaledVector(Vi,a).addScaledVector(Wi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ci=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(yn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(yn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=yn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,yn):yn.fromBufferAttribute(r,a),yn.applyMatrix4(t.matrixWorld),this.expandByPoint(yn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Lr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Lr.copy(n.boundingBox)),Lr.applyMatrix4(t.matrixWorld),this.union(Lr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,yn),yn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Rs),Ur.subVectors(this.max,Rs),Xi.subVectors(t.a,Rs),Yi.subVectors(t.b,Rs),qi.subVectors(t.c,Rs),!$o(au,Xi,Yi,qi,Ur)))return!1;oi.subVectors(Yi,Xi),Ai.subVectors(qi,Yi),Si.subVectors(Xi,qi);let e=[0,-oi.z,oi.y,0,-Ai.z,Ai.y,0,-Si.z,Si.y,oi.z,0,-oi.x,Ai.z,0,-Ai.x,Si.z,0,-Si.x,-oi.y,oi.x,0,-Ai.y,Ai.x,0,-Si.y,Si.x,0];return $o(e,Xi,Yi,qi,Ur)?(Fr.crossVectors(oi,Ai),e=[Fr.x,Fr.y,Fr.z],$o(e,Xi,Yi,qi,Ur)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,yn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(yn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(qn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},qn=[new W,new W,new W,new W,new W,new W,new W,new W],yn=new W,Lr=new ci,Xi=new W,Yi=new W,qi=new W,oi=new W,Ai=new W,Si=new W,Rs=new W,Ur=new W,Fr=new W,bi=new W,au=[1,0,0,0,1,0,0,0,1];function $o(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){bi.fromArray(i,r);let o=s.x*Math.abs(bi.x)+s.y*Math.abs(bi.y)+s.z*Math.abs(bi.z),A=t.dot(bi),l=e.dot(bi),c=n.dot(bi);if(Math.max(-Math.max(A,l,c),Math.min(A,l,c))>o)return!1}return!0}var Se=new W,Nr=new gt,ou=0,Dn=class extends Ln{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ou++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Nc,this.updateRanges=[],this.gpuType=Je,this.version=0,this._normalizationScale=t!==void 0?KA(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Nr.fromBufferAttribute(this,e),Nr.applyMatrix3(t),this.setXY(e,Nr.x,Nr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix3(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix4(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyNormalMatrix(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.transformDirection(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):qh(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Jh(t,this.array)}};var Ws=class extends Dn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Xs=class extends Dn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var fe=class extends Dn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Au=new ci,Ls=new W,tA=new W,ls=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Au.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ls.subVectors(t,this.center);let e=Ls.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ls,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(tA.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ls.copy(t.center).add(tA)),this.expandByPoint(Ls.copy(t.center).sub(tA))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},lu=0,fn=new pe,eA=new Xe,Ji=new W,tn=new ci,Us=new ci,Bn=new W,Or=new W,Qr=new W,Ye=class i extends Ln{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lu++}),this.uuid=ws(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Vh(t)?Xs:Ws)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Yt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return fn.makeRotationFromQuaternion(t),this.applyMatrix4(fn),this}rotateX(t){return fn.makeRotationX(t),this.applyMatrix4(fn),this}rotateY(t){return fn.makeRotationY(t),this.applyMatrix4(fn),this}rotateZ(t){return fn.makeRotationZ(t),this.applyMatrix4(fn),this}translate(t,e,n){return fn.makeTranslation(t,e,n),this.applyMatrix4(fn),this}scale(t,e,n){return fn.makeScale(t,e,n),this.applyMatrix4(fn),this}lookAt(t){return eA.lookAt(t),eA.updateMatrix(),this.applyMatrix4(eA.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ji).negate(),this.translate(Ji.x,Ji.y,Ji.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new fe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ci);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];tn.setFromBufferAttribute(r),this.morphTargetsRelative?(Or.addVectors(this.boundingBox.min,tn.min),Qr.addVectors(this.boundingBox.max,tn.max),this.boundingBox.expandByPoint(Or),this.boundingBox.expandByPoint(Qr)):(this.boundingBox.expandByPoint(tn.min),this.boundingBox.expandByPoint(tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ls);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let n=this.boundingSphere.center;if(tn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Us.setFromBufferAttribute(o),this.morphTargetsRelative?(Or.addVectors(tn.min,Us.min),Qr.addVectors(tn.max,Us.max),tn.expandByPoint(Or),tn.expandByPoint(Qr)):(tn.expandByPoint(Us.min),tn.expandByPoint(Us.max))}tn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Bn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Bn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],A=this.morphTargetsRelative;for(let l=0,c=o.count;l<c;l++)Bn.fromBufferAttribute(o,l),A&&(Ji.fromBufferAttribute(t,l),Bn.add(Ji)),s=Math.max(s,n.distanceToSquared(Bn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Dn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],A=[],l=new Uint8Array(n.count);for(let z=0;z<n.count;z++)o[z]=new W,A[z]=new W;let c=new W,h=new W,u=new W,f=new gt,g=new gt,x=new gt,p=new W,d=new W;function S(z,I,V){l[z]=l[I]=l[V]=1,c.fromBufferAttribute(n,z),h.fromBufferAttribute(n,I),u.fromBufferAttribute(n,V),f.fromBufferAttribute(r,z),g.fromBufferAttribute(r,I),x.fromBufferAttribute(r,V),h.sub(c),u.sub(c),g.sub(f),x.sub(f);let j=1/(g.x*x.y-x.x*g.y);isFinite(j)&&(p.copy(h).multiplyScalar(x.y).addScaledVector(u,-g.y).multiplyScalar(j),d.copy(u).multiplyScalar(g.x).addScaledVector(h,-x.x).multiplyScalar(j),o[z].add(p),o[I].add(p),o[V].add(p),A[z].add(d),A[I].add(d),A[V].add(d))}let C=this.groups;C.length===0&&(C=[{start:0,count:t.count}]);for(let z=0,I=C.length;z<I;++z){let V=C[z],j=V.start,L=V.count;for(let K=j,q=Math.min(t.count,j+L);K<q;K+=3)S(t.getX(K+0),t.getX(K+1),t.getX(K+2))}let y=new W,B=new W,E=new W,m=new W;function M(z){E.fromBufferAttribute(s,z),m.copy(E);let I=o[z];y.copy(I),y.sub(E.multiplyScalar(E.dot(I))).normalize(),y.lengthSq()===0&&(Math.abs(m.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(m,y).normalize()),B.crossVectors(m,I);let j=B.dot(A[z])<0?-1:1;a.setXYZW(z,y.x,y.y,y.z,j)}for(let z=0,I=n.count;z<I;++z)l[z]&&M(z);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Dn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new W,r=new W,a=new W,o=new W,A=new W,l=new W,c=new W,h=new W;if(t)for(let u=0,f=t.count;u<f;u+=3){let g=t.getX(u+0),x=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,p),c.subVectors(a,r),h.subVectors(s,r),c.cross(h),o.fromBufferAttribute(n,g),A.fromBufferAttribute(n,x),l.fromBufferAttribute(n,p),o.add(c),A.add(c),l.add(c),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,A.x,A.y,A.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),c.subVectors(a,r),h.subVectors(s,r),c.cross(h),n.setXYZ(u+0,c.x,c.y,c.z),n.setXYZ(u+1,c.x,c.y,c.z),n.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Bn.fromBufferAttribute(t,e),Bn.normalize(),t.setXYZ(e,Bn.x,Bn.y,Bn.z)}toNonIndexed(){function t(o,A){let l=o.array,c=o.itemSize,h=o.normalized,u=new l.constructor(A.length*c),f=0,g=0;for(let x=0,p=A.length;x<p;x++){o.isInterleavedBufferAttribute?f=A[x]*o.data.stride+o.offset:f=A[x]*c;for(let d=0;d<c;d++)u[g++]=l[f++]}return new Dn(u,c,h)}if(this.index===null)return jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let A=s[o],l=t(A,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let A=[],l=r[o];for(let c=0,h=l.length;c<h;c++){let u=l[c],f=t(u,n);A.push(f)}e.morphAttributes[o]=A}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,A=a.length;o<A;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let A=this.parameters;for(let l in A)A[l]!==void 0&&(t[l]=A[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let A in n){let l=n[A];t.data.attributes[A]=l.toJSON(t.data)}let s={},r=!1;for(let A in this.morphAttributes){let l=this.morphAttributes[A],c=[];for(let h=0,u=l.length;h<u;h++){let f=l[h];c.push(f.toJSON(t.data))}c.length>0&&(s[A]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let c=s[l];this.setAttribute(l,c.clone(e))}let r=t.morphAttributes;for(let l in r){let c=[],h=r[l];for(let u=0,f=h.length;u<f;u++)c.push(h[u].clone(e));this.morphAttributes[l]=c}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,c=a.length;l<c;l++){let h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let A=t.boundingSphere;return A!==null&&(this.boundingSphere=A.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var nA=new W,cu=new W,hu=new Yt,en=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=nA.subVectors(n,e).cross(cu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(nA),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||hu.getNormalMatrix(t),s=this.coplanarPoint(nA).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},uu=0,$n=class extends Ln{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:uu++}),this.uuid=ws(),this.name="",this.type="Material",this.blending=Ms,this.side=vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bA,this.blendDst=CA,this.blendEquation=Ui,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new te(0,0,0),this.blendAlpha=0,this.depthFunc=ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ic,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=aa,this.stencilZFail=aa,this.stencilZPass=aa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){jt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let A=r[o];delete A.metadata,a.push(A)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new te().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new en().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new gt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new gt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Jn=new W,iA=new W,zr=new W,Hr=new W,Ys=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Jn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Jn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Jn.copy(this.origin).addScaledVector(this.direction,e),Jn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){iA.copy(t).add(e).multiplyScalar(.5),zr.copy(e).sub(t).normalize(),Hr.copy(this.origin).sub(iA);let r=t.distanceTo(e)*.5,a=-this.direction.dot(zr),o=Hr.dot(this.direction),A=-Hr.dot(zr),l=Hr.lengthSq(),c=Math.abs(1-a*a),h,u,f,g;if(c>0)if(h=a*A-o,u=a*o-A,g=r*c,h>=0)if(u>=-g)if(u<=g){let x=1/c;h*=x,u*=x,f=h*(h+a*u+2*o)+u*(a*h+u+2*A)+l}else u=r,h=Math.max(0,-(a*u+o)),f=-h*h+u*(u+2*A)+l;else u=-r,h=Math.max(0,-(a*u+o)),f=-h*h+u*(u+2*A)+l;else u<=-g?(h=Math.max(0,-(-a*r+o)),u=h>0?-r:Math.min(Math.max(-r,-A),r),f=-h*h+u*(u+2*A)+l):u<=g?(h=0,u=Math.min(Math.max(-r,-A),r),f=u*(u+2*A)+l):(h=Math.max(0,-(a*r+o)),u=h>0?r:Math.min(Math.max(-r,-A),r),f=-h*h+u*(u+2*A)+l);else u=a>0?-r:r,h=Math.max(0,-(a*u+o)),f=-h*h+u*(u+2*A)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(iA).addScaledVector(zr,u),f}intersectSphere(t,e){if(t.radius<0)return null;Jn.subVectors(t.center,this.origin);let n=Jn.dot(this.direction),s=Jn.dot(Jn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,A=n+a;return A<0?null:o<0?this.at(A,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,A,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),c>=0?(r=(t.min.y-u.y)*c,a=(t.max.y-u.y)*c):(r=(t.max.y-u.y)*c,a=(t.min.y-u.y)*c),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(t.min.z-u.z)*h,A=(t.max.z-u.z)*h):(o=(t.max.z-u.z)*h,A=(t.min.z-u.z)*h),n>A||o>s)||((o>n||n!==n)&&(n=o),(A<s||s!==s)&&(s=A),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Jn)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,A=o.x,l=o.y,c=o.z,h=t.x-a.x,u=t.y-a.y,f=t.z-a.z,g=e.x-a.x,x=e.y-a.y,p=e.z-a.z,d=n.x-a.x,S=n.y-a.y,C=n.z-a.z,y=Math.abs(A),B=Math.abs(l),E=Math.abs(c),m,M,z,I,V,j,L,K,q,st,Z,tt;if(y>=B&&y>=E?(z=A,j=h,q=g,tt=d,A>=0?(m=l,M=c,I=u,V=f,L=x,K=p,st=S,Z=C):(m=c,M=l,I=f,V=u,L=p,K=x,st=C,Z=S)):B>=E?(z=l,j=u,q=x,tt=S,l>=0?(m=c,M=A,I=f,V=h,L=p,K=g,st=C,Z=d):(m=A,M=c,I=h,V=f,L=g,K=p,st=d,Z=C)):(z=c,j=f,q=p,tt=C,c>=0?(m=A,M=l,I=h,V=u,L=g,K=x,st=d,Z=S):(m=l,M=A,I=u,V=h,L=x,K=g,st=S,Z=d)),z===0)return null;let H=m/z,At=M/z,vt=1/z,Lt=I-H*j,Xt=V-At*j,ot=L-H*q,Et=K-At*q,Pt=st-H*tt,zt=Z-At*tt,w=Pt*Et-zt*ot,R=Lt*zt-Xt*Pt,T=ot*Xt-Et*Lt;if(s){if(w<0||R<0||T<0)return null}else if((w<0||R<0||T<0)&&(w>0||R>0||T>0))return null;let N=w+R+T;if(N===0)return null;let ut=vt*(w*j+R*q+T*tt);return(N>0?ut<0:ut>0)?null:this.at(ut/N,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ti=class extends $n{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=BA,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ul=new pe,Ci=new Ys,kr=new ls,Fl=new W,Gr=new W,Vr=new W,Wr=new W,Nl=new W,Ol=new W,Ql=new W,Xr=new gt,Yr=new gt,qr=new gt,sA=new me,Jr=new me,zl=new W,Kr=new W,He=class extends Xe{constructor(t=new Ye,e=new Ti){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let A=this.morphTargetInfluences;if(a&&A){Jr.setScalar(0);for(let l=0,c=a.length;l<c;l++){let h=A[l];h!==0&&(sA.fromBufferAttribute(a[l],e),o?Jr.addScaledVector(sA,h):Jr.addScaledVector(sA.sub(n),h))}n.add(Jr)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),kr.copy(n.boundingSphere),kr.applyMatrix4(r),Ci.copy(t.ray).recast(t.near),!(kr.containsPoint(Ci.origin)===!1&&(Ci.intersectSphere(kr,Fl)===null||Ci.origin.distanceToSquared(Fl)>(t.far-t.near)**2))&&(Ul.copy(r).invert(),Ci.copy(t.ray).applyMatrix4(Ul),!(n.boundingBox!==null&&Ci.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ci)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,A=r.attributes.position,l=r.attributes.uv,c=r.attributes.uv1,h=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){let p=u[g],d=a[p.materialIndex],S=Math.max(p.start,f.start),C=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let y=S,B=C;y<B;y+=3){let E=o.getX(y),m=o.getX(y+1),M=o.getX(y+2);s=jr(this,d,t,n,l,c,h,E,m,M),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let p=g,d=x;p<d;p+=3){let S=o.getX(p),C=o.getX(p+1),y=o.getX(p+2);s=jr(this,a,t,n,l,c,h,S,C,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(A!==void 0)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){let p=u[g],d=a[p.materialIndex],S=Math.max(p.start,f.start),C=Math.min(A.count,Math.min(p.start+p.count,f.start+f.count));for(let y=S,B=C;y<B;y+=3){let E=y,m=y+1,M=y+2;s=jr(this,d,t,n,l,c,h,E,m,M),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(A.count,f.start+f.count);for(let p=g,d=x;p<d;p+=3){let S=p,C=p+1,y=p+2;s=jr(this,a,t,n,l,c,h,S,C,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function fu(i,t,e,n,s,r,a,o){let A;if(t.side===ke?A=n.intersectTriangle(a,r,s,!0,o):A=n.intersectTriangle(s,r,a,t.side===vi,o),A===null)return null;Kr.copy(o),Kr.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Kr);return l<e.near||l>e.far?null:{distance:l,point:Kr.clone(),object:i}}function jr(i,t,e,n,s,r,a,o,A,l){i.getVertexAttribute("position",o,Gr),i.getVertexAttribute("position",A,Vr),i.getVertexAttribute("position",l,Wr);let c=fu(i,t,e,n,Gr,Vr,Wr,zl);if(c){let h=new W;Vs.getBarycoord(zl,Gr,Vr,Wr,h),s&&(i.getVertexAttribute("uv",o,Xr),i.getVertexAttribute("uv",A,Yr),i.getVertexAttribute("uv",l,qr),c.uv=new gt().addScaledVector(Xr,h.x).addScaledVector(Yr,h.y).addScaledVector(qr,h.z)),r&&(i.getVertexAttribute("uv1",o,Xr),i.getVertexAttribute("uv1",A,Yr),i.getVertexAttribute("uv1",l,qr),c.uv1=new gt().addScaledVector(Xr,h.x).addScaledVector(Yr,h.y).addScaledVector(qr,h.z)),a&&(i.getVertexAttribute("normal",o,Nl),i.getVertexAttribute("normal",A,Ol),i.getVertexAttribute("normal",l,Ql),c.normal=new W().addScaledVector(Nl,h.x).addScaledVector(Ol,h.y).addScaledVector(Ql,h.z),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let u={a:o,b:A,c:l,normal:new W,materialIndex:0};Vs.getNormal(Gr,Vr,Wr,u.normal),c.face=u,c.barycoord=h}return c}var cs=class extends ze{constructor(t=null,e=1,n=1,s,r,a,o,A,l=_e,c=_e,h,u){super(null,a,o,A,l,c,s,r,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Bi=new ls,du=new gt(.5,.5),Zr=new W,hi=class{constructor(t=new en,e=new en,n=new en,s=new en,r=new en,a=new en){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=pn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],A=r[2],l=r[3],c=r[4],h=r[5],u=r[6],f=r[7],g=r[8],x=r[9],p=r[10],d=r[11],S=r[12],C=r[13],y=r[14],B=r[15];if(s[0].setComponents(l-a,f-c,d-g,B-S).normalize(),s[1].setComponents(l+a,f+c,d+g,B+S).normalize(),s[2].setComponents(l+o,f+h,d+x,B+C).normalize(),s[3].setComponents(l-o,f-h,d-x,B-C).normalize(),n)s[4].setComponents(A,u,p,y).normalize(),s[5].setComponents(l-A,f-u,d-p,B-y).normalize();else if(s[4].setComponents(l-A,f-u,d-p,B-y).normalize(),e===pn)s[5].setComponents(l+A,f+u,d+p,B+y).normalize();else if(e===is)s[5].setComponents(A,u,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Bi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Bi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Bi)}intersectsSprite(t){Bi.center.set(0,0,0);let e=du.distanceTo(t.center);return Bi.radius=.7071067811865476+e,Bi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Bi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Zr.x=s.normal.x>0?t.max.x:t.min.x,Zr.y=s.normal.y>0?t.max.y:t.min.y,Zr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Zr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Hl=new pe,xa=class i{constructor(){this.coordinateSystem=pn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Hl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new hi),n[s].setFromProjectionMatrix(Hl,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new hi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var qs=class extends ze{constructor(t=[],e=ei,n,s,r,a,o,A,l,c){super(t,e,n,s,r,a,o,A,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Pi=class extends ze{constructor(t,e,n,s,r,a,o,A,l){super(t,e,n,s,r,a,o,A,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ti=class extends ze{constructor(t,e,n=En,s,r,a,o=_e,A=_e,l,c=Rn,h=1){if(c!==Rn&&c!==On)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:h};super(u,s,r,a,o,A,c,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new rs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Js=class extends ti{constructor(t,e=En,n=ei,s,r,a=_e,o=_e,A,l=Rn){let c={width:t,height:t,depth:1},h=[c,c,c,c,c,c];super(t,t,e,n,s,r,a,o,A,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ks=class extends ze{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ui=class i extends Ye{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let A=[],l=[],c=[],h=[],u=0,f=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(A),this.setAttribute("position",new fe(l,3)),this.setAttribute("normal",new fe(c,3)),this.setAttribute("uv",new fe(h,2));function g(x,p,d,S,C,y,B,E,m,M,z){let I=y/m,V=B/M,j=y/2,L=B/2,K=E/2,q=m+1,st=M+1,Z=0,tt=0,H=new W;for(let At=0;At<st;At++){let vt=At*V-L;for(let Lt=0;Lt<q;Lt++){let Xt=Lt*I-j;H[x]=Xt*S,H[p]=vt*C,H[d]=K,l.push(H.x,H.y,H.z),H[x]=0,H[p]=0,H[d]=E>0?1:-1,c.push(H.x,H.y,H.z),h.push(Lt/m),h.push(1-At/M),Z+=1}}for(let At=0;At<M;At++)for(let vt=0;vt<m;vt++){let Lt=u+vt+q*At,Xt=u+vt+q*(At+1),ot=u+(vt+1)+q*(At+1),Et=u+(vt+1)+q*At;A.push(Lt,Xt,Et),A.push(Xt,ot,Et),tt+=6}o.addGroup(f,tt,z),f+=tt,u+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var hs=class i extends Ye{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],A=[],l=new W,c=new gt;a.push(0,0,0),o.push(0,0,1),A.push(.5,.5);for(let h=0,u=3;h<=e;h++,u+=3){let f=n+h/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),c.x=(a[u]/t+1)/2,c.y=(a[u+1]/t+1)/2,A.push(c.x,c.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new fe(a,3)),this.setAttribute("normal",new fe(o,3)),this.setAttribute("uv",new fe(A,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},sn=class i extends Ye{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,A=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:A};let l=this;s=Math.floor(s),r=Math.floor(r);let c=[],h=[],u=[],f=[],g=0,x=[],p=n/2,d=0;S(),a===!1&&(t>0&&C(!0),e>0&&C(!1)),this.setIndex(c),this.setAttribute("position",new fe(h,3)),this.setAttribute("normal",new fe(u,3)),this.setAttribute("uv",new fe(f,2));function S(){let y=new W,B=new W,E=0,m=(e-t)/n;for(let M=0;M<=r;M++){let z=[],I=M/r,V=I*(e-t)+t;for(let j=0;j<=s;j++){let L=j/s,K=L*A+o,q=Math.sin(K),st=Math.cos(K);B.x=V*q,B.y=-I*n+p,B.z=V*st,h.push(B.x,B.y,B.z),y.set(q,m,st).normalize(),u.push(y.x,y.y,y.z),f.push(L,1-I),z.push(g++)}x.push(z)}for(let M=0;M<s;M++)for(let z=0;z<r;z++){let I=x[z][M],V=x[z+1][M],j=x[z+1][M+1],L=x[z][M+1];(t>0||z!==0)&&(c.push(I,V,L),E+=3),(e>0||z!==r-1)&&(c.push(V,j,L),E+=3)}l.addGroup(d,E,0),d+=E}function C(y){let B=g,E=new gt,m=new W,M=0,z=y===!0?t:e,I=y===!0?1:-1;for(let j=1;j<=s;j++)h.push(0,p*I,0),u.push(0,I,0),f.push(.5,.5),g++;let V=g;for(let j=0;j<=s;j++){let K=j/s*A+o,q=Math.cos(K),st=Math.sin(K);m.x=z*st,m.y=p*I,m.z=z*q,h.push(m.x,m.y,m.z),u.push(0,I,0),E.x=q*.5+.5,E.y=st*.5*I+.5,f.push(E.x,E.y),g++}for(let j=0;j<s;j++){let L=B+j,K=V+j;y===!0?c.push(K,K+1,L):c.push(K+1,K,L),M+=3}l.addGroup(d,M,y===!0?1:2),d+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},us=class i extends sn{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var rn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){jt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,A=r-1,l;for(;o<=A;)if(s=Math.floor(o+(A-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)A=s-1;else{A=s;break}if(s=A,n[s]===a)return s/(r-1);let c=n[s],u=n[s+1]-c,f=(a-c)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),A=e||(a.isVector2?new gt:new W);return A.copy(o).sub(a).normalize(),A}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new W,s=[],r=[],a=[],o=new W,A=new pe;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new W)}r[0]=new W,a[0]=new W;let l=Number.MAX_VALUE,c=Math.abs(s[0].x),h=Math.abs(s[0].y),u=Math.abs(s[0].z);c<=l&&(l=c,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),u<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(ae(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(A.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ae(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(A.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},fs=class extends rn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,A=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=A}getPoint(t,e=new gt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,A=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=A-this.aX,f=l-this.aY;A=u*c-f*h+this.aX,l=u*h+f*c+this.aY}return n.set(A,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},_a=class extends fs{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function jA(){let i=0,t=0,e=0,n=0;function s(r,a,o,A){i=r,t=o,e=-3*r+3*a-2*o-A,n=2*r-2*a+o+A}return{initCatmullRom:function(r,a,o,A,l){s(a,o,l*(o-r),l*(A-a))},initNonuniformCatmullRom:function(r,a,o,A,l,c,h){let u=(a-r)/l-(o-r)/(l+c)+(o-a)/c,f=(o-a)/c-(A-a)/(c+h)+(A-o)/h;u*=c,f*=c,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var kl=new W,Gl=new W,rA=new jA,aA=new jA,oA=new jA,ds=class extends rn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new W){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),A=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:A===0&&o===r-1&&(o=r-2,A=1);let l,c;this.closed||o>0?l=s[(o-1)%r]:(Gl.subVectors(s[0],s[1]).add(s[0]),l=Gl);let h=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?c=s[(o+2)%r]:(kl.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=kl),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(h),f),x=Math.pow(h.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(c),f);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),rA.initNonuniformCatmullRom(l.x,h.x,u.x,c.x,g,x,p),aA.initNonuniformCatmullRom(l.y,h.y,u.y,c.y,g,x,p),oA.initNonuniformCatmullRom(l.z,h.z,u.z,c.z,g,x,p)}else this.curveType==="catmullrom"&&(rA.initCatmullRom(l.x,h.x,u.x,c.x,this.tension),aA.initCatmullRom(l.y,h.y,u.y,c.y,this.tension),oA.initCatmullRom(l.z,h.z,u.z,c.z,this.tension));return n.set(rA.calc(A),aA.calc(A),oA.calc(A)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new W().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Vl(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,A=i*o;return(2*e-2*n+r+a)*A+(-3*e+3*n-2*r-a)*o+r*i+e}function pu(i,t){let e=1-i;return e*e*t}function mu(i,t){return 2*(1-i)*i*t}function gu(i,t){return i*i*t}function Ns(i,t,e,n){return pu(i,t)+mu(i,e)+gu(i,n)}function vu(i,t){let e=1-i;return e*e*e*t}function xu(i,t){let e=1-i;return 3*e*e*i*t}function _u(i,t){return 3*(1-i)*i*i*t}function yu(i,t){return i*i*i*t}function Os(i,t,e,n,s){return vu(i,t)+xu(i,e)+_u(i,n)+yu(i,s)}var js=class extends rn{constructor(t=new gt,e=new gt,n=new gt,s=new gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new gt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Os(t,s.x,r.x,a.x,o.x),Os(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ya=class extends rn{constructor(t=new W,e=new W,n=new W,s=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new W){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Os(t,s.x,r.x,a.x,o.x),Os(t,s.y,r.y,a.y,o.y),Os(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Zs=class extends rn{constructor(t=new gt,e=new gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new gt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ma=class extends rn{constructor(t=new W,e=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new W){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new W){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$s=class extends rn{constructor(t=new gt,e=new gt,n=new gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new gt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ns(t,s.x,r.x,a.x),Ns(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},tr=class extends rn{constructor(t=new W,e=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new W){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ns(t,s.x,r.x,a.x),Ns(t,s.y,r.y,a.y),Ns(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},er=class extends rn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new gt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,A=s[a===0?a:a-1],l=s[a],c=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return n.set(Vl(o,A.x,l.x,c.x,h.x),Vl(o,A.y,l.y,c.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new gt().fromArray(s))}return this}},Ea=Object.freeze({__proto__:null,ArcCurve:_a,CatmullRomCurve3:ds,CubicBezierCurve:js,CubicBezierCurve3:ya,EllipseCurve:fs,LineCurve:Zs,LineCurve3:Ma,QuadraticBezierCurve:$s,QuadraticBezierCurve3:tr,SplineCurve:er}),wa=class extends rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ea[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],A=o.getLength(),l=A===0?0:1-a/A;return o.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,A=a.getPoints(o);for(let l=0;l<A.length;l++){let c=A[l];n&&n.equals(c)||(e.push(c),n=c)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Ea[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Fn=class extends wa{constructor(t){super(),this.type="Path",this.currentPoint=new gt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Zs(this.currentPoint.clone(),new gt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new $s(this.currentPoint.clone(),new gt(t,e),new gt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new js(this.currentPoint.clone(),new gt(t,e),new gt(n,s),new gt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new er(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,A=this.currentPoint.y;return this.absarc(t+o,e+A,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,A){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+l,e+c,n,s,r,a,o,A),this}absellipse(t,e,n,s,r,a,o,A){let l=new fs(t,e,n,s,r,a,o,A);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},nr=class extends Fn{constructor(t){super(t),this.uuid=ws(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Fn().fromJSON(s))}return this}};function Mu(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Gc(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,A,l;if(n&&(r=Cu(i,t,r,e)),i.length>80*e){o=i[0],A=i[1];let c=o,h=A;for(let u=e;u<s;u+=e){let f=i[u],g=i[u+1];f<o&&(o=f),g<A&&(A=g),f>c&&(c=f),g>h&&(h=g)}l=Math.max(c-o,h-A),l=l!==0?32767/l:0}return ir(r,a,e,o,A,l,0),a}function Gc(i,t,e,n,s){let r;if(s===Ou(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Wl(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Wl(a/n|0,i[a],i[a+1],r);return r&&ps(r,r.next)&&(rr(r),r=r.next),r}function Ii(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ps(e,e.next)||Me(e.prev,e,e.next)===0)){if(rr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ir(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Du(i,n,s,r);let o=i;for(;i.prev!==i.next;){let A=i.prev,l=i.next;if(r?wu(i,n,s,r):Eu(i)){t.push(A.i,i.i,l.i),rr(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=Su(Ii(i),t),ir(i,t,e,n,s,r,2)):a===2&&bu(i,t,e,n,s,r):ir(Ii(i),t,e,n,s,r,1);break}}}function Eu(i){let t=i.prev,e=i,n=i.next;if(Me(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,A=e.y,l=n.y,c=Math.min(s,r,a),h=Math.min(o,A,l),u=Math.max(s,r,a),f=Math.max(o,A,l),g=n.next;for(;g!==t;){if(g.x>=c&&g.x<=u&&g.y>=h&&g.y<=f&&Fs(s,o,r,A,a,l,g.x,g.y)&&Me(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function wu(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Me(s,r,a)>=0)return!1;let o=s.x,A=r.x,l=a.x,c=s.y,h=r.y,u=a.y,f=Math.min(o,A,l),g=Math.min(c,h,u),x=Math.max(o,A,l),p=Math.max(c,h,u),d=fA(f,g,t,e,n),S=fA(x,p,t,e,n),C=i.prevZ,y=i.nextZ;for(;C&&C.z>=d&&y&&y.z<=S;){if(C.x>=f&&C.x<=x&&C.y>=g&&C.y<=p&&C!==s&&C!==a&&Fs(o,c,A,h,l,u,C.x,C.y)&&Me(C.prev,C,C.next)>=0||(C=C.prevZ,y.x>=f&&y.x<=x&&y.y>=g&&y.y<=p&&y!==s&&y!==a&&Fs(o,c,A,h,l,u,y.x,y.y)&&Me(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;C&&C.z>=d;){if(C.x>=f&&C.x<=x&&C.y>=g&&C.y<=p&&C!==s&&C!==a&&Fs(o,c,A,h,l,u,C.x,C.y)&&Me(C.prev,C,C.next)>=0)return!1;C=C.prevZ}for(;y&&y.z<=S;){if(y.x>=f&&y.x<=x&&y.y>=g&&y.y<=p&&y!==s&&y!==a&&Fs(o,c,A,h,l,u,y.x,y.y)&&Me(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Su(i,t){let e=i;do{let n=e.prev,s=e.next.next;!ps(n,s)&&Wc(n,e,e.next,s)&&sr(n,s)&&sr(s,n)&&(t.push(n.i,e.i,s.i),rr(e),rr(e.next),e=i=s),e=e.next}while(e!==i);return Ii(e)}function bu(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Uu(a,o)){let A=Xc(a,o);a=Ii(a,a.next),A=Ii(A,A.next),ir(a,t,e,n,s,r,0),ir(A,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Cu(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,A=r<a-1?t[r+1]*n:i.length,l=Gc(i,o,A,n,!1);l===l.next&&(l.steiner=!0),s.push(Lu(l))}s.sort(Bu);for(let r=0;r<s.length;r++)e=Tu(s[r],e);return e}function Bu(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Tu(i,t){let e=Pu(i,t);if(!e)return t;let n=Xc(e,i);return Ii(n,n.next),Ii(e,e.next)}function Pu(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(ps(i,e))return e;do{if(ps(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>r&&(r=h,a=e.x<e.next.x?e:e.next,h===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,A=a.x,l=a.y,c=1/0;e=a;do{if(n>=e.x&&e.x>=A&&n!==e.x&&Vc(s<l?n:r,s,A,l,s<l?r:n,s,e.x,e.y)){let h=Math.abs(s-e.y)/(n-e.x);sr(e,i)&&(h<c||h===c&&(e.x>a.x||e.x===a.x&&Iu(a,e)))&&(a=e,c=h)}e=e.next}while(e!==o);return a}function Iu(i,t){return Me(i.prev,i,t.prev)<0&&Me(t.next,i,i.next)<0}function Du(i,t,e,n){let s=i;do s.z===0&&(s.z=fA(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Ru(s)}function Ru(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let l=0;l<e&&(o++,a=a.nextZ,!!a);l++);let A=e;for(;o>0||A>0&&a;)o!==0&&(A===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,A--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function fA(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Lu(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Vc(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Fs(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Vc(i,t,e,n,s,r,a,o)}function Uu(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Fu(i,t)&&(sr(i,t)&&sr(t,i)&&Nu(i,t)&&(Me(i.prev,i,t.prev)||Me(i,t.prev,t))||ps(i,t)&&Me(i.prev,i,i.next)>0&&Me(t.prev,t,t.next)>0)}function Me(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ps(i,t){return i.x===t.x&&i.y===t.y}function Wc(i,t,e,n){let s=ta(Me(i,t,e)),r=ta(Me(i,t,n)),a=ta(Me(e,n,i)),o=ta(Me(e,n,t));return!!(s!==r&&a!==o||s===0&&$r(i,e,t)||r===0&&$r(i,n,t)||a===0&&$r(e,i,n)||o===0&&$r(e,t,n))}function $r(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ta(i){return i>0?1:i<0?-1:0}function Fu(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Wc(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function sr(i,t){return Me(i.prev,i,i.next)<0?Me(i,t,i.next)>=0&&Me(i,i.prev,t)>=0:Me(i,t,i.prev)<0||Me(i,i.next,t)<0}function Nu(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Xc(i,t){let e=dA(i.i,i.x,i.y),n=dA(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Wl(i,t,e,n){let s=dA(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function rr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function dA(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ou(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var pA=class{static triangulate(t,e,n=2){return Mu(t,e,n)}},In=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Xl(t),Yl(n,t);let a=t.length;e.forEach(Xl);for(let A=0;A<e.length;A++)s.push(a),a+=e[A].length,Yl(n,e[A]);let o=pA.triangulate(n,s);for(let A=0;A<o.length;A+=3)r.push(o.slice(A,A+3));return r}};function Xl(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Yl(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ar=class i extends Ye{constructor(t=new nr([new gt(.5,.5),new gt(-.5,.5),new gt(-.5,-.5),new gt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,A=t.length;o<A;o++){let l=t[o];a(l)}this.setAttribute("position",new fe(s,3)),this.setAttribute("uv",new fe(r,2)),this.computeVertexNormals();function a(o){let A=[],l=e.curveSegments!==void 0?e.curveSegments:12,c=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,d=e.extrudePath,S=e.UVGenerator!==void 0?e.UVGenerator:Qu,C,y=!1,B,E,m,M;if(d){C=d.getSpacedPoints(c),y=!0,u=!1;let P=d.isCatmullRomCurve3?d.closed:!1;B=d.computeFrenetFrames(c,P),E=new W,m=new W,M=new W}u||(p=0,f=0,g=0,x=0);let z=o.extractPoints(l),I=z.shape,V=z.holes;!In.isClockWise(I)&&(I=I.reverse());for(let P=0,O=V.length;P<O;P++){let F=V[P];In.isClockWise(F)&&(V[P]=F.reverse())}function L(P){let F=10000000000000001e-36,X=P[0];for(let Y=1;Y<=P.length;Y++){let it=Y%P.length,dt=P[it],k=dt.x-X.x,Q=dt.y-X.y,ht=k*k+Q*Q,U=Math.max(Math.abs(dt.x),Math.abs(dt.y),Math.abs(X.x),Math.abs(X.y)),ee=F*U*U;if(ht<=ee){P.splice(it,1),Y--;continue}X=dt}}L(I),V.forEach(L);let K=V.length,q=I;for(let P=0;P<K;P++){let O=V[P];I=I.concat(O)}function st(P,O,F){return O||Kt("ExtrudeGeometry: vec does not exist"),P.clone().addScaledVector(O,F)}let Z=I.length;function tt(P,O,F){let X,Y,it,dt=P.x-O.x,k=P.y-O.y,Q=F.x-P.x,ht=F.y-P.y,U=dt*dt+k*k,ee=dt*ht-k*Q;if(Math.abs(ee)>Number.EPSILON){let Ot=Math.sqrt(U),ne=Math.sqrt(Q*Q+ht*ht),yt=O.x-k/Ot,$t=O.y+dt/Ot,Wt=F.x-ht/ne,Jt=F.y+Q/ne,b=((Wt-yt)*ht-(Jt-$t)*Q)/(dt*ht-k*Q);X=yt+dt*b-P.x,Y=$t+k*b-P.y;let v=X*X+Y*Y;if(v<=2)return new gt(X,Y);it=Math.sqrt(v/2)}else{let Ot=!1;dt>Number.EPSILON?Q>Number.EPSILON&&(Ot=!0):dt<-Number.EPSILON?Q<-Number.EPSILON&&(Ot=!0):Math.sign(k)===Math.sign(ht)&&(Ot=!0),Ot?(X=-k,Y=dt,it=Math.sqrt(U)):(X=dt,Y=k,it=Math.sqrt(U/2))}return new gt(X/it,Y/it)}let H=[];for(let P=0,O=q.length,F=O-1,X=P+1;P<O;P++,F++,X++)F===O&&(F=0),X===O&&(X=0),H[P]=tt(q[P],q[F],q[X]);let At=[],vt,Lt=H.concat();for(let P=0,O=K;P<O;P++){let F=V[P];vt=[];for(let X=0,Y=F.length,it=Y-1,dt=X+1;X<Y;X++,it++,dt++)it===Y&&(it=0),dt===Y&&(dt=0),vt[X]=tt(F[X],F[it],F[dt]);At.push(vt),Lt=Lt.concat(vt)}let Xt;if(p===0)Xt=In.triangulateShape(q,V);else{let P=[],O=[];for(let F=0;F<p;F++){let X=F/p,Y=f*Math.cos(X*Math.PI/2),it=g*Math.sin(X*Math.PI/2)+x;for(let dt=0,k=q.length;dt<k;dt++){let Q=st(q[dt],H[dt],it);R(Q.x,Q.y,-Y),X===0&&P.push(Q)}for(let dt=0,k=K;dt<k;dt++){let Q=V[dt];vt=At[dt];let ht=[];for(let U=0,ee=Q.length;U<ee;U++){let Ot=st(Q[U],vt[U],it);R(Ot.x,Ot.y,-Y),X===0&&ht.push(Ot)}X===0&&O.push(ht)}}Xt=In.triangulateShape(P,O)}let ot=Xt.length,Et=g+x;for(let P=0;P<Z;P++){let O=u?st(I[P],Lt[P],Et):I[P];y?(m.copy(B.normals[0]).multiplyScalar(O.x),E.copy(B.binormals[0]).multiplyScalar(O.y),M.copy(C[0]).add(m).add(E),R(M.x,M.y,M.z)):R(O.x,O.y,0)}for(let P=1;P<=c;P++)for(let O=0;O<Z;O++){let F=u?st(I[O],Lt[O],Et):I[O];y?(m.copy(B.normals[P]).multiplyScalar(F.x),E.copy(B.binormals[P]).multiplyScalar(F.y),M.copy(C[P]).add(m).add(E),R(M.x,M.y,M.z)):R(F.x,F.y,h/c*P)}for(let P=p-1;P>=0;P--){let O=P/p,F=f*Math.cos(O*Math.PI/2),X=g*Math.sin(O*Math.PI/2)+x;for(let Y=0,it=q.length;Y<it;Y++){let dt=st(q[Y],H[Y],X);R(dt.x,dt.y,h+F)}for(let Y=0,it=V.length;Y<it;Y++){let dt=V[Y];vt=At[Y];for(let k=0,Q=dt.length;k<Q;k++){let ht=st(dt[k],vt[k],X);y?R(ht.x,ht.y+C[c-1].y,C[c-1].x+F):R(ht.x,ht.y,h+F)}}}Pt(),zt();function Pt(){let P=s.length/3;if(u){let O=0,F=Z*O;for(let X=0;X<ot;X++){let Y=Xt[X];T(Y[2]+F,Y[1]+F,Y[0]+F)}O=c+p*2,F=Z*O;for(let X=0;X<ot;X++){let Y=Xt[X];T(Y[0]+F,Y[1]+F,Y[2]+F)}}else{for(let O=0;O<ot;O++){let F=Xt[O];T(F[2],F[1],F[0])}for(let O=0;O<ot;O++){let F=Xt[O];T(F[0]+Z*c,F[1]+Z*c,F[2]+Z*c)}}n.addGroup(P,s.length/3-P,0)}function zt(){let P=s.length/3,O=0;w(q,O),O+=q.length;for(let F=0,X=V.length;F<X;F++){let Y=V[F];w(Y,O),O+=Y.length}n.addGroup(P,s.length/3-P,1)}function w(P,O){let F=P.length;for(;--F>=0;){let X=F,Y=F-1;Y<0&&(Y=P.length-1);for(let it=0,dt=c+p*2;it<dt;it++){let k=Z*it,Q=Z*(it+1),ht=O+X+k,U=O+Y+k,ee=O+Y+Q,Ot=O+X+Q;N(ht,U,ee,Ot)}}}function R(P,O,F){A.push(P),A.push(O),A.push(F)}function T(P,O,F){ut(P),ut(O),ut(F);let X=s.length/3,Y=S.generateTopUV(n,s,X-3,X-2,X-1);ft(Y[0]),ft(Y[1]),ft(Y[2])}function N(P,O,F,X){ut(P),ut(O),ut(X),ut(O),ut(F),ut(X);let Y=s.length/3,it=S.generateSideWallUV(n,s,Y-6,Y-3,Y-2,Y-1);ft(it[0]),ft(it[1]),ft(it[3]),ft(it[1]),ft(it[2]),ft(it[3])}function ut(P){s.push(A[P*3+0]),s.push(A[P*3+1]),s.push(A[P*3+2])}function ft(P){r.push(P.x),r.push(P.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return zu(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ea[s.type]().fromJSON(s)),new i(n,t.options)}},Qu={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],A=t[n*3+1],l=t[s*3],c=t[s*3+1];return[new gt(r,a),new gt(o,A),new gt(l,c)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],A=t[e*3+2],l=t[n*3],c=t[n*3+1],h=t[n*3+2],u=t[s*3],f=t[s*3+1],g=t[s*3+2],x=t[r*3],p=t[r*3+1],d=t[r*3+2];return Math.abs(o-c)<Math.abs(a-l)?[new gt(a,1-A),new gt(l,1-h),new gt(u,1-g),new gt(x,1-d)]:[new gt(o,1-A),new gt(c,1-h),new gt(f,1-g),new gt(p,1-d)]}};function zu(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var fi=class i extends Ye{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),A=Math.floor(s),l=o+1,c=A+1,h=t/o,u=e/A,f=[],g=[],x=[],p=[];for(let d=0;d<c;d++){let S=d*u-a;for(let C=0;C<l;C++){let y=C*h-r;g.push(y,-S,0),x.push(0,0,1),p.push(C/o),p.push(1-d/A)}}for(let d=0;d<A;d++)for(let S=0;S<o;S++){let C=S+l*d,y=S+l*(d+1),B=S+1+l*(d+1),E=S+1+l*d;f.push(C,y,E),f.push(y,B,E)}this.setIndex(f),this.setAttribute("position",new fe(g,3)),this.setAttribute("normal",new fe(x,3)),this.setAttribute("uv",new fe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var or=class i extends Ye{constructor(t=new tr(new W(-1,-1,0),new W(-1,1,0),new W(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new W,A=new W,l=new gt,c=new W,h=[],u=[],f=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new fe(h,3)),this.setAttribute("normal",new fe(u,3)),this.setAttribute("uv",new fe(f,2));function x(){for(let C=0;C<e;C++)p(C);p(r===!1?e:0),S(),d()}function p(C){c=t.getPointAt(C/e,c);let y=a.normals[C],B=a.binormals[C];for(let E=0;E<=s;E++){let m=E/s*Math.PI*2,M=Math.sin(m),z=-Math.cos(m);A.x=z*y.x+M*B.x,A.y=z*y.y+M*B.y,A.z=z*y.z+M*B.z,A.normalize(),u.push(A.x,A.y,A.z),o.x=c.x+n*A.x,o.y=c.y+n*A.y,o.z=c.z+n*A.z,h.push(o.x,o.y,o.z)}}function d(){for(let C=1;C<=e;C++)for(let y=1;y<=s;y++){let B=(s+1)*(C-1)+(y-1),E=(s+1)*C+(y-1),m=(s+1)*C+y,M=(s+1)*(C-1)+y;g.push(B,E,M),g.push(E,m,M)}}function S(){for(let C=0;C<=e;C++)for(let y=0;y<=s;y++)l.x=C/e,l.y=y/s,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Ea[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var ms=class extends $n{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new te(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function Oi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(ql(s))s.isRenderTargetTexture?(jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(ql(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Oe(i){let t={};for(let e=0;e<i.length;e++){let n=Oi(i[e]);for(let s in n)t[s]=n[s]}return t}function ql(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Hu(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ZA(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ae.workingColorSpace}var Yc={clone:Oi,merge:Oe},ku=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,an=class extends $n{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ku,this.fragmentShader=Gu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Oi(t.uniforms),this.uniformsGroups=Hu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new te().setHex(s.value);break;case"v2":this.uniforms[n].value=new gt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new W().fromArray(s.value);break;case"v4":this.uniforms[n].value=new me().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Yt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new pe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Sa=class extends an{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},di=class extends $n{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Eo,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ba=class extends $n{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Tc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ca=class extends $n{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ki(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ea(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var pi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let A=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===A)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ba=class extends pi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:cA,endingEnd:cA}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],A=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case hA:r=t,o=2*e-n;break;case uA:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(A===void 0)switch(this.getSettings_().endingEnd){case hA:a=t,A=2*n-e;break;case uA:a=1,A=n+s[1]-s[0];break;default:a=t-1,A=e}let l=(n-e)*.5,c=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(A-n),this._offsetPrev=r*c,this._offsetNext=a*c}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,A=t*o,l=A-o,c=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),x=g*g,p=x*g,d=-u*p+2*u*x-u*g,S=(1+u)*p+(-1.5-2*u)*x+(-.5+u)*g+1,C=(-1-f)*p+(1.5+f)*x+.5*g,y=f*p-f*x;for(let B=0;B!==o;++B)r[B]=d*a[c+B]+S*a[l+B]+C*a[A+B]+y*a[h+B];return r}},Ta=class extends pi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,A=t*o,l=A-o,c=(n-e)/(s-e),h=1-c;for(let u=0;u!==o;++u)r[u]=a[l+u]*h+a[A+u]*c;return r}},Pa=class extends pi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ia=class extends pi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,A=t*o,l=A-o,c=this.inTangents,h=this.outTangents;if(!c||!h){let g=(n-e)/(s-e),x=1-g;for(let p=0;p!==o;++p)r[p]=a[l+p]*x+a[A+p]*g;return r}let u=o*2,f=t-1;for(let g=0;g!==o;++g){let x=a[l+g],p=a[A+g],d=f*u+g*2,S=h[d],C=h[d+1],y=t*u+g*2,B=c[y],E=c[y+1],m=Wu(n,e,S,B,s);r[g]=qc(m,x,C,E,p)}return r}};function qc(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Vu(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Wu(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=qc(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let A=Vu(r,t,e,n,s);if(Math.abs(A)<1e-10)break;r=Math.max(0,Math.min(1,r-o/A))}return r}var on=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ki(e,this.TimeBufferType),this.values=Ki(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ki(t.times,Array),values:Ki(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ea(t.settings)&&(n.settings={inTangents:Ki(t.settings.inTangents,Array),outTangents:Ki(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Pa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ta(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ba(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ia(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Qs:e=this.InterpolantFactoryMethodDiscrete;break;case da:e=this.InterpolantFactoryMethodLinear;break;case ra:e=this.InterpolantFactoryMethodSmooth;break;case lA:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return jt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qs;case this.InterpolantFactoryMethodLinear:return da;case this.InterpolantFactoryMethodSmooth:return ra;case this.InterpolantFactoryMethodBezier:return lA}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ea(this.settings)&&(Jl(this.settings.inTangents,t),Jl(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ea(this.settings)&&(Kl(this.settings.inTangents,t),Kl(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Kt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Kt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let A=n[o];if(typeof A=="number"&&isNaN(A)){Kt("KeyframeTrack: Time is not a valid number.",this,o,A),t=!1;break}if(a!==null&&a>A){Kt("KeyframeTrack: Out of order keys.",this,o,A,a),t=!1;break}a=A}if(s!==void 0&&Xh(s))for(let o=0,A=s.length;o!==A;++o){let l=s[o];if(isNaN(l)){Kt("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ra,r=t.length-1,a=1;for(let o=1;o<r;++o){let A=!1,l=t[o],c=t[o+1];if(l!==c&&(o!==1||l!==t[0]))if(s)A=!0;else{let h=o*n,u=h-n,f=h+n;for(let g=0;g!==n;++g){let x=e[h+g];if(x!==e[u+g]||x!==e[f+g]){A=!0;break}}}if(A){if(o!==a){t[a]=t[o];let h=o*n,u=a*n;for(let f=0;f!==n;++f)e[u+f]=e[h+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,A=a*n,l=0;l!==n;++l)e[A+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ea(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Jl(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Kl(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}on.prototype.ValueTypeName="";on.prototype.TimeBufferType=Float32Array;on.prototype.ValueBufferType=Float32Array;on.prototype.DefaultInterpolation=da;var mi=class extends on{constructor(t,e,n){super(t,e,n)}};mi.prototype.ValueTypeName="bool";mi.prototype.ValueBufferType=Array;mi.prototype.DefaultInterpolation=Qs;mi.prototype.InterpolantFactoryMethodLinear=void 0;mi.prototype.InterpolantFactoryMethodSmooth=void 0;var Da=class extends on{constructor(t,e,n,s){super(t,e,n,s)}};Da.prototype.ValueTypeName="color";var Ra=class extends on{constructor(t,e,n,s){super(t,e,n,s)}};Ra.prototype.ValueTypeName="number";var La=class extends pi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,A=(n-e)/(s-e),l=t*o;for(let c=l+o;l!==c;l+=4)Un.slerpFlat(r,0,a,l-o,a,l,A);return r}},Ar=class extends on{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new La(this.times,this.values,this.getValueSize(),t)}};Ar.prototype.ValueTypeName="quaternion";Ar.prototype.InterpolantFactoryMethodSmooth=void 0;var gi=class extends on{constructor(t,e,n){super(t,e,n)}};gi.prototype.ValueTypeName="string";gi.prototype.ValueBufferType=Array;gi.prototype.DefaultInterpolation=Qs;gi.prototype.InterpolantFactoryMethodLinear=void 0;gi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ua=class extends on{constructor(t,e,n,s){super(t,e,n,s)}};Ua.prototype.ValueTypeName="vector";var mA={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(jl(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!jl(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function jl(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Fa=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,A,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(c){o++,r===!1&&s.onStart!==void 0&&s.onStart(c,a,o),r=!0},this.itemEnd=function(c){a++,s.onProgress!==void 0&&s.onProgress(c,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),A?A(c):c},this.setURLModifier=function(c){return A=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);return h!==-1&&l.splice(h,2),this},this.getHandler=function(c){for(let h=0,u=l.length;h<u;h+=2){let f=l[h],g=l[h+1];if(f.global&&(f.lastIndex=0),f.test(c))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Jc=new Fa,Di=class{constructor(t){this.manager=t!==void 0?t:Jc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Di.DEFAULT_MATERIAL_NAME="__DEFAULT";var Kn={},gA=class extends Error{constructor(t,e){super(t),this.response=e}},lr=class extends Di{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=mA.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(Kn[t]!==void 0){Kn[t].push({onLoad:e,onProgress:n,onError:s});return}Kn[t]=[],Kn[t].push({onLoad:e,onProgress:n,onError:s});let a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,A=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&jt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let c=Kn[t],h=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=u?parseInt(u):0,g=f!==0,x=0,p=new ReadableStream({start(d){S();function S(){h.read().then(({done:C,value:y})=>{if(C)d.close();else{x+=y.byteLength;let B=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:f});for(let E=0,m=c.length;E<m;E++){let M=c[E];M.onProgress&&M.onProgress(B)}d.enqueue(y),S()}},C=>{d.error(C)})}}});return new Response(p)}else throw new gA(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(A){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(c=>new DOMParser().parseFromString(c,o));case"json":return l.json();default:if(o==="")return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),u=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(u);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{mA.add(`file:${t}`,l);let c=Kn[t];delete Kn[t];for(let h=0,u=c.length;h<u;h++){let f=c[h];f.onLoad&&f.onLoad(l)}}).catch(l=>{let c=Kn[t];if(c===void 0)throw this.manager.itemError(t),l;delete Kn[t];for(let h=0,u=c.length;h<u;h++){let f=c[h];f.onError&&f.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var cr=class extends Xe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new te(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},gs=class extends cr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new te(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},AA=new pe,Zl=new W,$l=new W,Na=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new gt(512,512),this.mapType=qe,this.map=null,this.mapPass=null,this.matrix=new pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hi,this._frameExtents=new gt(1,1),this._viewportCount=1,this._viewports=[new me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Zl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Zl),$l.setFromMatrixPosition(t.target.matrixWorld),e.lookAt($l),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){AA.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(AA,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,A=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===is||t.reversedDepth?e.set(.5*a,0,0,.5*a+A,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+A,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(AA)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},na=new W,ia=new Un,Tn=new W,hr=class extends Xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(na,ia,Tn),Tn.x===1&&Tn.y===1&&Tn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(na,ia,Tn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(na,ia,Tn),Tn.x===1&&Tn.y===1&&Tn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(na,ia,Tn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},li=new W,tc=new gt,ec=new gt,Ne=class extends hr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=pa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Fo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return pa*2*Math.atan(Math.tan(Fo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(li.x,li.y).multiplyScalar(-t/li.z),li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(li.x,li.y).multiplyScalar(-t/li.z)}getViewSize(t,e){return this.getViewBounds(t,tc,ec),e.subVectors(ec,tc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Fo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let A=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/A,e-=a.offsetY*n/l,s*=a.width/A,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ur=class extends hr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,A=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=c*this.view.offsetY,A=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,A,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},vA=class extends Na{constructor(){super(new ur(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},vs=class extends cr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.target=new Xe,this.shadow=new vA}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ji=-90,Zi=1,xs=class extends Xe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ne(ji,Zi,t,e);s.layers=this.layers,this.add(s);let r=new Ne(ji,Zi,t,e);r.layers=this.layers,this.add(r);let a=new Ne(ji,Zi,t,e);a.layers=this.layers,this.add(a);let o=new Ne(ji,Zi,t,e);o.layers=this.layers,this.add(o);let A=new Ne(ji,Zi,t,e);A.layers=this.layers,this.add(A);let l=new Ne(ji,Zi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,A]=e;for(let l of e)this.remove(l);if(t===pn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),A.up.set(0,1,0),A.lookAt(0,0,-1);else if(t===is)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),A.up.set(0,-1,0),A.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,A,l,c]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,A),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(h,u,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Oa=class extends Ne{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var $A="\\[\\]\\.:\\/",Xu=new RegExp("["+$A+"]","g"),tl="[^"+$A+"]",Yu="[^"+$A.replace("\\.","")+"]",qu=/((?:WC+[\/:])*)/.source.replace("WC",tl),Ju=/(WCOD+)?/.source.replace("WCOD",Yu),Ku=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",tl),ju=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",tl),Zu=new RegExp("^"+qu+Ju+Ku+ju+"$"),$u=["material","materials","bones","map"],sa=["__proto__","constructor","prototype"],xA=class{constructor(t,e,n){let s=n||xe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},xe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Xu,"")}static parseTrackName(t){let e=Zu.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);$u.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let A=n(o.children);if(A)return A}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(sa.includes(n)||sa.includes(e.objectIndex)||sa.includes(s)||sa.includes(r)){Kt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Kt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Kt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===l){l=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Kt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Kt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Kt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;Kt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let A=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Kt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}A=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(A=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(A=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[A],this.setValue=this.SetterByBindingTypeAndVersioning[A][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xe.Composite=xA;xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xe.prototype.GetterByBindingType=[xe.prototype._getValue_direct,xe.prototype._getValue_array,xe.prototype._getValue_arrayElement,xe.prototype._getValue_toArray];xe.prototype.SetterByBindingTypeAndVersioning=[[xe.prototype._setValue_direct,xe.prototype._setValue_direct_setNeedsUpdate,xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_array,xe.prototype._setValue_array_setNeedsUpdate,xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_arrayElement,xe.prototype._setValue_arrayElement_setNeedsUpdate,xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_fromArray,xe.prototype._setValue_fromArray_setNeedsUpdate,xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var jg=new Float32Array(1);var nc=new pe,fr=class{constructor(t,e,n=0,s=1/0){this.ray=new Ys(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new as,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Kt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return nc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(nc),this}intersectObject(t,e=!0,n=[]){return _A(t,this,n,e),n.sort(ic),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)_A(t[s],this,n,e);return n.sort(ic),n}};function ic(i,t){return i.distance-t.distance}function _A(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)_A(r[a],t,e,!0)}}var yA=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}},sc=new gt,_s=class{constructor(t=new gt(1/0,1/0),e=new gt(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=sc.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,sc).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}};var Mn=class{constructor(){this.type="ShapePath",this.color=new te,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(t,e){return this.currentPath=new Fn,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,n,s){return this.currentPath.quadraticCurveTo(t,e,n,s),this}bezierCurveTo(t,e,n,s,r,a){return this.currentPath.bezierCurveTo(t,e,n,s,r,a),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(){function t(A,l){let c=!1,h=l.length;for(let u=0,f=h-1;u<h;f=u++){let g=l[u],x=l[f];g.y>A.y!=x.y>A.y&&A.x<(x.x-g.x)*(A.y-g.y)/(x.y-g.y)+g.x&&(c=!c)}return c}function e(A,l){let c=l.getCenter(new gt);if(t(c,A))return c;let h=c.y,u=[],f=A.length;for(let g=0;g<f;g++){let x=A[g],p=A[(g+1)%f];if(x.y>h!=p.y>h){let d=x.x+(h-x.y)*(p.x-x.x)/(p.y-x.y);u.push(d)}}return u.length>1&&(u.sort((g,x)=>g-x),c.x=(u[0]+u[1])/2),c}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(jt('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let s=n==="nonzero"?(A=>A!==0):(A=>(A&1)!==0),r=[];for(let A of this.subPaths){let l=A.getPoints();if(l.length<3)continue;let c=In.area(l);if(c===0)continue;let h=new _s;for(let u=0;u<l.length;u++)h.expandByPoint(l[u]);r.push({subPath:A,points:l,boundingBox:h,interiorPoint:e(l,h),absArea:Math.abs(c),winding:c<0?-1:1,container:null,exclude:!1,role:null})}r.sort((A,l)=>l.absArea-A.absArea);for(let A=0;A<r.length;A++){let l=r[A],c=0;for(let h=A-1;h>=0;h--){let u=r[h];if(u.boundingBox.containsBox(l.boundingBox)&&t(l.interiorPoint,u.points)){l.container=u.exclude?u.container:u,c=u.winding,l.winding+=c;break}}s(l.winding)===s(c)&&(l.exclude=!0)}for(let A of r)A.exclude||(A.role=A.container===null||A.container.role==="hole"?"outer":"hole");let a=[],o=new Map;for(let A of r){if(A.exclude||A.role!=="outer")continue;let l=new nr;l.curves=A.subPath.curves,a.push(l),o.set(A,l)}for(let A of r){if(A.exclude||A.role!=="hole")continue;let l=o.get(A.container);if(!l)continue;let c=new Fn;c.curves=A.subPath.curves,l.holes.push(c)}return a}};function el(i,t,e,n){let s=tf(n);switch(e){case kA:return i*t;case VA:return i*t/s.components*s.byteLength;case Ga:return i*t/s.components*s.byteLength;case _i:return i*t*2/s.components*s.byteLength;case Va:return i*t*2/s.components*s.byteLength;case GA:return i*t*3/s.components*s.byteLength;case ln:return i*t*4/s.components*s.byteLength;case Wa:return i*t*4/s.components*s.byteLength;case mr:case gr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case vr:case xr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ya:case Ja:return Math.max(i,16)*Math.max(t,8)/4;case Xa:case qa:return Math.max(i,8)*Math.max(t,8)/2;case Ka:case ja:case $a:case to:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Za:case _r:case eo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case no:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case io:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case so:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ro:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ao:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case oo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ao:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case lo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case co:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ho:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case uo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case fo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case po:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case mo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case go:case vo:case xo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case _o:case yo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case yr:case Mo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function tf(i){switch(i){case qe:case OA:return{byteLength:1,components:1};case Es:case QA:case wn:return{byteLength:2,components:1};case Ha:case ka:return{byteLength:2,components:4};case En:case za:case Je:return{byteLength:4,components:1};case zA:case HA:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function gh(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function nf(i){let t=new WeakMap;function e(A,l){let c=A.array,h=A.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),A.onUploadCallback();let g;if(c instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)g=i.HALF_FLOAT;else if(c instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)g=i.SHORT;else if(c instanceof Uint32Array)g=i.UNSIGNED_INT;else if(c instanceof Int32Array)g=i.INT;else if(c instanceof Int8Array)g=i.BYTE;else if(c instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:g,bytesPerElement:c.BYTES_PER_ELEMENT,version:A.version,size:u}}function n(A,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,A),u.length===0)i.bufferSubData(c,0,h);else{u.sort(s);let f=0;for(let g=1;g<u.length;g++){let x=u[f],p=u[g];p.start<=x.start+x.count+1?x.count=Math.max(x.count,p.start+p.count-x.start):(++f,u[f]=p)}u.length=f+1;for(let g=0,x=u.length;g<x;g++){let p=u[g];i.bufferSubData(c,p.start*h.BYTES_PER_ELEMENT,h,p.start,p.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(A,l){return A.start-l.start}function r(A){return A.isInterleavedBufferAttribute&&(A=A.data),t.get(A)}function a(A){A.isInterleavedBufferAttribute&&(A=A.data);let l=t.get(A);l&&(i.deleteBuffer(l.buffer),t.delete(A))}function o(A,l){if(A.isInterleavedBufferAttribute&&(A=A.data),A.isGLBufferAttribute){let h=t.get(A);(!h||h.version<A.version)&&t.set(A,{buffer:A.buffer,type:A.type,bytesPerElement:A.elementSize,version:A.version});return}let c=t.get(A);if(c===void 0)t.set(A,e(A,l));else if(c.version<A.version){if(c.size!==A.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,A,l),c.version=A.version}}return{get:r,remove:a,update:o}}var sf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rf=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,af=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,of=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Af=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cf=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,hf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,uf=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,ff=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,df=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mf=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,gf=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,vf=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,xf=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,_f=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ef=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,wf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Sf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,bf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Cf=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Bf=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Tf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,If=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Df=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Rf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Uf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Ff=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Nf=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Of=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,zf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vf=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Wf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yf=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qf=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Jf=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Kf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jf=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$f=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,td=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,ed=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,nd=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,id=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,sd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rd=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,ad=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,od=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ad=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ld=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ud=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,fd=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,md=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gd=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,vd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xd=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,_d=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Md=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Ed=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,bd=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Cd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Td=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Pd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Id=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Dd=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Rd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ld=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ud=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Fd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Nd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Od=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qd=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,zd=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Hd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,kd=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Gd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vd=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Wd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xd=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Yd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Jd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Kd=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,jd=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Zd=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,$d=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,tp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ep=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,np=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ip=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sp=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ap=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,op=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ap=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,cp=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,hp=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,up=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,fp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pp=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,mp=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,gp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,vp=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xp=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,_p=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,yp=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Mp=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ep=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,wp=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Sp=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,bp=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Cp=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Bp=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Tp=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Pp=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ip=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Dp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Rp=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Lp=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Up=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Fp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,se={alphahash_fragment:sf,alphahash_pars_fragment:rf,alphamap_fragment:af,alphamap_pars_fragment:of,alphatest_fragment:Af,alphatest_pars_fragment:lf,aomap_fragment:cf,aomap_pars_fragment:hf,batching_pars_vertex:uf,batching_vertex:ff,begin_vertex:df,beginnormal_vertex:pf,bsdfs:mf,iridescence_fragment:gf,bumpmap_pars_fragment:vf,clipping_planes_fragment:xf,clipping_planes_pars_fragment:_f,clipping_planes_pars_vertex:yf,clipping_planes_vertex:Mf,color_fragment:Ef,color_pars_fragment:wf,color_pars_vertex:Sf,color_vertex:bf,common:Cf,defaultnormal_vertex:Bf,displacementmap_pars_vertex:Tf,displacementmap_vertex:Pf,emissivemap_fragment:If,emissivemap_pars_fragment:Df,colorspace_fragment:Rf,colorspace_pars_fragment:Lf,envmap_fragment:Uf,envmap_common_pars_fragment:Ff,envmap_pars_fragment:Nf,envmap_pars_vertex:Of,envmap_physical_pars_fragment:Jf,envmap_vertex:Qf,fog_vertex:zf,fog_pars_vertex:Hf,fog_fragment:kf,fog_pars_fragment:Gf,gradientmap_pars_fragment:Vf,lightmap_pars_fragment:Wf,lights_lambert_fragment:Xf,lights_lambert_pars_fragment:Yf,lights_pars_begin:qf,lights_toon_fragment:Kf,lights_toon_pars_fragment:jf,lights_phong_fragment:Zf,lights_phong_pars_fragment:$f,lights_physical_fragment:td,lights_physical_pars_fragment:ed,lights_fragment_begin:nd,lights_fragment_maps:id,lights_fragment_end:sd,lightprobes_pars_fragment:rd,logdepthbuf_fragment:ad,logdepthbuf_pars_fragment:od,logdepthbuf_pars_vertex:Ad,logdepthbuf_vertex:ld,map_fragment:cd,map_pars_fragment:hd,map_particle_fragment:ud,map_particle_pars_fragment:fd,metalnessmap_fragment:dd,metalnessmap_pars_fragment:pd,morphinstance_vertex:md,morphcolor_vertex:gd,morphnormal_vertex:vd,morphtarget_pars_vertex:xd,morphtarget_vertex:_d,normal_fragment_begin:yd,normal_fragment_maps:Md,normal_pars_fragment:Ed,normal_pars_vertex:wd,normal_vertex:Sd,normalmap_pars_fragment:bd,clearcoat_normal_fragment_begin:Cd,clearcoat_normal_fragment_maps:Bd,clearcoat_pars_fragment:Td,iridescence_pars_fragment:Pd,opaque_fragment:Id,packing:Dd,premultiplied_alpha_fragment:Rd,project_vertex:Ld,dithering_fragment:Ud,dithering_pars_fragment:Fd,roughnessmap_fragment:Nd,roughnessmap_pars_fragment:Od,shadowmap_pars_fragment:Qd,shadowmap_pars_vertex:zd,shadowmap_vertex:Hd,shadowmask_pars_fragment:kd,skinbase_vertex:Gd,skinning_pars_vertex:Vd,skinning_vertex:Wd,skinnormal_vertex:Xd,specularmap_fragment:Yd,specularmap_pars_fragment:qd,tonemapping_fragment:Jd,tonemapping_pars_fragment:Kd,transmission_fragment:jd,transmission_pars_fragment:Zd,uv_pars_fragment:$d,uv_pars_vertex:tp,uv_vertex:ep,worldpos_vertex:np,background_vert:ip,background_frag:sp,backgroundCube_vert:rp,backgroundCube_frag:ap,cube_vert:op,cube_frag:Ap,depth_vert:lp,depth_frag:cp,distance_vert:hp,distance_frag:up,equirect_vert:fp,equirect_frag:dp,linedashed_vert:pp,linedashed_frag:mp,meshbasic_vert:gp,meshbasic_frag:vp,meshlambert_vert:xp,meshlambert_frag:_p,meshmatcap_vert:yp,meshmatcap_frag:Mp,meshnormal_vert:Ep,meshnormal_frag:wp,meshphong_vert:Sp,meshphong_frag:bp,meshphysical_vert:Cp,meshphysical_frag:Bp,meshtoon_vert:Tp,meshtoon_frag:Pp,points_vert:Ip,points_frag:Dp,shadow_vert:Rp,shadow_frag:Lp,sprite_vert:Up,sprite_frag:Fp},wr=class extends nn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new qs(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new ui(5,5,5),r=new an({name:"CubemapFromEquirect",uniforms:Oi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ke,blending:Li});r.uniforms.tEquirect.value=e;let a=new He(s,r),o=e.minFilter;return e.minFilter===Fi&&(e.minFilter=De),new xs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Co=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new xs(1,10,null),this._boxMesh=new He(new ui(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ei||t.mapping===xi?(this._cubemapMaterial===null&&(this._cubemapMaterial=jc(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Kc(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jc(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kc(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Bo(i,t,e){return new wr(i,{minFilter:Fi,generateMipmaps:t,type:wn,colorSpace:zs,depthBuffer:e})}function bs(i,t,e){return new an({name:i,uniforms:t,vertexShader:se.cube_vert,fragmentShader:e,side:ke,blending:Li,depthTest:!1,depthWrite:!1})}function Kc(i){return bs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function jc(i){return bs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Np=256,Zc=256,Op=512,sl=class{constructor(t){this._cubeMapGenerator=new Co(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(wo(6/r),16),Np),o=Math.min(2*a,Zc),A=2/o,l=2/a,c=Math.max(Math.sqrt(Math.max(r*r-l*l/3-A*A/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Bo(a,!1,!1),n.texture.minFilter=De);let h=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Qp());let u=this._blurMaterial.uniforms;return u.envMap.value=h.texture,u.falloff.value=-.5/(c*c),u.level.value=Math.log2(h.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*c/A):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ei||t.mapping===xi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(wo(s),Zc),Op);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Bo(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Qp(){return bs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Ft={common:{diffuse:{value:new te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new te(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new te(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},zn={basic:{uniforms:Oe([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:Oe([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new te(0)},envMapIntensity:{value:1}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:Oe([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new te(0)},specular:{value:new te(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:Oe([Ft.common,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.roughnessmap,Ft.metalnessmap,Ft.fog,Ft.lights,{emissive:{value:new te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:Oe([Ft.common,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.gradientmap,Ft.fog,Ft.lights,{emissive:{value:new te(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:Oe([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:Oe([Ft.points,Ft.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:Oe([Ft.common,Ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:Oe([Ft.common,Ft.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:Oe([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:Oe([Ft.sprite,Ft.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distance:{uniforms:Oe([Ft.common,Ft.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distance_vert,fragmentShader:se.distance_frag},shadow:{uniforms:Oe([Ft.lights,Ft.fog,{color:{value:new te(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};zn.physical={uniforms:Oe([zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Yt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new te(0)},specularColor:{value:new te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};var So={r:0,b:0,g:0},zp=new pe,vh=new Yt;vh.set(-1,0,0,0,1,0,0,0,1);function Hp(i,t,e,n,s,r){let a=new te(0),o=s===!0?0:1,A,l,c=null,h=0,u=null,f=new WeakMap,g=null;function x(B){let E=B.isScene===!0?B.background:null;if(E&&E.isTexture){let m=E.mapping;(m===ei||m===xi||m===dr||m===pr)&&B.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=p(B):E=t.get(E)}return E}function p(B){let E=B.background,m=f.get(B);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},f.set(B,m));let M=B.backgroundBlurriness;if(m.texture!==E||m.version!==E.pmremVersion||m.blurriness!==M){let z=E.image;if(!(z&&(E.isCubeTexture===!0?z.length===6&&z.includes(void 0)===!1:z.height>0)))return null;g===null&&(g=new sl(i)),m.renderTarget=g.fromTexture(E,M,m.renderTarget),m.texture!==E&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),E.addEventListener("dispose",m.onTextureDispose),m.texture=E),m.version=E.pmremVersion,m.blurriness=M}return m.renderTarget.texture}function d(B){let E=!1,m=x(B);m===null?C(a,o):m&&m.isColor&&(C(m,1),E=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(B,E){let m=x(E);m&&m.isCubeTexture?(l===void 0&&(l=new He(new ui(1,1,1),new an({name:"BackgroundCubeMaterial",uniforms:Oi(zn.backgroundCube.uniforms),vertexShader:zn.backgroundCube.vertexShader,fragmentShader:zn.backgroundCube.fragmentShader,side:ke,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(M,z,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=m,l.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(zp.makeRotationFromEuler(E.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(vh),l.material.toneMapped=Ae.getTransfer(m.colorSpace)!==he,(c!==m||h!==m.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,c=m,h=m.version,u=i.toneMapping),l.layers.enableAll(),B.unshift(l,l.geometry,l.material,0,0,null)):m&&m.isTexture&&(A===void 0&&(A=new He(new fi(2,2),new an({name:"BackgroundMaterial",uniforms:Oi(zn.background.uniforms),vertexShader:zn.background.vertexShader,fragmentShader:zn.background.fragmentShader,side:vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),A.geometry.deleteAttribute("normal"),Object.defineProperty(A.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(A)),A.material.uniforms.t2D.value=m,A.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,A.material.toneMapped=Ae.getTransfer(m.colorSpace)!==he,m.matrixAutoUpdate===!0&&m.updateMatrix(),A.material.uniforms.uvTransform.value.copy(m.matrix),(c!==m||h!==m.version||u!==i.toneMapping)&&(A.material.needsUpdate=!0,c=m,h=m.version,u=i.toneMapping),A.layers.enableAll(),B.unshift(A,A.geometry,A.material,0,0,null))}function C(B,E){B.getRGB(So,ZA(i)),e.buffers.color.setClear(So.r,So.g,So.b,E,r)}function y(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),A!==void 0&&(A.geometry.dispose(),A.material.dispose(),A=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(B,E=1){a.set(B),o=E,C(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(B){o=B,C(a,o)},render:d,addToRenderList:S,dispose:y}}function kp(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(V,j,L,K,q){let st=!1,Z=h(V,K,L,j);r!==Z&&(r=Z,l(r.object)),st=f(V,K,L,q),st&&g(V,K,L,q),q!==null&&t.update(q,i.ELEMENT_ARRAY_BUFFER),(st||a)&&(a=!1,y(V,j,L,K),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function A(){return i.createVertexArray()}function l(V){return i.bindVertexArray(V)}function c(V){return i.deleteVertexArray(V)}function h(V,j,L,K){let q=K.wireframe===!0,st=n[j.id];st===void 0&&(st={},n[j.id]=st);let Z=V.isInstancedMesh===!0?V.id:0,tt=st[Z];tt===void 0&&(tt={},st[Z]=tt);let H=tt[L.id];H===void 0&&(H={},tt[L.id]=H);let At=H[q];return At===void 0&&(At=u(A()),H[q]=At),At}function u(V){let j=[],L=[],K=[];for(let q=0;q<e;q++)j[q]=0,L[q]=0,K[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:j,enabledAttributes:L,attributeDivisors:K,object:V,attributes:{},index:null}}function f(V,j,L,K){let q=r.attributes,st=j.attributes,Z=0,tt=L.getAttributes();for(let H in tt)if(tt[H].location>=0){let vt=q[H],Lt=st[H];if(Lt===void 0&&(H==="instanceMatrix"&&V.instanceMatrix&&(Lt=V.instanceMatrix),H==="instanceColor"&&V.instanceColor&&(Lt=V.instanceColor)),vt===void 0||vt.attribute!==Lt||Lt&&vt.data!==Lt.data)return!0;Z++}return r.attributesNum!==Z||r.index!==K}function g(V,j,L,K){let q={},st=j.attributes,Z=0,tt=L.getAttributes();for(let H in tt)if(tt[H].location>=0){let vt=st[H];vt===void 0&&(H==="instanceMatrix"&&V.instanceMatrix&&(vt=V.instanceMatrix),H==="instanceColor"&&V.instanceColor&&(vt=V.instanceColor));let Lt={};Lt.attribute=vt,vt&&vt.data&&(Lt.data=vt.data),q[H]=Lt,Z++}r.attributes=q,r.attributesNum=Z,r.index=K}function x(){let V=r.newAttributes;for(let j=0,L=V.length;j<L;j++)V[j]=0}function p(V){d(V,0)}function d(V,j){let L=r.newAttributes,K=r.enabledAttributes,q=r.attributeDivisors;L[V]=1,K[V]===0&&(i.enableVertexAttribArray(V),K[V]=1),q[V]!==j&&(i.vertexAttribDivisor(V,j),q[V]=j)}function S(){let V=r.newAttributes,j=r.enabledAttributes;for(let L=0,K=j.length;L<K;L++)j[L]!==V[L]&&(i.disableVertexAttribArray(L),j[L]=0)}function C(V,j,L,K,q,st,Z){Z===!0?i.vertexAttribIPointer(V,j,L,q,st):i.vertexAttribPointer(V,j,L,K,q,st)}function y(V,j,L,K){x();let q=K.attributes,st=L.getAttributes(),Z=j.defaultAttributeValues;for(let tt in st){let H=st[tt];if(H.location>=0){let At=q[tt];if(At===void 0&&(tt==="instanceMatrix"&&V.instanceMatrix&&(At=V.instanceMatrix),tt==="instanceColor"&&V.instanceColor&&(At=V.instanceColor)),At!==void 0){let vt=At.normalized,Lt=At.itemSize,Xt=t.get(At);if(Xt===void 0)continue;let ot=Xt.buffer,Et=Xt.type,Pt=Xt.bytesPerElement,zt=Et===i.INT||Et===i.UNSIGNED_INT||At.gpuType===za;if(At.isInterleavedBufferAttribute){let w=At.data,R=w.isInterleavedBuffer===!0?w.stride:w.itemSize,T=At.offset;if(w.isInstancedInterleavedBuffer||w.isInstancedBufferAttribute){for(let N=0;N<H.locationSize;N++)d(H.location+N,w.meshPerAttribute);V.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=w.meshPerAttribute*w.count)}else for(let N=0;N<H.locationSize;N++)p(H.location+N);i.bindBuffer(i.ARRAY_BUFFER,ot);for(let N=0;N<H.locationSize;N++)C(H.location+N,Lt/H.locationSize,Et,vt,R*Pt,(T+Lt/H.locationSize*N)*Pt,zt)}else{if(At.isInstancedBufferAttribute){for(let w=0;w<H.locationSize;w++)d(H.location+w,At.meshPerAttribute);V.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=At.meshPerAttribute*At.count)}else for(let w=0;w<H.locationSize;w++)p(H.location+w);i.bindBuffer(i.ARRAY_BUFFER,ot);for(let w=0;w<H.locationSize;w++)C(H.location+w,Lt/H.locationSize,Et,vt,Lt*Pt,Lt/H.locationSize*w*Pt,zt)}}else if(Z!==void 0){let vt=Z[tt];if(vt!==void 0)switch(vt.length){case 2:i.vertexAttrib2fv(H.location,vt);break;case 3:i.vertexAttrib3fv(H.location,vt);break;case 4:i.vertexAttrib4fv(H.location,vt);break;default:i.vertexAttrib1fv(H.location,vt)}}}}S()}function B(){z();for(let V in n){let j=n[V];for(let L in j){let K=j[L];for(let q in K){let st=K[q];for(let Z in st)c(st[Z].object),delete st[Z];delete K[q]}}delete n[V]}}function E(V){if(n[V.id]===void 0)return;let j=n[V.id];for(let L in j){let K=j[L];for(let q in K){let st=K[q];for(let Z in st)c(st[Z].object),delete st[Z];delete K[q]}}delete n[V.id]}function m(V){for(let j in n){let L=n[j];for(let K in L){let q=L[K];if(q[V.id]===void 0)continue;let st=q[V.id];for(let Z in st)c(st[Z].object),delete st[Z];delete q[V.id]}}}function M(V){for(let j in n){let L=n[j],K=V.isInstancedMesh===!0?V.id:0,q=L[K];if(q!==void 0){for(let st in q){let Z=q[st];for(let tt in Z)c(Z[tt].object),delete Z[tt];delete q[st]}delete L[K],Object.keys(L).length===0&&delete n[j]}}}function z(){I(),a=!0,r!==s&&(r=s,l(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:z,resetDefaultState:I,dispose:B,releaseStatesOfGeometry:E,releaseStatesOfObject:M,releaseStatesOfProgram:m,initAttributes:x,enableAttribute:p,disableUnusedAttributes:S}}function Gp(i,t,e){let n;function s(A){n=A}function r(A,l){i.drawArrays(n,A,l),e.update(l,n,1)}function a(A,l,c){c!==0&&(i.drawArraysInstanced(n,A,l,c),e.update(l,n,c))}function o(A,l,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,A,0,l,0,c);let u=0;for(let f=0;f<c;f++)u+=l[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Vp(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){return!(m!==ln&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let M=m===wn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==qe&&m!==Je&&!M&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function A(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",c=A(l);c!==l&&(jt("WebGLRenderer:",l,"not supported, using",c,"instead."),l=c);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),B=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:A,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:S,maxVaryings:C,maxFragmentUniforms:y,maxSamples:B,samples:E}}function Wp(i){let t=this,e=null,n=0,s=!1,r=!1,a=new en,o=new Yt,A={value:null,needsUpdate:!1};this.uniform=A,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let f=h.length!==0||u||n!==0||s;return s=u,n=h.length,f},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){e=c(h,u,0)},this.setState=function(h,u,f){let g=h.clippingPlanes,x=h.clipIntersection,p=h.clipShadows,d=i.get(h);if(!s||g===null||g.length===0||r&&!p)r?c(null):l();else{let S=r?0:n,C=S*4,y=d.clippingState||null;A.value=y,y=c(g,u,C,f);for(let B=0;B!==C;++B)y[B]=e[B];d.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function l(){A.value!==e&&(A.value=e,A.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(h,u,f,g){let x=h!==null?h.length:0,p=null;if(x!==0){if(p=A.value,g!==!0||p===null){let d=f+x*4,S=u.matrixWorldInverse;o.getNormalMatrix(S),(p===null||p.length<d)&&(p=new Float32Array(d));for(let C=0,y=f;C!==x;++C,y+=4)a.copy(h[C]).applyMatrix4(S,o),a.normal.toArray(p,y),p[y+3]=a.constant}A.value=p,A.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}var $c=256,Xp=3,Yp=20,xh=256,_h=16,qp=3,Jp=new W,Kp=new te,To=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Co(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Jp}=r,A=this._renderer;this._setSize(a);let l=this._allocateTarget(),c=this._getSourceTarget(!0);e>0&&(c.texture.mipmapsAutoUpdate=!1);let h=A.autoClear,u=A.autoClearColor,f=A.autoClearDepth,g=A.autoClearStencil,x=t.background;A.autoClear=!0,A.autoClearColor=!0,A.autoClearDepth=!0,A.autoClearStencil=!0,x===null&&(t.background=A.getClearColor(Kp));let p=new xs(n,s,c);return p.position.copy(o),p.update(A,t),A.autoClear=h,A.autoClearColor=u,A.autoClearDepth=f,A.autoClearStencil=g,t.background=x,e>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max($c,wo(t))}_fromTexture(t,e){t.mapping===ei||t.mapping===xi?this._setSize(t.image.length===0?$c:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Bo(t,!1,!1),n=Math.log2(t)-Xp;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Bo(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=jp(),this._integrationMaterial=Zp());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/_h);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-qp)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let A=o>0?Math.log2(e)+.5*Math.log2(6/(xh*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=A,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=$p());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function jp(){return bs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${xh}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Zp(){return bs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:_h}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function $p(){return bs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Yp}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function tm(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===dr||f===pr)if(t.has(u)){let g=t.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let x=new wr(g.height);return x.fromEquirectangularTexture(i,u),t.set(u,x),u.addEventListener("dispose",l),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,g=f===dr||f===pr,x=f===ei||f===xi;if(g||x){let p=e.get(u),d=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==d)return n===null&&(n=new To(i)),p=g?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let S=u.image;return g&&S&&S.height>0||x&&S&&A(S)?(n===null&&(n=new To(i)),p=g?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",c),p.texture):null}}}return u}function o(u,f){return f===dr?u.mapping=ei:f===pr&&(u.mapping=xi),u}function A(u){let f=0,g=6;for(let x=0;x<g;x++)u[x]!==void 0&&f++;return f===g}function l(u){let f=u.target;f.removeEventListener("dispose",l);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function c(u){let f=u.target;f.removeEventListener("dispose",c);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function em(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Pn("WebGLRenderer: "+n+" extension not supported."),s}}}function nm(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){A(g.target)}function A(g){g.index!==null&&t.remove(g.index);for(let p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let x=r.get(g);x&&(t.remove(x),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function l(g,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function c(g){let x=g.attributes;for(let p in x)t.update(x[p],i.ARRAY_BUFFER)}function h(g){let x=g.index,p=g.attributes.position,d=0;if(p===void 0)return;let S=x!==null?x.count:p.count-1,C=p.count>=65535?Xs:Ws,y=new C(Math.ceil(S/3)*6,1),B=y.array;if(x!==null){let m=x.array;d=x.version;for(let M=0,z=0;M<S;M+=3){let I=m[M+0],V=m[M+1],j=m[M+2];B[z++]=I,B[z++]=V,B[z++]=V,B[z++]=j,B[z++]=j,B[z++]=I}}else{d=p.version;for(let m=0,M=0;m<S;m+=3){let z=m+0,I=m+1,V=m+2;B[M++]=z,B[M++]=I,B[M++]=I,B[M++]=V,B[M++]=V,B[M++]=z}}y.version=d;let E=r.get(g);E&&t.remove(E),r.set(g,y)}function u(g){let x=r.get(g);if(x){let p=g.index;p!==null&&x.version<p.version&&h(g)}else h(g);return r.get(g)}function f(){for(let g in s){let x=s[g].deref();x!==void 0&&A(x)}}return{get:l,update:c,getWireframeAttribute:u,dispose:f}}function im(i,t,e){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function A(h,u){i.drawElements(n,u,r,h*a),e.update(u,n,1)}function l(h,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,h*a,f),e.update(u,n,f))}function c(h,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,h,0,f);let x=0;for(let p=0;p<f;p++)x+=u[p];e.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=A,this.renderInstances=l,this.renderMultiDraw=c}function sm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Kt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function rm(i,t,e){let n=new WeakMap,s=new me;function r(a,o,A){let l=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=c!==void 0?c.length:0,u=n.get(o);if(u===void 0||u.count!==h){let z=function(){m.dispose(),n.delete(o),o.removeEventListener("dispose",z)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],C=0;f===!0&&(C=1),g===!0&&(C=2),x===!0&&(C=3);let y=o.attributes.position.count*C,B=1;y>t.maxTextureSize&&(B=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let E=new Float32Array(y*B*4*h),m=new Gs(E,y,B,h);m.type=Je,m.needsUpdate=!0;let M=C*4;for(let I=0;I<h;I++){let V=p[I],j=d[I],L=S[I],K=y*B*4*I;for(let q=0;q<V.count;q++){let st=q*M;f===!0&&(s.fromBufferAttribute(V,q),E[K+st+0]=s.x,E[K+st+1]=s.y,E[K+st+2]=s.z,E[K+st+3]=0),g===!0&&(s.fromBufferAttribute(j,q),E[K+st+4]=s.x,E[K+st+5]=s.y,E[K+st+6]=s.z,E[K+st+7]=0),x===!0&&(s.fromBufferAttribute(L,q),E[K+st+8]=s.x,E[K+st+9]=s.y,E[K+st+10]=s.z,E[K+st+11]=L.itemSize===4?s.w:1)}}u={count:h,texture:m,size:new gt(y,B)},n.set(o,u),o.addEventListener("dispose",z)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)A.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let g=o.morphTargetsRelative?1:1-f;A.getUniforms().setValue(i,"morphTargetBaseInfluence",g),A.getUniforms().setValue(i,"morphTargetInfluences",l)}A.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),A.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function am(i,t,e,n,s){let r=new WeakMap;function a(l){let c=s.render.frame,h=l.geometry,u=t.get(l,h);if(r.get(u)!==c&&(t.update(u),r.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",A)===!1&&l.addEventListener("dispose",A),r.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return u}function o(){r=new WeakMap}function A(l){let c=l.target;c.removeEventListener("dispose",A),n.releaseStatesOfObject(c),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:a,dispose:o}}var om={[TA]:"LINEAR_TONE_MAPPING",[PA]:"REINHARD_TONE_MAPPING",[IA]:"CINEON_TONE_MAPPING",[DA]:"ACES_FILMIC_TONE_MAPPING",[LA]:"AGX_TONE_MAPPING",[UA]:"NEUTRAL_TONE_MAPPING",[RA]:"CUSTOM_TONE_MAPPING"};function Am(i,t,e,n,s,r){let a=new nn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,A=null,l=null,c=new Ye;c.setAttribute("position",new fe([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new fe([0,2,0,0,2,0],2));let h=new Sa({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new He(c,h),f=new ur(-1,1,1,-1,0,1),g=null,x=null,p=!1,d,S=null,C=[],y=!1,B=performance.now();this.setSize=function(E,m){a.setSize(E,m),o!==null&&o.setSize(E,m),A!==null&&A.setSize(E,m);for(let M=0;M<C.length;M++){let z=C[M];z.setSize&&z.setSize(E,m)}},this.setEffects=function(E){C=E,y=C.length>0&&C[0].isRenderPass===!0;let m=a.width,M=a.height;C.length>0&&o===null&&(o=new nn(m,M,{type:wn,depthBuffer:!1,stencilBuffer:!1}),A=new nn(m,M,{type:wn,depthBuffer:!1,stencilBuffer:!1}));let z=s===!0&&C.some(I=>I.needsDepthTexture===!0);z!==(a.depthTexture!==null)&&(z===!0&&l===null&&(l=new ti(m,M),r===!0&&(l.format=On,l.type=Ni)),a.dispose(),a.depthTexture=z?l:null,a.resolveDepthBuffer=z,a.storeMultisampledDepthBuffer=z);for(let I=0;I<C.length;I++){let V=C[I];V.setSize&&V.setSize(m,M),z&&V.needsDepthTexture===!0&&V.setDepthTexture&&V.setDepthTexture(l)}},this.begin=function(E,m){if(p||E.toneMapping===Nn&&C.length===0)return!1;if(S=m,m!==null){let M=m.width,z=m.height;(a.width!==M||a.height!==z)&&this.setSize(M,z)}return y===!1&&E.setRenderTarget(a),d=E.toneMapping,E.toneMapping=Nn,!0},this.hasRenderPass=function(){return y},this.end=function(E){E.toneMapping=d,p=!0;let m=performance.now(),M=(m-B)/1e3;B=m;let z=a,I=o;for(let V=0;V<C.length;V++){let j=C[V];j.enabled!==!1&&(j.render(E,I,z,M),j.needsSwap!==!1&&(z=I,I=I===o?A:o))}if(g!==E.outputColorSpace||x!==E.toneMapping){g=E.outputColorSpace,x=E.toneMapping,h.defines={},Ae.getTransfer(g)===he&&(h.defines.SRGB_TRANSFER="");let V=om[x];V&&(h.defines[V]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=z.texture,E.setRenderTarget(S),E.render(u,f),S=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),A!==null&&A.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}var yh=new ze,Mh=new ti(1,1),Eh=new Js(1),wh=new Gs,Sh=new va,bh=new qs,th=[],eh=[],nh=new Float32Array(16),ih=new Float32Array(9),sh=new Float32Array(4);function Cs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=th[s];if(r===void 0&&(r=new Float32Array(s),th[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Be(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Te(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Io(i,t){let e=eh[t];e===void 0&&(e=new Int32Array(t),eh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function lm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function cm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;i.uniform2fv(this.addr,t),Te(e,t)}}function hm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Be(e,t))return;i.uniform3fv(this.addr,t),Te(e,t)}}function um(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;i.uniform4fv(this.addr,t),Te(e,t)}}function fm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Te(e,t)}else{if(Be(e,n))return;sh.set(n),i.uniformMatrix2fv(this.addr,!1,sh),Te(e,n)}}function dm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Te(e,t)}else{if(Be(e,n))return;ih.set(n),i.uniformMatrix3fv(this.addr,!1,ih),Te(e,n)}}function pm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Te(e,t)}else{if(Be(e,n))return;nh.set(n),i.uniformMatrix4fv(this.addr,!1,nh),Te(e,n)}}function mm(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function gm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;i.uniform2iv(this.addr,t),Te(e,t)}}function vm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;i.uniform3iv(this.addr,t),Te(e,t)}}function xm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;i.uniform4iv(this.addr,t),Te(e,t)}}function _m(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function ym(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;i.uniform2uiv(this.addr,t),Te(e,t)}}function Mm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;i.uniform3uiv(this.addr,t),Te(e,t)}}function Em(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;i.uniform4uiv(this.addr,t),Te(e,t)}}function Do(i){return i.version===0&&(i.compareFunction=YA,i.needsUpdate=!0),i}function wm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Do(Mh):r=yh,e.setTexture2D(t||r,s)}function Sm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Sh,s)}function bm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Do(Eh):r=bh,e.setTextureCube(t||r,s)}function Cm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||wh,s)}function Bm(i){switch(i){case 5126:return lm;case 35664:return cm;case 35665:return hm;case 35666:return um;case 35674:return fm;case 35675:return dm;case 35676:return pm;case 5124:case 35670:return mm;case 35667:case 35671:return gm;case 35668:case 35672:return vm;case 35669:case 35673:return xm;case 5125:return _m;case 36294:return ym;case 36295:return Mm;case 36296:return Em;case 35678:case 36198:case 36298:case 36306:case 35682:return wm;case 35679:case 36299:case 36307:return Sm;case 35680:case 36300:case 36308:case 36293:return bm;case 36289:case 36303:case 36311:case 36292:return Cm}}function Tm(i,t){i.uniform1fv(this.addr,t)}function Pm(i,t){let e=Cs(t,this.size,2);i.uniform2fv(this.addr,e)}function Im(i,t){let e=Cs(t,this.size,3);i.uniform3fv(this.addr,e)}function Dm(i,t){let e=Cs(t,this.size,4);i.uniform4fv(this.addr,e)}function Rm(i,t){let e=Cs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Lm(i,t){let e=Cs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Um(i,t){let e=Cs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Fm(i,t){i.uniform1iv(this.addr,t)}function Nm(i,t){i.uniform2iv(this.addr,t)}function Om(i,t){i.uniform3iv(this.addr,t)}function Qm(i,t){i.uniform4iv(this.addr,t)}function zm(i,t){i.uniform1uiv(this.addr,t)}function Hm(i,t){i.uniform2uiv(this.addr,t)}function km(i,t){i.uniform3uiv(this.addr,t)}function Gm(i,t){i.uniform4uiv(this.addr,t)}function Vm(i,t,e){let n=this.cache,s=t.length,r=Io(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Do(Mh):a=yh;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Wm(i,t,e){let n=this.cache,s=t.length,r=Io(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Sh,r[a])}function Xm(i,t,e){let n=this.cache,s=t.length,r=Io(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Do(Eh):a=bh;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Ym(i,t,e){let n=this.cache,s=t.length,r=Io(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||wh,r[a])}function qm(i){switch(i){case 5126:return Tm;case 35664:return Pm;case 35665:return Im;case 35666:return Dm;case 35674:return Rm;case 35675:return Lm;case 35676:return Um;case 5124:case 35670:return Fm;case 35667:case 35671:return Nm;case 35668:case 35672:return Om;case 35669:case 35673:return Qm;case 5125:return zm;case 36294:return Hm;case 36295:return km;case 36296:return Gm;case 35678:case 36198:case 36298:case 36306:case 35682:return Vm;case 35679:case 36299:case 36307:return Wm;case 35680:case 36300:case 36308:case 36293:return Xm;case 36289:case 36303:case 36311:case 36292:return Ym}}var rl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Bm(e.type)}},al=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=qm(e.type)}},ol=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},nl=/(\w+)(\])?(\[|\.)?/g;function rh(i,t){i.seq.push(t),i.map[t.id]=t}function Jm(i,t,e){let n=i.name,s=n.length;for(nl.lastIndex=0;;){let r=nl.exec(n),a=nl.lastIndex,o=r[1],A=r[2]==="]",l=r[3];if(A&&(o=o|0),l===void 0||l==="["&&a+2===s){rh(e,l===void 0?new rl(o,i,t):new al(o,i,t));break}else{let h=e.map[o];h===void 0&&(h=new ol(o),rh(e,h)),e=h}}}var Ss=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),A=t.getUniformLocation(e,o.name);Jm(o,A,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],A=n[o.id];A.needsUpdate!==!1&&o.setValue(t,A.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function ah(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Km=37297,jm=0;function Zm(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var oh=new Yt;function $m(i){Ae._getMatrix(oh,Ae.workingColorSpace,i);let t=`mat3( ${oh.elements.map(e=>e.toFixed(4))} )`;switch(Ae.getTransfer(i)){case Hs:return[t,"LinearTransferOETF"];case he:return[t,"sRGBTransferOETF"];default:return jt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ah(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Zm(i.getShaderSource(t),o)}else return r}function tg(i,t){let e=$m(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var eg={[TA]:"Linear",[PA]:"Reinhard",[IA]:"Cineon",[DA]:"ACESFilmic",[LA]:"AgX",[UA]:"Neutral",[RA]:"Custom"};function ng(i,t){let e=eg[t];return e===void 0?(jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var bo=new W;function ig(){Ae.getLuminanceCoefficients(bo);let i=bo.x.toFixed(4),t=bo.y.toFixed(4),e=bo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Er).join(`
`)}function rg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ag(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Er(i){return i!==""}function lh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ch(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var og=/^[ \t]*#include +<([\w\d./]+)>/gm;function Al(i){return i.replace(og,Ag)}function Ag(i,t){let e=se[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Al(e)}var lg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hh(i){return i.replace(lg,cg)}function cg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function uh(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var hg={[Ri]:"SHADOWMAP_TYPE_PCF",[ys]:"SHADOWMAP_TYPE_VSM"};function ug(i){return hg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var fg={[xi]:"ENVMAP_MODE_REFRACTION"};function dg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":fg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var pg={[BA]:"ENVMAP_BLENDING_MULTIPLY",[bc]:"ENVMAP_BLENDING_MIX",[Cc]:"ENVMAP_BLENDING_ADD"};function mg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":pg[i.combine]||"ENVMAP_BLENDING_NONE"}function gg(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,A=ug(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=dg(e),h=mg(e),u=sg(e),f=rg(r),g=s.createProgram(),x,p,d=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Er).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Er).join(`
`),p.length>0&&(p+=`
`)):(x=[uh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+A:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Er).join(`
`),p=[uh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+A:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Nn?"#define TONE_MAPPING":"",e.toneMapping!==Nn?se.tonemapping_pars_fragment:"",e.toneMapping!==Nn?ng("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,tg("linearToOutputTexel",e.outputColorSpace),ig(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Er).join(`
`)),a=Al(a),a=lh(a,e),a=ch(a,e),o=Al(o),o=lh(o,e),o=ch(o,e),a=hh(a),o=hh(o),e.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===qA?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===qA?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=d+x+a,C=d+p+o,y=ah(s,s.VERTEX_SHADER,S),B=ah(s,s.FRAGMENT_SHADER,C);s.attachShader(g,y),s.attachShader(g,B),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function E(I){if(i.debug.checkShaderErrors){let V=s.getProgramInfoLog(g)||"",j=s.getShaderInfoLog(y)||"",L=s.getShaderInfoLog(B)||"",K=V.trim(),q=j.trim(),st=L.trim(),Z=!0,tt=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,y,B);else{let H=Ah(s,y,"vertex"),At=Ah(s,B,"fragment");Kt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+K+`
`+H+`
`+At)}else K!==""?jt("WebGLProgram: Program Info Log:",K):(q===""||st==="")&&(tt=!1);tt&&(I.diagnostics={runnable:Z,programLog:K,vertexShader:{log:q,prefix:x},fragmentShader:{log:st,prefix:p}})}s.deleteShader(y),s.deleteShader(B),m=new Ss(s,g),M=ag(s,g)}let m;this.getUniforms=function(){return m===void 0&&E(this),m};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let z=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=s.getProgramParameter(g,Km)),z},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=jm++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=B,this}var vg=0,ll=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new cl(t),e.set(t,n)),n}},cl=class{constructor(t){this.id=vg++,this.code=t,this.usedTimes=0}};function xg(i){return i===_i||i===_r||i===yr}function _g(i,t,e,n,s,r){let a=new as,o=new ll,A=new Set,l=[],c=new Map,h=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(m){return A.add(m),m===0?"uv":`uv${m}`}function g(m,M,z,I,V,j){let L=I.fog,K=V.geometry,q=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?I.environment:null,st=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,Z=t.get(m.envMap||q,st),tt=u[m.type],H=n.precision;m.precision!==null&&(H=n.getMaxPrecision(m.precision),H!==m.precision&&jt("WebGLProgram.getParameters:",m.precision,"not supported, using",H,"instead."));let At=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,vt=At!==void 0?At.length:0,Lt=0;K.morphAttributes.position!==void 0&&(Lt=1),K.morphAttributes.normal!==void 0&&(Lt=2),K.morphAttributes.color!==void 0&&(Lt=3);let Xt,ot,Et,Pt;if(tt){let St=zn[tt];Xt=St.vertexShader,ot=St.fragmentShader}else{Xt=m.vertexShader,ot=m.fragmentShader;let St=o.getVertexShaderStage(m),Ht=o.getFragmentShaderStage(m);o.update(m,St,Ht),Et=St.id,Pt=Ht.id}let zt=i.getRenderTarget(),w=i.state.buffers.depth.getReversed(),R=V.isInstancedMesh===!0,T=V.isBatchedMesh===!0,N=!!m.map,ut=!!m.matcap,ft=!!Z,P=ft&&Z.isPMREMTexture===!0,O=!!m.aoMap,F=!!m.lightMap,X=!!m.bumpMap&&m.wireframe===!1,Y=!!m.normalMap,it=!!m.displacementMap,dt=!!m.emissiveMap,k=!!m.metalnessMap,Q=!!m.roughnessMap,ht=m.anisotropy>0,U=m.clearcoat>0,ee=m.diffuseRoughness>0,Ot=m.dispersion>0,ne=m.retroreflectivity>0,yt=m.iridescence>0,$t=m.sheen>0,Wt=m.transmission>0,Jt=ht&&!!m.anisotropyMap,b=U&&!!m.clearcoatMap,v=U&&!!m.clearcoatNormalMap,J=U&&!!m.clearcoatRoughnessMap,xt=ee&&!!m.diffuseRoughnessMap,pt=yt&&!!m.iridescenceMap,Ct=yt&&!!m.iridescenceThicknessMap,Bt=$t&&!!m.sheenColorMap,lt=$t&&!!m.sheenRoughnessMap,ct=!!m.specularMap,Tt=!!m.specularColorMap,Qt=!!m.specularIntensityMap,D=Wt&&!!m.transmissionMap,at=Wt&&!!m.thicknessMap,_t=!!m.gradientMap,bt=!!m.alphaMap,It=m.alphaTest>0,Ut=!!m.alphaHash,mt=!!m.extensions,rt=Nn;m.toneMapped&&(zt===null||zt.isXRRenderTarget===!0)&&(rt=i.toneMapping);let Mt=P?Z.isCompressedCubeTexture?Z.image[0].mipmaps:Z.mipmaps:null,wt={shaderID:tt,shaderType:m.type,shaderName:m.name,vertexShader:Xt,fragmentShader:ot,defines:m.defines,customVertexShaderID:Et,customFragmentShaderID:Pt,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:H,batching:T,batchingColor:T&&V._colorsTexture!==null,instancing:R,instancingColor:R&&V.instanceColor!==null,instancingMorph:R&&V.morphTexture!==null,outputColorSpace:zt===null?i.outputColorSpace:zt.isXRRenderTarget===!0?zt.texture.colorSpace:Ae.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:N,matcap:ut,envMap:ft,envMapMode:ft&&Z.mapping,envMapPMREM:P,envMapMaxLod:P?Mt.length-1:null,envMapSize:P?Mt[0].width:null,aoMap:O,lightMap:F,bumpMap:X,normalMap:Y,displacementMap:it,emissiveMap:dt,normalMapObjectSpace:Y&&m.normalMapType===Pc,normalMapTangentSpace:Y&&m.normalMapType===Eo,packedNormalMap:Y&&m.normalMapType===Eo&&xg(m.normalMap.format),metalnessMap:k,roughnessMap:Q,anisotropy:ht,anisotropyMap:Jt,clearcoat:U,clearcoatMap:b,clearcoatNormalMap:v,clearcoatRoughnessMap:J,diffuseRoughness:ee,diffuseRoughnessMap:xt,dispersion:Ot,retroreflection:ne,iridescence:yt,iridescenceMap:pt,iridescenceThicknessMap:Ct,sheen:$t,sheenColorMap:Bt,sheenRoughnessMap:lt,specularMap:ct,specularColorMap:Tt,specularIntensityMap:Qt,transmission:Wt,transmissionMap:D,thicknessMap:at,gradientMap:_t,opaque:m.transparent===!1&&m.blending===Ms&&m.alphaToCoverage===!1,alphaMap:bt,alphaTest:It,alphaHash:Ut,combine:m.combine,mapUv:N&&f(m.map.channel),aoMapUv:O&&f(m.aoMap.channel),lightMapUv:F&&f(m.lightMap.channel),bumpMapUv:X&&f(m.bumpMap.channel),normalMapUv:Y&&f(m.normalMap.channel),displacementMapUv:it&&f(m.displacementMap.channel),emissiveMapUv:dt&&f(m.emissiveMap.channel),metalnessMapUv:k&&f(m.metalnessMap.channel),roughnessMapUv:Q&&f(m.roughnessMap.channel),anisotropyMapUv:Jt&&f(m.anisotropyMap.channel),clearcoatMapUv:b&&f(m.clearcoatMap.channel),clearcoatNormalMapUv:v&&f(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&f(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xt&&f(m.diffuseRoughnessMap.channel),iridescenceMapUv:pt&&f(m.iridescenceMap.channel),iridescenceThicknessMapUv:Ct&&f(m.iridescenceThicknessMap.channel),sheenColorMapUv:Bt&&f(m.sheenColorMap.channel),sheenRoughnessMapUv:lt&&f(m.sheenRoughnessMap.channel),specularMapUv:ct&&f(m.specularMap.channel),specularColorMapUv:Tt&&f(m.specularColorMap.channel),specularIntensityMapUv:Qt&&f(m.specularIntensityMap.channel),transmissionMapUv:D&&f(m.transmissionMap.channel),thicknessMapUv:at&&f(m.thicknessMap.channel),alphaMapUv:bt&&f(m.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(Y||ht),vertexNormals:!!K.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!K.attributes.uv&&(N||bt),fog:!!L,useFog:m.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||K.attributes.normal===void 0&&Y===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:w,skinning:V.isSkinnedMesh===!0,hasPositionAttribute:K.attributes.position!==void 0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:Lt,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:j.filter(St=>St.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&z.length>0,shadowMapType:i.shadowMap.type,toneMapping:rt,decodeVideoTexture:N&&m.map.isVideoTexture===!0&&Ae.getTransfer(m.map.colorSpace)===he,decodeVideoTextureEmissive:dt&&m.emissiveMap.isVideoTexture===!0&&Ae.getTransfer(m.emissiveMap.colorSpace)===he,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===An,flipSided:m.side===ke,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:mt&&m.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(mt&&m.extensions.multiDraw===!0||T)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return wt.vertexUv1s=A.has(1),wt.vertexUv2s=A.has(2),wt.vertexUv3s=A.has(3),A.clear(),wt}function x(m){let M=[];if(m.shaderID?M.push(m.shaderID):(M.push(m.customVertexShaderID),M.push(m.customFragmentShaderID)),m.defines!==void 0)for(let z in m.defines)M.push(z),M.push(m.defines[z]);return m.isRawShaderMaterial===!1&&(p(M,m),d(M,m)),M.push(m.customProgramCacheKey),M.join()}function p(m,M){m.push(M.precision),m.push(M.outputColorSpace),m.push(M.envMapMode),m.push(M.envMapPMREM),m.push(M.envMapMaxLod),m.push(M.envMapSize),m.push(M.mapUv),m.push(M.alphaMapUv),m.push(M.lightMapUv),m.push(M.aoMapUv),m.push(M.bumpMapUv),m.push(M.normalMapUv),m.push(M.displacementMapUv),m.push(M.emissiveMapUv),m.push(M.metalnessMapUv),m.push(M.roughnessMapUv),m.push(M.anisotropyMapUv),m.push(M.clearcoatMapUv),m.push(M.clearcoatNormalMapUv),m.push(M.clearcoatRoughnessMapUv),m.push(M.diffuseRoughnessMapUv),m.push(M.iridescenceMapUv),m.push(M.iridescenceThicknessMapUv),m.push(M.sheenColorMapUv),m.push(M.sheenRoughnessMapUv),m.push(M.specularMapUv),m.push(M.specularColorMapUv),m.push(M.specularIntensityMapUv),m.push(M.transmissionMapUv),m.push(M.thicknessMapUv),m.push(M.combine),m.push(M.fogExp2),m.push(M.sizeAttenuation),m.push(M.morphTargetsCount),m.push(M.numSunLights),m.push(M.numDirLights),m.push(M.numPointLights),m.push(M.numSpotLights),m.push(M.numSpotLightMaps),m.push(M.numHemiLights),m.push(M.numRectAreaLights),m.push(M.numSunLightShadows),m.push(M.numDirLightShadows),m.push(M.numPointLightShadows),m.push(M.numSpotLightShadows),m.push(M.numSpotLightShadowsWithMaps),m.push(M.numLightProbeGrids),m.push(M.shadowMapType),m.push(M.toneMapping),m.push(M.numClippingPlanes),m.push(M.numClipIntersection),m.push(M.depthPacking)}function d(m,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function S(m){let M=u[m.type],z;if(M){let I=zn[M];z=Yc.clone(I.uniforms)}else z=m.uniforms;return z}function C(m,M){let z=c.get(M);return z!==void 0?++z.usedTimes:(z=new gg(i,M,m,s),l.push(z),c.set(M,z)),z}function y(m){if(--m.usedTimes===0){let M=l.indexOf(m);l[M]=l[l.length-1],l.pop(),c.delete(m.cacheKey),m.destroy()}}function B(m){o.remove(m)}function E(){o.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:S,acquireProgram:C,releaseProgram:y,releaseShaderCache:B,programs:l,dispose:E}}function yg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,A){i.get(a)[o]=A}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Mg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function fh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function dh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,g,x,p,d){let S=i[t];return S===void 0?(S={id:u.id,object:u,geometry:f,material:g,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:p,group:d},i[t]=S):(S.id=u.id,S.object=u,S.geometry=f,S.material=g,S.materialVariant=a(u),S.groupOrder=x,S.renderOrder=u.renderOrder,S.z=p,S.group=d),t++,S}function A(u,f,g,x,p,d,S){S.reversedDepth===!0&&(p=-p);let C=o(u,f,g,x,p,d);g.transmission>0?n.push(C):g.transparent===!0?s.push(C):e.push(C)}function l(u,f,g,x,p,d){let S=o(u,f,g,x,p,d);g.transmission>0?n.unshift(S):g.transparent===!0?s.unshift(S):e.unshift(S)}function c(u,f){e.length>1&&e.sort(u||Mg),n.length>1&&n.sort(f||fh),s.length>1&&s.sort(f||fh)}function h(){for(let u=t,f=i.length;u<f;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:A,unshift:l,finish:h,sort:c}}function Eg(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new dh,i.set(n,[a])):s>=r.length?(a=new dh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function wg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new W,color:new te};break;case"SpotLight":e={position:new W,direction:new W,color:new te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new te,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new te,groundColor:new te};break;case"RectAreaLight":e={color:new te,position:new W,halfWidth:new W,halfHeight:new W};break}return i[t.id]=e,e}}}function Sg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var bg=0;function Cg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Bg(i){let t=new wg,e=Sg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new W,r=new pe,a=new pe;function o(l){let c=0,h=0,u=0,f=0,g=0,x=0,p=0,d=0,S=0,C=0,y=0,B=0,E=0,m=0,M=0,z=0;l.sort(Cg);for(let V=0,j=l.length;V<j;V++){let L=l[V],K=L.color,q=L.intensity,st=L.distance,Z=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===_i?Z=L.shadow.map.texture:Z=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)c+=K.r*q,h+=K.g*q,u+=K.b*q;else if(L.isSunLight){let tt=t.get(L);if(tt.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let H=L.shadow,At=e.get(L);At.shadowIntensity=H.intensity,At.shadowBias=H.bias,At.shadowNormalBias=H.normalBias,At.shadowRadius=H.radius,At.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),n.sunShadow[g]=At,n.sunShadowMap[g]=Z;let vt=H.getViewportCount();for(let Lt=0;Lt<vt;Lt++)n.sunShadowMatrix[x+Lt]=H.getMatrix(Lt),n.sunShadowCascade[x+Lt]=H._cascadeData[Lt];x+=vt,g++}n.sun[f]=tt,f++}else if(L.isDirectionalLight){let tt=t.get(L);if(tt.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let H=L.shadow,At=e.get(L);At.shadowIntensity=H.intensity,At.shadowBias=H.bias,At.shadowNormalBias=H.normalBias,At.shadowRadius=H.radius,At.shadowMapSize=H.mapSize,n.directionalShadow[p]=At,n.directionalShadowMap[p]=Z,n.directionalShadowMatrix[p]=L.shadow.matrix,B++}n.directional[p]=tt,p++}else if(L.isSpotLight){let tt=t.get(L);tt.position.setFromMatrixPosition(L.matrixWorld),tt.color.copy(K).multiplyScalar(q),tt.distance=st,tt.coneCos=Math.cos(L.angle),tt.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),tt.decay=L.decay,n.spot[S]=tt;let H=L.shadow;if(L.map&&(n.spotLightMap[M]=L.map,M++,H.updateMatrices(L),L.castShadow&&z++),n.spotLightMatrix[S]=H.matrix,L.castShadow){let At=e.get(L);At.shadowIntensity=H.intensity,At.shadowBias=H.bias,At.shadowNormalBias=H.normalBias,At.shadowRadius=H.radius,At.shadowMapSize=H.mapSize,n.spotShadow[S]=At,n.spotShadowMap[S]=Z,m++}S++}else if(L.isRectAreaLight){let tt=t.get(L);tt.color.copy(K).multiplyScalar(q),tt.halfWidth.set(L.width*.5,0,0),tt.halfHeight.set(0,L.height*.5,0),n.rectArea[C]=tt,C++}else if(L.isPointLight){let tt=t.get(L);if(tt.color.copy(L.color).multiplyScalar(L.intensity),tt.distance=L.distance,tt.decay=L.decay,L.castShadow){let H=L.shadow,At=e.get(L);At.shadowIntensity=H.intensity,At.shadowBias=H.bias,At.shadowNormalBias=H.normalBias,At.shadowRadius=H.radius,At.shadowMapSize=H.mapSize,At.shadowCameraNear=H.camera.near,At.shadowCameraFar=H.camera.far,n.pointShadow[d]=At,n.pointShadowMap[d]=Z,n.pointShadowMatrix[d]=L.shadow.matrix,E++}n.point[d]=tt,d++}else if(L.isHemisphereLight){let tt=t.get(L);tt.skyColor.copy(L.color).multiplyScalar(q),tt.groundColor.copy(L.groundColor).multiplyScalar(q),n.hemi[y]=tt,y++}}C>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ft.LTC_FLOAT_1,n.rectAreaLTC2=Ft.LTC_FLOAT_2):(n.rectAreaLTC1=Ft.LTC_HALF_1,n.rectAreaLTC2=Ft.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=h,n.ambient[2]=u;let I=n.hash;(I.sunLength!==f||I.directionalLength!==p||I.pointLength!==d||I.spotLength!==S||I.rectAreaLength!==C||I.hemiLength!==y||I.numSunShadows!==g||I.numDirectionalShadows!==B||I.numPointShadows!==E||I.numSpotShadows!==m||I.numSpotMaps!==M)&&(n.sun.length=f,n.directional.length=p,n.spot.length=S,n.rectArea.length=C,n.point.length=d,n.hemi.length=y,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=B,n.directionalShadowMap.length=B,n.directionalShadowMatrix.length=B,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+M-z,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=z,I.sunLength=f,I.directionalLength=p,I.pointLength=d,I.spotLength=S,I.rectAreaLength=C,I.hemiLength=y,I.numSunShadows=g,I.numDirectionalShadows=B,I.numPointShadows=E,I.numSpotShadows=m,I.numSpotMaps=M,n.version=bg++)}function A(l,c){let h=0,u=0,f=0,g=0,x=0,p=0,d=c.matrixWorldInverse;for(let S=0,C=l.length;S<C;S++){let y=l[S];if(y.isSunLight){let B=n.sun[h];B.direction.setFromMatrixPosition(y.matrixWorld),B.direction.transformDirection(d),h++}else if(y.isDirectionalLight){let B=n.directional[u];B.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),B.direction.sub(s),B.direction.transformDirection(d),u++}else if(y.isSpotLight){let B=n.spot[g];B.position.setFromMatrixPosition(y.matrixWorld),B.position.applyMatrix4(d),B.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),B.direction.sub(s),B.direction.transformDirection(d),g++}else if(y.isRectAreaLight){let B=n.rectArea[x];B.position.setFromMatrixPosition(y.matrixWorld),B.position.applyMatrix4(d),a.identity(),r.copy(y.matrixWorld),r.premultiply(d),a.extractRotation(r),B.halfWidth.set(y.width*.5,0,0),B.halfHeight.set(0,y.height*.5,0),B.halfWidth.applyMatrix4(a),B.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){let B=n.point[f];B.position.setFromMatrixPosition(y.matrixWorld),B.position.applyMatrix4(d),f++}else if(y.isHemisphereLight){let B=n.hemi[p];B.direction.setFromMatrixPosition(y.matrixWorld),B.direction.transformDirection(d),p++}}}return{setup:o,setupView:A,state:n}}function ph(i){let t=new Bg(i),e=[],n=[],s=[];function r(h){c.camera=h,e.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):e.push(h)}function o(h){n.push(h)}function A(){t.setup(e),s.sort((h,u)=>h.priority-u.priority||h.id-u.id)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:c,setupLights:A,setupLightsView:l,pushLight:a,pushShadow:o}}function Tg(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new ph(i),t.set(s,[o])):r>=a.length?(o=new ph(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Pg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ig=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Dg=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],Rg=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],mh=new pe,Mr=new W,il=new W;function Lg(i,t,e){let n=new hi,s=new gt,r=new gt,a=new me,o=new ba,A=new Ca,l={},c=e.maxTextureSize,h={[vi]:ke,[ke]:vi,[An]:An},u=new an({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:Pg,fragmentShader:Ig}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new Ye;g.setAttribute("position",new Dn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new He(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ri;let d=this.type;this.render=function(E,m,M){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;this.type===oc&&(jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ri);let z=i.getRenderTarget(),I=i.getActiveCubeFace(),V=i.getActiveMipmapLevel(),j=i.state;j.setBlending(Li),j.buffers.depth.getReversed()===!0?j.buffers.color.setClear(0,0,0,0):j.buffers.color.setClear(1,1,1,1),j.buffers.depth.setTest(!0),j.setScissorTest(!1);let L=d!==this.type;L&&m.traverse(function(K){K.material&&(Array.isArray(K.material)?K.material.forEach(q=>q.needsUpdate=!0):K.material.needsUpdate=!0)});for(let K=0,q=E.length;K<q;K++){let st=E[K],Z=st.shadow;if(Z===void 0){jt("WebGLShadowMap:",st,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);let tt=Z.getFrameExtents();s.multiply(tt),r.copy(Z.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/tt.x),s.x=r.x*tt.x,Z.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/tt.y),s.y=r.y*tt.y,Z.mapSize.y=r.y));let H=i.state.buffers.depth.getReversed();if(Z.camera._reversedDepth=H,Z.map===null||L===!0){if(Z.map!==null&&(Z.map.depthTexture!==null&&(Z.map.depthTexture.dispose(),Z.map.depthTexture=null),Z.map.dispose()),this.type===ys){if(st.isPointLight){jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Z.map=new nn(s.x,s.y,{format:_i,type:wn,minFilter:De,magFilter:De,generateMipmaps:!1}),Z.map.texture.name=st.name+".shadowMap",Z.map.depthTexture=new ti(s.x,s.y,Je),Z.map.depthTexture.name=st.name+".shadowMapDepth",Z.map.depthTexture.format=Rn,Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=_e,Z.map.depthTexture.magFilter=_e}else st.isPointLight?(Z.map=new wr(s.x),Z.map.depthTexture=new Js(s.x,En)):(Z.map=new nn(s.x,s.y),Z.map.depthTexture=new ti(s.x,s.y,En)),Z.map.depthTexture.name=st.name+".shadowMap",Z.map.depthTexture.format=Rn,this.type===Ri?(Z.map.depthTexture.compareFunction=H?XA:WA,Z.map.depthTexture.minFilter=De,Z.map.depthTexture.magFilter=De):(Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=_e,Z.map.depthTexture.magFilter=_e);Z.camera.updateProjectionMatrix()}Z.map.isWebGLCubeRenderTarget!==!0&&(Z.map.width!==s.x||Z.map.height!==s.y)&&Z.map.setSize(s.x,s.y);let At=Z.map.isWebGLCubeRenderTarget?6:Z.getViewportCount();st.isPointLight!==!0&&Z.updateMatrices(st,M);let vt=(Z.camera.layers.mask&4294967294)!==0?Z.camera.layers:M.layers;for(let Lt=0;Lt<At;Lt++){let Xt=Z.getCamera(Lt);if(st.isPointLight){let ot=Z.camera,Et=Z.matrix,Pt=st.distance||ot.far;Pt!==ot.far&&(ot.far=Pt,ot.updateProjectionMatrix()),Mr.setFromMatrixPosition(st.matrixWorld),ot.position.copy(Mr),il.copy(ot.position),il.add(Dg[Lt]),ot.up.copy(Rg[Lt]),ot.lookAt(il),ot.updateMatrixWorld(),Et.makeTranslation(-Mr.x,-Mr.y,-Mr.z),mh.multiplyMatrices(ot.projectionMatrix,ot.matrixWorldInverse),Z._frustum.setFromProjectionMatrix(mh,ot.coordinateSystem,ot.reversedDepth)}if(Z.map.isWebGLCubeRenderTarget)i.setRenderTarget(Z.map,Lt),i.clear();else{Lt===0&&(i.setRenderTarget(Z.map),i.clear());let ot=Z.getViewport(Lt);a.set(r.x*ot.x,r.y*ot.y,r.x*ot.z,r.y*ot.w),j.viewport(a)}n=Z.getFrustum(Lt),y(m,M,Xt,st,vt,this.type)}Z.isPointLightShadow!==!0&&this.type===ys&&S(Z,M),Z.needsUpdate=!1}d=this.type,p.needsUpdate=!1,i.setRenderTarget(z,I,V)};function S(E,m){let M=t.update(x);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new nn(s.x,s.y,{format:_i,type:wn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(m,null,M,u,x,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(m,null,M,f,x,null)}function C(E,m,M,z){let I=null,V=M.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(V!==void 0)I=V;else if(I=M.isPointLight===!0?A:o,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let j=I.uuid,L=m.uuid,K=l[j];K===void 0&&(K={},l[j]=K);let q=K[L];q===void 0&&(q=I.clone(),K[L]=q,m.addEventListener("dispose",B)),I=q}if(I.visible=m.visible,I.wireframe=m.wireframe,z===ys?I.side=m.shadowSide!==null?m.shadowSide:m.side:I.side=m.shadowSide!==null?m.shadowSide:h[m.side],I.alphaMap=m.alphaMap,I.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,I.map=m.map,I.clipShadows=m.clipShadows,I.clippingPlanes=m.clippingPlanes,I.clipIntersection=m.clipIntersection,I.displacementMap=m.displacementMap,I.displacementScale=m.displacementScale,I.displacementBias=m.displacementBias,I.wireframeLinewidth=m.wireframeLinewidth,I.linewidth=m.linewidth,M.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let j=i.properties.get(I);j.light=M}return I}function y(E,m,M,z,I,V){if(E.visible===!1)return;if(E.layers.test(I)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&V===ys)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,E.matrixWorld);let K=t.update(E),q=E.material;if(Array.isArray(q)){let st=K.groups;for(let Z=0,tt=st.length;Z<tt;Z++){let H=st[Z],At=q[H.materialIndex];if(At&&At.visible){let vt=C(E,At,z,V);E.onBeforeShadow(i,E,m,M,K,vt,H),i.renderBufferDirect(M,null,K,vt,E,H),E.onAfterShadow(i,E,m,M,K,vt,H)}}}else if(q.visible){let st=C(E,q,z,V);E.onBeforeShadow(i,E,m,M,K,st,null),i.renderBufferDirect(M,null,K,st,E,null),E.onAfterShadow(i,E,m,M,K,st,null)}}let L=E.children;for(let K=0,q=L.length;K<q;K++)y(L[K],m,M,z,I,V)}function B(E){E.target.removeEventListener("dispose",B);for(let M in l){let z=l[M],I=E.target.uuid;I in z&&(z[I].dispose(),delete z[I])}}}function Ug(i,t){function e(){let D=!1,at=new me,_t=null,bt=new me(0,0,0,0);return{setMask:function(It){_t!==It&&!D&&(i.colorMask(It,It,It,It),_t=It)},setLocked:function(It){D=It},setClear:function(It,Ut,mt,rt,Mt){Mt===!0&&(It*=rt,Ut*=rt,mt*=rt),at.set(It,Ut,mt,rt),bt.equals(at)===!1&&(i.clearColor(It,Ut,mt,rt),bt.copy(at))},reset:function(){D=!1,_t=null,bt.set(-1,0,0,0)}}}function n(){let D=!1,at=!1,_t=null,bt=null,It=null;return{setReversed:function(Ut){if(at!==Ut){let mt=t.get("EXT_clip_control");Ut?mt.clipControlEXT(mt.LOWER_LEFT_EXT,mt.ZERO_TO_ONE_EXT):mt.clipControlEXT(mt.LOWER_LEFT_EXT,mt.NEGATIVE_ONE_TO_ONE_EXT),at=Ut;let rt=It;It=null,this.setClear(rt)}},getReversed:function(){return at},setTest:function(Ut){Ut?w(i.DEPTH_TEST):R(i.DEPTH_TEST)},setMask:function(Ut){_t!==Ut&&!D&&(i.depthMask(Ut),_t=Ut)},setFunc:function(Ut){if(at&&(Ut=Hc[Ut]),bt!==Ut){switch(Ut){case oa:i.depthFunc(i.NEVER);break;case Aa:i.depthFunc(i.ALWAYS);break;case la:i.depthFunc(i.LESS);break;case ts:i.depthFunc(i.LEQUAL);break;case ca:i.depthFunc(i.EQUAL);break;case ha:i.depthFunc(i.GEQUAL);break;case ua:i.depthFunc(i.GREATER);break;case fa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}bt=Ut}},setLocked:function(Ut){D=Ut},setClear:function(Ut){It!==Ut&&(It=Ut,at&&(Ut=1-Ut),i.clearDepth(Ut))},reset:function(){D=!1,_t=null,bt=null,It=null,at=!1}}}function s(){let D=!1,at=null,_t=null,bt=null,It=null,Ut=null,mt=null,rt=null,Mt=null;return{setTest:function(wt){D||(wt?w(i.STENCIL_TEST):R(i.STENCIL_TEST))},setMask:function(wt){at!==wt&&!D&&(i.stencilMask(wt),at=wt)},setFunc:function(wt,St,Ht){(_t!==wt||bt!==St||It!==Ht)&&(i.stencilFunc(wt,St,Ht),_t=wt,bt=St,It=Ht)},setOp:function(wt,St,Ht){(Ut!==wt||mt!==St||rt!==Ht)&&(i.stencilOp(wt,St,Ht),Ut=wt,mt=St,rt=Ht)},setLocked:function(wt){D=wt},setClear:function(wt){Mt!==wt&&(i.clearStencil(wt),Mt=wt)},reset:function(){D=!1,at=null,_t=null,bt=null,It=null,Ut=null,mt=null,rt=null,Mt=null}}}let r=new e,a=new n,o=new s,A={},l=new WeakMap,c={},h={},u={},f=new WeakMap,g=[],x=null,p=!1,d=null,S=null,C=null,y=null,B=null,E=null,m=null,M=new te(0,0,0),z=0,I=!1,V=null,j=null,L=null,K=null,q=null,st=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,tt=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(H)[1]),Z=tt>=1):H.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),Z=tt>=2);let At=null,vt={},Lt=i.getParameter(i.SCISSOR_BOX),Xt=i.getParameter(i.VIEWPORT),ot=new me().fromArray(Lt),Et=new me().fromArray(Xt);function Pt(D,at,_t,bt){let It=new Uint8Array(4),Ut=i.createTexture();i.bindTexture(D,Ut),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let mt=0;mt<_t;mt++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(at,0,i.RGBA,1,1,bt,0,i.RGBA,i.UNSIGNED_BYTE,It):i.texImage2D(at+mt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,It);return Ut}let zt={};zt[i.TEXTURE_2D]=Pt(i.TEXTURE_2D,i.TEXTURE_2D,1),zt[i.TEXTURE_CUBE_MAP]=Pt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),zt[i.TEXTURE_2D_ARRAY]=Pt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),zt[i.TEXTURE_3D]=Pt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),w(i.DEPTH_TEST),a.setFunc(ts),Y(!1),it(MA),w(i.CULL_FACE),F(Li);function w(D){c[D]!==!0&&(i.enable(D),c[D]=!0)}function R(D){c[D]!==!1&&(i.disable(D),c[D]=!1)}function T(D,at){return D===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===at&&u[i.READ_FRAMEBUFFER]===at?!1:(i.bindFramebuffer(i.FRAMEBUFFER,at),u[i.DRAW_FRAMEBUFFER]=at,u[i.READ_FRAMEBUFFER]=at,!0):u[D]===at?!1:(i.bindFramebuffer(D,at),u[D]=at,!0)}function N(D){return D===i.FRAMEBUFFER&&(D=i.DRAW_FRAMEBUFFER),u[D]||null}function ut(D,at){let _t=g,bt=!1;if(D){_t=f.get(at),_t===void 0&&(_t=[],f.set(at,_t));let It=D.textures;if(_t.length!==It.length||_t[0]!==i.COLOR_ATTACHMENT0){for(let Ut=0,mt=It.length;Ut<mt;Ut++)_t[Ut]=i.COLOR_ATTACHMENT0+Ut;_t.length=It.length,bt=!0}}else _t[0]!==i.BACK&&(_t[0]=i.BACK,bt=!0);bt&&i.drawBuffers(_t)}function ft(D){return x!==D?(i.useProgram(D),x=D,!0):!1}let P={[Ui]:i.FUNC_ADD,[lc]:i.FUNC_SUBTRACT,[cc]:i.FUNC_REVERSE_SUBTRACT};P[hc]=i.MIN,P[uc]=i.MAX;let O={[fc]:i.ZERO,[dc]:i.ONE,[pc]:i.SRC_COLOR,[bA]:i.SRC_ALPHA,[yc]:i.SRC_ALPHA_SATURATE,[xc]:i.DST_COLOR,[gc]:i.DST_ALPHA,[mc]:i.ONE_MINUS_SRC_COLOR,[CA]:i.ONE_MINUS_SRC_ALPHA,[_c]:i.ONE_MINUS_DST_COLOR,[vc]:i.ONE_MINUS_DST_ALPHA,[Mc]:i.CONSTANT_COLOR,[Ec]:i.ONE_MINUS_CONSTANT_COLOR,[wc]:i.CONSTANT_ALPHA,[Sc]:i.ONE_MINUS_CONSTANT_ALPHA};function F(D,at,_t,bt,It,Ut,mt,rt,Mt,wt){if(D===Li){p===!0&&(R(i.BLEND),p=!1);return}if(p===!1&&(w(i.BLEND),p=!0),D!==Ac){if(D!==d||wt!==I){if((S!==Ui||B!==Ui)&&(i.blendEquation(i.FUNC_ADD),S=Ui,B=Ui),wt)switch(D){case Ms:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case EA:i.blendFunc(i.ONE,i.ONE);break;case wA:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case SA:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Kt("WebGLState: Invalid blending: ",D);break}else switch(D){case Ms:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case EA:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case wA:Kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case SA:Kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Kt("WebGLState: Invalid blending: ",D);break}C=null,y=null,E=null,m=null,M.set(0,0,0),z=0,d=D,I=wt}return}It=It||at,Ut=Ut||_t,mt=mt||bt,(at!==S||It!==B)&&(i.blendEquationSeparate(P[at],P[It]),S=at,B=It),(_t!==C||bt!==y||Ut!==E||mt!==m)&&(i.blendFuncSeparate(O[_t],O[bt],O[Ut],O[mt]),C=_t,y=bt,E=Ut,m=mt),(rt.equals(M)===!1||Mt!==z)&&(i.blendColor(rt.r,rt.g,rt.b,Mt),M.copy(rt),z=Mt),d=D,I=!1}function X(D,at){D.side===An?R(i.CULL_FACE):w(i.CULL_FACE);let _t=D.side===ke;at&&(_t=!_t),Y(_t),D.blending===Ms&&D.transparent===!1?F(Li):F(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let bt=D.stencilWrite;o.setTest(bt),bt&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),k(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?w(i.SAMPLE_ALPHA_TO_COVERAGE):R(i.SAMPLE_ALPHA_TO_COVERAGE)}function Y(D){V!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),V=D)}function it(D){D!==rc?(w(i.CULL_FACE),D!==j&&(D===MA?i.cullFace(i.BACK):D===ac?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):R(i.CULL_FACE),j=D}function dt(D){D!==L&&(Z&&i.lineWidth(D),L=D)}function k(D,at,_t){D?(w(i.POLYGON_OFFSET_FILL),(K!==at||q!==_t)&&(K=at,q=_t,a.getReversed()&&(at=-at,_t=-_t),i.polygonOffset(at,_t))):R(i.POLYGON_OFFSET_FILL)}function Q(D){D?w(i.SCISSOR_TEST):R(i.SCISSOR_TEST)}function ht(D){D===void 0&&(D=i.TEXTURE0+st-1),At!==D&&(i.activeTexture(D),At=D)}function U(D,at,_t){_t===void 0&&(At===null?_t=i.TEXTURE0+st-1:_t=At);let bt=vt[_t];bt===void 0&&(bt={type:void 0,texture:void 0},vt[_t]=bt),(bt.type!==D||bt.texture!==at)&&(At!==_t&&(i.activeTexture(_t),At=_t),i.bindTexture(D,at||zt[D]),bt.type=D,bt.texture=at)}function ee(){let D=vt[At];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Ot(){try{i.compressedTexImage2D(...arguments)}catch(D){Kt("WebGLState:",D)}}function ne(){try{i.compressedTexImage3D(...arguments)}catch(D){Kt("WebGLState:",D)}}function yt(){try{i.texSubImage2D(...arguments)}catch(D){Kt("WebGLState:",D)}}function $t(){try{i.texSubImage3D(...arguments)}catch(D){Kt("WebGLState:",D)}}function Wt(){try{i.compressedTexSubImage2D(...arguments)}catch(D){Kt("WebGLState:",D)}}function Jt(){try{i.compressedTexSubImage3D(...arguments)}catch(D){Kt("WebGLState:",D)}}function b(){try{i.texStorage2D(...arguments)}catch(D){Kt("WebGLState:",D)}}function v(){try{i.texStorage3D(...arguments)}catch(D){Kt("WebGLState:",D)}}function J(){try{i.texImage2D(...arguments)}catch(D){Kt("WebGLState:",D)}}function xt(){try{i.texImage3D(...arguments)}catch(D){Kt("WebGLState:",D)}}function pt(D){return h[D]!==void 0?h[D]:i.getParameter(D)}function Ct(D,at){h[D]!==at&&(i.pixelStorei(D,at),h[D]=at)}function Bt(D){ot.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),ot.copy(D))}function lt(D){Et.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),Et.copy(D))}function ct(D,at){let _t=l.get(at);_t===void 0&&(_t=new WeakMap,l.set(at,_t));let bt=_t.get(D);bt===void 0&&(bt=i.getUniformBlockIndex(at,D.name),i.uniformBlockBinding(at,bt,bt),_t.set(D,bt))}function Tt(D,at,_t){let It=l.get(at).get(D);A[It]!==_t&&(i.bindBufferBase(i.UNIFORM_BUFFER,It,_t),A[It]=_t)}function Qt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),c={},h={},At=null,vt={},u={},A={},f=new WeakMap,g=[],x=null,p=!1,d=null,S=null,C=null,y=null,B=null,E=null,m=null,M=new te(0,0,0),z=0,I=!1,V=null,j=null,L=null,K=null,q=null,ot.set(0,0,i.canvas.width,i.canvas.height),Et.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:w,disable:R,bindFramebuffer:T,getBoundFramebuffer:N,drawBuffers:ut,useProgram:ft,setBlending:F,setMaterial:X,setFlipSided:Y,setCullFace:it,setLineWidth:dt,setPolygonOffset:k,setScissorTest:Q,activeTexture:ht,bindTexture:U,unbindTexture:ee,compressedTexImage2D:Ot,compressedTexImage3D:ne,texImage2D:J,texImage3D:xt,pixelStorei:Ct,getParameter:pt,updateUBOMapping:ct,uniformBlockBinding:Tt,texStorage2D:b,texStorage3D:v,texSubImage2D:yt,texSubImage3D:$t,compressedTexSubImage2D:Wt,compressedTexSubImage3D:Jt,scissor:Bt,viewport:lt,reset:Qt}}function Fg(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,A=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new gt,c=new WeakMap,h=new Set,u,f=new WeakMap,g=new Set,x=new FinalizationRegistry(b=>g.delete(b)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(b,v){return p?new OffscreenCanvas(b,v):ks("canvas")}function S(b,v,J){let xt=1,pt=Jt(b);if((pt.width>J||pt.height>J)&&(xt=J/Math.max(pt.width,pt.height)),xt<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let Ct=Math.floor(xt*pt.width),Bt=Math.floor(xt*pt.height);u===void 0&&(u=d(Ct,Bt));let lt=v?d(Ct,Bt):u;return lt.width=Ct,lt.height=Bt,lt.getContext("2d").drawImage(b,0,0,Ct,Bt),jt("WebGLRenderer: Texture has been resized from ("+pt.width+"x"+pt.height+") to ("+Ct+"x"+Bt+")."),lt}else return"data"in b&&jt("WebGLRenderer: Image in DataTexture is too big ("+pt.width+"x"+pt.height+")."),b;return b}function C(b){return b.type===Je&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:b.generateMipmaps}function y(b){i.generateMipmap(b)}function B(b){return b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?i.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(b,v,J,xt,pt,Ct=!1){if(b!==null){if(i[b]!==void 0)return i[b];jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let Bt;xt&&(Bt=t.get("EXT_texture_norm16"),Bt||jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let lt=v;if(v===i.RED&&(J===i.FLOAT&&(lt=i.R32F),J===i.HALF_FLOAT&&(lt=i.R16F),J===i.UNSIGNED_BYTE&&(lt=i.R8),J===i.UNSIGNED_SHORT&&Bt&&(lt=Bt.R16_EXT),J===i.SHORT&&Bt&&(lt=Bt.R16_SNORM_EXT)),v===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(lt=i.R8UI),J===i.UNSIGNED_SHORT&&(lt=i.R16UI),J===i.UNSIGNED_INT&&(lt=i.R32UI),J===i.BYTE&&(lt=i.R8I),J===i.SHORT&&(lt=i.R16I),J===i.INT&&(lt=i.R32I)),v===i.RG&&(J===i.FLOAT&&(lt=i.RG32F),J===i.HALF_FLOAT&&(lt=i.RG16F),J===i.UNSIGNED_BYTE&&(lt=i.RG8),J===i.UNSIGNED_SHORT&&Bt&&(lt=Bt.RG16_EXT),J===i.SHORT&&Bt&&(lt=Bt.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(lt=i.RG8UI),J===i.UNSIGNED_SHORT&&(lt=i.RG16UI),J===i.UNSIGNED_INT&&(lt=i.RG32UI),J===i.BYTE&&(lt=i.RG8I),J===i.SHORT&&(lt=i.RG16I),J===i.INT&&(lt=i.RG32I)),v===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(lt=i.RGB8UI),J===i.UNSIGNED_SHORT&&(lt=i.RGB16UI),J===i.UNSIGNED_INT&&(lt=i.RGB32UI),J===i.BYTE&&(lt=i.RGB8I),J===i.SHORT&&(lt=i.RGB16I),J===i.INT&&(lt=i.RGB32I)),v===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(lt=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(lt=i.RGBA16UI),J===i.UNSIGNED_INT&&(lt=i.RGBA32UI),J===i.BYTE&&(lt=i.RGBA8I),J===i.SHORT&&(lt=i.RGBA16I),J===i.INT&&(lt=i.RGBA32I)),v===i.RGB&&(J===i.UNSIGNED_SHORT&&Bt&&(lt=Bt.RGB16_EXT),J===i.SHORT&&Bt&&(lt=Bt.RGB16_SNORM_EXT),J===i.UNSIGNED_INT_5_9_9_9_REV&&(lt=i.RGB9_E5),J===i.UNSIGNED_INT_10F_11F_11F_REV&&(lt=i.R11F_G11F_B10F)),v===i.RGBA){let ct=Ct?Hs:Ae.getTransfer(pt);J===i.FLOAT&&(lt=i.RGBA32F),J===i.HALF_FLOAT&&(lt=i.RGBA16F),J===i.UNSIGNED_BYTE&&(lt=ct===he?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT&&Bt&&(lt=Bt.RGBA16_EXT),J===i.SHORT&&Bt&&(lt=Bt.RGBA16_SNORM_EXT),J===i.UNSIGNED_SHORT_4_4_4_4&&(lt=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(lt=i.RGB5_A1)}return(lt===i.R16F||lt===i.R32F||lt===i.RG16F||lt===i.RG32F||lt===i.RGBA16F||lt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),lt}function m(b,v){let J;return b?v===null||v===En||v===Ni?J=i.DEPTH24_STENCIL8:v===Je?J=i.DEPTH32F_STENCIL8:v===Es&&(J=i.DEPTH24_STENCIL8,jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===En||v===Ni?J=i.DEPTH_COMPONENT24:v===Je?J=i.DEPTH_COMPONENT32F:v===Es&&(J=i.DEPTH_COMPONENT16),J}function M(b,v){return C(b)===!0||b.isFramebufferTexture&&b.minFilter!==_e&&b.minFilter!==De?Math.log2(Math.max(v.width,v.height))+1:b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?v.mipmaps.length:1}function z(b){let v=new WeakRef(b);n.get(b).__ref=v,g.add(v),x.register(b,v,v)}function I(b){let v=n.get(b).__ref;v!==void 0&&(g.delete(v),x.unregister(v))}function V(b){L(b.target)}function j(b){K(b.target)}function L(b){b.removeEventListener("dispose",V),I(b),st(b),b.isVideoTexture&&c.delete(b),b.isHTMLTexture&&h.delete(b)}function K(b){b.removeEventListener("dispose",j),I(b),tt(b)}function q(){for(let b of g){let v=b.deref();v!==void 0&&(v.isRenderTarget===!0?K(v):L(v))}g.clear(),h.clear()}function st(b){let v=n.get(b);if(v.__webglInit===void 0)return;let J=b.source,xt=f.get(J);if(xt){let pt=xt[v.__cacheKey];pt.usedTimes--,pt.usedTimes===0&&Z(b),Object.keys(xt).length===0&&f.delete(J)}n.remove(b)}function Z(b){let v=n.get(b);i.deleteTexture(v.__webglTexture);let J=b.source,xt=f.get(J);delete xt[v.__cacheKey],a.memory.textures--}function tt(b){let v=n.get(b);v.__depthDisposeCallback&&v.__depthDisposeCallback();let J=b.depthTexture;if(J&&J.renderTarget===b&&L(J),b.isWebGLCubeRenderTarget)for(let pt=0;pt<6;pt++){if(Array.isArray(v.__webglFramebuffer[pt]))for(let Ct=0;Ct<v.__webglFramebuffer[pt].length;Ct++)i.deleteFramebuffer(v.__webglFramebuffer[pt][Ct]);else i.deleteFramebuffer(v.__webglFramebuffer[pt]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[pt])}else{if(Array.isArray(v.__webglFramebuffer))for(let pt=0;pt<v.__webglFramebuffer.length;pt++)i.deleteFramebuffer(v.__webglFramebuffer[pt]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let pt=0;pt<v.__webglColorRenderbuffer.length;pt++)v.__webglColorRenderbuffer[pt]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[pt]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let xt=b.textures;for(let pt=0,Ct=xt.length;pt<Ct;pt++){let Bt=n.get(xt[pt]);Bt.__webglTexture&&(i.deleteTexture(Bt.__webglTexture),a.memory.textures--),n.remove(xt[pt])}n.remove(b)}let H=0;function At(){H=0}function vt(){return H}function Lt(b){H=b}function Xt(){let b=H;return b>=s.maxTextures&&jt("WebGLTextures: Trying to use "+(b+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,b}function ot(b){let v=[];return v.push(b.wrapS),v.push(b.wrapT),v.push(b.wrapR||0),v.push(b.magFilter),v.push(b.minFilter),v.push(b.anisotropy),v.push(b.internalFormat),v.push(b.format),v.push(b.type),v.push(b.generateMipmaps),v.push(b.mipmapsAutoUpdate),v.push(b.premultiplyAlpha),v.push(b.flipY),v.push(b.unpackAlignment),v.push(b.colorSpace),v.join()}function Et(b,v){let J=n.get(b);if(b.isVideoTexture&&$t(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&J.__version!==b.version){let xt=b.image;if(xt===null)jt("WebGLRenderer: Texture marked for update but no image data found.");else if(xt.complete===!1)jt("WebGLRenderer: Texture marked for update but image is incomplete");else{F(J,b,v);return}}else b.isExternalTexture&&(J.__webglTexture=b.sourceTexture?b.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+v)}function Pt(b,v){let J=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&J.__version!==b.version){F(J,b,v);return}else b.isExternalTexture&&(J.__webglTexture=b.sourceTexture?b.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+v)}function zt(b,v){let J=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&J.__version!==b.version){F(J,b,v);return}e.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+v)}function w(b,v){let J=n.get(b);if(b.version>0&&J.__version!==b.version){X(J,b,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+v)}let R={[es]:i.REPEAT,[dn]:i.CLAMP_TO_EDGE,[ns]:i.MIRRORED_REPEAT},T={[_e]:i.NEAREST,[Qa]:i.NEAREST_MIPMAP_NEAREST,[NA]:i.NEAREST_MIPMAP_LINEAR,[De]:i.LINEAR,[Bc]:i.LINEAR_MIPMAP_NEAREST,[Fi]:i.LINEAR_MIPMAP_LINEAR},N={[Dc]:i.NEVER,[YA]:i.ALWAYS,[Rc]:i.LESS,[WA]:i.LEQUAL,[Lc]:i.EQUAL,[XA]:i.GEQUAL,[Uc]:i.GREATER,[Fc]:i.NOTEQUAL};function ut(b,v){let J=v.magFilter,xt=v.minFilter;if(v.type===Je&&v.format!==Rn&&v.format!==On&&t.has("OES_texture_float_linear")===!1&&((J!==_e||xt!==_e&&xt!==Qa)&&Pn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),J=_e,xt=xt!==_e&&xt!==De&&v.mipmaps.length>0?Qa:_e),i.texParameteri(b,i.TEXTURE_WRAP_S,R[v.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,R[v.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,R[v.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,T[J]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,T[xt]),v.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,N[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===_e||v.minFilter!==NA&&v.minFilter!==Fi||v.type===Je&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let pt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(b,pt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function ft(b,v){let J=!1;b.__webglInit===void 0&&(b.__webglInit=!0,v.addEventListener("dispose",V),z(v));let xt=v.source,pt=f.get(xt);pt===void 0&&(pt={},f.set(xt,pt));let Ct=ot(v);if(Ct!==b.__cacheKey){pt[Ct]===void 0&&(pt[Ct]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,J=!0),pt[Ct].usedTimes++;let Bt=pt[b.__cacheKey];Bt!==void 0&&(pt[b.__cacheKey].usedTimes--,Bt.usedTimes===0&&Z(v)),b.__cacheKey=Ct,b.__webglTexture=pt[Ct].texture}return J}function P(b,v,J){return Math.floor(Math.floor(b/J)/v)}function O(b,v,J,xt){let Ct=b.updateRanges;if(Ct.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,J,xt,v.data);else{Ct.sort((Qt,D)=>Qt.start-D.start);let Bt=0;for(let Qt=1;Qt<Ct.length;Qt++){let D=Ct[Bt],at=Ct[Qt],_t=D.start+D.count,bt=P(at.start,v.width,4),It=P(D.start,v.width,4);at.start<=_t+1&&bt===It&&P(at.start+at.count-1,v.width,4)===bt?D.count=Math.max(D.count,at.start+at.count-D.start):(++Bt,Ct[Bt]=at)}Ct.length=Bt+1;let lt=e.getParameter(i.UNPACK_ROW_LENGTH),ct=e.getParameter(i.UNPACK_SKIP_PIXELS),Tt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let Qt=0,D=Ct.length;Qt<D;Qt++){let at=Ct[Qt],_t=Math.floor(at.start/4),bt=Math.ceil(at.count/4),It=_t%v.width,Ut=Math.floor(_t/v.width),mt=bt,rt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,It),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ut),e.texSubImage2D(i.TEXTURE_2D,0,It,Ut,mt,rt,J,xt,v.data)}b.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,lt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ct),e.pixelStorei(i.UNPACK_SKIP_ROWS,Tt)}}function F(b,v,J){let xt=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(xt=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(xt=i.TEXTURE_3D);let pt=ft(b,v),Ct=v.source;e.bindTexture(xt,b.__webglTexture,i.TEXTURE0+J);let Bt=n.get(Ct);if(Ct.version!==Bt.__version||pt===!0){if(e.activeTexture(i.TEXTURE0+J),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let rt=Ae.getPrimaries(Ae.workingColorSpace),Mt=v.colorSpace===ni?null:Ae.getPrimaries(v.colorSpace),wt=v.colorSpace===ni||rt===Mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt)}e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let ct=S(v.image,!1,s.maxTextureSize);ct=Wt(v,ct);let Tt=r.convert(v.format,v.colorSpace),Qt=r.convert(v.type),D=E(v.internalFormat,Tt,Qt,v.normalized,v.colorSpace,v.isVideoTexture);ut(xt,v);let at,_t=v.mipmaps,bt=v.isVideoTexture!==!0,It=Bt.__version===void 0||pt===!0,Ut=Ct.dataReady,mt=M(v,ct);if(v.isDepthTexture)D=m(v.format===On,v.type),It&&(bt?e.texStorage2D(i.TEXTURE_2D,1,D,ct.width,ct.height):e.texImage2D(i.TEXTURE_2D,0,D,ct.width,ct.height,0,Tt,Qt,null));else if(v.isDataTexture)if(_t.length>0){bt&&It&&e.texStorage2D(i.TEXTURE_2D,mt,D,_t[0].width,_t[0].height);for(let rt=0,Mt=_t.length;rt<Mt;rt++)at=_t[rt],bt?Ut&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,at.width,at.height,Tt,Qt,at.data):e.texImage2D(i.TEXTURE_2D,rt,D,at.width,at.height,0,Tt,Qt,at.data);v.generateMipmaps=!1}else bt?(It&&e.texStorage2D(i.TEXTURE_2D,mt,D,ct.width,ct.height),Ut&&O(v,ct,Tt,Qt)):e.texImage2D(i.TEXTURE_2D,0,D,ct.width,ct.height,0,Tt,Qt,ct.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){bt&&It&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,D,_t[0].width,_t[0].height,ct.depth);for(let rt=0,Mt=_t.length;rt<Mt;rt++)if(at=_t[rt],v.format!==ln)if(Tt!==null)if(bt){if(Ut)if(v.layerUpdates.size>0){let wt=el(at.width,at.height,v.format,v.type);for(let St of v.layerUpdates){let Ht=at.data.subarray(St*wt/at.data.BYTES_PER_ELEMENT,(St+1)*wt/at.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,St,at.width,at.height,1,Tt,Ht)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,at.width,at.height,ct.depth,Tt,at.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,rt,D,at.width,at.height,ct.depth,0,at.data,0,0);else jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else bt?Ut&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,at.width,at.height,ct.depth,Tt,Qt,at.data):e.texImage3D(i.TEXTURE_2D_ARRAY,rt,D,at.width,at.height,ct.depth,0,Tt,Qt,at.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{bt&&It&&e.texStorage2D(i.TEXTURE_2D,mt,D,_t[0].width,_t[0].height);for(let rt=0,Mt=_t.length;rt<Mt;rt++)at=_t[rt],v.format!==ln?Tt!==null?bt?Ut&&e.compressedTexSubImage2D(i.TEXTURE_2D,rt,0,0,at.width,at.height,Tt,at.data):e.compressedTexImage2D(i.TEXTURE_2D,rt,D,at.width,at.height,0,at.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):bt?Ut&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,at.width,at.height,Tt,Qt,at.data):e.texImage2D(i.TEXTURE_2D,rt,D,at.width,at.height,0,Tt,Qt,at.data)}else if(v.isDataArrayTexture)if(bt){if(It&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,D,ct.width,ct.height,ct.depth),Ut)if(v.layerUpdates.size>0){let rt=el(ct.width,ct.height,v.format,v.type);for(let Mt of v.layerUpdates){let wt=ct.data.subarray(Mt*rt/ct.data.BYTES_PER_ELEMENT,(Mt+1)*rt/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Mt,ct.width,ct.height,1,Tt,Qt,wt)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,Tt,Qt,ct.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,D,ct.width,ct.height,ct.depth,0,Tt,Qt,ct.data);else if(v.isData3DTexture)bt?(It&&e.texStorage3D(i.TEXTURE_3D,mt,D,ct.width,ct.height,ct.depth),Ut&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,Tt,Qt,ct.data)):e.texImage3D(i.TEXTURE_3D,0,D,ct.width,ct.height,ct.depth,0,Tt,Qt,ct.data);else if(v.isFramebufferTexture){if(It)if(bt)e.texStorage2D(i.TEXTURE_2D,mt,D,ct.width,ct.height);else{let rt=ct.width,Mt=ct.height;for(let wt=0;wt<mt;wt++)e.texImage2D(i.TEXTURE_2D,wt,D,rt,Mt,0,Tt,Qt,null),rt>>=1,Mt>>=1}}else if(v.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let rt=i.canvas;if(rt.getAttribute("content")!=="drawable"&&rt.setAttribute("content","drawable"),ct.hasAttribute("drawable")||ct.setAttribute("drawable",""),ct.parentNode!==rt){rt.appendChild(ct),h.add(v),rt.onpaint=Ht=>{let ie=Ht.changedElements;for(let be of h)ie.includes(be.image)&&(be.needsUpdate=!0)},rt.requestPaint();return}let Mt;try{Mt=rt.getElementImageDefaultSize(ct)}catch(Ht){if(Ht.name!=="InvalidStateError")throw Ht;rt.requestPaint();return}let wt=Math.ceil(Mt.width),St=Math.ceil(Mt.height);if(wt===0||St===0)return;(It||b.__width!==wt||b.__height!==St)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,wt,St,0,i.RGBA,i.UNSIGNED_BYTE,null),b.__width=wt,b.__height=St),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ct,{width:wt,height:St}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(_t.length>0){if(bt&&It){let rt=Jt(_t[0]);e.texStorage2D(i.TEXTURE_2D,mt,D,rt.width,rt.height)}for(let rt=0,Mt=_t.length;rt<Mt;rt++)at=_t[rt],bt?Ut&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,Tt,Qt,at):e.texImage2D(i.TEXTURE_2D,rt,D,Tt,Qt,at);v.generateMipmaps=!1}else if(bt){if(It){let rt=Jt(ct);e.texStorage2D(i.TEXTURE_2D,mt,D,rt.width,rt.height)}Ut&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Tt,Qt,ct)}else e.texImage2D(i.TEXTURE_2D,0,D,Tt,Qt,ct);C(v)&&v.mipmapsAutoUpdate===!0&&y(xt),Bt.__version=Ct.version,v.onUpdate&&v.onUpdate(v)}b.__version=v.version}function X(b,v,J){if(v.image.length!==6)return;let xt=ft(b,v),pt=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+J);let Ct=n.get(pt);if(pt.version!==Ct.__version||xt===!0){e.activeTexture(i.TEXTURE0+J);let Bt=Ae.getPrimaries(Ae.workingColorSpace),lt=v.colorSpace===ni?null:Ae.getPrimaries(v.colorSpace),ct=v.colorSpace===ni||Bt===lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct);let Tt=v.isCompressedTexture||v.image[0].isCompressedTexture,Qt=v.image[0]&&v.image[0].isDataTexture,D=[];for(let St=0;St<6;St++)!Tt&&!Qt?D[St]=S(v.image[St],!0,s.maxCubemapSize):D[St]=Qt?v.image[St].image:v.image[St],D[St]=Wt(v,D[St]);let at=D[0],_t=r.convert(v.format,v.colorSpace),bt=r.convert(v.type),It=E(v.internalFormat,_t,bt,v.normalized,v.colorSpace),Ut=v.isVideoTexture!==!0,mt=Ct.__version===void 0||xt===!0,rt=pt.dataReady,Mt=M(v,at);ut(i.TEXTURE_CUBE_MAP,v);let wt;if(v.isDepthTexture){if(It=m(v.format===On,v.type),mt)if(Ut)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,It,at.width,at.height);else for(let St=0;St<6;St++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,It,at.width,at.height,0,_t,bt,null)}else if(Tt){Ut&&mt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Mt,It,at.width,at.height);for(let St=0;St<6;St++){wt=D[St].mipmaps;for(let Ht=0;Ht<wt.length;Ht++){let ie=wt[Ht];v.format!==ln?_t!==null?Ut?rt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ht,0,0,ie.width,ie.height,_t,ie.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ht,It,ie.width,ie.height,0,ie.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ut?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ht,0,0,ie.width,ie.height,_t,bt,ie.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ht,It,ie.width,ie.height,0,_t,bt,ie.data)}}}else{if(wt=v.mipmaps,Ut&&mt){wt.length>0&&Mt++;let St=Jt(D[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Mt,It,St.width,St.height)}for(let St=0;St<6;St++)if(Qt){Ut?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,D[St].width,D[St].height,_t,bt,D[St].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,It,D[St].width,D[St].height,0,_t,bt,D[St].data);for(let Ht=0;Ht<wt.length;Ht++){let be=wt[Ht].image[St].image;Ut?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ht+1,0,0,be.width,be.height,_t,bt,be.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ht+1,It,be.width,be.height,0,_t,bt,be.data)}}else{Ut?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,_t,bt,D[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,It,_t,bt,D[St]);for(let Ht=0;Ht<wt.length;Ht++){let ie=wt[Ht];Ut?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ht+1,0,0,_t,bt,ie.image[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ht+1,It,_t,bt,ie.image[St])}}}C(v)&&v.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),Ct.__version=pt.version,v.onUpdate&&v.onUpdate(v)}b.__version=v.version}function Y(b,v,J,xt,pt,Ct){let Bt=r.convert(J.format,J.colorSpace),lt=r.convert(J.type),ct=E(J.internalFormat,Bt,lt,J.normalized,J.colorSpace),Tt=n.get(v),Qt=n.get(J);if(Qt.__renderTarget=v,!Tt.__hasExternalTextures){let D=Math.max(1,v.width>>Ct),at=Math.max(1,v.height>>Ct);pt===i.TEXTURE_3D||pt===i.TEXTURE_2D_ARRAY?e.texImage3D(pt,Ct,ct,D,at,v.depth,0,Bt,lt,null):e.texImage2D(pt,Ct,ct,D,at,0,Bt,lt,null)}e.bindFramebuffer(i.FRAMEBUFFER,b),yt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xt,pt,Qt.__webglTexture,0,ne(v)):(pt===i.TEXTURE_2D||pt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,xt,pt,Qt.__webglTexture,Ct),e.bindFramebuffer(i.FRAMEBUFFER,null)}function it(b,v,J){if(i.bindRenderbuffer(i.RENDERBUFFER,b),v.depthBuffer){let xt=v.depthTexture,pt=xt&&xt.isDepthTexture?xt.type:null,Ct=m(v.stencilBuffer,pt),Bt=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;yt(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ne(v),Ct,v.width,v.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,ne(v),Ct,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Ct,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Bt,i.RENDERBUFFER,b)}else{let xt=v.textures;for(let pt=0;pt<xt.length;pt++){let Ct=xt[pt],Bt=r.convert(Ct.format,Ct.colorSpace),lt=r.convert(Ct.type),ct=E(Ct.internalFormat,Bt,lt,Ct.normalized,Ct.colorSpace);yt(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ne(v),ct,v.width,v.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,ne(v),ct,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,ct,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function dt(b,v,J){let xt=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,b),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let pt=n.get(v.depthTexture);pt.__renderTarget=v;let Ct=xt?v.depthTexture.image[0]:v.depthTexture.image;(!pt.__webglTexture||Ct.width!==v.width||Ct.height!==v.height)&&(Ct.width=v.width,Ct.height=v.height,v.depthTexture.needsUpdate=!0),xt?w(v.depthTexture,0):Et(v.depthTexture,0);let Bt=pt.__webglTexture,lt=ne(v),ct=xt?i.TEXTURE_CUBE_MAP_POSITIVE_X+J:i.TEXTURE_2D,Tt=v.depthTexture.format===On?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===Rn)yt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Tt,ct,Bt,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,Tt,ct,Bt,0);else if(v.depthTexture.format===On)yt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Tt,ct,Bt,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,Tt,ct,Bt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function k(b){let v=n.get(b),J=b.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==b.depthTexture){let xt=b.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),xt){let pt=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,xt.removeEventListener("dispose",pt)};xt.addEventListener("dispose",pt),v.__depthDisposeCallback=pt}v.__boundDepthTexture=xt}if(b.depthTexture&&!v.__autoAllocateDepthBuffer)if(J)for(let xt=0;xt<6;xt++)dt(v.__webglFramebuffer[xt],b,xt);else b.texture.mipmaps.length>0?dt(v.__webglFramebuffer[0],b,0):dt(v.__webglFramebuffer,b,0);else if(J){v.__webglDepthbuffer=[];for(let xt=0;xt<6;xt++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[xt]),v.__webglDepthbuffer[xt]===void 0)v.__webglDepthbuffer[xt]=i.createRenderbuffer(),it(v.__webglDepthbuffer[xt],b,!1);else{let pt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=v.__webglDepthbuffer[xt];i.bindRenderbuffer(i.RENDERBUFFER,Ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,Ct)}}else if(b.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),it(v.__webglDepthbuffer,b,!1);else{let pt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,Ct)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Q(b,v,J){let xt=n.get(b);v!==void 0&&Y(xt.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&k(b)}function ht(b){let v=b.texture,J=n.get(b),xt=n.get(v);b.addEventListener("dispose",j),z(b);let pt=b.textures,Ct=b.isWebGLCubeRenderTarget===!0,Bt=pt.length>1;if(Bt||(xt.__webglTexture===void 0&&(xt.__webglTexture=i.createTexture()),xt.__version=v.version,a.memory.textures++),Ct){J.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(v.mipmaps.length>0){J.__webglFramebuffer[lt]=[];for(let ct=0;ct<v.mipmaps.length;ct++)J.__webglFramebuffer[lt][ct]=i.createFramebuffer()}else J.__webglFramebuffer[lt]=i.createFramebuffer()}else{if(v.mipmaps.length>0){J.__webglFramebuffer=[];for(let lt=0;lt<v.mipmaps.length;lt++)J.__webglFramebuffer[lt]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(Bt)for(let lt=0,ct=pt.length;lt<ct;lt++){let Tt=n.get(pt[lt]);Tt.__webglTexture===void 0&&(Tt.__webglTexture=i.createTexture(),a.memory.textures++)}if(b.samples>0&&yt(b)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let lt=0;lt<pt.length;lt++){let ct=pt[lt];J.__webglColorRenderbuffer[lt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[lt]);let Tt=r.convert(ct.format,ct.colorSpace),Qt=r.convert(ct.type),D=E(ct.internalFormat,Tt,Qt,ct.normalized,ct.colorSpace,b.isXRRenderTarget===!0),at=ne(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,at,D,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,J.__webglColorRenderbuffer[lt])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),it(J.__webglDepthRenderbuffer,b,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ct){e.bindTexture(i.TEXTURE_CUBE_MAP,xt.__webglTexture),ut(i.TEXTURE_CUBE_MAP,v);for(let lt=0;lt<6;lt++)if(v.mipmaps.length>0)for(let ct=0;ct<v.mipmaps.length;ct++)Y(J.__webglFramebuffer[lt][ct],b,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,ct);else Y(J.__webglFramebuffer[lt],b,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);C(v)?y(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(Bt){for(let lt=0,ct=pt.length;lt<ct;lt++){let Tt=pt[lt],Qt=n.get(Tt),D=i.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(D=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(D,Qt.__webglTexture),ut(D,Tt),Y(J.__webglFramebuffer,b,Tt,i.COLOR_ATTACHMENT0+lt,D,0),C(Tt)&&y(D)}e.unbindTexture()}else{let lt=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(lt=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(lt,xt.__webglTexture),ut(lt,v),v.mipmaps.length>0)for(let ct=0;ct<v.mipmaps.length;ct++)Y(J.__webglFramebuffer[ct],b,v,i.COLOR_ATTACHMENT0,lt,ct);else Y(J.__webglFramebuffer,b,v,i.COLOR_ATTACHMENT0,lt,0);C(v)?y(lt):v.mipmaps.length>0&&i.texParameteri(lt,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}b.depthBuffer&&k(b)}function U(b){let v=b.textures;for(let J=0,xt=v.length;J<xt;J++){let pt=v[J];if(C(pt)&&pt.mipmapsAutoUpdate===!0){let Ct=B(b),Bt=n.get(pt).__webglTexture;e.bindTexture(Ct,Bt),y(Ct),e.unbindTexture()}}}let ee=[];function Ot(b){if(b.samples>0){if(yt(b)===!1){let v=b.textures,J=b.width,xt=b.height,pt=i.COLOR_BUFFER_BIT,Ct=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Bt=n.get(b),lt=v.length>1;if(lt)for(let Tt=0;Tt<v.length;Tt++)e.bindFramebuffer(i.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),b.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let Tt=0;Tt<v.length;Tt++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(pt|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(pt|=i.STENCIL_BUFFER_BIT)),lt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Bt.__webglColorRenderbuffer[Tt]);let Qt=n.get(v[Tt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Qt,0)}i.blitFramebuffer(0,0,J,xt,0,0,J,xt,pt,i.NEAREST),A===!0&&(ee.length=0,ee.push(i.COLOR_ATTACHMENT0+Tt),b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&ee.push(Ct),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ee))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),lt)for(let Tt=0;Tt<v.length;Tt++){e.bindFramebuffer(i.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,Bt.__webglColorRenderbuffer[Tt]);let Qt=n.get(v[Tt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,Qt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&A){let v=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function ne(b){return Math.min(s.maxSamples,b.samples)}function yt(b){let v=n.get(b);return b.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function $t(b){let v=a.render.frame;c.get(b)!==v&&(c.set(b,v),b.update())}function Wt(b,v){let J=b.colorSpace,xt=b.format,pt=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||J!==zs&&J!==ni&&(Ae.getTransfer(J)===he?(xt!==ln||pt!==qe)&&jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Kt("WebGLTextures: Unsupported texture color space:",J)),v}function Jt(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(l.width=b.naturalWidth||b.width,l.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(l.width=b.displayWidth,l.height=b.displayHeight):(l.width=b.width,l.height=b.height),l}this.allocateTextureUnit=Xt,this.resetTextureUnits=At,this.getTextureUnits=vt,this.setTextureUnits=Lt,this.setTexture2D=Et,this.setTexture2DArray=Pt,this.setTexture3D=zt,this.setTextureCube=w,this.rebindTextures=Q,this.setupRenderTarget=ht,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=Ot,this.setupDepthRenderbuffer=k,this.setupFrameBufferTexture=Y,this.useMultisampledRTT=yt,this.dispose=q}function Ng(i,t){function e(n,s=ni){let r,a=Ae.getTransfer(s);if(n===qe)return i.UNSIGNED_BYTE;if(n===Ha)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ka)return i.UNSIGNED_SHORT_5_5_5_1;if(n===zA)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===HA)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===OA)return i.BYTE;if(n===QA)return i.SHORT;if(n===Es)return i.UNSIGNED_SHORT;if(n===za)return i.INT;if(n===En)return i.UNSIGNED_INT;if(n===Je)return i.FLOAT;if(n===wn)return i.HALF_FLOAT;if(n===kA)return i.ALPHA;if(n===GA)return i.RGB;if(n===ln)return i.RGBA;if(n===Rn)return i.DEPTH_COMPONENT;if(n===On)return i.DEPTH_STENCIL;if(n===VA)return i.RED;if(n===Ga)return i.RED_INTEGER;if(n===_i)return i.RG;if(n===Va)return i.RG_INTEGER;if(n===Wa)return i.RGBA_INTEGER;if(n===mr||n===gr||n===vr||n===xr)if(a===he)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===mr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===mr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===gr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===vr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===xr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Xa||n===Ya||n===qa||n===Ja)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Xa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ya)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===qa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ja)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ka||n===ja||n===Za||n===$a||n===to||n===_r||n===eo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ka||n===ja)return a===he?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Za)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===$a)return r.COMPRESSED_R11_EAC;if(n===to)return r.COMPRESSED_SIGNED_R11_EAC;if(n===_r)return r.COMPRESSED_RG11_EAC;if(n===eo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===no||n===io||n===so||n===ro||n===ao||n===oo||n===Ao||n===lo||n===co||n===ho||n===uo||n===fo||n===po||n===mo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===no)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===io)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===so)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ro)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ao)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===oo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ao)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===lo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===co)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ho)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===uo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===fo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===po)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===mo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===go||n===vo||n===xo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===go)return a===he?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===vo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===xo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_o||n===yo||n===yr||n===Mo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===_o)return r.COMPRESSED_RED_RGTC1_EXT;if(n===yo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===yr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Mo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ni?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Og=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qg=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,hl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ks(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new an({vertexShader:Og,fragmentShader:Qg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new He(new fi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ul=class extends Ln{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",A=1,l=null,c=null,h=null,u=null,f=null,g=null,x=typeof XRWebGLBinding<"u",p=new hl,d={},S=e.getContextAttributes(),C=null,y=null,B=[],E=[],m=new gt,M=null,z=null,I=new Ne;I.viewport=new me;let V=new Ne;V.viewport=new me;let j=[I,V],L=new Oa,K=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ot){let Et=B[ot];return Et===void 0&&(Et=new os,B[ot]=Et),Et.getTargetRaySpace()},this.getControllerGrip=function(ot){let Et=B[ot];return Et===void 0&&(Et=new os,B[ot]=Et),Et.getGripSpace()},this.getHand=function(ot){let Et=B[ot];return Et===void 0&&(Et=new os,B[ot]=Et),Et.getHandSpace()};function st(ot){let Et=E.indexOf(ot.inputSource);if(Et===-1)return;let Pt=B[Et];Pt!==void 0&&(Pt.update(ot.inputSource,ot.frame,l||a),Pt.dispatchEvent({type:ot.type,data:ot.inputSource}))}function Z(){s.removeEventListener("select",st),s.removeEventListener("selectstart",st),s.removeEventListener("selectend",st),s.removeEventListener("squeeze",st),s.removeEventListener("squeezestart",st),s.removeEventListener("squeezeend",st),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",tt);for(let ot=0;ot<B.length;ot++){let Et=E[ot];Et!==null&&(E[ot]=null,B[ot].disconnect(Et))}K=null,q=null,p.reset();for(let ot in d)delete d[ot];if(t.setRenderTarget(C),f=null,u=null,h=null,s=null,y=null,Xt.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(m.width,m.height,!1),z!==null){let ot=z.camera;ot.fov=z.fov,ot.zoom=z.zoom,ot.updateProjectionMatrix(),z=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ot){r=ot,n.isPresenting===!0&&jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ot){o=ot,n.isPresenting===!0&&jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(ot){l=ot},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(ot){if(s=ot,s!==null){if(C=t.getRenderTarget(),s.addEventListener("select",st),s.addEventListener("selectstart",st),s.addEventListener("selectend",st),s.addEventListener("squeeze",st),s.addEventListener("squeezestart",st),s.addEventListener("squeezeend",st),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",tt),S.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(m),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Pt=null,zt=null,w=null;S.depth&&(w=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Pt=S.stencil?On:Rn,zt=S.stencil?Ni:En);let R={colorFormat:e.RGBA8,depthFormat:w,scaleFactor:r};h=this.getBinding(),u=h.createProjectionLayer(R),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new nn(u.textureWidth,u.textureHeight,{format:ln,type:qe,depthTexture:new ti(u.textureWidth,u.textureHeight,zt,void 0,void 0,void 0,void 0,void 0,void 0,Pt),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Pt={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Pt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new nn(f.framebufferWidth,f.framebufferHeight,{format:ln,type:qe,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(A),l=null,a=await s.requestReferenceSpace(o),Xt.setContext(s),Xt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function tt(ot){for(let Et=0;Et<ot.removed.length;Et++){let Pt=ot.removed[Et],zt=E.indexOf(Pt);zt>=0&&(E[zt]=null,B[zt].disconnect(Pt))}for(let Et=0;Et<ot.added.length;Et++){let Pt=ot.added[Et],zt=E.indexOf(Pt);if(zt===-1){for(let R=0;R<B.length;R++)if(R>=E.length){E.push(Pt),zt=R;break}else if(E[R]===null){E[R]=Pt,zt=R;break}if(zt===-1)break}let w=B[zt];w&&w.connect(Pt)}}function H(ot,Et){Et===null?ot.matrixWorld.copy(ot.matrix):ot.matrixWorld.multiplyMatrices(Et.matrixWorld,ot.matrix),ot.matrixWorldInverse.copy(ot.matrixWorld).invert()}this.updateCamera=function(ot){if(s===null)return;let Et=ot.near,Pt=ot.far;p.texture!==null&&(p.depthNear>0&&(Et=p.depthNear),p.depthFar>0&&(Pt=p.depthFar)),L.near=V.near=I.near=Et,L.far=V.far=I.far=Pt,(K!==L.near||q!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),K=L.near,q=L.far),L.layers.mask=ot.layers.mask|6,I.layers.mask=L.layers.mask&-5,V.layers.mask=L.layers.mask&-3;let zt=ot.parent,w=L.cameras;H(L,zt);for(let R=0;R<w.length;R++)H(w[R],zt);L.projectionMatrix.copy(I.projectionMatrix),L.projectionMatrixInverse.copy(I.projectionMatrixInverse),z===null&&ot.isPerspectiveCamera&&(z={camera:ot,fov:ot.fov,zoom:ot.zoom}),At(ot,L,zt)};function At(ot,Et,Pt){Pt===null?ot.matrix.copy(Et.matrixWorld):(ot.matrix.copy(Pt.matrixWorld),ot.matrix.invert(),ot.matrix.multiply(Et.matrixWorld)),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.updateMatrixWorld(!0),ot.projectionMatrix.copy(Et.projectionMatrix),ot.projectionMatrixInverse.copy(Et.projectionMatrixInverse),ot.isPerspectiveCamera&&(ot.fov=pa*2*Math.atan(1/ot.projectionMatrix.elements[5]),ot.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&f===null))return A},this.setFoveation=function(ot){A=ot,u!==null&&(u.fixedFoveation=ot),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ot)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(L)},this.getCameraTexture=function(ot){return d[ot]};let vt=null;function Lt(ot,Et){if(c=Et.getViewerPose(l||a),g=Et,c!==null){let Pt=c.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let zt=!1;Pt.length!==L.cameras.length&&(L.cameras.length=0,zt=!0);for(let N=0;N<Pt.length;N++){let ut=Pt[N],ft=null;if(f!==null)ft=f.getViewport(ut);else{let O=h.getViewSubImage(u,ut);ft=O.viewport,N===0&&(t.setRenderTargetTextures(y,O.colorTexture,O.depthStencilTexture),t.setRenderTarget(y))}let P=j[N];P===void 0&&(P=new Ne,P.layers.enable(N),P.viewport=new me,j[N]=P),P.matrix.fromArray(ut.transform.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale),P.projectionMatrix.fromArray(ut.projectionMatrix),P.projectionMatrixInverse.copy(P.projectionMatrix).invert(),P.viewport.set(ft.x,ft.y,ft.width,ft.height),N===0&&(L.matrix.copy(P.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),zt===!0&&L.cameras.push(P)}let w=s.enabledFeatures;if(w&&w.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let N=h.getDepthInformation(Pt[0]);N&&N.isValid&&N.texture&&p.init(N,s.renderState)}if(w&&w.includes("camera-access")&&x){t.state.unbindTexture(),h=n.getBinding();for(let N=0;N<Pt.length;N++){let ut=Pt[N].camera;if(ut){let ft=d[ut];ft||(ft=new Ks,d[ut]=ft);let P=h.getCameraImage(ut);ft.sourceTexture=P}}}}for(let Pt=0;Pt<B.length;Pt++){let zt=E[Pt],w=B[Pt];zt!==null&&w!==void 0&&w.update(zt,Et,l||a)}vt&&vt(ot,Et),Et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Et}),g=null}let Xt=new gh;Xt.setAnimationLoop(Lt),this.setAnimationLoop=function(ot){vt=ot},this.dispose=function(){}}},zg=new pe,Ch=new Yt;Ch.set(-1,0,0,0,1,0,0,0,1);function Hg(i,t){function e(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function n(p,d){d.color.getRGB(p.fogColor.value,ZA(i)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function s(p,d,S,C,y){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(p,d):d.isMeshLambertMaterial?(r(p,d),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(p,d),h(p,d)):d.isMeshPhongMaterial?(r(p,d),c(p,d),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(p,d),u(p,d),d.isMeshPhysicalMaterial&&f(p,d,y)):d.isMeshMatcapMaterial?(r(p,d),g(p,d)):d.isMeshDepthMaterial?r(p,d):d.isMeshDistanceMaterial?(r(p,d),x(p,d)):d.isMeshNormalMaterial?r(p,d):d.isLineBasicMaterial?(a(p,d),d.isLineDashedMaterial&&o(p,d)):d.isPointsMaterial?A(p,d,S,C):d.isSpriteMaterial?l(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,e(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===ke&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,e(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===ke&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,e(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,e(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);let S=t.get(d),C=S.envMap,y=S.envMapRotation;C&&(p.envMap.value=C,p.envMapRotation.value.setFromMatrix4(zg.makeRotationFromEuler(y)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Ch),p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,p.aoMapTransform))}function a(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform))}function o(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function A(p,d,S,C){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*S,p.scale.value=C*.5,d.map&&(p.map.value=d.map,e(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function l(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function c(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function h(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function u(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function f(p,d,S){p.ior.value=d.ior,d.diffuseRoughness>0&&(p.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=d.diffuseRoughnessMap,e(d.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===ke&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.retroreflectivity>0&&(p.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,d){d.matcap&&(p.matcap.value=d.matcap)}function x(p,d){let S=t.get(d).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function kg(i,t,e,n){let s={},r={};function a(S,C){let y=C.program;n.uniformBlockBinding(S,y,s[S.id])}function o(S,C){let y=s[S.id];y===void 0&&(g(S),y=A(S),s[S.id]=y,S.addEventListener("dispose",p));let B=C.program;n.updateUBOMapping(S,B);let E=t.render.frame;r[S.id]!==E&&(l(S),r[S.id]=E)}function A(S){let C=i.createBuffer(),y=S.__size,B=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,C),i.bufferData(i.UNIFORM_BUFFER,y,B),i.bindBuffer(i.UNIFORM_BUFFER,null),C}function l(S){let C=s[S.id],y=S.uniforms,B=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,C);for(let E=0,m=y.length;E<m;E++){let M=y[E];if(Array.isArray(M))for(let z=0,I=M.length;z<I;z++)c(M[z],E,z,B);else c(M,E,0,B)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function c(S,C,y,B){if(u(S,C,y,B)===!0){let E=S.__offset,m=S.value;if(Array.isArray(m)){let M=0;for(let z=0;z<m.length;z++){let I=m[z],V=x(I,!0);h(I,S.__data,M),M+=V.storage/Float32Array.BYTES_PER_ELEMENT}}else h(m,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,S.__data)}}function h(S,C,y){typeof S=="number"||typeof S=="boolean"?C[y]=S:S.isMatrix3?(C[y]=S.elements[0],C[y+1]=S.elements[1],C[y+2]=S.elements[2],C[y+3]=0,C[y+4]=S.elements[3],C[y+5]=S.elements[4],C[y+6]=S.elements[5],C[y+7]=0,C[y+8]=S.elements[6],C[y+9]=S.elements[7],C[y+10]=S.elements[8],C[y+11]=0):ArrayBuffer.isView(S)?C.set(S.subarray(0,C.length-y),y):S.toArray(C,y)}function u(S,C,y,B){let E=S.value,m=C+"_"+y;if(Array.isArray(E)){B[m]===void 0&&(B[m]=[]);let M=B[m],z=!1;for(let I=0;I<E.length;I++)f(E[I],M,I)===!0&&(z=!0);return z}return f(E,B,m)}function f(S,C,y){if(C[y]===void 0)return typeof S=="number"||typeof S=="boolean"?C[y]=S:ArrayBuffer.isView(S)?C[y]=S.slice():C[y]=S.clone(),!0;{let B=C[y];if(typeof S=="number"||typeof S=="boolean"){if(B!==S)return C[y]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(B.equals(S)===!1)return B.copy(S),!0}}return!1}function g(S){let C=S.uniforms,y=0,B=16;for(let m=0,M=C.length;m<M;m++){let z=Array.isArray(C[m])?C[m]:[C[m]];for(let I=0,V=z.length;I<V;I++){let j=z[I],L=Array.isArray(j.value)?j.value:[j.value],K=Array.isArray(C[m])||Array.isArray(j.value),q=y;for(let Z=0,tt=L.length;Z<tt;Z++){let H=L[Z],At=x(H,K),vt=y%B,Lt=vt%At.boundary,Xt=vt+Lt;y+=Lt,Xt!==0&&B-Xt<At.storage&&(y+=B-Xt),Z===0&&(q=y),y+=At.storage}let st=j.type==="int"?Int32Array:j.type==="uint"?Uint32Array:Float32Array;j.__data=new st((y-q)/Float32Array.BYTES_PER_ELEMENT),j.__offset=q}}let E=y%B;return E>0&&(y+=B-E),S.__size=y,S.__cache={},this}function x(S,C){let y={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(y.boundary=4,y.storage=4):S.isVector2?(y.boundary=8,y.storage=8):S.isVector3||S.isColor?(y.boundary=16,y.storage=12):S.isVector4?(y.boundary=16,y.storage=16):S.isMatrix3?(y.boundary=16,y.storage=48):S.isMatrix4?(y.boundary=16,y.storage=64):S.isTexture?jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(y.boundary=16,y.storage=S.byteLength):jt("WebGLRenderer: Unsupported uniform value type.",S),C===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function p(S){let C=S.target;C.removeEventListener("dispose",p),i.deleteBuffer(s[C.id]),delete s[C.id],delete r[C.id]}function d(){for(let S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:d}}var Gg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Qn=null;function Vg(){return Qn===null&&(Qn=new cs(Gg,16,16,_i,wn),Qn.name="DFG_LUT",Qn.minFilter=De,Qn.magFilter=De,Qn.wrapS=dn,Qn.wrapT=dn,Qn.generateMipmaps=!1,Qn.needsUpdate=!0),Qn}var Po=class{constructor(t={}){let{canvas:e=Oc(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:A=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:f=qe}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let x=f,p=new Set([Wa,Va,Ga]),d=new Set([qe,En,Es,Ni,Ha,ka]),S=new Uint32Array(4),C=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},B=null,E=null,m=[],M=[],z=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Nn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,V=!1,j=null,L=null,K=null,q=null;this._outputColorSpace=Ie;let st=0,Z=0,tt=null,H=-1,At=null,vt=new me,Lt=new me,Xt=null,ot=new te(0),Et=0,Pt=e.width,zt=e.height,w=1,R=null,T=null,N=new me(0,0,Pt,zt),ut=new me(0,0,Pt,zt),ft=!1,P=new hi,O=new xa,F=!1,X=!1,Y=new pe,it=new W,dt=new me,k={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Q=!1;function ht(){return tt===null?w:1}let U=n;function ee(_,G){return e.getContext(_,G)}let Ot,ne,yt,$t,Wt,Jt,b,v,J,xt,pt,Ct,Bt,lt,ct,Tt,Qt,D,at,_t,bt,It,Ut;try{let _={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:A,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Mt,!1),e.addEventListener("webglcontextrestored",wt,!1),e.addEventListener("webglcontextcreationerror",St,!1),U===null){let G="webgl2";if(U=ee(G,_),U===null)throw ee(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}mt()}catch(_){throw e.removeEventListener("webglcontextlost",Mt,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),Kt("WebGLRenderer: "+_.message),_}function mt(){Ot=new em(U),Ot.init(),bt=new Ng(U,Ot),ne=new Vp(U,Ot,t,bt),yt=new Ug(U,Ot),ne.reversedDepthBuffer&&u&&yt.buffers.depth.setReversed(!0),L=U.createFramebuffer(),K=U.createFramebuffer(),q=U.createFramebuffer(),$t=new sm(U),Wt=new yg,Jt=new Fg(U,Ot,yt,Wt,ne,bt,$t),b=new tm(I),v=new nf(U),It=new kp(U,v),J=new nm(U,v,$t,It),xt=new am(U,J,v,It,$t),D=new rm(U,ne,Jt),ct=new Wp(Wt),pt=new _g(I,b,Ot,ne,It,ct),Ct=new Hg(I,Wt),Bt=new Eg,lt=new Tg(Ot),Qt=new Hp(I,b,yt,xt,g,A),Tt=new Lg(I,xt,ne),Ut=new kg(U,$t,ne,yt),at=new Gp(U,Ot,$t),_t=new im(U,Ot,$t),$t.programs=pt.programs,I.capabilities=ne,I.extensions=Ot,I.properties=Wt,I.renderLists=Bt,I.shadowMap=Tt,I.state=yt,I.info=$t}x!==qe&&(z=new Am(x,e.width,e.height,o,s,r));let rt=new ul(I,U);this.xr=rt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let _=Ot.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=Ot.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return w},this.setPixelRatio=function(_){_===void 0||_===w||(w=_,this.setSize(Pt,zt,!1))},this.getSize=function(_){return _.set(Pt,zt)},this.setSize=function(_,G,nt=!0){if(rt.isPresenting){jt("WebGLRenderer: Can't change size while VR device is presenting.");return}Pt=_,zt=G,e.width=Math.floor(_*w),e.height=Math.floor(G*w),nt===!0&&(e.style.width=_+"px",e.style.height=G+"px"),z!==null&&z.setSize(e.width,e.height),this.setViewport(0,0,_,G)},this.getDrawingBufferSize=function(_){return _.set(Pt*w,zt*w).floor()},this.setDrawingBufferSize=function(_,G,nt){Pt=_,zt=G,w=nt,e.width=Math.floor(_*nt),e.height=Math.floor(G*nt),z!==null&&z.setSize(e.width,e.height),this.setViewport(0,0,_,G)},this.setEffects=function(_){if(x===qe){Kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(_){for(let G=0;G<_.length;G++)if(_[G].isOutputPass===!0){jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}z.setEffects(_||[])},this.getCurrentViewport=function(_){return _.copy(vt)},this.getViewport=function(_){return _.copy(N)},this.setViewport=function(_,G,nt,$){_.isVector4?N.set(_.x,_.y,_.z,_.w):N.set(_,G,nt,$),yt.viewport(vt.copy(N).multiplyScalar(ht()).round())},this.getScissor=function(_){return _.copy(ut)},this.setScissor=function(_,G,nt,$){_.isVector4?ut.set(_.x,_.y,_.z,_.w):ut.set(_,G,nt,$),yt.scissor(Lt.copy(ut).multiplyScalar(ht()).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(_){yt.setScissorTest(ft=_)},this.setOpaqueSort=function(_){R=_},this.setTransparentSort=function(_){T=_},this.getClearColor=function(_){return _.copy(Qt.getClearColor())},this.setClearColor=function(){Qt.setClearColor(...arguments)},this.getClearAlpha=function(){return Qt.getClearAlpha()},this.setClearAlpha=function(){Qt.setClearAlpha(...arguments)},this.clear=function(_=!0,G=!0,nt=!0){let $=0;if(_){let et=!1;if(tt!==null){let Dt=tt.texture.format;et=p.has(Dt)}if(et){let Dt=tt.texture.type,kt=d.has(Dt),Rt=Qt.getClearColor(),Nt=Qt.getClearAlpha(),qt=Rt.r,Zt=Rt.g,oe=Rt.b;kt?(S[0]=qt,S[1]=Zt,S[2]=oe,S[3]=Nt,U.clearBufferuiv(U.COLOR,0,S)):(C[0]=qt,C[1]=Zt,C[2]=oe,C[3]=Nt,U.clearBufferiv(U.COLOR,0,C))}else $|=U.COLOR_BUFFER_BIT}G&&($|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),nt&&($|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&U.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(_){_.setRenderer(this),j=_},this.dispose=function(){e.removeEventListener("webglcontextlost",Mt,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),z!==null&&z.dispose(),Qt.dispose(),Bt.dispose(),lt.dispose(),Jt.dispose(),Wt.dispose(),b.dispose(),xt.dispose(),J.dispose(),It.dispose(),Ut.dispose(),pt.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",Pr),rt.removeEventListener("sessionend",Bs),hn.stop()};function Mt(_){_.preventDefault(),JA("WebGLRenderer: Context Lost."),V=!0}function wt(){JA("WebGLRenderer: Context Restored."),V=!1;let _=$t.autoReset,G=Tt.enabled,nt=Tt.autoUpdate,$=Tt.needsUpdate,et=Tt.type;mt(),$t.autoReset=_,Tt.enabled=G,Tt.autoUpdate=nt,Tt.needsUpdate=$,Tt.type=et}function St(_){Kt("WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function Ht(_){let G=_.target;G.removeEventListener("dispose",Ht),ie(G)}function ie(_){be(_),Wt.remove(_)}function be(_){let G=Wt.get(_).programs;G!==void 0&&(G.forEach(function(nt){pt.releaseProgram(nt)}),(_.isShaderMaterial||_.isNodeMaterial)&&pt.releaseShaderCache(_))}this.renderBufferDirect=function(_,G,nt,$,et,Dt){G===null&&(G=k);let kt=et.isMesh&&et.matrixWorld.determinantAffine()<0,Rt=Hh(_,G,nt,$,et);yt.setMaterial($,kt);let Nt=nt.index,qt=1;if($.wireframe===!0){if(Nt=J.getWireframeAttribute(nt),Nt===void 0)return;qt=2}let Zt=nt.drawRange,oe=nt.attributes.position,Vt=Zt.start*qt,re=(Zt.start+Zt.count)*qt;Dt!==null&&(Vt=Math.max(Vt,Dt.start*qt),re=Math.min(re,(Dt.start+Dt.count)*qt)),Nt!==null?(Vt=Math.max(Vt,0),re=Math.min(re,Nt.count)):oe!=null&&(Vt=Math.max(Vt,0),re=Math.min(re,oe.count));let Ee=re-Vt;if(Ee<0||Ee===1/0)return;It.setup(et,$,Rt,nt,Nt);let de,ue=at;if(Nt!==null&&(de=v.get(Nt),ue=_t,ue.setIndex(de)),et.isMesh)$.wireframe===!0?(yt.setLineWidth($.wireframeLinewidth*ht()),ue.setMode(U.LINES)):ue.setMode(U.TRIANGLES);else if(et.isLine){let Re=$.linewidth;Re===void 0&&(Re=1),yt.setLineWidth(Re*ht()),et.isLineSegments?ue.setMode(U.LINES):et.isLineLoop?ue.setMode(U.LINE_LOOP):ue.setMode(U.LINE_STRIP)}else et.isPoints?ue.setMode(U.POINTS):et.isSprite&&ue.setMode(U.TRIANGLES);if(et.isBatchedMesh)if(Ot.get("WEBGL_multi_draw"))ue.renderMultiDraw(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount);else{let Re=et._multiDrawStarts,Gt=et._multiDrawCounts,Qe=et._multiDrawCount,ce=Nt?v.get(Nt).bytesPerElement:1,Mi=Wt.get($).currentProgram.getUniforms();for(let Le=0;Le<Qe;Le++)Mi.setValue(U,"_gl_DrawID",Le),ue.render(Re[Le]/ce,Gt[Le])}else if(et.isInstancedMesh)ue.renderInstances(Vt,Ee,et.count);else if(nt.isInstancedBufferGeometry){let Re=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,Gt=Math.min(nt.instanceCount,Re);ue.renderInstances(Vt,Ee,Gt)}else ue.render(Vt,Ee)};function Sn(_,G,nt,$){j!==null&&_.isNodeMaterial&&j.setObject($,_),F===!0&&ct.setState(_,nt,!1),_.transparent===!0&&_.side===An&&_.forceSinglePass===!1?(_.side=ke,_.needsUpdate=!0,si(_,G,$),_.side=vi,_.needsUpdate=!0,si(_,G,$),_.side=An):si(_,G,$)}this.compile=function(_,G,nt=null){nt===null&&(nt=_),j!==null&&j.renderStart(_,G,nt),E=lt.get(nt),E.init(G),M.push(E),nt.traverseVisible(function(et){et.isLight&&et.layers.test(G.layers)&&(E.pushLight(et),et.castShadow&&E.pushShadow(et))}),_!==nt&&_.traverseVisible(function(et){et.isLight&&et.layers.test(G.layers)&&(E.pushLight(et),et.castShadow&&E.pushShadow(et))}),E.setupLights(),j!==null&&j.updateLights(E.state.lightsArray),X=this.localClippingEnabled,F=ct.init(this.clippingPlanes,X),F===!0&&ct.setGlobalState(this.clippingPlanes,G),j!==null&&Tt.render(E.state.shadowsArray,nt,G);let $=new Set;return _.traverse(function(et){if(!(et.isMesh||et.isPoints||et.isLine||et.isSprite))return;let Dt=et.material;if(Dt)if(Array.isArray(Dt))for(let kt=0;kt<Dt.length;kt++){let Rt=Dt[kt];Sn(Rt,nt,G,et),$.add(Rt)}else Sn(Dt,nt,G,et),$.add(Dt)}),E=M.pop(),j!==null&&j.renderEnd(),$},this.compileAsync=function(_,G,nt=null){let $=this.compile(_,G,nt);return new Promise(et=>{function Dt(){if($.forEach(function(kt){let Nt=Wt.get(kt).currentProgram;(Nt===void 0||Nt.isReady())&&$.delete(kt)}),$.size===0){et(_);return}setTimeout(Dt,10)}Ot.get("KHR_parallel_shader_compile")!==null?Dt():setTimeout(Dt,10)})};let cn=null;function Ze(_){cn&&cn(_)}function Pr(){hn.stop()}function Bs(){hn.start()}let hn=new gh;hn.setAnimationLoop(Ze),typeof self<"u"&&hn.setContext(self),this.setAnimationLoop=function(_){cn=_,rt.setAnimationLoop(_),_===null?hn.stop():hn.start()},rt.addEventListener("sessionstart",Pr),rt.addEventListener("sessionend",Bs),this.render=function(_,G){if(G!==void 0&&G.isCamera!==!0){Kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(V===!0)return;j!==null&&j.renderStart(_,G);let nt=rt.enabled===!0&&rt.isPresenting===!0,$=z!==null&&(tt===null||nt)&&z.begin(I,tt);if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(z===null||z.isCompositing()===!1)&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(G),G=rt.getCamera()),_.isScene===!0&&_.onBeforeRender(I,_,G,tt),E=lt.get(_,M.length),E.init(G),E.state.textureUnits=Jt.getTextureUnits(),M.push(E),Y.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?O.setFromArrayCamera(G):P.setFromProjectionMatrix(Y,pn,G.reversedDepth),X=this.localClippingEnabled,F=ct.init(this.clippingPlanes,X),B=Bt.get(_,m.length),B.init(),m.push(B),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){let kt=I.xr.getDepthSensingMesh();kt!==null&&un(kt,G,-1/0,I.sortObjects)}un(_,G,0,I.sortObjects),B.finish(),j!==null&&j.updateLights(E.state.lightsArray),I.sortObjects===!0&&B.sort(R,T),Q=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,Q&&Qt.addToRenderList(B,_),this.info.autoReset===!0&&this.info.reset(),F===!0&&ct.beginShadows();let et=E.state.shadowsArray;if(Tt.render(et,_,G),F===!0&&ct.endShadows(),($&&z.hasRenderPass())===!1){let kt=B.opaque,Rt=B.transmissive;if(E.setupLights(),G.isArrayCamera){let Nt=G.cameras;if(Rt.length>0)for(let qt=0,Zt=Nt.length;qt<Zt;qt++){let oe=Nt[qt];Ts(kt,Rt,_,oe)}Q&&Qt.render(_);for(let qt=0,Zt=Nt.length;qt<Zt;qt++){let oe=Nt[qt];Qi(B,_,oe,oe.viewport)}}else Rt.length>0&&Ts(kt,Rt,_,G),Q&&Qt.render(_),Qi(B,_,G)}tt!==null&&Z===0&&(Jt.updateMultisampleRenderTarget(tt),Jt.updateRenderTargetMipmap(tt)),$&&z.end(I),_.isScene===!0&&_.onAfterRender(I,_,G),It.resetDefaultState(),H=-1,At=null,M.pop(),M.length>0?(E=M[M.length-1],Jt.setTextureUnits(E.state.textureUnits),F===!0&&ct.setGlobalState(I.clippingPlanes,E.state.camera)):E=null,m.pop(),m.length>0?B=m[m.length-1]:B=null,j!==null&&j.renderEnd()};function un(_,G,nt,$){if(_.visible===!1)return;if(_.layers.test(G.layers)){if(_.isGroup)nt=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(G);else if(_.isLight)E.pushLight(_),_.castShadow&&E.pushShadow(_);else if(_.isSprite){let kt=G.isArrayCamera?O:P;if(!_.frustumCulled||_.intersectsFrustum(kt)){$&&dt.setFromMatrixPosition(_.matrixWorld).applyMatrix4(Y);let Rt=xt.update(_),Nt=_.material;Nt.visible&&B.push(_,Rt,Nt,nt,dt.z,null,G)}}else if(_.isMesh||_.isLine||_.isPoints){let kt=G.isArrayCamera?O:P;if(!_.frustumCulled||_.intersectsFrustum(kt)){let Rt=xt.update(_),Nt=_.material;if($&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),dt.copy(_.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),dt.copy(Rt.boundingSphere.center)),dt.applyMatrix4(_.matrixWorld).applyMatrix4(Y)),Array.isArray(Nt)){let qt=Rt.groups;for(let Zt=0,oe=qt.length;Zt<oe;Zt++){let Vt=qt[Zt],re=Nt[Vt.materialIndex];re&&re.visible&&B.push(_,Rt,re,nt,dt.z,Vt,G)}}else Nt.visible&&B.push(_,Rt,Nt,nt,dt.z,null,G)}}}let Dt=_.children;for(let kt=0,Rt=Dt.length;kt<Rt;kt++)un(Dt[kt],G,nt,$)}function Qi(_,G,nt,$){let{opaque:et,transmissive:Dt,transparent:kt}=_;E.setupLightsView(nt),F===!0&&ct.setGlobalState(I.clippingPlanes,nt),$&&yt.viewport(vt.copy($)),et.length>0&&ii(et,G,nt),Dt.length>0&&ii(Dt,G,nt),kt.length>0&&ii(kt,G,nt),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function Ts(_,G,nt,$){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[$.id]===void 0){let Vt=Ot.has("EXT_color_buffer_half_float")||Ot.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[$.id]=new nn(1,1,{generateMipmaps:!0,type:Vt?wn:qe,minFilter:Fi,samples:Math.max(4,ne.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ae.workingColorSpace})}let Dt=E.state.transmissionRenderTarget[$.id],kt=$.viewport||vt;Dt.setSize(kt.z*I.transmissionResolutionScale,kt.w*I.transmissionResolutionScale);let Rt=I.getRenderTarget(),Nt=I.getActiveCubeFace(),qt=I.getActiveMipmapLevel();I.setRenderTarget(Dt),I.getClearColor(ot),Et=I.getClearAlpha(),Et<1&&I.setClearColor(16777215,.5),I.clear(),Q&&Qt.render(nt);let Zt=I.toneMapping;I.toneMapping=Nn;let oe=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),E.setupLightsView($),F===!0&&ct.setGlobalState(I.clippingPlanes,$),ii(_,nt,$),Jt.updateMultisampleRenderTarget(Dt),Jt.updateRenderTargetMipmap(Dt),Ot.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let re=0,Ee=G.length;re<Ee;re++){let de=G[re],{object:ue,geometry:Re,material:Gt,group:Qe}=de;if(Gt.side===An&&ue.layers.test($.layers)){let ce=Gt.side;Gt.side=ke,Gt.needsUpdate=!0,Ps(ue,nt,$,Re,Gt,Qe),Gt.side=ce,Gt.needsUpdate=!0,Vt=!0}}Vt===!0&&(Jt.updateMultisampleRenderTarget(Dt),Jt.updateRenderTargetMipmap(Dt))}I.setRenderTarget(Rt,Nt,qt),I.setClearColor(ot,Et),oe!==void 0&&($.viewport=oe),I.toneMapping=Zt}function ii(_,G,nt){let $=G.isScene===!0?G.overrideMaterial:null;for(let et=0,Dt=_.length;et<Dt;et++){let kt=_[et],{object:Rt,geometry:Nt,group:qt}=kt,Zt=kt.material;Zt.allowOverride===!0&&$!==null&&(Zt=$),Rt.layers.test(nt.layers)&&Ps(Rt,G,nt,Nt,Zt,qt)}}function Ps(_,G,nt,$,et,Dt){j!==null&&et.isNodeMaterial&&j.setObject(_,et),_.onBeforeRender(I,G,nt,$,et,Dt),_.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),et.onBeforeRender(I,G,nt,$,_,Dt),et.transparent===!0&&et.side===An&&et.forceSinglePass===!1?(et.side=ke,et.needsUpdate=!0,I.renderBufferDirect(nt,G,$,et,_,Dt),et.side=vi,et.needsUpdate=!0,I.renderBufferDirect(nt,G,$,et,_,Dt),et.side=An):I.renderBufferDirect(nt,G,$,et,_,Dt),_.onAfterRender(I,G,nt,$,et,Dt)}function Vn(_){let G=0;for(let nt of _)nt.texture!==null&&G++;return G}function si(_,G,nt){G.isScene!==!0&&(G=k);let $=Wt.get(_),et=E.state.lights,Dt=E.state.shadowsArray,kt=et.state.version,Rt=pt.getParameters(_,et.state,Dt,G,nt,E.state.lightProbeGridArray),Nt=pt.getProgramCacheKey(Rt),qt=$.programs;$.environment=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?G.environment:null,$.fog=G.fog;let Zt=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap;$.envMap=b.get(_.envMap||$.environment,Zt),$.envMapRotation=$.environment!==null&&_.envMap===null?G.environmentRotation:_.envMapRotation,qt===void 0&&(_.addEventListener("dispose",Ht),qt=new Map,$.programs=qt,$.programVariants=new Map);let oe=qt.get(Nt);if(oe!==void 0){if($.currentProgram===oe&&$.lightsStateVersion===kt)return _l(_,Rt),oe}else Rt.uniforms=pt.getUniforms(_),j!==null&&_.isNodeMaterial&&j.build(_,nt,Rt),_.onBeforeCompile(Rt,I),oe=pt.acquireProgram(Rt,Nt),qt.set(Nt,oe),$.uniforms=Rt.uniforms;let Vt=$.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(Vt.clippingPlanes=ct.uniform),_l(_,Rt),$.needsLights=Gh(_),$.lightsStateVersion=kt,$.needsLights&&(Vt.ambientLightColor.value=et.state.ambient,Vt.sunLights.value=et.state.sun,Vt.sunLightShadows.value=et.state.sunShadow,Vt.directionalLights.value=et.state.directional,Vt.directionalLightShadows.value=et.state.directionalShadow,Vt.spotLights.value=et.state.spot,Vt.spotLightShadows.value=et.state.spotShadow,Vt.rectAreaLights.value=et.state.rectArea,Vt.ltc_1.value=et.state.rectAreaLTC1,Vt.ltc_2.value=et.state.rectAreaLTC2,Vt.pointLights.value=et.state.point,Vt.pointLightShadows.value=et.state.pointShadow,Vt.hemisphereLights.value=et.state.hemi,Vt.sunShadowMatrix.value=et.state.sunShadowMatrix,Vt.sunShadowCascade.value=et.state.sunShadowCascade,Vt.directionalShadowMatrix.value=et.state.directionalShadowMatrix,Vt.spotLightMatrix.value=et.state.spotLightMatrix,Vt.spotLightMap.value=et.state.spotLightMap,Vt.pointShadowMatrix.value=et.state.pointShadowMatrix),$.numLightProbeGrids=Vn(E.state.lightProbeGridArray),$.currentProgram=oe,$.uniformsList=null,oe}function bn(_,G,nt,$,et){let Dt=Wt.get(_),kt=Dt.currentProgram.id+","+$+","+et,Rt=Dt.programVariants.get(kt);return Rt===void 0?(Rt=si(_,G,nt),Dt.programVariants.set(kt,Rt)):(Dt.currentProgram=Rt,Dt.uniformsList=null,Dt.outputColorSpace=$,Dt.toneMapping=et),Rt}function Is(_){if(_.uniformsList===null){let G=_.currentProgram.getUniforms();_.uniformsList=Ss.seqWithValue(G.seq,_.uniforms)}return _.uniformsList}function _l(_,G){let nt=Wt.get(_);nt.outputColorSpace=G.outputColorSpace,nt.batching=G.batching,nt.batchingColor=G.batchingColor,nt.instancing=G.instancing,nt.instancingColor=G.instancingColor,nt.instancingMorph=G.instancingMorph,nt.skinning=G.skinning,nt.morphTargets=G.morphTargets,nt.morphNormals=G.morphNormals,nt.morphColors=G.morphColors,nt.morphTargetsCount=G.morphTargetsCount,nt.numClippingPlanes=G.numClippingPlanes,nt.numIntersection=G.numClipIntersection,nt.vertexAlphas=G.vertexAlphas,nt.vertexTangents=G.vertexTangents,nt.toneMapping=G.toneMapping}function Hh(_,G,nt,$,et){G.isScene!==!0&&(G=k),Jt.resetTextureUnits();let Dt=G.fog,kt=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?G.environment:null,Rt=tt===null?I.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:Ae.workingColorSpace,Nt=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,qt=b.get($.envMap||kt,Nt),Zt=$.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,oe=!!nt.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Vt=!!nt.morphAttributes.position,re=!!nt.morphAttributes.normal,Ee=!!nt.morphAttributes.color,de=Nn;$.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(de=I.toneMapping);let ue=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,Re=ue!==void 0?ue.length:0,Gt=Wt.get($),Qe=E.state.lights;if(F===!0&&(X===!0||_!==At)){let ve=_===At&&$.id===H;ct.setState($,_,ve)}let ce=!1,Mi=!1;$.version===Gt.__version?Gt.needsLights&&Gt.lightsStateVersion!==Qe.state.version||et.isBatchedMesh&&Gt.batching===!1||!et.isBatchedMesh&&Gt.batching===!0||et.isBatchedMesh&&Gt.batchingColor===!0&&et._colorsTexture===null||et.isBatchedMesh&&Gt.batchingColor===!1&&et._colorsTexture!==null||et.isInstancedMesh&&Gt.instancing===!1||!et.isInstancedMesh&&Gt.instancing===!0||et.isSkinnedMesh&&Gt.skinning===!1||!et.isSkinnedMesh&&Gt.skinning===!0||et.isInstancedMesh&&Gt.instancingColor===!0&&et.instanceColor===null||et.isInstancedMesh&&Gt.instancingColor===!1&&et.instanceColor!==null||et.isInstancedMesh&&Gt.instancingMorph===!0&&et.morphTexture===null||et.isInstancedMesh&&Gt.instancingMorph===!1&&et.morphTexture!==null||Gt.envMap!==qt||$.fog===!0&&Gt.fog!==Dt||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==ct.numPlanes||Gt.numIntersection!==ct.numIntersection)||Gt.vertexAlphas!==Zt||Gt.vertexTangents!==oe||Gt.morphTargets!==Vt||Gt.morphNormals!==re||Gt.morphColors!==Ee||Gt.morphTargetsCount!==Re||Gt.numLightProbeGrids!==Vn(E.state.lightProbeGridArray)?ce=!0:(Gt.outputColorSpace!==Rt||Gt.toneMapping!==de)&&(Mi=!0):(ce=!0,Gt.__version=$.version);let Le=Gt.currentProgram;(ce===!0||Mi===!0)&&(Le=Mi===!0?bn($,G,et,Rt,de):si($,G,et),j&&$.isNodeMaterial&&j.onUpdateProgram($,Le,Gt));let Ir=!1,ri=!1,Ei=!1,le=Le.getUniforms(),Pe=Gt.uniforms;if(yt.useProgram(Le.program)&&(Ir=!0,ri=!0,Ei=!0),$.id!==H&&(H=$.id,ri=!0),Ir||At!==_){yt.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),le.setValue(U,"projectionMatrix",_.projectionMatrix),le.setValue(U,"viewMatrix",_.matrixWorldInverse);let Ce=le.map.cameraPosition;Ce!==void 0&&Ce.setValue(U,it.setFromMatrixPosition(_.matrixWorld)),ne.logarithmicDepthBuffer&&le.setValue(U,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&le.setValue(U,"isOrthographic",_.isOrthographicCamera===!0),At!==_&&(At=_,ri=!0,Ei=!0)}if(Gt.needsLights&&(Qe.state.sunShadowMap.length>0&&le.setValue(U,"sunShadowMap",Qe.state.sunShadowMap,Jt),Qe.state.directionalShadowMap.length>0&&le.setValue(U,"directionalShadowMap",Qe.state.directionalShadowMap,Jt),Qe.state.spotShadowMap.length>0&&le.setValue(U,"spotShadowMap",Qe.state.spotShadowMap,Jt),Qe.state.pointShadowMap.length>0&&le.setValue(U,"pointShadowMap",Qe.state.pointShadowMap,Jt)),et.isSkinnedMesh){le.setOptional(U,et,"bindMatrix"),le.setOptional(U,et,"bindMatrixInverse");let ve=et.skeleton;ve&&(ve.boneTexture===null&&ve.computeBoneTexture(),le.setValue(U,"boneTexture",ve.boneTexture,Jt))}et.isBatchedMesh&&(le.setOptional(U,et,"batchingTexture"),le.setValue(U,"batchingTexture",et._matricesTexture,Jt),le.setOptional(U,et,"batchingIdTexture"),le.setValue(U,"batchingIdTexture",et._indirectTexture,Jt),le.setOptional(U,et,"batchingColorTexture"),et._colorsTexture!==null&&le.setValue(U,"batchingColorTexture",et._colorsTexture,Jt));let gn=nt.morphAttributes;if((gn.position!==void 0||gn.normal!==void 0||gn.color!==void 0)&&D.update(et,nt,Le),(ri||Gt.receiveShadow!==et.receiveShadow)&&(Gt.receiveShadow=et.receiveShadow,le.setValue(U,"receiveShadow",et.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&G.environment!==null&&(Pe.envMapIntensity.value=G.environmentIntensity),Pe.dfgLUT!==void 0&&(Pe.dfgLUT.value=Vg()),ri){if(le.setValue(U,"toneMappingExposure",I.toneMappingExposure),Gt.needsLights&&kh(Pe,Ei),Dt&&$.fog===!0&&Ct.refreshFogUniforms(Pe,Dt),Ct.refreshMaterialUniforms(Pe,$,w,zt,E.state.transmissionRenderTarget[_.id]),Gt.needsLights&&Gt.numLightProbeGrids>0){let ve=y,Ce=0;for(let Cn of E.state.lightProbeGridArray)Cn.texture!==null&&(ve.textures[Ce]=Cn.texture,ve.min[Ce]=Cn.boundingBox.min,ve.max[Ce]=Cn.boundingBox.max,ve.resolution[Ce]=Cn.resolution,ve.intensity[Ce]=Cn.intensity,Ce++);for(let Cn in ve)ve[Cn].length=Ce;Pe.probesSH.value=ve.textures,Pe.probesMin.value=ve.min,Pe.probesMax.value=ve.max,Pe.probesResolution.value=ve.resolution,Pe.probesIntensity.value=ve.intensity}Ss.upload(U,Is(Gt),Pe,Jt)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Ss.upload(U,Is(Gt),Pe,Jt),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&le.setValue(U,"center",et.center),le.setValue(U,"modelViewMatrix",et.modelViewMatrix),le.setValue(U,"normalMatrix",et.normalMatrix),le.setValue(U,"modelMatrix",et.matrixWorld),$.uniformsGroups!==void 0){let ve=$.uniformsGroups;for(let Ce=0,Cn=ve.length;Ce<Cn;Ce++){let Ml=ve[Ce];Ut.update(Ml,Le),Ut.bind(Ml,Le)}}return Le}function kh(_,G){_.ambientLightColor.needsUpdate=G,_.sunLights.needsUpdate=G,_.sunLightShadows.needsUpdate=G,_.directionalLights.needsUpdate=G,_.directionalLightShadows.needsUpdate=G,_.pointLights.needsUpdate=G,_.pointLightShadows.needsUpdate=G,_.spotLights.needsUpdate=G,_.spotLightShadows.needsUpdate=G,_.rectAreaLights.needsUpdate=G,_.hemisphereLights.needsUpdate=G}function Gh(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return st},this.getActiveMipmapLevel=function(){return Z},this.getRenderTarget=function(){return tt},this.setRenderTargetTextures=function(_,G,nt){let $=Wt.get(_);$.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Wt.get(_.texture).__webglTexture=G,Wt.get(_.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:nt,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,G){let nt=Wt.get(_);nt.__webglFramebuffer=G,nt.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(_,G=0,nt=0){tt=_,st=G,Z=nt;let $=null,et=!1,Dt=!1;if(_){let Rt=Wt.get(_);if(Rt.__useDefaultFramebuffer!==void 0){yt.bindFramebuffer(U.FRAMEBUFFER,Rt.__webglFramebuffer),vt.copy(_.viewport),Lt.copy(_.scissor),Xt=_.scissorTest,yt.viewport(vt),yt.scissor(Lt),yt.setScissorTest(Xt),H=-1;return}else if(Rt.__webglFramebuffer===void 0)Jt.setupRenderTarget(_);else if(Rt.__hasExternalTextures)Jt.rebindTextures(_,Wt.get(_.texture).__webglTexture,Wt.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let Zt=_.depthTexture;if(Rt.__boundDepthTexture!==Zt){if(Zt!==null&&Wt.has(Zt)&&(_.width!==Zt.image.width||_.height!==Zt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Jt.setupDepthRenderbuffer(_)}}let Nt=_.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(Dt=!0);let qt=Wt.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(qt[G])?$=qt[G][nt]:$=qt[G],et=!0):_.samples>0&&Jt.useMultisampledRTT(_)===!1?$=Wt.get(_).__webglMultisampledFramebuffer:Array.isArray(qt)?$=qt[nt]:$=qt,vt.copy(_.viewport),Lt.copy(_.scissor),Xt=_.scissorTest}else vt.copy(N).multiplyScalar(w).round(),Lt.copy(ut).multiplyScalar(w).round(),Xt=ft;if(nt!==0&&($=L),yt.bindFramebuffer(U.FRAMEBUFFER,$)&&yt.drawBuffers(_,$),yt.viewport(vt),yt.scissor(Lt),yt.setScissorTest(Xt),et){let Rt=Wt.get(_.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+G,Rt.__webglTexture,nt)}else if(Dt){let Rt=G;for(let Nt=0;Nt<_.textures.length;Nt++){let qt=Wt.get(_.textures[Nt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Nt,qt.__webglTexture,nt,Rt)}}else if(_!==null&&nt!==0){let Rt=Wt.get(_.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Rt.__webglTexture,nt)}H=-1};function yl(_){let G=Wt.get(_);return(G.__readFormat!==_.format||G.__readType!==_.type)&&(G.__readFormat=_.format,G.__readType=_.type,G.__formatReadable=ne.textureFormatReadable(_.format),G.__typeReadable=ne.textureTypeReadable(_.type)),G}this.readRenderTargetPixels=function(_,G,nt,$,et,Dt,kt,Rt=0){if(!(_&&_.isWebGLRenderTarget)){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=Wt.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&kt!==void 0&&(Nt=Nt[kt]),Array.isArray(Nt)&&(Nt=Nt[0]),Nt){let qt=yt.getBoundFramebuffer(U.READ_FRAMEBUFFER);yt.bindFramebuffer(U.READ_FRAMEBUFFER,Nt);try{let Zt=_.textures[Rt],oe=Zt.format,Vt=Zt.type;_.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Rt);let re=yl(Zt);if(re.__formatReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(re.__typeReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=_.width-$&&nt>=0&&nt<=_.height-et&&U.readPixels(G,nt,$,et,bt.convert(oe),bt.convert(Vt),Dt)}finally{yt.bindFramebuffer(U.READ_FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(_,G,nt,$,et,Dt,kt,Rt=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=Wt.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&kt!==void 0&&(Nt=Nt[kt]),Array.isArray(Nt)&&(Nt=Nt[0]),Nt)if(G>=0&&G<=_.width-$&&nt>=0&&nt<=_.height-et){let qt=yt.getBoundFramebuffer(U.READ_FRAMEBUFFER);yt.bindFramebuffer(U.READ_FRAMEBUFFER,Nt);let Zt=_.textures[Rt],oe=Zt.format,Vt=Zt.type;_.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Rt);let re=yl(Zt);if(re.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(re.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ee=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Ee),U.bufferData(U.PIXEL_PACK_BUFFER,Dt.byteLength,U.STREAM_READ),U.readPixels(G,nt,$,et,bt.convert(oe),bt.convert(Vt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),yt.bindFramebuffer(U.READ_FRAMEBUFFER,qt);let de=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await zc(U,de,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Ee),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Dt),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Ee),U.deleteSync(de),Dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,G=null,nt=0){let $=Math.pow(2,-nt),et=Math.floor(_.image.width*$),Dt=Math.floor(_.image.height*$),kt=G!==null?G.x:0,Rt=G!==null?G.y:0;Jt.setTexture2D(_,0),yt.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,nt,0,0,kt,Rt,et,Dt),yt.unbindTexture()},this.copyTextureToTexture=function(_,G,nt=null,$=null,et=0,Dt=0){let kt,Rt,Nt,qt,Zt,oe,Vt,re,Ee,de=_.isCompressedTexture?_.mipmaps[Dt]:_.image;if(nt!==null)kt=nt.max.x-nt.min.x,Rt=nt.max.y-nt.min.y,Nt=nt.isBox3?nt.max.z-nt.min.z:1,qt=nt.min.x,Zt=nt.min.y,oe=nt.isBox3?nt.min.z:0;else{let le=Math.pow(2,-et);kt=Math.floor(_.width*le),Rt=Math.floor(_.height*le),_.isDataArrayTexture?Nt=de.depth:_.isData3DTexture?Nt=Math.floor(de.depth*le):Nt=1,qt=0,Zt=0,oe=0}$!==null?(Vt=$.x,re=$.y,Ee=$.z):(Vt=0,re=0,Ee=0);let ue=bt.convert(G.format),Re=bt.convert(G.type),Gt;G.isData3DTexture?(Jt.setTexture3D(G,0),Gt=U.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Jt.setTexture2DArray(G,0),Gt=U.TEXTURE_2D_ARRAY):(Jt.setTexture2D(G,0),Gt=U.TEXTURE_2D),yt.activeTexture(U.TEXTURE0),yt.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,G.flipY),yt.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),yt.pixelStorei(U.UNPACK_ALIGNMENT,G.unpackAlignment);let Qe=yt.getParameter(U.UNPACK_ROW_LENGTH),ce=yt.getParameter(U.UNPACK_IMAGE_HEIGHT),Mi=yt.getParameter(U.UNPACK_SKIP_PIXELS),Le=yt.getParameter(U.UNPACK_SKIP_ROWS),Ir=yt.getParameter(U.UNPACK_SKIP_IMAGES);yt.pixelStorei(U.UNPACK_ROW_LENGTH,de.width),yt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,de.height),yt.pixelStorei(U.UNPACK_SKIP_PIXELS,qt),yt.pixelStorei(U.UNPACK_SKIP_ROWS,Zt),yt.pixelStorei(U.UNPACK_SKIP_IMAGES,oe);let ri=_.isDataArrayTexture||_.isData3DTexture,Ei=G.isDataArrayTexture||G.isData3DTexture;if(_.isDepthTexture){let le=Wt.get(_),Pe=Wt.get(G),gn=Wt.get(le.__renderTarget),ve=Wt.get(Pe.__renderTarget);yt.bindFramebuffer(U.READ_FRAMEBUFFER,gn.__webglFramebuffer),yt.bindFramebuffer(U.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let Ce=0;Ce<Nt;Ce++)ri&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Wt.get(_).__webglTexture,et,oe+Ce),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Wt.get(G).__webglTexture,Dt,Ee+Ce)),U.blitFramebuffer(qt,Zt,qt+kt,Zt+Rt,Vt,re,Vt+kt,re+Rt,U.DEPTH_BUFFER_BIT,U.NEAREST);yt.bindFramebuffer(U.READ_FRAMEBUFFER,null),yt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(et!==0||_.isRenderTargetTexture||Wt.has(_)){let le=Wt.get(_),Pe=Wt.get(G);yt.bindFramebuffer(U.READ_FRAMEBUFFER,K),yt.bindFramebuffer(U.DRAW_FRAMEBUFFER,q);for(let gn=0;gn<Nt;gn++)ri?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,le.__webglTexture,et,oe+gn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,le.__webglTexture,et),Ei?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Pe.__webglTexture,Dt,Ee+gn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Pe.__webglTexture,Dt),et!==0?U.blitFramebuffer(qt,Zt,qt+kt,Zt+Rt,Vt,re,Vt+kt,re+Rt,U.COLOR_BUFFER_BIT,U.NEAREST):Ei?U.copyTexSubImage3D(Gt,Dt,Vt,re,Ee+gn,qt,Zt,kt,Rt):U.copyTexSubImage2D(Gt,Dt,Vt,re,qt,Zt,kt,Rt);yt.bindFramebuffer(U.READ_FRAMEBUFFER,null),yt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Ei?_.isDataTexture||_.isData3DTexture?U.texSubImage3D(Gt,Dt,Vt,re,Ee,kt,Rt,Nt,ue,Re,de.data):G.isCompressedArrayTexture?U.compressedTexSubImage3D(Gt,Dt,Vt,re,Ee,de.width,de.height,Nt,ue,de.data):U.texSubImage3D(Gt,Dt,Vt,re,Ee,kt,Rt,Nt,ue,Re,de):_.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Dt,Vt,re,kt,Rt,ue,Re,de.data):_.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Dt,Vt,re,de.width,de.height,ue,de.data):U.texSubImage2D(U.TEXTURE_2D,Dt,Vt,re,kt,Rt,ue,Re,de);yt.pixelStorei(U.UNPACK_ROW_LENGTH,Qe),yt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ce),yt.pixelStorei(U.UNPACK_SKIP_PIXELS,Mi),yt.pixelStorei(U.UNPACK_SKIP_ROWS,Le),yt.pixelStorei(U.UNPACK_SKIP_IMAGES,Ir),Dt===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&U.generateMipmap(Gt),yt.unbindTexture()},this.initRenderTarget=function(_){Wt.get(_).__webglFramebuffer===void 0&&Jt.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?Jt.setTextureCube(_,0):_.isData3DTexture?Jt.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?Jt.setTexture2DArray(_,0):Jt.setTexture2D(_,0),yt.unbindTexture()},this.resetState=function(){st=0,Z=0,tt=null,yt.reset(),It.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ae._getUnpackColorSpace()}};var Sr=Ie,Ro=class i extends Di{constructor(t){super(t),this.defaultDPI=90,this.defaultUnit="px"}load(t,e,n,s){let r=this,a=new lr(r.manager);a.setPriority(r.priority),a.setCache(r.cache),a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(t,function(o){try{e(r.parse(o))}catch(A){s?s(A):console.error(A),r.manager.itemError(t)}},n,s)}parse(t){let e=this;function n(w,R){if(w.nodeType!==1||(R=x(w,R),R.display==="none"))return;w.hasAttribute("filter")&&console.warn("THREE.SVGLoader: Filters are not supported.");let T=B(w),N=!1,ut=null;switch(w.nodeName){case"path":w.hasAttribute("d")&&(ut=s(w));break;case"rect":ut=A(w);break;case"polygon":ut=l(w);break;case"polyline":ut=c(w);break;case"circle":ut=h(w);break;case"ellipse":ut=u(w);break;case"line":ut=f(w);break;case"defs":case"clipPath":case"mask":case"pattern":case"marker":N=!0;break;case"use":let O=(w.getAttributeNS("http://www.w3.org/1999/xlink","href")||w.getAttribute("href")||"").substring(1),F=w.viewportElement.getElementById(O);F?n(F,R):console.warn("SVGLoader: 'use node' references non-existent node id: "+O);break;default:}if(ut){Th.test(R.fill)&&(R.fill=R.color),Th.test(R.stroke)&&(R.stroke=R.color),R.fill!==void 0&&R.fill!=="none"&&!R.fill.startsWith("url")&&ut.color.setStyle(R.fill,Sr),M(ut,Et),q.push(ut);let P=Object.assign({},R);P.strokeWidth=R.strokeWidth*L(Et),ut.userData={node:w,style:P,transform:Et.clone(),gradients:Z}}let ft=w.childNodes;for(let P=0;P<ft.length;P++){let O=ft[P];N||O.nodeName!=="symbol"&&n(O,R)}T&&(tt.pop(),tt.length>0?Et.copy(tt[tt.length-1]):Et.identity())}function s(w){let R=new Mn,T=new gt,N=new gt,ut=new gt,ft=!1,P=w.getAttribute("d");if(P===""||P==="none")return null;let O=P.match(/[a-df-z][^a-df-z]*/ig);for(let F=0,X=O.length;F<X;F++){let Y=O[F],it=Y.charAt(0),dt=Y.slice(1).trim();ft===!0&&(it!=="M"&&it!=="m"&&it!=="Z"&&it!=="z"&&R.moveTo(ut.x,ut.y),ft=!1);let k;switch(it){case"M":k=d(dt);for(let Q=0,ht=k.length;Q<ht;Q+=2)T.x=k[Q+0],T.y=k[Q+1],N.x=T.x,N.y=T.y,Q===0?R.moveTo(T.x,T.y):R.lineTo(T.x,T.y),Q===0&&ut.copy(T);break;case"H":k=d(dt);for(let Q=0,ht=k.length;Q<ht;Q++)T.x=k[Q],N.x=T.x,N.y=T.y,R.lineTo(T.x,T.y);break;case"V":k=d(dt);for(let Q=0,ht=k.length;Q<ht;Q++)T.y=k[Q],N.x=T.x,N.y=T.y,R.lineTo(T.x,T.y);break;case"L":k=d(dt);for(let Q=0,ht=k.length;Q<ht;Q+=2)T.x=k[Q+0],T.y=k[Q+1],N.x=T.x,N.y=T.y,R.lineTo(T.x,T.y);break;case"C":k=d(dt);for(let Q=0,ht=k.length;Q<ht;Q+=6)R.bezierCurveTo(k[Q+0],k[Q+1],k[Q+2],k[Q+3],k[Q+4],k[Q+5]),N.x=k[Q+2],N.y=k[Q+3],T.x=k[Q+4],T.y=k[Q+5];break;case"S":k=d(dt);for(let Q=0,ht=k.length;Q<ht;Q+=4)R.bezierCurveTo(p(T.x,N.x),p(T.y,N.y),k[Q+0],k[Q+1],k[Q+2],k[Q+3]),N.x=k[Q+0],N.y=k[Q+1],T.x=k[Q+2],T.y=k[Q+3];break;case"Q":k=d(dt);for(let Q=0,ht=k.length;Q<ht;Q+=4)R.quadraticCurveTo(k[Q+0],k[Q+1],k[Q+2],k[Q+3]),N.x=k[Q+0],N.y=k[Q+1],T.x=k[Q+2],T.y=k[Q+3];break;case"T":k=d(dt);for(let Q=0,ht=k.length;Q<ht;Q+=2){let U=p(T.x,N.x),ee=p(T.y,N.y);R.quadraticCurveTo(U,ee,k[Q+0],k[Q+1]),N.x=U,N.y=ee,T.x=k[Q+0],T.y=k[Q+1]}break;case"A":k=d(dt,[3,4],7);for(let Q=0,ht=k.length;Q<ht;Q+=7){if(k[Q+5]==T.x&&k[Q+6]==T.y)continue;let U=T.clone();T.x=k[Q+5],T.y=k[Q+6],N.x=T.x,N.y=T.y,a(R,k[Q],k[Q+1],k[Q+2],k[Q+3],k[Q+4],U,T)}break;case"m":k=d(dt);for(let Q=0,ht=k.length;Q<ht;Q+=2)T.x+=k[Q+0],T.y+=k[Q+1],N.x=T.x,N.y=T.y,Q===0?R.moveTo(T.x,T.y):R.lineTo(T.x,T.y),Q===0&&ut.copy(T);break;case"h":k=d(dt);for(let Q=0,ht=k.length;Q<ht;Q++)T.x+=k[Q],N.x=T.x,N.y=T.y,R.lineTo(T.x,T.y);break;case"v":k=d(dt);for(let Q=0,ht=k.length;Q<ht;Q++)T.y+=k[Q],N.x=T.x,N.y=T.y,R.lineTo(T.x,T.y);break;case"l":k=d(dt);for(let Q=0,ht=k.length;Q<ht;Q+=2)T.x+=k[Q+0],T.y+=k[Q+1],N.x=T.x,N.y=T.y,R.lineTo(T.x,T.y);break;case"c":k=d(dt);for(let Q=0,ht=k.length;Q<ht;Q+=6)R.bezierCurveTo(T.x+k[Q+0],T.y+k[Q+1],T.x+k[Q+2],T.y+k[Q+3],T.x+k[Q+4],T.y+k[Q+5]),N.x=T.x+k[Q+2],N.y=T.y+k[Q+3],T.x+=k[Q+4],T.y+=k[Q+5];break;case"s":k=d(dt);for(let Q=0,ht=k.length;Q<ht;Q+=4)R.bezierCurveTo(p(T.x,N.x),p(T.y,N.y),T.x+k[Q+0],T.y+k[Q+1],T.x+k[Q+2],T.y+k[Q+3]),N.x=T.x+k[Q+0],N.y=T.y+k[Q+1],T.x+=k[Q+2],T.y+=k[Q+3];break;case"q":k=d(dt);for(let Q=0,ht=k.length;Q<ht;Q+=4)R.quadraticCurveTo(T.x+k[Q+0],T.y+k[Q+1],T.x+k[Q+2],T.y+k[Q+3]),N.x=T.x+k[Q+0],N.y=T.y+k[Q+1],T.x+=k[Q+2],T.y+=k[Q+3];break;case"t":k=d(dt);for(let Q=0,ht=k.length;Q<ht;Q+=2){let U=p(T.x,N.x),ee=p(T.y,N.y);R.quadraticCurveTo(U,ee,T.x+k[Q+0],T.y+k[Q+1]),N.x=U,N.y=ee,T.x=T.x+k[Q+0],T.y=T.y+k[Q+1]}break;case"a":k=d(dt,[3,4],7);for(let Q=0,ht=k.length;Q<ht;Q+=7){if(k[Q+5]==0&&k[Q+6]==0)continue;let U=T.clone();T.x+=k[Q+5],T.y+=k[Q+6],N.x=T.x,N.y=T.y,a(R,k[Q],k[Q+1],k[Q+2],k[Q+3],k[Q+4],U,T)}break;case"Z":case"z":R.currentPath.autoClose=!0,R.currentPath.curves.length>0&&(T.copy(ut),R.currentPath.currentPoint.copy(T),ft=!0);break;default:console.warn(Y)}}return R}function r(w){if(!(!w.sheet||!w.sheet.cssRules||!w.sheet.cssRules.length))for(let R=0;R<w.sheet.cssRules.length;R++){let T=w.sheet.cssRules[R];if(T.type!==1)continue;let N=T.selectorText.split(/,/gm).filter(Boolean).map(ft=>ft.trim()),ut={};for(let ft=0;ft<T.style.length;ft++){let P=T.style[ft];ut[P]=T.style.getPropertyValue(P)}for(let ft=0;ft<N.length;ft++)st.set(N[ft],Object.assign(st.get(N[ft])||{},ut))}}function a(w,R,T,N,ut,ft,P,O){if(R==0||T==0){w.lineTo(O.x,O.y);return}N=N*Math.PI/180,R=Math.abs(R),T=Math.abs(T);let F=(P.x-O.x)/2,X=(P.y-O.y)/2,Y=Math.cos(N)*F+Math.sin(N)*X,it=-Math.sin(N)*F+Math.cos(N)*X,dt=R*R,k=T*T,Q=Y*Y,ht=it*it,U=Q/dt+ht/k;if(U>1){let J=Math.sqrt(U);R=J*R,T=J*T,dt=R*R,k=T*T}let ee=dt*ht+k*Q,Ot=(dt*k-ee)/ee,ne=Math.sqrt(Math.max(0,Ot));ut===ft&&(ne=-ne);let yt=ne*R*it/T,$t=-ne*T*Y/R,Wt=Math.cos(N)*yt-Math.sin(N)*$t+(P.x+O.x)/2,Jt=Math.sin(N)*yt+Math.cos(N)*$t+(P.y+O.y)/2,b=o(1,0,(Y-yt)/R,(it-$t)/T),v=o((Y-yt)/R,(it-$t)/T,(-Y-yt)/R,(-it-$t)/T)%(Math.PI*2);w.currentPath.absellipse(Wt,Jt,R,T,b,b+v,ft===0,N)}function o(w,R,T,N){let ut=w*T+R*N,ft=Math.sqrt(w*w+R*R)*Math.sqrt(T*T+N*N),P=Math.acos(Math.max(-1,Math.min(1,ut/ft)));return w*N-R*T<0&&(P=-P),P}function A(w){let R=y(w.getAttribute("x")||0),T=y(w.getAttribute("y")||0),N=y(w.getAttribute("width")),ut=y(w.getAttribute("height")),ft=Math.min(y(w.getAttribute("rx")||w.getAttribute("ry")||0),N/2),P=Math.min(y(w.getAttribute("ry")||w.getAttribute("rx")||0),ut/2);if(N<=0||ut<=0)return null;let O=1-.551915024494,F=new Mn;return F.moveTo(R+ft,T),F.lineTo(R+N-ft,T),(ft!==0||P!==0)&&F.bezierCurveTo(R+N-ft*O,T,R+N,T+P*O,R+N,T+P),F.lineTo(R+N,T+ut-P),(ft!==0||P!==0)&&F.bezierCurveTo(R+N,T+ut-P*O,R+N-ft*O,T+ut,R+N-ft,T+ut),F.lineTo(R+ft,T+ut),(ft!==0||P!==0)&&F.bezierCurveTo(R+ft*O,T+ut,R,T+ut-P*O,R,T+ut-P),F.lineTo(R,T+P),(ft!==0||P!==0)&&F.bezierCurveTo(R,T+P*O,R+ft*O,T,R+ft,T),F}function l(w){function R(ft,P,O){let F=y(P),X=y(O);ut===0?N.moveTo(F,X):N.lineTo(F,X),ut++}let T=/([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)(?:\s*,\s*|\s+)([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)/g,N=new Mn,ut=0;return w.getAttribute("points").replace(T,R),N.currentPath.autoClose=!0,N}function c(w){function R(ft,P,O){let F=y(P),X=y(O);ut===0?N.moveTo(F,X):N.lineTo(F,X),ut++}let T=/([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)(?:\s*,\s*|\s+)([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)/g,N=new Mn,ut=0;return w.getAttribute("points").replace(T,R),N.currentPath.autoClose=!1,N}function h(w){let R=y(w.getAttribute("cx")||0),T=y(w.getAttribute("cy")||0),N=y(w.getAttribute("r")||0);if(N===0)return null;let ut=new Fn;ut.absarc(R,T,N,0,Math.PI*2);let ft=new Mn;return ft.subPaths.push(ut),ft}function u(w){let R=y(w.getAttribute("cx")||0),T=y(w.getAttribute("cy")||0),N=y(w.getAttribute("rx")||0),ut=y(w.getAttribute("ry")||0);if(N===0||ut===0)return null;let ft=new Fn;ft.absellipse(R,T,N,ut,0,Math.PI*2);let P=new Mn;return P.subPaths.push(ft),P}function f(w){let R=y(w.getAttribute("x1")||0),T=y(w.getAttribute("y1")||0),N=y(w.getAttribute("x2")||0),ut=y(w.getAttribute("y2")||0),ft=new Mn;return ft.moveTo(R,T),ft.lineTo(N,ut),ft.currentPath.autoClose=!1,ft}function g(w){let R="http://www.w3.org/1999/xlink",T=w.querySelectorAll("linearGradient, radialGradient"),N=["x1","y1","x2","y2","cx","cy","r","fx","fy","gradientUnits","gradientTransform","spreadMethod"],ut=new Map;for(let P of T){let O=P.getAttribute("id");if(!O)continue;let F={type:P.nodeName==="radialGradient"?"radialGradient":"linearGradient",attrs:{},stops:null,href:null},X=P.getAttributeNS(R,"href")||P.getAttribute("href")||"";X.startsWith("#")&&(F.href=X.substring(1));for(let it of N)P.hasAttribute(it)&&(F.attrs[it]=P.getAttribute(it));let Y=P.querySelectorAll("stop");if(Y.length>0){F.stops=[];for(let it of Y){let dt=it.getAttribute("stop-color");!dt&&it.style&&(dt=it.style["stop-color"]),dt||(dt="#000");let k=it.getAttribute("stop-opacity");(k===null||k==="")&&it.style&&(k=it.style["stop-opacity"]),k=k===null||k===""||k===void 0?1:Math.max(0,Math.min(1,parseFloat(k)));let Q=it.getAttribute("offset")||"0",ht=Math.max(0,Math.min(1,parseFloat(Q)/(Q.trim().endsWith("%")?100:1)));F.stops.push({offset:ht,color:dt,opacity:k})}}ut.set(O,F)}function ft(P,O){let F=ut.get(P);if(!F||O.has(P))return F;if(O.add(P),F.href&&ut.has(F.href)){let X=ft(F.href,O);if(X){F.stops||(F.stops=X.stops);for(let Y in X.attrs)Y in F.attrs||(F.attrs[Y]=X.attrs[Y])}}return F}for(let P of ut.keys())ft(P,new Set);for(let[P,O]of ut){let it=function(dt){return typeof dt!="string"?0:dt.endsWith("%")?parseFloat(dt)/100:y(dt)},F=O.attrs,X=F.gradientUnits==="userSpaceOnUse"?"userSpaceOnUse":"objectBoundingBox",Y={type:O.type,gradientUnits:X,spreadMethod:F.spreadMethod==="reflect"||F.spreadMethod==="repeat"?F.spreadMethod:"pad",gradientTransform:null,stops:(O.stops||[]).slice().sort((dt,k)=>dt.offset-k.offset)};if(F.gradientTransform&&(Y.gradientTransform=new Yt,m(F.gradientTransform,Y.gradientTransform)),O.type==="linearGradient")Y.x1=F.x1!==void 0?it(F.x1):0,Y.y1=F.y1!==void 0?it(F.y1):0,Y.x2=F.x2!==void 0?it(F.x2):X==="objectBoundingBox"?1:0,Y.y2=F.y2!==void 0?it(F.y2):0;else{let dt=X==="objectBoundingBox"?.5:0,k=X==="objectBoundingBox"?.5:0;Y.cx=F.cx!==void 0?it(F.cx):dt,Y.cy=F.cy!==void 0?it(F.cy):dt,Y.r=F.r!==void 0?it(F.r):k,Y.fx=F.fx!==void 0?it(F.fx):Y.cx,Y.fy=F.fy!==void 0?it(F.fy):Y.cy}Z[P]=Y}}function x(w,R){R=Object.assign({},R);let T={};if(w.hasAttribute("class")){let P=w.getAttribute("class").split(/\s/).filter(Boolean).map(O=>O.trim());for(let O=0;O<P.length;O++)T=Object.assign(T,st.get("."+P[O]))}w.hasAttribute("id")&&(T=Object.assign(T,st.get("#"+w.getAttribute("id"))));function N(P,O,F){F===void 0&&(F=function(Y){return Y}),w.hasAttribute(P)&&(R[O]=F(w.getAttribute(P))),T[P]&&(R[O]=F(T[P])),w.style&&w.style[P]!==""&&(R[O]=F(w.style[P]))}function ut(P){return Math.max(0,Math.min(1,y(P)))}function ft(P){return Math.max(0,y(P))}return N("color","color"),N("fill","fill"),N("fill-opacity","fillOpacity",ut),N("fill-rule","fillRule"),N("opacity","opacity",ut),N("stroke","stroke"),N("stroke-opacity","strokeOpacity",ut),N("stroke-width","strokeWidth",ft),N("stroke-linejoin","strokeLineJoin"),N("stroke-linecap","strokeLineCap"),N("stroke-miterlimit","strokeMiterLimit",ft),N("visibility","visibility"),N("display","display"),R}function p(w,R){return w-(R-w)}function d(w,R,T){if(typeof w!="string")throw new TypeError("Invalid input: "+typeof w);let N={SEPARATOR:/[ \t\r\n\,.\-+]/,WHITESPACE:/[ \t\r\n]/,DIGIT:/[\d]/,SIGN:/[-+]/,POINT:/\./,COMMA:/,/,EXP:/e/i,FLAGS:/[01]/},ut=0,ft=1,P=2,O=3,F=ut,X=!0,Y="",it="",dt=[];function k(ee,Ot,ne){let yt=new SyntaxError('Unexpected character "'+ee+'" at index '+Ot+".");throw yt.partial=ne,yt}function Q(){Y!==""&&(it===""?dt.push(Number(Y)):dt.push(Number(Y)*Math.pow(10,Number(it)))),Y="",it=""}let ht,U=w.length;for(let ee=0;ee<U;ee++){if(ht=w[ee],Array.isArray(R)&&R.includes(dt.length%T)&&N.FLAGS.test(ht)){F=ft,Y=ht,Q();continue}if(F===ut){if(N.WHITESPACE.test(ht))continue;if(N.DIGIT.test(ht)||N.SIGN.test(ht)){F=ft,Y=ht;continue}if(N.POINT.test(ht)){F=P,Y=ht;continue}N.COMMA.test(ht)&&(X&&k(ht,ee,dt),X=!0)}if(F===ft){if(N.DIGIT.test(ht)){Y+=ht;continue}if(N.POINT.test(ht)){Y+=ht,F=P;continue}if(N.EXP.test(ht)){F=O;continue}N.SIGN.test(ht)&&Y.length===1&&N.SIGN.test(Y[0])&&k(ht,ee,dt)}if(F===P){if(N.DIGIT.test(ht)){Y+=ht;continue}if(N.EXP.test(ht)){F=O;continue}N.POINT.test(ht)&&Y[Y.length-1]==="."&&k(ht,ee,dt)}if(F===O){if(N.DIGIT.test(ht)){it+=ht;continue}if(N.SIGN.test(ht)){if(it===""){it+=ht;continue}it.length===1&&N.SIGN.test(it)&&k(ht,ee,dt)}}N.WHITESPACE.test(ht)?(Q(),F=ut,X=!1):N.COMMA.test(ht)?(Q(),F=ut,X=!0):N.SIGN.test(ht)?(Q(),F=ft,Y=ht):N.POINT.test(ht)?(Q(),F=P,Y=ht):k(ht,ee,dt)}return Q(),dt}let S=["mm","cm","in","pt","pc","px"],C={mm:{mm:1,cm:.1,in:1/25.4,pt:72/25.4,pc:6/25.4,px:-1},cm:{mm:10,cm:1,in:1/2.54,pt:72/2.54,pc:6/2.54,px:-1},in:{mm:25.4,cm:2.54,in:1,pt:72,pc:6,px:-1},pt:{mm:25.4/72,cm:2.54/72,in:1/72,pt:1,pc:6/72,px:-1},pc:{mm:25.4/6,cm:2.54/6,in:1/6,pt:72/6,pc:1,px:-1},px:{px:1}};function y(w){let R="px";if(typeof w=="string"||w instanceof String)for(let N=0,ut=S.length;N<ut;N++){let ft=S[N];if(w.endsWith(ft)){R=ft,w=w.substring(0,w.length-ft.length);break}}let T;return R==="px"&&e.defaultUnit!=="px"?T=C.in[e.defaultUnit]/e.defaultDPI:(T=C[R][e.defaultUnit],T<0&&(T=C[R].in*e.defaultDPI)),T*parseFloat(w)}function B(w){if(!(w.hasAttribute("transform")||w.nodeName==="use"&&(w.hasAttribute("x")||w.hasAttribute("y"))))return null;let R=E(w);return tt.length>0&&R.premultiply(tt[tt.length-1]),Et.copy(R),tt.push(R),R}function E(w){let R=new Yt;if(w.nodeName==="use"&&(w.hasAttribute("x")||w.hasAttribute("y"))){let T=y(w.getAttribute("x")||0),N=y(w.getAttribute("y")||0);R.makeTranslation(T,N)}return w.hasAttribute("transform")&&m(w.getAttribute("transform"),R),R}function m(w,R){let T=H,N=w.split(")");for(let ut=N.length-1;ut>=0;ut--){let ft=N[ut].trim();if(ft==="")continue;let P=ft.indexOf("("),O=ft.length;if(P>0&&P<O){let F=ft.slice(ut>0&&ft[0]===","?1:0,P).trim(),X=d(ft.slice(P+1));switch(T.identity(),F){case"translate":if(X.length>=1){let Y=X[0],it=0;X.length>=2&&(it=X[1]),T.makeTranslation(Y,it)}break;case"rotate":if(X.length>=1){let Y=0,it=0,dt=0;Y=X[0]*Math.PI/180,X.length>=3&&(it=X[1],dt=X[2]),At.makeTranslation(-it,-dt),vt.makeRotation(Y),Lt.multiplyMatrices(vt,At),At.makeTranslation(it,dt),T.multiplyMatrices(At,Lt)}break;case"scale":if(X.length>=1){let Y=X[0],it=Y;X.length>=2&&(it=X[1]),T.makeScale(Y,it)}break;case"skewX":X.length===1&&T.set(1,Math.tan(X[0]*Math.PI/180),0,0,1,0,0,0,1);break;case"skewY":X.length===1&&T.set(1,0,0,Math.tan(X[0]*Math.PI/180),1,0,0,0,1);break;case"matrix":X.length===6&&T.set(X[0],X[2],X[4],X[1],X[3],X[5],0,0,1);break}R.premultiply(T)}}return R}function M(w,R){function T(P){ot.set(P.x,P.y,1).applyMatrix3(R),P.set(ot.x,ot.y)}function N(P){let O=P.xRadius,F=P.yRadius,X=Math.cos(P.aRotation),Y=Math.sin(P.aRotation),it=new W(O*X,O*Y,0),dt=new W(-F*Y,F*X,0),k=it.applyMatrix3(R),Q=dt.applyMatrix3(R),ht=H.set(k.x,Q.x,0,k.y,Q.y,0,0,0,1),U=At.copy(ht).invert(),ne=vt.copy(U).transpose().multiply(U).elements,yt=K(ne[0],ne[1],ne[4]),$t=Math.sqrt(yt.rt1),Wt=Math.sqrt(yt.rt2);if(P.xRadius=1/$t,P.yRadius=1/Wt,P.aRotation=Math.atan2(yt.sn,yt.cs),!((P.aEndAngle-P.aStartAngle)%(2*Math.PI)<Number.EPSILON)){let b=At.set($t,0,0,0,Wt,0,0,0,1),v=vt.set(yt.cs,yt.sn,0,-yt.sn,yt.cs,0,0,0,1),J=b.multiply(v).multiply(ht),xt=pt=>{let{x:Ct,y:Bt}=new W(Math.cos(pt),Math.sin(pt),0).applyMatrix3(J);return Math.atan2(Bt,Ct)};P.aStartAngle=xt(P.aStartAngle),P.aEndAngle=xt(P.aEndAngle),z(R)&&(P.aClockwise=!P.aClockwise)}}function ut(P){let O=V(R),F=j(R);P.xRadius*=O,P.yRadius*=F;let X=O>Number.EPSILON?Math.atan2(R.elements[1],R.elements[0]):Math.atan2(-R.elements[3],R.elements[4]);P.aRotation+=X,z(R)&&(P.aStartAngle*=-1,P.aEndAngle*=-1,P.aClockwise=!P.aClockwise)}let ft=w.subPaths;for(let P=0,O=ft.length;P<O;P++){let X=ft[P].curves;for(let Y=0;Y<X.length;Y++){let it=X[Y];it.isLineCurve?(T(it.v1),T(it.v2)):it.isCubicBezierCurve?(T(it.v0),T(it.v1),T(it.v2),T(it.v3)):it.isQuadraticBezierCurve?(T(it.v0),T(it.v1),T(it.v2)):it.isEllipseCurve&&(Xt.set(it.aX,it.aY),T(Xt),it.aX=Xt.x,it.aY=Xt.y,I(R)?N(it):ut(it))}}}function z(w){let R=w.elements;return R[0]*R[4]-R[1]*R[3]<0}function I(w){let R=w.elements,T=R[0]*R[3]+R[1]*R[4];if(T===0)return!1;let N=V(w),ut=j(w);return Math.abs(T/(N*ut))>Number.EPSILON}function V(w){let R=w.elements;return Math.sqrt(R[0]*R[0]+R[1]*R[1])}function j(w){let R=w.elements;return Math.sqrt(R[3]*R[3]+R[4]*R[4])}function L(w){let R=w.elements,T=R[0]*R[4]-R[1]*R[3];return Math.sqrt(Math.abs(T))}function K(w,R,T){let N,ut,ft,P,O,F=w+T,X=w-T,Y=Math.sqrt(X*X+4*R*R);return F>0?(N=.5*(F+Y),O=1/N,ut=w*O*T-R*O*R):F<0?ut=.5*(F-Y):(N=.5*Y,ut=-.5*Y),X>0?ft=X+Y:ft=X-Y,Math.abs(ft)>2*Math.abs(R)?(O=-2*R/ft,P=1/Math.sqrt(1+O*O),ft=O*P):Math.abs(R)===0?(ft=1,P=0):(O=-.5*ft/R,ft=1/Math.sqrt(1+O*O),P=O*ft),X>0&&(O=ft,ft=-P,P=O),{rt1:N,rt2:ut,cs:ft,sn:P}}let q=[],st=new Map,Z=Object.create(null),tt=[],H=new Yt,At=new Yt,vt=new Yt,Lt=new Yt,Xt=new gt,ot=new W,Et=new Yt,Pt=new DOMParser().parseFromString(t,"image/svg+xml");return g(Pt),Pt.querySelectorAll("style").forEach(r),n(Pt.documentElement,{color:"#000",fill:"#000",fillOpacity:1,strokeOpacity:1,strokeWidth:1,strokeLineJoin:"miter",strokeLineCap:"butt",strokeMiterLimit:4}),{paths:q,gradients:Z,xml:Pt.documentElement}}static createFillMaterial(t){let e=t.userData.style;if(e.fill===void 0||e.fill==="none")return null;let n=t.color,s=null,r=Ph.exec(e.fill);if(r){let o=t.userData.gradients&&t.userData.gradients[r[1]];s=Wg(o,t)}let a=new Ti({opacity:e.fillOpacity*(e.opacity||1),transparent:!0,side:An,depthWrite:!1});return s!==null?a.map=s:a.color=n,a}static createStrokeMaterial(t){let e=t.userData.style;return e.stroke===void 0||e.stroke==="none"?null:(Ph.test(e.stroke)&&console.warn("THREE.SVGLoader: Gradient strokes are not supported."),new Ti({color:new te().setStyle(e.stroke,Sr),opacity:e.strokeOpacity*(e.opacity||1),transparent:!0,side:An,depthWrite:!1}))}static createShapes(t){return console.warn("SVGLoader: createShapes() is deprecated. Use shapePath.toShapes() instead."),t.toShapes()}static getStrokeStyle(t,e,n,s,r){return t=t!==void 0?t:1,e=e!==void 0?e:"#000",n=n!==void 0?n:"miter",s=s!==void 0?s:"butt",r=r!==void 0?r:4,{strokeColor:e,strokeWidth:t,strokeLineJoin:n,strokeLineCap:s,strokeMiterLimit:r}}static pointsToStroke(t,e,n,s){let r=[],a=[],o=[];if(i.pointsToStrokeWithBuffers(t,e,n,s,r,a,o)===0)return null;let A=new Ye;return A.setAttribute("position",new fe(r,3)),A.setAttribute("normal",new fe(a,3)),A.setAttribute("uv",new fe(o,2)),A}static pointsToStrokeWithBuffers(t,e,n,s,r,a,o,A){let l=new gt,c=new gt,h=new gt,u=new gt,f=new gt,g=new gt,x=new gt,p=new gt,d=new gt,S=new gt,C=new gt,y=new gt,B=new gt,E=new gt,m=new gt,M=new gt,z=new gt;n=n!==void 0?n:12,s=s!==void 0?s:.001,A=A!==void 0?A:0,t=P(t),(t.length===1||t.length===2&&t[0].distanceTo(t[1])<s)&&(e.strokeLineCap==="round"||e.strokeLineCap==="square")&&(t=[t[0],new gt(t[0].x+s,t[0].y)]);let V=t.length;if(V<2)return 0;let j=t[0].equals(t[V-1]),L,K=t[0],q,st=e.strokeWidth/2,Z=1/(V-1),tt=0,H,At,vt,Lt,Xt=!1,ot=0,Et=A*3,Pt=A*2;zt(t[0],t[1],l).multiplyScalar(st),p.copy(t[0]).sub(l),d.copy(t[0]).add(l),S.copy(p),C.copy(d);for(let O=1;O<V;O++){L=t[O],O===V-1?j?q=t[1]:q=void 0:q=t[O+1];let F=l;if(zt(K,L,F),h.copy(F).multiplyScalar(st),y.copy(L).sub(h),B.copy(L).add(h),H=tt+Z,At=!1,q!==void 0){zt(L,q,c),h.copy(c).multiplyScalar(st),E.copy(L).sub(h),m.copy(L).add(h),vt=!0,h.subVectors(q,K),F.dot(h)<0&&(vt=!1),O===1&&(Xt=vt),h.subVectors(q,L),h.normalize();let X=Math.abs(F.dot(h));if(X>Number.EPSILON){let Y=st/X;h.multiplyScalar(-Y),u.subVectors(L,K),f.copy(u).setLength(Y).add(h),M.copy(f).negate();let it=f.length(),dt=u.length();u.divideScalar(dt),g.subVectors(q,L);let k=g.length();if(g.divideScalar(k),-u.dot(M)<dt&&g.dot(M)<k&&(At=!0),z.copy(f).add(L),M.add(L),At){let Q=vt?d:p,ht=(z.x-Q.x)*(M.y-Q.y)-(z.y-Q.y)*(M.x-Q.x);(vt&&ht<0||!vt&&ht>0)&&M.copy(Q)}switch(Lt=!1,At?vt?(m.copy(M),B.copy(M)):(E.copy(M),y.copy(M)):T(),e.strokeLineJoin){case"bevel":N(vt,At,H);break;case"round":ut(vt,At),vt?R(L,y,E,H,0):R(L,m,B,H,1);break;default:let Q=st*e.strokeMiterLimit/it;if(Q<1)if(e.strokeLineJoin!=="miter-clip"){N(vt,At,H);break}else ut(vt,At),vt?(g.subVectors(z,y).multiplyScalar(Q).add(y),x.subVectors(z,E).multiplyScalar(Q).add(E),w(y,H,0),w(g,H,0),w(L,H,.5),w(L,H,.5),w(g,H,0),w(x,H,0),w(L,H,.5),w(x,H,0),w(E,H,0)):(g.subVectors(z,B).multiplyScalar(Q).add(B),x.subVectors(z,m).multiplyScalar(Q).add(m),w(B,H,1),w(L,H,.5),w(g,H,1),w(L,H,.5),w(x,H,1),w(g,H,1),w(L,H,.5),w(m,H,1),w(x,H,1));else At?(vt?(w(d,tt,1),w(p,tt,0),w(z,H,0),w(d,tt,1),w(z,H,0),w(M,H,1)):(w(d,tt,1),w(p,tt,0),w(z,H,1),w(p,tt,0),w(M,H,0),w(z,H,1)),vt?E.copy(z):m.copy(z)):vt?(w(y,H,0),w(z,H,0),w(L,H,.5),w(L,H,.5),w(z,H,0),w(E,H,0)):(w(B,H,1),w(L,H,.5),w(z,H,1),w(L,H,.5),w(m,H,1),w(z,H,1)),Lt=!0;break}}else T()}else T();!j&&O===V-1&&ft(t[0],S,C,vt,!0,tt),tt=H,K=L,p.copy(E),d.copy(m)}if(!j)ft(L,y,B,vt,!1,H);else if(At&&r){let O=z,F=M;Xt!==vt&&(O=M,F=z),vt?(Lt||Xt)&&(F.toArray(r,0),F.toArray(r,9),Lt&&O.toArray(r,3)):(Lt||!Xt)&&(F.toArray(r,3),F.toArray(r,9),Lt&&O.toArray(r,0))}if(r){let O=[new gt,new gt,new gt],F=A*3;for(let X=F;X<Et;X+=9)O[0].set(r[X],r[X+1]),O[1].set(r[X+3],r[X+4]),O[2].set(r[X+6],r[X+7]),In.area(O)<0&&(r[X+3]=O[0].x,r[X+4]=O[0].y)}return ot;function zt(O,F,X){return X.subVectors(F,O),X.set(-X.y,X.x).normalize()}function w(O,F,X){r&&(r[Et]=O.x,r[Et+1]=O.y,r[Et+2]=0,a&&(a[Et]=0,a[Et+1]=0,a[Et+2]=1),Et+=3,o&&(o[Pt]=F,o[Pt+1]=X,Pt+=2)),ot+=3}function R(O,F,X,Y,it){l.copy(F).sub(O).normalize(),c.copy(X).sub(O).normalize();let dt=Math.PI,k=l.dot(c);Math.abs(k)<1&&(dt=Math.abs(Math.acos(k))),dt/=n,h.copy(F);for(let Q=0,ht=n-1;Q<ht;Q++)u.copy(h).rotateAround(O,dt),w(h,Y,it),w(u,Y,it),w(O,Y,.5),h.copy(u);w(h,Y,it),w(X,Y,it),w(O,Y,.5)}function T(){w(d,tt,1),w(p,tt,0),w(y,H,0),w(d,tt,1),w(y,H,0),w(B,H,1)}function N(O,F,X){F?O?(w(d,tt,1),w(p,tt,0),w(y,H,0),w(d,tt,1),w(y,H,0),w(M,H,1),w(y,X,0),w(E,X,0),w(M,X,.5)):(w(d,tt,1),w(p,tt,0),w(B,H,1),w(p,tt,0),w(M,H,0),w(B,H,1),w(B,X,1),w(M,X,0),w(m,X,1)):O?(w(y,X,0),w(E,X,0),w(L,X,.5)):(w(B,X,1),w(L,X,.5),w(m,X,1))}function ut(O,F){F&&(O?(w(d,tt,1),w(p,tt,0),w(y,H,0),w(d,tt,1),w(y,H,0),w(M,H,1),w(y,tt,0),w(L,H,.5),w(M,H,1),w(L,H,.5),w(E,tt,0),w(M,H,1)):(w(d,tt,1),w(p,tt,0),w(B,H,1),w(p,tt,0),w(M,H,0),w(B,H,1),w(B,tt,1),w(M,H,0),w(L,H,.5),w(L,H,.5),w(M,H,0),w(m,tt,1)))}function ft(O,F,X,Y,it,dt){switch(e.strokeLineCap){case"round":it?R(O,X,F,dt,.5):R(O,F,X,dt,.5);break;case"square":if(it)l.subVectors(F,O),c.set(l.y,-l.x),h.addVectors(l,c).add(O),u.subVectors(c,l).add(O),Y?(h.toArray(r,3),u.toArray(r,0),u.toArray(r,9)):(h.toArray(r,3),o[7]===1?u.toArray(r,9):h.toArray(r,9),u.toArray(r,0));else{l.subVectors(X,O),c.set(l.y,-l.x),h.addVectors(l,c).add(O),u.subVectors(c,l).add(O);let k=r.length;Y?(h.toArray(r,k-3),u.toArray(r,k-6),u.toArray(r,k-12)):(u.toArray(r,k-6),h.toArray(r,k-3),u.toArray(r,k-12))}break;default:break}}function P(O){let F=!1;for(let Y=1,it=O.length-1;Y<it;Y++)if(O[Y].distanceTo(O[Y+1])<s){F=!0;break}if(!F)return O;let X=[];X.push(O[0]);for(let Y=1,it=O.length-1;Y<it;Y++)O[Y].distanceTo(O[Y+1])>=s&&X.push(O[Y]);return X.push(O[O.length-1]),X}}},Th=/^\s*currentcolor\s*$/i,Ph=/^\s*url\(\s*(?:["']\s*)?#([^)'"\s]+)(?:\s*["'])?\s*\)\s*$/;function Wg(i,t,e=256){if(!i||!Array.isArray(i.stops)||i.stops.length===0)return null;let n=t.userData.transform,s=i.gradientUnits==="objectBoundingBox",r=null;if(s&&(r=Xg(t,n),r===null))return null;function a(h,u,f){f.set(h,u,1),i.gradientTransform&&f.applyMatrix3(i.gradientTransform),s&&f.set(r.minX+f.x*r.width,r.minY+f.y*r.height,1),n&&f.applyMatrix3(n)}let o=document.createElement("canvas"),A;if(i.type==="linearGradient"){o.width=e,o.height=1;let h=o.getContext("2d"),u=h.createLinearGradient(0,0,e,0);Ih(u,i.stops),h.fillStyle=u,h.fillRect(0,0,e,1);let f=new W,g=new W;a(i.x1,i.y1,f),a(i.x2,i.y2,g);let x=g.x-f.x,p=g.y-f.y,d=x*x+p*p||1e-20,S=x/d,C=p/d,y=-(S*f.x+C*f.y);A=new Yt().set(S,C,y,0,0,.5,0,0,1)}else{let{cx:h,cy:u,fx:f,fy:g,r:x}=i;if(x<=0)return null;o.width=e,o.height=e;let p=o.getContext("2d"),d=h-x,S=u-x,C=2*x,y=e/C;p.setTransform(y,0,0,y,-d*y,-S*y);let B=p.createRadialGradient(f,g,0,h,u,x);Ih(B,i.stops),p.fillStyle=B,p.fillRect(d,S,C,C);let E=n?n.clone():new Yt;if(s&&E.multiply(new Yt().set(r.width,0,r.minX,0,r.height,r.minY,0,0,1)),i.gradientTransform&&E.multiply(i.gradientTransform),E.determinant()===0)return null;A=new Yt().set(1/C,0,-d/C,0,1/C,-S/C,0,0,1).multiply(E.invert())}let l=new Pi(o);l.colorSpace=Sr,l.flipY=!1,l.matrixAutoUpdate=!1,l.matrix=A;let c=i.spreadMethod==="reflect"?ns:i.spreadMethod==="repeat"?es:dn;return l.wrapS=c,l.wrapT=c,i.type!=="linearGradient"&&(l.generateMipmaps=!1,l.minFilter=De),l}function Xg(i,t){let e=t?t.clone().invert():null,n=new gt,s=new _s;for(let r of i.subPaths)for(let a of r.getPoints())n.copy(a),e&&n.applyMatrix3(e),s.expandByPoint(n);return s.isEmpty()?null:{minX:s.min.x,minY:s.min.y,width:s.max.x-s.min.x,height:s.max.y-s.min.y}}function Ih(i,t){let e=new te;for(let n of t){let s=n.color;if(n.opacity<1){e.setStyle(n.color,Sr);let r=/rgb\(([^)]+)\)/.exec(e.getStyle(Sr));r&&(s=`rgba(${r[1]},${n.opacity})`)}i.addColorStop(Math.max(0,Math.min(1,n.offset)),s)}}var br=new W;function mn(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),A=Math.PI/4;br.copy(t),br[n]=0,br.normalize();let l=.5*a/(a+o),c=1-br.angleTo(i)/A;return Math.sign(br[e])===1?c*l:o/(a+o)+l+l*(1-c)}var Cr=class i extends ui{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let A=new W,l=new W,c=new W(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,g=h.length/6,x=new W,p=.5/a;for(let d=0,S=0;d<h.length;d+=3,S+=2)switch(A.fromArray(h,d),l.copy(A),l.x-=Math.sign(l.x)*p,l.y-=Math.sign(l.y)*p,l.z-=Math.sign(l.z)*p,l.normalize(),h[d+0]=c.x*Math.sign(A.x)+l.x*r,h[d+1]=c.y*Math.sign(A.y)+l.y*r,h[d+2]=c.z*Math.sign(A.z)+l.z*r,u[d+0]=l.x,u[d+1]=l.y,u[d+2]=l.z,Math.floor(d/g)){case 0:x.set(1,0,0),f[S+0]=mn(x,l,"z","y",r,n),f[S+1]=1-mn(x,l,"y","z",r,e);break;case 1:x.set(-1,0,0),f[S+0]=1-mn(x,l,"z","y",r,n),f[S+1]=1-mn(x,l,"y","z",r,e);break;case 2:x.set(0,1,0),f[S+0]=1-mn(x,l,"x","z",r,t),f[S+1]=mn(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),f[S+0]=1-mn(x,l,"x","z",r,t),f[S+1]=1-mn(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),f[S+0]=1-mn(x,l,"x","y",r,t),f[S+1]=1-mn(x,l,"y","x",r,e);break;case 5:x.set(0,0,-1),f[S+0]=mn(x,l,"x","y",r,t),f[S+1]=1-mn(x,l,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var ge=(i,t=document)=>t.querySelector(i),fl=(i,t=document)=>[...t.querySelectorAll(i)],Hn=matchMedia("(prefers-reduced-motion:reduce)").matches,Br=innerWidth<800,Tr=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),kn=(i,t,e)=>i+(t-i)*e,Ge=(i,t,e)=>{let n=Tr((e-i)/(t-i));return n*n*(3-2*n)},Ve=(i=0,t=0,e=0)=>new W(i,t,e);var dl=(i,t,e)=>{let n=document.createElement("canvas");return n.width=i,n.height=t,e?.(n.getContext("2d"),i,t),n},yi=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n)),Dh=()=>!!dl(1,1).getContext("webgl2");function Rh(i,t,e,n,s=Br?1.6:1.5){let r=Math.min(devicePixelRatio,s),a=!1,o=!1,A=0,l=0,c=0,h=()=>{let g=i.clientWidth,x=i.clientHeight;!g||!x||(t.setPixelRatio(r),t.setSize(g,x,!1),e(g,x,r))};h(),new ResizeObserver(h).observe(i);let u=g=>{if(!a)return;let x=(g-A)/1e3;A=g,n(Math.min(.05,x)),x>.034&&c++,++l==80&&(c>40&&r>.75&&(r*=.75,h()),l=c=0),requestAnimationFrame(u)},f=()=>{let g=o&&!document.hidden;g&&!a?(a=!0,A=performance.now(),requestAnimationFrame(u)):g||(a=!1)};new IntersectionObserver(([g])=>{o=g.isIntersecting,f()}).observe(i),document.addEventListener("visibilitychange",f)}var pl=(i,t)=>{let e=i.getBoundingClientRect();return Tr(-e.top/(e.height-t.clientHeight))};function Lh(i){let t=-1;return e=>{e!=t&&(t=e,i.forEach((n,s)=>{n.classList.toggle("on",s==e),n.inert=s!=e}))}}var Uh=[{wave:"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/gAEBf8BAP4BAP79/v0BAwABAAICA/////4B//79AAABAgAAAgMAAAD///8A//39AgMAAQD/AwP+/QD//wEBAf7/AwL/////AgL9/gEB/v8BAP8AAwP/////Af/9/QED/wECAf8AAgD//gAC/wD+/gEB/v4CAQABAQH//gEA/v4AAQID//8BAP/+AQD/AQMD/v4BAAH///8BAv7/AQD+/gIB/wACAwD///8A//3+AgL/AAIB//8CAf//AAEBAf7+AQD//wEB/wABAf/+//8bHAcKuLNOUfHywLxHSgYHubYiIjQ3zsza2DI1ISTW09nUHB4uMvz70c7q6RwdKCoEB+Lf4N76+hsbHyEMDe/v5uPq6fz8EhMWGRMTAgP39Ovr8fD7+wYHEBENDggH+fv29PPy+voDAgkJDAwEBQIA9/j49/r6AAAFBAcIBwb+AP/++vr8+wD/AQIEBAMFAwL+/v/+/fz+/gEBAAIDAwECAf///v/+//7/AQIC/wECAgAA//8AAP7+AP8AAQIC/wECAv////4AAP7/AgEAAQEAAAABAP///wABAP7+AgEAAQEBAQEAAAD+/wABAP8AAgL/AAD/AQH/AAEAAQITFCwvKiwQEPHv3NnU0eTi/QAXGiUpIyUREfj25uLc2+fl+fkOEB0gHB8SEv397erk4evp+PcJChYYFhgREQAC9PLq6e7s9/UEBRESERQPDwEC+Pfw7/Hw+PcBAQsLDQ8NDgME+/v19PTy+fgAAQgICgsKCwME/f74+Pb2+fgA/wQECAkJCQME/v77+fj4+vr//wMDBgcGBgQE/wD7+/v6+/r+/gICBgYEBQQEAAD9/fz7/Pz+/gAABQQDBAMDAAH+/vz8/Pz///8AAwMDAwMDAAH///39/P3///8AAgICAgMDAQH///7+/f3+/v8AAgIBAgMCAQEA//7/AAD9/f/+AwH/AAMDAgP+AAD///79/QEAAQEAAQMDAAEAAAD//v7+/gEA/wABAgID/wABAAD+/v4AAAAB/wABAQEBAAACAf////8AAP8AAAABAQAAAAABAP//AAAAAP//AAAAAAAAAQEAAQAAAAD/////AAAAAAAAAQEAAAAA/wAA/wH/AQABAAEBAAH/AAAA/wD//wAAAAABAAEAAQH/AAAA/wD//wAAAAABAAABAQAA/wAAAAD/AAAA/wAAAAAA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",lvl:"t5WCPB0cJSYqJyEZGBcbGzAnIiEeGxccICAcFhwgGCorKyAdGBYUGRQPEQwLDAomKB4YGBQPDBMQDQsMCQmJmWtHMCQcFBAQDAoHCAcFVFY/MSgiGhQXEw8MCAcFBSMZEw4LCgcJDAcFBQMCAiYnHBUPCwkHDAoHBwUDAgK/kIFeSCsdGB4gGhgXFhUVMR8dIxwfGSIiIh4bGxoaJy4mHh0aGRUYGhISDgwMCykjGxgUDw0MFA4MDAkJCYWCbEovJxkSEQ8KBwYHBgZfVkA0KiEYFBMQCwoHBgUEIhsTDgoIBggQCgkGBAMDHSQaEg4KBwYKBwUEAwICAcSNc1o4KzMjHiQeFhkYFRYtISAbFx0aIygkJiEaGBEiJh8bGRgVExUWExAODQsLKCIbFRAPDQoPCwkICAkJf5pqSjofGhASEAkKBgYFBVlJPDIjHRgTFhMRDAgIBQUhFxIOCggGCAsGBQMDAgIhJhsUEAwIBw4LCQYEAwIBzJ6IW1VCNS4qJyAYGBgWFignLyIeIyMpIyEbHB0ZFjAxJiAYFBYRFBURDg4PDg4rIxoVEhANDBANCwsJBwaSlGJFMyQaEhQTEQsICAYFS0c5MCQeFxITDwsJBgUFBSIaEg4KCAYJCwkHBQQDAiMjGRQNCwgGDQsJBwQDAgK1lXFfODc0KSUfHBgZFxsaLCgdHRsbGR0iJR8ZHiAZKispIRkZFRYUExARDAsMCioqIRoXEQ4MExALCggIB4iKZ0YvJxsREhINCgcIBQVPT0UuJSEZExURDAoHBgQEHxkSDQwJBgkOCwgHBAMDJCQcEw8LBwUNDAgIBQMDAsCsclwjGB8fJiUgHBgWFBkzKiEnHCYYJCMlHRwcGhomLiYfGhUUFRsYFBUPDA0LIx4YEg8NEAkRDAwLCgkKfJFjSTQgFxIPEQsOCgcGBVBINi0qHxYTFhIODAkGBQUeGBINCwgGBg0JBwUDAgIkJR0VDwwIBgwLBwYFBAMCxJV4WykzOBwlJRwYGRgWFickIB0cHx0jJyMlIBoZER0lHBsZGBUTFBURDw0MCwsqIhsUEAwLCRMQCwkICQmUi2JDMiQZDxAPCwgHBgYFWkg8MiQcGBEVDwsJBgYFBCQaEg4LCQcKEAkGBQUEAyUlHBUPDAgHDAcEAwICAQGsnXc8QTgqJSEhGhYYFxYVLR0bGh0gISkhGhkcHBkXJykhHhsWFRITFg8PDw8ODiQeGxYPDgsLEQ0MCwgHCJObaUM2JR0TEA8MCgkHBwZVTTwuJBwWERMPDAkHBgUEHhYPDAkHBgkKCQcFBAMDISYdFxENCAYKCAUEAwIBAQA=",dur:20},{wave:"AAAAAAAADg2fqhAPaVrU2tPYRT729oGPw84sIxkZ6u0eG3NjZ1wAAqyyr7rd4fb57Ovm6gEDMytaUFRLIiDc3qq2nqm5wO7vJCBJQlFGQDoaF+/yzNG9xcLJ2t79/x4ZNS86Mi4qFBH3+NzhzdLO1N7h9/kTECkkMi0sJxkW/v7k59LWztTb3/L0Dw4nIzMtLikbF/7/4+bQ1c3T29/09RIQKiU0Li0oGBX6+9/jz9TP1ODj+foVEyomNC0pJA8P+Pjd4tDV0dfm6P7/FxUrJS4pJCAMC/T03eLT2dnc6OsCAhkXKSMpJR8cCgnx8t7i19vc4OzuBAMaFyYiJyIcGAcH8PLf4trd3+Pw8gUEGRYkISQgGBUEBPDy4OTc3+Ll8/QHBhkWIx8hHhUTAgHv8eHl3eHl6PX2CQgZFiIdHxsTEQAA7vDi5uDk6Or3+AoJGRYgHCEdBwj+//T03OLk5+/v+vsGBR8cFhQfGgwM+fr29N7k5uju7vv9CwgZFxwaGRQLC/n68fDj6Ofp8PH9/w8MFhMaGRYSBwb6/O/v5+rp7PLz/v8ODBYTFxUVEgUE+vvu7+fq6+7z9AEBDg0WFBYTEhAEBPj57vHo6+7w9fcDAg4MFRMVEg8NAwP3+O/x6u3v8ff4AwMODBMSFBINCwIC9/fv8ezu8PL5+gQEDw0QEBMQCwoBAfX37vHx8O7z/fsFBQ4MDw8RDwwJ/P/4+PDx8PHw9Pz8CAULDBEPDw0KCPz+9/fx8u/y9Pb9/gcGDAsRDg0MBwb9/vb38fPx8/f3/f4HBg0MEA0MCwYF/v719/Lz8vT4+P7/BwYNCw4MCwoFBP399ffy9PT1+PkAAAcHDAsNDAoJBAP8/Pb38/X19vr6AQEIBwwKDAsJCAMC+/z29/T19vf7/AEBCAYMCQwMBwcB//z99vj09Pf3/f4CAgcGCwsLCgYFAAD7/Pf49fb3+f39AwIHBgoJCggGBQAB+vv3+Pb3+Pr9/QMCCAcJCAkIBQQAAPr79/j3+Pn5/v4DAwgHCQgIBwQE///6+/f4+Pn6+v//AwMHBgkIBwYDA///+/v4+fj5+/v//wQDBwYIBwcGAwL+/vr7+Pn4+vv8AAAEBAcGCwcABAICBP/0+vz6+/v9/Pv/CwX/BQsHBQX/AQP/9vr6+vr7/f3+AAYEBgYIBgQEAAH+/vv7+fr7+/3+AgEDBAYGBwUCAwIB/f78+/n7/Pv8/gMBAwQGBQcFAgMBAf39+vv7+/v8/v4DAQQEBQUGBQMD/wD+/vr7/Pv7/P//AQEEBAUFBAQDAv8A/v36/Pz8/P0A/wECBAQFBAQEAgL///39+/z8/Pz9AP8CAgQFBAMEAwEAAAH8/fv6/QH8+gACAgEEBAQCBAMBA//8/QD8+/z//fsAAQMDAwEEBAMDAQL//f3//P38/P7+AAADAwMCBAQDAwEA/v79/vz9/fz//wAAAgIDAwQEAgIBAP7//f38/f39/v8BAAICAwMDAwICAQH+//39/P3+/v7/AQECAgMDAwICAgAB/v79/v39/v7//wEBAgIDAgMDAgEAAP/+/f79/v7+//8AAQICBAICAgABAAD//vz9/f7//wD/AAADAgMDAgIBAQAA/v/9/f7+/v8AAAEBAgICAwICAQH///7//v7+/v7/AAACAQIBAgICAgEB///+/v7+/f7//wAAAgECAgICAgIAAf///v7+/v7///8AAAEBAgICAgIBAAD/AP7+/v7+////AAABAQICAgIBAQAA///+//7+//7//wAAAQEBAQIDAP0BAP8D/vz9/wAB/v0B/wEEAfwCBAIDAP4AA/77/v0AAv79AQEBAwIBAQECAv/////+///9AAL//gAAAQECAQECAf//AQD//v///v7/AP8AAAIBAQECAwD/AAEA//7+///+/gAAAAECAgEAAQIAAAAA/wD+/v8A//8AAAEBAQEBAAEBAAEA//8A//7//wAAAAABAQEBAQEBAQAAAP////////8AAAAAAgEAAQEBAAECAP///v8CAP3/AQD/AAIBAAEBAQIB/gABAP//AP/9/wD/AQH/AAIBAQEBAf8AAAAA//7///8AAAEA/wABAQEBAAAAAAAA/////wAAAAAAAAABAQEBAQEAAAD/AP////8A/wAAAAABAQEBAQEBAAAA/////wD///8AAAAAAQEBAQEBAQAAAAD///8A//8AAAAAAAEBAQEBAAAABQL3/gH/AwD6/gIA/fwFB//9BAX7/AYC+v/+/QMB+v4IBvv6BAYBAP7+AAECAP8A/v4DAvv9BAT9/QABBAP9/QICAP////7+AQH+/gICAAH//wQD/v8AAAAA//8AAP8AAAABAAAB//8CAQAAAP8AAP8AAAD///8AAQAAAAEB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/v77/Pv7+/v9/gAABAMEBAYFAwMCAf/++vz8+/z8/f4AAQQDBQQFBQMDAQH//vv8+/z8/P7+AQEDAwUEBQQCAwAA/v78/Pv8/P3//wEBBAUEAQUEAwX//v7//f78/Pz7/wIB/gQFBAQEAgMF//79/vz8/Pz9/f8AAgIEAwQEAwICAwD//v78/fz9/v7//wICAwMEAgMDAQL///7+/P38/f7+AP8CAQMEAwIDAwEB///+/v39/f3+/gAAAgEDAwMCAwIBAf///f79/f3+/v4AAAIBAwMDAwICAQH///3+/f39/v//AAACAgMCAwMCAgAA///+/v39/v7//wAAAgICAgMDAgH/Af///v79/f7+AP8AAAICAgICAgMC/wD///7+/f3+////AAECAQMDAQICAv8A///+/v3+/////wEBAgEDAgICAQEAAP///v79/v/+/wABAQICAgICAgEBAAD///7+/v7//wAAAQECAgICAgIBAQAA///+/v7+//8AAAEBAgICAgICAQD/AP///v7+/v//AAABAQIBAgICA//+/wEA//7+/gD++wECAgIBAgEAAwT//f8A/v/+/AAE/foBAwICAf8BAgEBAQAA//8B/vwAA//9AAABAwH/AgMAAAEB//7/AP79/wAAAAD/AQMCAAICAQAAAP/////+////AAAA/wEBAQEBAQEBAAD/AP/+////////AQEBAQEBAQEBAAAA/wD//v///wD//wEBAQEBAQEBAAAAAP8A////////AAACAf8AAQEDAv4AAAAA/////f8BAP4AAgEBAQABAwH/AAAA////////AP8AAAEAAQEAAQEBAAD/AP////8A//8AAAABAQABAQEBAQAAAAD/////AP//AAAAAQEAAAEBAQEAAAAA////////AAAAAAEBAAEBAQEAAAAAAP///////wAAAAABAQEBAQEBAAAAAAD//////wAAAAAAAQABAQABAAAFBPf5/wAGBPn7AgEFAgAB/PsHB/j6BQP/Afv8CAT5/AIBAP//AQD+AQIAAQH/AAL9/gMA/f8AAAEAAAIDAf//AAIBAP3+AAEB//8AAAEA//8AAQEAAP8AAwH9/gEBAP///wEBAP8BAQEBAQH//wIB/v///wAA//8BAQAAAQEBAAAAAAAAAAAA//8AAP//AQAAAAABAQAAAAEAAP8AAP//AAAAAAAACQi8xAcGOTPW2d7jNzEQDMXN+vs1LwwK0dfr7SAeJSDz9dXc8/IVFCUfCAjl6eLk+PkSEhwZEg74+uzu5+v19QgGEREWEg0LAgH1+PHx7/H4+QICCQgPCwsKBQX9/ff49ff4+f39AwIIBwgIBgUBAPz9+vv6+v38AAEEBAUEBAQCAv8A/fz8/P3+//8CAQICAwMCAgAA//79/v3+//4AAAICAgICAQEA/wD+//7+/wD//wEBAgIBAAECAAH//v7+/wH//gEAAQIBAQECAP8AAP8B//7//wAAAAABAQEBAQAAAQAA////Af//AAAAAAAAAQEAAAAAAAAAAAD/AAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQB+v8AAAUB+/8BAAMAAAD8/wYB+v8EAQAA/f8FAfz/AAAAAP8A/wABAQEAAAABAP4AAQD/AAAAAQAAAAEA/wABAAAA/v8BAAAAAAAAAAAA/wABAAAAAAACAP7/AQAAAP8AAQD/AAAAAQABAP8AAQD/AAAAAAD/AAEAAAAAAAAAAAAAAAAAAAD/AAAA/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQD/Af/+AQAAAf//AAAB/gED//4AAgD+AAL//wD/AQEA/wAC//4BAgAA//8AAAEBAAD//wABAP4AAv//AAABAv/+AAEAAAAAAAAAAQD/AQEAAP//AQEA/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAP8AAAABAP8AAQABAP8A/wABAP8AAAABAAAAAQD/AAAAAQD/AAAAAAAAAAAAAAAAAAAAAAD/AAEAAAAAAAAAAAAAAP8AAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA2t7Q125eAwLFz01CQjyxu7a8Dwzr8IqTpbEZF09EKikIBCgjXlVZTRUTxs6irLK72N3v8fT18fP5+RUVNi9PRlFHODENDN7husOpsq+4yc/u8RUSMixCO0E6NDAeGQYG7/Hd4dPYztTS2N3h7/EEAxsZLSc4MTcyKiQTEvf33ODJz8LJyc/d4fj5FBErJzgxODItKBkWAQHp7NjcztTP1dnd6u0AABUTJiIvKjAqJSEVFAAA6ezZ3c/W09fb3/DxAwUbFygjLyotKB8cDgv2+Obp19zS19jd5ej39woIHRkmIywmJSEZFggH8/Xk59re19zc4Ors+/wPDR0aJiIpJCAdExECAfDy4uba3trf4+bw8gEAEQ8eGyQgIx8bGA0M/f3u7+Ll3eHf4+fq9fYFBRMRHhoiHh8cFhQJB/n67O7i5d/i4+bs7/r7CQcVEyIcGhoZGA8MCwTy+eXo7+7a4Ovw7/AD/gUHFRQjGxUUGxsMCQUE7fDs7+jp4OPs7/b3BAMIBxoXHRkXFhIQCgj+/+7w6+3n6ufr7e/7+wUFDQwYFBgVFhUODQcF+fvw8uvt5+rr7vL0/v0GBRAPFxQWFBMRDAsDAvf47/Hs7uns7vD29wAACQgQDxYTFBIRDwkHAAD29+/x7O7s7vHz+fkCAgoJEQ8UEhQRCwsGBQD+8/bw8e7v7fDz9f78AQMNChIPEBATDwkJAgP9/PL18PLv8PDz9/j//wUFDQsQDxAPEAwHBwEB+frz9fHy7/L09fn6AQAHBg0LDw4PDQwKBQUA//f59PXx8/Hz9vf7/AICCAcNCw4NDgwJCAQD/v73+PT18vT09fj5/f4DAwkIDAsNDAwKBwcCAvz89/j09fP19ff5+v//BQQJCAwLDAsKCQYFAAD7/ff29PX09/f2/PwBAQUGCQcMDAoICAgEA//++vz29vX39vb5+vz9AgEHBgkJCgkKCAcGAgH9/vn69/j2+Pf3+/v//wMCBwYKCAoICAgFBQEB/f75+ff49/j5+fv8AAAEAwcGCQgJCAcGBAP///z9+fr4+Pf5+fr9/gEBBAQHBgkHCAcFBQIC///7/Pn5+Pn5+fv8/v4CAQUEBwYIBwcGCAX/Afz++Pv9+/n59fkD/vn+BwMDBAkGAwYFBQcE/P8C/vj7/fv1+f38//77/wQDBgUIBgIFBwUEAv///f37+/v79/r9/P/+AAECAwcFBwYFBQUEAQH///z9/Pv6+/r7/f3//wIBBAMFBQUFBQQEAwAB/v78/fz8+vv7/P7+//8CAgQEBQUFBAQEAwIAAP7+/Pz7/Pv8/P3+/v8AAwIEBAUEBAQDAwIBAAD+/vz7+/v8/v38//8BAgIABAQFBQQCAwQBAv/9/gD8/Pv7/f/9+wABAgIDAQQDBAQEAwMCAQH+/f3//Pv8/P3+/v0AAAIBAwQEAwQEAwICAgAA/v79/vz8/f79/f//AAACAQMDBAMDAwICAQH///7//f38/f3+/v3/AAEAAgIDAwMDAwMCAgAA///+/v39/f39/v7+AAABAQICAwMDAwMCAgEAAP///v79/f7+/f7+/wEAAAEDAwMCAwIBAgMC/wD//v7+/f7//v3+AAD/AAIBAgICAgMDAgEBAP8A///9/v7+/f7//wD/AAACAgICAgICAgEBAAH///7+/v7+/v7+//8AAAEBAgECAgICAgIBAQAA///+//7+/v7+////AAABAQICAgICAgIBAQEAAP///v/+/v7+//8AAAAAAQECAQICAgIBAQAAAAAAAAED/v79/P37AAMBAQH8AwkA/gECAP0CBQD///7/Avz6/gH//QIFAf4BAgECAP4CAwIBAQL+/P4A/v///gAAAAEAAf/9AQECAwIBAQEBAv///v7///8B/////v//AAABAAICAgIBAQAAAAAAAAAA/wD+/v7+//8AAAEBAQEBAgEAAQABAQEBAAD//////v7//wAAAQEBAAAAAQEBAQIBAQEAAP///v///wD//wD//wEAAAABAQICAAEBAQEA//8A/wAA/v8B/////v8CAf8AAgECAQAAAAAAAAAAAAAA//7/AP/+/wAAAQEAAQEBAAEBAQABAQD/AP///////wAA/wABAAAAAQABAQEBAQEAAAAA////////AAD/AAAAAAAAAAEBAQEBAQAAAAAAAAAA//////////8AAAAAAQEBAQEBAAAAAAAAAAAAAAEBAf34/AECBQQDAPn8AwQHA/n7AAAEBAD/+vwCAQUD+vwAAAMBAQL8/AMBAwP9/gEAAgAAAvz9AwH///4A//8C/wAC/v8FA/7+AQL//wIA/v//AAIB/f0BAf//AgH+/wEBAgL+/wEBAAABAf7+AAABAP//AAAAAAEB//8BAQEBAAAAAAAAAAD//wAAAP//AAAAAAAAAAAAAQEAAAAAAAAAAP8A/wACAjky1Nfj5j859PjJzh4aLCnl5NLaHRkpJvTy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/f37/Pz8/f3//wICBAUEAwQDAQAAAf39+/r9Afz6AAICAQQFBAIEAwID//z9APz7/f/9+wABAwMDAQQEAwMBAv79/f/8/fz8/v4AAAIDAwEEBAMDAQH//v3+/P39/P//AAACAgMDBAQCAgEA///9/fz9/f3//wAAAgIDAwMDAgIAAP///f39/f7+//8BAQICAwMDAgICAAH+/v3+/f3+/v//AQECAgMCAwMBAQAA/v79/v39/v4AAAEBAgIEAgIC/wEBAP///f39/f/+/wAAAQMCAwICAgABAAD+//3+/v7+//8AAQECAgMCAgIBAf///v7+/v7+//8AAAIBAQICAgICAQH///7+/v7+/v//AAABAQECAgICAQAAAP/+//7+/v7//wAAAQECAgICAQEAAP/////+/v7+//8AAAEBAgICAgEBAAD///7//v7/////AAABAQICAgMA/AAAAQP9+/7/AAH//QD+AQQB/QMEAQL//QEE/vz+/f8C//0BAQECAQACAgEC//7///////3/Af/+AQEBAQEAAQIBAAEB/v7//////////wAAAgICAQEDAP8AAf///v7//wD/AAAAAAEBAQEBAgD/AAAAAP7+/wD//wAAAQEBAQEBAgIAAP///wD///////8AAAEBAQEBAQEBAAAA////////////AAACAQABAQEAAAIAAAD9/wL//f8BAP8AAQEAAQEBAgH+/wEA//8A//3/AQABAf8AAQEBAQEB/gAAAAD//////wAAAQAAAQEBAQEBAQAAAP//////AAD/AAAAAAEBAQEBAAAAAP8A/////wAAAAAAAAEBAQEBAQAAAAD/AP///////wAAAAABAQEBAQEBAAAAAAD///////8AAAEAAAEBAQEBAAAFAvf+Af4DAPr+AgD9/AUH//0EBfv8BgH6//79AwH6/ggF+voEBgEA/v4AAQIA/wD+/gMC+/0FBP39AAEEA/3+AgIA//////4BAf7+AgIAAf//BAP+/wAAAAD//wD/AAAAAAEAAAEA/wIBAAAA/wAA/wAAAP//AAABAAAAAQEBAAAAAAAA//8AAAAAAAAAAQAAAAEBAQAAAAAA//8AAAAAAAAAAAEA6Orb3j46+PjJziIgKSPU2N/jKyggHNfe3uEaFiklAf/V2+jrFxMjIAsK6evg5Pf4ExAcGhEP+fro6+rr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BAUFBAMCAwX//v7+/Pz8/Pz9AAABAgQDBAQDAgIC///+/vz9/f39/gD/AQIEAwMDBAMBAv///f78/fz9/v4A/wIBBAQDAgMDAQH///3+/f39/f7+AAACAQMDAwIDAgEB///9/v39/f3+/gAAAgEDAwMDAgIBAf///v79/f3+//8AAAICAwIDAwICAQD///7+/f3+/v//AAACAgMDAwICAv8AAP/+/v39/v4A/wAAAgICAgICAwL/AP///v79/f7+//8BAQICAwIBAgMB/wD+//7+/f7//v//AQECAQMCAgIBAQAA/v/+/v7+//7/AAEBAgICAgICAQEAAP///v7+/v//AAABAQICAgICAQEB/wD///7+/v7//wAAAQECAgICAgEBAf/////+/v7+//8AAAEBAgICAgIDAP8AAf3+//7/Af/7/wICAQICAgACBP/9/wD+///9/wT/+gACAgIB/wICAAEA////AAL9+/8C//0AAAIDAf8CAwAAAQH//wAA/f3/AP8AAf8BAwEAAQIBAAEB//////7/AP//AAEAAAECAQEBAQEAAP8A/v7///8AAP8AAAEBAgEBAQEA/wAAAP//////AAD/AAEBAQEBAQEAAAAAAAD///////8AAAIB/wEBAQMB/gABAAAA///9/wEA/gACAQEB/wADAf8AAAD//////v8AAAAAAQEBAQABAQEAAAAA/////////wAAAAEBAAEBAQEBAAAAAP//////AP8AAAABAQABAQEBAQAAAAD/////AP8AAAAAAQEBAQEBAQAAAAAA////////AAAAAAEBAQEAAQEAAAAAAP////8A/wAAAAAAAAEBAAAAAAUE9/n/AAYE+fwCAQUCAAH8+wcH+PoFA/4B+/wIBPr9AQAB//8BAP4CAgABAf8AAv3+AwD9/wAAAf//AQMB//8AAgH//f4AAQH//wAAAQAA/wACAQAA/wACAf3+AQEA////AQEAAAEBAQEBAf//AgH+////AAD//wEBAAABAQAAAAAAAAAAAAD//wAA//8BAAAAAAEBAAAAAAAA/wAA//8AAP8AAAATER4avsUQDzYw0tbf5DYuEBHO0e7yLygZGN7g2uARDyomBwfj5NzjBQMhHhkW/f7l5+Xq+/sUEhgWEg/7/O7w7O3x9AEADAsTERAOCQj8/PX28fL09v38AwULCQwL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/gD8+/z8/f7+/QAAAQEDBAQDBAQDAgICAAD+/v3+/Pz9/v39//8AAAIBAwMDAwQDAgIBAf///v/9/fz9/f7+/f8AAAACAgMDAwMDAwICAQD///7//f39/f3+/v4AAAEBAgIDAwMDAwICAgAA///+/v3+/v38/v7/AQEAAQICAwIDAwEBAwL//////f79/v/+/f4A//8AAgECAgICAgICAgEA/wD//v3+/v79/v/+AAAAAAIBAgICAgICAQEAAQD////+/v7+/v7//wAAAQECAQICAgICAgEBAAD///7+/v7+/v7///8AAAEBAgICAgICAgEBAQAA///+//7+/v///wAAAAABAQIBAgICAQEBAQAAAP///wL//v78/vwAAwEAAPsCCAH+AwQA/QEE//7//v8C/fsAAv/9AQT//QIDAgMA/gECAQAAAf78/wH/AP/+//8AAQEBAf4BAQIDAQABAQABAAD//v///gD+/v//AAAAAQEAAgICAgEBAQEBAAAA///////+/////wAAAQEBAQECAQEBAQEBAAD//////wD+/v//AP8AAAAAAQECAgEBAQEBAAAA///////////+////AgAAAAEBAgEAAQEBAQD/AAAAAAD9/wD/////AAIA/wACAQIBAAEAAAAA/wD//wD//v8BAP7/AAABAAAAAQEBAQEBAAAAAP8AAP//////AP//AAEAAAABAQEBAQEBAQAAAAD/AP////8A//8AAAABAAAAAQEBAQEBAQAAAAAAAAD/////AP//AAAAAAAAAAEBAQEBAQAAAAAAAP8AAAEB/fj8AQIFBAIA+fwEBAcD+fv/AAUEAP/6/AEBBgP6/AAAAwEBA/z9AwEDA/3+AQACAAED/P0DAf7+/gD//wIAAAL+/wUD/v4BAv//AgD+//8AAgH9/QABAP8CAf7/AAECAv7/AQEAAAEB/v4AAAEA//8AAAAAAQH//wEBAQEAAAAAAAAAAP//AAAA//8AAAABAAAAAAABAQEAAAAAAAAAAAD/AAMC19vX2j86+/3CyiAbLirU3N/eJCInIt/k2NkNDCsoCwja3+PlCQonIRMS8/Th5ertCQYbGBgWAQLw8Ojr7vH//w8MFRMQEAcF/Pvx9O/y9PX9/QUGDAsNCwgHAAH6+/f39vf7/AECBgUIBwcHAwP9/fr7+fv7/P/+AwIFBQYFBAMAAP3+/Pz8/P3+AAEDAgMCAwMCAgAA/v79/v////8BAAICAgIBAQD////+//7///8AAAECAgEBAQEB////AP/+//8AAAABAP8BAgEBAP8AAv/+AAEA/wD/AAEAAAAAAAAAAf//AAEA/wAAAAEA/wABAAAAAAD/AAD//wAAAAAAAAEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAA+/8CAAQBAQD7AAIABAH6/wAAAwAAAPv/AgAEAfz/AAACAAIB/P8BAQIA/f8AAAEAAgD9/wIA/wAAAP8AAQABAP4AAwD+AAEA/wABAP8AAAACAP4AAQAAAAIA/gAAAAEA/gAAAAAAAQD+/wAAAQAAAAAAAAABAP8AAAAAAAAAAAAAAAAA/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/AAAAAQEAAP/+AP4CAwAA/vwBAwEAAP///gEDAP///gACAP8BAP/+AAIA/wEAAAL//wEBAAAAAf/+AQABAP//AAABAAAA//8AAAEBAP//AAABAQAA//8AAAEA/wAAAAAAAAD/AAAAAQD/AQAAAAABAAAAAAAA/wAAAAAAAAD/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAQD/AAEAAAD/AAEA/wAAAAAAAAAAAP8AAQD/AAEAAAAAAAAAAAAAAAAAAQD/AAEAAAAAAAAA/wABAAAAAAAAAAAAAAAAAAAAAAABAP8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA==",lvl:"ycq7i4xgUkZJSElRUUlCPDk3NTMwSkFBOi0lKCMgHR4oIR0eGxcVFBMSGR0YFBUTExEPEDApJx8bGxITEA8OFhERCwoJCAgHBwoNCwsJCAcHBgYmJyMfGRAODQwLCg8NDQoGBQUEBAMpJh8UFQ4LBwYFUoVkQjIjGxgRDQoIEg0LCQcGBAQDGx8cEBAJCQUGBQMcGhUPEgoIBgcHBgoIBgUEAwMCAjTHvrBxe3NiWktGQ05JRUQ/OjY1MTNIQS46KigiIyAcISwlHxoYFxQUFBMXGBYTFBERDw4NIigcGRkWFBAQDg4WEgwOCQgHBwgGDQ4KCQgHBgYFBRsgHRMRDw8NCwoJDg4QCQcGBQUEBCglHhcPCwwGBgSCd1dEMCQdFxIODQ0RDgoKBwcFBAQdIhgTDgkJBQUECBYVEA0NCgoICAcICgkGBgUEBAMCxa/AjHZ7XU5WUEdLTUhCPz07NzMxOkk7NzQzKCMiIR8tISEdGxkYFRQTGRoXFhUUExIQECtAKycdGxsTEhEOFBARCw8JCAgHBwcNDAoJCQgIBgYFKx0iFBAQDA0KChEQDQ0JCAcGBQUTLB8YEw8LBwgFBHxsTTEoGhUPDAoJCgkIBwUFBQQDAygbGA4NCgUFBAQSGRMPDAsIBgYGBgUGBQMDAwICAgHEwbFOfXNsWVJHRE1LREI8OTk0MS9IPT46LSQoIyEcHicfHh8bGRYUFBIaGxUSEg8PDg0MHiMrHhkYFxMQEA4XDw8MCgkJCAcHCA0LCQgHBgUFBCMaIBgTEBAODQwKDg8NCgoHBwUGBSkkGxIUCwkGBAWBg19EOCshGBUQDQsQDgkJCAgGBQUdIBoREggIBAQEAxcYEQ8NDAsKCAkICwkIBgYGBAQCPszMi4x0X0lGSElIUEhGQEA6NzYxMEtAMTotKCQkIR0hLCYgGhgWFBQTFBsZFxcUExIRDw8qIyQdGRgTEhEMDRYSDg4ICQgGBwgNDgsKCggIBwYGJCQeExUPDQ0MCgoQEA8LCQcGBQQFKCUcFw4LBwgGBIaCUkAsJRwUEQ0KEA0LCAkHBQUEBBwgGBEOCAYIBQQHGBUUEA4KCAcGBgoLCAYGBAMDAgKuyaugRmRwXktQTUxQSUNAOzo3NTA5STw2MTAnJCIhHisfHxsZFhYVEhIYHBcUExEREA8NLywoKhkVEhISDw8UEBALDgkJCAcICA8LCQkHBwYGBQYuKB8WERANDQwJDAwNCQoIBgYFBBAvHxcUEA4IBQQEiHpVPSslGRQSDQsREA4KCAcFBAQEKxwYEA0KBwYGBRIdFhMQDAsJCAkICQsJBwcFBAMDAgA=",dur:20},{wave:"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",lvl:"oqRfSiofKicLBwMDLxoMBAIKTSccDge6pm9JMSM2HhkIBwJLSicUCwYpFgsFAQGmll47KBlCMSENCA0vDwkCASw0DgYDAcqreU41ITIbDAcFAyseCgQCAEwyFRAHBKKdXjskGioQCwYDJzQRBwMBTjcnFAoHuZxjRDEdMRgKBwQCVzwcFA0IKRQHAwKKqHpXNiUrQygXDgg4IhAFAgE0JA8GAgDGl21NLh0zGwsGBAItFggEAQNNIRYQB56gaE02JCkqDwsGAzcmEAUCAUw3HBQKBbmXWz8pHTEYCwcECEkzGw8IDikRBwMBp51tSzIeLEMqFg4IMyIJBQIBNBkKBQEBx3pfOy4bMRcLBgMWJxUHAwEgSyEWCwefnV9JKiAnLRcLBgMvHQkFAgFEMBwQCQ27iVE5IxcyGQcHAzFiMyAOCyscEQUBAcqRZ0IrHjY6FxQKBDsWCQMCASsYCQMBtMp/TjYjGDYaBwcDMB4RBgEBSjklFAoGn6BfSiofKikLCAQCMBgNBQEKTCccDge4q25KMSM2GhsJBgNPSScVDAYpFwwEAgCnkV47JxlEMiIOCA0xEAoCATMkDwcDAcitekwzITEeCwcEAycgDAQBAUsyFhEHBZ6WXjwkGioPCwYDKy4TCAIBTTYmFAoHvJ1lRjEdMhkKBgQCXUIlEgoHKxgGBAGJqXpXNCUqRicXDggwHhEFAgEzJhAHAgHImGpKLhwwHQsGAwIuFggEAQNMIRYRB5ihaE03JCkqDwsGAzgmEAUCAUo1HBQKBbmUW0EqHDAZCgYEB040Gg8IDykRBwMBp51tTDMfPEQrFg4IMx4JBQIAMxkLBQIBxXtfOi0cLxYKBQMXJhUIAwEgTCIWCwefnl5JKiAoLhcLBgM2HgkFAQBEMRwQCgy6hlE4IxcwGgcGBDJjMRcOCiwcEgUCAcyRaUMrHjk9GhYMBDUWBwMCASsYCQMBs8x/SzMlGjcaBgYDNiASBgEBSjklFAoHAA==",dur:15}];var ml={O:"M79.70-41.10L79.70-28.90Q79.70-18.60 74.70-11.70Q69.70-4.80 61.60-1.90Q53.50 1 42.50 1Q31.50 1 23.40-1.90Q15.30-4.80 10.30-11.70Q5.30-18.60 5.30-29.10L5.30-40.90Q5.30-56 15.65-63.50Q26-71 42.50-71Q59-71 69.35-63.50Q79.70-56 79.70-41.10M32.30-43L32.30-27Q32.30-22.90 35.05-20.70Q37.80-18.50 42.50-18.50Q47.20-18.50 49.95-20.75Q52.70-23 52.70-27.10L52.70-42.90Q52.70-47 49.95-49.25Q47.20-51.50 42.50-51.50Q37.80-51.50 35.05-49.30Q32.30-47.10 32.30-43",F:"M12.70-70L76.30-70Q77.40-70 78.20-69.20Q79-68.40 79-67.30L79-52.10Q79-51 78.20-50.20Q77.40-49.40 76.30-49.40L37-49.40L37-43L69.80-43Q70.90-43 71.70-42.20Q72.50-41.40 72.50-40.30L72.50-25.20Q72.50-24.10 71.70-23.30Q70.90-22.50 69.80-22.50L37-22.50L37-2.70Q37-1.60 36.20-0.80Q35.40 0 34.30 0L12.70 0Q11.60 0 10.80-0.80Q10-1.60 10-2.70L10-67.30Q10-68.40 10.80-69.20Q11.60-70 12.70-70",C:"M33.30-43L33.30-27Q33.30-22.90 36.05-20.70Q38.80-18.50 43.25-18.50Q47.70-18.50 49.70-19.90Q51.70-21.30 53.05-24Q54.40-26.70 56.60-26.70L78.20-26.70Q79.10-26.70 79.75-26.05Q80.40-25.40 80.40-24.50Q80.40-15.20 71.60-7.50Q67.20-3.70 59.90-1.35Q52.60 1 42.70 1Q32.80 1 24.65-2.05Q16.50-5.10 11.40-12.05Q6.30-19 6.30-29.10L6.30-40.90Q6.30-51 11.40-58Q21-71 43.50-71Q52.60-71 59.90-68.65Q67.20-66.30 71.60-62.50Q80.40-54.80 80.40-45.50Q80.40-44.60 79.75-43.95Q79.10-43.30 78.20-43.30L56.60-43.30Q54.40-43.30 53.05-46Q51.70-48.70 49.70-50.10Q47.70-51.50 43.25-51.50Q38.80-51.50 36.05-49.30Q33.30-47.10 33.30-43",U:"M69.15-6.30Q59.30 1 42.50 1Q25.70 1 15.85-6.30Q6-13.60 6-29.10L6-67.30Q6-68.40 6.80-69.20Q7.60-70 8.70-70L29.60-70Q30.70-70 31.50-69.20Q32.30-68.40 32.30-67.30L32.30-27.50Q32.30-23.40 35.05-21.20Q37.80-19 42.50-19Q47.20-19 49.95-21.20Q52.70-23.40 52.70-27.50L52.70-67.30Q52.70-68.40 53.50-69.20Q54.30-70 55.40-70L76.30-70Q77.40-70 78.20-69.20Q79-68.40 79-67.30L79-29.10Q79-13.60 69.15-6.30",T:"M8-70L77-70Q78.10-70 78.90-69.20Q79.70-68.40 79.70-67.30L79.70-51.20Q79.70-50.10 78.90-49.30Q78.10-48.50 77-48.50L55.50-48.50L55.50-2.70Q55.50-1.60 54.70-0.80Q53.90 0 52.80 0L32.20 0Q31.10 0 30.30-0.80Q29.50-1.60 29.50-2.70L29.50-48.50L8-48.50Q6.90-48.50 6.10-49.30Q5.30-50.10 5.30-51.20L5.30-67.30Q5.30-68.40 6.10-69.20Q6.90-70 8-70","*":"M33.50-35.70L24.60-42.10Q23.90-42.60 23.90-43.60Q23.90-44.60 24.60-45.30L31.60-52L23-52.80Q20.90-53 20.90-55Q20.90-55.20 21-55.70L23.70-65.50Q24.10-67.10 25.80-67.10Q26.30-67.10 26.90-66.80L35.20-63.50L33.50-71.50Q33.40-71.90 33.40-72.40Q33.40-72.90 34.05-73.60Q34.70-74.30 35.60-74.30L49.60-74.30Q50.50-74.30 51.15-73.65Q51.80-73 51.80-72.40Q51.80-71.80 51.70-71.40L50-63.50L58.30-66.80Q58.90-67.10 59.40-67.10Q61.10-67.10 61.50-65.50L64.10-55.70Q64.20-55.20 64.20-55Q64.20-53 62.20-52.80L53.50-52L60.50-45.40Q61.30-44.60 61.30-43.60Q61.30-42.60 60.50-42L51.70-35.70Q51.10-35.20 50-35.20Q48.90-35.20 48.30-36.50L42.60-45.40L36.90-36.50Q36.40-35.20 35.25-35.20Q34.10-35.20 33.50-35.70"};var je=[{id:"OC 01",by:"Mira",name:"Soft Relay",page:"#f7aaca",hot:"#e8491f",label:"#e8491f",on:"#1c0f14",eur:24,left:112,o:"Patient arpeggios and a kick you feel more than hear."},{id:"OC 02",by:"Hiss",name:"Tape Fog",page:"#a9c4b0",hot:"#6f1d3a",label:"#6f1d3a",on:"#f3e4d0",eur:22,left:37,o:"Dub chords left out in the rain. Play it late."},{id:"OC 03",by:"Oko",name:"Blue Wire",page:"#8dbdf2",hot:"#1d2fd0",label:"#ffd23f",on:"#14152e",eur:24,left:203,o:"One acid line, eight bars, no apologies."}],qg=400,Fh=i=>Uint8Array.from(atob(i),t=>t.charCodeAt(0)),we=0,Ke=Uh.map(i=>({dur:i.dur,wave:Float32Array.from(new Int8Array(Fh(i.wave).buffer),t=>t/127),lvl:Float32Array.from(Fh(i.lvl),t=>t/255)})),Gn=!1,Lo=()=>{},ye=window.__deck={ctx:null,src:null,sign:0,pos:0,rate:0,want:0,hold:!1,gain:null,open(){this.ctx||(this.ctx=new AudioContext,this.gain=this.ctx.createGain(),this.gain.gain.value=.75,this.gain.connect(this.ctx.destination))},cut(){return Ke[we]},feed(i){let t=this.cut();if(!this.ctx||!t.fwd||(this.src?.stop(),this.src=null,this.sign=i,!i))return;let e=this.ctx.createBufferSource();e.buffer=i>0?t.fwd:t.back,e.loop=!0,e.connect(this.gain);let n=(this.pos%t.dur+t.dur)%t.dur;e.start(0,i>0?n:t.dur-n),e.playbackRate.value=Math.max(.01,Math.abs(this.rate)),this.src=e},step(i){let t=this.cut();if(this.rate=yi(this.rate,this.want,this.hold?30:7,i),!this.hold&&Math.abs(this.rate-this.want)<.003&&(this.rate=this.want),this.pos+=this.rate*i,!t.fwd||!this.ctx)return;let e=Math.abs(this.rate)<.02?0:Math.sign(this.rate);e!=this.sign?this.feed(e):this.src&&this.src.playbackRate.setTargetAtTime(Math.abs(this.rate),this.ctx.currentTime,.01)},level(){let i=this.cut();return!i||Math.abs(this.rate)<.05?0:i.lvl[(this.pos%i.dur+i.dur)%i.dur*50|0]||0}};async function gl(i=!Gn){ye.open(),ye.ctx.resume(),Ke[we].fwd||(ge(".now").classList.add("wait"),await Qh(we),ge(".now").classList.remove("wait")),Gn=i,ye.want=i?1:0,vl()}var Nh=[],Qh=i=>Nh[i]??=(async()=>{ye.open();let t=Ke[i],e=await ye.ctx.decodeAudioData(await(await fetch(`oc${i+1}.mp3`)).arrayBuffer()),n=e.sampleRate,s=Math.round(t.dur*n),r=Math.round(.15*n);for(let[a,o]of[["back",1],["fwd",0]]){let A=ye.ctx.createBuffer(2,s,n);for(let l=0;l<2;l++){let c=e.getChannelData(l).subarray(r,r+s);A.copyToChannel(o?c.slice().reverse():c,l)}t[a]=A}})().catch(t=>{Nh[i]=null,console.warn("no sound",t)});async function zh(i,t=!0){i!=we&&(we=i,ye.src?.stop(),ye.src=null,ye.sign=0,ye.pos=0,Lo("swap"),Lo("wave")),vl(),ye.open(),ye.ctx.resume(),await Qh(i),we==i&&t&&gl(!0)}function Jg(){let i=ge(".dive"),t=ge(".stage",i),e=new Po({canvas:ge("canvas",t),antialias:!0,powerPreference:"high-performance"}),n=new te(je[0].page),s=new te(je[0].hot),r=n.clone(),a=s.clone();e.shadowMap.enabled=!0,e.shadowMap.type=Ri;let o=new As,A=new Ne(26,1,.02,60);o.background=n,o.add(new gs("#ffffff","#e9a5bd",1.7));let l=new vs("#fff2e2",3.2);l.position.set(-5,8,3),l.castShadow=!0,l.shadow.mapSize.set(2048,2048),Object.assign(l.shadow.camera,{left:-6,right:6,top:6,bottom:-6,near:1,far:22}),l.shadow.radius=2,l.shadow.bias=-8e-4,o.add(l);let c=(mt,rt=.5,Mt=0)=>new di({color:mt,roughness:rt,metalness:Mt}),h=(mt,rt,Mt=0,wt=0,St=0,Ht=o)=>{let ie=new He(mt,rt);return ie.position.set(Mt,wt,St),ie.castShadow=ie.receiveShadow=!0,Ht.add(ie),ie},u=h(new fi(60,60),new ms({opacity:.24}),0,-.62);u.rotation.x=-Math.PI/2,u.castShadow=!1;let f=c("#f0cfae",.7);h(new Cr(8.6,.56,7.1,5,.16),f,.75,-.33,0);let g=h(new sn(3.12,3.12,.12,120),c("#c9c2bd",.3,.8),0,0,0),x=new We;o.add(x);let p=.085,d=new an({uniforms:{page:{value:n},spin:{value:0},lift:{value:0}},vertexShader:"varying vec3 p,w;void main(){p=position;vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:`uniform vec3 page;uniform float spin;varying vec3 p,w;void main(){float r=length(p.xz);vec2 d=w.xz/max(length(w.xz),1e-4);vec3 t=vec3(-d.y,0.,d.x);vec3 v=normalize(cameraPosition-w);vec3 l1=normalize(vec3(-.8,.75,-.5)),l2=normalize(vec3(.55,.6,.9));vec3 h1=normalize(v+l1),h2=normalize(v+l2);
  float s1=pow(max(0.,1.-abs(dot(h1,t))),42.),s2=pow(max(0.,1.-abs(dot(h2,t))),60.);float f=fwidth(r)*70.;float g=mix(.5+.5*sin(r*440.),.5,smoothstep(.5,2.5,f*3.));float a=atan(p.z,p.x);float band=.82+.18*sin(r*31.+sin(r*7.)*2.)+.06*sin(a*3.+r*9.);
  float gap=smoothstep(.012,.0,abs(r-1.92))+smoothstep(.012,.0,abs(r-2.4));vec3 c=vec3(.018,.014,.02)+page*(s1*.62+s2*.34)*(.55+.75*g)*band*(1.-gap*.7)+gap*.02;c+=vec3(.02)*g;gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
  }`});d.depthWrite=!0;let S=new sn(3,3,.035,160);S.translate(0,p,0);let C=h(S,d,0,0,0,x);C.receiveShadow=!1;let y=h(new hs(2.98,120),new ms({opacity:.6}),0,p+.02,0,x);y.rotation.x=-Math.PI/2,y.castShadow=!1;let B=je.map(mt=>{let rt=new Pi(dl(1024,1024,(Mt,wt)=>{Mt.fillStyle=mt.label,Mt.fillRect(0,0,wt,wt),Mt.fillStyle=mt.on,Mt.textAlign="center",Mt.font="400 54px Mono",Mt.fillText(mt.name.toUpperCase(),512,800),Mt.font="600 40px Ins",Mt.fillText(mt.by+", side A, 33 rpm",512,860),Mt.font="400 86px Mono",Mt.fillText(mt.id,512,290),Mt.beginPath(),Mt.arc(512,512,26,0,7),Mt.fill()}));return rt.colorSpace=Ie,rt.anisotropy=8,rt}),E=new di({map:B[0],roughness:.75}),m=h(new hs(1.02,96),E,0,p+.024,0,x);m.rotation.x=-Math.PI/2,m.castShadow=!1,h(new sn(.035,.035,.3,16),c("#eee",.2,1),0,.2,0);let M=c("#fff1dc",.55),z=c(je[0].hot,.55),I=new We;x.add(I);let V=new Ro,j={};for(let mt in ml){let rt=V.parse(`<svg xmlns="http://www.w3.org/2000/svg"><path d="${ml[mt]}"/></svg>`).paths[0],Mt=new ar(rt.toShapes(!0),{depth:26,bevelEnabled:!0,bevelSize:1.4,bevelThickness:1.6,bevelSegments:3,curveSegments:10});Mt.computeBoundingBox();let wt=Mt.boundingBox;Mt.translate(-(wt.min.x+wt.max.x)/2,-wt.max.y,-13),Mt.scale(.0128,-.0128,.0128),Mt.computeVertexNormals(),j[mt]=Mt}for(let mt of Object.values(j)){let rt=mt.attributes.position;for(let Mt=0;Mt<rt.count;Mt+=3)for(let wt of Object.values(mt.attributes)){let St=wt.itemSize;for(let Ht=0;Ht<St;Ht++){let ie=wt.array[(Mt+1)*St+Ht];wt.array[(Mt+1)*St+Ht]=wt.array[(Mt+2)*St+Ht],wt.array[(Mt+2)*St+Ht]=ie}}mt.computeVertexNormals()}let L=1.42,K=[..."OFFCUT*"].map((mt,rt)=>{let Mt=new We;Mt.rotation.y=(rt-2.5)*(Math.PI*2/7),I.add(Mt);let wt=h(j[mt],[M,z],0,p+.02,L,Mt);return mt=="*"&&(wt.position.y+=.2),wt.userData={y:wt.position.y,j:0,v:0},wt}),q=Ve(4.05,0,-2.35),st=c("#e9e4df",.22,.95),Z=c("#1a1417",.45);h(new sn(.62,.66,.2,48),Z,q.x,.03,q.z),h(new sn(.2,.24,.75,32),st,q.x,.38,q.z);let tt=new We;tt.position.set(q.x,.72,q.z),o.add(tt);let H=4.35;h(new or(new ds([Ve(0,0,-1),Ve(0,0,0),Ve(0,0,2.2),Ve(-.12,-.02,3.5),Ve(-.02,-.12,H-.28)]),60,.052,14),st,0,0,0,tt);let At=h(new sn(.27,.27,.5,32),Z,0,0,-.95,tt);At.rotation.x=Math.PI/2;let vt=new We;vt.position.set(0,-.17,H-.1),tt.add(vt);let Lt=h(new Cr(.24,.16,.5,3,.04),z,0,-.05,0,vt),Xt=h(new us(.022,.12,10),st,0,-.2,.16,vt);Xt.rotation.x=Math.PI;let ot=h(new sn(.3,.3,.1,40),z,4.3,-.01,2.75),Et=new As,Pt=new Ne(58,1,.05,160),zt=128,w=80,R=new Float32Array(zt*w*4),T=new cs(R,zt,w,ln,Je);T.minFilter=T.magFilter=_e,T.needsUpdate=!0;let N={wave:{value:T},len:{value:8e3},head:{value:0},lap:{value:720},page:{value:n},hot:{value:s},dive:{value:0},lvl:{value:0},amp:{value:0}},ut=".62",ft=6,P=Br?150:260,O=Br?420:760,F=new fi(1,1,P,O),X=`uniform sampler2D wave;uniform float len,head,lap,amp;const float W=5.2;
 vec2 raw(float i){i=mod(i,len);float y=floor(i/${zt}.);return texelFetch(wave,ivec2(int(i-y*${zt}.),int(y)),0).rg;}
 vec2 snd(float s){float i=floor(s),f=s-i;vec2 a=raw(i-1.),b=raw(i),c=raw(i+1.),d=raw(i+2.);return (a*pow(1.-f,3.)+b*(4.-6.*f*f+3.*f*f*f)+c*(1.+3.*f+3.*f*f-3.*f*f*f)+d*f*f*f)/6.;}
 // \u0441\u0442\u0435\u043D\u043A\u0438 \u043A\u0430\u043D\u0430\u0432\u043A\u0438: \u043B\u0435\u0432\u0430\u044F \u2014 \u043B\u0435\u0432\u044B\u0439 \u043A\u0430\u043D\u0430\u043B, \u043F\u0440\u0430\u0432\u0430\u044F \u2014 \u043F\u0440\u0430\u0432\u044B\u0439
 vec3 cutAt(float x,float ahead){float k=floor(x/W+.5);float s=head+ahead*${ut}+k*lap;vec2 m=snd(s);m=sign(m)*pow(abs(m),vec2(.7))*amp;float c=k*W+(m.x+m.y)*.55;float d=1.9+(m.x-m.y)*.35;float u=x-c;float y=max(-d,-(d+.25)+abs(u)*1.28);y=min(y,0.);return vec3(y,u,k);}`,Y=new He(F,new an({uniforms:N,vertexShader:X+`varying vec3 w;varying vec3 q;varying float far;void main(){float x=(uv.x-.5)*46.;x=sign(x)*pow(abs(x)/23.,1.35)*23.;float z=pow(uv.y,1.7)*118.-${ft}.;q=cutAt(x,z);w=vec3(x,q.x,-z);vec4 v=viewMatrix*vec4(w,1.);far=-v.z;gl_Position=projectionMatrix*v;}`,fragmentShader:`uniform vec3 page,hot;uniform float lvl,dive;varying vec3 w,q;varying float far;void main(){vec3 n=normalize(cross(dFdx(w),dFdy(w)));if(n.y<0.)n=-n;vec3 v=normalize(cameraPosition-w);float sky=max(n.y,0.);vec3 l=normalize(vec3(-.5,.75,-.65));float s=pow(max(dot(reflect(-l,n),v),0.),22.);float rim=pow(1.-max(dot(n,v),0.),3.);
  vec3 c=vec3(.014,.008,.016)+page*(.02+.12*pow(max(dot(n,l),0.),2.))*sky;c+=page*s*.8;c+=page*rim*.16;float side=step(0.,q.y);float deep=smoothstep(-.3,-1.9,w.y);
  float tip=exp(-pow((w.z+15.)*.16,2.));float mine=1.-step(.5,abs(q.z));c+=hot*deep*mine*(tip*(1.1+lvl*2.2)+.1);float ln=smoothstep(.93,1.,fract(w.y*3.2))*step(w.y,-.05);c*=1.-ln*.35;
  float land=smoothstep(-.03,0.,w.y);c=mix(c,page*.62,land*.8);c=mix(c,page,1.-exp(-pow(max(far-16.,0.)*.0145,2.4)));c*=dive;gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
  }`}));Y.frustumCulled=!1,Et.add(Y),Et.background=n.clone();let it=new We;Et.add(it);{let mt=new us(1.15,2.5,4,1);mt.rotateX(Math.PI),mt.rotateY(Math.PI/4);let rt=new di({color:"#fff6ea",roughness:.08,metalness:.1,flatShading:!0,emissive:s,emissiveIntensity:.08}),Mt=new He(mt,rt);Mt.position.y=1.25,it.add(Mt);let wt=new He(new sn(.5,.95,34,4,1),new di({color:"#cfc6c0",roughness:.25,metalness:.9,flatShading:!0}));wt.rotation.y=Math.PI/4,wt.position.y=19.4,it.add(wt),it.userData.m=rt}Et.add(new gs("#ffffff","#40202c",1.1));let dt=new vs("#ffffff",4.5);dt.position.set(-7,5,5),Et.add(dt);let k=mt=>Math.sign(mt)*Math.pow(Math.abs(mt),.7),Q=(mt,rt)=>{let Mt=Ke[we];if(!Mt)return 0;let wt=Mt.wave.length/2,St=Math.floor(mt),Ht=mt-St,ie=be=>Mt.wave[((St+be)%wt+wt)%wt*2+rt];return k((ie(-1)*(1-Ht)**3+ie(0)*(4-6*Ht*Ht+3*Ht**3)+ie(1)*(1+3*Ht+3*Ht*Ht-3*Ht**3)+ie(2)*Ht**3)/6)},ht=1,U=0;Lo=mt=>{let rt=je[we];if(r.set(rt.page),a.set(rt.hot),mt=="swap"&&(ht=0,U=0),Ke[we]){let Mt=Ke[we],wt=Mt.wave.length/2;R.fill(0);for(let St=0;St<Math.min(wt,zt*w);St++)R[St*4]=Mt.wave[St*2],R[St*4+1]=Mt.wave[St*2+1];N.len.value=Math.min(wt,zt*w),N.lap.value=60/33.33*qg,T.needsUpdate=!0}};let ee=Lh(fl(".chapter",t)),Ot=Hn?pl(i,t):0,ne=0,yt=0,$t=null,Wt=0,Jt=0,b=0,v=0,J=0,xt=0,pt=Hn?1:0,Ct=0,Bt=0,lt=new gt,ct=new fr,Tt=new en(Ve(0,1,0),-p),Qt=Ve(),D=Ve(),at=Ve(),_t=Ve(),bt=mt=>{let rt=t.getBoundingClientRect();if(lt.set((mt.clientX-rt.left)/rt.width*2-1,1-(mt.clientY-rt.top)/rt.height*2),ct.setFromCamera(lt,A),!ct.ray.intersectPlane(Tt,Qt))return null;let Mt=Math.hypot(Qt.x,Qt.z);return Mt<3.1&&Mt>.2?Math.atan2(Qt.x,Qt.z):null};t.addEventListener("pointerdown",mt=>{if(mt.target.closest("button,a")||Ot>.3)return;let rt=bt(mt);rt!=null&&($t={a:rt,t:performance.now(),v:0},ye.hold=!0,t.classList.add("held"))}),t.addEventListener("pointermove",mt=>{if(mt.pointerType=="mouse"&&(Wt=mt.clientX/innerWidth-.5,Jt=mt.clientY/innerHeight-.5),!$t)return;let rt=bt(mt);if(rt==null)return;let Mt=rt-$t.a;Mt=Math.atan2(Math.sin(Mt),Math.cos(Mt));let wt=performance.now();ne+=Mt,ye.pos+=0,$t.v=-Mt/Math.max(8,wt-$t.t)*1e3/3.49,$t.a=rt,$t.t=wt,ye.want=Tr($t.v,-4,4)});let It=()=>{$t&&($t=null,ye.hold=!1,ye.want=Gn?1:0,t.classList.remove("held"))};for(let mt of["pointerup","pointercancel"])addEventListener(mt,It);function Ut(mt){let rt=pl(i,t),Mt=Ot;Ot=Hn?rt:yi(Ot,rt,5,mt),Hn||(pt=Math.min(1,pt+mt/1.5),Ct+=mt),b=yi(b,Wt,4,mt),v=yi(v,Jt,4,mt),n.lerp(r,1-Math.exp(-6*mt)),s.lerp(a,1-Math.exp(-6*mt)),z.color.copy(s),Et.background.copy(n),$t&&performance.now()-$t.t>60&&(ye.want=0),ye.step(mt),$t||(ne-=(ye.rate*3.49+(Gn||Hn?0:.12))*mt);let wt=ye.level();if(J=Math.max(wt,J*Math.exp(-9*mt)),U=yi(U,Ke[we]?1:0,2.5,mt),N.amp.value=U,N.lvl.value=J,Ot>.36&&Ot<.86){let Ht=Ge(.36,.382,Ot)*(1-Ge(.84,.86,Ot));Bt+=(Ot-Mt)*900+(Math.abs(ye.rate)>.02?ye.rate*20:5)*mt,N.head.value=(Bt%N.len.value+N.len.value)%N.len.value,N.dive.value=1;let ie=Ze=>N.head.value+Ze*+ut,be=Ze=>(Q(ie(Ze),0)+Q(ie(Ze),1))*.55*U,Sn=Ze=>-1.9-(Q(ie(Ze),0)-Q(ie(Ze),1))*.35*U;it.position.set(yi(it.position.x,be(15),60,mt),Sn(15)+.2,-15),it.rotation.z=-it.position.x*.05;let cn=Ge(.52,.62,Ot)*(1-Ge(.7,.8,Ot));D.set(kn(be(2)*.4,-4.6,cn)+b*1.5,kn(1.15,4.4,cn)-v*.8+Math.sin(Ct*.7)*.05,kn(2,-1,cn)),Pt.position.lerp(D,Hn?1:1-Math.exp(-8*mt)),at.set(kn(be(20)*.5,1.5,cn),kn(-.6,-2.2,cn),-22),Pt.lookAt(at),Pt.rotation.z+=-b*.08,e.render(Et,Pt),t.style.setProperty("--dim",1-Ht)}else{if(ht<1){let Vn=ht;ht=Hn?1:Math.min(1,ht+mt*1.5),(Vn<.5&&ht>=.5||Hn)&&(E.map=B[we],E.needsUpdate=!0)}let Ht=Math.sin(ht*Math.PI);x.position.y=Ht*2.4,x.rotation.set(Ht*.5,ne,ht<1?Ge(0,1,ht)*Math.PI*2:0,"ZXY"),g.rotation.y=ne;let ie=Ge(.06,.2,Ot)+Ge(.86,.95,Ot)*0;K.forEach((Vn,si)=>{let bn=Vn.userData,Is=Ge(0,.5,pt*1.6-si*.09);bn.v+=((J>.3?J*(si%2?.26:.4):0)-bn.j)*140*mt-bn.v*13*mt,bn.j+=bn.v*mt,Vn.position.y=bn.y+Math.max(0,bn.j)+(1-Is)*3,Vn.scale.set(1,1+bn.j*.25,1).multiplyScalar(Math.max(.001,1-ie)),Vn.visible=Is>0&&ie<.99});let be=(Gn||Ot>.1)&&ht==1?1:0;xt=yi(xt,be,3,mt);let Sn=Ke[we],cn=kn(2.86,2.05,Sn?(ye.pos%Sn.dur+Sn.dur)%Sn.dur/Sn.dur:0),Ze=Math.hypot(q.x,q.z),Pr=Tr((H*H+Ze*Ze-cn*cn)/(2*H*Ze),-1,1),Bs=Math.atan2(-q.x,-q.z);tt.rotation.set(kn(-.06,.043,Ge(.75,1,xt)),kn(Bs+Math.PI*2+.86-Math.PI*2,Bs+Math.acos(Pr),Ge(0,.8,xt)),0,"YXZ"),tt.updateMatrixWorld(),Xt.getWorldPosition(_t);let hn=Ge(.12,.36,Ot)*(1-Ge(.86,1,Ot)),un=A.aspect<.9,Qi=un?21:kn(11.2,11.2,hn)*Math.max(1,1.55/A.aspect),Ts=(un?0:-.12)+b*.35+yt,ii=(un?.82:.62)-v*.25;D.set(Math.sin(Ts)*Math.cos(ii)*Qi+(un?.2:.6),Math.sin(ii)*Qi,Math.cos(Ts)*Math.cos(ii)*Qi),at.set(un?.35:.55,un?-.5:-.15,un?.6:.25);let Ps=hn*hn*(3-2*hn);D.lerp(un?Ve(_t.x-.75,p+.3,_t.z+1.15):Ve(_t.x-.7,p+.2,_t.z+.62),Math.pow(Ps,.45)),at.lerp(Ve(_t.x,p+.1,_t.z),Math.pow(Ps,.4)),Ot>.3&&Ot<.5||Ot>.8,A.position.copy(D),A.lookAt(at),e.render(o,A),t.style.setProperty("--dim",Ge(.338,.36,Ot)*(1-Ge(.86,.88,Ot)))}ee(Ot<.1?0:Ot<.36?1:Ot<.5?2:Ot<.66?3:Ot<.86?4:0),ge(".bar").style.setProperty("--at",Ke[we]?(ye.pos%Ke[we].dur+Ke[we].dur)%Ke[we].dur/Ke[we].dur:0)}Lo("wave"),Rh(t,e,(mt,rt)=>{for(let Mt of[A,Pt])Mt.aspect=mt/rt,Mt.updateProjectionMatrix();Pt.fov=mt<rt?74:58,Pt.updateProjectionMatrix()},Ut,1.5)}function vl(){let i=je[we],t=document.documentElement.style;t.setProperty("--page",i.page),t.setProperty("--hot",i.hot),ge(".now b").textContent=i.name,ge(".now small").textContent=i.by,ge(".play").ariaLabel=Gn?"Pause":"Play",ge(".play").classList.toggle("on",Gn),fl("[data-rec]").forEach(e=>{let n=+e.dataset.rec==we;e.setAttribute("aria-pressed",e.classList.contains("listen")?n&&Gn:n),e.classList.contains("listen")&&(e.textContent=n&&Gn?"Pause":"Listen")})}ge(".play").onclick=()=>gl();ge(".picks").append(...je.map((i,t)=>{let e=document.createElement("button");return e.type="button",e.dataset.rec=t,e.style.cssText=`--c:${i.label};--p:${i.page}`,e.ariaLabel=`Play ${i.by}, ${i.name}`,e.innerHTML="<i></i>",e.onclick=()=>zh(t),e}));function Kg(i){let t=Ke[i],e=je[i],n=ge(`#cover${i}`),s=n.getContext("2d"),r=n.width;s.fillStyle=e.page,s.fillRect(0,0,r,r),s.strokeStyle=e.on=="#f3e4d0"?"#3a0d1e":e.on;let a=t.wave.length/2,o=[26,15,38][i],A=r*.07,l=r*.62;s.lineWidth=[5.5,11,3.6][i],s.beginPath();let c=o*420;for(let h=0;h<c;h++){let u=h/c,f=u*o*Math.PI*2,g=Math.floor(u*a),x=(l-A)/o,p=(t.wave[g*2]+t.wave[g*2+1])*x*.95,d=A+(l-A)*u+p;s.lineTo(r*[.5,.74,.3][i]+Math.cos(f)*d,r*[.5,.66,.36][i]+Math.sin(f)*d)}s.stroke(),s.fillStyle=e.hot,s.beginPath(),s.arc(r*[.5,.74,.3][i],r*[.5,.66,.36][i],r*.062,0,7),s.fill()}var Uo={};ge(".shelf").append(...je.map((i,t)=>{let e=document.createElement("article");return e.style.cssText=`--p:${i.page};--h:${i.hot}`,e.innerHTML=`<div class="sleeve"><i style="--c:${i.label}"></i><canvas id="cover${t}" width="900" height="900" role="img" aria-label="Cover of ${i.name}: its own waveform wound into a spiral"></canvas></div><h3>${i.name}</h3><p class="by">${i.by}</p><p>${i.o}</p><p class="left">${i.left} of 300 left</p><div class="row"><b>\u20AC${i.eur}</b><button type="button" class="listen" data-rec="${t}">Listen</button><button type="button" class="buy">Add to bag</button></div>`,ge(".listen",e).onclick=()=>we==t&&Gn?gl(!1):zh(t),ge(".buy",e).onclick=()=>{Uo[t]=(Uo[t]||0)+1,xl(),ge(".bag").scrollIntoView({block:"nearest",behavior:Hn?"auto":"smooth"})},e}));function xl(){let i=Object.entries(Uo).filter(([,s])=>s),t=i.reduce((s,[,r])=>s+r,0),e=i.reduce((s,[r,a])=>s+a*je[r].eur,0),n=t?t>=3?0:6:0;ge(".bag").classList.toggle("empty",!t),ge(".bag ul").replaceChildren(...i.map(([s,r])=>{let a=document.createElement("li");return a.innerHTML=`<span>${r} \xD7 ${je[s].name}</span><b>\u20AC${r*je[s].eur}</b><button type="button" aria-label="Remove one ${je[s].name}">Remove</button>`,ge("button",a).onclick=()=>{Uo[s]--,xl()},a})),ge(".post").textContent=n?`Shipping in the EU \u20AC${n}. Free from three records.`:"Shipping in the EU is on us.",ge(".total").textContent="\u20AC"+(e+n),ge("#odp").textContent=""}xl();ge(".checkout").onclick=()=>ge("#odp").textContent="This is a demo, so nothing was charged.";vl();var Oh=()=>{if(Dh()){document.documentElement.classList.add("gl");try{Jg()}catch(i){document.documentElement.classList.remove("gl"),console.warn("no 3D",i)}}je.forEach((i,t)=>Kg(t))};Promise.all([document.fonts.load("400 50px Mono","OFFCUT"),document.fonts.load("600 40px Ins","side")]).then(Oh,Oh);
