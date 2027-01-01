var THREE=(()=>{var Xo=Object.defineProperty;var Gu=Object.getOwnPropertyDescriptor;var Vu=Object.getOwnPropertyNames;var Hu=Object.prototype.hasOwnProperty;var Wu=(i,t)=>{for(var e in t)Xo(i,e,{get:t[e],enumerable:!0})},Xu=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Vu(t))!Hu.call(i,s)&&s!==e&&Xo(i,s,{get:()=>t[s],enumerable:!(n=Gu(t,s))||n.enumerable});return i};var qu=i=>Xu(Xo({},"__esModule",{value:!0}),i);var l0={};Wu(l0,{ACESFilmicToneMapping:()=>_r,AdditiveBlending:()=>gr,AgXToneMapping:()=>xr,AmbientLight:()=>mr,BackSide:()=>Pe,BoxGeometry:()=>qn,BufferAttribute:()=>Ge,BufferGeometry:()=>ye,CanvasTexture:()=>zs,CapsuleGeometry:()=>Vs,CatmullRomCurve3:()=>Ki,CircleGeometry:()=>Hs,Color:()=>Gt,ConeGeometry:()=>Ws,CylinderGeometry:()=>Ji,DataTexture:()=>ci,DirectionalLight:()=>pr,DoubleSide:()=>tn,Euler:()=>hn,ExtrudeGeometry:()=>Qs,Float32BufferAttribute:()=>Vt,Fog:()=>Is,FrontSide:()=>Tn,Group:()=>Dn,HemisphereLight:()=>cr,IcosahedronGeometry:()=>js,InstancedMesh:()=>Os,LatheGeometry:()=>tr,LinearFilter:()=>Ce,MathUtils:()=>nc,Matrix4:()=>oe,Mesh:()=>Ve,MeshBasicMaterial:()=>Zi,MeshPhysicalMaterial:()=>ar,MeshStandardMaterial:()=>ji,MeshToonMaterial:()=>or,NearestFilter:()=>ge,NeutralToneMapping:()=>vr,NoToneMapping:()=>en,PCFShadowMap:()=>mi,PCFSoftShadowMap:()=>Ja,Path:()=>ui,PerspectiveCamera:()=>Re,PlaneGeometry:()=>pi,PointLight:()=>dr,QuadraticBezierCurve3:()=>hi,Quaternion:()=>je,RedFormat:()=>ss,RepeatWrapping:()=>Gi,RingGeometry:()=>er,SRGBColorSpace:()=>ze,Scene:()=>Ps,Shape:()=>di,ShapeGeometry:()=>nr,SphereGeometry:()=>ir,SpotLight:()=>ur,Sprite:()=>Us,SpriteMaterial:()=>Yi,TorusGeometry:()=>sr,TubeGeometry:()=>rr,VSMShadowMap:()=>Kn,Vector2:()=>tt,Vector3:()=>P,WebGLRenderer:()=>ko});/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var ph=0,Il=1,mh=2;var mi=1,Ja=2,Kn=3,Tn=0,Pe=1,tn=2,gi=0,ns=1,gr=2,Pl=3,Ll=4,gh=5;var _i=100,_h=101,xh=102,vh=103,yh=104,Mh=200,Sh=201,bh=202,Th=203,Dl=204,Nl=205,Ah=206,Eh=207,wh=208,Rh=209,Ch=210,Ih=211,Ph=212,Lh=213,Dh=214,pa=0,ma=1,ga=2,ki=3,_a=4,xa=5,va=6,ya=7,Ul=0,Nh=1,Uh=2,en=0,Fl=1,Ol=2,Bl=3,_r=4,zl=5,xr=6,vr=7;var kl=300,Fn=301,Qn=302,yr=303,Mr=304,Gi=1e3,_n=1001,Ma=1002,ge=1003,$a=1004;var Gl=1005;var Ce=1006,Fh=1007;var xi=1008;var He=1009,Vl=1010,Hl=1011,is=1012,Ka=1013,un=1014,Je=1015,dn=1016,Qa=1017,ja=1018,vi=1020,Wl=35902,Xl=35899,ql=1021,Yl=1022,fn=1023,vn=1026,An=1027,ss=1028,to=1029,jn=1030,eo=1031;var no=1033,Sr=33776,br=33777,Tr=33778,Ar=33779,io=35840,so=35841,ro=35842,ao=35843,oo=36196,lo=37492,co=37496,ho=37488,uo=37489,Er=37490,fo=37491,po=37808,mo=37809,go=37810,_o=37811,xo=37812,vo=37813,yo=37814,Mo=37815,So=37816,bo=37817,To=37818,Ao=37819,Eo=37820,wo=37821,Ro=36492,Co=36494,Io=36495,Po=36283,Lo=36284,wr=36285,Do=36286;var bs=2300,Sa=2301,da=2302,xl=2303,vl=2400,yl=2401,Ml=2402;var Oh=3200;var Rr=0,Bh=1,On="",ze="srgb",Ts="srgb-linear",As="linear",le="srgb";var fa=7680;var zh=519,kh=512,Gh=513,Vh=514,Zl=515,Hh=516,Wh=517,Jl=518,$l=519,Kl=35044;var Ql="300 es",Ke=2e3,Vi=2001;function Yu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Zu={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Zu.Float16Array=Float16Array);function Ju(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Es(i){return document.createElementNS(""+"ht"+"tp:"+"//www.w3.org/1999/xhtml"+"",i)}function Xh(){let i=Es("canvas");return i.style.display="block",i}var Ic={},Hi=null;function ws(...i){let t="THREE."+i.shift();Hi?Hi("log",t,...i):console.log(t,...i)}function qh(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ot(...i){i=qh(i);let t="THREE."+i.shift();if(Hi)Hi("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ft(...i){i=qh(i);let t="THREE."+i.shift();if(Hi)Hi("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Qe(...i){let t=i.join(" ");t in Ic||(Ic[t]=!0,Ot(...i))}function Yh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Zh={[pa]:pa,[ga]:va,[_a]:_a,[ki]:xa,[ma]:ma,[va]:ga,[ya]:ya,[xa]:ki},yn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ne=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Pc=1234567,vs=Math.PI/180,li=180/Math.PI;function Bn(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ne[i&255]+Ne[i>>8&255]+Ne[i>>16&255]+Ne[i>>24&255]+"-"+Ne[t&255]+Ne[t>>8&255]+"-"+Ne[t>>16&15|64]+Ne[t>>24&255]+"-"+Ne[e&63|128]+Ne[e>>8&255]+"-"+Ne[e>>16&255]+Ne[e>>24&255]+Ne[n&255]+Ne[n>>8&255]+Ne[n>>16&255]+Ne[n>>24&255]).toLowerCase()}function Yt(i,t,e){return Math.max(t,Math.min(e,i))}function jl(i,t){return(i%t+t)%t}function $u(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Ku(i,t,e){return i!==t?(e-i)/(t-i):0}function ys(i,t,e){return(1-e)*i+e*t}function Qu(i,t,e,n){return ys(i,t,1-Math.exp(-e*n))}function ju(i,t=1){return t-Math.abs(jl(i,t*2)-t)}function td(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function ed(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function nd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function id(i,t){return i+Math.random()*(t-i)}function sd(i){return i*(.5-Math.random())}function rd(i){i!==void 0&&(Pc=i);let t=Pc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ad(i){return i*vs}function od(i){return i*li}function ld(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function cd(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Cr(i){return Math.pow(2,Math.floor(Math.log2(i)))}function hd(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),d=r((t-n)/2),u=a((t-n)/2),f=r((n-t)/2),_=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*d,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*d,o*c);break;case"ZXZ":i.set(l*d,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*_,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*_,o*c);break;case"ZYZ":i.set(l*_,l*f,o*h,o*c);break;default:Ot("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function No(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function tc(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=No(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function ec(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=No(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var nc={DEG2RAD:vs,RAD2DEG:li,generateUUID:Bn,clamp:Yt,euclideanModulo:jl,mapLinear:$u,inverseLerp:Ku,lerp:ys,damp:Qu,pingpong:ju,smoothstep:td,smootherstep:ed,randInt:nd,randFloat:id,randFloatSpread:sd,seededRandom:rd,degToRad:ad,radToDeg:od,isPowerOfTwo:ld,ceilPowerOfTwo:cd,floorPowerOfTwo:Cr,setQuaternionFromProperEuler:hd,normalize:ec,denormalize:tc},tt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Yt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},je=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],_=r[a+2],S=r[a+3];if(d!==S||l!==u||c!==f||h!==_){let p=l*u+c*f+h*_+d*S;p<0&&(u=-u,f=-f,_=-_,S=-S,p=-p);let m=1-o;if(p<.9995){let x=Math.acos(p),A=Math.sin(x);m=Math.sin(m*x)/A,o=Math.sin(o*x)/A,l=l*m+u*o,c=c*m+f*o,h=h*m+_*o,d=d*m+S*o}else{l=l*m+u*o,c=c*m+f*o,h=h*m+_*o,d=d*m+S*o;let x=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=x,c*=x,h*=x,d*=x}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],_=r[a+3];return t[e]=o*_+h*d+l*f-c*u,t[e+1]=l*_+h*u+c*d-o*f,t[e+2]=c*_+h*f+o*u-l*d,t[e+3]=h*_-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),f=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*_,this._y=c*f*d-u*h*_,this._z=c*h*_+u*f*d,this._w=c*h*d-u*f*_;break;case"YXZ":this._x=u*h*d+c*f*_,this._y=c*f*d-u*h*_,this._z=c*h*_-u*f*d,this._w=c*h*d+u*f*_;break;case"ZXY":this._x=u*h*d-c*f*_,this._y=c*f*d+u*h*_,this._z=c*h*_+u*f*d,this._w=c*h*d-u*f*_;break;case"ZYX":this._x=u*h*d-c*f*_,this._y=c*f*d+u*h*_,this._z=c*h*_-u*f*d,this._w=c*h*d+u*f*_;break;case"YZX":this._x=u*h*d+c*f*_,this._y=c*f*d+u*h*_,this._z=c*h*_-u*f*d,this._w=c*h*d-u*f*_;break;case"XZY":this._x=u*h*d-c*f*_,this._y=c*f*d-u*h*_,this._z=c*h*_+u*f*d,this._w=c*h*d+u*f*_;break;default:Ot("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Yt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Lc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Lc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return qo.copy(this).projectOnVector(t),this.sub(qo)}reflect(t){return this.sub(qo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Yt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},qo=new P,Lc=new je,Ht=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],_=n[8],S=s[0],p=s[3],m=s[6],x=s[1],A=s[4],M=s[7],w=s[2],T=s[5],g=s[8];return r[0]=a*S+o*x+l*w,r[3]=a*p+o*A+l*T,r[6]=a*m+o*M+l*g,r[1]=c*S+h*x+d*w,r[4]=c*p+h*A+d*T,r[7]=c*m+h*M+d*g,r[2]=u*S+f*x+_*w,r[5]=u*p+f*A+_*T,r[8]=u*m+f*M+_*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,_=e*d+n*u+s*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/_;return t[0]=d*S,t[1]=(s*c-h*n)*S,t[2]=(o*n-s*a)*S,t[3]=u*S,t[4]=(h*e-s*l)*S,t[5]=(s*r-o*e)*S,t[6]=f*S,t[7]=(n*l-c*e)*S,t[8]=(a*e-n*r)*S,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Qe("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Yo.makeScale(t,e)),this}rotate(t){return Qe("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Yo.makeRotation(-t)),this}translate(t,e){return Qe("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Yo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Yo=new Ht,Dc=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nc=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ud(){let i={enabled:!0,workingColorSpace:Ts,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===le&&(s.r=Nn(s.r),s.g=Nn(s.g),s.b=Nn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===le&&(s.r=zi(s.r),s.g=zi(s.g),s.b=zi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===On?As:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ts]:{primaries:t,whitePoint:n,transfer:As,toXYZ:Dc,fromXYZ:Nc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ze},outputColorSpaceConfig:{drawingBufferColorSpace:ze}},[ze]:{primaries:t,whitePoint:n,transfer:le,toXYZ:Dc,fromXYZ:Nc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ze}}}),i}var ne=ud();function Nn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function zi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Mi,ba=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Mi===void 0&&(Mi=Es("canvas")),Mi.width=t.width,Mi.height=t.height;let s=Mi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Mi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Es("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Nn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Nn(e[n]/255)*255):e[n]=Nn(e[n]);return{data:e,width:t.width,height:t.height}}else return Ot("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},dd=0,Wi=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:dd++}),this.uuid=Bn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Zo(s[a].image)):r.push(Zo(s[a]))}else r=Zo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Zo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ba.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ot("Texture: Unable to serialize Texture."),{})}var fd=0,Jo=new P,ke=class i extends yn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=_n,s=_n,r=Ce,a=xi,o=fn,l=He,c=i.DEFAULT_ANISOTROPY,h=On){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=Bn(),this.name="",this.source=new Wi(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new tt(0,0),this.repeat=new tt(1,1),this.center=new tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Jo).x}get height(){return this.source.getSize(Jo).y}get depth(){return this.source.getSize(Jo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ot(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ot(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==kl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Gi:t.x=t.x-Math.floor(t.x);break;case _n:t.x=t.x<0?0:1;break;case Ma:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Gi:t.y=t.y-Math.floor(t.y);break;case _n:t.y=t.y<0?0:1;break;case Ma:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ke.DEFAULT_IMAGE=null;ke.DEFAULT_MAPPING=kl;ke.DEFAULT_ANISOTROPY=1;var de=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Yt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],_=l[9],S=l[2],p=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-S)<.01&&Math.abs(_-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+S)<.1&&Math.abs(_+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(c+1)/2,M=(f+1)/2,w=(m+1)/2,T=(h+u)/4,g=(d+S)/4,b=(_+p)/4;return A>M&&A>w?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=T/n,r=g/n):M>w?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=T/s,r=b/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=g/r,s=b/r),this.set(n,s,r,e),this}let x=Math.sqrt((p-_)*(p-_)+(d-S)*(d-S)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(p-_)/x,this.y=(d-S)/x,this.z=(u-h)/x,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this.w=Yt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this.w=Yt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ta=class extends yn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ce,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new ke({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ce,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Wi(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},qe=class extends Ta{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Rs=class extends ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ge,this.minFilter=ge,this.wrapR=_n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Aa=class extends ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ge,this.minFilter=ge,this.wrapR=_n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var oe=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,d,u,f,_,S,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,d,u,f,_,S,p)}set(t,e,n,s,r,a,o,l,c,h,d,u,f,_,S,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=_,m[11]=S,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Si.setFromMatrixColumn(t,0).length(),r=1/Si.setFromMatrixColumn(t,1).length(),a=1/Si.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,_=o*h,S=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+_*c,e[5]=u-S*c,e[9]=-o*l,e[2]=S-u*c,e[6]=_+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,_=c*h,S=c*d;e[0]=u+S*o,e[4]=_*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-_,e[6]=S+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,_=c*h,S=c*d;e[0]=u-S*o,e[4]=-a*d,e[8]=_+f*o,e[1]=f+_*o,e[5]=a*h,e[9]=S-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*d,_=o*h,S=o*d;e[0]=l*h,e[4]=_*c-f,e[8]=u*c+S,e[1]=l*d,e[5]=S*c+u,e[9]=f*c-_,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,_=o*l,S=o*c;e[0]=l*h,e[4]=S-u*d,e[8]=_*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+_,e[10]=u-S*d}else if(t.order==="XZY"){let u=a*l,f=a*c,_=o*l,S=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+S,e[5]=a*h,e[9]=f*d-_,e[2]=_*d-f,e[6]=o*h,e[10]=S*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(pd,t,md)}lookAt(t,e,n){let s=this.elements;return We.subVectors(t,e),We.lengthSq()===0&&(We.z=1),We.normalize(),kn.crossVectors(n,We),kn.lengthSq()===0&&(Math.abs(n.z)===1?We.x+=1e-4:We.z+=1e-4,We.normalize(),kn.crossVectors(n,We)),kn.normalize(),Ur.crossVectors(We,kn),s[0]=kn.x,s[4]=Ur.x,s[8]=We.x,s[1]=kn.y,s[5]=Ur.y,s[9]=We.y,s[2]=kn.z,s[6]=Ur.z,s[10]=We.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],_=n[2],S=n[6],p=n[10],m=n[14],x=n[3],A=n[7],M=n[11],w=n[15],T=s[0],g=s[4],b=s[8],I=s[12],R=s[1],U=s[5],F=s[9],N=s[13],O=s[2],V=s[6],q=s[10],G=s[14],Q=s[3],W=s[7],j=s[11],ht=s[15];return r[0]=a*T+o*R+l*O+c*Q,r[4]=a*g+o*U+l*V+c*W,r[8]=a*b+o*F+l*q+c*j,r[12]=a*I+o*N+l*G+c*ht,r[1]=h*T+d*R+u*O+f*Q,r[5]=h*g+d*U+u*V+f*W,r[9]=h*b+d*F+u*q+f*j,r[13]=h*I+d*N+u*G+f*ht,r[2]=_*T+S*R+p*O+m*Q,r[6]=_*g+S*U+p*V+m*W,r[10]=_*b+S*F+p*q+m*j,r[14]=_*I+S*N+p*G+m*ht,r[3]=x*T+A*R+M*O+w*Q,r[7]=x*g+A*U+M*V+w*W,r[11]=x*b+A*F+M*q+w*j,r[15]=x*I+A*N+M*G+w*ht,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],_=t[3],S=t[7],p=t[11],m=t[15],x=l*f-c*u,A=o*f-c*d,M=o*u-l*d,w=a*f-c*h,T=a*u-l*h,g=a*d-o*h;return e*(S*x-p*A+m*M)-n*(_*x-p*w+m*T)+s*(_*A-S*w+m*g)-r*(_*M-S*T+p*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],_=t[12],S=t[13],p=t[14],m=t[15],x=e*o-n*a,A=e*l-s*a,M=e*c-r*a,w=n*l-s*o,T=n*c-r*o,g=s*c-r*l,b=h*S-d*_,I=h*p-u*_,R=h*m-f*_,U=d*p-u*S,F=d*m-f*S,N=u*m-f*p,O=x*N-A*F+M*U+w*R-T*I+g*b;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/O;return t[0]=(o*N-l*F+c*U)*V,t[1]=(s*F-n*N-r*U)*V,t[2]=(S*g-p*T+m*w)*V,t[3]=(u*T-d*g-f*w)*V,t[4]=(l*R-a*N-c*I)*V,t[5]=(e*N-s*R+r*I)*V,t[6]=(p*M-_*g-m*A)*V,t[7]=(h*g-u*M+f*A)*V,t[8]=(a*F-o*R+c*b)*V,t[9]=(n*R-e*F-r*b)*V,t[10]=(_*T-S*M+m*x)*V,t[11]=(d*M-h*T-f*x)*V,t[12]=(o*I-a*U-l*b)*V,t[13]=(e*U-n*I+s*b)*V,t[14]=(S*A-_*w-p*x)*V,t[15]=(h*w-d*A+u*x)*V,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,_=r*d,S=a*h,p=a*d,m=o*d,x=l*c,A=l*h,M=l*d,w=n.x,T=n.y,g=n.z;return s[0]=(1-(S+m))*w,s[1]=(f+M)*w,s[2]=(_-A)*w,s[3]=0,s[4]=(f-M)*T,s[5]=(1-(u+m))*T,s[6]=(p+x)*T,s[7]=0,s[8]=(_+A)*g,s[9]=(p-x)*g,s[10]=(1-(u+S))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Si.set(s[0],s[1],s[2]).length(),o=Si.set(s[4],s[5],s[6]).length(),l=Si.set(s[8],s[9],s[10]).length();r<0&&(a=-a),rn.copy(this);let c=1/a,h=1/o,d=1/l;return rn.elements[0]*=c,rn.elements[1]*=c,rn.elements[2]*=c,rn.elements[4]*=h,rn.elements[5]*=h,rn.elements[6]*=h,rn.elements[8]*=d,rn.elements[9]*=d,rn.elements[10]*=d,e.setFromRotationMatrix(rn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Ke,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),_,S;if(l)_=r/(a-r),S=a*r/(a-r);else if(o===Ke)_=-(a+r)/(a-r),S=-2*a*r/(a-r);else if(o===Vi)_=-a/(a-r),S=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Ke,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),_,S;if(l)_=1/(a-r),S=a/(a-r);else if(o===Ke)_=-2/(a-r),S=-(a+r)/(a-r);else if(o===Vi)_=-1/(a-r),S=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=_,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Si=new P,rn=new oe,pd=new P(0,0,0),md=new P(1,1,1),kn=new P,Ur=new P,We=new P,Uc=new oe,Fc=new je,hn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Yt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Yt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Yt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ot("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Uc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Uc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Fc.setFromEuler(this),this.setFromQuaternion(Fc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hn.DEFAULT_ORDER="XYZ";var Cs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},gd=0,Oc=new P,bi=new je,Rn=new oe,Fr=new P,cs=new P,_d=new P,xd=new je,Bc=new P(1,0,0),zc=new P(0,1,0),kc=new P(0,0,1),Gc={type:"added"},vd={type:"removed"},Ti={type:"childadded",child:null},$o={type:"childremoved",child:null},Ko=!0,Qo=!0,Ie=class i extends yn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gd++}),this.uuid=Bn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new P,e=new hn,n=new je,s=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new oe},normalMatrix:{value:new Ht}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=Ko,this.matrixWorldAutoUpdate=Qo,this.matrixWorldNeedsUpdate=!1,this.layers=new Cs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return bi.setFromAxisAngle(t,e),this.quaternion.multiply(bi),this}rotateOnWorldAxis(t,e){return bi.setFromAxisAngle(t,e),this.quaternion.premultiply(bi),this}rotateX(t){return this.rotateOnAxis(Bc,t)}rotateY(t){return this.rotateOnAxis(zc,t)}rotateZ(t){return this.rotateOnAxis(kc,t)}translateOnAxis(t,e){return Oc.copy(t).applyQuaternion(this.quaternion),this.position.add(Oc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Bc,t)}translateY(t){return this.translateOnAxis(zc,t)}translateZ(t){return this.translateOnAxis(kc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Rn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Fr.copy(t):Fr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),cs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Rn.lookAt(cs,Fr,this.up):Rn.lookAt(Fr,cs,this.up),this.quaternion.setFromRotationMatrix(Rn),s&&(Rn.extractRotation(s.matrixWorld),bi.setFromRotationMatrix(Rn),this.quaternion.premultiply(bi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ft("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Gc),Ti.child=t,this.dispatchEvent(Ti),Ti.child=null):Ft("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(vd),$o.child=t,this.dispatchEvent($o),$o.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Rn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Rn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Rn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Gc),Ti.child=t,this.dispatchEvent(Ti),Ti.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cs,t,_d),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cs,xd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Qe('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ko}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Qe('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ko=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Qe('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Qo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Qe('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Qo=t}};Ie.DEFAULT_UP=new P(0,1,0);var Dn=class extends Ie{constructor(){super(),this.isGroup=!0,this.type="Group"}},yd={type:"move"},Xi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Dn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Dn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Dn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let S of t.hand.values()){let p=e.getJointPose(S,n),m=this._getHandJoint(c,S);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,_=.005;c.inputState.pinching&&u>f+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(yd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Dn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Jh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},an={h:0,s:0,l:0},ii={h:0,s:0,l:0};function jo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Gt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,ne.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ne.workingColorSpace){if(t=jl(t,1),e=Yt(e,0,1),n=Yt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=jo(a,r,t+1/3),this.g=jo(a,r,t),this.b=jo(a,r,t-1/3)}return ne.colorSpaceToWorking(this,s),this}setStyle(t,e=ze){function n(r){r!==void 0&&parseFloat(r)<1&&Ot("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ot("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ot("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ze){let n=Jh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ot("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Nn(t.r),this.g=Nn(t.g),this.b=Nn(t.b),this}copyLinearToSRGB(t){return this.r=zi(t.r),this.g=zi(t.g),this.b=zi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ze){return ne.workingToColorSpace(Ue.copy(this),t),Math.round(Yt(Ue.r*255,0,255))*65536+Math.round(Yt(Ue.g*255,0,255))*256+Math.round(Yt(Ue.b*255,0,255))}getHexString(t=ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.workingToColorSpace(Ue.copy(this),e);let n=Ue.r,s=Ue.g,r=Ue.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ne.workingColorSpace){return ne.workingToColorSpace(Ue.copy(this),e),t.r=Ue.r,t.g=Ue.g,t.b=Ue.b,t}getStyle(t=ze){ne.workingToColorSpace(Ue.copy(this),t);let e=Ue.r,n=Ue.g,s=Ue.b;return t!==ze?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(an),this.setHSL(an.h+t,an.s+e,an.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(an),t.getHSL(ii),an.s===0&&(an.h=ii.h),ii.s===0&&(ii.h=an.h);let n=ys(an.h,ii.h,e),s=ys(an.s,ii.s,e),r=ys(an.l,ii.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ue=new Gt;Gt.NAMES=Jh;var Is=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Gt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ps=class extends Ie{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hn,this.environmentIntensity=1,this.environmentRotation=new hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},on=new P,Cn=new P,tl=new P,In=new P,Ai=new P,Ei=new P,Vc=new P,el=new P,nl=new P,il=new P,sl=new de,rl=new de,al=new de,qi=class i{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),on.subVectors(t,e),s.cross(on);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){on.subVectors(s,e),Cn.subVectors(n,e),tl.subVectors(t,e);let a=on.dot(on),o=on.dot(Cn),l=on.dot(tl),c=Cn.dot(Cn),h=Cn.dot(tl),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,_=(a*h-o*l)*u;return r.set(1-f-_,_,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,In)===null?!1:In.x>=0&&In.y>=0&&In.x+In.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,In)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,In.x),l.addScaledVector(a,In.y),l.addScaledVector(o,In.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return sl.setScalar(0),rl.setScalar(0),al.setScalar(0),sl.fromBufferAttribute(t,e),rl.fromBufferAttribute(t,n),al.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(sl,r.x),a.addScaledVector(rl,r.y),a.addScaledVector(al,r.z),a}static isFrontFacing(t,e,n,s){return on.subVectors(n,e),Cn.subVectors(t,e),on.cross(Cn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return on.subVectors(this.c,this.b),Cn.subVectors(this.a,this.b),on.cross(Cn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ai.subVectors(s,n),Ei.subVectors(r,n),el.subVectors(t,n);let l=Ai.dot(el),c=Ei.dot(el);if(l<=0&&c<=0)return e.copy(n);nl.subVectors(t,s);let h=Ai.dot(nl),d=Ei.dot(nl);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Ai,a);il.subVectors(t,r);let f=Ai.dot(il),_=Ei.dot(il);if(_>=0&&f<=_)return e.copy(r);let S=f*c-l*_;if(S<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(n).addScaledVector(Ei,o);let p=h*_-f*d;if(p<=0&&d-h>=0&&f-_>=0)return Vc.subVectors(r,s),o=(d-h)/(d-h+(f-_)),e.copy(s).addScaledVector(Vc,o);let m=1/(p+S+u);return a=S*m,o=u*m,e.copy(n).addScaledVector(Ai,a).addScaledVector(Ei,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Mn=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ln.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ln.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ln.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ln):ln.fromBufferAttribute(r,a),ln.applyMatrix4(t.matrixWorld),this.expandByPoint(ln);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Or.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Or.copy(n.boundingBox)),Or.applyMatrix4(t.matrixWorld),this.union(Or)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ln),ln.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(hs),Br.subVectors(this.max,hs),wi.subVectors(t.a,hs),Ri.subVectors(t.b,hs),Ci.subVectors(t.c,hs),!ol(Md,wi,Ri,Ci,Br)))return!1;Gn.subVectors(Ri,wi),Vn.subVectors(Ci,Ri),si.subVectors(wi,Ci);let e=[0,-Gn.z,Gn.y,0,-Vn.z,Vn.y,0,-si.z,si.y,Gn.z,0,-Gn.x,Vn.z,0,-Vn.x,si.z,0,-si.x,-Gn.y,Gn.x,0,-Vn.y,Vn.x,0,-si.y,si.x,0];return ol(e,wi,Ri,Ci,Br)?(zr.crossVectors(Gn,Vn),e=[zr.x,zr.y,zr.z],ol(e,wi,Ri,Ci,Br)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ln).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ln).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Pn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Pn=[new P,new P,new P,new P,new P,new P,new P,new P],ln=new P,Or=new Mn,wi=new P,Ri=new P,Ci=new P,Gn=new P,Vn=new P,si=new P,hs=new P,Br=new P,zr=new P,ri=new P,Md=[1,0,0,0,1,0,0,0,1];function ol(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ri.fromArray(i,r);let o=s.x*Math.abs(ri.x)+s.y*Math.abs(ri.y)+s.z*Math.abs(ri.z),l=t.dot(ri),c=e.dot(ri),h=n.dot(ri);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var be=new P,kr=new tt,Sd=0,Ge=class extends yn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Kl,this.updateRanges=[],this.gpuType=Je,this.version=0,this._normalizationScale=t!==void 0?No(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)kr.fromBufferAttribute(this,e),kr.applyMatrix3(t),this.setXY(e,kr.x,kr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyMatrix3(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyMatrix4(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyNormalMatrix(t),this.setXYZ(e,be.x,be.y,be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.transformDirection(t),this.setXYZ(e,be.x,be.y,be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):tc(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ec(t,this.array)}};var Ls=class extends Ge{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ds=class extends Ge{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Vt=class extends Ge{constructor(t,e,n){super(new Float32Array(t),e,n)}},bd=new Mn,us=new P,ll=new P,Wn=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):bd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;us.subVectors(t,this.center);let e=us.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(us,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ll.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(us.copy(t.center).add(ll)),this.expandByPoint(us.copy(t.center).sub(ll))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Td=0,$e=new oe,cl=new Ie,Ii=new P,Xe=new Mn,ds=new Mn,mn=new P,Gr=new P,Vr=new P,ye=class i extends yn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Td++}),this.uuid=Bn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Yu(t)?Ds:Ls)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ht().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return $e.makeRotationFromQuaternion(t),this.applyMatrix4($e),this}rotateX(t){return $e.makeRotationX(t),this.applyMatrix4($e),this}rotateY(t){return $e.makeRotationY(t),this.applyMatrix4($e),this}rotateZ(t){return $e.makeRotationZ(t),this.applyMatrix4($e),this}translate(t,e,n){return $e.makeTranslation(t,e,n),this.applyMatrix4($e),this}scale(t,e,n){return $e.makeScale(t,e,n),this.applyMatrix4($e),this}lookAt(t){return cl.lookAt(t),cl.updateMatrix(),this.applyMatrix4(cl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ii).negate(),this.translate(Ii.x,Ii.y,Ii.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Vt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ot("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Xe.setFromBufferAttribute(r),this.morphTargetsRelative?(Gr.addVectors(this.boundingBox.min,Xe.min),Vr.addVectors(this.boundingBox.max,Xe.max),this.boundingBox.expandByPoint(Gr),this.boundingBox.expandByPoint(Vr)):(this.boundingBox.expandByPoint(Xe.min),this.boundingBox.expandByPoint(Xe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ft('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let n=this.boundingSphere.center;if(Xe.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ds.setFromBufferAttribute(o),this.morphTargetsRelative?(Gr.addVectors(Xe.min,ds.min),Vr.addVectors(Xe.max,ds.max),Xe.expandByPoint(Gr),Xe.expandByPoint(Vr)):(Xe.expandByPoint(ds.min),Xe.expandByPoint(ds.max))}Xe.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)mn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(mn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)mn.fromBufferAttribute(o,c),l&&(Ii.fromBufferAttribute(t,c),mn.add(Ii)),s=Math.max(s,n.distanceToSquared(mn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ft('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ft("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ge(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new P,l[I]=new P;let h=new P,d=new P,u=new P,f=new tt,_=new tt,S=new tt,p=new P,m=new P;function x(I,R,U){c[I]=c[R]=c[U]=1,h.fromBufferAttribute(n,I),d.fromBufferAttribute(n,R),u.fromBufferAttribute(n,U),f.fromBufferAttribute(r,I),_.fromBufferAttribute(r,R),S.fromBufferAttribute(r,U),d.sub(h),u.sub(h),_.sub(f),S.sub(f);let F=1/(_.x*S.y-S.x*_.y);isFinite(F)&&(p.copy(d).multiplyScalar(S.y).addScaledVector(u,-_.y).multiplyScalar(F),m.copy(u).multiplyScalar(_.x).addScaledVector(d,-S.x).multiplyScalar(F),o[I].add(p),o[R].add(p),o[U].add(p),l[I].add(m),l[R].add(m),l[U].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let I=0,R=A.length;I<R;++I){let U=A[I],F=U.start,N=U.count;for(let O=F,V=Math.min(t.count,F+N);O<V;O+=3)x(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let M=new P,w=new P,T=new P,g=new P;function b(I){T.fromBufferAttribute(s,I),g.copy(T);let R=o[I];M.copy(R),M.sub(T.multiplyScalar(T.dot(R))).normalize(),M.lengthSq()===0&&(Math.abs(g.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(g,M).normalize()),w.crossVectors(g,R);let F=w.dot(l[I])<0?-1:1;a.setXYZW(I,M.x,M.y,M.z,F)}for(let I=0,R=n.count;I<R;++I)c[I]&&b(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ge(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new P,r=new P,a=new P,o=new P,l=new P,c=new P,h=new P,d=new P;if(t)for(let u=0,f=t.count;u<f;u+=3){let _=t.getX(u+0),S=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,S),a.fromBufferAttribute(e,p),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,S),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(S,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)mn.fromBufferAttribute(t,e),mn.normalize(),t.setXYZ(e,mn.x,mn.y,mn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,_=0;for(let S=0,p=l.length;S<p;S++){o.isInterleavedBufferAttribute?f=l[S]*o.data.stride+o.offset:f=l[S]*h;for(let m=0;m<h;m++)u[_++]=c[f++]}return new Ge(u,h,d)}if(this.index===null)return Ot("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ea=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Kl,this.updateRanges=[],this.version=0,this.uuid=Bn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Hc(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Hc(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Hc(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Bn()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Be=new P,Ns=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?No(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){ws("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ge(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ws("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):tc(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ec(t,this.data.array)}},hl=new P,Ad=new P,Ed=new Ht,cn=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=hl.subVectors(n,e).cross(Ad.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(hl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ed.getNormalMatrix(t),s=this.coplanarPoint(hl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},wd=0,Sn=class extends yn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=Bn(),this.name="",this.type="Material",this.blending=ns,this.side=Tn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Dl,this.blendDst=Nl,this.blendEquation=_i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=ki,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fa,this.stencilZFail=fa,this.stencilZPass=fa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ot(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ot(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Gt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new cn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new tt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new tt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Yi=class extends Sn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Gt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Pi,fs=new P,Li=new P,Di=new P,Ni=new tt,ps=new tt,$h=new oe,Hr=new P,ms=new P,Wr=new P,Wc=new tt,ul=new tt,Xc=new tt,Us=class extends Ie{constructor(t=new Yi){if(super(),this.isSprite=!0,this.type="Sprite",Pi===void 0){Pi=new ye;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ea(e,5);Pi.setIndex([0,1,2,0,2,3]),Pi.setAttribute("position",new Ns(n,3,0,!1)),Pi.setAttribute("uv",new Ns(n,2,3,!1))}this.geometry=Pi,this.material=t,this.center=new tt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Ft('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Li.setFromMatrixScale(this.matrixWorld),$h.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Di.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Li.multiplyScalar(-Di.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Xr(Hr.set(-.5,-.5,0),Di,a,Li,s,r),Xr(ms.set(.5,-.5,0),Di,a,Li,s,r),Xr(Wr.set(.5,.5,0),Di,a,Li,s,r),Wc.set(0,0),ul.set(1,0),Xc.set(1,1);let o=t.ray.intersectTriangle(Hr,ms,Wr,!1,fs);if(o===null&&(Xr(ms.set(-.5,.5,0),Di,a,Li,s,r),ul.set(0,1),o=t.ray.intersectTriangle(Hr,Wr,ms,!1,fs),o===null))return;let l=t.ray.origin.distanceTo(fs);l<t.near||l>t.far||e.push({distance:l,point:fs.clone(),uv:qi.getInterpolation(fs,Hr,ms,Wr,Wc,ul,Xc,new tt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Xr(i,t,e,n,s,r){Ni.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(ps.x=r*Ni.x-s*Ni.y,ps.y=s*Ni.x+r*Ni.y):ps.copy(Ni),i.copy(t),i.x+=ps.x,i.y+=ps.y,i.applyMatrix4($h)}var Ln=new P,dl=new P,qr=new P,Yr=new P,wa=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ln)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ln.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ln.copy(this.origin).addScaledVector(this.direction,e),Ln.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){dl.copy(t).add(e).multiplyScalar(.5),qr.copy(e).sub(t).normalize(),Yr.copy(this.origin).sub(dl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(qr),o=Yr.dot(this.direction),l=-Yr.dot(qr),c=Yr.lengthSq(),h=Math.abs(1-a*a),d,u,f,_;if(h>0)if(d=a*l-o,u=a*o-l,_=r*h,d>=0)if(u>=-_)if(u<=_){let S=1/h;d*=S,u*=S,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-_?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=_?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(dl).addScaledVector(qr,u),f}intersectSphere(t,e){if(t.radius<0)return null;Ln.subVectors(t.center,this.origin);let n=Ln.dot(this.direction),s=Ln.dot(Ln)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ln)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,_=e.x-a.x,S=e.y-a.y,p=e.z-a.z,m=n.x-a.x,x=n.y-a.y,A=n.z-a.z,M=Math.abs(l),w=Math.abs(c),T=Math.abs(h),g,b,I,R,U,F,N,O,V,q,G,Q;if(M>=w&&M>=T?(I=l,F=d,V=_,Q=m,l>=0?(g=c,b=h,R=u,U=f,N=S,O=p,q=x,G=A):(g=h,b=c,R=f,U=u,N=p,O=S,q=A,G=x)):w>=T?(I=c,F=u,V=S,Q=x,c>=0?(g=h,b=l,R=f,U=d,N=p,O=_,q=A,G=m):(g=l,b=h,R=d,U=f,N=_,O=p,q=m,G=A)):(I=h,F=f,V=p,Q=A,h>=0?(g=l,b=c,R=d,U=u,N=_,O=S,q=m,G=x):(g=c,b=l,R=u,U=d,N=S,O=_,q=x,G=m)),I===0)return null;let W=g/I,j=b/I,ht=1/I,St=R-W*F,Wt=U-j*F,Y=N-W*V,gt=O-j*V,Tt=q-W*Q,Lt=G-j*Q,_t=Tt*gt-Lt*Y,Dt=St*Lt-Wt*Tt,fe=Y*Wt-gt*St;if(s){if(_t<0||Dt<0||fe<0)return null}else if((_t<0||Dt<0||fe<0)&&(_t>0||Dt>0||fe>0))return null;let Nt=_t+Dt+fe;if(Nt===0)return null;let $t=ht*(_t*F+Dt*V+fe*Q);return(Nt>0?$t<0:$t>0)?null:this.at($t/Nt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Zi=class extends Sn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=Ul,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},qc=new oe,ai=new wa,Zr=new Wn,Yc=new P,Jr=new P,$r=new P,Kr=new P,Zc=new P,Jc=new P,$c=new P,Qr=new tt,jr=new tt,ta=new tt,fl=new de,ea=new de,Kc=new P,na=new P,Ve=class extends Ie{constructor(t=new ye,e=new Zi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){ea.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(fl.fromBufferAttribute(a[c],e),o?ea.addScaledVector(fl,d):ea.addScaledVector(fl.sub(n),d))}n.add(ea)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Zr.copy(n.boundingSphere),Zr.applyMatrix4(r),ai.copy(t.ray).recast(t.near),!(Zr.containsPoint(ai.origin)===!1&&(ai.intersectSphere(Zr,Yc)===null||ai.origin.distanceToSquared(Yc)>(t.far-t.near)**2))&&(qc.copy(r).invert(),ai.copy(t.ray).applyMatrix4(qc),!(n.boundingBox!==null&&ai.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ai)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,S=u.length;_<S;_++){let p=u[_],m=a[p.materialIndex],x=Math.max(p.start,f.start),A=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let M=x,w=A;M<w;M+=3){let T=o.getX(M),g=o.getX(M+1),b=o.getX(M+2);s=ia(this,m,t,n,c,h,d,T,g,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let _=Math.max(0,f.start),S=Math.min(o.count,f.start+f.count);for(let p=_,m=S;p<m;p+=3){let x=o.getX(p),A=o.getX(p+1),M=o.getX(p+2);s=ia(this,a,t,n,c,h,d,x,A,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,S=u.length;_<S;_++){let p=u[_],m=a[p.materialIndex],x=Math.max(p.start,f.start),A=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let M=x,w=A;M<w;M+=3){let T=M,g=M+1,b=M+2;s=ia(this,m,t,n,c,h,d,T,g,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let _=Math.max(0,f.start),S=Math.min(l.count,f.start+f.count);for(let p=_,m=S;p<m;p+=3){let x=p,A=p+1,M=p+2;s=ia(this,a,t,n,c,h,d,x,A,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Rd(i,t,e,n,s,r,a,o){let l;if(t.side===Pe?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Tn,o),l===null)return null;na.copy(o),na.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(na);return c<e.near||c>e.far?null:{distance:c,point:na.clone(),object:i}}function ia(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Jr),i.getVertexAttribute("position",l,$r),i.getVertexAttribute("position",c,Kr);let h=Rd(i,t,e,n,Jr,$r,Kr,Kc);if(h){let d=new P;qi.getBarycoord(Kc,Jr,$r,Kr,d),s&&(i.getVertexAttribute("uv",o,Qr),i.getVertexAttribute("uv",l,jr),i.getVertexAttribute("uv",c,ta),h.uv=new tt().addScaledVector(Qr,d.x).addScaledVector(jr,d.y).addScaledVector(ta,d.z)),r&&(i.getVertexAttribute("uv1",o,Qr),i.getVertexAttribute("uv1",l,jr),i.getVertexAttribute("uv1",c,ta),h.uv1=new tt().addScaledVector(Qr,d.x).addScaledVector(jr,d.y).addScaledVector(ta,d.z)),a&&(i.getVertexAttribute("normal",o,Zc),i.getVertexAttribute("normal",l,Jc),i.getVertexAttribute("normal",c,$c),h.normal=new P().addScaledVector(Zc,d.x).addScaledVector(Jc,d.y).addScaledVector($c,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new P,materialIndex:0};qi.getNormal(Jr,$r,Kr,u.normal),h.face=u,h.barycoord=d}return h}var ci=class extends ke{constructor(t=null,e=1,n=1,s,r,a,o,l,c=ge,h=ge,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fs=class extends Ge{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ui=new oe,Qc=new oe,sa=[],jc=new Mn,Cd=new oe,gs=new Ve,_s=new Wn,Os=class extends Ve{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Fs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Cd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Mn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ui),jc.copy(t.boundingBox).applyMatrix4(Ui),this.boundingBox.union(jc)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Wn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ui),_s.copy(t.boundingSphere).applyMatrix4(Ui),this.boundingSphere.union(_s)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(gs.geometry=this.geometry,gs.material=this.material,gs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_s.copy(this.boundingSphere),_s.applyMatrix4(n),t.ray.intersectsSphere(_s)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ui),Qc.multiplyMatrices(n,Ui),gs.matrixWorld=Qc,gs.raycast(t,sa);for(let a=0,o=sa.length;a<o;a++){let l=sa[a];l.instanceId=r,l.object=this,e.push(l)}sa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Fs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ci(new Float32Array(s*this.count),s,this.count,ss,Je));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},oi=new Wn,Id=new tt(.5,.5),ra=new P,Xn=class{constructor(t=new cn,e=new cn,n=new cn,s=new cn,r=new cn,a=new cn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ke,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],_=r[8],S=r[9],p=r[10],m=r[11],x=r[12],A=r[13],M=r[14],w=r[15];if(s[0].setComponents(c-a,f-h,m-_,w-x).normalize(),s[1].setComponents(c+a,f+h,m+_,w+x).normalize(),s[2].setComponents(c+o,f+d,m+S,w+A).normalize(),s[3].setComponents(c-o,f-d,m-S,w-A).normalize(),n)s[4].setComponents(l,u,p,M).normalize(),s[5].setComponents(c-l,f-u,m-p,w-M).normalize();else if(s[4].setComponents(c-l,f-u,m-p,w-M).normalize(),e===Ke)s[5].setComponents(c+l,f+u,m+p,w+M).normalize();else if(e===Vi)s[5].setComponents(l,u,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),oi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),oi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(oi)}intersectsSprite(t){oi.center.set(0,0,0);let e=Id.distanceTo(t.center);return oi.radius=.7071067811865476+e,oi.applyMatrix4(t.matrixWorld),this.intersectsSphere(oi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ra.x=s.normal.x>0?t.max.x:t.min.x,ra.y=s.normal.y>0?t.max.y:t.min.y,ra.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ra)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},th=new oe,Ra=class i{constructor(){this.coordinateSystem=Ke,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];th.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Xn),n[s].setFromProjectionMatrix(th,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Xn),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Bs=class extends ke{constructor(t=[],e=Fn,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},zs=class extends ke{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Un=class extends ke{constructor(t,e,n=un,s,r,a,o=ge,l=ge,c,h=vn,d=1){if(h!==vn&&h!==An)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Wi(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ks=class extends Un{constructor(t,e=un,n=Fn,s,r,a=ge,o=ge,l,c=vn){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Gs=class extends ke{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},qn=class i extends ye{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,s,a,2),_("x","z","y",1,-1,t,n,-e,s,a,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Vt(c,3)),this.setAttribute("normal",new Vt(h,3)),this.setAttribute("uv",new Vt(d,2));function _(S,p,m,x,A,M,w,T,g,b,I){let R=M/g,U=w/b,F=M/2,N=w/2,O=T/2,V=g+1,q=b+1,G=0,Q=0,W=new P;for(let j=0;j<q;j++){let ht=j*U-N;for(let St=0;St<V;St++){let Wt=St*R-F;W[S]=Wt*x,W[p]=ht*A,W[m]=O,c.push(W.x,W.y,W.z),W[S]=0,W[p]=0,W[m]=T>0?1:-1,h.push(W.x,W.y,W.z),d.push(St/g),d.push(1-j/b),G+=1}}for(let j=0;j<b;j++)for(let ht=0;ht<g;ht++){let St=u+ht+V*j,Wt=u+ht+V*(j+1),Y=u+(ht+1)+V*(j+1),gt=u+(ht+1)+V*j;l.push(St,Wt,gt),l.push(Wt,Y,gt),Q+=6}o.addGroup(f,Q,I),f+=Q,u+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Vs=class i extends ye{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,d=Math.PI/2*t,u=e,f=2*d+u,_=n*2+r,S=s+1,p=new P,m=new P;for(let x=0;x<=_;x++){let A=0,M=0,w=0,T=0;if(x<=n){let I=x/n,R=I*Math.PI/2;M=-h-t*Math.cos(R),w=t*Math.sin(R),T=-t*Math.cos(R),A=I*d}else if(x<=n+r){let I=(x-n)/r;M=-h+I*e,w=t,T=0,A=d+I*u}else{let I=(x-n-r)/n,R=I*Math.PI/2;M=h+t*Math.sin(R),w=t*Math.cos(R),T=t*Math.sin(R),A=d+u+I*d}let g=Math.max(0,Math.min(1,A/f)),b=0;x===0?b=-.5/s:x===_&&(b=.5/s);for(let I=0;I<=s;I++){let R=I/s,U=R*Math.PI*2,F=Math.sin(U),N=Math.cos(U);m.x=-w*N,m.y=M,m.z=w*F,o.push(m.x,m.y,m.z),p.set(-w*N,T,w*F),p.normalize(),l.push(p.x,p.y,p.z),c.push(R+b,g)}if(x>0){let I=(x-1)*S;for(let R=0;R<s;R++){let U=I+R,F=I+R+1,N=x*S+R,O=x*S+R+1;a.push(U,F,N),a.push(F,O,N)}}}this.setIndex(a),this.setAttribute("position",new Vt(o,3)),this.setAttribute("normal",new Vt(l,3)),this.setAttribute("uv",new Vt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Hs=class i extends ye{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new P,h=new tt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=n+d/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Vt(a,3)),this.setAttribute("normal",new Vt(o,3)),this.setAttribute("uv",new Vt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ji=class i extends ye{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],_=0,S=[],p=n/2,m=0;x(),a===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new Vt(d,3)),this.setAttribute("normal",new Vt(u,3)),this.setAttribute("uv",new Vt(f,2));function x(){let M=new P,w=new P,T=0,g=(e-t)/n;for(let b=0;b<=r;b++){let I=[],R=b/r,U=R*(e-t)+t;for(let F=0;F<=s;F++){let N=F/s,O=N*l+o,V=Math.sin(O),q=Math.cos(O);w.x=U*V,w.y=-R*n+p,w.z=U*q,d.push(w.x,w.y,w.z),M.set(V,g,q).normalize(),u.push(M.x,M.y,M.z),f.push(N,1-R),I.push(_++)}S.push(I)}for(let b=0;b<s;b++)for(let I=0;I<r;I++){let R=S[I][b],U=S[I+1][b],F=S[I+1][b+1],N=S[I][b+1];(t>0||I!==0)&&(h.push(R,U,N),T+=3),(e>0||I!==r-1)&&(h.push(U,F,N),T+=3)}c.addGroup(m,T,0),m+=T}function A(M){let w=_,T=new tt,g=new P,b=0,I=M===!0?t:e,R=M===!0?1:-1;for(let F=1;F<=s;F++)d.push(0,p*R,0),u.push(0,R,0),f.push(.5,.5),_++;let U=_;for(let F=0;F<=s;F++){let O=F/s*l+o,V=Math.cos(O),q=Math.sin(O);g.x=I*q,g.y=p*R,g.z=I*V,d.push(g.x,g.y,g.z),u.push(0,R,0),T.x=V*.5+.5,T.y=q*.5*R+.5,f.push(T.x,T.y),_++}for(let F=0;F<s;F++){let N=w+F,O=U+F;M===!0?h.push(O,O+1,N):h.push(O+1,O,N),b+=3}c.addGroup(m,b,M===!0?1:2),m+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ws=class i extends Ji{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ca=class i extends ye{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Vt(r,3)),this.setAttribute("normal",new Vt(r.slice(),3)),this.setAttribute("uv",new Vt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let A=new P,M=new P,w=new P;for(let T=0;T<e.length;T+=3)f(e[T+0],A),f(e[T+1],M),f(e[T+2],w),l(A,M,w,x)}function l(x,A,M,w){let T=w+1,g=[];for(let b=0;b<=T;b++){g[b]=[];let I=x.clone().lerp(M,b/T),R=A.clone().lerp(M,b/T),U=T-b;for(let F=0;F<=U;F++)F===0&&b===T?g[b][F]=I:g[b][F]=I.clone().lerp(R,F/U)}for(let b=0;b<T;b++)for(let I=0;I<2*(T-b)-1;I++){let R=Math.floor(I/2);I%2===0?(u(g[b][R+1]),u(g[b+1][R]),u(g[b][R])):(u(g[b][R+1]),u(g[b+1][R+1]),u(g[b+1][R]))}}function c(x){let A=new P;for(let M=0;M<r.length;M+=3)A.x=r[M+0],A.y=r[M+1],A.z=r[M+2],A.normalize().multiplyScalar(x),r[M+0]=A.x,r[M+1]=A.y,r[M+2]=A.z}function h(){let x=new P;for(let A=0;A<r.length;A+=3){x.x=r[A+0],x.y=r[A+1],x.z=r[A+2];let M=p(x)/2/Math.PI+.5,w=m(x)/Math.PI+.5;a.push(M,1-w)}_(),d()}function d(){for(let x=0;x<a.length;x+=6){let A=a[x+0],M=a[x+2],w=a[x+4],T=Math.max(A,M,w),g=Math.min(A,M,w);T>.9&&g<.1&&(A<.2&&(a[x+0]+=1),M<.2&&(a[x+2]+=1),w<.2&&(a[x+4]+=1))}}function u(x){r.push(x.x,x.y,x.z)}function f(x,A){let M=x*3;A.x=t[M+0],A.y=t[M+1],A.z=t[M+2]}function _(){let x=new P,A=new P,M=new P,w=new P,T=new tt,g=new tt,b=new tt;for(let I=0,R=0;I<r.length;I+=9,R+=6){x.set(r[I+0],r[I+1],r[I+2]),A.set(r[I+3],r[I+4],r[I+5]),M.set(r[I+6],r[I+7],r[I+8]),T.set(a[R+0],a[R+1]),g.set(a[R+2],a[R+3]),b.set(a[R+4],a[R+5]),w.copy(x).add(A).add(M).divideScalar(3);let U=p(w);S(T,R+0,x,U),S(g,R+2,A,U),S(b,R+4,M,U)}}function S(x,A,M,w){w<0&&x.x===1&&(a[A]=x.x-1),M.x===0&&M.z===0&&(a[A]=w/2/Math.PI+.5)}function p(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Ye=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ot("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new tt:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new P,s=[],r=[],a=[],o=new P,l=new oe;for(let f=0;f<=t;f++){let _=f/t;s[f]=this.getTangentAt(_,new P)}r[0]=new P,a[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(Yt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,_))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Yt(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let _=1;_<=t;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],f*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},$i=class extends Ye{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new tt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ia=class extends $i{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ic(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var eh=new P,nh=new P,pl=new ic,ml=new ic,gl=new ic,Ki=class extends Ye{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new P){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(nh.subVectors(s[0],s[1]).add(s[0]),c=nh);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(eh.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=eh),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,_=Math.pow(c.distanceToSquared(d),f),S=Math.pow(d.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(h),f);S<1e-4&&(S=1),_<1e-4&&(_=S),p<1e-4&&(p=S),pl.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,_,S,p),ml.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,_,S,p),gl.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,_,S,p)}else this.curveType==="catmullrom"&&(pl.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),ml.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),gl.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(pl.calc(l),ml.calc(l),gl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new P().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ih(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Pd(i,t){let e=1-i;return e*e*t}function Ld(i,t){return 2*(1-i)*i*t}function Dd(i,t){return i*i*t}function Ms(i,t,e,n){return Pd(i,t)+Ld(i,e)+Dd(i,n)}function Nd(i,t){let e=1-i;return e*e*e*t}function Ud(i,t){let e=1-i;return 3*e*e*i*t}function Fd(i,t){return 3*(1-i)*i*i*t}function Od(i,t){return i*i*i*t}function Ss(i,t,e,n,s){return Nd(i,t)+Ud(i,e)+Fd(i,n)+Od(i,s)}var Xs=class extends Ye{constructor(t=new tt,e=new tt,n=new tt,s=new tt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new tt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ss(t,s.x,r.x,a.x,o.x),Ss(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Pa=class extends Ye{constructor(t=new P,e=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new P){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ss(t,s.x,r.x,a.x,o.x),Ss(t,s.y,r.y,a.y,o.y),Ss(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},qs=class extends Ye{constructor(t=new tt,e=new tt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new tt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new tt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},La=class extends Ye{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ys=class extends Ye{constructor(t=new tt,e=new tt,n=new tt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new tt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ms(t,s.x,r.x,a.x),Ms(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},hi=class extends Ye{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ms(t,s.x,r.x,a.x),Ms(t,s.y,r.y,a.y),Ms(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Zs=class extends Ye{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new tt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(ih(o,l.x,c.x,h.x,d.x),ih(o,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new tt().fromArray(s))}return this}},Da=Object.freeze({__proto__:null,ArcCurve:Ia,CatmullRomCurve3:Ki,CubicBezierCurve:Xs,CubicBezierCurve3:Pa,EllipseCurve:$i,LineCurve:qs,LineCurve3:La,QuadraticBezierCurve:Ys,QuadraticBezierCurve3:hi,SplineCurve:Zs}),Na=class extends Ye{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Da[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Da[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ui=class extends Na{constructor(t){super(),this.type="Path",this.currentPoint=new tt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new qs(this.currentPoint.clone(),new tt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ys(this.currentPoint.clone(),new tt(t,e),new tt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Xs(this.currentPoint.clone(),new tt(t,e),new tt(n,s),new tt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Zs(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new $i(t,e,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},di=class extends ui{constructor(t){super(t),this.uuid=Bn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new ui().fromJSON(s))}return this}};function Bd(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Kh(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Hd(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,d=l;for(let u=e;u<s;u+=e){let f=i[u],_=i[u+1];f<o&&(o=f),_<l&&(l=_),f>h&&(h=f),_>d&&(d=_)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return Js(r,a,e,o,l,c,0),a}function Kh(i,t,e,n,s){let r;if(s===tf(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=sh(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=sh(a/n|0,i[a],i[a+1],r);return r&&Qi(r,r.next)&&(Ks(r),r=r.next),r}function fi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Qi(e,e.next)||_e(e.prev,e,e.next)===0)){if(Ks(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Js(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Zd(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?kd(i,n,s,r):zd(i)){t.push(l.i,i.i,c.i),Ks(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Gd(fi(i),t),Js(i,t,e,n,s,r,2)):a===2&&Vd(i,t,e,n,s,r):Js(fi(i),t,e,n,s,r,1);break}}}function zd(i){let t=i.prev,e=i,n=i.next;if(_e(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),f=Math.max(o,l,c),_=n.next;for(;_!==t;){if(_.x>=h&&_.x<=u&&_.y>=d&&_.y<=f&&xs(s,o,r,l,a,c,_.x,_.y)&&_e(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function kd(i,t,e,n){let s=i.prev,r=i,a=i.next;if(_e(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,l,c),_=Math.min(h,d,u),S=Math.max(o,l,c),p=Math.max(h,d,u),m=Sl(f,_,t,e,n),x=Sl(S,p,t,e,n),A=i.prevZ,M=i.nextZ;for(;A&&A.z>=m&&M&&M.z<=x;){if(A.x>=f&&A.x<=S&&A.y>=_&&A.y<=p&&A!==s&&A!==a&&xs(o,h,l,d,c,u,A.x,A.y)&&_e(A.prev,A,A.next)>=0||(A=A.prevZ,M.x>=f&&M.x<=S&&M.y>=_&&M.y<=p&&M!==s&&M!==a&&xs(o,h,l,d,c,u,M.x,M.y)&&_e(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;A&&A.z>=m;){if(A.x>=f&&A.x<=S&&A.y>=_&&A.y<=p&&A!==s&&A!==a&&xs(o,h,l,d,c,u,A.x,A.y)&&_e(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;M&&M.z<=x;){if(M.x>=f&&M.x<=S&&M.y>=_&&M.y<=p&&M!==s&&M!==a&&xs(o,h,l,d,c,u,M.x,M.y)&&_e(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Gd(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Qi(n,s)&&jh(n,e,e.next,s)&&$s(n,s)&&$s(s,n)&&(t.push(n.i,e.i,s.i),Ks(e),Ks(e.next),e=i=s),e=e.next}while(e!==i);return fi(e)}function Vd(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Kd(a,o)){let l=tu(a,o);a=fi(a,a.next),l=fi(l,l.next),Js(a,t,e,n,s,r,0),Js(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Hd(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Kh(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push($d(c))}s.sort(Wd);for(let r=0;r<s.length;r++)e=Xd(s[r],e);return e}function Wd(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Xd(i,t){let e=qd(i,t);if(!e)return t;let n=tu(e,i);return fi(n,n.next),fi(e,e.next)}function qd(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Qi(i,e))return e;do{if(Qi(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Qh(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);$s(e,i)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&Yd(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function Yd(i,t){return _e(i.prev,i,t.prev)<0&&_e(t.next,i,i.next)<0}function Zd(i,t,e,n){let s=i;do s.z===0&&(s.z=Sl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Jd(s)}function Jd(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Sl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function $d(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Qh(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function xs(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Qh(i,t,e,n,s,r,a,o)}function Kd(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Qd(i,t)&&($s(i,t)&&$s(t,i)&&jd(i,t)&&(_e(i.prev,i,t.prev)||_e(i,t.prev,t))||Qi(i,t)&&_e(i.prev,i,i.next)>0&&_e(t.prev,t,t.next)>0)}function _e(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Qi(i,t){return i.x===t.x&&i.y===t.y}function jh(i,t,e,n){let s=oa(_e(i,t,e)),r=oa(_e(i,t,n)),a=oa(_e(e,n,i)),o=oa(_e(e,n,t));return!!(s!==r&&a!==o||s===0&&aa(i,e,t)||r===0&&aa(i,n,t)||a===0&&aa(e,i,n)||o===0&&aa(e,t,n))}function aa(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function oa(i){return i>0?1:i<0?-1:0}function Qd(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&jh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function $s(i,t){return _e(i.prev,i,i.next)<0?_e(i,t,i.next)>=0&&_e(i,i.prev,t)>=0:_e(i,t,i.prev)<0||_e(i,i.next,t)<0}function jd(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function tu(i,t){let e=bl(i.i,i.x,i.y),n=bl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function sh(i,t,e,n){let s=bl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ks(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function bl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function tf(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Tl=class{static triangulate(t,e,n=2){return Bd(t,e,n)}},xn=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];rh(t),ah(n,t);let a=t.length;e.forEach(rh);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,ah(n,e[l]);let o=Tl.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function rh(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function ah(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Qs=class i extends ye{constructor(t=new di([new tt(.5,.5),new tt(-.5,.5),new tt(-.5,-.5),new tt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Vt(s,3)),this.setAttribute("uv",new Vt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,_=e.bevelSize!==void 0?e.bevelSize:f-.1,S=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:ef,A,M=!1,w,T,g,b;if(m){A=m.getSpacedPoints(h),M=!0,u=!1;let K=m.isCatmullRomCurve3?m.closed:!1;w=m.computeFrenetFrames(h,K),T=new P,g=new P,b=new P}u||(p=0,f=0,_=0,S=0);let I=o.extractPoints(c),R=I.shape,U=I.holes;!xn.isClockWise(R)&&(R=R.reverse());for(let K=0,lt=U.length;K<lt;K++){let rt=U[K];xn.isClockWise(rt)&&(U[K]=rt.reverse())}function N(K){let rt=10000000000000001e-36,bt=K[0];for(let pt=1;pt<=K.length;pt++){let Xt=pt%K.length,It=K[Xt],Kt=It.x-bt.x,te=It.y-bt.y,re=Kt*Kt+te*te,D=Math.max(Math.abs(It.x),Math.abs(It.y),Math.abs(bt.x),Math.abs(bt.y)),Me=rt*D*D;if(re<=Me){K.splice(Xt,1),pt--;continue}bt=It}}N(R),U.forEach(N);let O=U.length,V=R;for(let K=0;K<O;K++){let lt=U[K];R=R.concat(lt)}function q(K,lt,rt){return lt||Ft("ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(lt,rt)}let G=R.length;function Q(K,lt,rt){let bt,pt,Xt,It=K.x-lt.x,Kt=K.y-lt.y,te=rt.x-K.x,re=rt.y-K.y,D=It*It+Kt*Kt,Me=It*re-Kt*te;if(Math.abs(Me)>Number.EPSILON){let Qt=Math.sqrt(D),ce=Math.sqrt(te*te+re*re),at=lt.x-Kt/Qt,xe=lt.y+It/Qt,Ut=rt.x-re/ce,kt=rt.y+te/ce,E=((Ut-at)*re-(kt-xe)*te)/(It*re-Kt*te);bt=at+It*E-K.x,pt=xe+Kt*E-K.y;let v=bt*bt+pt*pt;if(v<=2)return new tt(bt,pt);Xt=Math.sqrt(v/2)}else{let Qt=!1;It>Number.EPSILON?te>Number.EPSILON&&(Qt=!0):It<-Number.EPSILON?te<-Number.EPSILON&&(Qt=!0):Math.sign(Kt)===Math.sign(re)&&(Qt=!0),Qt?(bt=-Kt,pt=It,Xt=Math.sqrt(D)):(bt=It,pt=Kt,Xt=Math.sqrt(D/2))}return new tt(bt/Xt,pt/Xt)}let W=[];for(let K=0,lt=V.length,rt=lt-1,bt=K+1;K<lt;K++,rt++,bt++)rt===lt&&(rt=0),bt===lt&&(bt=0),W[K]=Q(V[K],V[rt],V[bt]);let j=[],ht,St=W.concat();for(let K=0,lt=O;K<lt;K++){let rt=U[K];ht=[];for(let bt=0,pt=rt.length,Xt=pt-1,It=bt+1;bt<pt;bt++,Xt++,It++)Xt===pt&&(Xt=0),It===pt&&(It=0),ht[bt]=Q(rt[bt],rt[Xt],rt[It]);j.push(ht),St=St.concat(ht)}let Wt;if(p===0)Wt=xn.triangulateShape(V,U);else{let K=[],lt=[];for(let rt=0;rt<p;rt++){let bt=rt/p,pt=f*Math.cos(bt*Math.PI/2),Xt=_*Math.sin(bt*Math.PI/2)+S;for(let It=0,Kt=V.length;It<Kt;It++){let te=q(V[It],W[It],Xt);Dt(te.x,te.y,-pt),bt===0&&K.push(te)}for(let It=0,Kt=O;It<Kt;It++){let te=U[It];ht=j[It];let re=[];for(let D=0,Me=te.length;D<Me;D++){let Qt=q(te[D],ht[D],Xt);Dt(Qt.x,Qt.y,-pt),bt===0&&re.push(Qt)}bt===0&&lt.push(re)}}Wt=xn.triangulateShape(K,lt)}let Y=Wt.length,gt=_+S;for(let K=0;K<G;K++){let lt=u?q(R[K],St[K],gt):R[K];M?(g.copy(w.normals[0]).multiplyScalar(lt.x),T.copy(w.binormals[0]).multiplyScalar(lt.y),b.copy(A[0]).add(g).add(T),Dt(b.x,b.y,b.z)):Dt(lt.x,lt.y,0)}for(let K=1;K<=h;K++)for(let lt=0;lt<G;lt++){let rt=u?q(R[lt],St[lt],gt):R[lt];M?(g.copy(w.normals[K]).multiplyScalar(rt.x),T.copy(w.binormals[K]).multiplyScalar(rt.y),b.copy(A[K]).add(g).add(T),Dt(b.x,b.y,b.z)):Dt(rt.x,rt.y,d/h*K)}for(let K=p-1;K>=0;K--){let lt=K/p,rt=f*Math.cos(lt*Math.PI/2),bt=_*Math.sin(lt*Math.PI/2)+S;for(let pt=0,Xt=V.length;pt<Xt;pt++){let It=q(V[pt],W[pt],bt);Dt(It.x,It.y,d+rt)}for(let pt=0,Xt=U.length;pt<Xt;pt++){let It=U[pt];ht=j[pt];for(let Kt=0,te=It.length;Kt<te;Kt++){let re=q(It[Kt],ht[Kt],bt);M?Dt(re.x,re.y+A[h-1].y,A[h-1].x+rt):Dt(re.x,re.y,d+rt)}}}Tt(),Lt();function Tt(){let K=s.length/3;if(u){let lt=0,rt=G*lt;for(let bt=0;bt<Y;bt++){let pt=Wt[bt];fe(pt[2]+rt,pt[1]+rt,pt[0]+rt)}lt=h+p*2,rt=G*lt;for(let bt=0;bt<Y;bt++){let pt=Wt[bt];fe(pt[0]+rt,pt[1]+rt,pt[2]+rt)}}else{for(let lt=0;lt<Y;lt++){let rt=Wt[lt];fe(rt[2],rt[1],rt[0])}for(let lt=0;lt<Y;lt++){let rt=Wt[lt];fe(rt[0]+G*h,rt[1]+G*h,rt[2]+G*h)}}n.addGroup(K,s.length/3-K,0)}function Lt(){let K=s.length/3,lt=0;_t(V,lt),lt+=V.length;for(let rt=0,bt=U.length;rt<bt;rt++){let pt=U[rt];_t(pt,lt),lt+=pt.length}n.addGroup(K,s.length/3-K,1)}function _t(K,lt){let rt=K.length;for(;--rt>=0;){let bt=rt,pt=rt-1;pt<0&&(pt=K.length-1);for(let Xt=0,It=h+p*2;Xt<It;Xt++){let Kt=G*Xt,te=G*(Xt+1),re=lt+bt+Kt,D=lt+pt+Kt,Me=lt+pt+te,Qt=lt+bt+te;Nt(re,D,Me,Qt)}}}function Dt(K,lt,rt){l.push(K),l.push(lt),l.push(rt)}function fe(K,lt,rt){$t(K),$t(lt),$t(rt);let bt=s.length/3,pt=x.generateTopUV(n,s,bt-3,bt-2,bt-1);ie(pt[0]),ie(pt[1]),ie(pt[2])}function Nt(K,lt,rt,bt){$t(K),$t(lt),$t(bt),$t(lt),$t(rt),$t(bt);let pt=s.length/3,Xt=x.generateSideWallUV(n,s,pt-6,pt-3,pt-2,pt-1);ie(Xt[0]),ie(Xt[1]),ie(Xt[3]),ie(Xt[1]),ie(Xt[2]),ie(Xt[3])}function $t(K){s.push(l[K*3+0]),s.push(l[K*3+1]),s.push(l[K*3+2])}function ie(K){r.push(K.x),r.push(K.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return nf(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Da[s.type]().fromJSON(s)),new i(n,t.options)}},ef={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new tt(r,a),new tt(o,l),new tt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[s*3],f=t[s*3+1],_=t[s*3+2],S=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new tt(a,1-l),new tt(c,1-d),new tt(u,1-_),new tt(S,1-m)]:[new tt(o,1-l),new tt(h,1-d),new tt(f,1-_),new tt(p,1-m)]}};function nf(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var js=class i extends Ca{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},tr=class i extends ye{constructor(t=[new tt(0,-.5),new tt(.5,0),new tt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Yt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,d=new P,u=new tt,f=new P,_=new P,S=new P,p=0,m=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:p=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,f.x=m*1,f.y=-p,f.z=m*0,S.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:S.normalize(),l.push(S.x,S.y,S.z);break;default:p=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,f.x=m*1,f.y=-p,f.z=m*0,_.copy(f),f.x+=S.x,f.y+=S.y,f.z+=S.z,f.normalize(),l.push(f.x,f.y,f.z),S.copy(_)}for(let x=0;x<=e;x++){let A=n+x*h*s,M=Math.sin(A),w=Math.cos(A);for(let T=0;T<=t.length-1;T++){d.x=t[T].x*M,d.y=t[T].y,d.z=t[T].x*w,a.push(d.x,d.y,d.z),u.x=x/e,u.y=T/(t.length-1),o.push(u.x,u.y);let g=l[3*T+0]*M,b=l[3*T+1],I=l[3*T+0]*w;c.push(g,b,I)}}for(let x=0;x<e;x++)for(let A=0;A<t.length-1;A++){let M=A+x*t.length,w=M,T=M+t.length,g=M+t.length+1,b=M+1;r.push(w,T,b),r.push(g,b,T)}this.setIndex(r),this.setAttribute("position",new Vt(a,3)),this.setAttribute("uv",new Vt(o,2)),this.setAttribute("normal",new Vt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var pi=class i extends ye{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,f=[],_=[],S=[],p=[];for(let m=0;m<h;m++){let x=m*u-a;for(let A=0;A<c;A++){let M=A*d-r;_.push(M,-x,0),S.push(0,0,1),p.push(A/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let x=0;x<o;x++){let A=x+c*m,M=x+c*(m+1),w=x+1+c*(m+1),T=x+1+c*m;f.push(A,M,T),f.push(M,w,T)}this.setIndex(f),this.setAttribute("position",new Vt(_,3)),this.setAttribute("normal",new Vt(S,3)),this.setAttribute("uv",new Vt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},er=class i extends ye{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],d=t,u=(e-t)/s,f=new P,_=new tt;for(let S=0;S<=s;S++){for(let p=0;p<=n;p++){let m=r+p/n*a;f.x=d*Math.cos(m),f.y=d*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),_.x=(f.x/e+1)/2,_.y=(f.y/e+1)/2,h.push(_.x,_.y)}d+=u}for(let S=0;S<s;S++){let p=S*(n+1);for(let m=0;m<n;m++){let x=m+p,A=x,M=x+n+1,w=x+n+2,T=x+1;o.push(A,M,T),o.push(M,w,T)}}this.setIndex(o),this.setAttribute("position",new Vt(l,3)),this.setAttribute("normal",new Vt(c,3)),this.setAttribute("uv",new Vt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},nr=class i extends ye{constructor(t=new di([new tt(0,.5),new tt(-.5,-.5),new tt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Vt(s,3)),this.setAttribute("normal",new Vt(r,3)),this.setAttribute("uv",new Vt(a,2));function c(h){let d=s.length/3,u=h.extractPoints(e),f=u.shape,_=u.holes;xn.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,m=_.length;p<m;p++){let x=_[p];xn.isClockWise(x)===!0&&(_[p]=x.reverse())}let S=xn.triangulateShape(f,_);for(let p=0,m=_.length;p<m;p++){let x=_[p];f=f.concat(x)}for(let p=0,m=f.length;p<m;p++){let x=f[p];s.push(x.x,x.y,0),r.push(0,0,1),a.push(x.x,x.y)}for(let p=0,m=S.length;p<m;p++){let x=S[p],A=x[0]+d,M=x[1]+d,w=x[2]+d;n.push(A,M,w),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return sf(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function sf(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var ir=class i extends ye{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new P,u=new P,f=[],_=[],S=[],p=[];for(let m=0;m<=n;m++){let x=[],A=m/n,M=a+A*o,w=t*Math.cos(M),T=Math.sqrt(t*t-w*w),g=0;m===0&&a===0?g=.5/e:m===n&&l===Math.PI&&(g=-.5/e);for(let b=0;b<=e;b++){let I=b/e,R=s+I*r;d.x=-T*Math.cos(R),d.y=w,d.z=T*Math.sin(R),_.push(d.x,d.y,d.z),u.copy(d).normalize(),S.push(u.x,u.y,u.z),p.push(I+g,1-A),x.push(c++)}h.push(x)}for(let m=0;m<n;m++)for(let x=0;x<e;x++){let A=h[m][x+1],M=h[m][x],w=h[m+1][x],T=h[m+1][x+1];(m!==0||a>0)&&f.push(A,M,T),(m!==n-1||l<Math.PI)&&f.push(M,w,T)}this.setIndex(f),this.setAttribute("position",new Vt(_,3)),this.setAttribute("normal",new Vt(S,3)),this.setAttribute("uv",new Vt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var sr=class i extends ye{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new P,f=new P,_=new P;for(let S=0;S<=n;S++){let p=a+S/n*o;for(let m=0;m<=s;m++){let x=m/s*r;f.x=(t+e*Math.cos(p))*Math.cos(x),f.y=(t+e*Math.cos(p))*Math.sin(x),f.z=e*Math.sin(p),c.push(f.x,f.y,f.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),_.subVectors(f,u).normalize(),h.push(_.x,_.y,_.z),d.push(m/s),d.push(S/n)}}for(let S=1;S<=n;S++)for(let p=1;p<=s;p++){let m=(s+1)*S+p-1,x=(s+1)*(S-1)+p-1,A=(s+1)*(S-1)+p,M=(s+1)*S+p;l.push(m,x,M),l.push(x,A,M)}this.setIndex(l),this.setAttribute("position",new Vt(c,3)),this.setAttribute("normal",new Vt(h,3)),this.setAttribute("uv",new Vt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var rr=class i extends ye{constructor(t=new hi(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new P,l=new P,c=new tt,h=new P,d=[],u=[],f=[],_=[];S(),this.setIndex(_),this.setAttribute("position",new Vt(d,3)),this.setAttribute("normal",new Vt(u,3)),this.setAttribute("uv",new Vt(f,2));function S(){for(let A=0;A<e;A++)p(A);p(r===!1?e:0),x(),m()}function p(A){h=t.getPointAt(A/e,h);let M=a.normals[A],w=a.binormals[A];for(let T=0;T<=s;T++){let g=T/s*Math.PI*2,b=Math.sin(g),I=-Math.cos(g);l.x=I*M.x+b*w.x,l.y=I*M.y+b*w.y,l.z=I*M.z+b*w.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,d.push(o.x,o.y,o.z)}}function m(){for(let A=1;A<=e;A++)for(let M=1;M<=s;M++){let w=(s+1)*(A-1)+(M-1),T=(s+1)*A+(M-1),g=(s+1)*A+M,b=(s+1)*(A-1)+M;_.push(w,T,b),_.push(T,g,b)}}function x(){for(let A=0;A<=e;A++)for(let M=0;M<=s;M++)c.x=A/e,c.y=M/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Da[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function yi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(oh(s))s.isRenderTargetTexture?(Ot("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(oh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Fe(i){let t={};for(let e=0;e<i.length;e++){let n=yi(i[e]);for(let s in n)t[s]=n[s]}return t}function oh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function rf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function sc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}var eu={clone:yi,merge:Fe},af=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,of=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bn=class extends Sn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=af,this.fragmentShader=of,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=yi(t.uniforms),this.uniformsGroups=rf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Gt().setHex(s.value);break;case"v2":this.uniforms[n].value=new tt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new P().fromArray(s.value);break;case"v4":this.uniforms[n].value=new de().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ht().fromArray(s.value);break;case"m4":this.uniforms[n].value=new oe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ua=class extends bn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ji=class extends Sn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rr,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ar=class extends ji{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new tt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Gt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Gt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Gt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return Yt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Qe('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Qe('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var or=class extends Sn{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Gt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rr,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Fa=class extends Sn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Oh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Oa=class extends Sn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Fi(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function la(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Yn=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ba=class extends Yn{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vl,endingEnd:vl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case yl:r=t,o=2*e-n;break;case Ml:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case yl:a=t,l=2*n-e;break;case Ml:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,_=(n-e)/(s-e),S=_*_,p=S*_,m=-u*p+2*u*S-u*_,x=(1+u)*p+(-1.5-2*u)*S+(-.5+u)*_+1,A=(-1-f)*p+(1.5+f)*S+.5*_,M=f*p-f*S;for(let w=0;w!==o;++w)r[w]=m*a[h+w]+x*a[c+w]+A*a[l+w]+M*a[d+w];return r}},za=class extends Yn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},ka=class extends Yn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ga=class extends Yn{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let _=(n-e)/(s-e),S=1-_;for(let p=0;p!==o;++p)r[p]=a[c+p]*S+a[l+p]*_;return r}let u=o*2,f=t-1;for(let _=0;_!==o;++_){let S=a[c+_],p=a[l+_],m=f*u+_*2,x=d[m],A=d[m+1],M=t*u+_*2,w=h[M],T=h[M+1],g=cf(n,e,x,w,s);r[_]=nu(g,S,A,T,p)}return r}};function nu(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function lf(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function cf(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=nu(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=lf(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Ze=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Fi(e,this.TimeBufferType),this.values=Fi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Fi(t.times,Array),values:Fi(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),la(t.settings)&&(n.settings={inTangents:Fi(t.settings.inTangents,Array),outTangents:Fi(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ka(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new za(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ba(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ga(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case bs:e=this.InterpolantFactoryMethodDiscrete;break;case Sa:e=this.InterpolantFactoryMethodLinear;break;case da:e=this.InterpolantFactoryMethodSmooth;break;case xl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ot("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return bs;case this.InterpolantFactoryMethodLinear:return Sa;case this.InterpolantFactoryMethodSmooth:return da;case this.InterpolantFactoryMethodBezier:return xl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;la(this.settings)&&(lh(this.settings.inTangents,t),lh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;la(this.settings)&&(ch(this.settings.inTangents,t),ch(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ft("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ft("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ft("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ft("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Ju(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ft("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===da,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let _=0;_!==n;++_){let S=e[d+_];if(S!==e[u+_]||S!==e[f+_]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,la(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function lh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function ch(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Ze.prototype.ValueTypeName="";Ze.prototype.TimeBufferType=Float32Array;Ze.prototype.ValueBufferType=Float32Array;Ze.prototype.DefaultInterpolation=Sa;var Zn=class extends Ze{constructor(t,e,n){super(t,e,n)}};Zn.prototype.ValueTypeName="bool";Zn.prototype.ValueBufferType=Array;Zn.prototype.DefaultInterpolation=bs;Zn.prototype.InterpolantFactoryMethodLinear=void 0;Zn.prototype.InterpolantFactoryMethodSmooth=void 0;var Va=class extends Ze{constructor(t,e,n,s){super(t,e,n,s)}};Va.prototype.ValueTypeName="color";var Ha=class extends Ze{constructor(t,e,n,s){super(t,e,n,s)}};Ha.prototype.ValueTypeName="number";var Wa=class extends Yn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)je.slerpFlat(r,0,a,c-o,a,c,l);return r}},lr=class extends Ze{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Wa(this.times,this.values,this.getValueSize(),t)}};lr.prototype.ValueTypeName="quaternion";lr.prototype.InterpolantFactoryMethodSmooth=void 0;var Jn=class extends Ze{constructor(t,e,n){super(t,e,n)}};Jn.prototype.ValueTypeName="string";Jn.prototype.ValueBufferType=Array;Jn.prototype.DefaultInterpolation=bs;Jn.prototype.InterpolantFactoryMethodLinear=void 0;Jn.prototype.InterpolantFactoryMethodSmooth=void 0;var Xa=class extends Ze{constructor(t,e,n,s){super(t,e,n,s)}};Xa.prototype.ValueTypeName="vector";var qa=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],_=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},iu=new qa,Ya=class{constructor(t){this.manager=t!==void 0?t:iu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ya.DEFAULT_MATERIAL_NAME="__DEFAULT";var $n=class extends Ie{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Gt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},cr=class extends $n{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Gt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},_l=new oe,hh=new P,uh=new P,ts=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new tt(512,512),this.mapType=He,this.map=null,this.mapPass=null,this.matrix=new oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xn,this._frameExtents=new tt(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;hh.setFromMatrixPosition(t.matrixWorld),e.position.copy(hh),uh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(uh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){_l.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(_l,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Vi||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(_l)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ca=new P,ha=new je,gn=new P,hr=class extends Ie{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=Ke,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ca,ha,gn),gn.x===1&&gn.y===1&&gn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ca,ha,gn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(ca,ha,gn),gn.x===1&&gn.y===1&&gn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ca,ha,gn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Hn=new P,dh=new tt,fh=new tt,Re=class extends hr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=li*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(vs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return li*2*Math.atan(Math.tan(vs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Hn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Hn.x,Hn.y).multiplyScalar(-t/Hn.z),Hn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hn.x,Hn.y).multiplyScalar(-t/Hn.z)}getViewSize(t,e){return this.getViewBounds(t,dh,fh),e.subVectors(fh,dh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(vs*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Al=class extends ts{constructor(){super(new Re(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=li*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},ur=class extends $n{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.target=new Ie,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Al}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},El=class extends ts{constructor(){super(new Re(90,1,.5,500)),this.isPointLightShadow=!0}},dr=class extends $n{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new El}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},fr=class extends hr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},wl=class extends ts{constructor(){super(new fr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},pr=class extends $n{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.target=new Ie,this.shadow=new wl}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},mr=class extends $n{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var Oi=-90,Bi=1,es=class extends Ie{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Re(Oi,Bi,t,e);s.layers=this.layers,this.add(s);let r=new Re(Oi,Bi,t,e);r.layers=this.layers,this.add(r);let a=new Re(Oi,Bi,t,e);a.layers=this.layers,this.add(a);let o=new Re(Oi,Bi,t,e);o.layers=this.layers,this.add(o);let l=new Re(Oi,Bi,t,e);l.layers=this.layers,this.add(l);let c=new Re(Oi,Bi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Ke)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Vi)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=S,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Za=class extends Re{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var rc="\\[\\]\\.:\\/",hf=new RegExp("["+rc+"]","g"),ac="[^"+rc+"]",uf="[^"+rc.replace("\\.","")+"]",df=/((?:WC+[\/:])*)/.source.replace("WC",ac),ff=/(WCOD+)?/.source.replace("WCOD",uf),pf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ac),mf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ac),gf=new RegExp("^"+df+ff+pf+mf+"$"),_f=["material","materials","bones","map"],ua=["__proto__","constructor","prototype"],Rl=class{constructor(t,e,n){let s=n||me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},me=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(hf,"")}static parseTrackName(t){let e=gf.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);_f.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ot("PropertyBinding: No target node found for track: "+this.path+".");return}if(ua.includes(n)||ua.includes(e.objectIndex)||ua.includes(s)||ua.includes(r)){Ft("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ft("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ft("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ft("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ft("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ft("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Ft("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Ft("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};me.Composite=Rl;me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};me.prototype.GetterByBindingType=[me.prototype._getValue_direct,me.prototype._getValue_array,me.prototype._getValue_arrayElement,me.prototype._getValue_toArray];me.prototype.SetterByBindingTypeAndVersioning=[[me.prototype._setValue_direct,me.prototype._setValue_direct_setNeedsUpdate,me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[me.prototype._setValue_array,me.prototype._setValue_array_setNeedsUpdate,me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[me.prototype._setValue_arrayElement,me.prototype._setValue_arrayElement_setNeedsUpdate,me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[me.prototype._setValue_fromArray,me.prototype._setValue_fromArray_setNeedsUpdate,me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var h0=new Float32Array(1);var Cl=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function oc(i,t,e,n){let s=xf(n);switch(e){case ql:return i*t;case ss:return i*t/s.components*s.byteLength;case to:return i*t/s.components*s.byteLength;case jn:return i*t*2/s.components*s.byteLength;case eo:return i*t*2/s.components*s.byteLength;case Yl:return i*t*3/s.components*s.byteLength;case fn:return i*t*4/s.components*s.byteLength;case no:return i*t*4/s.components*s.byteLength;case Sr:case br:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Tr:case Ar:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case so:case ao:return Math.max(i,16)*Math.max(t,8)/4;case io:case ro:return Math.max(i,8)*Math.max(t,8)/2;case oo:case lo:case ho:case uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case co:case Er:case fo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case po:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case mo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case go:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case _o:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case xo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case vo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case yo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Mo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case So:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case bo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case To:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ao:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Eo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case wo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ro:case Co:case Io:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Po:case Lo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case wr:case Do:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function xf(i){switch(i){case He:case Vl:return{byteLength:1,components:1};case is:case Hl:case dn:return{byteLength:2,components:1};case Qa:case ja:return{byteLength:2,components:4};case un:case Ka:case Je:return{byteLength:4,components:1};case Wl:case Xl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ot("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Au(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function yf(i){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,d),l.onUploadCallback();let _;if(h instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)_=i.HALF_FLOAT;else if(h instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=i.SHORT;else if(h instanceof Uint32Array)_=i.UNSIGNED_INT;else if(h instanceof Int32Array)_=i.INT;else if(h instanceof Int8Array)_=i.BYTE;else if(h instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let _=1;_<u.length;_++){let S=u[f],p=u[_];p.start<=S.start+S.count+1?S.count=Math.max(S.count,p.start+p.count-S.start):(++f,u[f]=p)}u.length=f+1;for(let _=0,S=u.length;_<S;_++){let p=u[_];i.bufferSubData(h,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Mf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sf=`#ifdef USE_ALPHAHASH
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
#endif`,bf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Af=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ef=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wf=`#ifdef USE_AOMAP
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
#endif`,Rf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cf=`#ifdef USE_BATCHING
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
#endif`,If=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Pf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Lf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Df=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Nf=`#ifdef USE_IRIDESCENCE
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
#endif`,Uf=`#ifdef USE_BUMPMAP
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
#endif`,Ff=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Of=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Gf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Vf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Hf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Wf=`#define PI 3.141592653589793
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
} // validated`,Xf=`vec3 transformedNormal = objectNormal;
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
#endif`,qf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Yf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$f="gl_FragColor = linearToOutputTexel( gl_FragColor );",Kf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qf=`#ifdef USE_ENVMAP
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
#endif`,jf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,tp=`#ifdef USE_ENVMAP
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
#endif`,ep=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,np=`#ifdef USE_ENVMAP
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
#endif`,ip=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ap=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,op=`#ifdef USE_GRADIENTMAP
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
}`,lp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,up=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,dp=`#ifdef USE_ANISOTROPY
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
#endif`,fp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_p=`PhysicalMaterial material;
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
#endif`,xp=`uniform sampler2D dfgLUT;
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
}`,vp=`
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
#endif`,yp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Mp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,bp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ap=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ep=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Rp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ip=`#if defined( USE_POINTS_UV )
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
#endif`,Pp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Lp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Dp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Np=`#if defined( USE_MORPHCOLORS )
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
#endif`,Up=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fp=`#ifdef USE_MORPHTARGETS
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
#endif`,Op=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,kp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Hp=`#ifdef USE_NORMALMAP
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
#endif`,Wp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Yp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$p=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Kp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Qp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,em=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,nm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,im=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,rm=`float getShadowMask() {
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
}`,am=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,om=`#ifdef USE_SKINNING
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
#endif`,lm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cm=`#ifdef USE_SKINNING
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
#endif`,hm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,um=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,pm=`#ifdef USE_TRANSMISSION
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
#endif`,mm=`#ifdef USE_TRANSMISSION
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
#endif`,gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ym=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Mm=`uniform sampler2D t2D;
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
}`,Sm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bm=`uniform float backgroundBlurriness;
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
}`,Tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Am=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Em=`#include <common>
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
}`,wm=`#if DEPTH_PACKING == 3200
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
}`,Rm=`#define DISTANCE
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
}`,Cm=`#define DISTANCE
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
}`,Im=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Pm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lm=`uniform float scale;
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
}`,Dm=`uniform vec3 diffuse;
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
}`,Nm=`#include <common>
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
}`,Um=`uniform vec3 diffuse;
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
}`,Fm=`#define LAMBERT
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
}`,Om=`#define LAMBERT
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
}`,Bm=`#define MATCAP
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
}`,zm=`#define MATCAP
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
}`,km=`#define NORMAL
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
}`,Gm=`#define NORMAL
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
}`,Vm=`#define PHONG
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
}`,Hm=`#define PHONG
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
}`,Wm=`#define STANDARD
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
}`,Xm=`#define STANDARD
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
}`,qm=`#define TOON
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
}`,Ym=`#define TOON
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
}`,Zm=`uniform float size;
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
}`,Jm=`uniform vec3 diffuse;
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
}`,$m=`#include <common>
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
}`,Km=`uniform vec3 color;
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
}`,Qm=`uniform float rotation;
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
}`,jm=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:Mf,alphahash_pars_fragment:Sf,alphamap_fragment:bf,alphamap_pars_fragment:Tf,alphatest_fragment:Af,alphatest_pars_fragment:Ef,aomap_fragment:wf,aomap_pars_fragment:Rf,batching_pars_vertex:Cf,batching_vertex:If,begin_vertex:Pf,beginnormal_vertex:Lf,bsdfs:Df,iridescence_fragment:Nf,bumpmap_pars_fragment:Uf,clipping_planes_fragment:Ff,clipping_planes_pars_fragment:Of,clipping_planes_pars_vertex:Bf,clipping_planes_vertex:zf,color_fragment:kf,color_pars_fragment:Gf,color_pars_vertex:Vf,color_vertex:Hf,common:Wf,defaultnormal_vertex:Xf,displacementmap_pars_vertex:qf,displacementmap_vertex:Yf,emissivemap_fragment:Zf,emissivemap_pars_fragment:Jf,colorspace_fragment:$f,colorspace_pars_fragment:Kf,envmap_fragment:Qf,envmap_common_pars_fragment:jf,envmap_pars_fragment:tp,envmap_pars_vertex:ep,envmap_physical_pars_fragment:dp,envmap_vertex:np,fog_vertex:ip,fog_pars_vertex:sp,fog_fragment:rp,fog_pars_fragment:ap,gradientmap_pars_fragment:op,lightmap_pars_fragment:lp,lights_lambert_fragment:cp,lights_lambert_pars_fragment:hp,lights_pars_begin:up,lights_toon_fragment:fp,lights_toon_pars_fragment:pp,lights_phong_fragment:mp,lights_phong_pars_fragment:gp,lights_physical_fragment:_p,lights_physical_pars_fragment:xp,lights_fragment_begin:vp,lights_fragment_maps:yp,lights_fragment_end:Mp,lightprobes_pars_fragment:Sp,logdepthbuf_fragment:bp,logdepthbuf_pars_fragment:Tp,logdepthbuf_pars_vertex:Ap,logdepthbuf_vertex:Ep,map_fragment:wp,map_pars_fragment:Rp,map_particle_fragment:Cp,map_particle_pars_fragment:Ip,metalnessmap_fragment:Pp,metalnessmap_pars_fragment:Lp,morphinstance_vertex:Dp,morphcolor_vertex:Np,morphnormal_vertex:Up,morphtarget_pars_vertex:Fp,morphtarget_vertex:Op,normal_fragment_begin:Bp,normal_fragment_maps:zp,normal_pars_fragment:kp,normal_pars_vertex:Gp,normal_vertex:Vp,normalmap_pars_fragment:Hp,clearcoat_normal_fragment_begin:Wp,clearcoat_normal_fragment_maps:Xp,clearcoat_pars_fragment:qp,iridescence_pars_fragment:Yp,opaque_fragment:Zp,packing:Jp,premultiplied_alpha_fragment:$p,project_vertex:Kp,dithering_fragment:Qp,dithering_pars_fragment:jp,roughnessmap_fragment:tm,roughnessmap_pars_fragment:em,shadowmap_pars_fragment:nm,shadowmap_pars_vertex:im,shadowmap_vertex:sm,shadowmask_pars_fragment:rm,skinbase_vertex:am,skinning_pars_vertex:om,skinning_vertex:lm,skinnormal_vertex:cm,specularmap_fragment:hm,specularmap_pars_fragment:um,tonemapping_fragment:dm,tonemapping_pars_fragment:fm,transmission_fragment:pm,transmission_pars_fragment:mm,uv_pars_fragment:gm,uv_pars_vertex:_m,uv_vertex:xm,worldpos_vertex:vm,background_vert:ym,background_frag:Mm,backgroundCube_vert:Sm,backgroundCube_frag:bm,cube_vert:Tm,cube_frag:Am,depth_vert:Em,depth_frag:wm,distance_vert:Rm,distance_frag:Cm,equirect_vert:Im,equirect_frag:Pm,linedashed_vert:Lm,linedashed_frag:Dm,meshbasic_vert:Nm,meshbasic_frag:Um,meshlambert_vert:Fm,meshlambert_frag:Om,meshmatcap_vert:Bm,meshmatcap_frag:zm,meshnormal_vert:km,meshnormal_frag:Gm,meshphong_vert:Vm,meshphong_frag:Hm,meshphysical_vert:Wm,meshphysical_frag:Xm,meshtoon_vert:qm,meshtoon_frag:Ym,points_vert:Zm,points_frag:Jm,shadow_vert:$m,shadow_frag:Km,sprite_vert:Qm,sprite_frag:jm},Lr=class extends qe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Bs(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new qn(5,5,5),r=new bn({name:"CubemapFromEquirect",uniforms:yi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Pe,blending:gi});r.uniforms.tEquirect.value=e;let a=new Ve(s,r),o=e.minFilter;return e.minFilter===xi&&(e.minFilter=Ce),new es(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Oo=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new es(1,10,null),this._boxMesh=new Ve(new qn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Fn||t.mapping===Qn?(this._cubemapMaterial===null&&(this._cubemapMaterial=ru(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=su(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ru(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=su(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Bo(i,t,e){return new Lr(i,{minFilter:xi,generateMipmaps:t,type:dn,colorSpace:Ts,depthBuffer:e})}function as(i,t,e){return new bn({name:i,uniforms:t,vertexShader:Jt.cube_vert,fragmentShader:e,side:Pe,blending:gi,depthTest:!1,depthWrite:!1})}function su(i){return as(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ru(i){return as(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var tg=256,au=256,eg=512,hc=class{constructor(t){this._cubeMapGenerator=new Oo(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Cr(6/r),16),tg),o=Math.min(2*a,au),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Bo(a,!1,!1),n.texture.minFilter=Ce);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=ng());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Fn||t.mapping===Qn?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Cr(s),au),eg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Bo(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function ng(){return as("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var yt={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},wn={basic:{uniforms:Fe([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:Fe([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Gt(0)},envMapIntensity:{value:1}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:Fe([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:Fe([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:Fe([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new Gt(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:Fe([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:Fe([yt.points,yt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:Fe([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:Fe([yt.common,yt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:Fe([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:Fe([yt.sprite,yt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distance:{uniforms:Fe([yt.common,yt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distance_vert,fragmentShader:Jt.distance_frag},shadow:{uniforms:Fe([yt.lights,yt.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};wn.physical={uniforms:Fe([wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ht},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var Uo={r:0,b:0,g:0},ig=new oe,Eu=new Ht;Eu.set(-1,0,0,0,1,0,0,0,1);function sg(i,t,e,n,s,r){let a=new Gt(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,_=null;function S(w){let T=w.isScene===!0?w.background:null;if(T&&T.isTexture){let g=T.mapping;(g===Fn||g===Qn||g===yr||g===Mr)&&w.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=p(w):T=t.get(T)}return T}function p(w){let T=w.background,g=f.get(w);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},f.set(w,g));let b=w.backgroundBlurriness;if(g.texture!==T||g.version!==T.pmremVersion||g.blurriness!==b){let I=T.image;if(!(I&&(T.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;_===null&&(_=new hc(i)),g.renderTarget=_.fromTexture(T,b,g.renderTarget),g.texture!==T&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),T.addEventListener("dispose",g.onTextureDispose),g.texture=T),g.version=T.pmremVersion,g.blurriness=b}return g.renderTarget.texture}function m(w){let T=!1,g=S(w);g===null?A(a,o):g&&g.isColor&&(A(g,1),T=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(w,T){let g=S(T);g&&g.isCubeTexture?(c===void 0&&(c=new Ve(new qn(1,1,1),new bn({name:"BackgroundCubeMaterial",uniforms:yi(wn.backgroundCube.uniforms),vertexShader:wn.backgroundCube.vertexShader,fragmentShader:wn.backgroundCube.fragmentShader,side:Pe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,I,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ig.makeRotationFromEuler(T.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Eu),c.material.toneMapped=ne.getTransfer(g.colorSpace)!==le,(h!==g||d!==g.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=g,d=g.version,u=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new Ve(new pi(2,2),new bn({name:"BackgroundMaterial",uniforms:yi(wn.background.uniforms),vertexShader:wn.background.vertexShader,fragmentShader:wn.background.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=ne.getTransfer(g.colorSpace)!==le,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||d!==g.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=g,d=g.version,u=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function A(w,T){w.getRGB(Uo,sc(i)),e.buffers.color.setClear(Uo.r,Uo.g,Uo.b,T,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(w,T=1){a.set(w),o=T,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,A(a,o)},render:m,addToRenderList:x,dispose:M}}function rg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(U,F,N,O,V){let q=!1,G=d(U,O,N,F);r!==G&&(r=G,c(r.object)),q=f(U,O,N,V),q&&_(U,O,N,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,M(U,F,N,O),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return i.createVertexArray()}function c(U){return i.bindVertexArray(U)}function h(U){return i.deleteVertexArray(U)}function d(U,F,N,O){let V=O.wireframe===!0,q=n[F.id];q===void 0&&(q={},n[F.id]=q);let G=U.isInstancedMesh===!0?U.id:0,Q=q[G];Q===void 0&&(Q={},q[G]=Q);let W=Q[N.id];W===void 0&&(W={},Q[N.id]=W);let j=W[V];return j===void 0&&(j=u(l()),W[V]=j),j}function u(U){let F=[],N=[],O=[];for(let V=0;V<e;V++)F[V]=0,N[V]=0,O[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:N,attributeDivisors:O,object:U,attributes:{},index:null}}function f(U,F,N,O){let V=r.attributes,q=F.attributes,G=0,Q=N.getAttributes();for(let W in Q)if(Q[W].location>=0){let ht=V[W],St=q[W];if(St===void 0&&(W==="instanceMatrix"&&U.instanceMatrix&&(St=U.instanceMatrix),W==="instanceColor"&&U.instanceColor&&(St=U.instanceColor)),ht===void 0||ht.attribute!==St||St&&ht.data!==St.data)return!0;G++}return r.attributesNum!==G||r.index!==O}function _(U,F,N,O){let V={},q=F.attributes,G=0,Q=N.getAttributes();for(let W in Q)if(Q[W].location>=0){let ht=q[W];ht===void 0&&(W==="instanceMatrix"&&U.instanceMatrix&&(ht=U.instanceMatrix),W==="instanceColor"&&U.instanceColor&&(ht=U.instanceColor));let St={};St.attribute=ht,ht&&ht.data&&(St.data=ht.data),V[W]=St,G++}r.attributes=V,r.attributesNum=G,r.index=O}function S(){let U=r.newAttributes;for(let F=0,N=U.length;F<N;F++)U[F]=0}function p(U){m(U,0)}function m(U,F){let N=r.newAttributes,O=r.enabledAttributes,V=r.attributeDivisors;N[U]=1,O[U]===0&&(i.enableVertexAttribArray(U),O[U]=1),V[U]!==F&&(i.vertexAttribDivisor(U,F),V[U]=F)}function x(){let U=r.newAttributes,F=r.enabledAttributes;for(let N=0,O=F.length;N<O;N++)F[N]!==U[N]&&(i.disableVertexAttribArray(N),F[N]=0)}function A(U,F,N,O,V,q,G){G===!0?i.vertexAttribIPointer(U,F,N,V,q):i.vertexAttribPointer(U,F,N,O,V,q)}function M(U,F,N,O){S();let V=O.attributes,q=N.getAttributes(),G=F.defaultAttributeValues;for(let Q in q){let W=q[Q];if(W.location>=0){let j=V[Q];if(j===void 0&&(Q==="instanceMatrix"&&U.instanceMatrix&&(j=U.instanceMatrix),Q==="instanceColor"&&U.instanceColor&&(j=U.instanceColor)),j!==void 0){let ht=j.normalized,St=j.itemSize,Wt=t.get(j);if(Wt===void 0)continue;let Y=Wt.buffer,gt=Wt.type,Tt=Wt.bytesPerElement,Lt=gt===i.INT||gt===i.UNSIGNED_INT||j.gpuType===Ka;if(j.isInterleavedBufferAttribute){let _t=j.data,Dt=_t.isInterleavedBuffer===!0?_t.stride:_t.itemSize,fe=j.offset;if(_t.isInstancedInterleavedBuffer||_t.isInstancedBufferAttribute){for(let Nt=0;Nt<W.locationSize;Nt++)m(W.location+Nt,_t.meshPerAttribute);U.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let Nt=0;Nt<W.locationSize;Nt++)p(W.location+Nt);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let Nt=0;Nt<W.locationSize;Nt++)A(W.location+Nt,St/W.locationSize,gt,ht,Dt*Tt,(fe+St/W.locationSize*Nt)*Tt,Lt)}else{if(j.isInstancedBufferAttribute){for(let _t=0;_t<W.locationSize;_t++)m(W.location+_t,j.meshPerAttribute);U.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let _t=0;_t<W.locationSize;_t++)p(W.location+_t);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let _t=0;_t<W.locationSize;_t++)A(W.location+_t,St/W.locationSize,gt,ht,St*Tt,St/W.locationSize*_t*Tt,Lt)}}else if(G!==void 0){let ht=G[Q];if(ht!==void 0)switch(ht.length){case 2:i.vertexAttrib2fv(W.location,ht);break;case 3:i.vertexAttrib3fv(W.location,ht);break;case 4:i.vertexAttrib4fv(W.location,ht);break;default:i.vertexAttrib1fv(W.location,ht)}}}}x()}function w(){I();for(let U in n){let F=n[U];for(let N in F){let O=F[N];for(let V in O){let q=O[V];for(let G in q)h(q[G].object),delete q[G];delete O[V]}}delete n[U]}}function T(U){if(n[U.id]===void 0)return;let F=n[U.id];for(let N in F){let O=F[N];for(let V in O){let q=O[V];for(let G in q)h(q[G].object),delete q[G];delete O[V]}}delete n[U.id]}function g(U){for(let F in n){let N=n[F];for(let O in N){let V=N[O];if(V[U.id]===void 0)continue;let q=V[U.id];for(let G in q)h(q[G].object),delete q[G];delete V[U.id]}}}function b(U){for(let F in n){let N=n[F],O=U.isInstancedMesh===!0?U.id:0,V=N[O];if(V!==void 0){for(let q in V){let G=V[q];for(let Q in G)h(G[Q].object),delete G[Q];delete V[q]}delete N[O],Object.keys(N).length===0&&delete n[F]}}}function I(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfObject:b,releaseStatesOfProgram:g,initAttributes:S,enableAttribute:p,disableUnusedAttributes:x}}function ag(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function og(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==fn&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let b=g===dn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==He&&g!==Je&&!b&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ot("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Ot("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Ot("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:_,maxTextureSize:S,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:x,maxVaryings:A,maxFragmentUniforms:M,maxSamples:w,samples:T}}function lg(i){let t=this,e=null,n=0,s=!1,r=!1,a=new cn,o=new Ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let _=d.clippingPlanes,S=d.clipIntersection,p=d.clipShadows,m=i.get(d);if(!s||_===null||_.length===0||r&&!p)r?h(null):c();else{let x=r?0:n,A=x*4,M=m.clippingState||null;l.value=M,M=h(_,u,A,f);for(let w=0;w!==A;++w)M[w]=e[w];m.clippingState=M,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,_){let S=d!==null?d.length:0,p=null;if(S!==0){if(p=l.value,_!==!0||p===null){let m=f+S*4,x=u.matrixWorldInverse;o.getNormalMatrix(x),(p===null||p.length<m)&&(p=new Float32Array(m));for(let A=0,M=f;A!==S;++A,M+=4)a.copy(d[A]).applyMatrix4(x,o),a.normal.toArray(p,M),p[M+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,p}}var ou=256,cg=3,hg=20,wu=256,Ru=16,ug=3,dg=new P,fg=new Gt,zo=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Oo(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=dg}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,_=l.autoClearStencil,S=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(t.background=l.getClearColor(fg));let p=new es(n,s,h);return p.position.copy(o),p.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=_,t.background=S,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ou,Cr(t))}_fromTexture(t,e){t.mapping===Fn||t.mapping===Qn?this._setSize(t.image.length===0?ou:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Bo(t,!1,!1),n=Math.log2(t)-cg;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Bo(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=pg(),this._integrationMaterial=mg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Ru);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-ug)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(wu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=gg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function pg(){return as("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${wu}u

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
	`)}function mg(){return as("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ru}},`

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
	`)}function gg(){return as("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${hg}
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
	`)}function _g(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===yr||f===Mr)if(t.has(u)){let _=t.get(u).texture;return o(_,u.mapping)}else{let _=u.image;if(_&&_.height>0){let S=new Lr(_.height);return S.fromEquirectangularTexture(i,u),t.set(u,S),u.addEventListener("dispose",c),o(S.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,_=f===yr||f===Mr,S=f===Fn||f===Qn;if(_||S){let p=e.get(u),m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new zo(i)),p=_?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let x=u.image;return _&&x&&x.height>0||S&&x&&l(x)?(n===null&&(n=new zo(i)),p=_?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,f){return f===yr?u.mapping=Fn:f===Mr&&(u.mapping=Qn),u}function l(u){let f=0,_=6;for(let S=0;S<_;S++)u[S]!==void 0&&f++;return f===_}function c(u){let f=u.target;f.removeEventListener("dispose",c);let _=t.get(f);_!==void 0&&(t.delete(f),_.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let _=e.get(f);_!==void 0&&(e.delete(f),_.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function xg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Qe("WebGLRenderer: "+n+" extension not supported."),s}}}function vg(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(let p in _.attributes)t.remove(_.attributes[p]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let S=r.get(_);S&&(t.remove(S),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function c(_,S){return s[S.id]!==void 0||(S.addEventListener("dispose",o),s[S.id]=new WeakRef(S),a.register(S,S.id,S),e.memory.geometries++),S}function h(_){let S=_.attributes;for(let p in S)t.update(S[p],i.ARRAY_BUFFER)}function d(_){let S=_.index,p=_.attributes.position,m=0;if(p===void 0)return;let x=S!==null?S.count:p.count-1,A=p.count>=65535?Ds:Ls,M=new A(Math.ceil(x/3)*6,1),w=M.array;if(S!==null){let g=S.array;m=S.version;for(let b=0,I=0;b<x;b+=3){let R=g[b+0],U=g[b+1],F=g[b+2];w[I++]=R,w[I++]=U,w[I++]=U,w[I++]=F,w[I++]=F,w[I++]=R}}else{m=p.version;for(let g=0,b=0;g<x;g+=3){let I=g+0,R=g+1,U=g+2;w[b++]=I,w[b++]=R,w[b++]=R,w[b++]=U,w[b++]=U,w[b++]=I}}M.version=m;let T=r.get(_);T&&t.remove(T),r.set(_,M)}function u(_){let S=r.get(_);if(S){let p=_.index;p!==null&&S.version<p.version&&d(_)}else d(_);return r.get(_)}function f(){for(let _ in s){let S=s[_].deref();S!==void 0&&l(S)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function yg(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),e.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let S=0;for(let p=0;p<f;p++)S+=u[p];e.update(S,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Mg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Ft("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Sg(i,t,e){let n=new WeakMap,s=new de;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let I=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],A=0;f===!0&&(A=1),_===!0&&(A=2),S===!0&&(A=3);let M=o.attributes.position.count*A,w=1;M>t.maxTextureSize&&(w=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let T=new Float32Array(M*w*4*d),g=new Rs(T,M,w,d);g.type=Je,g.needsUpdate=!0;let b=A*4;for(let R=0;R<d;R++){let U=p[R],F=m[R],N=x[R],O=M*w*4*R;for(let V=0;V<U.count;V++){let q=V*b;f===!0&&(s.fromBufferAttribute(U,V),T[O+q+0]=s.x,T[O+q+1]=s.y,T[O+q+2]=s.z,T[O+q+3]=0),_===!0&&(s.fromBufferAttribute(F,V),T[O+q+4]=s.x,T[O+q+5]=s.y,T[O+q+6]=s.z,T[O+q+7]=0),S===!0&&(s.fromBufferAttribute(N,V),T[O+q+8]=s.x,T[O+q+9]=s.y,T[O+q+10]=s.z,T[O+q+11]=N.itemSize===4?s.w:1)}}u={count:d,texture:g,size:new tt(M,w)},n.set(o,u),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let S=0;S<c.length;S++)f+=c[S];let _=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function bg(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Tg={[Fl]:"LINEAR_TONE_MAPPING",[Ol]:"REINHARD_TONE_MAPPING",[Bl]:"CINEON_TONE_MAPPING",[_r]:"ACES_FILMIC_TONE_MAPPING",[xr]:"AGX_TONE_MAPPING",[vr]:"NEUTRAL_TONE_MAPPING",[zl]:"CUSTOM_TONE_MAPPING"};function Ag(i,t,e,n,s,r){let a=new qe(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ye;h.setAttribute("position",new Vt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Vt([0,2,0,0,2,0],2));let d=new Ua({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ve(h,d),f=new fr(-1,1,1,-1,0,1),_=null,S=null,p=!1,m,x=null,A=[],M=!1,w=performance.now();this.setSize=function(T,g){a.setSize(T,g),o!==null&&o.setSize(T,g),l!==null&&l.setSize(T,g);for(let b=0;b<A.length;b++){let I=A[b];I.setSize&&I.setSize(T,g)}},this.setEffects=function(T){A=T,M=A.length>0&&A[0].isRenderPass===!0;let g=a.width,b=a.height;A.length>0&&o===null&&(o=new qe(g,b,{type:dn,depthBuffer:!1,stencilBuffer:!1}),l=new qe(g,b,{type:dn,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&A.some(R=>R.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new Un(g,b),r===!0&&(c.format=An,c.type=vi)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let R=0;R<A.length;R++){let U=A[R];U.setSize&&U.setSize(g,b),I&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(T,g){if(p||T.toneMapping===en&&A.length===0)return!1;if(x=g,g!==null){let b=g.width,I=g.height;(a.width!==b||a.height!==I)&&this.setSize(b,I)}return M===!1&&T.setRenderTarget(a),m=T.toneMapping,T.toneMapping=en,!0},this.hasRenderPass=function(){return M},this.end=function(T){T.toneMapping=m,p=!0;let g=performance.now(),b=(g-w)/1e3;w=g;let I=a,R=o;for(let U=0;U<A.length;U++){let F=A[U];F.enabled!==!1&&(F.render(T,R,I,b),F.needsSwap!==!1&&(I=R,R=R===o?l:o))}if(_!==T.outputColorSpace||S!==T.toneMapping){_=T.outputColorSpace,S=T.toneMapping,d.defines={},ne.getTransfer(_)===le&&(d.defines.SRGB_TRANSFER="");let U=Tg[S];U&&(d.defines[U]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=I.texture,T.setRenderTarget(x),T.render(u,f),x=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var Cu=new ke,Iu=new Un(1,1),Pu=new ks(1),Lu=new Rs,Du=new Aa,Nu=new Bs,lu=[],cu=[],hu=new Float32Array(16),uu=new Float32Array(9),du=new Float32Array(4);function os(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=lu[s];if(r===void 0&&(r=new Float32Array(s),lu[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ae(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ee(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Go(i,t){let e=cu[t];e===void 0&&(e=new Int32Array(t),cu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Eg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function wg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;i.uniform2fv(this.addr,t),Ee(e,t)}}function Rg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ae(e,t))return;i.uniform3fv(this.addr,t),Ee(e,t)}}function Cg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;i.uniform4fv(this.addr,t),Ee(e,t)}}function Ig(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ee(e,t)}else{if(Ae(e,n))return;du.set(n),i.uniformMatrix2fv(this.addr,!1,du),Ee(e,n)}}function Pg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ee(e,t)}else{if(Ae(e,n))return;uu.set(n),i.uniformMatrix3fv(this.addr,!1,uu),Ee(e,n)}}function Lg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ee(e,t)}else{if(Ae(e,n))return;hu.set(n),i.uniformMatrix4fv(this.addr,!1,hu),Ee(e,n)}}function Dg(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Ng(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;i.uniform2iv(this.addr,t),Ee(e,t)}}function Ug(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;i.uniform3iv(this.addr,t),Ee(e,t)}}function Fg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;i.uniform4iv(this.addr,t),Ee(e,t)}}function Og(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Bg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;i.uniform2uiv(this.addr,t),Ee(e,t)}}function zg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;i.uniform3uiv(this.addr,t),Ee(e,t)}}function kg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;i.uniform4uiv(this.addr,t),Ee(e,t)}}function Vo(i){return i.version===0&&(i.compareFunction=$l,i.needsUpdate=!0),i}function Gg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Vo(Iu):r=Cu,e.setTexture2D(t||r,s)}function Vg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Du,s)}function Hg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Vo(Pu):r=Nu,e.setTextureCube(t||r,s)}function Wg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Lu,s)}function Xg(i){switch(i){case 5126:return Eg;case 35664:return wg;case 35665:return Rg;case 35666:return Cg;case 35674:return Ig;case 35675:return Pg;case 35676:return Lg;case 5124:case 35670:return Dg;case 35667:case 35671:return Ng;case 35668:case 35672:return Ug;case 35669:case 35673:return Fg;case 5125:return Og;case 36294:return Bg;case 36295:return zg;case 36296:return kg;case 35678:case 36198:case 36298:case 36306:case 35682:return Gg;case 35679:case 36299:case 36307:return Vg;case 35680:case 36300:case 36308:case 36293:return Hg;case 36289:case 36303:case 36311:case 36292:return Wg}}function qg(i,t){i.uniform1fv(this.addr,t)}function Yg(i,t){let e=os(t,this.size,2);i.uniform2fv(this.addr,e)}function Zg(i,t){let e=os(t,this.size,3);i.uniform3fv(this.addr,e)}function Jg(i,t){let e=os(t,this.size,4);i.uniform4fv(this.addr,e)}function $g(i,t){let e=os(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Kg(i,t){let e=os(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Qg(i,t){let e=os(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function jg(i,t){i.uniform1iv(this.addr,t)}function t_(i,t){i.uniform2iv(this.addr,t)}function e_(i,t){i.uniform3iv(this.addr,t)}function n_(i,t){i.uniform4iv(this.addr,t)}function i_(i,t){i.uniform1uiv(this.addr,t)}function s_(i,t){i.uniform2uiv(this.addr,t)}function r_(i,t){i.uniform3uiv(this.addr,t)}function a_(i,t){i.uniform4uiv(this.addr,t)}function o_(i,t,e){let n=this.cache,s=t.length,r=Go(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Ee(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Vo(Iu):a=Cu;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function l_(i,t,e){let n=this.cache,s=t.length,r=Go(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Ee(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Du,r[a])}function c_(i,t,e){let n=this.cache,s=t.length,r=Go(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Ee(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Vo(Pu):a=Nu;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function h_(i,t,e){let n=this.cache,s=t.length,r=Go(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Ee(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Lu,r[a])}function u_(i){switch(i){case 5126:return qg;case 35664:return Yg;case 35665:return Zg;case 35666:return Jg;case 35674:return $g;case 35675:return Kg;case 35676:return Qg;case 5124:case 35670:return jg;case 35667:case 35671:return t_;case 35668:case 35672:return e_;case 35669:case 35673:return n_;case 5125:return i_;case 36294:return s_;case 36295:return r_;case 36296:return a_;case 35678:case 36198:case 36298:case 36306:case 35682:return o_;case 35679:case 36299:case 36307:return l_;case 35680:case 36300:case 36308:case 36293:return c_;case 36289:case 36303:case 36311:case 36292:return h_}}var uc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Xg(e.type)}},dc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=u_(e.type)}},fc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},lc=/(\w+)(\])?(\[|\.)?/g;function fu(i,t){i.seq.push(t),i.map[t.id]=t}function d_(i,t,e){let n=i.name,s=n.length;for(lc.lastIndex=0;;){let r=lc.exec(n),a=lc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){fu(e,c===void 0?new uc(o,i,t):new dc(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new fc(o),fu(e,d)),e=d}}}var rs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);d_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function pu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var f_=37297,p_=0;function m_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var mu=new Ht;function g_(i){ne._getMatrix(mu,ne.workingColorSpace,i);let t=`mat3( ${mu.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(i)){case As:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return Ot("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function gu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+m_(i.getShaderSource(t),o)}else return r}function __(i,t){let e=g_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var x_={[Fl]:"Linear",[Ol]:"Reinhard",[Bl]:"Cineon",[_r]:"ACESFilmic",[xr]:"AgX",[vr]:"Neutral",[zl]:"Custom"};function v_(i,t){let e=x_[t];return e===void 0?(Ot("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Fo=new P;function y_(){ne.getLuminanceCoefficients(Fo);let i=Fo.x.toFixed(4),t=Fo.y.toFixed(4),e=Fo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function M_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pr).join(`
`)}function S_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function b_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Pr(i){return i!==""}function _u(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function xu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var T_=/^[ \t]*#include +<([\w\d./]+)>/gm;function pc(i){return i.replace(T_,A_)}function A_(i,t){let e=Jt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return pc(e)}var E_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vu(i){return i.replace(E_,w_)}function w_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function yu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var R_={[mi]:"SHADOWMAP_TYPE_PCF",[Kn]:"SHADOWMAP_TYPE_VSM"};function C_(i){return R_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var I_={[Qn]:"ENVMAP_MODE_REFRACTION"};function P_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":I_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var L_={[Ul]:"ENVMAP_BLENDING_MULTIPLY",[Nh]:"ENVMAP_BLENDING_MIX",[Uh]:"ENVMAP_BLENDING_ADD"};function D_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":L_[i.combine]||"ENVMAP_BLENDING_NONE"}function N_(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=C_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=P_(e),d=D_(e),u=M_(e),f=S_(r),_=s.createProgram(),S,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(S=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Pr).join(`
`),S.length>0&&(S+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Pr).join(`
`),p.length>0&&(p+=`
`)):(S=[yu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pr).join(`
`),p=[yu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==en?"#define TONE_MAPPING":"",e.toneMapping!==en?Jt.tonemapping_pars_fragment:"",e.toneMapping!==en?v_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,__("linearToOutputTexel",e.outputColorSpace),y_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Pr).join(`
`)),a=pc(a),a=_u(a,e),a=xu(a,e),o=pc(o),o=_u(o,e),o=xu(o,e),a=vu(a),o=vu(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,S=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,p=["#define varying in",e.glslVersion===Ql?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ql?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=m+S+a,A=m+p+o,M=pu(s,s.VERTEX_SHADER,x),w=pu(s,s.FRAGMENT_SHADER,A);s.attachShader(_,M),s.attachShader(_,w),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function T(R){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(_)||"",F=s.getShaderInfoLog(M)||"",N=s.getShaderInfoLog(w)||"",O=U.trim(),V=F.trim(),q=N.trim(),G=!0,Q=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,M,w);else{let W=gu(s,M,"vertex"),j=gu(s,w,"fragment");Ft("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+O+`
`+W+`
`+j)}else O!==""?Ot("WebGLProgram: Program Info Log:",O):(V===""||q==="")&&(Q=!1);Q&&(R.diagnostics={runnable:G,programLog:O,vertexShader:{log:V,prefix:S},fragmentShader:{log:q,prefix:p}})}s.deleteShader(M),s.deleteShader(w),g=new rs(s,_),b=b_(s,_)}let g;this.getUniforms=function(){return g===void 0&&T(this),g};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(_,f_)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=p_++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=M,this.fragmentShader=w,this}var U_=0,mc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new gc(t),e.set(t,n)),n}},gc=class{constructor(t){this.id=U_++,this.code=t,this.usedTimes=0}};function F_(i){return i===jn||i===Er||i===wr}function O_(i,t,e,n,s,r){let a=new Cs,o=new mc,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return l.add(g),g===0?"uv":`uv${g}`}function _(g,b,I,R,U,F){let N=R.fog,O=U.geometry,V=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?R.environment:null,q=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,G=t.get(g.envMap||V,q),Q=u[g.type],W=n.precision;g.precision!==null&&(W=n.getMaxPrecision(g.precision),W!==g.precision&&Ot("WebGLProgram.getParameters:",g.precision,"not supported, using",W,"instead."));let j=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ht=j!==void 0?j.length:0,St=0;O.morphAttributes.position!==void 0&&(St=1),O.morphAttributes.normal!==void 0&&(St=2),O.morphAttributes.color!==void 0&&(St=3);let Wt,Y,gt,Tt;if(Q){let vt=wn[Q];Wt=vt.vertexShader,Y=vt.fragmentShader}else{Wt=g.vertexShader,Y=g.fragmentShader;let vt=o.getVertexShaderStage(g),Zt=o.getFragmentShaderStage(g);o.update(g,vt,Zt),gt=vt.id,Tt=Zt.id}let Lt=i.getRenderTarget(),_t=i.state.buffers.depth.getReversed(),Dt=U.isInstancedMesh===!0,fe=U.isBatchedMesh===!0,Nt=!!g.map,$t=!!g.matcap,ie=!!G,K=ie&&G.isPMREMTexture===!0,lt=!!g.aoMap,rt=!!g.lightMap,bt=!!g.bumpMap&&g.wireframe===!1,pt=!!g.normalMap,Xt=!!g.displacementMap,It=!!g.emissiveMap,Kt=!!g.metalnessMap,te=!!g.roughnessMap,re=g.anisotropy>0,D=g.clearcoat>0,Me=g.diffuseRoughness>0,Qt=g.dispersion>0,ce=g.retroreflectivity>0,at=g.iridescence>0,xe=g.sheen>0,Ut=g.transmission>0,kt=re&&!!g.anisotropyMap,E=D&&!!g.clearcoatMap,v=D&&!!g.clearcoatNormalMap,B=D&&!!g.clearcoatRoughnessMap,et=Me&&!!g.diffuseRoughnessMap,$=at&&!!g.iridescenceMap,ot=at&&!!g.iridescenceThicknessMap,ut=xe&&!!g.sheenColorMap,Z=xe&&!!g.sheenRoughnessMap,J=!!g.specularMap,ct=!!g.specularColorMap,At=!!g.specularIntensityMap,C=Ut&&!!g.transmissionMap,X=Ut&&!!g.thicknessMap,nt=!!g.gradientMap,st=!!g.alphaMap,mt=g.alphaTest>0,xt=!!g.alphaHash,Bt=!!g.extensions,it=en;g.toneMapped&&(Lt===null||Lt.isXRRenderTarget===!0)&&(it=i.toneMapping);let qt=K?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Ct={shaderID:Q,shaderType:g.type,shaderName:g.name,vertexShader:Wt,fragmentShader:Y,defines:g.defines,customVertexShaderID:gt,customFragmentShaderID:Tt,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:W,batching:fe,batchingColor:fe&&U._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&U.instanceColor!==null,instancingMorph:Dt&&U.morphTexture!==null,outputColorSpace:Lt===null?i.outputColorSpace:Lt.isXRRenderTarget===!0?Lt.texture.colorSpace:ne.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Nt,matcap:$t,envMap:ie,envMapMode:ie&&G.mapping,envMapPMREM:K,envMapMaxLod:K?qt.length-1:null,envMapSize:K?qt[0].width:null,aoMap:lt,lightMap:rt,bumpMap:bt,normalMap:pt,displacementMap:Xt,emissiveMap:It,normalMapObjectSpace:pt&&g.normalMapType===Bh,normalMapTangentSpace:pt&&g.normalMapType===Rr,packedNormalMap:pt&&g.normalMapType===Rr&&F_(g.normalMap.format),metalnessMap:Kt,roughnessMap:te,anisotropy:re,anisotropyMap:kt,clearcoat:D,clearcoatMap:E,clearcoatNormalMap:v,clearcoatRoughnessMap:B,diffuseRoughness:Me,diffuseRoughnessMap:et,dispersion:Qt,retroreflection:ce,iridescence:at,iridescenceMap:$,iridescenceThicknessMap:ot,sheen:xe,sheenColorMap:ut,sheenRoughnessMap:Z,specularMap:J,specularColorMap:ct,specularIntensityMap:At,transmission:Ut,transmissionMap:C,thicknessMap:X,gradientMap:nt,opaque:g.transparent===!1&&g.blending===ns&&g.alphaToCoverage===!1,alphaMap:st,alphaTest:mt,alphaHash:xt,combine:g.combine,mapUv:Nt&&f(g.map.channel),aoMapUv:lt&&f(g.aoMap.channel),lightMapUv:rt&&f(g.lightMap.channel),bumpMapUv:bt&&f(g.bumpMap.channel),normalMapUv:pt&&f(g.normalMap.channel),displacementMapUv:Xt&&f(g.displacementMap.channel),emissiveMapUv:It&&f(g.emissiveMap.channel),metalnessMapUv:Kt&&f(g.metalnessMap.channel),roughnessMapUv:te&&f(g.roughnessMap.channel),anisotropyMapUv:kt&&f(g.anisotropyMap.channel),clearcoatMapUv:E&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:v&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:$&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:Z&&f(g.sheenRoughnessMap.channel),specularMapUv:J&&f(g.specularMap.channel),specularColorMapUv:ct&&f(g.specularColorMap.channel),specularIntensityMapUv:At&&f(g.specularIntensityMap.channel),transmissionMapUv:C&&f(g.transmissionMap.channel),thicknessMapUv:X&&f(g.thicknessMap.channel),alphaMapUv:st&&f(g.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(pt||re),vertexNormals:!!O.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!O.attributes.uv&&(Nt||st),fog:!!N,useFog:g.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||O.attributes.normal===void 0&&pt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:_t,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:St,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(vt=>vt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:it,decodeVideoTexture:Nt&&g.map.isVideoTexture===!0&&ne.getTransfer(g.map.colorSpace)===le,decodeVideoTextureEmissive:It&&g.emissiveMap.isVideoTexture===!0&&ne.getTransfer(g.emissiveMap.colorSpace)===le,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===tn,flipSided:g.side===Pe,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Bt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&g.extensions.multiDraw===!0||fe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Ct.vertexUv1s=l.has(1),Ct.vertexUv2s=l.has(2),Ct.vertexUv3s=l.has(3),l.clear(),Ct}function S(g){let b=[];if(g.shaderID?b.push(g.shaderID):(b.push(g.customVertexShaderID),b.push(g.customFragmentShaderID)),g.defines!==void 0)for(let I in g.defines)b.push(I),b.push(g.defines[I]);return g.isRawShaderMaterial===!1&&(p(b,g),m(b,g)),b.push(g.customProgramCacheKey),b.join()}function p(g,b){g.push(b.precision),g.push(b.outputColorSpace),g.push(b.envMapMode),g.push(b.envMapPMREM),g.push(b.envMapMaxLod),g.push(b.envMapSize),g.push(b.mapUv),g.push(b.alphaMapUv),g.push(b.lightMapUv),g.push(b.aoMapUv),g.push(b.bumpMapUv),g.push(b.normalMapUv),g.push(b.displacementMapUv),g.push(b.emissiveMapUv),g.push(b.metalnessMapUv),g.push(b.roughnessMapUv),g.push(b.anisotropyMapUv),g.push(b.clearcoatMapUv),g.push(b.clearcoatNormalMapUv),g.push(b.clearcoatRoughnessMapUv),g.push(b.diffuseRoughnessMapUv),g.push(b.iridescenceMapUv),g.push(b.iridescenceThicknessMapUv),g.push(b.sheenColorMapUv),g.push(b.sheenRoughnessMapUv),g.push(b.specularMapUv),g.push(b.specularColorMapUv),g.push(b.specularIntensityMapUv),g.push(b.transmissionMapUv),g.push(b.thicknessMapUv),g.push(b.combine),g.push(b.fogExp2),g.push(b.sizeAttenuation),g.push(b.morphTargetsCount),g.push(b.numSunLights),g.push(b.numDirLights),g.push(b.numPointLights),g.push(b.numSpotLights),g.push(b.numSpotLightMaps),g.push(b.numHemiLights),g.push(b.numRectAreaLights),g.push(b.numSunLightShadows),g.push(b.numDirLightShadows),g.push(b.numPointLightShadows),g.push(b.numSpotLightShadows),g.push(b.numSpotLightShadowsWithMaps),g.push(b.numLightProbeGrids),g.push(b.shadowMapType),g.push(b.toneMapping),g.push(b.numClippingPlanes),g.push(b.numClipIntersection),g.push(b.depthPacking)}function m(g,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function x(g){let b=u[g.type],I;if(b){let R=wn[b];I=eu.clone(R.uniforms)}else I=g.uniforms;return I}function A(g,b){let I=h.get(b);return I!==void 0?++I.usedTimes:(I=new N_(i,b,g,s),c.push(I),h.set(b,I)),I}function M(g){if(--g.usedTimes===0){let b=c.indexOf(g);c[b]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function w(g){o.remove(g)}function T(){o.dispose()}return{getParameters:_,getProgramCacheKey:S,getUniforms:x,acquireProgram:A,releaseProgram:M,releaseShaderCache:w,programs:c,dispose:T}}function B_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function z_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Mu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Su(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,_,S,p,m){let x=i[t];return x===void 0?(x={id:u.id,object:u,geometry:f,material:_,materialVariant:a(u),groupOrder:S,renderOrder:u.renderOrder,z:p,group:m},i[t]=x):(x.id=u.id,x.object=u,x.geometry=f,x.material=_,x.materialVariant=a(u),x.groupOrder=S,x.renderOrder=u.renderOrder,x.z=p,x.group=m),t++,x}function l(u,f,_,S,p,m,x){x.reversedDepth===!0&&(p=-p);let A=o(u,f,_,S,p,m);_.transmission>0?n.push(A):_.transparent===!0?s.push(A):e.push(A)}function c(u,f,_,S,p,m){let x=o(u,f,_,S,p,m);_.transmission>0?n.unshift(x):_.transparent===!0?s.unshift(x):e.unshift(x)}function h(u,f){e.length>1&&e.sort(u||z_),n.length>1&&n.sort(f||Mu),s.length>1&&s.sort(f||Mu)}function d(){for(let u=t,f=i.length;u<f;u++){let _=i[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function k_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Su,i.set(n,[a])):s>=r.length?(a=new Su,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function G_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new P,color:new Gt};break;case"SpotLight":e={position:new P,direction:new P,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new P,halfWidth:new P,halfHeight:new P};break}return i[t.id]=e,e}}}function V_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var H_=0;function W_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function X_(i){let t=new G_,e=V_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new P,r=new oe,a=new oe;function o(c){let h=0,d=0,u=0,f=0,_=0,S=0,p=0,m=0,x=0,A=0,M=0,w=0,T=0,g=0,b=0,I=0;c.sort(W_);for(let U=0,F=c.length;U<F;U++){let N=c[U],O=N.color,V=N.intensity,q=N.distance,G=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===jn?G=N.shadow.map.texture:G=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=O.r*V,d+=O.g*V,u+=O.b*V;else if(N.isSunLight){let Q=t.get(N);if(Q.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let W=N.shadow,j=e.get(N);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[_]=j,n.sunShadowMap[_]=G;let ht=W.getViewportCount();for(let St=0;St<ht;St++)n.sunShadowMatrix[S+St]=W.getMatrix(St),n.sunShadowCascade[S+St]=W._cascadeData[St];S+=ht,_++}n.sun[f]=Q,f++}else if(N.isDirectionalLight){let Q=t.get(N);if(Q.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let W=N.shadow,j=e.get(N);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,n.directionalShadow[p]=j,n.directionalShadowMap[p]=G,n.directionalShadowMatrix[p]=N.shadow.matrix,w++}n.directional[p]=Q,p++}else if(N.isSpotLight){let Q=t.get(N);Q.position.setFromMatrixPosition(N.matrixWorld),Q.color.copy(O).multiplyScalar(V),Q.distance=q,Q.coneCos=Math.cos(N.angle),Q.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),Q.decay=N.decay,n.spot[x]=Q;let W=N.shadow;if(N.map&&(n.spotLightMap[b]=N.map,b++,W.updateMatrices(N),N.castShadow&&I++),n.spotLightMatrix[x]=W.matrix,N.castShadow){let j=e.get(N);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,n.spotShadow[x]=j,n.spotShadowMap[x]=G,g++}x++}else if(N.isRectAreaLight){let Q=t.get(N);Q.color.copy(O).multiplyScalar(V),Q.halfWidth.set(N.width*.5,0,0),Q.halfHeight.set(0,N.height*.5,0),n.rectArea[A]=Q,A++}else if(N.isPointLight){let Q=t.get(N);if(Q.color.copy(N.color).multiplyScalar(N.intensity),Q.distance=N.distance,Q.decay=N.decay,N.castShadow){let W=N.shadow,j=e.get(N);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,j.shadowCameraNear=W.camera.near,j.shadowCameraFar=W.camera.far,n.pointShadow[m]=j,n.pointShadowMap[m]=G,n.pointShadowMatrix[m]=N.shadow.matrix,T++}n.point[m]=Q,m++}else if(N.isHemisphereLight){let Q=t.get(N);Q.skyColor.copy(N.color).multiplyScalar(V),Q.groundColor.copy(N.groundColor).multiplyScalar(V),n.hemi[M]=Q,M++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=yt.LTC_FLOAT_1,n.rectAreaLTC2=yt.LTC_FLOAT_2):(n.rectAreaLTC1=yt.LTC_HALF_1,n.rectAreaLTC2=yt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let R=n.hash;(R.sunLength!==f||R.directionalLength!==p||R.pointLength!==m||R.spotLength!==x||R.rectAreaLength!==A||R.hemiLength!==M||R.numSunShadows!==_||R.numDirectionalShadows!==w||R.numPointShadows!==T||R.numSpotShadows!==g||R.numSpotMaps!==b)&&(n.sun.length=f,n.directional.length=p,n.spot.length=x,n.rectArea.length=A,n.point.length=m,n.hemi.length=M,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+b-I,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=I,R.sunLength=f,R.directionalLength=p,R.pointLength=m,R.spotLength=x,R.rectAreaLength=A,R.hemiLength=M,R.numSunShadows=_,R.numDirectionalShadows=w,R.numPointShadows=T,R.numSpotShadows=g,R.numSpotMaps=b,n.version=H_++)}function l(c,h){let d=0,u=0,f=0,_=0,S=0,p=0,m=h.matrixWorldInverse;for(let x=0,A=c.length;x<A;x++){let M=c[x];if(M.isSunLight){let w=n.sun[d];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(m),d++}else if(M.isDirectionalLight){let w=n.directional[u];w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),u++}else if(M.isSpotLight){let w=n.spot[_];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),_++}else if(M.isRectAreaLight){let w=n.rectArea[S];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),S++}else if(M.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){let w=n.hemi[p];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:n}}function bu(i){let t=new X_(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function q_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new bu(i),t.set(s,[o])):r>=a.length?(o=new bu(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Y_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Z_=`uniform sampler2D shadow_pass;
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
}`,J_=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],$_=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],Tu=new oe,Ir=new P,cc=new P;function K_(i,t,e){let n=new Xn,s=new tt,r=new tt,a=new de,o=new Fa,l=new Oa,c={},h=e.maxTextureSize,d={[Tn]:Pe,[Pe]:Tn,[tn]:tn},u=new bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tt},radius:{value:4}},vertexShader:Y_,fragmentShader:Z_}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let _=new ye;_.setAttribute("position",new Ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new Ve(_,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mi;let m=this.type;this.render=function(T,g,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;this.type===Ja&&(Ot("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=mi);let I=i.getRenderTarget(),R=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),F=i.state;F.setBlending(gi),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let N=m!==this.type;N&&g.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(V=>V.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,V=T.length;O<V;O++){let q=T[O],G=q.shadow;if(G===void 0){Ot("WebGLShadowMap:",q,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let Q=G.getFrameExtents();s.multiply(Q),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,G.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=W,G.map===null||N===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Kn){if(q.isPointLight){Ot("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new qe(s.x,s.y,{format:jn,type:dn,minFilter:Ce,magFilter:Ce,generateMipmaps:!1}),G.map.texture.name=q.name+".shadowMap",G.map.depthTexture=new Un(s.x,s.y,Je),G.map.depthTexture.name=q.name+".shadowMapDepth",G.map.depthTexture.format=vn,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=ge,G.map.depthTexture.magFilter=ge}else q.isPointLight?(G.map=new Lr(s.x),G.map.depthTexture=new ks(s.x,un)):(G.map=new qe(s.x,s.y),G.map.depthTexture=new Un(s.x,s.y,un)),G.map.depthTexture.name=q.name+".shadowMap",G.map.depthTexture.format=vn,this.type===mi?(G.map.depthTexture.compareFunction=W?Jl:Zl,G.map.depthTexture.minFilter=Ce,G.map.depthTexture.magFilter=Ce):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=ge,G.map.depthTexture.magFilter=ge);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let j=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();q.isPointLight!==!0&&G.updateMatrices(q,b);let ht=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:b.layers;for(let St=0;St<j;St++){let Wt=G.getCamera(St);if(q.isPointLight){let Y=G.camera,gt=G.matrix,Tt=q.distance||Y.far;Tt!==Y.far&&(Y.far=Tt,Y.updateProjectionMatrix()),Ir.setFromMatrixPosition(q.matrixWorld),Y.position.copy(Ir),cc.copy(Y.position),cc.add(J_[St]),Y.up.copy($_[St]),Y.lookAt(cc),Y.updateMatrixWorld(),gt.makeTranslation(-Ir.x,-Ir.y,-Ir.z),Tu.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Tu,Y.coordinateSystem,Y.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,St),i.clear();else{St===0&&(i.setRenderTarget(G.map),i.clear());let Y=G.getViewport(St);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),F.viewport(a)}n=G.getFrustum(St),M(g,b,Wt,q,ht,this.type)}G.isPointLightShadow!==!0&&this.type===Kn&&x(G,b),G.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(I,R,U)};function x(T,g){let b=t.update(S);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new qe(s.x,s.y,{format:jn,type:dn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(g,null,b,u,S,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(g,null,b,f,S,null)}function A(T,g,b,I){let R=null,U=b.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(U!==void 0)R=U;else if(R=b.isPointLight===!0?l:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let F=R.uuid,N=g.uuid,O=c[F];O===void 0&&(O={},c[F]=O);let V=O[N];V===void 0&&(V=R.clone(),O[N]=V,g.addEventListener("dispose",w)),R=V}if(R.visible=g.visible,R.wireframe=g.wireframe,I===Kn?R.side=g.shadowSide!==null?g.shadowSide:g.side:R.side=g.shadowSide!==null?g.shadowSide:d[g.side],R.alphaMap=g.alphaMap,R.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,R.map=g.map,R.clipShadows=g.clipShadows,R.clippingPlanes=g.clippingPlanes,R.clipIntersection=g.clipIntersection,R.displacementMap=g.displacementMap,R.displacementScale=g.displacementScale,R.displacementBias=g.displacementBias,R.wireframeLinewidth=g.wireframeLinewidth,R.linewidth=g.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let F=i.properties.get(R);F.light=b}return R}function M(T,g,b,I,R,U){if(T.visible===!1)return;if(T.layers.test(R)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&U===Kn)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,T.matrixWorld);let O=t.update(T),V=T.material;if(Array.isArray(V)){let q=O.groups;for(let G=0,Q=q.length;G<Q;G++){let W=q[G],j=V[W.materialIndex];if(j&&j.visible){let ht=A(T,j,I,U);T.onBeforeShadow(i,T,g,b,O,ht,W),i.renderBufferDirect(b,null,O,ht,T,W),T.onAfterShadow(i,T,g,b,O,ht,W)}}}else if(V.visible){let q=A(T,V,I,U);T.onBeforeShadow(i,T,g,b,O,q,null),i.renderBufferDirect(b,null,O,q,T,null),T.onAfterShadow(i,T,g,b,O,q,null)}}let N=T.children;for(let O=0,V=N.length;O<V;O++)M(N[O],g,b,I,R,U)}function w(T){T.target.removeEventListener("dispose",w);for(let b in c){let I=c[b],R=T.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function Q_(i,t){function e(){let C=!1,X=new de,nt=null,st=new de(0,0,0,0);return{setMask:function(mt){nt!==mt&&!C&&(i.colorMask(mt,mt,mt,mt),nt=mt)},setLocked:function(mt){C=mt},setClear:function(mt,xt,Bt,it,qt){qt===!0&&(mt*=it,xt*=it,Bt*=it),X.set(mt,xt,Bt,it),st.equals(X)===!1&&(i.clearColor(mt,xt,Bt,it),st.copy(X))},reset:function(){C=!1,nt=null,st.set(-1,0,0,0)}}}function n(){let C=!1,X=!1,nt=null,st=null,mt=null;return{setReversed:function(xt){if(X!==xt){let Bt=t.get("EXT_clip_control");xt?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT),X=xt;let it=mt;mt=null,this.setClear(it)}},getReversed:function(){return X},setTest:function(xt){xt?_t(i.DEPTH_TEST):Dt(i.DEPTH_TEST)},setMask:function(xt){nt!==xt&&!C&&(i.depthMask(xt),nt=xt)},setFunc:function(xt){if(X&&(xt=Zh[xt]),st!==xt){switch(xt){case pa:i.depthFunc(i.NEVER);break;case ma:i.depthFunc(i.ALWAYS);break;case ga:i.depthFunc(i.LESS);break;case ki:i.depthFunc(i.LEQUAL);break;case _a:i.depthFunc(i.EQUAL);break;case xa:i.depthFunc(i.GEQUAL);break;case va:i.depthFunc(i.GREATER);break;case ya:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}st=xt}},setLocked:function(xt){C=xt},setClear:function(xt){mt!==xt&&(mt=xt,X&&(xt=1-xt),i.clearDepth(xt))},reset:function(){C=!1,nt=null,st=null,mt=null,X=!1}}}function s(){let C=!1,X=null,nt=null,st=null,mt=null,xt=null,Bt=null,it=null,qt=null;return{setTest:function(Ct){C||(Ct?_t(i.STENCIL_TEST):Dt(i.STENCIL_TEST))},setMask:function(Ct){X!==Ct&&!C&&(i.stencilMask(Ct),X=Ct)},setFunc:function(Ct,vt,Zt){(nt!==Ct||st!==vt||mt!==Zt)&&(i.stencilFunc(Ct,vt,Zt),nt=Ct,st=vt,mt=Zt)},setOp:function(Ct,vt,Zt){(xt!==Ct||Bt!==vt||it!==Zt)&&(i.stencilOp(Ct,vt,Zt),xt=Ct,Bt=vt,it=Zt)},setLocked:function(Ct){C=Ct},setClear:function(Ct){qt!==Ct&&(i.clearStencil(Ct),qt=Ct)},reset:function(){C=!1,X=null,nt=null,st=null,mt=null,xt=null,Bt=null,it=null,qt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,_=[],S=null,p=!1,m=null,x=null,A=null,M=null,w=null,T=null,g=null,b=new Gt(0,0,0),I=0,R=!1,U=null,F=null,N=null,O=null,V=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,Q=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(W)[1]),G=Q>=1):W.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),G=Q>=2);let j=null,ht={},St=i.getParameter(i.SCISSOR_BOX),Wt=i.getParameter(i.VIEWPORT),Y=new de().fromArray(St),gt=new de().fromArray(Wt);function Tt(C,X,nt,st){let mt=new Uint8Array(4),xt=i.createTexture();i.bindTexture(C,xt),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Bt=0;Bt<nt;Bt++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(X,0,i.RGBA,1,1,st,0,i.RGBA,i.UNSIGNED_BYTE,mt):i.texImage2D(X+Bt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,mt);return xt}let Lt={};Lt[i.TEXTURE_2D]=Tt(i.TEXTURE_2D,i.TEXTURE_2D,1),Lt[i.TEXTURE_CUBE_MAP]=Tt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Lt[i.TEXTURE_2D_ARRAY]=Tt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Lt[i.TEXTURE_3D]=Tt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_t(i.DEPTH_TEST),a.setFunc(ki),pt(!1),Xt(Il),_t(i.CULL_FACE),rt(gi);function _t(C){h[C]!==!0&&(i.enable(C),h[C]=!0)}function Dt(C){h[C]!==!1&&(i.disable(C),h[C]=!1)}function fe(C,X){return C===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===X&&u[i.READ_FRAMEBUFFER]===X?!1:(i.bindFramebuffer(i.FRAMEBUFFER,X),u[i.DRAW_FRAMEBUFFER]=X,u[i.READ_FRAMEBUFFER]=X,!0):u[C]===X?!1:(i.bindFramebuffer(C,X),u[C]=X,!0)}function Nt(C){return C===i.FRAMEBUFFER&&(C=i.DRAW_FRAMEBUFFER),u[C]||null}function $t(C,X){let nt=_,st=!1;if(C){nt=f.get(X),nt===void 0&&(nt=[],f.set(X,nt));let mt=C.textures;if(nt.length!==mt.length||nt[0]!==i.COLOR_ATTACHMENT0){for(let xt=0,Bt=mt.length;xt<Bt;xt++)nt[xt]=i.COLOR_ATTACHMENT0+xt;nt.length=mt.length,st=!0}}else nt[0]!==i.BACK&&(nt[0]=i.BACK,st=!0);st&&i.drawBuffers(nt)}function ie(C){return S!==C?(i.useProgram(C),S=C,!0):!1}let K={[_i]:i.FUNC_ADD,[_h]:i.FUNC_SUBTRACT,[xh]:i.FUNC_REVERSE_SUBTRACT};K[vh]=i.MIN,K[yh]=i.MAX;let lt={[Mh]:i.ZERO,[Sh]:i.ONE,[bh]:i.SRC_COLOR,[Dl]:i.SRC_ALPHA,[Ch]:i.SRC_ALPHA_SATURATE,[wh]:i.DST_COLOR,[Ah]:i.DST_ALPHA,[Th]:i.ONE_MINUS_SRC_COLOR,[Nl]:i.ONE_MINUS_SRC_ALPHA,[Rh]:i.ONE_MINUS_DST_COLOR,[Eh]:i.ONE_MINUS_DST_ALPHA,[Ih]:i.CONSTANT_COLOR,[Ph]:i.ONE_MINUS_CONSTANT_COLOR,[Lh]:i.CONSTANT_ALPHA,[Dh]:i.ONE_MINUS_CONSTANT_ALPHA};function rt(C,X,nt,st,mt,xt,Bt,it,qt,Ct){if(C===gi){p===!0&&(Dt(i.BLEND),p=!1);return}if(p===!1&&(_t(i.BLEND),p=!0),C!==gh){if(C!==m||Ct!==R){if((x!==_i||w!==_i)&&(i.blendEquation(i.FUNC_ADD),x=_i,w=_i),Ct)switch(C){case ns:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gr:i.blendFunc(i.ONE,i.ONE);break;case Pl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ll:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ft("WebGLState: Invalid blending: ",C);break}else switch(C){case ns:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Pl:Ft("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ll:Ft("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ft("WebGLState: Invalid blending: ",C);break}A=null,M=null,T=null,g=null,b.set(0,0,0),I=0,m=C,R=Ct}return}mt=mt||X,xt=xt||nt,Bt=Bt||st,(X!==x||mt!==w)&&(i.blendEquationSeparate(K[X],K[mt]),x=X,w=mt),(nt!==A||st!==M||xt!==T||Bt!==g)&&(i.blendFuncSeparate(lt[nt],lt[st],lt[xt],lt[Bt]),A=nt,M=st,T=xt,g=Bt),(it.equals(b)===!1||qt!==I)&&(i.blendColor(it.r,it.g,it.b,qt),b.copy(it),I=qt),m=C,R=!1}function bt(C,X){C.side===tn?Dt(i.CULL_FACE):_t(i.CULL_FACE);let nt=C.side===Pe;X&&(nt=!nt),pt(nt),C.blending===ns&&C.transparent===!1?rt(gi):rt(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let st=C.stencilWrite;o.setTest(st),st&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),Kt(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?_t(i.SAMPLE_ALPHA_TO_COVERAGE):Dt(i.SAMPLE_ALPHA_TO_COVERAGE)}function pt(C){U!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),U=C)}function Xt(C){C!==ph?(_t(i.CULL_FACE),C!==F&&(C===Il?i.cullFace(i.BACK):C===mh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Dt(i.CULL_FACE),F=C}function It(C){C!==N&&(G&&i.lineWidth(C),N=C)}function Kt(C,X,nt){C?(_t(i.POLYGON_OFFSET_FILL),(O!==X||V!==nt)&&(O=X,V=nt,a.getReversed()&&(X=-X,nt=-nt),i.polygonOffset(X,nt))):Dt(i.POLYGON_OFFSET_FILL)}function te(C){C?_t(i.SCISSOR_TEST):Dt(i.SCISSOR_TEST)}function re(C){C===void 0&&(C=i.TEXTURE0+q-1),j!==C&&(i.activeTexture(C),j=C)}function D(C,X,nt){nt===void 0&&(j===null?nt=i.TEXTURE0+q-1:nt=j);let st=ht[nt];st===void 0&&(st={type:void 0,texture:void 0},ht[nt]=st),(st.type!==C||st.texture!==X)&&(j!==nt&&(i.activeTexture(nt),j=nt),i.bindTexture(C,X||Lt[C]),st.type=C,st.texture=X)}function Me(){let C=ht[j];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function Qt(){try{i.compressedTexImage2D(...arguments)}catch(C){Ft("WebGLState:",C)}}function ce(){try{i.compressedTexImage3D(...arguments)}catch(C){Ft("WebGLState:",C)}}function at(){try{i.texSubImage2D(...arguments)}catch(C){Ft("WebGLState:",C)}}function xe(){try{i.texSubImage3D(...arguments)}catch(C){Ft("WebGLState:",C)}}function Ut(){try{i.compressedTexSubImage2D(...arguments)}catch(C){Ft("WebGLState:",C)}}function kt(){try{i.compressedTexSubImage3D(...arguments)}catch(C){Ft("WebGLState:",C)}}function E(){try{i.texStorage2D(...arguments)}catch(C){Ft("WebGLState:",C)}}function v(){try{i.texStorage3D(...arguments)}catch(C){Ft("WebGLState:",C)}}function B(){try{i.texImage2D(...arguments)}catch(C){Ft("WebGLState:",C)}}function et(){try{i.texImage3D(...arguments)}catch(C){Ft("WebGLState:",C)}}function $(C){return d[C]!==void 0?d[C]:i.getParameter(C)}function ot(C,X){d[C]!==X&&(i.pixelStorei(C,X),d[C]=X)}function ut(C){Y.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),Y.copy(C))}function Z(C){gt.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),gt.copy(C))}function J(C,X){let nt=c.get(X);nt===void 0&&(nt=new WeakMap,c.set(X,nt));let st=nt.get(C);st===void 0&&(st=i.getUniformBlockIndex(X,C.name),i.uniformBlockBinding(X,st,st),nt.set(C,st))}function ct(C,X,nt){let mt=c.get(X).get(C);l[mt]!==nt&&(i.bindBufferBase(i.UNIFORM_BUFFER,mt,nt),l[mt]=nt)}function At(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},j=null,ht={},u={},l={},f=new WeakMap,_=[],S=null,p=!1,m=null,x=null,A=null,M=null,w=null,T=null,g=null,b=new Gt(0,0,0),I=0,R=!1,U=null,F=null,N=null,O=null,V=null,Y.set(0,0,i.canvas.width,i.canvas.height),gt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:_t,disable:Dt,bindFramebuffer:fe,getBoundFramebuffer:Nt,drawBuffers:$t,useProgram:ie,setBlending:rt,setMaterial:bt,setFlipSided:pt,setCullFace:Xt,setLineWidth:It,setPolygonOffset:Kt,setScissorTest:te,activeTexture:re,bindTexture:D,unbindTexture:Me,compressedTexImage2D:Qt,compressedTexImage3D:ce,texImage2D:B,texImage3D:et,pixelStorei:ot,getParameter:$,updateUBOMapping:J,uniformBlockBinding:ct,texStorage2D:E,texStorage3D:v,texSubImage2D:at,texSubImage3D:xe,compressedTexSubImage2D:Ut,compressedTexSubImage3D:kt,scissor:ut,viewport:Z,reset:At}}function j_(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new tt,h=new WeakMap,d=new Set,u,f=new WeakMap,_=new Set,S=new FinalizationRegistry(E=>_.delete(E)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(E,v){return p?new OffscreenCanvas(E,v):Es("canvas")}function x(E,v,B){let et=1,$=kt(E);if(($.width>B||$.height>B)&&(et=B/Math.max($.width,$.height)),et<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let ot=Math.floor(et*$.width),ut=Math.floor(et*$.height);u===void 0&&(u=m(ot,ut));let Z=v?m(ot,ut):u;return Z.width=ot,Z.height=ut,Z.getContext("2d").drawImage(E,0,0,ot,ut),Ot("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+ot+"x"+ut+")."),Z}else return"data"in E&&Ot("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),E;return E}function A(E){return E.type===Je&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function M(E){i.generateMipmap(E)}function w(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(E,v,B,et,$,ot=!1){if(E!==null){if(i[E]!==void 0)return i[E];Ot("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let ut;et&&(ut=t.get("EXT_texture_norm16"),ut||Ot("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=v;if(v===i.RED&&(B===i.FLOAT&&(Z=i.R32F),B===i.HALF_FLOAT&&(Z=i.R16F),B===i.UNSIGNED_BYTE&&(Z=i.R8),B===i.UNSIGNED_SHORT&&ut&&(Z=ut.R16_EXT),B===i.SHORT&&ut&&(Z=ut.R16_SNORM_EXT)),v===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.R8UI),B===i.UNSIGNED_SHORT&&(Z=i.R16UI),B===i.UNSIGNED_INT&&(Z=i.R32UI),B===i.BYTE&&(Z=i.R8I),B===i.SHORT&&(Z=i.R16I),B===i.INT&&(Z=i.R32I)),v===i.RG&&(B===i.FLOAT&&(Z=i.RG32F),B===i.HALF_FLOAT&&(Z=i.RG16F),B===i.UNSIGNED_BYTE&&(Z=i.RG8),B===i.UNSIGNED_SHORT&&ut&&(Z=ut.RG16_EXT),B===i.SHORT&&ut&&(Z=ut.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.RG8UI),B===i.UNSIGNED_SHORT&&(Z=i.RG16UI),B===i.UNSIGNED_INT&&(Z=i.RG32UI),B===i.BYTE&&(Z=i.RG8I),B===i.SHORT&&(Z=i.RG16I),B===i.INT&&(Z=i.RG32I)),v===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),B===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),B===i.UNSIGNED_INT&&(Z=i.RGB32UI),B===i.BYTE&&(Z=i.RGB8I),B===i.SHORT&&(Z=i.RGB16I),B===i.INT&&(Z=i.RGB32I)),v===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),B===i.UNSIGNED_INT&&(Z=i.RGBA32UI),B===i.BYTE&&(Z=i.RGBA8I),B===i.SHORT&&(Z=i.RGBA16I),B===i.INT&&(Z=i.RGBA32I)),v===i.RGB&&(B===i.UNSIGNED_SHORT&&ut&&(Z=ut.RGB16_EXT),B===i.SHORT&&ut&&(Z=ut.RGB16_SNORM_EXT),B===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),v===i.RGBA){let J=ot?As:ne.getTransfer($);B===i.FLOAT&&(Z=i.RGBA32F),B===i.HALF_FLOAT&&(Z=i.RGBA16F),B===i.UNSIGNED_BYTE&&(Z=J===le?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT&&ut&&(Z=ut.RGBA16_EXT),B===i.SHORT&&ut&&(Z=ut.RGBA16_SNORM_EXT),B===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function g(E,v){let B;return E?v===null||v===un||v===vi?B=i.DEPTH24_STENCIL8:v===Je?B=i.DEPTH32F_STENCIL8:v===is&&(B=i.DEPTH24_STENCIL8,Ot("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===un||v===vi?B=i.DEPTH_COMPONENT24:v===Je?B=i.DEPTH_COMPONENT32F:v===is&&(B=i.DEPTH_COMPONENT16),B}function b(E,v){return A(E)===!0||E.isFramebufferTexture&&E.minFilter!==ge&&E.minFilter!==Ce?Math.log2(Math.max(v.width,v.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?v.mipmaps.length:1}function I(E){let v=new WeakRef(E);n.get(E).__ref=v,_.add(v),S.register(E,v,v)}function R(E){let v=n.get(E).__ref;v!==void 0&&(_.delete(v),S.unregister(v))}function U(E){N(E.target)}function F(E){O(E.target)}function N(E){E.removeEventListener("dispose",U),R(E),q(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&d.delete(E)}function O(E){E.removeEventListener("dispose",F),R(E),Q(E)}function V(){for(let E of _){let v=E.deref();v!==void 0&&(v.isRenderTarget===!0?O(v):N(v))}_.clear(),d.clear()}function q(E){let v=n.get(E);if(v.__webglInit===void 0)return;let B=E.source,et=f.get(B);if(et){let $=et[v.__cacheKey];$.usedTimes--,$.usedTimes===0&&G(E),Object.keys(et).length===0&&f.delete(B)}n.remove(E)}function G(E){let v=n.get(E);i.deleteTexture(v.__webglTexture);let B=E.source,et=f.get(B);delete et[v.__cacheKey],a.memory.textures--}function Q(E){let v=n.get(E);v.__depthDisposeCallback&&v.__depthDisposeCallback();let B=E.depthTexture;if(B&&B.renderTarget===E&&N(B),E.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(v.__webglFramebuffer[$]))for(let ot=0;ot<v.__webglFramebuffer[$].length;ot++)i.deleteFramebuffer(v.__webglFramebuffer[$][ot]);else i.deleteFramebuffer(v.__webglFramebuffer[$]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[$])}else{if(Array.isArray(v.__webglFramebuffer))for(let $=0;$<v.__webglFramebuffer.length;$++)i.deleteFramebuffer(v.__webglFramebuffer[$]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let $=0;$<v.__webglColorRenderbuffer.length;$++)v.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[$]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let et=E.textures;for(let $=0,ot=et.length;$<ot;$++){let ut=n.get(et[$]);ut.__webglTexture&&(i.deleteTexture(ut.__webglTexture),a.memory.textures--),n.remove(et[$])}n.remove(E)}let W=0;function j(){W=0}function ht(){return W}function St(E){W=E}function Wt(){let E=W;return E>=s.maxTextures&&Ot("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,E}function Y(E){let v=[];return v.push(E.wrapS),v.push(E.wrapT),v.push(E.wrapR||0),v.push(E.magFilter),v.push(E.minFilter),v.push(E.anisotropy),v.push(E.internalFormat),v.push(E.format),v.push(E.type),v.push(E.generateMipmaps),v.push(E.mipmapsAutoUpdate),v.push(E.premultiplyAlpha),v.push(E.flipY),v.push(E.unpackAlignment),v.push(E.colorSpace),v.join()}function gt(E,v){let B=n.get(E);if(E.isVideoTexture&&xe(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&B.__version!==E.version){let et=E.image;if(et===null)Ot("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)Ot("WebGLRenderer: Texture marked for update but image is incomplete");else{rt(B,E,v);return}}else E.isExternalTexture&&(B.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+v)}function Tt(E,v){let B=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&B.__version!==E.version){rt(B,E,v);return}else E.isExternalTexture&&(B.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+v)}function Lt(E,v){let B=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&B.__version!==E.version){rt(B,E,v);return}e.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+v)}function _t(E,v){let B=n.get(E);if(E.version>0&&B.__version!==E.version){bt(B,E,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+v)}let Dt={[Gi]:i.REPEAT,[_n]:i.CLAMP_TO_EDGE,[Ma]:i.MIRRORED_REPEAT},fe={[ge]:i.NEAREST,[$a]:i.NEAREST_MIPMAP_NEAREST,[Gl]:i.NEAREST_MIPMAP_LINEAR,[Ce]:i.LINEAR,[Fh]:i.LINEAR_MIPMAP_NEAREST,[xi]:i.LINEAR_MIPMAP_LINEAR},Nt={[kh]:i.NEVER,[$l]:i.ALWAYS,[Gh]:i.LESS,[Zl]:i.LEQUAL,[Vh]:i.EQUAL,[Jl]:i.GEQUAL,[Hh]:i.GREATER,[Wh]:i.NOTEQUAL};function $t(E,v){let B=v.magFilter,et=v.minFilter;if(v.type===Je&&v.format!==vn&&v.format!==An&&t.has("OES_texture_float_linear")===!1&&((B!==ge||et!==ge&&et!==$a)&&Qe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),B=ge,et=et!==ge&&et!==Ce&&v.mipmaps.length>0?$a:ge),i.texParameteri(E,i.TEXTURE_WRAP_S,Dt[v.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,Dt[v.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,Dt[v.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,fe[B]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,fe[et]),v.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Nt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===ge||v.minFilter!==Gl&&v.minFilter!==xi||v.type===Je&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let $=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function ie(E,v){let B=!1;E.__webglInit===void 0&&(E.__webglInit=!0,v.addEventListener("dispose",U),I(v));let et=v.source,$=f.get(et);$===void 0&&($={},f.set(et,$));let ot=Y(v);if(ot!==E.__cacheKey){$[ot]===void 0&&($[ot]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),$[ot].usedTimes++;let ut=$[E.__cacheKey];ut!==void 0&&($[E.__cacheKey].usedTimes--,ut.usedTimes===0&&G(v)),E.__cacheKey=ot,E.__webglTexture=$[ot].texture}return B}function K(E,v,B){return Math.floor(Math.floor(E/B)/v)}function lt(E,v,B,et){let ot=E.updateRanges;if(ot.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,B,et,v.data);else{ot.sort((At,C)=>At.start-C.start);let ut=0;for(let At=1;At<ot.length;At++){let C=ot[ut],X=ot[At],nt=C.start+C.count,st=K(X.start,v.width,4),mt=K(C.start,v.width,4);X.start<=nt+1&&st===mt&&K(X.start+X.count-1,v.width,4)===st?C.count=Math.max(C.count,X.start+X.count-C.start):(++ut,ot[ut]=X)}ot.length=ut+1;let Z=e.getParameter(i.UNPACK_ROW_LENGTH),J=e.getParameter(i.UNPACK_SKIP_PIXELS),ct=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let At=0,C=ot.length;At<C;At++){let X=ot[At],nt=Math.floor(X.start/4),st=Math.ceil(X.count/4),mt=nt%v.width,xt=Math.floor(nt/v.width),Bt=st,it=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,xt),e.texSubImage2D(i.TEXTURE_2D,0,mt,xt,Bt,it,B,et,v.data)}E.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Z),e.pixelStorei(i.UNPACK_SKIP_PIXELS,J),e.pixelStorei(i.UNPACK_SKIP_ROWS,ct)}}function rt(E,v,B){let et=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(et=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(et=i.TEXTURE_3D);let $=ie(E,v),ot=v.source;e.bindTexture(et,E.__webglTexture,i.TEXTURE0+B);let ut=n.get(ot);if(ot.version!==ut.__version||$===!0){if(e.activeTexture(i.TEXTURE0+B),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let it=ne.getPrimaries(ne.workingColorSpace),qt=v.colorSpace===On?null:ne.getPrimaries(v.colorSpace),Ct=v.colorSpace===On||it===qt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct)}e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let J=x(v.image,!1,s.maxTextureSize);J=Ut(v,J);let ct=r.convert(v.format,v.colorSpace),At=r.convert(v.type),C=T(v.internalFormat,ct,At,v.normalized,v.colorSpace,v.isVideoTexture);$t(et,v);let X,nt=v.mipmaps,st=v.isVideoTexture!==!0,mt=ut.__version===void 0||$===!0,xt=ot.dataReady,Bt=b(v,J);if(v.isDepthTexture)C=g(v.format===An,v.type),mt&&(st?e.texStorage2D(i.TEXTURE_2D,1,C,J.width,J.height):e.texImage2D(i.TEXTURE_2D,0,C,J.width,J.height,0,ct,At,null));else if(v.isDataTexture)if(nt.length>0){st&&mt&&e.texStorage2D(i.TEXTURE_2D,Bt,C,nt[0].width,nt[0].height);for(let it=0,qt=nt.length;it<qt;it++)X=nt[it],st?xt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,X.width,X.height,ct,At,X.data):e.texImage2D(i.TEXTURE_2D,it,C,X.width,X.height,0,ct,At,X.data);v.generateMipmaps=!1}else st?(mt&&e.texStorage2D(i.TEXTURE_2D,Bt,C,J.width,J.height),xt&&lt(v,J,ct,At)):e.texImage2D(i.TEXTURE_2D,0,C,J.width,J.height,0,ct,At,J.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){st&&mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Bt,C,nt[0].width,nt[0].height,J.depth);for(let it=0,qt=nt.length;it<qt;it++)if(X=nt[it],v.format!==fn)if(ct!==null)if(st){if(xt)if(v.layerUpdates.size>0){let Ct=oc(X.width,X.height,v.format,v.type);for(let vt of v.layerUpdates){let Zt=X.data.subarray(vt*Ct/X.data.BYTES_PER_ELEMENT,(vt+1)*Ct/X.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,vt,X.width,X.height,1,ct,Zt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,X.width,X.height,J.depth,ct,X.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,it,C,X.width,X.height,J.depth,0,X.data,0,0);else Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else st?xt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,X.width,X.height,J.depth,ct,At,X.data):e.texImage3D(i.TEXTURE_2D_ARRAY,it,C,X.width,X.height,J.depth,0,ct,At,X.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{st&&mt&&e.texStorage2D(i.TEXTURE_2D,Bt,C,nt[0].width,nt[0].height);for(let it=0,qt=nt.length;it<qt;it++)X=nt[it],v.format!==fn?ct!==null?st?xt&&e.compressedTexSubImage2D(i.TEXTURE_2D,it,0,0,X.width,X.height,ct,X.data):e.compressedTexImage2D(i.TEXTURE_2D,it,C,X.width,X.height,0,X.data):Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?xt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,X.width,X.height,ct,At,X.data):e.texImage2D(i.TEXTURE_2D,it,C,X.width,X.height,0,ct,At,X.data)}else if(v.isDataArrayTexture)if(st){if(mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Bt,C,J.width,J.height,J.depth),xt)if(v.layerUpdates.size>0){let it=oc(J.width,J.height,v.format,v.type);for(let qt of v.layerUpdates){let Ct=J.data.subarray(qt*it/J.data.BYTES_PER_ELEMENT,(qt+1)*it/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,qt,J.width,J.height,1,ct,At,Ct)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ct,At,J.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,C,J.width,J.height,J.depth,0,ct,At,J.data);else if(v.isData3DTexture)st?(mt&&e.texStorage3D(i.TEXTURE_3D,Bt,C,J.width,J.height,J.depth),xt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ct,At,J.data)):e.texImage3D(i.TEXTURE_3D,0,C,J.width,J.height,J.depth,0,ct,At,J.data);else if(v.isFramebufferTexture){if(mt)if(st)e.texStorage2D(i.TEXTURE_2D,Bt,C,J.width,J.height);else{let it=J.width,qt=J.height;for(let Ct=0;Ct<Bt;Ct++)e.texImage2D(i.TEXTURE_2D,Ct,C,it,qt,0,ct,At,null),it>>=1,qt>>=1}}else if(v.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let it=i.canvas;if(it.getAttribute("content")!=="drawable"&&it.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==it){it.appendChild(J),d.add(v),it.onpaint=Zt=>{let Se=Zt.changedElements;for(let nn of d)Se.includes(nn.image)&&(nn.needsUpdate=!0)},it.requestPaint();return}let qt;try{qt=it.getElementImageDefaultSize(J)}catch(Zt){if(Zt.name!=="InvalidStateError")throw Zt;it.requestPaint();return}let Ct=Math.ceil(qt.width),vt=Math.ceil(qt.height);if(Ct===0||vt===0)return;(mt||E.__width!==Ct||E.__height!==vt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ct,vt,0,i.RGBA,i.UNSIGNED_BYTE,null),E.__width=Ct,E.__height=vt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,J,{width:Ct,height:vt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(nt.length>0){if(st&&mt){let it=kt(nt[0]);e.texStorage2D(i.TEXTURE_2D,Bt,C,it.width,it.height)}for(let it=0,qt=nt.length;it<qt;it++)X=nt[it],st?xt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,ct,At,X):e.texImage2D(i.TEXTURE_2D,it,C,ct,At,X);v.generateMipmaps=!1}else if(st){if(mt){let it=kt(J);e.texStorage2D(i.TEXTURE_2D,Bt,C,it.width,it.height)}xt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ct,At,J)}else e.texImage2D(i.TEXTURE_2D,0,C,ct,At,J);A(v)&&v.mipmapsAutoUpdate===!0&&M(et),ut.__version=ot.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function bt(E,v,B){if(v.image.length!==6)return;let et=ie(E,v),$=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+B);let ot=n.get($);if($.version!==ot.__version||et===!0){e.activeTexture(i.TEXTURE0+B);let ut=ne.getPrimaries(ne.workingColorSpace),Z=v.colorSpace===On?null:ne.getPrimaries(v.colorSpace),J=v.colorSpace===On||ut===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let ct=v.isCompressedTexture||v.image[0].isCompressedTexture,At=v.image[0]&&v.image[0].isDataTexture,C=[];for(let vt=0;vt<6;vt++)!ct&&!At?C[vt]=x(v.image[vt],!0,s.maxCubemapSize):C[vt]=At?v.image[vt].image:v.image[vt],C[vt]=Ut(v,C[vt]);let X=C[0],nt=r.convert(v.format,v.colorSpace),st=r.convert(v.type),mt=T(v.internalFormat,nt,st,v.normalized,v.colorSpace),xt=v.isVideoTexture!==!0,Bt=ot.__version===void 0||et===!0,it=$.dataReady,qt=b(v,X);$t(i.TEXTURE_CUBE_MAP,v);let Ct;if(v.isDepthTexture){if(mt=g(v.format===An,v.type),Bt)if(xt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,mt,X.width,X.height);else for(let vt=0;vt<6;vt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,mt,X.width,X.height,0,nt,st,null)}else if(ct){xt&&Bt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,qt,mt,X.width,X.height);for(let vt=0;vt<6;vt++){Ct=C[vt].mipmaps;for(let Zt=0;Zt<Ct.length;Zt++){let Se=Ct[Zt];v.format!==fn?nt!==null?xt?it&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Zt,0,0,Se.width,Se.height,nt,Se.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Zt,mt,Se.width,Se.height,0,Se.data):Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):xt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Zt,0,0,Se.width,Se.height,nt,st,Se.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Zt,mt,Se.width,Se.height,0,nt,st,Se.data)}}}else{if(Ct=v.mipmaps,xt&&Bt){Ct.length>0&&qt++;let vt=kt(C[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,qt,mt,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(At){xt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,C[vt].width,C[vt].height,nt,st,C[vt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,mt,C[vt].width,C[vt].height,0,nt,st,C[vt].data);for(let Zt=0;Zt<Ct.length;Zt++){let nn=Ct[Zt].image[vt].image;xt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Zt+1,0,0,nn.width,nn.height,nt,st,nn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Zt+1,mt,nn.width,nn.height,0,nt,st,nn.data)}}else{xt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,nt,st,C[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,mt,nt,st,C[vt]);for(let Zt=0;Zt<Ct.length;Zt++){let Se=Ct[Zt];xt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Zt+1,0,0,nt,st,Se.image[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Zt+1,mt,nt,st,Se.image[vt])}}}A(v)&&v.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),ot.__version=$.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function pt(E,v,B,et,$,ot){let ut=r.convert(B.format,B.colorSpace),Z=r.convert(B.type),J=T(B.internalFormat,ut,Z,B.normalized,B.colorSpace),ct=n.get(v),At=n.get(B);if(At.__renderTarget=v,!ct.__hasExternalTextures){let C=Math.max(1,v.width>>ot),X=Math.max(1,v.height>>ot);$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?e.texImage3D($,ot,J,C,X,v.depth,0,ut,Z,null):e.texImage2D($,ot,J,C,X,0,ut,Z,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),at(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,$,At.__webglTexture,0,ce(v)):($===i.TEXTURE_2D||$>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,et,$,At.__webglTexture,ot),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Xt(E,v,B){if(i.bindRenderbuffer(i.RENDERBUFFER,E),v.depthBuffer){let et=v.depthTexture,$=et&&et.isDepthTexture?et.type:null,ot=g(v.stencilBuffer,$),ut=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;at(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ce(v),ot,v.width,v.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,ce(v),ot,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,ot,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,E)}else{let et=v.textures;for(let $=0;$<et.length;$++){let ot=et[$],ut=r.convert(ot.format,ot.colorSpace),Z=r.convert(ot.type),J=T(ot.internalFormat,ut,Z,ot.normalized,ot.colorSpace);at(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ce(v),J,v.width,v.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,ce(v),J,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,J,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function It(E,v,B){let et=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let $=n.get(v.depthTexture);$.__renderTarget=v;let ot=et?v.depthTexture.image[0]:v.depthTexture.image;(!$.__webglTexture||ot.width!==v.width||ot.height!==v.height)&&(ot.width=v.width,ot.height=v.height,v.depthTexture.needsUpdate=!0),et?_t(v.depthTexture,0):gt(v.depthTexture,0);let ut=$.__webglTexture,Z=ce(v),J=et?i.TEXTURE_CUBE_MAP_POSITIVE_X+B:i.TEXTURE_2D,ct=v.depthTexture.format===An?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===vn)at(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,J,ut,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,ct,J,ut,0);else if(v.depthTexture.format===An)at(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,J,ut,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,ct,J,ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Kt(E){let v=n.get(E),B=E.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==E.depthTexture){let et=E.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),et){let $=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,et.removeEventListener("dispose",$)};et.addEventListener("dispose",$),v.__depthDisposeCallback=$}v.__boundDepthTexture=et}if(E.depthTexture&&!v.__autoAllocateDepthBuffer)if(B)for(let et=0;et<6;et++)It(v.__webglFramebuffer[et],E,et);else E.texture.mipmaps.length>0?It(v.__webglFramebuffer[0],E,0):It(v.__webglFramebuffer,E,0);else if(B){v.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[et]),v.__webglDepthbuffer[et]===void 0)v.__webglDepthbuffer[et]=i.createRenderbuffer(),Xt(v.__webglDepthbuffer[et],E,!1);else{let $=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=v.__webglDepthbuffer[et];i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,ot)}}else if(E.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),Xt(v.__webglDepthbuffer,E,!1);else{let $=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,ot)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function te(E,v,B){let et=n.get(E);v!==void 0&&pt(et.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&Kt(E)}function re(E){let v=E.texture,B=n.get(E),et=n.get(v);E.addEventListener("dispose",F),I(E);let $=E.textures,ot=E.isWebGLCubeRenderTarget===!0,ut=$.length>1;if(ut||(et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture()),et.__version=v.version,a.memory.textures++),ot){B.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(v.mipmaps.length>0){B.__webglFramebuffer[Z]=[];for(let J=0;J<v.mipmaps.length;J++)B.__webglFramebuffer[Z][J]=i.createFramebuffer()}else B.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(v.mipmaps.length>0){B.__webglFramebuffer=[];for(let Z=0;Z<v.mipmaps.length;Z++)B.__webglFramebuffer[Z]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(ut)for(let Z=0,J=$.length;Z<J;Z++){let ct=n.get($[Z]);ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&at(E)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let Z=0;Z<$.length;Z++){let J=$[Z];B.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[Z]);let ct=r.convert(J.format,J.colorSpace),At=r.convert(J.type),C=T(J.internalFormat,ct,At,J.normalized,J.colorSpace,E.isXRRenderTarget===!0),X=ce(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,X,C,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,B.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),Xt(B.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ot){e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),$t(i.TEXTURE_CUBE_MAP,v);for(let Z=0;Z<6;Z++)if(v.mipmaps.length>0)for(let J=0;J<v.mipmaps.length;J++)pt(B.__webglFramebuffer[Z][J],E,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,J);else pt(B.__webglFramebuffer[Z],E,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);A(v)?M(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(ut){for(let Z=0,J=$.length;Z<J;Z++){let ct=$[Z],At=n.get(ct),C=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(C=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(C,At.__webglTexture),$t(C,ct),pt(B.__webglFramebuffer,E,ct,i.COLOR_ATTACHMENT0+Z,C,0),A(ct)&&M(C)}e.unbindTexture()}else{let Z=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Z=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Z,et.__webglTexture),$t(Z,v),v.mipmaps.length>0)for(let J=0;J<v.mipmaps.length;J++)pt(B.__webglFramebuffer[J],E,v,i.COLOR_ATTACHMENT0,Z,J);else pt(B.__webglFramebuffer,E,v,i.COLOR_ATTACHMENT0,Z,0);A(v)?M(Z):v.mipmaps.length>0&&i.texParameteri(Z,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}E.depthBuffer&&Kt(E)}function D(E){let v=E.textures;for(let B=0,et=v.length;B<et;B++){let $=v[B];if(A($)&&$.mipmapsAutoUpdate===!0){let ot=w(E),ut=n.get($).__webglTexture;e.bindTexture(ot,ut),M(ot),e.unbindTexture()}}}let Me=[];function Qt(E){if(E.samples>0){if(at(E)===!1){let v=E.textures,B=E.width,et=E.height,$=i.COLOR_BUFFER_BIT,ot=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=n.get(E),Z=v.length>1;if(Z)for(let ct=0;ct<v.length;ct++)e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let ct=0;ct<v.length;ct++){if(E.resolveDepthBuffer&&(E.depthBuffer&&($|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&($|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ut.__webglColorRenderbuffer[ct]);let At=n.get(v[ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,At,0)}i.blitFramebuffer(0,0,B,et,0,0,B,et,$,i.NEAREST),l===!0&&(Me.length=0,Me.push(i.COLOR_ATTACHMENT0+ct),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&Me.push(ot),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Me))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let ct=0;ct<v.length;ct++){e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,ut.__webglColorRenderbuffer[ct]);let At=n.get(v[ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,At,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let v=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function ce(E){return Math.min(s.maxSamples,E.samples)}function at(E){let v=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function xe(E){let v=a.render.frame;h.get(E)!==v&&(h.set(E,v),E.update())}function Ut(E,v){let B=E.colorSpace,et=E.format,$=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||B!==Ts&&B!==On&&(ne.getTransfer(B)===le?(et!==fn||$!==He)&&Ot("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ft("WebGLTextures: Unsupported texture color space:",B)),v}function kt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=Wt,this.resetTextureUnits=j,this.getTextureUnits=ht,this.setTextureUnits=St,this.setTexture2D=gt,this.setTexture2DArray=Tt,this.setTexture3D=Lt,this.setTextureCube=_t,this.rebindTextures=te,this.setupRenderTarget=re,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=Qt,this.setupDepthRenderbuffer=Kt,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=at,this.dispose=V}function t0(i,t){function e(n,s=On){let r,a=ne.getTransfer(s);if(n===He)return i.UNSIGNED_BYTE;if(n===Qa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ja)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Wl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Xl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Vl)return i.BYTE;if(n===Hl)return i.SHORT;if(n===is)return i.UNSIGNED_SHORT;if(n===Ka)return i.INT;if(n===un)return i.UNSIGNED_INT;if(n===Je)return i.FLOAT;if(n===dn)return i.HALF_FLOAT;if(n===ql)return i.ALPHA;if(n===Yl)return i.RGB;if(n===fn)return i.RGBA;if(n===vn)return i.DEPTH_COMPONENT;if(n===An)return i.DEPTH_STENCIL;if(n===ss)return i.RED;if(n===to)return i.RED_INTEGER;if(n===jn)return i.RG;if(n===eo)return i.RG_INTEGER;if(n===no)return i.RGBA_INTEGER;if(n===Sr||n===br||n===Tr||n===Ar)if(a===le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Sr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Sr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===br)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ar)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===io||n===so||n===ro||n===ao)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===io)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===so)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ro)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ao)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===oo||n===lo||n===co||n===ho||n===uo||n===Er||n===fo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===oo||n===lo)return a===le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===co)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ho)return r.COMPRESSED_R11_EAC;if(n===uo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Er)return r.COMPRESSED_RG11_EAC;if(n===fo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===po||n===mo||n===go||n===_o||n===xo||n===vo||n===yo||n===Mo||n===So||n===bo||n===To||n===Ao||n===Eo||n===wo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===po)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===mo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===go)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===_o)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===xo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===vo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===yo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Mo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===So)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===bo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===To)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ao)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Eo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ro||n===Co||n===Io)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ro)return a===le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Co)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Io)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Po||n===Lo||n===wr||n===Do)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Po)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Lo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Do)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===vi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var e0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,n0=`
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

}`,_c=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Gs(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new bn({vertexShader:e0,fragmentShader:n0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ve(new pi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xc=class extends yn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,_=null,S=typeof XRWebGLBinding<"u",p=new _c,m={},x=e.getContextAttributes(),A=null,M=null,w=[],T=[],g=new tt,b=null,I=null,R=new Re;R.viewport=new de;let U=new Re;U.viewport=new de;let F=[R,U],N=new Za,O=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let gt=w[Y];return gt===void 0&&(gt=new Xi,w[Y]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function(Y){let gt=w[Y];return gt===void 0&&(gt=new Xi,w[Y]=gt),gt.getGripSpace()},this.getHand=function(Y){let gt=w[Y];return gt===void 0&&(gt=new Xi,w[Y]=gt),gt.getHandSpace()};function q(Y){let gt=T.indexOf(Y.inputSource);if(gt===-1)return;let Tt=w[gt];Tt!==void 0&&(Tt.update(Y.inputSource,Y.frame,c||a),Tt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function G(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",Q);for(let Y=0;Y<w.length;Y++){let gt=T[Y];gt!==null&&(T[Y]=null,w[Y].disconnect(gt))}O=null,V=null,p.reset();for(let Y in m)delete m[Y];if(t.setRenderTarget(A),f=null,u=null,d=null,s=null,M=null,Wt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(g.width,g.height,!1),I!==null){let Y=I.camera;Y.fov=I.fov,Y.zoom=I.zoom,Y.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&Ot("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&Ot("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&S&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",G),s.addEventListener("inputsourceschange",Q),x.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(g),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let Tt=null,Lt=null,_t=null;x.depth&&(_t=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Tt=x.stencil?An:vn,Lt=x.stencil?vi:un);let Dt={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Dt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new qe(u.textureWidth,u.textureHeight,{format:fn,type:He,depthTexture:new Un(u.textureWidth,u.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,Tt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Tt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Tt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new qe(f.framebufferWidth,f.framebufferHeight,{format:fn,type:He,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Wt.setContext(s),Wt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Q(Y){for(let gt=0;gt<Y.removed.length;gt++){let Tt=Y.removed[gt],Lt=T.indexOf(Tt);Lt>=0&&(T[Lt]=null,w[Lt].disconnect(Tt))}for(let gt=0;gt<Y.added.length;gt++){let Tt=Y.added[gt],Lt=T.indexOf(Tt);if(Lt===-1){for(let Dt=0;Dt<w.length;Dt++)if(Dt>=T.length){T.push(Tt),Lt=Dt;break}else if(T[Dt]===null){T[Dt]=Tt,Lt=Dt;break}if(Lt===-1)break}let _t=w[Lt];_t&&_t.connect(Tt)}}function W(Y,gt){gt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(gt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let gt=Y.near,Tt=Y.far;p.texture!==null&&(p.depthNear>0&&(gt=p.depthNear),p.depthFar>0&&(Tt=p.depthFar)),N.near=U.near=R.near=gt,N.far=U.far=R.far=Tt,(O!==N.near||V!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),O=N.near,V=N.far),N.layers.mask=Y.layers.mask|6,R.layers.mask=N.layers.mask&-5,U.layers.mask=N.layers.mask&-3;let Lt=Y.parent,_t=N.cameras;W(N,Lt);for(let Dt=0;Dt<_t.length;Dt++)W(_t[Dt],Lt);N.projectionMatrix.copy(R.projectionMatrix),N.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&Y.isPerspectiveCamera&&(I={camera:Y,fov:Y.fov,zoom:Y.zoom}),j(Y,N,Lt)};function j(Y,gt,Tt){Tt===null?Y.matrix.copy(gt.matrixWorld):(Y.matrix.copy(Tt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(gt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(gt.projectionMatrix),Y.projectionMatrixInverse.copy(gt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=li*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(Y){l=Y,u!==null&&(u.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(N)},this.getCameraTexture=function(Y){return m[Y]};let ht=null;function St(Y,gt){if(h=gt.getViewerPose(c||a),_=gt,h!==null){let Tt=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let Lt=!1;Tt.length!==N.cameras.length&&(N.cameras.length=0,Lt=!0);for(let Nt=0;Nt<Tt.length;Nt++){let $t=Tt[Nt],ie=null;if(f!==null)ie=f.getViewport($t);else{let lt=d.getViewSubImage(u,$t);ie=lt.viewport,Nt===0&&(t.setRenderTargetTextures(M,lt.colorTexture,lt.depthStencilTexture),t.setRenderTarget(M))}let K=F[Nt];K===void 0&&(K=new Re,K.layers.enable(Nt),K.viewport=new de,F[Nt]=K),K.matrix.fromArray($t.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray($t.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(ie.x,ie.y,ie.width,ie.height),Nt===0&&(N.matrix.copy(K.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Lt===!0&&N.cameras.push(K)}let _t=s.enabledFeatures;if(_t&&_t.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){d=n.getBinding();let Nt=d.getDepthInformation(Tt[0]);Nt&&Nt.isValid&&Nt.texture&&p.init(Nt,s.renderState)}if(_t&&_t.includes("camera-access")&&S){t.state.unbindTexture(),d=n.getBinding();for(let Nt=0;Nt<Tt.length;Nt++){let $t=Tt[Nt].camera;if($t){let ie=m[$t];ie||(ie=new Gs,m[$t]=ie);let K=d.getCameraImage($t);ie.sourceTexture=K}}}}for(let Tt=0;Tt<w.length;Tt++){let Lt=T[Tt],_t=w[Tt];Lt!==null&&_t!==void 0&&_t.update(Lt,gt,c||a)}ht&&ht(Y,gt),gt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:gt}),_=null}let Wt=new Au;Wt.setAnimationLoop(St),this.setAnimationLoop=function(Y){ht=Y},this.dispose=function(){}}},i0=new oe,Uu=new Ht;Uu.set(-1,0,0,0,1,0,0,0,1);function s0(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,sc(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,x,A,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),d(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&f(p,m,M)):m.isMeshMatcapMaterial?(r(p,m),_(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),S(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,x,A):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Pe&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Pe&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let x=t.get(m),A=x.envMap,M=x.envMapRotation;A&&(p.envMap.value=A,p.envMapRotation.value.setFromMatrix4(i0.makeRotationFromEuler(M)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Uu),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,x,A){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*x,p.scale.value=A*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,x){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Pe&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,m){m.matcap&&(p.matcap.value=m.matcap)}function S(p,m){let x=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function r0(i,t,e,n){let s={},r={};function a(x,A){let M=A.program;n.uniformBlockBinding(x,M,s[x.id])}function o(x,A){let M=s[x.id];M===void 0&&(_(x),M=l(x),s[x.id]=M,x.addEventListener("dispose",p));let w=A.program;n.updateUBOMapping(x,w);let T=t.render.frame;r[x.id]!==T&&(c(x),r[x.id]=T)}function l(x){let A=i.createBuffer(),M=x.__size,w=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,M,w),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function c(x){let A=s[x.id],M=x.uniforms,w=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let T=0,g=M.length;T<g;T++){let b=M[T];if(Array.isArray(b))for(let I=0,R=b.length;I<R;I++)h(b[I],T,I,w);else h(b,T,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,A,M,w){if(u(x,A,M,w)===!0){let T=x.__offset,g=x.value;if(Array.isArray(g)){let b=0;for(let I=0;I<g.length;I++){let R=g[I],U=S(R,!0);d(R,x.__data,b),b+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,x.__data)}}function d(x,A,M){typeof x=="number"||typeof x=="boolean"?A[M]=x:x.isMatrix3?(A[M]=x.elements[0],A[M+1]=x.elements[1],A[M+2]=x.elements[2],A[M+3]=0,A[M+4]=x.elements[3],A[M+5]=x.elements[4],A[M+6]=x.elements[5],A[M+7]=0,A[M+8]=x.elements[6],A[M+9]=x.elements[7],A[M+10]=x.elements[8],A[M+11]=0):ArrayBuffer.isView(x)?A.set(x.subarray(0,A.length-M),M):x.toArray(A,M)}function u(x,A,M,w){let T=x.value,g=A+"_"+M;if(Array.isArray(T)){w[g]===void 0&&(w[g]=[]);let b=w[g],I=!1;for(let R=0;R<T.length;R++)f(T[R],b,R)===!0&&(I=!0);return I}return f(T,w,g)}function f(x,A,M){if(A[M]===void 0)return typeof x=="number"||typeof x=="boolean"?A[M]=x:ArrayBuffer.isView(x)?A[M]=x.slice():A[M]=x.clone(),!0;{let w=A[M];if(typeof x=="number"||typeof x=="boolean"){if(w!==x)return A[M]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(w.equals(x)===!1)return w.copy(x),!0}}return!1}function _(x){let A=x.uniforms,M=0,w=16;for(let g=0,b=A.length;g<b;g++){let I=Array.isArray(A[g])?A[g]:[A[g]];for(let R=0,U=I.length;R<U;R++){let F=I[R],N=Array.isArray(F.value)?F.value:[F.value],O=Array.isArray(A[g])||Array.isArray(F.value),V=M;for(let G=0,Q=N.length;G<Q;G++){let W=N[G],j=S(W,O),ht=M%w,St=ht%j.boundary,Wt=ht+St;M+=St,Wt!==0&&w-Wt<j.storage&&(M+=w-Wt),G===0&&(V=M),M+=j.storage}let q=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new q((M-V)/Float32Array.BYTES_PER_ELEMENT),F.__offset=V}}let T=M%w;return T>0&&(M+=w-T),x.__size=M,x.__cache={},this}function S(x,A){let M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=16,M.storage=48):x.isMatrix4?(M.boundary=16,M.storage=64):x.isTexture?Ot("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(M.boundary=16,M.storage=x.byteLength):Ot("WebGLRenderer: Unsupported uniform value type.",x),A===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(x){let A=x.target;A.removeEventListener("dispose",p),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function m(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:m}}var a0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),En=null;function o0(){return En===null&&(En=new ci(a0,16,16,jn,dn),En.name="DFG_LUT",En.minFilter=Ce,En.magFilter=Ce,En.wrapS=_n,En.wrapT=_n,En.generateMipmaps=!1,En.needsUpdate=!0),En}var ko=class{constructor(t={}){let{canvas:e=Xh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=He}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let S=f,p=new Set([no,eo,to]),m=new Set([He,un,is,vi,Qa,ja]),x=new Uint32Array(4),A=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,T=null,g=[],b=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=en,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,U=!1,F=null,N=null,O=null,V=null;this._outputColorSpace=ze;let q=0,G=0,Q=null,W=-1,j=null,ht=new de,St=new de,Wt=null,Y=new Gt(0),gt=0,Tt=e.width,Lt=e.height,_t=1,Dt=null,fe=null,Nt=new de(0,0,Tt,Lt),$t=new de(0,0,Tt,Lt),ie=!1,K=new Xn,lt=new Ra,rt=!1,bt=!1,pt=new oe,Xt=new P,It=new de,Kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},te=!1;function re(){return Q===null?_t:1}let D=n;function Me(y,L){return e.getContext(y,L)}let Qt,ce,at,xe,Ut,kt,E,v,B,et,$,ot,ut,Z,J,ct,At,C,X,nt,st,mt,xt;try{let y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",qt,!1),e.addEventListener("webglcontextrestored",Ct,!1),e.addEventListener("webglcontextcreationerror",vt,!1),D===null){let L="webgl2";if(D=Me(L,y),D===null)throw Me(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Bt()}catch(y){throw e.removeEventListener("webglcontextlost",qt,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),Ft("WebGLRenderer: "+y.message),y}function Bt(){Qt=new xg(D),Qt.init(),st=new t0(D,Qt),ce=new og(D,Qt,t,st),at=new Q_(D,Qt),ce.reversedDepthBuffer&&u&&at.buffers.depth.setReversed(!0),N=D.createFramebuffer(),O=D.createFramebuffer(),V=D.createFramebuffer(),xe=new Mg(D),Ut=new B_,kt=new j_(D,Qt,at,Ut,ce,st,xe),E=new _g(R),v=new yf(D),mt=new rg(D,v),B=new vg(D,v,xe,mt),et=new bg(D,B,v,mt,xe),C=new Sg(D,ce,kt),J=new lg(Ut),$=new O_(R,E,Qt,ce,mt,J),ot=new s0(R,Ut),ut=new k_,Z=new q_(Qt),At=new sg(R,E,at,et,_,l),ct=new K_(R,et,ce),xt=new r0(D,xe,ce,at),X=new ag(D,Qt,xe),nt=new yg(D,Qt,xe),xe.programs=$.programs,R.capabilities=ce,R.extensions=Qt,R.properties=Ut,R.renderLists=ut,R.shadowMap=ct,R.state=at,R.info=xe}S!==He&&(I=new Ag(S,e.width,e.height,o,s,r));let it=new xc(R,D);this.xr=it,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let y=Qt.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=Qt.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return _t},this.setPixelRatio=function(y){y===void 0||y===_t||(_t=y,this.setSize(Tt,Lt,!1))},this.getSize=function(y){return y.set(Tt,Lt)},this.setSize=function(y,L,H=!0){if(it.isPresenting){Ot("WebGLRenderer: Can't change size while VR device is presenting.");return}Tt=y,Lt=L,e.width=Math.floor(y*_t),e.height=Math.floor(L*_t),H===!0&&(e.style.width=y+"px",e.style.height=L+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,y,L)},this.getDrawingBufferSize=function(y){return y.set(Tt*_t,Lt*_t).floor()},this.setDrawingBufferSize=function(y,L,H){Tt=y,Lt=L,_t=H,e.width=Math.floor(y*H),e.height=Math.floor(L*H),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,y,L)},this.setEffects=function(y){if(S===He){Ft("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let L=0;L<y.length;L++)if(y[L].isOutputPass===!0){Ot("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(ht)},this.getViewport=function(y){return y.copy(Nt)},this.setViewport=function(y,L,H,z){y.isVector4?Nt.set(y.x,y.y,y.z,y.w):Nt.set(y,L,H,z),at.viewport(ht.copy(Nt).multiplyScalar(re()).round())},this.getScissor=function(y){return y.copy($t)},this.setScissor=function(y,L,H,z){y.isVector4?$t.set(y.x,y.y,y.z,y.w):$t.set(y,L,H,z),at.scissor(St.copy($t).multiplyScalar(re()).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(y){at.setScissorTest(ie=y)},this.setOpaqueSort=function(y){Dt=y},this.setTransparentSort=function(y){fe=y},this.getClearColor=function(y){return y.copy(At.getClearColor())},this.setClearColor=function(){At.setClearColor(...arguments)},this.getClearAlpha=function(){return At.getClearAlpha()},this.setClearAlpha=function(){At.setClearAlpha(...arguments)},this.clear=function(y=!0,L=!0,H=!0){let z=0;if(y){let k=!1;if(Q!==null){let dt=Q.texture.format;k=p.has(dt)}if(k){let dt=Q.texture.type,Et=m.has(dt),ft=At.getClearColor(),Mt=At.getClearAlpha(),Pt=ft.r,zt=ft.g,ee=ft.b;Et?(x[0]=Pt,x[1]=zt,x[2]=ee,x[3]=Mt,D.clearBufferuiv(D.COLOR,0,x)):(A[0]=Pt,A[1]=zt,A[2]=ee,A[3]=Mt,D.clearBufferiv(D.COLOR,0,A))}else z|=D.COLOR_BUFFER_BIT}L&&(z|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),H&&(z|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&D.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),F=y},this.dispose=function(){e.removeEventListener("webglcontextlost",qt,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),I!==null&&I.dispose(),At.dispose(),ut.dispose(),Z.dispose(),kt.dispose(),Ut.dispose(),E.dispose(),et.dispose(),B.dispose(),mt.dispose(),xt.dispose(),$.dispose(),it.dispose(),it.removeEventListener("sessionstart",yc),it.removeEventListener("sessionend",Mc),ti.stop()};function qt(y){y.preventDefault(),ws("WebGLRenderer: Context Lost."),U=!0}function Ct(){ws("WebGLRenderer: Context Restored."),U=!1;let y=xe.autoReset,L=ct.enabled,H=ct.autoUpdate,z=ct.needsUpdate,k=ct.type;Bt(),xe.autoReset=y,ct.enabled=L,ct.autoUpdate=H,ct.needsUpdate=z,ct.type=k}function vt(y){Ft("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Zt(y){let L=y.target;L.removeEventListener("dispose",Zt),Se(L)}function Se(y){nn(y),Ut.remove(y)}function nn(y){let L=Ut.get(y).programs;L!==void 0&&(L.forEach(function(H){$.releaseProgram(H)}),(y.isShaderMaterial||y.isNodeMaterial)&&$.releaseShaderCache(y))}this.renderBufferDirect=function(y,L,H,z,k,dt){L===null&&(L=Kt);let Et=k.isMesh&&k.matrixWorld.determinantAffine()<0,ft=Bu(y,L,H,z,k);at.setMaterial(z,Et);let Mt=H.index,Pt=1;if(z.wireframe===!0){if(Mt=B.getWireframeAttribute(H),Mt===void 0)return;Pt=2}let zt=H.drawRange,ee=H.attributes.position,Rt=zt.start*Pt,jt=(zt.start+zt.count)*Pt;dt!==null&&(Rt=Math.max(Rt,dt.start*Pt),jt=Math.min(jt,(dt.start+dt.count)*Pt)),Mt!==null?(Rt=Math.max(Rt,0),jt=Math.min(jt,Mt.count)):ee!=null&&(Rt=Math.max(Rt,0),jt=Math.min(jt,ee.count));let ve=jt-Rt;if(ve<0||ve===1/0)return;mt.setup(k,z,ft,H,Mt);let ue,he=X;if(Mt!==null&&(ue=v.get(Mt),he=nt,he.setIndex(ue)),k.isMesh)z.wireframe===!0?(at.setLineWidth(z.wireframeLinewidth*re()),he.setMode(D.LINES)):he.setMode(D.TRIANGLES);else if(k.isLine){let Le=z.linewidth;Le===void 0&&(Le=1),at.setLineWidth(Le*re()),k.isLineSegments?he.setMode(D.LINES):k.isLineLoop?he.setMode(D.LINE_LOOP):he.setMode(D.LINE_STRIP)}else k.isPoints?he.setMode(D.POINTS):k.isSprite&&he.setMode(D.TRIANGLES);if(k.isBatchedMesh)if(Qt.get("WEBGL_multi_draw"))he.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Le=k._multiDrawStarts,wt=k._multiDrawCounts,Oe=k._multiDrawCount,ae=Mt?v.get(Mt).bytesPerElement:1,ei=Ut.get(z).currentProgram.getUniforms();for(let De=0;De<Oe;De++)ei.setValue(D,"_gl_DrawID",De),he.render(Le[De]/ae,wt[De])}else if(k.isInstancedMesh)he.renderInstances(Rt,ve,k.count);else if(H.isInstancedBufferGeometry){let Le=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,wt=Math.min(H.instanceCount,Le);he.renderInstances(Rt,ve,wt)}else he.render(Rt,ve)};function vc(y,L,H,z){F!==null&&y.isNodeMaterial&&F.setObject(z,y),rt===!0&&J.setState(y,H,!1),y.transparent===!0&&y.side===tn&&y.forceSinglePass===!1?(y.side=Pe,y.needsUpdate=!0,ls(y,L,z),y.side=Tn,y.needsUpdate=!0,ls(y,L,z),y.side=tn):ls(y,L,z)}this.compile=function(y,L,H=null){H===null&&(H=y),F!==null&&F.renderStart(y,L,H),T=Z.get(H),T.init(L),b.push(T),H.traverseVisible(function(k){k.isLight&&k.layers.test(L.layers)&&(T.pushLight(k),k.castShadow&&T.pushShadow(k))}),y!==H&&y.traverseVisible(function(k){k.isLight&&k.layers.test(L.layers)&&(T.pushLight(k),k.castShadow&&T.pushShadow(k))}),T.setupLights(),F!==null&&F.updateLights(T.state.lightsArray),bt=this.localClippingEnabled,rt=J.init(this.clippingPlanes,bt),rt===!0&&J.setGlobalState(this.clippingPlanes,L),F!==null&&ct.render(T.state.shadowsArray,H,L);let z=new Set;return y.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let dt=k.material;if(dt)if(Array.isArray(dt))for(let Et=0;Et<dt.length;Et++){let ft=dt[Et];vc(ft,H,L,k),z.add(ft)}else vc(dt,H,L,k),z.add(dt)}),T=b.pop(),F!==null&&F.renderEnd(),z},this.compileAsync=function(y,L,H=null){let z=this.compile(y,L,H);return new Promise(k=>{function dt(){if(z.forEach(function(Et){let Mt=Ut.get(Et).currentProgram;(Mt===void 0||Mt.isReady())&&z.delete(Et)}),z.size===0){k(y);return}setTimeout(dt,10)}Qt.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let Ho=null;function Fu(y){Ho&&Ho(y)}function yc(){ti.stop()}function Mc(){ti.start()}let ti=new Au;ti.setAnimationLoop(Fu),typeof self<"u"&&ti.setContext(self),this.setAnimationLoop=function(y){Ho=y,it.setAnimationLoop(y),y===null?ti.stop():ti.start()},it.addEventListener("sessionstart",yc),it.addEventListener("sessionend",Mc),this.render=function(y,L){if(L!==void 0&&L.isCamera!==!0){Ft("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;F!==null&&F.renderStart(y,L);let H=it.enabled===!0&&it.isPresenting===!0,z=I!==null&&(Q===null||H)&&I.begin(R,Q);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(L),L=it.getCamera()),y.isScene===!0&&y.onBeforeRender(R,y,L,Q),T=Z.get(y,b.length),T.init(L),T.state.textureUnits=kt.getTextureUnits(),b.push(T),pt.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?lt.setFromArrayCamera(L):K.setFromProjectionMatrix(pt,Ke,L.reversedDepth),bt=this.localClippingEnabled,rt=J.init(this.clippingPlanes,bt),w=ut.get(y,g.length),w.init(),g.push(w),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let Et=R.xr.getDepthSensingMesh();Et!==null&&Wo(Et,L,-1/0,R.sortObjects)}Wo(y,L,0,R.sortObjects),w.finish(),F!==null&&F.updateLights(T.state.lightsArray),R.sortObjects===!0&&w.sort(Dt,fe),te=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,te&&At.addToRenderList(w,y),this.info.autoReset===!0&&this.info.reset(),rt===!0&&J.beginShadows();let k=T.state.shadowsArray;if(ct.render(k,y,L),rt===!0&&J.endShadows(),(z&&I.hasRenderPass())===!1){let Et=w.opaque,ft=w.transmissive;if(T.setupLights(),L.isArrayCamera){let Mt=L.cameras;if(ft.length>0)for(let Pt=0,zt=Mt.length;Pt<zt;Pt++){let ee=Mt[Pt];bc(Et,ft,y,ee)}te&&At.render(y);for(let Pt=0,zt=Mt.length;Pt<zt;Pt++){let ee=Mt[Pt];Sc(w,y,ee,ee.viewport)}}else ft.length>0&&bc(Et,ft,y,L),te&&At.render(y),Sc(w,y,L)}Q!==null&&G===0&&(kt.updateMultisampleRenderTarget(Q),kt.updateRenderTargetMipmap(Q)),z&&I.end(R),y.isScene===!0&&y.onAfterRender(R,y,L),mt.resetDefaultState(),W=-1,j=null,b.pop(),b.length>0?(T=b[b.length-1],kt.setTextureUnits(T.state.textureUnits),rt===!0&&J.setGlobalState(R.clippingPlanes,T.state.camera)):T=null,g.pop(),g.length>0?w=g[g.length-1]:w=null,F!==null&&F.renderEnd()};function Wo(y,L,H,z){if(y.visible===!1)return;if(y.layers.test(L.layers)){if(y.isGroup)H=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(L);else if(y.isLight)T.pushLight(y),y.castShadow&&T.pushShadow(y);else if(y.isSprite){let Et=L.isArrayCamera?lt:K;if(!y.frustumCulled||y.intersectsFrustum(Et)){z&&It.setFromMatrixPosition(y.matrixWorld).applyMatrix4(pt);let ft=et.update(y),Mt=y.material;Mt.visible&&w.push(y,ft,Mt,H,It.z,null,L)}}else if(y.isMesh||y.isLine||y.isPoints){let Et=L.isArrayCamera?lt:K;if(!y.frustumCulled||y.intersectsFrustum(Et)){let ft=et.update(y),Mt=y.material;if(z&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),It.copy(y.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),It.copy(ft.boundingSphere.center)),It.applyMatrix4(y.matrixWorld).applyMatrix4(pt)),Array.isArray(Mt)){let Pt=ft.groups;for(let zt=0,ee=Pt.length;zt<ee;zt++){let Rt=Pt[zt],jt=Mt[Rt.materialIndex];jt&&jt.visible&&w.push(y,ft,jt,H,It.z,Rt,L)}}else Mt.visible&&w.push(y,ft,Mt,H,It.z,null,L)}}}let dt=y.children;for(let Et=0,ft=dt.length;Et<ft;Et++)Wo(dt[Et],L,H,z)}function Sc(y,L,H,z){let{opaque:k,transmissive:dt,transparent:Et}=y;T.setupLightsView(H),rt===!0&&J.setGlobalState(R.clippingPlanes,H),z&&at.viewport(ht.copy(z)),k.length>0&&Dr(k,L,H),dt.length>0&&Dr(dt,L,H),Et.length>0&&Dr(Et,L,H),at.buffers.depth.setTest(!0),at.buffers.depth.setMask(!0),at.buffers.color.setMask(!0),at.setPolygonOffset(!1)}function bc(y,L,H,z){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[z.id]===void 0){let Rt=Qt.has("EXT_color_buffer_half_float")||Qt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[z.id]=new qe(1,1,{generateMipmaps:!0,type:Rt?dn:He,minFilter:xi,samples:Math.max(4,ce.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ne.workingColorSpace})}let dt=T.state.transmissionRenderTarget[z.id],Et=z.viewport||ht;dt.setSize(Et.z*R.transmissionResolutionScale,Et.w*R.transmissionResolutionScale);let ft=R.getRenderTarget(),Mt=R.getActiveCubeFace(),Pt=R.getActiveMipmapLevel();R.setRenderTarget(dt),R.getClearColor(Y),gt=R.getClearAlpha(),gt<1&&R.setClearColor(16777215,.5),R.clear(),te&&At.render(H);let zt=R.toneMapping;R.toneMapping=en;let ee=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),T.setupLightsView(z),rt===!0&&J.setGlobalState(R.clippingPlanes,z),Dr(y,H,z),kt.updateMultisampleRenderTarget(dt),kt.updateRenderTargetMipmap(dt),Qt.has("WEBGL_multisampled_render_to_texture")===!1){let Rt=!1;for(let jt=0,ve=L.length;jt<ve;jt++){let ue=L[jt],{object:he,geometry:Le,material:wt,group:Oe}=ue;if(wt.side===tn&&he.layers.test(z.layers)){let ae=wt.side;wt.side=Pe,wt.needsUpdate=!0,Tc(he,H,z,Le,wt,Oe),wt.side=ae,wt.needsUpdate=!0,Rt=!0}}Rt===!0&&(kt.updateMultisampleRenderTarget(dt),kt.updateRenderTargetMipmap(dt))}R.setRenderTarget(ft,Mt,Pt),R.setClearColor(Y,gt),ee!==void 0&&(z.viewport=ee),R.toneMapping=zt}function Dr(y,L,H){let z=L.isScene===!0?L.overrideMaterial:null;for(let k=0,dt=y.length;k<dt;k++){let Et=y[k],{object:ft,geometry:Mt,group:Pt}=Et,zt=Et.material;zt.allowOverride===!0&&z!==null&&(zt=z),ft.layers.test(H.layers)&&Tc(ft,L,H,Mt,zt,Pt)}}function Tc(y,L,H,z,k,dt){F!==null&&k.isNodeMaterial&&F.setObject(y,k),y.onBeforeRender(R,L,H,z,k,dt),y.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),k.onBeforeRender(R,L,H,z,y,dt),k.transparent===!0&&k.side===tn&&k.forceSinglePass===!1?(k.side=Pe,k.needsUpdate=!0,R.renderBufferDirect(H,L,z,k,y,dt),k.side=Tn,k.needsUpdate=!0,R.renderBufferDirect(H,L,z,k,y,dt),k.side=tn):R.renderBufferDirect(H,L,z,k,y,dt),y.onAfterRender(R,L,H,z,k,dt)}function Ac(y){let L=0;for(let H of y)H.texture!==null&&L++;return L}function ls(y,L,H){L.isScene!==!0&&(L=Kt);let z=Ut.get(y),k=T.state.lights,dt=T.state.shadowsArray,Et=k.state.version,ft=$.getParameters(y,k.state,dt,L,H,T.state.lightProbeGridArray),Mt=$.getProgramCacheKey(ft),Pt=z.programs;z.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?L.environment:null,z.fog=L.fog;let zt=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;z.envMap=E.get(y.envMap||z.environment,zt),z.envMapRotation=z.environment!==null&&y.envMap===null?L.environmentRotation:y.envMapRotation,Pt===void 0&&(y.addEventListener("dispose",Zt),Pt=new Map,z.programs=Pt,z.programVariants=new Map);let ee=Pt.get(Mt);if(ee!==void 0){if(z.currentProgram===ee&&z.lightsStateVersion===Et)return wc(y,ft),ee}else ft.uniforms=$.getUniforms(y),F!==null&&y.isNodeMaterial&&F.build(y,H,ft),y.onBeforeCompile(ft,R),ee=$.acquireProgram(ft,Mt),Pt.set(Mt,ee),z.uniforms=ft.uniforms;let Rt=z.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Rt.clippingPlanes=J.uniform),wc(y,ft),z.needsLights=ku(y),z.lightsStateVersion=Et,z.needsLights&&(Rt.ambientLightColor.value=k.state.ambient,Rt.sunLights.value=k.state.sun,Rt.sunLightShadows.value=k.state.sunShadow,Rt.directionalLights.value=k.state.directional,Rt.directionalLightShadows.value=k.state.directionalShadow,Rt.spotLights.value=k.state.spot,Rt.spotLightShadows.value=k.state.spotShadow,Rt.rectAreaLights.value=k.state.rectArea,Rt.ltc_1.value=k.state.rectAreaLTC1,Rt.ltc_2.value=k.state.rectAreaLTC2,Rt.pointLights.value=k.state.point,Rt.pointLightShadows.value=k.state.pointShadow,Rt.hemisphereLights.value=k.state.hemi,Rt.sunShadowMatrix.value=k.state.sunShadowMatrix,Rt.sunShadowCascade.value=k.state.sunShadowCascade,Rt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Rt.spotLightMatrix.value=k.state.spotLightMatrix,Rt.spotLightMap.value=k.state.spotLightMap,Rt.pointShadowMatrix.value=k.state.pointShadowMatrix),z.numLightProbeGrids=Ac(T.state.lightProbeGridArray),z.currentProgram=ee,z.uniformsList=null,ee}function Ou(y,L,H,z,k){let dt=Ut.get(y),Et=dt.currentProgram.id+","+z+","+k,ft=dt.programVariants.get(Et);return ft===void 0?(ft=ls(y,L,H),dt.programVariants.set(Et,ft)):(dt.currentProgram=ft,dt.uniformsList=null,dt.outputColorSpace=z,dt.toneMapping=k),ft}function Ec(y){if(y.uniformsList===null){let L=y.currentProgram.getUniforms();y.uniformsList=rs.seqWithValue(L.seq,y.uniforms)}return y.uniformsList}function wc(y,L){let H=Ut.get(y);H.outputColorSpace=L.outputColorSpace,H.batching=L.batching,H.batchingColor=L.batchingColor,H.instancing=L.instancing,H.instancingColor=L.instancingColor,H.instancingMorph=L.instancingMorph,H.skinning=L.skinning,H.morphTargets=L.morphTargets,H.morphNormals=L.morphNormals,H.morphColors=L.morphColors,H.morphTargetsCount=L.morphTargetsCount,H.numClippingPlanes=L.numClippingPlanes,H.numIntersection=L.numClipIntersection,H.vertexAlphas=L.vertexAlphas,H.vertexTangents=L.vertexTangents,H.toneMapping=L.toneMapping}function Bu(y,L,H,z,k){L.isScene!==!0&&(L=Kt),kt.resetTextureUnits();let dt=L.fog,Et=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?L.environment:null,ft=Q===null?R.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:ne.workingColorSpace,Mt=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Pt=E.get(z.envMap||Et,Mt),zt=z.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,ee=!!H.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Rt=!!H.morphAttributes.position,jt=!!H.morphAttributes.normal,ve=!!H.morphAttributes.color,ue=en;z.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(ue=R.toneMapping);let he=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Le=he!==void 0?he.length:0,wt=Ut.get(z),Oe=T.state.lights;if(rt===!0&&(bt===!0||y!==j)){let pe=y===j&&z.id===W;J.setState(z,y,pe)}let ae=!1,ei=!1;z.version===wt.__version?wt.needsLights&&wt.lightsStateVersion!==Oe.state.version||k.isBatchedMesh&&wt.batching===!1||!k.isBatchedMesh&&wt.batching===!0||k.isBatchedMesh&&wt.batchingColor===!0&&k._colorsTexture===null||k.isBatchedMesh&&wt.batchingColor===!1&&k._colorsTexture!==null||k.isInstancedMesh&&wt.instancing===!1||!k.isInstancedMesh&&wt.instancing===!0||k.isSkinnedMesh&&wt.skinning===!1||!k.isSkinnedMesh&&wt.skinning===!0||k.isInstancedMesh&&wt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&wt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&wt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&wt.instancingMorph===!1&&k.morphTexture!==null||wt.envMap!==Pt||z.fog===!0&&wt.fog!==dt||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==J.numPlanes||wt.numIntersection!==J.numIntersection)||wt.vertexAlphas!==zt||wt.vertexTangents!==ee||wt.morphTargets!==Rt||wt.morphNormals!==jt||wt.morphColors!==ve||wt.morphTargetsCount!==Le||wt.numLightProbeGrids!==Ac(T.state.lightProbeGridArray)?ae=!0:(wt.outputColorSpace!==ft||wt.toneMapping!==ue)&&(ei=!0):(ae=!0,wt.__version=z.version);let De=wt.currentProgram;(ae===!0||ei===!0)&&(De=ei===!0?Ou(z,L,k,ft,ue):ls(z,L,k),F&&z.isNodeMaterial&&F.onUpdateProgram(z,De,wt));let Nr=!1,zn=!1,ni=!1,se=De.getUniforms(),we=wt.uniforms;if(at.useProgram(De.program)&&(Nr=!0,zn=!0,ni=!0),z.id!==W&&(W=z.id,zn=!0),Nr||j!==y){at.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),se.setValue(D,"projectionMatrix",y.projectionMatrix),se.setValue(D,"viewMatrix",y.matrixWorldInverse);let Te=se.map.cameraPosition;Te!==void 0&&Te.setValue(D,Xt.setFromMatrixPosition(y.matrixWorld)),ce.logarithmicDepthBuffer&&se.setValue(D,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&se.setValue(D,"isOrthographic",y.isOrthographicCamera===!0),j!==y&&(j=y,zn=!0,ni=!0)}if(wt.needsLights&&(Oe.state.sunShadowMap.length>0&&se.setValue(D,"sunShadowMap",Oe.state.sunShadowMap,kt),Oe.state.directionalShadowMap.length>0&&se.setValue(D,"directionalShadowMap",Oe.state.directionalShadowMap,kt),Oe.state.spotShadowMap.length>0&&se.setValue(D,"spotShadowMap",Oe.state.spotShadowMap,kt),Oe.state.pointShadowMap.length>0&&se.setValue(D,"pointShadowMap",Oe.state.pointShadowMap,kt)),k.isSkinnedMesh){se.setOptional(D,k,"bindMatrix"),se.setOptional(D,k,"bindMatrixInverse");let pe=k.skeleton;pe&&(pe.boneTexture===null&&pe.computeBoneTexture(),se.setValue(D,"boneTexture",pe.boneTexture,kt))}k.isBatchedMesh&&(se.setOptional(D,k,"batchingTexture"),se.setValue(D,"batchingTexture",k._matricesTexture,kt),se.setOptional(D,k,"batchingIdTexture"),se.setValue(D,"batchingIdTexture",k._indirectTexture,kt),se.setOptional(D,k,"batchingColorTexture"),k._colorsTexture!==null&&se.setValue(D,"batchingColorTexture",k._colorsTexture,kt));let sn=H.morphAttributes;if((sn.position!==void 0||sn.normal!==void 0||sn.color!==void 0)&&C.update(k,H,De),(zn||wt.receiveShadow!==k.receiveShadow)&&(wt.receiveShadow=k.receiveShadow,se.setValue(D,"receiveShadow",k.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&L.environment!==null&&(we.envMapIntensity.value=L.environmentIntensity),we.dfgLUT!==void 0&&(we.dfgLUT.value=o0()),zn){if(se.setValue(D,"toneMappingExposure",R.toneMappingExposure),wt.needsLights&&zu(we,ni),dt&&z.fog===!0&&ot.refreshFogUniforms(we,dt),ot.refreshMaterialUniforms(we,z,_t,Lt,T.state.transmissionRenderTarget[y.id]),wt.needsLights&&wt.numLightProbeGrids>0){let pe=M,Te=0;for(let pn of T.state.lightProbeGridArray)pn.texture!==null&&(pe.textures[Te]=pn.texture,pe.min[Te]=pn.boundingBox.min,pe.max[Te]=pn.boundingBox.max,pe.resolution[Te]=pn.resolution,pe.intensity[Te]=pn.intensity,Te++);for(let pn in pe)pe[pn].length=Te;we.probesSH.value=pe.textures,we.probesMin.value=pe.min,we.probesMax.value=pe.max,we.probesResolution.value=pe.resolution,we.probesIntensity.value=pe.intensity}rs.upload(D,Ec(wt),we,kt)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(rs.upload(D,Ec(wt),we,kt),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&se.setValue(D,"center",k.center),se.setValue(D,"modelViewMatrix",k.modelViewMatrix),se.setValue(D,"normalMatrix",k.normalMatrix),se.setValue(D,"modelMatrix",k.matrixWorld),z.uniformsGroups!==void 0){let pe=z.uniformsGroups;for(let Te=0,pn=pe.length;Te<pn;Te++){let Cc=pe[Te];xt.update(Cc,De),xt.bind(Cc,De)}}return De}function zu(y,L){y.ambientLightColor.needsUpdate=L,y.sunLights.needsUpdate=L,y.sunLightShadows.needsUpdate=L,y.directionalLights.needsUpdate=L,y.directionalLightShadows.needsUpdate=L,y.pointLights.needsUpdate=L,y.pointLightShadows.needsUpdate=L,y.spotLights.needsUpdate=L,y.spotLightShadows.needsUpdate=L,y.rectAreaLights.needsUpdate=L,y.hemisphereLights.needsUpdate=L}function ku(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(y,L,H){let z=Ut.get(y);z.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Ut.get(y.texture).__webglTexture=L,Ut.get(y.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:H,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,L){let H=Ut.get(y);H.__webglFramebuffer=L,H.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(y,L=0,H=0){Q=y,q=L,G=H;let z=null,k=!1,dt=!1;if(y){let ft=Ut.get(y);if(ft.__useDefaultFramebuffer!==void 0){at.bindFramebuffer(D.FRAMEBUFFER,ft.__webglFramebuffer),ht.copy(y.viewport),St.copy(y.scissor),Wt=y.scissorTest,at.viewport(ht),at.scissor(St),at.setScissorTest(Wt),W=-1;return}else if(ft.__webglFramebuffer===void 0)kt.setupRenderTarget(y);else if(ft.__hasExternalTextures)kt.rebindTextures(y,Ut.get(y.texture).__webglTexture,Ut.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let zt=y.depthTexture;if(ft.__boundDepthTexture!==zt){if(zt!==null&&Ut.has(zt)&&(y.width!==zt.image.width||y.height!==zt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");kt.setupDepthRenderbuffer(y)}}let Mt=y.texture;(Mt.isData3DTexture||Mt.isDataArrayTexture||Mt.isCompressedArrayTexture)&&(dt=!0);let Pt=Ut.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Pt[L])?z=Pt[L][H]:z=Pt[L],k=!0):y.samples>0&&kt.useMultisampledRTT(y)===!1?z=Ut.get(y).__webglMultisampledFramebuffer:Array.isArray(Pt)?z=Pt[H]:z=Pt,ht.copy(y.viewport),St.copy(y.scissor),Wt=y.scissorTest}else ht.copy(Nt).multiplyScalar(_t).round(),St.copy($t).multiplyScalar(_t).round(),Wt=ie;if(H!==0&&(z=N),at.bindFramebuffer(D.FRAMEBUFFER,z)&&at.drawBuffers(y,z),at.viewport(ht),at.scissor(St),at.setScissorTest(Wt),k){let ft=Ut.get(y.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+L,ft.__webglTexture,H)}else if(dt){let ft=L;for(let Mt=0;Mt<y.textures.length;Mt++){let Pt=Ut.get(y.textures[Mt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Mt,Pt.__webglTexture,H,ft)}}else if(y!==null&&H!==0){let ft=Ut.get(y.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ft.__webglTexture,H)}W=-1};function Rc(y){let L=Ut.get(y);return(L.__readFormat!==y.format||L.__readType!==y.type)&&(L.__readFormat=y.format,L.__readType=y.type,L.__formatReadable=ce.textureFormatReadable(y.format),L.__typeReadable=ce.textureTypeReadable(y.type)),L}this.readRenderTargetPixels=function(y,L,H,z,k,dt,Et,ft=0){if(!(y&&y.isWebGLRenderTarget)){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=Ut.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Et!==void 0&&(Mt=Mt[Et]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt){let Pt=at.getBoundFramebuffer(D.READ_FRAMEBUFFER);at.bindFramebuffer(D.READ_FRAMEBUFFER,Mt);try{let zt=y.textures[ft],ee=zt.format,Rt=zt.type;y.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+ft);let jt=Rc(zt);if(jt.__formatReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(jt.__typeReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=y.width-z&&H>=0&&H<=y.height-k&&D.readPixels(L,H,z,k,st.convert(ee),st.convert(Rt),dt)}finally{at.bindFramebuffer(D.READ_FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(y,L,H,z,k,dt,Et,ft=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=Ut.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Et!==void 0&&(Mt=Mt[Et]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt)if(L>=0&&L<=y.width-z&&H>=0&&H<=y.height-k){let Pt=at.getBoundFramebuffer(D.READ_FRAMEBUFFER);at.bindFramebuffer(D.READ_FRAMEBUFFER,Mt);let zt=y.textures[ft],ee=zt.format,Rt=zt.type;y.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+ft);let jt=Rc(zt);if(jt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(jt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ve=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,ve),D.bufferData(D.PIXEL_PACK_BUFFER,dt.byteLength,D.STREAM_READ),D.readPixels(L,H,z,k,st.convert(ee),st.convert(Rt),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),at.bindFramebuffer(D.READ_FRAMEBUFFER,Pt);let ue=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Yh(D,ue,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,ve),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,dt),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(ve),D.deleteSync(ue),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,L=null,H=0){let z=Math.pow(2,-H),k=Math.floor(y.image.width*z),dt=Math.floor(y.image.height*z),Et=L!==null?L.x:0,ft=L!==null?L.y:0;kt.setTexture2D(y,0),at.activeTexture(D.TEXTURE0),D.copyTexSubImage2D(D.TEXTURE_2D,H,0,0,Et,ft,k,dt),at.unbindTexture()},this.copyTextureToTexture=function(y,L,H=null,z=null,k=0,dt=0){let Et,ft,Mt,Pt,zt,ee,Rt,jt,ve,ue=y.isCompressedTexture?y.mipmaps[dt]:y.image;if(H!==null)Et=H.max.x-H.min.x,ft=H.max.y-H.min.y,Mt=H.isBox3?H.max.z-H.min.z:1,Pt=H.min.x,zt=H.min.y,ee=H.isBox3?H.min.z:0;else{let se=Math.pow(2,-k);Et=Math.floor(y.width*se),ft=Math.floor(y.height*se),y.isDataArrayTexture?Mt=ue.depth:y.isData3DTexture?Mt=Math.floor(ue.depth*se):Mt=1,Pt=0,zt=0,ee=0}z!==null?(Rt=z.x,jt=z.y,ve=z.z):(Rt=0,jt=0,ve=0);let he=st.convert(L.format),Le=st.convert(L.type),wt;L.isData3DTexture?(kt.setTexture3D(L,0),wt=D.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(kt.setTexture2DArray(L,0),wt=D.TEXTURE_2D_ARRAY):(kt.setTexture2D(L,0),wt=D.TEXTURE_2D),at.activeTexture(D.TEXTURE0),at.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,L.flipY),at.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),at.pixelStorei(D.UNPACK_ALIGNMENT,L.unpackAlignment);let Oe=at.getParameter(D.UNPACK_ROW_LENGTH),ae=at.getParameter(D.UNPACK_IMAGE_HEIGHT),ei=at.getParameter(D.UNPACK_SKIP_PIXELS),De=at.getParameter(D.UNPACK_SKIP_ROWS),Nr=at.getParameter(D.UNPACK_SKIP_IMAGES);at.pixelStorei(D.UNPACK_ROW_LENGTH,ue.width),at.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ue.height),at.pixelStorei(D.UNPACK_SKIP_PIXELS,Pt),at.pixelStorei(D.UNPACK_SKIP_ROWS,zt),at.pixelStorei(D.UNPACK_SKIP_IMAGES,ee);let zn=y.isDataArrayTexture||y.isData3DTexture,ni=L.isDataArrayTexture||L.isData3DTexture;if(y.isDepthTexture){let se=Ut.get(y),we=Ut.get(L),sn=Ut.get(se.__renderTarget),pe=Ut.get(we.__renderTarget);at.bindFramebuffer(D.READ_FRAMEBUFFER,sn.__webglFramebuffer),at.bindFramebuffer(D.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let Te=0;Te<Mt;Te++)zn&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ut.get(y).__webglTexture,k,ee+Te),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ut.get(L).__webglTexture,dt,ve+Te)),D.blitFramebuffer(Pt,zt,Pt+Et,zt+ft,Rt,jt,Rt+Et,jt+ft,D.DEPTH_BUFFER_BIT,D.NEAREST);at.bindFramebuffer(D.READ_FRAMEBUFFER,null),at.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(k!==0||y.isRenderTargetTexture||Ut.has(y)){let se=Ut.get(y),we=Ut.get(L);at.bindFramebuffer(D.READ_FRAMEBUFFER,O),at.bindFramebuffer(D.DRAW_FRAMEBUFFER,V);for(let sn=0;sn<Mt;sn++)zn?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,se.__webglTexture,k,ee+sn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,se.__webglTexture,k),ni?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,we.__webglTexture,dt,ve+sn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,we.__webglTexture,dt),k!==0?D.blitFramebuffer(Pt,zt,Pt+Et,zt+ft,Rt,jt,Rt+Et,jt+ft,D.COLOR_BUFFER_BIT,D.NEAREST):ni?D.copyTexSubImage3D(wt,dt,Rt,jt,ve+sn,Pt,zt,Et,ft):D.copyTexSubImage2D(wt,dt,Rt,jt,Pt,zt,Et,ft);at.bindFramebuffer(D.READ_FRAMEBUFFER,null),at.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else ni?y.isDataTexture||y.isData3DTexture?D.texSubImage3D(wt,dt,Rt,jt,ve,Et,ft,Mt,he,Le,ue.data):L.isCompressedArrayTexture?D.compressedTexSubImage3D(wt,dt,Rt,jt,ve,ue.width,ue.height,Mt,he,ue.data):D.texSubImage3D(wt,dt,Rt,jt,ve,Et,ft,Mt,he,Le,ue):y.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,dt,Rt,jt,Et,ft,he,Le,ue.data):y.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,dt,Rt,jt,ue.width,ue.height,he,ue.data):D.texSubImage2D(D.TEXTURE_2D,dt,Rt,jt,Et,ft,he,Le,ue);at.pixelStorei(D.UNPACK_ROW_LENGTH,Oe),at.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ae),at.pixelStorei(D.UNPACK_SKIP_PIXELS,ei),at.pixelStorei(D.UNPACK_SKIP_ROWS,De),at.pixelStorei(D.UNPACK_SKIP_IMAGES,Nr),dt===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&D.generateMipmap(wt),at.unbindTexture()},this.initRenderTarget=function(y){Ut.get(y).__webglFramebuffer===void 0&&kt.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?kt.setTextureCube(y,0):y.isData3DTexture?kt.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?kt.setTexture2DArray(y,0):kt.setTexture2D(y,0),at.unbindTexture()},this.resetState=function(){q=0,G=0,Q=null,at.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ke}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}};return qu(l0);})();
(()=>{let N5=1;const c5=Math.PI*2,e1=(t,e)=>(t%e+e)%e,J=(t,e=0,o=1)=>Math.min(o,Math.max(e,t)),q1=[[-59.5,-80,-59.75,-80.5,-60.25,-81,-62.25,-80.75,-64.5,-81,-65.75,-80.5,-65.75,-80.5,-66.25,-80.25,-64,-80.25,-62,-80.5,-61.25,-80,-60.5,-79.75,-59.5,-80],[-159.25,-79.5,-161.25,-79.75,-162.5,-79.25,-163,-79,-163,-78.75,-163.75,-78.5,-163,-78.25,-161.25,-78.5,-160.25,-78.75,-159.5,-79,-159.25,-79.5],[-45.25,-78,-44,-78.5,-43.5,-79,-43.25,-79.5,-43.25,-80,-45,-80.25,-46.5,-80.5,-48.5,-80.75,-50.5,-81,-52.75,-81,-54.25,-80.75,-54,-80.25,-51.75,-80,-51,-79.5,-50.25,-79.25,-50,-78.75,-49.25,-78.5,-48.75,-78,-48.25,-78,-46.75,-77.75,-45.25,-78],[-121.25,-73.5,-120,-73.75,-118.75,-73.5,-119.25,-73.75,-120.25,-74,-121.5,-74,-122.5,-73.75,-122.5,-73.25,-121.25,-73.5],[-125.5,-73.5,-124,-73.75,-124.5,-73.75,-126,-73.75,-127.25,-73.5,-126.5,-73.25,-125.5,-73.5],[-99,-72,-98,-72,-96.75,-72,-96.25,-72.5,-97,-72.5,-98.25,-72.5,-99.5,-72.5,-100.75,-72.5,-101.75,-72.25,-102.25,-72,-101.75,-71.75,-100.5,-71.75,-99,-72],[-68.5,-71,-68.25,-71.5,-68.5,-71.75,-68.75,-72.25,-70,-72.25,-71,-72.5,-72.5,-72.5,-72,-72,-73,-72.25,-74.25,-72.25,-75,-72,-75,-71.75,-74,-71.25,-73.25,-71.25,-72,-71.25,-71.75,-70.75,-71.75,-70.25,-71.75,-69.5,-71.25,-69,-70.25,-69,-69.75,-69.25,-69.5,-69.5,-69,-70,-68.75,-70.5,-68.5,-71],[-180,-84.75,-180,-84.75,-179,-84.25,-177.25,-84.5,-177.25,-84.5,-176.75,-84.25,-176.5,-84.25,-176.25,-84.25,-176,-84,-176,-84,-175.75,-84,-174.5,-84.5,-173,-84,-173,-84,-170,-84,-169,-84,-168.5,-84.25,-167,-84.5,-164.25,-84.75,-162,-85.25,-158,-85.25,-155.25,-85,-151,-85.25,-148.5,-85.5,-146,-85.25,-143,-85,-143,-84.5,-146.75,-84.5,-150,-84.25,-151,-84,-153.5,-83.75,-153.5,-83.25,-153,-82.75,-152.75,-82.5,-152.75,-82,-154.5,-81.75,-155.25,-81.5,-156.75,-81,-154.5,-81.25,-152,-81,-150.75,-81.25,-148.75,-81,-147.25,-80.75,-146.5,-80.25,-146.75,-80,-148,-79.75,-149.5,-79.25,-151.5,-79.25,-153.5,-79.25,-155.25,-79,-156,-78.75,-157.25,-78.5,-158,-78,-158.25,-77,-157.75,-77,-157,-77.25,-155.25,-77.25,-153.75,-77,-153,-77.5,-151.25,-77.5,-150,-77.25,-148.75,-77,-147.5,-76.5,-146,-76.5,-146.25,-76,-146.5,-75.75,-146.25,-75.5,-145,-75.25,-144.25,-75.5,-142.75,-75.25,-141.75,-75,-140.25,-75,-138.75,-75,-137.5,-74.75,-136.5,-74.5,-135.25,-74.25,-134.5,-74.25,-133.75,-74.5,-132.25,-74.25,-131,-74.5,-129.5,-74.5,-128.25,-74.25,-127,-74.5,-125.5,-74.5,-124,-74.5,-122.5,-74.5,-121,-74.5,-119.75,-74.5,-118.75,-74.25,-117.5,-74,-116.25,-74.25,-115,-74,-114,-73.75,-113.25,-74,-113,-74.5,-112.25,-74.75,-111.25,-74.5,-110,-74.75,-108.75,-75,-107.5,-75.25,-106.25,-75.25,-104.75,-75,-103.25,-75,-102,-75.25,-100.75,-75.25,-100,-74.75,-100.75,-74.5,-101.25,-74.25,-102.5,-74,-103,-73.75,-103.25,-73.25,-103.75,-72.5,-103,-72.75,-101.5,-72.75,-100.25,-72.75,-99.25,-73,-98,-73.25,-97.75,-73.5,-96.25,-73.5,-95,-73.5,-93.75,-73.25,-92.5,-73.25,-91.5,-73.5,-90,-73.25,-89.25,-72.5,-88.5,-73,-87.25,-73.25,-86,-73,-85.25,-73.5,-84,-73.5,-82.75,-73.75,-81.5,-73.75,-80.75,-73.5,-80.25,-73.25,-79.25,-73.5,-78,-73.5,-77,-73.75,-76.25,-74,-75,-73.75,-73.75,-73.75,-72.75,-73.5,-71.5,-73.25,-70.25,-73.25,-69,-73,-68,-72.75,-67.25,-72.5,-67.25,-72,-67.25,-71.75,-67.5,-71.25,-68,-70.75,-68.25,-70.5,-68.5,-70,-68.5,-69.75,-68.5,-69.25,-68,-69,-67.5,-68.5,-67.5,-68.25,-67.5,-67.75,-67.75,-67.25,-67.25,-67,-66.75,-66.5,-66,-66.25,-65.25,-66,-64.5,-65.5,-64.25,-65.25,-63.75,-65,-63,-64.75,-62,-64.5,-61.5,-64.25,-60.75,-64,-60,-64,-59.25,-63.75,-58.5,-63.5,-57.75,-63.25,-57.25,-63.5,-57.5,-63.75,-58.5,-64.25,-59,-64.25,-59.75,-64.25,-60.5,-64.25,-61.25,-64.5,-62,-64.75,-62.5,-65,-62.75,-65.5,-62.5,-65.75,-62,-66.25,-62.75,-66.5,-63.75,-66.5,-64.25,-66.75,-65,-67.25,-65.5,-67.5,-65.75,-68,-65.25,-68.25,-64.75,-68.75,-64,-69,-63.25,-69.25,-62.75,-69.5,-62.5,-70,-62.25,-70.5,-61.75,-70.75,-61.5,-71,-61.5,-72,-61,-72.5,-61,-72.75,-60.75,-73.25,-60.75,-73.75,-61.5,-74,-62,-74.5,-63.25,-74.5,-63.75,-75,-64.25,-75.25,-65.75,-75.75,-67.25,-75.75,-68.5,-76,-69.75,-76.25,-70.5,-76.75,-72.25,-76.75,-74,-76.75,-75.5,-76.75,-77.25,-76.75,-77,-77,-75.5,-77.25,-74.25,-77.5,-73.75,-78,-74.75,-78.25,-76.5,-78,-78,-78.5,-78,-78.75,-78,-79.25,-76.75,-79.5,-76.75,-80,-75.25,-80.25,-73.25,-80.5,-71.5,-80.75,-70,-81,-68.25,-81.25,-65.75,-81.5,-63.25,-81.75,-61.5,-82,-59.75,-82.5,-58.75,-82.75,-58.25,-83.25,-57,-82.75,-55.25,-82.5,-53.5,-82.25,-51.5,-82,-49.75,-81.75,-47.25,-81.75,-44.75,-81.75,-42.75,-82,-42.25,-81.75,-40.75,-81.25,-38.25,-81.25,-36.25,-81,-34.5,-81,-32.25,-80.75,-30,-80.5,-28.5,-80.25,-29.25,-80,-29.75,-79.75,-29.75,-79.25,-31.5,-79.25,-33.75,-79.5,-35.75,-79.5,-36,-79,-35.75,-78.25,-35.25,-78,-34,-78,-32.25,-77.75,-31,-77.25,-29.75,-77,-29,-76.75,-27.5,-76.5,-26.25,-76.25,-25.5,-76.25,-24,-76.25,-22.5,-76,-21.25,-76,-20,-75.75,-19,-75.5,-17.5,-75.25,-16.75,-74.75,-15.75,-74.5,-15.5,-74,-16.5,-73.75,-16,-73.5,-15.5,-73.25,-14.5,-73,-13.25,-72.75,-12.25,-72.5,-11.5,-72,-11,-71.5,-10.25,-71.25,-9,-71.25,-8.5,-71.75,-7.5,-71.75,-7.5,-71.25,-6.75,-71,-5.75,-71,-5.5,-71.5,-4.25,-71.5,-3,-71.25,-1.75,-71.25,-.75,-71.25,-.25,-71.75,.75,-71.25,2,-71.25,3,-71,4.25,-70.75,5.25,-70.5,6.25,-70.5,7.25,-70.25,7.75,-70,8.5,-70.25,9.5,-70,10.25,-70.5,10.75,-70.75,12,-70.75,12.5,-70.25,13.5,-70,14.75,-70,15.25,-70.5,16,-70,17,-70,18.25,-70,19.25,-70,20.25,-70,21.5,-70,22,-70.5,22.5,-70.75,23.75,-70.5,24.75,-70.5,26,-70.5,27,-70.5,28,-70.25,29.25,-70.25,30,-70,31,-69.75,32,-69.75,32.75,-69.5,33.25,-68.75,33.75,-68.5,35,-68.75,35.25,-69,36.25,-69.25,37.25,-69.25,38,-69.5,38.75,-69.75,39.75,-69.5,40,-69,41,-69,42,-68.5,43,-68.5,44,-68.25,45,-68,45.75,-67.75,46.5,-67.5,47.5,-67.75,48.25,-67.25,49,-67,50,-67,50.75,-67,51,-66.5,51.75,-66.25,52.5,-66,53.5,-66,54.5,-65.75,55.5,-66,56.25,-66,57.25,-66.25,57.25,-66.75,58.25,-67,58.75,-67.25,60,-67.5,60.5,-67.75,61.5,-68,62.5,-68,63.25,-67.75,64,-67.5,65,-67.5,66,-67.75,67,-67.75,68,-68,69,-68,69.75,-69,69.75,-69.25,69.5,-69.75,68.5,-70,67.75,-70.25,68,-70.75,69,-70.75,69,-71,68.5,-71.5,68,-71.75,68.75,-72.25,69.75,-72.25,71,-72,71.5,-71.75,72,-71.25,72.5,-71,73,-70.75,73.25,-70.25,73.75,-70,74.5,-69.75,75.75,-69.75,76.5,-69.5,77.75,-69.5,78.25,-69,78.5,-68.75,79,-68.25,80,-68,81,-68,81.5,-67.5,82,-67.25,82.75,-67.25,83.75,-67.25,84.75,-67.25,85.75,-67,86.75,-67.25,87.5,-67,88,-66.25,88.25,-66.5,88.75,-67,89.75,-67.25,90.75,-67.25,91.5,-67,92.5,-67.25,93.5,-67.25,94.25,-67,95,-67.25,95.75,-67.5,96.75,-67.25,97.75,-67.25,98.75,-67,99.75,-67.25,100.5,-67,101,-66.5,101.5,-66.25,102.75,-65.5,103.5,-65.75,104.25,-66,105,-66.25,106.25,-67,107.25,-67,108,-67,109.25,-66.75,110.25,-66.75,111,-66.5,111.75,-66.25,112.75,-66,113.5,-66,114.5,-66,115,-66.5,115.5,-66.75,116.75,-66.75,117.5,-67,118.5,-67.25,119.75,-67.25,120.75,-67.25,121.75,-67,122.25,-66.5,123.25,-66.5,124,-66.5,125.25,-66.75,126,-66.5,127,-66.5,128,-66.75,128.75,-66.75,129.75,-66.5,130.75,-66.5,131.75,-66.5,133,-66.5,133.75,-66.25,134.75,-66.25,135,-65.75,135,-65.25,135.75,-65.5,135.75,-66,136.25,-66.5,136.5,-66.75,137.5,-67,138.5,-67,140,-67,140.75,-66.75,142,-66.75,143,-66.75,144.25,-66.75,145.5,-67,146.25,-67.25,146,-67.5,146.75,-68,147.75,-68.25,148.75,-68.5,150.25,-68.5,151.5,-68.75,152.5,-68.75,153.75,-69,154.25,-68.5,155.25,-68.75,156,-69.25,156.75,-69.5,158,-69.5,159.25,-69.5,159.75,-70,160.75,-70.25,161.5,-70.5,162.75,-70.75,163.75,-70.75,165,-70.75,166,-70.75,167.25,-70.75,168.5,-71,169.5,-71.25,170.5,-71.5,171.25,-71.75,171,-72,170.5,-72.5,170,-73,169.75,-73.25,169.25,-73.75,168,-73.75,167.5,-74.25,166,-74.5,165.75,-74.75,165,-75.25,164.25,-75.5,163.75,-75.75,163.5,-76.25,163.5,-76.75,163.5,-77,164,-77.5,164.25,-77.75,164.75,-78.25,166.5,-78.25,167,-78.75,165.25,-79,163.75,-79,161.75,-79.25,161,-79.75,160.75,-80.25,160.25,-80.5,159.75,-81,161,-81.25,161.75,-81.75,162.5,-82,163.75,-82.5,165,-82.75,166.5,-83,169,-83.25,169.5,-83.75,172.25,-84,172.5,-84,173.25,-84.5,176,-84.25,178.25,-84.5,-180,-84.75],[-67.75,-53.75,-66.5,-54.5,-65,-54.75,-65.5,-55.25,-66.5,-55.25,-67,-55,-67.25,-55.25,-68.25,-55.5,-69.25,-55.5,-70,-55.25,-71,-55,-72.25,-54.5,-73.25,-54,-74.75,-52.75,-73.75,-53,-72.5,-53.75,-71,-54,-70.5,-53.5,-70.25,-53,-69.25,-52.5,-68.75,-52.75,-68.25,-53,-67.75,-53.75],[-58.5,-51,-57.75,-51.5,-58,-52,-59.5,-52.25,-59.75,-51.75,-60.75,-52.25,-61.25,-51.75,-60,-51.25,-59.25,-51.5,-58.5,-51],[70.25,-49.75,68.75,-49.75,68.75,-49.25,68.75,-48.75,69,-48.5,69.5,-49,70.5,-49,70.5,-49.25,70.25,-49.75],[145.5,-40.75,146.25,-41.25,147,-41,147.75,-40.75,148.25,-40.75,148.25,-42,148,-42.5,148,-43.25,147.5,-43,146.75,-43.75,146.75,-43.5,146,-43.5,145.5,-42.75,145.25,-42,144.75,-41.25,144.75,-40.75,145.5,-40.75],[173,-41,173.25,-41.25,174,-41,174.25,-41.25,174.25,-41.75,174,-42.25,173.25,-43,172.75,-43.25,173,-43.75,172.25,-43.75,171.5,-44.25,171.25,-45,170.5,-46,169.75,-46.25,169.25,-46.75,168.5,-46.5,167.75,-46.25,166.75,-46.25,166.5,-45.75,167,-45,168.25,-44,169,-44,169.75,-43.5,170.5,-43,171.25,-42.5,171.5,-41.75,172,-41.5,172,-41,172.75,-40.5,173,-41],[174.5,-36.25,175.25,-37.25,175.25,-36.5,175.75,-36.75,176,-37.5,176.75,-38,177.5,-38,178,-37.5,178.5,-37.75,178.25,-38.5,178,-39.25,177.25,-39.25,177,-39.5,177,-40,177,-40,176.5,-40.5,176,-41.25,175.25,-41.75,175,-41.5,174.75,-41.25,175.25,-40.5,175,-40,173.75,-39.5,173.75,-39.25,174.5,-38.75,174.75,-38,174.75,-37.5,174.25,-36.75,174.25,-36.5,173.75,-36,173,-35.25,172.75,-34.5,173,-34.5,173.5,-35,174.25,-35.25,174.5,-36.25],[167,-22.25,166.75,-22.5,166.25,-22.25,165.5,-21.75,164.75,-21.25,164.25,-20.5,164,-20,164.5,-20,165,-20.5,165.5,-20.75,165.75,-21,166.5,-21.75,167,-22.25],[178.25,-17.25,178.75,-17.75,178.5,-18.25,178,-18.25,177.5,-18.25,177.25,-17.75,177.75,-17.5,178,-17.5,178.25,-17.25],[-180,-16.5,179.25,-16.75,178.75,-17,178.5,-16.75,179,-16.5,179.5,-16.5,-180,-16,-179.75,-16,-180,-16.5,-180,-16.5],[167.75,-16.5,167.5,-16.5,167.25,-16.25,167.25,-16,167.75,-16.5],[167,-15,167.25,-15.75,167,-15.5,166.75,-15.75,166.75,-15.5,166.75,-14.75,167,-15],[50,-13.5,50.25,-14.75,50.5,-15.25,50.5,-15.75,50.25,-16,49.75,-15.5,49.75,-15.75,49.75,-16.5,49.75,-16.75,49.5,-17,49.5,-18,49,-19,48.5,-20.5,48,-22.5,47.5,-23.75,47,-25,46.25,-25.25,45.5,-25.5,44.75,-25.25,44,-25,43.75,-24.5,43.75,-23.5,43.25,-22.75,43.25,-22,43.5,-21.25,44,-21.25,44,-20.75,44.5,-20,44.5,-19.5,44.25,-19,44,-18.25,44,-17.5,44.25,-16.75,44.5,-16.25,45,-16.25,45.5,-16,45.75,-15.75,46.25,-15.75,47,-15.25,47.75,-14.5,48,-14,47.75,-13.75,48.25,-13.75,48.75,-13,48.75,-12.5,49.25,-12,49.5,-12.5,49.75,-13,50,-13.5],[143.5,-13.75,144,-14.5,144.5,-14.25,145,-14.5,145.25,-15,145.25,-15.5,145.5,-16.25,145.75,-16.75,146,-17,146.25,-17.75,146,-18.25,146.5,-19,147.5,-19.5,148.25,-20,148.75,-20.5,148.75,-20.75,149.25,-21.25,149.75,-22.25,150,-22,150.5,-22.5,150.75,-22.5,151,-23.5,151.5,-24,152,-24.5,152.75,-25.25,153.25,-26,153.25,-26.75,153,-27.25,153.5,-28,153.5,-29,153.25,-29.5,153,-30.25,153,-31,153,-31.75,152.5,-32.5,151.75,-33,151.25,-33.75,151,-34.25,150.75,-35.25,150.25,-35.75,150,-36.5,150,-37,150,-37.5,149.5,-37.75,148.25,-37.75,147.5,-38.25,147,-38.5,146.25,-39,145.5,-38.5,145,-38.5,145,-38,144.5,-38,143.5,-38.75,142.75,-38.5,142.25,-38.5,141.5,-38.25,140.75,-38,140,-37.5,139.75,-36.75,139.5,-36.25,139,-35.75,138,-35.5,138.5,-35.25,138.25,-34.5,137.75,-35,136.75,-35.25,137.25,-34.75,137.5,-34.25,138,-33.75,137.75,-33,137,-33.75,136.25,-34,136,-35,135.25,-34.5,135.25,-34,134.5,-33.25,134,-32.75,134.25,-32.5,133,-32,132.25,-32,131.25,-31.5,129.5,-31.5,128.25,-32,127,-32.25,126.25,-32.25,125,-32.75,124.25,-33,124,-33.5,123.75,-34,122.75,-34,122.25,-34,121.25,-33.75,120.5,-34,120,-34,119.25,-34.5,119,-34.5,118.5,-34.75,118,-35,117.25,-35,116.5,-35,115.5,-34.5,115,-34.25,115,-33.5,115.5,-33.5,115.75,-33.25,115.75,-33,115.75,-32.25,115.75,-31.5,115.25,-30.5,115,-30,115,-29.5,114.75,-28.75,114.5,-28.5,114.25,-28,114,-27.25,113.5,-26.5,113.25,-26,113.75,-26.5,113.5,-25.5,114,-26,114.25,-26.25,114.25,-25.75,113.75,-25,113.75,-24.75,113.5,-24.5,113.5,-23.75,113.75,-23.5,113.75,-23,113.75,-22.5,114.25,-21.75,114.25,-22.5,114.75,-21.75,115.5,-21.5,116,-21,116.75,-20.75,117.25,-20.5,117.5,-20.75,118.25,-20.25,118.75,-20.25,119,-20,119.25,-20,119.75,-20,120.75,-19.75,121.5,-19.25,121.75,-18.75,122.25,-18.25,122.25,-17.75,122.25,-17.25,123,-16.5,123.5,-17.25,123.75,-17,123.5,-16.5,123.75,-16,124.25,-16.25,124.5,-15.5,125,-15,125.25,-14.75,125.75,-14.5,125.75,-14.25,126.25,-14.25,126.25,-14,126.5,-14,127,-13.75,127.75,-14.25,128.25,-14.75,129,-15,129.5,-15,129.5,-14.5,130,-13.5,130.25,-13.25,130.25,-13,130.5,-12.5,131.25,-12.25,131.75,-12.25,132.5,-12,132.5,-11.5,131.75,-11.25,132.25,-11.25,133,-11.5,133.5,-11.75,134.5,-12,134.75,-12,135.25,-12.25,136,-12,136.25,-12,136.5,-11.75,137,-12.25,136.75,-13,136.25,-13.25,136,-13.25,136,-13.75,135.75,-14.25,135.5,-14.75,135.5,-15,136.25,-15.5,137,-15.75,137.5,-16.25,138.25,-16.75,138.5,-16.75,139,-17,139.25,-17.25,140.25,-17.75,140.75,-17.25,141,-16.75,141.25,-16.5,141.5,-15.75,141.75,-15,141.5,-14.5,141.75,-14.25,141.5,-13.75,141.75,-13,141.75,-12.75,141.75,-12.5,142,-12,142,-11.25,142.25,-11,142.5,-10.75,142.75,-11.25,142.75,-11.75,143,-12,143.25,-12.25,143.5,-12.75,143.5,-13.5,143.5,-13.75],[162,-10.5,162.5,-10.75,161.75,-10.75,161.25,-10.25,162,-10.5,162,-10.5],[120.75,-10.25,120.25,-10.25,119,-9.5,120,-9.25,120.5,-9.75,120.75,-10,120.75,-10.25],[160.75,-9.75,160.5,-10,159.75,-9.75,159.75,-9.75,159.75,-9.25,160.25,-9.5,160.75,-9.5,160.75,-9.75],[161.75,-9.5,161.5,-9.75,160.75,-9,160.5,-8.25,161,-8.25,161.25,-9,161.75,-9.5],[124.5,-10.25,123.5,-10.25,123.5,-10.25,123.5,-10,124,-9.25,125,-9,125,-8.75,126,-8.5,126.75,-8.5,127,-8.25,127.25,-8.5,127,-8.75,126,-9,125,-9.5,124.5,-10.25],[118,-8,118.25,-8.25,119,-8.25,119.25,-8.75,118,-9,117.25,-9,116.75,-9,117,-8.5,117.75,-8.5,118,-8],[123,-8,122.75,-8.75,121.25,-9,120,-8.75,120,-8.5,120.75,-8.25,121.25,-8.5,122,-8.5,123,-8],[160,-8.25,160,-8.5,159.25,-8,158.5,-7.75,158.25,-7.5,158.25,-7.25,158.75,-7.5,159.75,-8,160,-8.25],[157.5,-7.25,157.25,-7.5,157,-7.25,156.5,-6.75,156.5,-6.5,157.25,-7,157.5,-7.25],[108.5,-6.75,110.5,-7,110.75,-6.5,112.5,-7,113,-7.5,114.5,-7.75,115.75,-8.25,114.5,-8.75,113.5,-8.25,112.5,-8.5,111.5,-8.25,110.5,-8,109.5,-7.75,108.75,-7.75,108.25,-7.75,106.5,-7.25,106.25,-7,105.25,-6.75,106,-6,107.25,-6,108,-6.25,108.5,-6.5,108.5,-6.75],[134.75,-6.25,134.25,-7,134,-6.25,134.25,-5.75,134.5,-5.5,134.75,-5.75,134.75,-6.25],[156,-6.75,155.5,-7,155.25,-6.5,154.75,-6,154.5,-5.25,154.75,-5,154.75,-5.25,155,-5.5,155.5,-6.25,156,-6.5,156,-6.75],[152,-5.5,151.5,-5.5,151.25,-5.75,150.75,-6,150.25,-6.25,149.75,-6.25,149,-6,148.25,-5.75,148.5,-5.5,149.25,-5.5,149.75,-5.5,150,-5,150.25,-5,150.25,-5.5,150.75,-5.5,151,-5,151.75,-4.75,151.5,-4.25,152.25,-4.25,152.25,-4.25,152.25,-4.75,152,-5.5],[127.25,-3.5,126.75,-3.75,126.25,-3.5,126,-3.25,127,-3.25,127.25,-3.5],[130.5,-3,130.75,-3.75,130,-3.5,129.25,-3.25,128.5,-3.5,128,-3.5,128.25,-2.75,129.25,-2.75,130.5,-3],[153.25,-4.5,152.75,-4.75,152.75,-4.25,152.5,-3.75,152,-3.5,151.5,-3,150.75,-2.75,151,-2.5,151.5,-2.75,151.75,-3,152.25,-3.25,152.75,-3.75,153,-4,153.25,-4.5],[134.25,-1.25,134.5,-2.75,135.5,-3.25,136.25,-2.25,137.5,-1.75,138.25,-1.75,139.25,-2,140,-2.5,141,-2.5,142.75,-3.25,144.5,-3.75,145.25,-4.25,145.75,-5,146,-5.5,147.75,-6,148,-6.5,147,-6.75,147.25,-7.5,148,-8,148.75,-9,149.25,-9,149.25,-9.5,150,-9.75,149.75,-9.75,150.75,-10.25,150.75,-10.5,150,-10.75,149.75,-10.5,149,-10.25,148,-10.25,147.25,-9.5,146.5,-9,146,-8,144.75,-7.75,144,-8,143.25,-8.25,143.5,-9,142.75,-9.25,142,-9.25,141,-9,140.25,-8.25,139.25,-8,139,-8.5,137.5,-8.5,138,-7.5,138.75,-7.25,138.5,-6.25,138,-5.5,136,-4.5,135.25,-4.5,133.75,-3.5,133.25,-4,133,-4,132.75,-3.75,132.75,-3.25,132,-2.75,133,-2.5,133.75,-2.5,133.75,-2.25,132.25,-2.25,131.75,-1.5,131,-1.5,130.5,-1,131.75,-.75,132.5,-.25,134,-.75,134.25,-1.25],[125.25,1.5,124.5,.5,123.75,.25,122.75,.5,121,.5,120.25,.25,120,-.5,121,-1.5,121.5,-1,123.25,-.5,123.25,-1,122.75,-1,122.5,-1.5,121.5,-2,122.5,-3.25,122.25,-3.5,123.25,-4.75,123.25,-5.25,122.75,-5.75,122.25,-5.25,122.75,-4.5,121.75,-4.75,121.5,-4.5,121.5,-4.25,121,-3.5,121,-2.75,120.25,-3,120.5,-4,120.5,-5.5,119.75,-5.75,119.25,-5.5,119.75,-4.5,119.5,-3.5,119,-3.5,118.75,-2.75,119.25,-2.25,119.25,-1.25,119.75,.25,120,.5,121,1.25,121.75,1,123,1,124,1,125,1.75,125.25,1.5],[128.75,1.25,128.75,.25,128,.25,128,-.25,128.5,-.75,128,-1,127.75,-.25,127.5,1,127.5,1.75,128,2.25,128,1.75,128.5,1.5,128.75,1.25],[105.75,-5.75,104.75,-5.75,103.75,-5,102.5,-4.25,102.25,-3.5,101.5,-2.75,101,-2,100.25,-.75,99.25,.25,99,1,98.5,1.75,97.75,2.5,97.25,3.25,96.5,3.75,95.5,5,95.25,5.5,96,5.5,97.5,5.25,98.25,4.25,99.25,3.5,99.75,3.25,100.75,2,101.75,2,102.5,1.5,103,.5,103.75,0,103.5,-.75,104,-1,104.25,-1,104.5,-1.75,105,-2.25,105.5,-2.5,106,-3,105.75,-4.25,105.75,-5.75],[117.75,1.75,119,1,117.75,.75,117.5,0,117.5,-.75,116.5,-1.5,116.5,-2.5,116.25,-4,116,-3.75,114.75,-4,114.5,-3.5,113.75,-3.5,113.25,-3,112,-3.5,111.75,-3,111,-3,110.25,-3,110,-1.5,109.5,-1.25,109,-.5,109,.5,109,1.25,109.75,2,110.5,1.75,111.25,1.75,111.25,2.75,111.75,3,113,3,113.75,4,114.25,4.5,114.5,5,115.5,5.5,116.25,6.25,116.75,7,117.25,7,117.75,6.5,117.75,6,118.25,5.75,119.25,5.5,119,5,118.5,5,118.5,4.5,118,4.25,117.25,3.25,118,2.25,117.75,1.75],[126.5,8.5,126.5,7.75,126.5,7.25,126.25,6.25,125.75,7.25,125.25,6.75,125.75,6,125.5,5.5,124.25,6.25,124,7,124.25,7.25,123.5,7.75,123.25,7.5,122.75,7.5,122,7,122,7.25,122.25,8,123,8.25,123.5,8.75,123.75,8.25,124.5,8.5,124.75,9,125.5,9,125.5,9.75,126.25,9.25,126.25,8.75,126.5,8.5],[81.25,6.25,80.25,6,79.75,6.75,79.75,8.25,80.25,9.75,80.75,9.25,81.25,8.5,81.75,7.5,81.75,6.5,81.25,6.25],[-61,10,-61.75,10,-62,10,-61.75,10.25,-61.75,10.75,-61,11,-61,10.75,-61,10],[124,10.25,123.5,10,123.25,9.25,123,9,122.5,9.75,122.5,10,122.75,10.25,123,11,123.5,11,123.25,10.25,124,11.25,124,10.25],[118.5,9.25,117.25,8.25,117.75,9,118.5,9.75,119,10.5,119.5,11.25,119.75,10.5,119,10,118.5,9.25],[122,12,122.5,11.5,123,11.5,123,11.25,122.75,10.75,122,10.5,122,11,122,11.5,122,12],[125.5,12.25,125.75,11,125,11.25,125,11,125.25,10.25,124.75,10.25,124.75,10.75,124.5,11,124.25,11.5,125,11.5,125,11.75,124.25,12.5,125.25,12.5,125.5,12.25],[121.5,13,121.25,12.25,120.75,12.75,120.25,13.5,121.25,13.5,121.5,13],[121.25,18.5,122,18.25,122.25,18.5,122.25,18.25,122.25,17.75,122.5,17,122.25,16.25,121.75,16,121.5,15.25,121.75,14.25,122.25,14.25,122.75,14.25,124,13.75,123.75,13.25,124.25,13,124,12.5,123.25,13,123,13.5,122.75,13.25,122,13.75,121.25,13.75,120.75,13.75,120.75,14.25,121,14.5,120.75,14.75,120.5,14.5,120,15,120,15.5,120,16.25,120.25,16,120.5,17.5,120.75,18.5,121.25,18.5],[-65.5,18.25,-65.75,18,-66.5,18,-67.25,18,-67.25,18.25,-67,18.5,-66.25,18.5,-65.75,18.5,-65.5,18.25],[-77,17.75,-77.25,17.75,-77.75,17.75,-78.25,18.25,-78.25,18.5,-77.75,18.5,-77.5,18.5,-77,18.5,-76.25,18.25,-76.25,18,-77,17.75],[-72.5,19.75,-71.75,19.75,-71.5,20,-70.75,20,-70.25,19.5,-70,19.75,-69.75,19.25,-69.25,19.25,-69.25,19,-68.75,19,-68.25,18.5,-68.75,18.25,-69.25,18.5,-69.5,18.5,-70,18.5,-70.25,18.25,-70.5,18.25,-70.75,18.5,-71,18.25,-71.5,17.5,-71.75,17.75,-71.75,18,-72.25,18.25,-72.75,18.25,-73.5,18.25,-74,18,-74.5,18.25,-74.25,18.75,-73.5,18.5,-72.75,18.5,-72.25,18.75,-72.75,19,-72.75,19.5,-73.5,19.75,-73.25,20,-72.5,19.75],[110.25,18.75,109.5,18.25,108.75,18.5,108.75,19.25,109,19.75,110.25,20,110.75,20,111,19.75,110.5,19.25,110.25,18.75],[-155.5,19,-155.75,19,-156,19,-156,19.25,-156,19.75,-156,19.75,-155.75,20,-156,20.25,-155.75,20.25,-155.75,20.25,-155.5,20,-155.25,20,-155,19.75,-154.75,19.5,-154.75,19.5,-155.25,19.25,-155.5,19],[-156,20.75,-156.5,20.5,-156.5,20.75,-156.75,20.75,-156.75,21,-156.5,21,-156.25,21,-156,20.75,-156,20.75],[-156.75,21.25,-156.75,21,-157.25,21,-157.25,21.25,-156.75,21.25],[-157.75,21.25,-157.75,21.25,-157.75,21.25,-158.25,21.25,-158.25,21.5,-158.25,21.5,-158,21.75,-158,21.75,-157.75,21.25],[-159.25,22,-159.5,22,-159.75,22,-159.75,22.25,-159.5,22.25,-159.25,22.25,-159.25,22],[-79.75,22.75,-79.25,22.5,-78.25,22.5,-78,22.25,-77.25,21.75,-76.5,21.25,-76.25,21.25,-75.5,21,-75.75,20.75,-75,20.75,-74.25,20.25,-74.25,20,-75,20,-75.75,19.75,-76.25,20,-77.75,19.75,-77,20.5,-77.5,20.75,-78.25,20.75,-78.5,21,-78.75,21.5,-79.25,21.5,-80.25,21.75,-80.5,22,-81.75,22.25,-82.25,22.5,-81.75,22.75,-82.75,22.75,-83.5,22.25,-84,22.25,-84,22,-84.5,21.75,-85,22,-84.5,22.25,-84.25,22.5,-83.75,22.75,-83.25,23,-82.5,23,-82.25,23.25,-81.5,23,-80.5,23,-79.75,22.75],[-77.5,23.75,-77.75,23.75,-78,24.25,-78.5,24.5,-78.25,25.25,-78,25.25,-77.5,24.25,-77.5,23.75],[121.25,22.75,120.75,22,120.25,22.75,120,23.5,120.75,24.5,121.5,25.25,122,25,121.75,24.5,121.25,22.75],[-77.75,26.5,-79,26.5,-79,26.75,-78.5,26.75,-77.75,26.75,-77.75,26.5],[-77,26.5,-77.25,26,-77.25,26,-77.25,26.5,-77.75,27,-77.75,27,-77,26.5],[134.75,34.25,134.75,33.75,134.25,33.25,133.75,33.5,133.25,33.25,133,32.75,132.25,33,132.25,33.5,133,34,133.5,34,134,34.25,134.75,34.25],[34.5,35.75,34,35.25,34,35,34,35,33,34.5,32.5,34.75,32.25,35,32.75,35.25,32.75,35.25,33,35.5,33.75,35.25,34.5,35.75],[23.75,35.75,24.25,35.25,25,35.5,25.75,35.25,25.75,35.25,26.25,35.25,26.25,35,24.75,35,24.75,35,23.5,35.25,23.75,35.75],[15.5,38.25,15.25,37.5,15.25,37.25,15,36.5,14.25,37,13.75,37,12.5,37.5,12.5,38.25,13.75,38,14.75,38.25,15.5,38.25],[9.25,41.25,9.75,40.5,9.75,39.25,9.25,39.25,8.75,39,8.5,39.25,8.5,40.5,8.25,41,8.75,41,9.25,41.25],[141,37.25,140.5,36.25,140.75,35.75,140.25,35.25,139,34.75,137.25,34.5,135.75,33.5,135,33.75,135,34.5,133.25,34.5,132.25,34,131,34,132,33.25,131.25,31.5,130.75,31,130.25,31.5,130.5,32.25,129.75,32.5,129.5,33.25,130.25,33.5,131,34.25,132,34.75,132.5,35.5,134.5,35.75,135.75,35.5,136.75,37.25,137.5,36.75,138.75,37.75,139.5,38.25,140,39.5,140,40.5,140.25,41.25,141.25,41.5,142,40,142,39.25,141,38.25,141,37.25],[9.5,42.25,9.25,41.5,8.75,41.5,8.5,42.25,8.75,42.75,9.5,43,9.5,42.25],[144,44.25,144.5,44,145.25,44.5,145.5,43.25,144,43,143.25,42,141.5,42.75,141,41.5,140,41.5,139.75,42.5,140.25,43.25,141.5,43.5,141.75,44.75,142,45.5,143.25,44.5,144,44.25],[-63.75,46.5,-63,46.5,-62,46.5,-62.5,46,-62.75,46,-64.25,46.5,-64.5,46.75,-64,47,-63.75,46.5],[-61.75,49,-62.25,49,-63.5,49.5,-64.5,49.75,-64.25,50,-62.75,49.75,-61.75,49.25,-61.75,49],[-123.5,48.5,-124,48.25,-125.75,48.75,-126,49.25,-126.75,49.5,-127,49.75,-128,50,-128.5,50.5,-128.25,50.75,-127.25,50.5,-126.75,50.5,-125.75,50.25,-125.5,50,-125,49.5,-124,49,-123.5,48.5],[-56.25,50.75,-56.75,49.75,-56.25,50.25,-55.5,50,-55.75,49.5,-55,49.25,-54.5,49.5,-53.5,49.25,-53.75,48.5,-53,48.75,-53,48.25,-52.75,47.5,-53,46.75,-53.5,46.5,-54.25,46.75,-54,47.75,-54.25,47.75,-55.5,47,-56,47,-55.25,47.5,-56.25,47.75,-57.25,47.5,-59.25,47.5,-59.5,48,-58.75,48.25,-59.25,48.5,-58.5,49.25,-57.25,50.75,-56.75,51.25,-55.75,51.75,-55.5,51.5,-55.5,51.25,-56.25,50.75],[-132.75,54,-131.75,54,-132,53,-131.25,52.25,-131.5,52.25,-132.25,52.75,-132.5,53,-133,53.5,-133.25,53.75,-133.25,54.25,-132.75,54],[143.75,50.75,144.75,49,143.25,49.25,142.5,47.75,143.5,46.75,143.5,46.25,142.75,46.75,142,46,142,46.75,142,47.75,142,48.75,142.25,49.5,142.25,51,141.5,52,141.75,53.25,142.5,53.75,142.25,54.25,142.75,54.25,143,53.75,143.25,52.75,143.25,51.75,143.75,50.75],[-6.75,52.25,-8.5,51.75,-10,51.75,-9.25,52.75,-9.75,54,-8.25,54.75,-7.5,55.25,-6.75,55.25,-5.75,54.5,-6.25,53.75,-6,53.25,-6.75,52.25],[12.75,55.5,12,54.75,11,55.25,11,55.75,12.25,56,12.75,55.5],[-153,57,-154,56.75,-154.5,57,-154.75,57.5,-153.75,57.75,-153.25,58,-152.5,58,-152.25,57.5,-153,57],[-3,58.75,-4,57.5,-3,57.75,-2,57.75,-2.25,56.75,-3,56,-2,56,-1,54.5,-.5,54.5,.25,53.25,.5,53,1.75,52.75,1.5,52,1,51.75,1.5,51.25,.5,50.75,-.75,50.75,-2.5,50.5,-3,50.75,-3.5,50.25,-4.5,50.25,-5.25,50,-5.75,50.25,-4.25,51.25,-3.5,51.5,-5,51.5,-5.25,52,-4.25,52.25,-4.75,52.75,-4.5,53.5,-3,53.5,-3,54,-3.75,54.5,-4.75,54.75,-5,55,-4.75,55.5,-5,55.75,-5.5,55.25,-5.75,56.25,-6.25,56.75,-5.75,57.75,-5,58.75,-4.25,58.5,-3,58.75],[-165.5,60,-166.25,59.75,-166.75,60,-167.5,60.25,-166.5,60.5,-165.75,60.25,-165.5,60],[-79.25,62.25,-79.75,61.75,-80,61.75,-80.25,62,-80.25,62,-80,62.5,-79.5,62.25,-79.25,62.25],[-82,62.75,-83,62.25,-83.75,62.25,-84,62.5,-83.25,63,-82,63,-82,62.75],[-171.75,63.75,-171,63.5,-170.5,63.75,-169.75,63.5,-168.75,63.25,-168.75,63.25,-169.5,63,-170.25,63.25,-170.75,63.5,-171.5,63.25,-171.75,63.5,-171.75,63.75],[-85.25,65.75,-85,65.25,-84.5,65.25,-84,65,-82.75,64.75,-81.75,64.5,-81.5,64,-80.75,64,-80,63.75,-81,63.5,-82.5,63.75,-83,64,-84,63.5,-85.5,63,-85.75,63.75,-87.25,63.5,-86.25,64,-86.25,64.75,-86,65.75,-85.25,65.75],[-14.5,66.5,-14.75,65.75,-13.5,65.25,-15,64.25,-17.75,63.75,-18.75,63.5,-20,63.75,-22.75,64,-21.75,64.5,-24,65,-22.25,65,-22.25,65.5,-24.25,65.5,-23.75,66.25,-22.25,66.5,-20.5,65.75,-19,66.25,-17.75,66,-16.25,66.5,-14.5,66.5],[-75.75,67.25,-77,67,-77.25,67.5,-76.75,68.25,-76,68.25,-75,68,-75,67.5,-75.25,67.5,-75.75,67.25],[-180,69,-177.5,68.25,-175,67.25,-175,66.5,-174.25,66.25,-174.5,67,-171.75,67,-170,66,-171,65.5,-172.5,65.5,-172.5,64.5,-173,64.25,-174,64.25,-174.75,64.75,-176,65,-176.25,65.25,-177.25,65.5,-178.25,65.5,-179,65.75,-178.75,66,-180,65.75,-179.5,65.5,-180,65,180,65,178.75,64.5,177.5,64.5,178.25,64,179,63.25,179.25,63,179.5,62.5,179.25,62.25,177.25,62.5,174.5,61.75,173.75,61.75,172.25,61,170.75,60.25,170.25,60,169,60.5,166.25,59.75,165.75,60.25,165,59.75,163.5,59.75,163.25,59.25,162,58.25,162,57.75,163.25,57.5,163,56.25,162.25,56,161.75,55.25,162,54.75,160.25,54.25,160,53.25,158.5,53,158.25,52,156.75,51,156.5,51.75,156,53.25,155.5,55.5,156,56.75,156.75,57.25,156.75,57.75,158.25,58,160.25,59.25,161.75,60.25,163.75,61.25,164.5,62.5,163.25,62.5,162.75,61.75,160,60.5,159.25,61.75,156.75,61.5,154.25,59.75,155,59.25,152.75,59,151.25,58.75,151.25,59.5,149.75,59.75,148.5,59.25,145.5,59.25,142.25,59,139,57,135.25,54.75,136.75,54.5,137.25,54,138.25,53.75,138.75,54.25,140,54.25,141.25,53,141.5,52.25,140.5,51.25,140.5,50,140,48.5,138.5,47,138.25,46.25,136.75,45.25,135.5,44,134.75,43.5,133.5,42.75,133,42.75,132.25,43.25,131,42.5,130.75,42.25,130.5,42.25,130,42,129.75,41.5,129.75,41,129.25,40.75,129,40.5,128.75,40.25,128,40,127.5,39.75,127.5,39.25,127.5,39.25,127.75,39,128.25,38.5,129.25,37.5,129.5,36.75,129.5,35.75,129,35,128.25,35,127.5,34.5,126.5,34.5,126.25,35,126.5,35.75,126,36.75,126.75,37,126.25,37.75,125.75,38,125.5,37.75,125.25,37.75,125.25,37.75,125,38,124.75,38,125,38.5,125.25,38.75,125.25,38.75,125.5,39.5,125.25,39.5,124.75,39.75,124.25,40,122.75,39.75,122.25,39.25,121,39,121.5,39.25,121.5,39.75,122.25,40.5,121.75,41,120.75,40.5,119.75,40,119,39.25,118,39.25,117.5,38.75,118,38,119,38,119,37.5,119.75,37.25,120.75,37.75,121.75,37.5,122.25,37.5,122.5,37,121,36.75,120.75,36,119.75,35.5,119.25,35,120.25,34.25,120.5,33.5,121.25,32.5,122,31.75,122,31,121.25,30.75,121.5,30.25,122,29.75,122,29,121.75,28.25,121.25,28.25,120.5,27,119.5,25.75,118.75,24.5,117.25,23.75,116,22.75,114.75,22.75,114.25,22.25,113.75,22.5,113.25,22,111.75,21.5,110.75,21.5,110.5,20.25,110,20.25,109.75,21,109.75,21.5,108.5,21.75,108,21.5,106.75,20.75,106,19.75,105.75,19,106.5,18,107.25,16.75,108.25,16,109,15.25,109.25,13.5,109.25,11.75,108.25,11,107.25,10.25,106.5,9.5,105.25,8.5,104.75,9.25,105,10,104.25,10.5,103.5,10.75,103,11.25,102.5,12.25,101.75,12.75,100.75,12.75,101,13.5,100,13.5,100,12.25,99.5,10.75,99.25,10,99.25,9.25,99.75,9.25,100.25,8.25,100.5,7.5,101,6.75,101.5,6.75,102.25,6.25,102.25,6.25,103,5.5,103.5,4.75,103.5,4.25,103.25,3.75,103.5,3.5,103.5,2.75,103.75,2.5,104.25,1.75,104.25,1.25,103.5,1.25,102.5,2,101.5,2.75,101.25,3.25,100.75,4,100.5,4.75,100.25,5.25,100.25,6,100,6.5,99.75,6.75,99.5,7.25,99,8,98.5,8.5,98.25,7.75,98.25,8.25,98.25,9,98.5,10,98.5,10.75,98.75,11.5,98.5,12,98.5,13,98,13.75,97.75,14.75,97.5,16,97.25,17,96.5,16.5,95.25,15.75,94.75,15.75,94.25,16,94.5,17.25,94.25,18.25,93.5,19.25,93.75,19.75,93,19.75,92.25,20.75,92,21.25,92,21.75,91.75,22.25,91.5,22.75,90.5,22.75,90.5,22.5,90.25,21.75,89.75,22,89.75,21.75,89.5,22,89,22,89,21.75,88.25,21.75,87,21.5,87,20.75,86.5,20.25,85,19.5,84,18.25,83.25,17.75,82.25,17,82.25,16.5,81.75,16.25,80.75,16,80.25,16,80,15.25,80.25,13.75,80.25,13,79.75,12,79.75,10.25,79.25,10.25,79,9.5,79.25,9.25,78.25,9,78,8.25,77.5,8,76.5,9,76.25,10.25,75.75,11.25,75.5,11.75,74.75,12.75,74.5,14,74.5,14.5,73.5,16,73,18,72.75,19.25,72.75,20.5,72.75,21.25,71.25,20.75,70.5,21,69.25,22,69.75,22.5,69.25,22.75,68.25,23.75,67.5,24,67.25,24.75,66.25,25.5,64.5,25.25,63,25.25,61.5,25,59.5,25.5,58.5,25.5,57.5,25.75,57,27,56.5,27.25,55.75,27,54.75,26.5,53.5,26.75,52.5,27.5,51.5,27.75,50.75,28.75,50,30.25,49.5,30,49,30.25,48.5,30,48,30,48.25,29.5,48,29.25,48.5,28.5,48.75,27.75,49.25,27.5,49.5,27,50.25,26.75,50.25,26.25,50,26,50.25,25.5,50.5,25.25,50.75,25,50.75,24.75,50.75,25.5,51,26,51.25,26,51.5,25.75,51.5,25.25,51.5,24.75,51.5,24.25,51.75,24.25,51.75,24,52.5,24.25,53.5,24.25,54,24,54.75,24.75,55.5,25.5,56,26,56.25,26.5,56.5,26.25,56.5,26,56.25,25.75,56.5,25,56.75,24.25,57.5,24,58.25,23.75,58.75,23.5,59.25,23,59.5,22.75,59.75,22.5,59.75,22.25,59.5,21.75,59.25,21.5,58.75,21,58.5,20.5,58,20.5,57.75,20.25,57.75,19.75,57.75,19,57.75,19,57.25,19,56.5,18.5,56.5,18,56.25,18,55.75,18,55.25,17.75,55.25,17.25,54.75,17,54.25,17,53.5,16.75,53,16.75,52.5,16.5,52.25,16,52.25,15.5,51.25,15.25,49.5,14.75,48.75,14,48.25,14,48,14,47.25,13.5,46.75,13.5,46,13.25,45.75,13.25,45.5,13,45.25,13,45,12.75,44.5,12.75,44.25,12.5,43.5,12.75,43.25,13.25,43.25,13.75,43,14,43,14.75,42.5,15.25,42.75,15.25,42.75,15.75,42.75,16,42.75,16.25,42.75,16.75,42.25,17,42.25,17.5,41.75,17.75,41.25,18.75,41,19.5,40.25,20.25,39.75,20.25,39.25,21.25,39,22,39,22.5,38.5,23.75,38,24,37.5,24.25,37.25,24.75,37.25,25,37,25.5,36.75,25.75,36.25,26.5,35.75,27.5,35.25,28,34.75,28,34.75,28.5,34.75,29,35,29.25,35,29.5,34.75,29,34.5,28.25,34.25,27.75,34,27.75,33.5,28,33.25,28.5,32.5,29.75,32.25,29.75,32.75,28.75,33.25,27.75,34,26.25,34.5,25.5,34.75,25,35.75,24,35.5,23.75,35.5,23,36.75,22.25,36.75,22,37.25,21,37,20.75,37,19.75,37.5,18.5,37.75,18.25,38.5,18,39,16.75,39.25,16,39.75,15.5,41.25,14.5,41.75,14,42.25,13.25,42.5,13,43,12.75,43.25,12.5,43.25,12,42.75,11.75,43.25,11.5,43.5,11.25,43.75,10.75,44,10.5,44.5,10.5,45.5,10.75,46.75,10.75,47.5,11.25,48,11.25,48.5,11.5,49,11.5,49.25,11.5,49.75,11.5,50.25,11.75,50.75,12,51,12,51.25,11.75,51,11.25,51,10.75,50.75,10.25,50.5,9.25,50,8,49.5,6.75,48.5,5.25,47.75,4.25,46.5,2.75,45.5,2,44,1,43.25,.25,42,-1,41.75,-1.5,41.5,-1.75,41,-2,40.75,-2.5,40.25,-2.5,40,-3.25,39.75,-3.75,39.5,-4.25,39.25,-4.75,38.75,-6,38.75,-6.5,39.5,-6.75,39.5,-7,39.25,-7.75,39.25,-8,39.25,-8.5,39.5,-9,40,-10,40.25,-10.25,40.5,-10.75,40.5,-11.75,40.5,-12.75,40.5,-14.25,40.75,-14.75,40.5,-15.5,40,-16,39.5,-16.75,38.5,-17,37.5,-17.5,36.25,-18.75,36,-18.75,35.25,-19.5,34.75,-19.75,34.75,-20.5,35.25,-21.25,35.25,-21.75,35.5,-22.25,35.5,-22,35.5,-23,35.25,-23.5,35.5,-23.75,35.5,-24,35,-24.5,34.25,-24.75,33,-25.25,32.5,-25.75,32.75,-26.25,33,-26.25,32.75,-26.75,32.5,-27.5,32.5,-28.25,32.25,-28.75,31.5,-29.25,31.25,-29.5,31,-30,30.5,-30.5,30,-31.25,29,-32.25,28.25,-32.75,27.5,-33.25,26.5,-33.5,26,-33.75,25.75,-34,25.25,-33.75,24.75,-34,23.5,-33.75,23,-34,22.5,-33.75,21.5,-34.25,20.75,-34.5,20,-34.75,19.5,-34.75,19.25,-34.5,18.75,-34.5,18.5,-34,18.5,-34.25,18.25,-33.75,18.25,-33.25,18,-32.5,18.25,-32.5,18.25,-31.75,17.5,-30.75,17,-30,17,-30,16.25,-28.5,15.5,-27.75,15.25,-27,15,-26,14.75,-25.5,14.5,-23.75,14.5,-22.75,14.25,-22,13.75,-21.75,13.25,-20.75,12.75,-19.75,12.5,-19,11.75,-18,11.75,-17.25,11.75,-16.75,11.75,-15.75,12,-15,12.25,-14.5,12.5,-13.5,12.75,-13.25,13.25,-12.5,13.75,-12,13.75,-11.25,13.75,-10.75,13.5,-10.25,13,-9.75,13,-9.25,13,-9,13.25,-8.5,13,-7.5,12.75,-7,12.25,-6.25,12.25,-6,12.25,-5.75,12,-5,11,-4,10,-3,9.5,-2.25,8.75,-1,8.75,-.75,9,-.5,9.25,.25,9.5,1,9.25,1.25,9.75,2.25,9.75,3,9.5,3.75,9,4,8.75,4.25,8.5,4.5,8.5,4.75,7.5,4.5,7,4.5,6.75,4.25,6,4.25,5.25,5,5,5.5,4.25,6.25,3.5,6.25,2.75,6.25,1.75,6.25,1,6,-.5,5.25,-1,5,-2,4.75,-2.75,5,-3.25,5,-4,5.25,-4.75,5.25,-5.75,5,-6.5,4.75,-7.5,4.25,-7.75,4.25,-8,4.25,-9,4.75,-10,5.5,-10.75,6.25,-11.5,6.75,-11.75,6.75,-12.5,7.25,-13,7.75,-13,8.25,-13.25,9,-13.75,9.5,-14,10,-14.25,10,-14.5,10.25,-14.75,10.75,-14.75,11,-15.25,11,-15.75,11.5,-16,11.5,-16.25,11.75,-16.25,12,-16.5,12.25,-16.75,12.5,-16.75,13.25,-16.75,13.5,-17.25,14.25,-17.5,14.75,-17.25,15,-16.75,15.5,-16.5,16.25,-16.5,16.75,-16.25,17.25,-16.25,18,-16.25,19,-16.5,19.5,-16.25,20,-16.5,20.5,-17,21,-17,21.5,-17,22,-16.5,22.25,-16.25,22.75,-16.25,23,-16,23.75,-15.5,24.25,-15,24.5,-14.75,25,-14.75,25.75,-14.5,26.25,-13.75,26.5,-13.25,27.75,-12.5,28,-11.75,28.25,-11,28.75,-10.5,29,-9.5,30,-9.75,31.25,-9.5,32,-9.25,32.5,-8.75,33.25,-7.75,33.75,-7,34,-6.25,35.25,-6,35.75,-5.25,35.75,-4.5,35.25,-3.75,35.5,-2.5,35.25,-2.25,35.25,-1.25,35.75,-.25,36,.5,36.25,1.5,36.5,3.25,36.75,4.75,36.75,5.25,36.75,6.25,37,7.25,37,7.75,37,8.5,37,9.5,37.25,10.25,37.25,10.25,36.75,11,37,11,37,10.5,36.5,10.5,36,11,35.75,10.75,34.75,10.25,34.25,10.25,33.75,10.75,33.75,11,33.25,11.5,33.25,12.75,32.75,13,33,14,32.75,15.25,32.25,15.75,31.5,16.5,31.25,18,30.75,19,30.25,19.5,30.5,20,31,19.75,31.75,20.25,32.25,20.75,32.75,21.5,32.75,23,32.75,23.25,32.25,23.5,32.25,24,32,25,32,25.25,31.5,26.5,31.5,27.5,31.25,28.5,31,29,30.75,29.75,31.25,30,31.5,31,31.5,31.75,31.5,32,31,32.25,31.25,33,31,33.75,31,34.25,31.25,34.5,31.5,34.5,31.5,34.75,32,35,32.75,35,33,35.25,33,35.5,34,36,34.5,36,34.75,36,35.5,36.25,35.75,35.75,36.25,36.25,36.75,35.5,36.5,34.75,36.75,34,36.25,32.5,36,31.75,36.75,30.5,36.75,30.5,36.25,29.75,36.25,28.75,36.75,27.75,36.75,27,37.75,26.25,38.25,26.75,39,26.25,39.5,27.25,40.5,28.75,40.5,29.25,41.25,31.25,41,32.25,41.75,33.5,42,35.25,42,37,41.25,38.25,41,39.5,41,40.25,41,41.5,41.5,41.75,42,41.5,42.75,41,43,40.25,43.25,40,43.5,38.75,44.25,37.5,44.75,36.75,45.25,37.5,45.5,38.25,46.25,37.75,46.75,39.25,47,39,47.25,38.25,47,37.5,47,36.75,46.75,35.75,46.75,35,46.25,35,45.75,35.5,45.5,36.5,45.5,36.25,45,35.25,45,34,44.25,33.25,44.5,33.5,45,32.5,45.25,32.75,45.5,33.5,45.75,33.25,46,31.75,46.25,31.75,46.75,30.75,46.5,30.5,46,29.5,45.25,29.75,45,29.25,44.75,28.75,45,28.5,43.75,28,43.25,27.75,42.5,28,42,28,41.5,29,41.25,28.75,41,27.5,41,27.25,40.75,26.25,40.25,26,40.5,26,40.75,25.5,40.75,25,41,23.75,40.75,24.5,40,24,40,23.25,40,22.75,40.5,22.75,40.25,22.75,39.75,23.25,39.25,23,39,23.5,38.5,24,38.25,24,37.75,23,38,23.5,37.5,22.75,37.25,23.25,36.5,22.5,36.5,21.75,36.75,21.25,37.75,21,38.25,20.75,38.75,20.25,39.25,20.25,39.75,20,39.75,20,40,19.5,40.25,19.25,40.75,19.5,41.5,19.5,41.75,19.25,42,19.25,42,19,42.25,18.5,42.5,17.5,42.75,17,43.25,16,43.5,15.25,44.25,15.5,44.25,15,44.75,15,45,14.25,45.25,14,44.75,13.75,45.25,13.75,45.5,13.75,45.5,14,45.5,13.25,45.75,12.25,45.5,12.5,45,12.25,44.5,12.5,44,13.5,43.5,14,42.75,15.25,42,16,42,16.25,41.75,16,41.5,16.75,41.25,17.5,41,18.5,40.25,18.5,40.25,18.25,39.75,17.75,40.25,16.75,40.5,16.5,39.75,17.25,39.5,17,39,16.75,38.75,16,38,15.75,38,15.75,38.25,16,38.75,16,39,15.75,39.5,15.5,40,15,40.25,14.75,40.5,14,40.75,13.75,41.25,13,41.25,12,41.75,11.25,42.25,10.5,43,10.25,44,9.75,44,9,44.25,8.5,44.25,7.75,43.75,7.5,43.75,6.5,43.25,4.5,43.5,3,43,3,42.5,3,42,2,41.25,.75,41,.75,40.75,0,40,-.25,39.25,0,38.75,-.5,38.25,-.75,37.75,-1.5,37.5,-2.25,36.75,-3.5,36.75,-4.25,36.75,-5,36.25,-5.5,36,-5.75,36,-6.25,36.25,-6.5,37,-7.5,37,-7.75,36.75,-8.5,37,-9,36.75,-8.75,37.75,-8.75,38.25,-9.25,38.25,-9.5,38.75,-9.5,39.5,-9,39.75,-9,40.25,-8.75,40.75,-8.75,41.25,-9,41.5,-9,42,-9,42.5,-9.5,43,-8,43.75,-6.75,43.5,-5.5,43.5,-4.25,43.5,-3.5,43.5,-2,43.5,-1.5,44,-1.25,46,-2.25,47,-3,47.5,-4.5,48,-4.5,48.75,-3.25,49,-1.5,48.75,-2,49.75,-1,49.25,1.25,50.25,1.75,51,2.5,51.25,3.25,51.25,3.75,51.5,4.75,53,6,53.5,7,53.5,7,53.75,8,53.75,8,53.5,8.75,54,8.5,54.5,8.5,55,8,55.5,8,56.5,8.25,56.75,8.5,57,9.5,57.25,9.75,57.5,10.5,57.75,10.5,57.25,10.25,57,10.25,56.5,11,56.5,10.75,56,10.25,56.25,9.75,55.5,10,55,10,54.5,11,54.25,11,54,12,54.25,12.5,54.5,13.75,54,14,53.75,14.75,54,16.25,54.5,17.5,54.75,18.5,54.75,18.75,54.5,19.75,54.5,20,54.75,21.25,55.25,21,56,21,56.75,21.5,57.5,22.5,57.75,23.25,57,24,57,24.25,57.75,24.5,58.5,24,58.25,23.5,58.5,23.25,59.25,24.5,59.5,25.75,59.5,27,59.5,28,59.5,29,60,28,60.5,26.25,60.5,24.5,60,22.75,59.75,22.25,60.5,21.25,60.75,21.5,61.75,21,62.5,21.5,63.25,22.5,63.75,24.75,65,25.5,65,25.25,65.5,24,66,22.25,65.75,21.25,65,21.25,64.5,19.75,63.5,17.75,62.75,17,61.25,17.75,60.75,18.75,60,17.75,59,16.75,58.75,16.5,57,16,56,14.75,56.25,14,55.5,13,55.25,12.5,56.25,11.75,57.5,11,58.75,10.25,59.5,8.5,58.25,7,58,5.75,58.5,5.25,59.75,5,62,6,62.5,8.5,63.5,10.5,64.5,12.25,66,14.75,67.75,16.5,68.5,19.25,69.75,21.5,70.25,23,70.25,24.5,71,26.25,71,28.25,71.25,31.25,70.5,30,70.25,31,69.5,32.25,70,33.75,69.25,36.5,69,40.25,68,41,67.5,41.25,66.75,40,66.25,38.5,66,34,66.75,33.25,66.75,34.75,66,35,64.5,36.25,64,37,63.75,37.25,64.25,36.5,64.75,37.25,65.25,39.5,64.5,40.5,64.75,39.75,65.5,42,66.5,43,66.5,44,66,44.5,66.75,43.75,67.25,44.25,68,43.5,68.5,46.25,68.25,46.75,67.75,45.5,67.5,45.5,67,46.25,66.75,48,67,48.25,67.5,50.25,68,53.75,68.75,54.5,68.75,53.5,68.25,54.75,68,55.5,68.5,57.25,68.5,58.75,69,60,68.25,61,69,60,69.5,60.5,69.75,63.5,69.5,65,69.25,68.5,68,69.25,68.5,68.25,69.25,68.25,69.25,67,69.5,67.25,70,66.75,70.75,66.75,71,68.5,72,69.25,72.75,70,73,72.5,72.75,72.75,72.25,71.75,71.5,72.5,71,72.75,70.5,72.5,69,73.75,68.5,73.25,67.75,71.25,66.25,72.5,66.25,72.75,66.5,74,66.75,74.25,67.25,75,67.75,74.5,68.25,75,69,73.75,69,73.5,69.75,74.5,70.75,73,71.5,75,72,74.75,72.75,75.25,72.75,75.75,72.25,75.25,71.25,76.25,71.25,76,71.75,77.5,72.25,79.75,72.25,81.5,71.75,80.5,72.5,80.5,73.75,82.25,73.75,84.75,73.75,86.75,74,86,74.5,87.25,75,88.25,75.25,90.25,75.75,93,75.75,93.25,76,95.75,76.25,96.75,76,99,76.5,100.75,76.5,101,76.75,102,77.25,104.25,77.75,106,77.25,104.75,77.25,107,77,107.25,76.5,108.25,76.75,111,76.75,113.25,76.25,114.25,75.75,114,75.25,112.75,75,110.25,74.5,109.5,74.25,110.75,74,112,73.75,113,74,113.5,73.25,114,73.5,115.5,73.75,118.75,73.5,119,73,123.25,73,123.25,73.75,125.5,73.5,127,73.5,128.5,73,129,72.5,128.5,72,129.75,71.25,131.25,70.75,132.25,71.75,133.75,71.5,135.5,71.75,137.5,71.25,138.25,71.75,139.75,71.5,139.25,72.5,140.5,72.75,149.5,72.25,150.25,71.5,153,70.75,157,71,159,70.75,159.75,70.5,159.75,69.75,161,69.5,162.25,69.75,164,69.75,166,69.5,167.75,69.5,169.5,68.75,170.75,69,170,69.75,170.5,70,173.75,69.75,175.75,70,178.5,69.5,-180,69],[-95.75,69,-96.25,68.75,-97.5,69,-98.5,69,-99.75,69.5,-99,69.75,-98.25,70.25,-97.25,69.75,-96.5,69.75,-96.25,69.5,-95.75,69],[-180,71.5,180,70.75,179,70.75,178.75,71,-180,71.5],[-180,71.5,-179.75,71.5,-179,71.5,-177.5,71.25,-177.75,71.25,-178.75,71,-180,70.75,-180,71.5],[-90.5,69.5,-90.5,68.5,-89.25,69.25,-88,68.5,-88.25,67.75,-87.25,67.25,-86.25,68,-85.5,68.75,-85.5,70,-84,69.75,-82.5,69.75,-81.25,69.25,-81.25,68.75,-82,68.25,-81.25,67.5,-81.5,67,-83.25,66.5,-84.75,66.25,-85.75,66.5,-86,66,-87,65.25,-87.25,64.75,-88.5,64,-90,64,-90.75,63.5,-90.75,63,-92,62.75,-93.25,62,-94.25,61,-94.75,60,-94.75,59,-93.25,58.75,-92.75,57.75,-92.25,57,-91,57.25,-89,56.75,-88,56.5,-87.25,56,-86,55.75,-85,55.25,-83.25,55.25,-82.25,55.25,-82.5,54.25,-82.25,53.25,-81.5,52.25,-80,51.25,-79.25,51.5,-78.5,52.5,-79,54.25,-79.75,54.75,-78.25,55.25,-77,55.75,-76.5,56.5,-76.5,57.25,-77.25,58,-78.5,58.75,-77.25,59.75,-77.75,60.75,-78,62.25,-77.5,62.5,-75.75,62.25,-74.75,62.25,-73.75,62.5,-73,62,-71.75,61.5,-71.25,61.25,-69.5,61,-69.5,60.25,-69.25,59,-68.25,58.75,-67.75,58.25,-66.25,58.75,-65.25,59.75,-64.5,60.25,-63.75,59.5,-62.5,58.25,-61.5,57,-61.75,56.25,-60.5,55.75,-59.5,55.25,-58,55,-57.25,54.75,-57,53.75,-56.25,53.75,-55.75,53.25,-55.75,52.25,-56.5,51.75,-57.25,51.5,-58.75,51,-60,50.25,-61.75,50,-63.75,50.25,-65.25,50.25,-66.5,50.25,-67.25,49.5,-68.5,49,-70,47.75,-71,46.75,-70.25,47,-68.75,48.25,-66.5,49.25,-65,49.25,-64.25,48.75,-65,48,-64.75,47,-64.5,46.25,-63.25,45.75,-61.5,46,-60.5,47,-60.5,46.25,-59.75,46,-61,45.25,-63.25,44.75,-64.25,44.25,-65.25,43.5,-66,43.5,-66.25,44.5,-64.5,45.25,-66,45.25,-67.25,45.25,-67,44.75,-68,44.25,-69,44,-70,43.75,-70.75,43,-70.75,42.75,-70.75,42.25,-70.5,41.75,-70,41.75,-70.25,42.25,-70,42,-70,41.75,-70.75,41.5,-71,41.5,-71.75,41.25,-72.25,41.25,-73,41.25,-73.75,41,-72.25,41,-72,41,-73.25,40.75,-74,40.75,-74,40.75,-74.25,40.5,-74,40.5,-74.25,39.75,-75,39,-75,39.25,-75.25,39.25,-75.5,39.5,-75.25,39,-75,38.75,-75,38.5,-75.5,38,-76,37.25,-76,37.25,-75.75,38,-76.25,38.25,-76.25,39.25,-76.5,38.75,-76.25,38,-77,38.25,-76.25,38,-76.25,37,-76,37,-75.75,36.5,-75.75,35.5,-76.25,34.75,-77.5,34.5,-78,34,-78.5,33.75,-79,33.5,-79.25,33.25,-80.25,32.5,-80.75,32,-81.25,31.5,-81.5,30.75,-81.25,30,-81,29.25,-80.5,28.5,-80.5,28,-80,27,-80,26.25,-80.25,25.75,-80.5,25.25,-80.75,25,-81.25,25.25,-81.25,25.75,-81.75,25.75,-82.25,26.75,-82.75,27.5,-82.75,28,-82.75,28.5,-83,29,-83.75,30,-84,30,-85,29.75,-85.25,29.75,-85.75,30.25,-86.5,30.5,-87.5,30.25,-88.5,30.5,-89.25,30.25,-89.5,30.25,-89.5,30,-89.5,29.5,-89.25,29.25,-89.5,29.25,-89.75,29.25,-90.25,29,-91,29.25,-91.75,29.75,-92.5,29.5,-93.25,29.75,-93.75,29.75,-94.75,29.5,-95.5,28.75,-96.5,28.25,-97.25,27.75,-97.25,27.5,-97.5,26.75,-97.25,26.25,-97.25,25.75,-97.25,25.75,-97.25,25.75,-97.5,25,-97.75,24.25,-97.75,23,-97.75,22.5,-97.75,22,-97.5,21.5,-97.25,20.75,-96.5,20,-96.25,19.25,-96,18.75,-94.75,18.5,-94.5,18.25,-93.5,18.5,-92.75,18.5,-92,18.75,-91.5,19,-90.75,19.25,-90.5,19.75,-90.5,20.75,-90.25,21,-89.5,21.25,-88.5,21.5,-87.75,21.5,-87,21.5,-86.75,21.25,-86.75,20.75,-87.5,20.25,-87.5,19.75,-87.5,19.5,-87.5,19,-87.75,18.25,-88,18.5,-88.25,18.5,-88.25,18.25,-88,18.25,-88,18,-88.25,17.75,-88.25,17.5,-88.25,17.25,-88.25,17,-88.25,16.5,-88.5,16.25,-88.75,16.25,-89,16,-88.5,15.75,-88.5,15.75,-88.25,15.75,-88,15.75,-88,15.75,-87.5,16,-87.5,15.75,-87.25,15.75,-87,15.75,-86.5,15.75,-86,16,-86,16,-85.75,16,-85.5,16,-85.25,16,-85,16,-84.5,15.75,-84.25,15.75,-84,15.75,-83.75,15.5,-83.5,15.25,-83.25,15,-83.25,15,-83.25,14.75,-83.25,14.25,-83.5,14,-83.5,13.5,-83.5,13.25,-83.5,12.75,-83.5,12.5,-83.75,12.25,-83.75,12,-83.75,11.75,-83.75,11.25,-83.75,11,-83.75,11,-83.5,10.5,-83,10,-82.5,9.5,-82.25,9.25,-82.25,9,-81.75,9,-81.75,9,-81.5,8.75,-81,8.75,-80.5,9,-80,9.25,-79.5,9.5,-79,9.5,-79,9.5,-78.5,9.5,-78,9.25,-77.75,9,-77.25,8.75,-76.75,8.75,-76,9.25,-75.75,9.5,-75.75,9.75,-75.5,10.5,-75,11,-74.25,11,-74.25,11.25,-73.5,11.25,-72.75,11.75,-72.25,12,-71.75,12.5,-71.5,12.5,-71.25,12,-71.25,11.75,-71.25,11.5,-72,11.5,-71.5,11,-71.75,10.5,-72,9.75,-71.75,9,-71.25,9.25,-71,9.75,-71.25,10.25,-71.5,11,-70.25,11.5,-70.25,11.75,-70,12.25,-69.5,11.5,-69,11.5,-68.25,11,-68.25,10.5,-67.25,10.5,-66.25,10.75,-65.75,10.25,-65,10,-64.25,10.5,-64.25,10.75,-63,10.75,-62,10.75,-62.75,10.5,-62.5,10,-61.5,9.75,-60.75,9.5,-60.75,8.5,-60.25,8.5,-59.75,8.25,-59,8,-58.5,7.25,-58.5,6.75,-58,6.75,-57.5,6.25,-57.25,6,-56,5.75,-55.75,6,-55,6,-54,5.75,-53.5,5.75,-53,5.5,-51.75,4.5,-51.75,4.25,-51.25,4.25,-51,3.75,-50.5,2,-50,1.75,-50,1,-50.75,.25,-50.5,0,-48.5,-.25,-48.5,-1.25,-47.75,-.5,-46.5,-1,-45,-1.5,-44.5,-2.25,-44.5,-2.75,-43.5,-2.5,-41.5,-3,-40,-2.75,-38.5,-3.75,-37.25,-4.75,-36.5,-5,-35.5,-5.25,-35.25,-5.5,-35,-6.75,-34.75,-7.25,-35.25,-9,-35.75,-9.75,-37,-11,-37.75,-12.25,-38.5,-13,-38.75,-13,-39,-13.75,-39,-15.75,-39.25,-17.25,-39.25,-17.75,-39.5,-18.25,-39.75,-19.5,-40.75,-21,-41,-22,-41.75,-22.25,-42,-23,-43,-23,-44.75,-23.25,-45.25,-23.75,-46.5,-24,-47.75,-25,-48.5,-26,-48.75,-26.5,-48.5,-27.25,-48.75,-28.25,-49,-28.75,-49.5,-29.25,-50.75,-31,-51.5,-31.75,-52.25,-32.25,-52.75,-33.25,-53.25,-33.75,-53.75,-34.5,-55,-35,-55.75,-34.75,-56.25,-34.75,-57.25,-34.5,-57.75,-34.5,-58.5,-34,-58.5,-34.5,-57.25,-35.25,-57.25,-36,-56.75,-36.5,-56.75,-37,-57.75,-38.25,-59.25,-38.75,-61.25,-39,-62.25,-38.75,-62,-39.5,-62.25,-40.25,-62.25,-40.75,-62.75,-41,-63.75,-41.25,-64.75,-40.75,-65,-41,-65,-42,-64.25,-42.25,-63.75,-42,-63.5,-42.5,-64.5,-42.75,-65.25,-43.5,-65.25,-44.5,-65.5,-45,-66.5,-45,-67.25,-45.5,-67.5,-46.25,-66.5,-47,-65.75,-47.25,-66,-48.25,-67.25,-48.75,-67.75,-49.75,-68.75,-50.25,-69.25,-50.75,-68.75,-51.75,-68.25,-52.25,-68.5,-52.25,-69.5,-52.25,-70,-52.5,-70.75,-53,-71,-53.75,-71.5,-53.75,-72.5,-53.5,-73.75,-52.75,-75,-52.25,-75.25,-51.75,-75,-51,-75.5,-50.5,-75.5,-48.75,-75.25,-47.75,-74.25,-47,-75.75,-46.75,-74.75,-45.75,-74.25,-44,-73.25,-44.5,-72.75,-42.5,-73.5,-42,-73.75,-43.25,-74.25,-43.25,-74,-41.75,-73.75,-40,-73.25,-39.25,-73.5,-38.25,-73.5,-37.25,-73.25,-37,-72.5,-35.5,-71.75,-34,-71.5,-32.5,-71.75,-31,-71.25,-30,-71.5,-28.75,-71,-27.75,-70.75,-25.75,-70.5,-23.75,-70,-21.5,-70.25,-19.75,-70.25,-18.25,-71.5,-17.75,-71.5,-17.25,-73.5,-16.25,-75.25,-15.25,-76,-14.75,-76.5,-13.75,-76.25,-13.5,-77,-12.25,-78,-10.5,-79,-8.5,-79.5,-8,-79.75,-7.25,-80.5,-6.5,-81.25,-6.25,-81,-5.75,-81.5,-4.75,-81,-4,-80.25,-3.5,-79.75,-2.75,-80,-2.25,-80.25,-2.75,-81,-2.25,-80.75,-2,-81,-1,-80.5,-1,-80.5,-.25,-80,.25,-80,.75,-79.5,1,-78.75,1.5,-79,1.75,-78.5,1.75,-78.75,2.25,-78.5,2.75,-78,2.75,-77.5,3.25,-77.25,3.75,-77.5,4,-77.25,4.75,-77.5,5.5,-77.25,5.75,-77.5,6.75,-78,7.25,-78.25,7.5,-78.5,8,-78.25,8.25,-78.5,8.5,-78.5,8.75,-79,9,-79.5,9,-79.75,8.5,-80.25,8.25,-80.5,8.25,-80.5,8,-80,7.5,-80.25,7.5,-80.5,7.25,-81,7.25,-81,7.75,-81.25,7.75,-81.5,7.75,-81.75,8,-82.25,8.25,-82.5,8.25,-82.75,8.25,-82.75,8,-83,8.25,-83.5,8.5,-83.75,8.75,-83.5,8.75,-83.75,9,-84,9.25,-84.25,9.5,-84.75,9.5,-84.75,10,-85,10,-85,9.75,-85,9.5,-85.25,9.75,-85.75,10,-85.75,10.25,-85.75,10.5,-85.75,10.75,-86,11,-85.75,11,-86,11.5,-86.5,11.75,-86.75,12.25,-87.25,12.5,-87.75,13,-87.5,13,-87.5,13,-87.25,13,-87.5,13.25,-87.75,13.5,-88,13.25,-88.5,13.25,-88.75,13.25,-89.25,13.5,-89.75,13.5,-90,13.75,-90.5,14,-91.25,14,-91.75,14.25,-92.25,14.5,-93.25,15.5,-94,16,-94.75,16.25,-95.25,16.25,-96,15.75,-96.5,15.75,-97.25,16,-98,16,-99,16.5,-99.75,16.75,-100.75,17.25,-101.75,17.75,-102,18,-102.5,18,-103.5,18.25,-104,18.75,-105,19.25,-105.5,20,-105.75,20.5,-105.5,20.5,-105.5,20.75,-105.25,21,-105.25,21.5,-105.5,21.75,-105.75,22.25,-106,22.75,-107,23.75,-108,24.5,-108.5,25.25,-109.25,25.5,-109.5,25.75,-109.25,26.5,-109.75,26.75,-110.5,27.25,-110.75,27.75,-111.25,28,-111.75,28.5,-112.25,29,-112.25,29.25,-112.75,30,-113.25,30.75,-113.25,31.25,-113.75,31.5,-114.25,31.5,-114.75,31.75,-115,31.5,-114.75,31,-114.75,30.25,-114.25,29.75,-113.5,29,-113.5,28.75,-113.25,28.75,-113.25,28.5,-113,28.5,-112.75,27.75,-112.5,27.5,-112.25,27.25,-111.5,26.75,-111.25,25.75,-111,25.25,-110.75,24.75,-110.75,24.25,-110.25,24.25,-109.75,23.75,-109.5,23.25,-109.5,23.25,-109.75,22.75,-110,22.75,-110.25,23.5,-111,24,-111.75,24.5,-112.25,24.75,-112.25,25.5,-112.25,26,-112.75,26.25,-113.5,26.75,-113.5,26.75,-113.75,27,-114.5,27.25,-115,27.75,-115,27.75,-114.5,27.75,-114.25,28,-114.25,28.5,-115,29.25,-115.5,29.5,-116,30.25,-116.25,30.75,-116.75,31.75,-117.25,32.5,-117.25,33,-118,33.5,-118.5,33.75,-118.5,34,-119,34,-119.5,34.25,-120.25,34.5,-120.5,34.5,-120.75,35.25,-121.75,36.25,-122.5,37.5,-122.5,37.75,-123,38,-123.75,39,-123.75,39.75,-124.5,40.25,-124.25,41.25,-124.25,42,-124.5,42.75,-124.25,43.75,-124,45.5,-124,46.75,-124.5,47.75,-124.75,48.25,-124.5,48.5,-123,48,-122.5,47,-122.25,47.25,-122.5,48.25,-122.75,49,-123,49,-125,50,-125.75,50.5,-127.5,50.75,-128,51.75,-127.75,52.25,-129.25,52.75,-129.25,53.5,-130.5,54.25,-130.5,54.75,-131,55.25,-132,55.5,-132.25,56.25,-133.5,57.25,-134,58,-135,58.25,-136.75,58.25,-137.75,58.5,-139.75,59.5,-140.75,59.75,-142.5,60,-144,60,-146,60.5,-147,61,-148.25,60.75,-148,60,-148.5,60,-149.75,59.75,-150.5,59.25,-151.75,59.25,-151.75,59.75,-151.5,60.75,-150.25,61,-150.5,61.25,-152,60.75,-152.5,60,-154,59.25,-153.25,58.75,-154.25,58.25,-155.25,57.75,-156.25,57.5,-156.5,57,-158,56.5,-158.5,56,-159.5,55.5,-160.25,55.75,-161.25,55.25,-162.25,55,-163,54.75,-164.75,54.5,-165,54.5,-163.75,55,-162.75,55.25,-161.75,56,-160.5,56,-160,56.5,-158.75,57,-158.5,57.25,-157.75,57.5,-157.5,58.25,-157,59,-158.25,58.5,-158.5,58.75,-159,58.5,-159.75,59,-160,58.5,-160.25,59,-161.25,58.75,-162,58.75,-162,59.25,-161.75,59.75,-162.5,60,-163.75,59.75,-164.75,60.25,-165.25,60.5,-165.25,61,-166,61.5,-165.75,62,-165,62.75,-164.5,63.25,-163.75,63.25,-163,63,-162.25,63.5,-161.5,63.5,-160.75,63.75,-161,64.25,-161.5,64.5,-160.75,64.75,-161.5,64.75,-162.5,64.5,-162.75,64.25,-163.5,64.5,-165,64.5,-166.5,64.75,-166.75,65,-168,65.75,-166.75,66,-164.5,66.5,-163.75,66.5,-163.75,66,-161.75,66,-162.5,66.75,-163.75,67,-164.5,67.5,-165.5,68,-166.75,68.25,-166.25,69,-164.5,69,-163.25,69.25,-163,69.75,-162,70.25,-161,70.5,-159,71,-158,70.75,-156.5,71.25,-155,71.25,-154.25,70.75,-154,71,-152.25,70.75,-152.25,70.5,-150.75,70.5,-149.75,70.5,-147.5,70.25,-145.75,70,-145,70,-143.5,70.25,-142,69.75,-141,69.75,-139,69.5,-137.5,69,-136.5,69,-135.75,69.25,-134.5,69.75,-133,69.5,-131.5,70,-129.75,70.25,-129,69.75,-128.25,70,-128.25,70.5,-127.5,70.5,-125.75,69.5,-124.5,70.25,-124.25,69.5,-123,69.5,-122.75,69.75,-121.5,69.75,-120,69.5,-117.5,69,-116.25,68.75,-115.25,69,-114,68.5,-115.25,68,-113.5,67.75,-110.75,67.75,-110,68,-109,67.5,-107.75,68,-108.75,68.25,-108.25,68.75,-107,68.75,-106.25,68.75,-105.25,68.5,-104.25,68,-103.25,68,-101.5,67.75,-100,67.75,-98.5,67.75,-98.5,68.5,-97.75,68.5,-96,68.25,-96.25,67.25,-95.5,68,-94.75,68,-94.25,69,-95.25,69.75,-96.5,70,-96.5,71.25,-95.25,72,-94,71.75,-93,71.25,-91.5,70.25,-92.5,69.75,-90.5,69.5],[-114.25,73,-114.75,72.75,-112.5,73,-111,72.5,-110,73,-109,72.75,-108.25,71.75,-107.75,72,-108.5,73,-107.5,73.25,-106.5,73,-105.5,72.75,-104.75,71.75,-104.5,71,-102.75,70.5,-101,70,-101,69.5,-102.75,69.5,-102,69,-102.5,68.75,-104.25,69,-106,69.25,-107,69,-109,68.75,-112,68.5,-113.25,68.5,-113.75,69,-115.25,69.25,-116,69.25,-117.25,70,-116.75,70,-115.25,70.25,-113.75,70.25,-112.5,70.25,-114.25,70.5,-116.5,70.5,-118,70.5,-118.5,71,-116,71.25,-117.75,71.25,-119.5,71.5,-118.5,72.25,-117.75,72.75,-115.25,73.25,-114.25,73],[-104.5,73.5,-105.5,72.75,-107,73.5,-106.5,73.5,-105.25,73.75,-104.5,73.5],[-76.25,73,-76.25,72.75,-77.25,72.75,-78.5,73,-79.5,72.75,-79.75,72.75,-81,73.25,-80.75,73.75,-80.25,73.75,-78,73.75,-76.25,73],[-86.5,73.25,-85.75,72.5,-84.75,73.25,-82.25,73.75,-80.5,72.75,-80.75,72,-78.75,72.25,-77.75,72.75,-75.5,72.25,-74.25,71.75,-74,71.25,-72.25,71.5,-71.25,71,-68.75,70.5,-68,70,-67,69.25,-68.75,68.75,-66.5,68,-64.75,67.75,-63.5,67,-61.75,66.75,-62.25,66.25,-64,65,-65.25,65.5,-66.75,66.5,-68,66.25,-68.25,65.75,-67,65,-65.75,64.75,-65.25,64.5,-64.75,63.5,-65,62.75,-66.25,63,-68.75,63.75,-67.25,63,-66.25,62.25,-66.25,62,-69,62.25,-71,63,-72.25,63.5,-72,63.75,-73.5,64.25,-74.75,64.75,-74.75,64.5,-77.75,64.25,-78.5,64.5,-78,65.25,-76,65.25,-74,65.5,-74.25,65.75,-74,66.25,-72.75,67.25,-73,67.75,-73.25,68,-74.75,68.5,-76.75,69,-76.25,69.25,-77.25,69.75,-78.25,69.75,-79,70.25,-79.5,69.75,-81.25,69.75,-85,70,-87,70.25,-88.75,70.5,-89.5,70.75,-88.5,71.25,-90,71.25,-90.25,72.25,-89.5,73.25,-88.5,73.5,-85.75,73.75,-86.5,73.25],[-100.25,73.75,-99.25,73.75,-97.5,73.75,-97,73.5,-98,73,-96.5,72.5,-96.75,71.75,-98.25,71.25,-99.25,71.25,-100,71.75,-102.5,72.5,-102.5,72.75,-100.5,72.75,-101.5,73.25,-100.25,73.75],[143.5,73.25,142,73.25,140,73.25,139.75,73.25,140.75,73.75,142,73.75,143.5,73.5,143.5,73.25],[-93.25,72.75,-94.25,72,-95.5,72,-96,73,-96,73.5,-95.5,73.75,-94.5,74.25,-92.5,74,-90.5,73.75,-92,73,-93.25,72.75],[-120.5,71.5,-123,71,-123.5,71.25,-126,71.75,-125.5,72.25,-124.75,73,-124,73.75,-125,74.25,-121.5,74.5,-120,74.25,-117.5,74.25,-116.5,74,-115.5,73.5,-116.75,73.25,-119.25,72.5,-120.5,71.75,-120.5,71.5],[150.75,75,149.5,74.75,148,74.75,146,75.25,146.25,75.5,148.25,75.25,150.75,75],[-93.5,75,-94.25,74.5,-95.5,74.75,-96.75,75,-96.25,75.5,-94.75,75.75,-94,75.25,-93.5,75],[145,75.5,144.25,74.75,140.5,74.75,139,74.5,137,75.25,137.5,76,138.75,76.25,141.5,76,145,75.5],[-98.5,76.75,-97.75,76.25,-97.75,75.75,-98.25,75,-99.75,75,-101,75,-100.75,75.75,-102.5,75.5,-102.5,76.25,-101.5,76.25,-100,76.75,-98.5,76.5,-98.5,76.75],[-108.25,76.25,-107.75,75.75,-107,76,-106,76,-105.75,75.5,-106.25,75,-109.75,74.75,-112.25,74.5,-113.75,74.5,-113.75,74.75,-111.75,75.25,-116.25,75,-117.75,75.25,-116.25,76.25,-115.5,76.5,-112.5,76.25,-110.75,75.5,-109,75.5,-110.5,76.5,-109.5,76.75,-108.5,76.75,-108.25,76.25],[57.5,70.75,57,70.75,53.75,70.75,53.5,71.25,51.5,71.5,51.5,72,52.5,72.25,52.5,72.75,54.5,73.75,53.5,73.75,56,74.75,55.75,75,57.75,75.5,61.25,76.25,64.5,76.5,66.25,76.75,68.25,77,68.75,76.5,68.25,76.25,64.75,75.75,61.5,75.25,58.5,74.25,57,73.25,55.5,72.25,55.5,71.5,57.5,70.75],[-94.75,77,-93.5,76.75,-91.5,76.75,-90.75,76.5,-91,76,-89.75,75.75,-89.25,75.5,-87.75,75.5,-86.5,75.5,-84.75,75.75,-82.75,75.75,-81.25,75.75,-80,75.25,-79.75,75,-80.5,74.75,-82,74.5,-83.25,74.5,-86,74.5,-88.25,74.5,-89.75,74.5,-92.5,74.75,-92.75,75.5,-93,76,-94,76.25,-96,76.5,-97,76.75,-96.75,77.25,-94.75,77],[-116.25,77.75,-116.25,77,-117,76.5,-118,76.5,-120,76,-121.5,76,-122.75,76,-121.25,76.75,-119,77.5,-117.5,77.5,-116.25,77.75],[-93.75,77.5,-94.25,77.5,-96.25,77.5,-96.5,77.75,-94.5,77.75,-93.75,77.75,-93.75,77.5],[-110.25,77.75,-112,77.5,-113.5,77.75,-112.75,78,-111.25,78.25,-109.75,78,-110.25,77.75],[24.75,77.75,22.5,77.5,20.75,77.75,21.5,78,20.75,78.25,23,78.5,23.25,78,24.75,77.75],[-109.75,78.5,-111,78.5,-112.5,78.5,-112.5,78.5,-111.5,78.75,-111,78.75,-109.75,78.5],[-95.75,78,-97.25,77.75,-98,78,-98.5,78.5,-98.75,78.75,-97.25,78.75,-96.75,78.75,-95.5,78.5,-95.75,78],[-100,78.25,-99.75,78,-101.25,78,-103,78.25,-105.25,78.5,-104.25,78.75,-105.5,79,-105.5,79.25,-103.5,79.25,-100.75,78.75,-100,78.25],[105,78.25,99.5,78,101.25,79.25,102,79.25,102.75,79.25,105.25,78.75,105,78.25],[18.25,79.75,21.5,79,19,78.5,18.5,77.75,17.5,77.75,17,76.75,16,76.75,13.75,77.5,14.75,77.75,13.25,78,11.25,78.75,10.5,79.75,13.25,80,13.75,79.75,15.25,79.75,15.5,80,17,80,18.25,79.75],[25.5,80.5,27.5,80,26,79.5,23,79.5,20,79.5,20,79.75,18.5,79.75,17.25,80.25,20.5,80.5,22,80.25,23,80.75,25.5,80.5],[51.25,80.5,49.75,80.5,49,80.25,48.75,80.25,47.5,80,46.5,80.25,47,80.5,44.75,80.5,46.75,80.75,48.25,80.75,48.5,80.5,49,80.75,50,81,51.5,80.75,51.25,80.5],[100,79,97.75,78.75,95,79,93.25,79.5,92.5,80.25,91.25,80.25,93.75,81,96,81.25,98,80.75,100.25,79.75,100,79],[-87,79.75,-85.75,79.25,-87.25,79,-89,78.25,-90.75,78.25,-93,78.25,-94,78.75,-94,79,-93.25,79.5,-95,79.25,-96,79.75,-96.75,80.25,-96,80.5,-95.25,81,-94.25,81,-94.75,81.25,-92.5,81.25,-91.25,80.75,-89.5,80.5,-87.75,80.25,-87,79.75],[-68.5,83,-65.75,83,-63.75,83,-61.75,82.75,-62,82.25,-64.25,82,-66.75,81.75,-67.75,81.5,-65.5,81.5,-67.75,81,-69.5,80.5,-71.25,79.75,-73.25,79.75,-74,79.5,-77,79.25,-75.5,79.25,-76.25,79,-75.5,78.5,-76.25,78.25,-78,78,-78.25,77.5,-79.75,77.25,-79.5,77,-78,77,-78,76.75,-80.5,76.25,-83.25,76.5,-86,76.25,-87.5,76.5,-89.5,76.5,-89.5,77,-87.75,77.25,-88.25,78,-87.75,78,-85,77.5,-86.25,78.25,-88,78.25,-87.25,78.75,-85.5,79,-85,79.25,-86.5,79.75,-87,80.25,-84.25,80.25,-83.5,80,-81.75,80.5,-84,80.5,-87.5,80.5,-89.25,80.75,-90.25,81.25,-91.25,81.5,-91.5,82,-90,82,-89,82,-87,82.25,-85.5,82.75,-84.25,82.5,-83.25,82.25,-82.5,82.75,-81,83,-79.25,83.25,-76.25,83.25,-75.75,83,-72.75,83.25,-70.75,83.25,-68.5,83],[-27,83.5,-20.75,82.75,-22.75,82.25,-26.5,82.25,-32,82.25,-31.5,82,-27.75,82.25,-24.75,81.75,-23,82,-22,81.75,-23.25,81.25,-20.5,81.5,-15.75,82,-12.75,81.75,-12.25,81.25,-16.25,80.5,-16.75,80.25,-20,80.25,-17.75,80.25,-19,79.5,-19.75,78.75,-19.75,77.75,-18.5,77,-20,77,-21.75,76.75,-19.75,76,-19.5,75.25,-20.75,75.25,-19.25,74.25,-21.5,74.25,-20.5,73.75,-20.75,73.5,-22.25,73.25,-23.5,73.25,-22.25,72.75,-22.25,72.25,-24.25,72.5,-24.75,72.25,-23.5,72,-22.25,71.5,-21.75,70.75,-23.5,70.5,-24.25,70.75,-25.5,71.5,-25.25,70.75,-26.25,70.25,-23.75,70.25,-22.25,70.25,-25,69.25,-27.75,68.5,-30.75,68,-31.75,68,-32.75,67.75,-34.25,66.75,-36.25,66,-37,66,-38.25,65.75,-39.75,65.5,-40.75,64.75,-40.75,64.25,-41.25,63.5,-42.75,62.75,-42.5,62,-42.75,61,-43.5,60,-44.75,60,-46.25,60.75,-48.25,60.75,-49.25,61.5,-50,62.5,-51.75,63.75,-52.25,64.25,-52.25,65.25,-53.75,66,-53.25,66.75,-54,67.25,-53,68.25,-51.5,68.75,-51,69.25,-50.75,70,-52,69.5,-52.5,69.5,-53.5,69.25,-54.75,69.5,-54.75,70.25,-54.25,70.75,-53.5,70.75,-51.5,70.5,-53,71.25,-54,71.5,-55,71.5,-55.75,71.75,-54.75,72.5,-55.25,73,-56,73.75,-57.25,74.75,-58.5,75,-58.5,75.5,-61.25,76,-63.5,76.25,-66,76.25,-68.5,76,-69.75,76.5,-71.5,77,-68.75,77.25,-66.75,77.5,-71,77.75,-73.25,78,-73.25,78.5,-69.25,79,-65.75,79.5,-65.25,79.75,-68,80,-67.25,80.5,-63.75,81.25,-62.25,81.25,-62.75,81.75,-60.25,82,-57.25,82.25,-54.25,82.25,-53,82,-50.5,82.5,-48,82,-46.5,82,-44.5,81.75,-47,82.25,-46.75,82.75,-43.5,83.25,-40,83.25,-38.5,83.5,-35,83.75,-27,83.5]],A={line:"#3b1209",fur:"#fdbf6b",furD:"#f5a54d",stripe:"#e27e39",cream:"#fdf2e3",creamD:"#f3d9b8",pink:"#fca99d",blush:"#ffbdb4",blushD:"#f58f88",coat:"#fffafa",coatD:"#e3daea",seam:"#6b5f86",tie:"#3172ca",tieD:"#2459a6",board:"#304981",boardL:"#4a67a8",clip:"#a3a5aa",toe:"#c99371"},o1={},n1=t=>o1[t]??(o1[t]=new Path2D(t)),J5={neutral:{eye:1,iris:1,lx:9,ly:-6,brow:[0,0],mouth:"smile",arm:"point",tilt:0},happy:{eye:1,iris:1.06,lx:0,ly:0,brow:[-10,.1],mouth:"grin",arm:"cheer",tilt:.05},wow:{eye:1.13,iris:.8,lx:5,ly:-4,brow:[-34,.1],mouth:"o",arm:"wave",tilt:-.05},flat:{eye:.5,iris:.92,lx:12,ly:4,brow:[14,-.12],mouth:"flat",arm:"hip",tilt:.07},side:{eye:.72,iris:.92,lx:26,ly:2,brow:[4,-.3],mouth:"smirk",arm:"hip",tilt:-.06},cry:{eye:1.02,iris:1.16,lx:0,ly:4,brow:[-6,.55],mouth:"sad",arm:"eye",tilt:.08},think:{eye:.95,iris:.95,lx:16,ly:-20,brow:[-12,.15],mouth:"smirk",arm:"chin",tilt:.09}},G5={point:{e:[846,742],h:[892,632],st:-1.34},cheer:{e:[880,716],h:[932,570],st:-1.2},hip:{e:[888,806],h:[778,884],front:!0},chin:{e:[842,782],h:[716,622],front:!0},eye:{e:[868,720],h:[790,520],front:!0},wave:{e:[872,730],h:[918,580],open:!0}},m1="M402 136 C458 108 540 104 600 122 C700 150 790 215 822 292 C850 340 868 390 860 442 C845 520 760 590 640 613 C520 636 400 630 310 602 C220 573 165 500 165 420 C166 395 175 370 188 350 C215 270 300 180 402 136 Z";function b1(t,e=12){t.lineCap=t.lineJoin="round";const o=(i,a)=>{t.fillStyle=a,t.fill(typeof i=="string"?n1(i):i)},s=(i,a=e,r=A.line)=>{t.strokeStyle=r,t.lineWidth=a,t.stroke(typeof i=="string"?n1(i):i)};return{fill:o,line:s,both:(i,a,r=e)=>{o(i,a),s(i,r)},el:(i,a,r,f,p=0)=>{const m=new Path2D;return m.ellipse(i,a,r,f,p,0,c5),m},at:(i,a,r,f,p=1,m=p)=>{t.save(),t.translate(i,a),t.rotate(r),t.scale(p,m),t.translate(-i,-a),f(),t.restore()},clip:(i,a)=>{t.save(),t.clip(typeof i=="string"?n1(i):i),a(),t.restore()}}}function M1(t,e,o,s={}){const n=J5[e]??J5.neutral,l=s.ph??0,c=(H,M=0)=>Math.sin(o*c5*H+l+M),h=m1,{fill:i,line:a,both:r,el:f,at:p,clip:m}=b1(t);i(h,A.fur),m(h,()=>{for(const H of["M408 128 L446 118 C458 155 466 190 464 224 C462 232 452 226 446 214 C430 190 416 160 408 128 Z","M472 112 L520 110 C531 160 535 205 527 247 C520 252 512 238 506 224 C492 190 480 155 472 112 Z","M563 112 L594 118 C598 165 592 200 578 220 C569 220 566 195 563 170 Z","M170 398 C200 352 240 350 271 364 C262 382 215 382 170 416 Z","M160 444 C205 410 255 415 290 432 C270 446 215 442 160 458 Z","M180 500 C210 488 235 492 256 500 C240 525 225 525 200 540 Z","M777 328 C795 312 820 314 846 322 L862 352 C825 345 800 341 777 328 Z","M779 396 C800 381 830 379 872 384 L872 410 C830 411 800 408 779 396 Z"])i(H,A.stripe);i("M526 282 C515 320 480 365 440 400 C400 440 360 455 300 460 C262 463 245 490 250 530 C256 565 268 590 285 640 L700 660 C780 585 818 530 822 480 C824 438 800 405 755 408 C700 400 640 370 600 340 C560 325 535 300 526 282 Z",A.cream),a("M250 580 C400 634 620 634 790 560",16,A.creamD)}),a("M404 137 C388 142 377 149 368 157",9),a("M580 122 C600 124 616 130 630 137",9);const b=e==="happy"||e==="cry"?1.16:1;for(const[H,M,S]of[[332,498,-.12],[748,455,-.12]])p(H,M,0,()=>{i(f(H,M,43,31,S),A.blush);for(const D of[-27,-9,9,27]){const Z=new Path2D;Z.moveTo(H+D+4,M-D*.12-11),Z.lineTo(H+D-4,M-D*.12+11),a(Z,6,A.blushD)}},b);if(r("M526 409 C540 403 552 403 559 406 C562 412 550 428 542 431 C534 429 522 415 526 409 Z","#f58a86",6),s.whisker!==!1){const H=c(.8)*.03;p(240,475,H,()=>{a("M118 474 C150 460 195 455 240 457",10),a("M138 535 C165 512 200 497 235 492",10)}),p(808,425,-H,()=>{a("M808 407 C840 396 870 392 908 396",10),a("M810 447 C845 447 880 453 906 466",10)})}const y=e==="happy"&&e1(o*.42+l/c5,1)>.62,u=s.blink?.06:Math.min(n.eye,1-(s.tired??0)*.1),k=u<.95?Math.min(1,n.eye):n.eye;for(const[H,M,S]of[[380,388,1],[684,373,-1]]){if(y||u<.1){const G=new Path2D,$=y?-1:1;G.moveTo(H-58,M+12-($>0?14:0)),G.quadraticCurveTo(H,M+12+$*66,H+58,M+12-($>0?14:0)),a(G,15);continue}if(s.tired){const G=new Path2D;G.ellipse(H,M+14,66,74,0,.45,Math.PI-.45),a(G,9+s.tired*4,["","rgba(150,100,170,0.35)","rgba(140,90,165,0.5)","rgba(125,75,155,0.65)"][s.tired])}const D=Math.max(1,k),Z=f(H,M,68*D,70*D);i(Z,"#ffffff");const d=H+S*13+n.lx+(s.lx??0),w=M+3+n.ly,P=n.iris;if(m(Z,()=>{i(f(d,w,55*P,66*P),"#381009"),m(f(d,w,50*P,61*P),()=>{const G=t.createLinearGradient(0,w-10,0,w+58*P);G.addColorStop(0,"rgba(154,80,38,0)"),G.addColorStop(.55,"#95502a"),G.addColorStop(1,"#b86a38"),t.fillStyle=G,t.fillRect(H-100,w-10,200,90)}),i(f(d,w+2,18*P,33*P),"#2a0a05"),i(f(d+S*11,w-30*P,18,18),"#ffffff"),i(f(d-S*16,w+28*P,8,8),"rgba(255,255,255,0.85)"),e==="cry"&&(i(f(d-S*14,w+26,15,13),"rgba(255,255,255,0.9)"),i(f(H,M+74,70,26),"#a9ddf7"))}),a(Z,13),u<.95){const G=M-76+146*(1-u)*.92,$=e==="side"?0:-S*.04;m(f(H,M,76,78),()=>p(H,G,$,()=>{t.fillStyle=A.fur,t.fillRect(H-110,G-160,220,160);const v=new Path2D;v.moveTo(H-100,G),v.lineTo(H+100,G),a(v,14)}))}if(e==="cry"){const G=e1(o*.8+(S>0?0:.45),1),$=H-S*34,v=M+74+G*90;t.save(),t.globalAlpha*=Math.min(1,(1-G)*3);const C=new Path2D;C.moveTo($,v-26),C.bezierCurveTo($+22,v+2,$+18,v+24,$,v+24),C.bezierCurveTo($-18,v+24,$-22,v+2,$,v-26),i(C,"#8fd0f4"),a(C,6,"#4f9fd0"),t.restore()}}for(const[H,M,S]of[[405,274,1],[640,262,-1]]){const D=M+n.brow[0],Z=-S*n.brow[1];p(H,D,Z,()=>{const d=new Path2D;d.moveTo(H-20,D+(S>0?-2:10)),d.quadraticCurveTo(H,D-14,H+20,D+(S>0?10:-2)),a(d,11)})}const T=J(s.open??0),x="M480 447 C492 463 518 463 545 437 C570 456 600 452 612 433",W=(H,M,S=448,D=548)=>{const Z=new Path2D;Z.moveTo(D-H,S+6),Z.quadraticCurveTo(D-H*.4,S+12,D,S-6),Z.quadraticCurveTo(D+H*.45,S+8,D+H,S),Z.bezierCurveTo(D+H,S+M*.7,D+H*.6,S+M,D,S+M),Z.bezierCurveTo(D-H*.6,S+M,D-H,S+M*.7,D-H,S+6),Z.closePath(),i(Z,"#c9504f"),m(Z,()=>i(f(D,S+M+6,H*.78,Math.max(8,M*.52)),A.pink)),a(Z,10)};if(n.mouth==="grin")W(58,62+T*42),a(x,11);else if(n.mouth==="o"){const H=482+T*4,M=f(544,H,30+T*6,35+T*14);i(M,"#c9504f"),m(M,()=>i(f(544,H+34+T*10,26,20),A.pink)),a(M,11)}else if(n.mouth==="flat")if(T>.25){const H=f(546,474,26,6+T*14);r(H,"#c9504f",10)}else a("M504 474 C525 464 565 466 590 474",12);else if(n.mouth==="sad"){const H=new Path2D,M=14+T*22;H.moveTo(508,492+M*.4),H.bezierCurveTo(515,456,578,454,586,488+M*.4),H.bezierCurveTo(560,492+M,534,494+M,508,492+M*.4),i(H,"#c9504f"),a(H,11)}else n.mouth==="smirk"?(T>.25&&r(f(566,466,22,8+T*14),"#c9504f",10),a("M512 456 C530 466 545 460 552 448 C566 464 596 460 610 434",11)):(T>.12&&W(38+T*12,20+T*58),a(x,11))}function d2(t,e,o,s={}){const n=J5[e]??J5.neutral,l=G5[s.arm??n.arm]??G5.point,c=s.ph??0,h=(E,L=0)=>Math.sin(o*c5*E+c+L),i=12,{fill:a,line:r,both:f,el:p,at:m,clip:b}=b1(t),y=h(e==="happy"||e==="wow"?1.5:.75),u=[];for(let E=0;E<=26;E++){const L=E/26,R=1-L,F=178+y*26,s5=985-y*12;u.push([R*R*R*370+3*R*R*L*270+3*R*L*L*(150+y*14)+L*L*L*F,R*R*R*1062+3*R*R*L*1120+3*R*L*L*1110+L*L*L*s5,48+6*Math.sin(L*3)])}for(const[E,L,R]of u)a(p(E,L,R+i/2,R+i/2),A.line);u.forEach(([E,L,R],F)=>{a(p(E,L,R-i/2,R-i/2),F>20?A.cream:A.fur)});for(const E of[7,11,15]){const[L,R,F]=u[E],[s5,p5]=u[E+1],S5=Math.atan2(p5-R,s5-L);m(L,R,S5,()=>{a(p(L,R,13,F-i/2-1),A.stripe)})}const k=s.walk?[Math.max(0,h(2.4)),Math.max(0,-h(2.4))]:[0,0];["M335 1060 L356 1152 C324 1162 311 1196 320 1226 C338 1268 442 1276 490 1241 C513 1215 511 1190 498 1172 L560 1085 Z","M562 1085 L620 1177 C608 1205 615 1238 650 1252 C720 1276 792 1262 808 1225 C818 1188 790 1153 747 1144 L772 1060 Z"].forEach((E,L)=>{t.save(),t.translate(0,-k[L]*34),a(E,A.fur),b(E,()=>{a(L?p(714,1212,104,62,.05):p(410,1214,106,62,-.05),A.cream);for(const R of L?["M775 1078 C745 1088 715 1100 702 1120 C730 1116 755 1112 780 1108 Z"]:["M340 1086 C370 1094 420 1102 440 1128 C405 1124 370 1116 340 1112 Z"])a(R,A.stripe)}),r(E);for(const R of L?["M722 1250 C733 1238 732 1222 722 1210","M766 1242 C776 1230 774 1214 762 1202"]:["M362 1240 C350 1228 350 1212 360 1200","M404 1252 C394 1240 394 1222 402 1210"])r(R,7,A.toe);t.restore()});const x=1+h(.55)*.006;t.save(),t.translate(560,1100),t.scale(1,x),t.translate(-560,-1100);const W="M352 628 C335 700 322 830 300 930 C290 980 276 1015 270 1045 C360 1085 470 1104 580 1102 L598 1034 L608 1091 C690 1093 775 1071 834 1037 C822 965 796 885 772 805 C764 760 770 690 742 640 L660 600 Z",H="M362 622 C290 652 228 712 212 778 C200 840 238 890 302 902 L380 800 Z",M=l,S=M.st!==void 0?h(.9)*8:M.open?h(2.2)*14:h(.7)*4,D=[716,700],Z=[M.e[0]+S*.4,M.e[1]],d=[M.h[0]+S,M.h[1]+h(1.1)*5],w=d[0]-Z[0],P=d[1]-Z[1],G=Math.hypot(w,P)||1,$=[d[0]-w/G*38,d[1]-P/G*38],v=new Path2D;v.moveTo(D[0],D[1]),v.quadraticCurveTo(Z[0],Z[1],$[0],$[1]);const C=(E,L)=>{t.strokeStyle=L,t.lineWidth=E,t.stroke(v)},O="M684 622 L716 662 L677 684 L712 714 C672 790 628 850 590 912";r(W,i*1.6),r(H,i*1.6),a(H,A.coat),a(W,A.coat),b(W,()=>{a("M340 620 C420 672 610 684 740 640 L740 590 L340 590 Z",A.coatD),a("M290 1000 C450 1068 700 1066 850 990 L850 1130 L260 1130 Z","#f3ecf5"),a("M462 626 L586 906 L638 616 Z","#ffffff"),a("M462 626 C520 655 590 655 638 616 L630 660 C585 690 520 690 480 666 Z","#e8e2ee"),r("M462 626 C495 735 545 850 586 912",9),r("M638 616 C634 740 604 850 586 912",9)}),f("M553 690 L540 782 L586 902 L614 780 L586 690 Z",A.tie,9),a("M586 896 L560 830 C585 838 600 830 612 790 Z",A.tieD),f("M566 632 L537 662 L553 692 L586 692 L607 660 Z",A.tie,9),r("M470 634 L514 690 L538 660",8),r("M606 660 L621 684 L636 622",8),r("M410 640 L392 676 L446 692",7,A.seam),r(O,7,A.seam),r("M586 912 L598 1034",7,A.seam),a(p(616,927,15,15),A.seam),a(p(616,927,11,11),A.coatD),r("M779 880 L688 903 C690 950 700 1000 716 1024 C722 1034 780 1018 812 1000",7,A.seam),r("M694 942 L790 918",7,A.seam),r("M330 930 C318 960 300 990 294 1012 C300 1032 400 1042 420 1022 C430 1004 436 980 438 955",7,A.seam),m(300,800,h(.6)*.016+(l===G5.cheer?.05:0),()=>{const E="M284 688 L505 722 C512 724 516 729 518 737 L555 964 C556 975 550 978 540 976 L322 922 C315 920 312 915 310 905 L275 699 C274 690 277 687 284 688 Z";a("M330 935 L540 990 L552 984 L440 940 Z",A.coatD),f(E,A.board),b(E,()=>{r("M500 726 L548 980",14,A.boardL),a("M292 700 L350 709 L384 925 L330 912 Z","rgba(255,255,255,0.06)")}),m(388,707,.14,()=>{const R=new Path2D;R.roundRect(336,688,106,40,11),f(R,A.clip,10),r("M348 700 L430 700",6,"#d3d5da")}),a("M266 768 C290 752 316 764 332 790 C304 800 284 822 280 858 L262 850 Z",A.coat),r("M256 772 C284 752 314 762 330 786",8),f("M328 784 C366 784 383 810 382 838 C381 872 354 892 326 892 C296 890 278 868 279 838 C281 806 300 785 328 784 Z",A.cream,11),r("M374 818 C364 816 358 820 354 826",7,A.toe),r("M379 850 C368 848 360 852 356 858",7,A.toe)}),t.restore();const _=()=>{C(104+i*2,A.line),b(W,()=>a(p(D[0]+6,D[1]+4,76,72),A.coat)),C(104,A.coat),b(W,()=>r(O,7,A.seam));const E=[-P/G,w/G],L=[$[0]-w/G*14,$[1]-P/G*14],R=new Path2D;R.moveTo(L[0]+E[0]*50,L[1]+E[1]*50),R.quadraticCurveTo(L[0]-w/G*14,L[1]-P/G*14,L[0]-E[0]*50,L[1]-E[1]*50),r(R,7,A.seam)},N=()=>{const E=d[0],L=d[1];if(l.st!==void 0){const R=l.st+h(.9)*.05,F=E+Math.cos(R)*372,s5=L+Math.sin(R)*372,p5=new Path2D;p5.moveTo(E,L),p5.lineTo(F,s5),r(p5,25),r(p5,9,"#7c6f78"),f(p(F,s5,20,20),"#ffffff",10)}if(l.open)m(E,L,-.1+S*.01,()=>{for(const[R,F]of[[-2.35,40],[-1.57,50],[-.8,40]])a(p(E+Math.cos(R)*F,L+Math.sin(R)*F,31,31),A.line);a(p(E,L,59,55),A.line);for(const[R,F]of[[-2.35,40],[-1.57,50],[-.8,40]])a(p(E+Math.cos(R)*F,L+Math.sin(R)*F,20,20),A.cream);a(p(E,L,48,44),A.cream),a(p(E,L+10,20,16),A.pink);for(const[R,F]of[[-2.35,40],[-1.57,50],[-.8,40]])a(p(E+Math.cos(R)*F*.92,L+Math.sin(R)*F*.92,9,9),A.pink)});else{f(p(E,L,54,52),A.cream);const R=l===G5.hip||l===G5.chin||l===G5.eye?-1:1;for(const F of[-14,14]){const s5=new Path2D;s5.moveTo(E+R*46,L+F-2),s5.quadraticCurveTo(E+R*30,L+F-10,E+R*18,L+F),r(s5,7,A.toe)}}};l.front||_();const X=m1,z=h(1.15,.6)*5;t.save(),t.translate(520,610+z*.6),t.rotate(n.tilt+h(.6,.8)*.022),t.translate(-520,-610);const V=Math.max(0,Math.sin(o*1.7+c)-.93)*14*Math.sin(o*40),e5=e==="flat"||e==="cry"?.1:e==="wow"?-.05:0,K="M186 356 C150 260 140 150 160 75 C168 45 195 35 225 46 C300 62 360 95 404 138 L420 330 Z",n5="M578 122 C630 70 700 25 765 8 C795 2 808 22 818 60 C838 130 840 210 822 300 L600 330 Z",q=E=>{m(290,290,-e5+V*.08,()=>E(0)),m(720,270,e5,()=>E(1))};q(E=>r(E?n5:K,i*2)),r(X,i*2),q(E=>{const L=E?n5:K;a(L,A.fur),b(L,()=>{a(E?"M782 38 C740 50 690 95 667 152 C720 180 775 225 808 268 C825 190 820 100 782 38 Z":"M197 72 C240 72 300 115 327 180 C270 210 225 260 200 318 C165 220 160 130 197 72 Z",A.pink),a(E?"M667 152 C680 130 710 115 742 118 L730 135 L760 138 L748 152 L775 162 L765 175 L785 190 L772 196 L786 222 C745 215 700 185 660 160 Z":"M330 182 C310 150 280 140 243 142 L258 158 L228 166 L245 182 L220 196 L236 206 L217 226 L232 232 L216 270 C250 262 290 215 330 182 Z",A.cream)})}),M1(t,e,o,s),s.hat&&s.hat(t),t.restore(),l.front&&_(),N()}const j={line:"#3b1209",fur:"#fdb95f",cream:"#fff1de",stripe:"#e27e39",pink:"#fca99d",coat:"#fffaf6",tie:"#2f7be0",pip:"#4d6fc4",pipD:"#38549c",beak:"#ffa52e",bag:"#ffd23f",white:"#ffffff"},a1=t=>{let e=t>>>0;return()=>{e=e+1831565813|0;let o=Math.imul(e^e>>>15,1|e);return o=o+Math.imul(o^o>>>7,61|o)^o,((o^o>>>14)>>>0)/4294967296}},D5={},A5=(t,e={})=>{const{map:o,...s}=e;if(o)return new THREE.MeshStandardMaterial({map:o,roughness:.72,...s});const n=t+JSON.stringify(s);return D5[n]??(D5[n]=new THREE.MeshStandardMaterial({color:t,roughness:.72,...s}))},W1=(t,e=j.line)=>{var o;return D5[o="L"+t+e]??(D5[o]=(()=>{const s=new THREE.MeshBasicMaterial({color:e,side:THREE.BackSide});return s.onBeforeCompile=n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 sn;`).replace("#include <project_vertex>",`#include <project_vertex>
mvPosition.xyz += normalize(normalMatrix * sn) * `+t.toFixed(4)+"; gl_Position = projectionMatrix * mvPosition;")},s.customProgramCacheKey=()=>"L"+t,s})())};function Z1(t){if(t.attributes.sn)return;t.attributes.normal||t.computeVertexNormals();const e=t.attributes.position,o=t.attributes.normal,s=new Map,n=[],l=new Float32Array(e.count*3);for(let c=0;c<e.count;c++){const h=[e.getX(c),e.getY(c),e.getZ(c)].map(a=>Math.round(a*2e3)).join();n.push(h);const i=s.get(h)??[0,0,0];i[0]+=o.getX(c),i[1]+=o.getY(c),i[2]+=o.getZ(c),s.set(h,i)}n.forEach((c,h)=>{const i=s.get(c),a=Math.hypot(...i)||1;l[h*3]=i[0]/a,l[h*3+1]=i[1]/a,l[h*3+2]=i[2]/a}),t.setAttribute("sn",new THREE.BufferAttribute(l,3))}function B(t,e,o={}){const s=new THREE.Mesh(t,typeof e=="string"?A5(e):e);s.castShadow=o.shadow!==!1,s.receiveShadow=o.recv!==!1;const n=o.line??.014;if(n){Z1(t);const l=new THREE.Mesh(t,W1(n));s.add(l),s.userData.line=l}return o.p&&s.position.set(...o.p),o.r&&s.rotation.set(...o.r),o.s&&(Array.isArray(o.s)?s.scale.set(...o.s):s.scale.setScalar(o.s)),o.to&&o.to.add(s),s}const b5={},i5=(t=32)=>{var e;return b5[e="b"+t]??(b5[e]=new THREE.SphereGeometry(1,t,Math.round(t*.7)))},k5=(t=1,e=1,o=24)=>{var s;return b5[s=`c${t},${e},${o}`]??(b5[s]=new THREE.CylinderGeometry(t,e,1,o))};function l5(t,e,o,s=.04){const n=new THREE.Shape,l=-t/2+s,c=-e/2+s,h=t-s*2,i=e-s*2,a=Math.min(s,h/2,i/2)*.9;n.moveTo(l+a,c),n.lineTo(l+h-a,c),n.quadraticCurveTo(l+h,c,l+h,c+a),n.lineTo(l+h,c+i-a),n.quadraticCurveTo(l+h,c+i,l+h-a,c+i),n.lineTo(l+a,c+i),n.quadraticCurveTo(l,c+i,l,c+i-a),n.lineTo(l,c+a),n.quadraticCurveTo(l,c,l+a,c);const r=new THREE.ExtrudeGeometry(n,{depth:Math.max(.001,o-s*2),bevelEnabled:!0,bevelSize:s,bevelThickness:s,bevelSegments:3,curveSegments:6});return r.translate(0,0,-(o-s*2)/2),r}function w5(t,e,o){const s=document.createElement("canvas");s.width=t,s.height=e;const n=s.getContext("2d");o?.(n,t,e);const l=new THREE.CanvasTexture(s);return l.colorSpace=THREE.SRGBColorSpace,l.anisotropy=4,l.userData={g:n,c:s},l}function s1(t,e,o,s,n,l={}){const c=new THREE.Group,h=l.shape??((a,r,f)=>[a,r,f]),i=(a,r)=>{const f=new THREE.SphereGeometry(1,56,56,a,Math.PI),p=f.attributes.position,m=f.attributes.uv;for(let b=0;b<p.count;b++){const[y,u,k]=h(p.getX(b),p.getY(b),p.getZ(b));p.setXYZ(b,y*t,u*e,k*o),m.setXY(b,y/2+.5,u/2+.5)}return f.computeVertexNormals(),B1(f,t,e,o),B(f,r,{to:c,line:l.line??.016})};return i(0,A5("",{map:s})),i(Math.PI,A5("",{map:n})),c}function B1(t,e,o,s){const n=t.attributes.position,l=t.attributes.normal;for(let c=0;c<n.count;c++)if(Math.abs(n.getZ(c))<.001){const h=n.getX(c)/(e*e),i=n.getY(c)/(o*o),a=Math.hypot(h,i)||1;l.setXYZ(c,h/a,i/a,0)}}function $5(t,e,o,s,n){const l=B(k5(o,e),s,{to:t,line:n}),c=new THREE.Vector3(0,1,0);return l.userData.set=(h,i)=>{const a=new THREE.Vector3(...h),r=new THREE.Vector3(...i),f=r.clone().sub(a),p=f.length()||.001;l.position.copy(a).addScaledVector(f,.5),l.scale.set(1,p,1),l.quaternion.setFromUnitVectors(c,f.divideScalar(p))},l}const j5={point:{R:[[.62,.72,.16],[.74,1,.34]],L:[[-.55,.62,.16],[-.42,.56,.48]],st:[.35,1,.12]},cheer:{R:[[.66,.92,.1],[.84,1.3,.2]],L:[[-.66,.92,.1],[-.84,1.3,.2]]},hip:{R:[[.72,.68,0],[.42,.5,.26]],L:[[-.72,.68,0],[-.42,.5,.26]]},chin:{R:[[.56,.6,.34],[.26,.96,.62]],L:[[-.56,.62,.24],[-.05,.62,.55]]},wow:{R:[[.62,.86,.28],[.7,1.22,.5]],L:[[-.62,.86,.28],[-.7,1.22,.5]]},down:{R:[[.56,.6,.06],[.58,.36,.18]],L:[[-.56,.6,.06],[-.58,.36,.18]]},show:{R:[[.64,.72,.3],[.9,.84,.58]],L:[[-.64,.72,.3],[-.9,.84,.58]]},grab:{R:[[.5,.7,.4],[.3,.82,.72]],L:[[-.5,.7,.4],[-.3,.82,.72]]}},I1={neutral:"point",happy:"cheer",wow:"wow",flat:"hip",side:"hip",cry:"chin",think:"chin"};function O1(){var H;const t=new THREE.Group,e=new THREE.Group,o=new THREE.Group;t.add(e),e.add(o);const s=640,n=w5(s,s,M=>{M.fillStyle=j.coat,M.fillRect(0,0,s,s),M.lineCap=M.lineJoin="round";const S=(d,w,...P)=>{M.strokeStyle=w,M.lineWidth=d,M.beginPath(),P.forEach(([G,$],v)=>v?M.lineTo(G,$):M.moveTo(G,$)),M.stroke()},D=(d,...w)=>{M.fillStyle=d,M.beginPath(),w.forEach(([P,G],$)=>$?M.lineTo(P,G):M.moveTo(P,G)),M.closePath(),M.fill()};D("#dfeaff",[215,0],[320,330],[425,0]),D("#ffffff",[250,0],[320,90],[390,0]),D(j.tie,[296,84],[344,84],[362,250],[320,306],[278,250]),D("#1f5fb8",[292,40],[348,40],[338,92],[302,92]),S(9,j.line,[296,92],[278,250],[320,306],[362,250],[344,92]),S(9,j.line,[292,44],[302,92],[338,92],[348,44]),D("#ffffff",[215,0],[320,335],[250,215],[196,190],[218,150],[165,110],[180,0]),D("#ffffff",[425,0],[320,335],[390,215],[444,190],[422,150],[475,110],[460,0]),S(9,j.line,[215,0],[320,335],[320,640]),S(9,j.line,[425,0],[320,335]);const Z="#8d7fae";S(8,Z,[180,60],[165,110],[218,150],[196,190],[250,215],[320,335]),S(8,Z,[460,60],[475,110],[422,150],[444,190],[390,215],[320,335]);for(const d of[400,490])M.fillStyle=j.line,M.beginPath(),M.arc(346,d,13,0,7),M.fill();for(const d of[130,415])S(8,Z,[d,420],[d+95,420],[d+95,520],[d+5,520],[d,420])}),l=w5(8,8,M=>{M.fillStyle=j.coat,M.fillRect(0,0,8,8)}),c=s1(.5,.47,.4,n,l,{shape:(M,S,D)=>{const Z=.98-S*.24,d=Math.max(-.82,S);return[M*Z*(S<-.82,1),d,D*Z]}});c.position.set(0,.62,0),e.add(c);for(const M of[-1,1]){const S=new THREE.Group;S.position.set(M*.21,0,0),t.add(S),B(k5(.13,.13),j.fur,{to:S,p:[0,.2,0],s:[1,.3,1]}),B(i5(),j.cream,{to:S,p:[0,.1,.07],s:[.19,.11,.24]}),t.userData[M<0?"legL":"legR"]=S}const h=new THREE.Group;h.position.set(-.22,.32,-.28),e.add(h);{const M=new THREE.CatmullRomCurve3([[0,0,0],[-.22,-.02,-.12],[-.46,.1,-.12],[-.56,.36,-.06],[-.48,.56,0]].map(S=>new THREE.Vector3(...S)));B(new THREE.TubeGeometry(M,40,.095,16),j.fur,{to:h}),B(i5(),j.cream,{to:h,p:[-.475,.575,.002],s:[.105,.13,.105]});for(const S of[.35,.55,.74]){const D=M.getPointAt(S),Z=M.getTangentAt(S);B(k5(.099,.099),j.stripe,{to:h,line:0,p:D.toArray(),s:[1,.05,1]}).quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),Z)}}o.position.set(0,1.06,.02);const i=[.74,.545,.6],a=new THREE.Group;a.position.set(0,.42,.02),o.add(a);const r=Math.round(1100*N5),f=Math.round(806*N5),p=w5(r,f),m=w5(r,f,M=>{M.fillStyle="#fdbf6b",M.fillRect(0,0,r,f),M.fillStyle=j.stripe;for(const S of[200,330,460])M.beginPath(),M.ellipse(r/2,S,170-Math.abs(S-330)*.3,26,0,0,7),M.fill();for(const S of[0,r])for(const D of[330,420])M.beginPath(),M.ellipse(S,D,190,17,0,0,7),M.fill()}),b=(M,S,D)=>{const Z=1+.06*Math.exp(-((S+.18)**2)/.18);return[M*Z,S,D]};a.add(s1(...i,p,m,{shape:b,line:.018}));for(const M of[-1,1]){const S=new THREE.Shape;S.moveTo(-.25,0),S.quadraticCurveTo(-.2,.36,-.04,.56),S.quadraticCurveTo(0,.6,.04,.56),S.quadraticCurveTo(.2,.36,.25,0),S.closePath();const D=new THREE.Group;D.position.set(M*.44,.27,-.04),D.scale.set(.96,.84,.95),a.add(D),t.userData[M<0?"earL":"earR"]=D,B(new THREE.ExtrudeGeometry(S,{depth:.06,bevelEnabled:!0,bevelSize:.045,bevelThickness:.05,bevelSegments:5,curveSegments:14}),j.fur,{to:D,line:.018,p:[0,0,-.05]});const Z=new THREE.Shape;Z.moveTo(-.15,.06),Z.quadraticCurveTo(-.13,.3,0,.45),Z.quadraticCurveTo(.13,.3,.15,.06),Z.closePath(),B(new THREE.ShapeGeometry(Z,12),j.pink,{to:D,line:0,shadow:!1,p:[0,0,.064]})}for(const M of[-1,1])for(const[S,D]of[[-.08,.1],[-.19,-.16]]){const Z=B(k5(.011,.007,8),A5(j.line,{roughness:1}),{to:a,line:0,p:[M*.79,S-.03,.22],s:[1,.3,1],r:[0,0,Math.PI/2+M*D]});((H=t.userData).wh??(H.wh=[])).push(Z)}const y=new THREE.Group;a.add(y);for(const[M,S,D,Z]of[[-.2,.5,.75,.2],[-.07,.55,.2,.28],[.08,.55,-.35,.24],[.2,.5,-.95,.2]])B(new THREE.ConeGeometry(.055,Z,12),j.stripe,{to:y,line:.012,p:[M-Math.sin(D)*Z*.4,S+Math.cos(D)*Z*.4,.06],r:[0,0,D]});const u={};for(const M of["R","L"]){const S=M==="R"?1:-1;u[M]={s:S,up:$5(e,.115,.125,j.coat),lo:$5(e,.125,.14,j.coat),el:B(i5(20),j.coat,{to:e,s:.122,line:0}),sh:B(i5(20),j.coat,{to:e,s:.13,line:0}),hand:B(i5(),j.cream,{to:e,s:[.125,.12,.12]})}}const k=$5(e,.022,.014,"#7a5a48",.01),T=B(i5(16),j.white,{to:e,s:.035,line:.01});let x="";const W=(M={},S=0)=>{const D=M.mood??"neutral",Z=typeof M.arm=="object"?M.arm:j5[M.arm??I1[D]]??j5.point,d=M.ph??0,w=(C,O=0)=>Math.sin(S*Math.PI*2*C+d+O),P=D==="happy"||D==="wow";if(!M.fkey||M.fkey!==x){x=M.fkey;const C=p.userData.g;C.setTransform(1,0,0,1,0,0),C.fillStyle="#fdbf6b",C.fillRect(0,0,r,f);const O=r/716;if(C.setTransform(O,0,0,f/520,-154*O,-100*f/520),M1(C,D,S,{ph:d,open:M.open??0,blink:M.blink??((S*.9+d)%3.3<.14&&!M.still),tired:M.tired,whisker:!1,lx:M.look??0}),M.eyes==="swirl")for(const[_,N,X]of[[380,388,1],[684,373,-1]]){C.fillStyle="#fff",C.beginPath(),C.ellipse(_,N,78,80,0,0,7),C.fill(),C.strokeStyle=j.line,C.lineWidth=13,C.stroke(),C.lineWidth=12,C.beginPath();for(let z=0;z<=90;z++){const V=z/90,e5=X*(V*15+S*5),K=4+V*60;C[z?"lineTo":"moveTo"](_+Math.cos(e5)*K,N+Math.sin(e5)*K)}C.stroke(),C.lineWidth=15,C.strokeStyle="rgba(125,75,155,0.6)",C.beginPath(),C.ellipse(_,N+14,82,88,0,.5,Math.PI-.5),C.stroke()}M.pale&&(C.setTransform(1,0,0,1,0,0),C.globalCompositeOperation="multiply",C.fillStyle=`rgba(170,190,235,${M.pale})`,C.fillRect(0,0,r,f),C.globalCompositeOperation="source-over"),p.needsUpdate=!0}y.visible=!!M.mess;const G=M.walk?Math.abs(w(2.4))*.08:P&&!M.still?Math.abs(w(.95))*.05:0,$=M.still?0:w(.55);e.position.y=G,e.scale.set(1-$*.004,1+$*.008,1),e.rotation.set(M.bend??0,0,(M.lean??0)+(M.still?0:w(.6)*.012)),o.rotation.set((M.pitch??0)+(M.still?0:w(.75,.8)*.02),M.yaw??0,(M.roll??0)+(M.still?0:w(.6,.6)*.025),"YXZ"),o.scale.set(1+(M.open??0)*.006,1-(M.open??0)*.01,1),h.rotation.set(0,w(P?1.5:.75)*.3,w(P?1.5:.75,1)*.12);const v=D==="flat"||D==="cry"?.3:D==="wow"?-.08:0;t.userData.earL.rotation.z=.27+v,t.userData.earR.rotation.z=-.27-v-Math.max(0,Math.sin(S*1.7+d)-.93)*2;for(const[C,O]of[["legL",0],["legR",Math.PI]]){const _=M.walk?w(1.2,O):0;t.userData[C].position.set(t.userData[C].position.x,Math.max(0,_)*.12,_*.12)}for(const C of["R","L"]){const O=u[C],[_,N]=Z[C],X=M.still?0:w(P?1.6:.8,O.s)*(P?.05:.018),z=[O.s*.34,.9,.05],V=[_[0]+X*.4,_[1]+X*.3,_[2]],e5=[N[0]+X*O.s*.4,N[1]+X,N[2]],K=[0,1,2].map(E=>e5[E]-V[E]),n5=Math.hypot(...K),q=[0,1,2].map(E=>e5[E]-K[E]/n5*.06);if(O.sh.position.set(...z),O.el.position.set(...V),O.up.userData.set(z,V),O.lo.userData.set(V,q),O.hand.position.set(...e5),C==="R"){const E=!!(Z.st&&M.stick!==!1);if(k.visible=T.visible=E,E){const L=new THREE.Vector3(...Z.st).normalize(),R=[e5[0]+L.x*.72,e5[1]+L.y*.72,e5[2]+L.z*.72];k.userData.set(e5,R),T.position.set(...R)}}}};return W({},0),{g:t,body:e,head:o,hc:a,arms:u,set:W}}function z1(t,e,o,s,n,l){t.setTransform(1,0,0,1,0,0),t.fillStyle=j.pip,t.fillRect(0,0,e,o),t.setTransform(e/1e3,0,0,o/1e3,0,0),t.lineCap=t.lineJoin="round";const c=(f,p,m,b,y,u=0)=>{t.fillStyle=y,t.beginPath(),t.ellipse(f,p,m,b,u,0,7),t.fill()};t.fillStyle="#ffffff",t.beginPath(),t.moveTo(500,215),t.bezierCurveTo(430,110,170,130,165,340),t.bezierCurveTo(165,520,340,560,500,560),t.bezierCurveTo(660,560,835,520,835,340),t.bezierCurveTo(830,130,570,110,500,215),t.fill(),c(500,850,330,330,"#ffffff"),c(500,590,330,40,"rgba(120,140,200,0.18)");const h={neutral:[1,1,0,0],happy:[1,1.05,0,-14],wow:[1.14,.72,0,-34],flat:[.5,.95,.16,6],side:[.66,.95,.3,4],cry:[1,1.12,-.5,-8],think:[.95,.95,-.18,-14]}[s]??[1,1,0,0],i=s==="think"?-22:0,a=l.look??0,r=l.blink||s==="happy"&&(n*.42+.3)%1>.62;for(const[f,p]of[[325,1],[675,-1]]){if(r)t.strokeStyle=j.line,t.lineWidth=19,t.beginPath(),t.moveTo(f-62,335+(l.blink?0:20)),t.quadraticCurveTo(f,335+(l.blink?34:-56),f+62,335+(l.blink?0:20)),t.stroke();else{const y=84*h[0]**.3,u=h[1];c(f,335,y+9,y+15,j.line),c(f,335,y-3,y+3,"#ffffff"),t.save(),t.beginPath(),t.ellipse(f,335,y-3,y+3,0,0,7),t.clip();const k=f+p*13+a,T=339+i;if(c(k,T,66*u,76*u,"#141a3c"),c(k,T+28*u,48*u,42*u,"#4a7ae0"),c(k,T+6,28*u,40*u,"#0b1030"),c(k+p*14,T-32*u,23,23,"#ffffff"),c(k-p*20,T+34*u,11,11,"rgba(255,255,255,0.9)"),s==="cry"&&c(f,427,90,34,"#a9ddf7"),h[0]<.9){const x=243+176*(1-h[0]);t.fillStyle="#ffffff",t.fillRect(f-110,x-200,220,200),t.strokeStyle=j.line,t.lineWidth=17,t.beginPath(),t.moveTo(f-100,x),t.lineTo(f+100,x),t.stroke()}t.restore()}const b=s==="cry"?1.7:1;if(t.save(),t.translate(f+p*6,212+h[3]),t.rotate(p*h[2]),t.scale(b,b),t.strokeStyle=j.line,t.lineWidth=17,t.beginPath(),t.moveTo(-34,6),t.quadraticCurveTo(0,s==="cry"?6:-16,34,6),t.stroke(),t.restore(),c(f-p*85,455,54,34,"#ff9fa8"),s==="cry"){const y=(n*.8+(p>0?0:.45))%1;c(f-p*30,440+y*110,20,28,"#6fc2f2")}}}const y1={down:.25,cheer:2.5,wow:1.7,ask:[.3,2.75],hip:.7,think:[.3,1.9],hug:.55,flap:"flap"};function A1(){const t=new THREE.Group,e=new THREE.Group;t.add(e);let o="";const s=Math.round(760*N5),n=w5(s,s),l=w5(8,8,b=>{b.fillStyle=j.pip,b.fillRect(0,0,8,8)}),c=[.56,.66,.5],h=s1(...c,n,l,{shape:(b,y,u)=>{const k=1+.13*Math.sin((y-.15)*-1.6);return[b*k,y,u*k]},line:.018});h.position.y=.74,e.add(h);for(const[b,y]of[[-.05,.5],[0,0],[.05,-.5]])B(new THREE.CapsuleGeometry(.03,.13,6,12),j.pip,{to:e,p:[b*1.6,1.44,0],r:[0,0,y]});const i=B(i5(),j.beak,{to:e,s:[.125,.05,.12],p:[0,.85,.49]}),a=B(i5(),"#e8842a",{to:e,s:[.1,.04,.1],p:[0,.82,.47]}),r=B(i5(20),"#7c1f2b",{to:e,line:0,s:[.09,.05,.05],p:[0,.83,.49]}),f={};for(const b of[-1,1]){const y=new THREE.Group;y.position.set(b*.51,.86,.04),e.add(y),B(i5(),j.pipD,{to:y,s:[.09,.27,.17],p:[b*.02,-.22,0]}),f[b]=y;const u=B(i5(),j.beak,{to:t,s:[.17,.07,.2],p:[b*.23,.07,.14]});f["f"+b]=u}const p=new THREE.Group;e.add(p),B(l5(.78,.74,.3,.1),j.bag,{to:p,p:[0,.74,-.56]}),B(l5(.5,.3,.12,.05),"#ffb52e",{to:p,p:[0,.6,-.74]});for(const b of[-1,1]){const y=new THREE.CatmullRomCurve3([[.3,1.12,-.42],[.37,1.13,0],[.42,.84,.34],[.46,.55,.28],[.42,.42,-.4]].map(([u,k,T])=>new THREE.Vector3(b*u*1.03,k,T)));B(new THREE.TubeGeometry(y,40,.042,10),j.bag,{to:p,line:.011})}const m=(b={},y=0)=>{const u=b.mood??"neutral",k=b.ph??1.3,T=(Z,d=0)=>Math.sin(y*Math.PI*2*Z+k+d),x=u==="happy"||u==="wow",W=u==="cry",H=(b.open??(u==="wow"?.7:0))*(W?.55:1);(!b.fkey||b.fkey!==o)&&(o=b.fkey,z1(n.userData.g,s,s,u,y,{look:b.look,blink:b.blink??((y*.8+k)%2.9<.13&&!b.still)}),n.needsUpdate=!0);const M=b.walk?Math.abs(T(2.6))*.1:x&&!b.still?Math.abs(T(1.2))*.09:0;e.position.y=M,e.rotation.set(b.pitch??0,b.yaw??0,(b.roll??0)+(b.walk?T(1.3)*.12:b.still?0:T(.7)*.03));const S=b.still?0:T(1.2)*.02;e.scale.set(1-S,1+S,1-S),i.position.y=.855+H*.02,i.rotation.x=W?.35:-H*.35,r.scale.x=W?.06:.09,a.scale.x=W?.075:.1,a.position.y=.825-H*.05,a.rotation.x=H*.5,r.visible=H>.05,r.scale.y=.03+H*.045,r.position.z=.51;const D=typeof b.arm=="object"?b.arm:y1[b.arm??(x?"cheer":"down")]??.25;for(const[Z,d]of[[-1,0],[1,1]]){const w=D==="flap"?1.4+T(4)*.9:Array.isArray(D)?D[d]:D;f[Z].rotation.z=Z*(w+(b.still?0:T(x?3:.9,Z)*(x?.22:.06))),f["f"+Z].position.y=.07+(b.walk?Math.max(0,T(1.3,Z*1.57))*.12:M*.6)}};return m({},0),{g:t,body:e,set:m}}function $1(t,e,o={}){const s=document.createElement("canvas"),n=new THREE.WebGLRenderer({canvas:s,antialias:!0,alpha:!0,preserveDrawingBuffer:!0});n.setPixelRatio(1),n.setSize(t,e,!1),n.shadowMap.enabled=!0,n.shadowMap.type=THREE.PCFShadowMap,n.outputColorSpace=THREE.SRGBColorSpace,n.toneMapping=THREE.NoToneMapping;const l=new THREE.PerspectiveCamera(32,t/e,.1,200);return{canvas:s,r:n,cam:l,shot:(h,i,a=32,r=0,f)=>{l.position.set(...h),l.fov=a,l.up.set(0,1,0),l.lookAt(...i),l.rotateZ(r),l.updateProjectionMatrix(),f&&(l.projectionMatrix.elements[8]=1-f[0]*2,l.projectionMatrix.elements[9]=f[1]*2-1)},scene:h=>n.render(h,l)}}function k1(t,e={}){t.add(new THREE.HemisphereLight(e.sky??"#fff4e4",e.ground??"#ecd6f2",e.fill??2.15));const o=new THREE.DirectionalLight(e.key??"#fff1d8",e.keyI??1.75);o.position.set(...e.keyP??[-3,4.4,6]),o.castShadow=!0,o.shadow.mapSize.set(e.sm??1536,e.sm??1536);const s=e.area??4.5;Object.assign(o.shadow.camera,{left:-s,right:s,top:s,bottom:-s,near:.5,far:24}),o.shadow.bias=-6e-4,o.shadow.normalBias=.03,o.shadow.radius=4,t.add(o,o.target);for(const[n,l]of[[e.rim??"#7fd4ff",4],[e.rim2??"#ff9ad5",-4]]){const c=new THREE.DirectionalLight(n,e.rimI??1.6);c.position.set(l,2.5,-4),t.add(c)}return o}const F1="'Study','M PLUS Rounded 1c','Hiragino Maru Gothic ProN','Yu Gothic',sans-serif",Y="#2b2140",t5="#e5304a",_1="#8b83a3",i1={},r1=/(?:\p{Regional_Indicator}{2}|[#*0-9]\uFE0F?\u20E3|\p{Extended_Pictographic}(?:\uFE0F|\p{Emoji_Modifier})?(?:\u200D\p{Extended_Pictographic}\uFE0F?)*)/u,w1=t=>[...t].map(e=>e.codePointAt(0).toString(16)).filter(e=>e!=="fe0f").join("-"),E1=t=>!/^[©®™↔↕▶◀☀-☁✔✖➕➖➗ℹ〰]$/u.test(t);async function Y1(t,e){const o=new Set;for(const s of t.matchAll(new RegExp(r1,"gu")))E1(s[0])&&o.add(w1(s[0]));await Promise.all([...o].filter(s=>!i1[s]).map(async s=>{const n=new Image;n.src=`${e}art/${s}.svg`;try{await n.decode();const l=document.createElement("canvas");l.width=l.height=360,l.getContext("2d").drawImage(n,0,0,360,360),i1[s]=l}catch{console.warn("イラストがない："+s),window.ART_MISS=(window.ART_MISS??[]).concat(s)}}))}const U5=new Map;function a5(t){if(t=String(t),U5.has(t))return U5.get(t);const e=[];let o=0,s=0,n=0,l="";const c=()=>s?1:n?2:0,h=()=>{l&&e.push({k:"t",s:l,c:c()}),l=""},i=a=>{if(t[a]!=="{"){let p=a+1;if(/[-−+]/.test(t[a]))for(;/[0-9a-z]/.test(t[p]??"");)p++;return[t.slice(a,p),p]}let r=0,f=a;do t[f]==="{"&&r++,t[f]==="}"&&r--,f++;while(r&&f<t.length);return[t.slice(a+1,f-1),f]};for(;o<t.length;)if(t.startsWith("___",o))h(),e.push({k:"blank"}),o+=3;else if(t.startsWith("**",o))h(),s^=1,o+=2;else if(t.startsWith("__",o))h(),n^=1,o+=2;else if((t[o]==="^"||t[o]==="_")&&t[o+1]){h();const[a,r]=i(o+1);e.push({k:t[o]==="^"?"sup":"sub",r:a5(a),c:c()}),o=r}else if(t[o]==="√"&&t[o+1]==="{"){h();const[a,r]=i(o+1);e.push({k:"root",r:a5(a),c:c()}),o=r}else if(t[o]==="{"){h();const[a,r]=i(o),f=a.indexOf("/");e.push(f<0?{k:"box",r:a5(a),c:c()}:{k:"frac",a:a5(a.slice(0,f)),b:a5(a.slice(f+1)),c:c()}),o=r}else{const a=t.slice(o).match(r1);if(a&&a.index===0&&E1(a[0]))h(),e.push({k:"art",a:w1(a[0])}),o+=a[0].length;else{const r=String.fromCodePoint(t.codePointAt(o));l+=r,o+=r.length}}return h(),U5.set(t,e),e}const P5=(t,e,o=900)=>{t.font=`${o} ${e}px ${F1}`};function o5(t,e,o,s){let n=0;for(const l of e)P5(t,o,s),n+=l.k==="t"?t.measureText(l.s).width:l.k==="blank"?o*2.1:l.k==="art"?o*1.2:l.k==="root"?o5(t,l.r,o,s)+o*.62:l.k==="frac"?Math.max(o5(t,l.a,o*.72,s),o5(t,l.b,o*.72,s))+o*.24:l.k==="box"?o5(t,l.r,o,s)+o*.4:o5(t,l.r,o*.6,s)+o*.05;return n}function H5(t,e,o,s,n,l,c){const h=i=>i.c===1?t5:i.c===2?_1:l;t.textBaseline="middle",t.textAlign="left";for(const i of e){const a=h(i),r=o5(t,[i],n,c);if(P5(t,n,c),t.fillStyle=t.strokeStyle=a,i.k==="t")t.fillText(i.s,o,s+n*.04);else if(i.k==="blank")t.save(),t.lineWidth=n*.07,t.strokeStyle=t5,t.fillStyle="#fff0f2",t.beginPath(),t.roundRect(o+n*.12,s-n*.52,r-n*.24,n*1.04,n*.18),t.fill(),t.setLineDash([n*.18,n*.12]),t.stroke(),t.setLineDash([]),t.fillStyle=t5,P5(t,n*.7,c),t.textAlign="center",t.fillText("?",o+r/2,s+n*.05),t.restore();else if(i.k==="art"){const f=i1[i.a];f&&t.drawImage(f,o+n*.05,s-n*.57,n*1.1,n*1.1)}else if(i.k==="sup")H5(t,i.r,o+n*.03,s-n*.36,n*.6,a,c);else if(i.k==="sub")H5(t,i.r,o+n*.03,s+n*.34,n*.6,a,c);else if(i.k==="box")H5(t,i.r,o+n*.2,s,n,a,c);else if(i.k==="root")t.lineWidth=n*.08,t.lineCap=t.lineJoin="round",t.beginPath(),t.moveTo(o+n*.06,s+n*.08),t.lineTo(o+n*.18,s),t.lineTo(o+n*.32,s+n*.44),t.lineTo(o+n*.5,s-n*.58),t.lineTo(o+r-n*.04,s-n*.58),t.stroke(),H5(t,i.r,o+n*.54,s,n,a,c);else if(i.k==="frac"){const f=n*.72,p=o5(t,i.a,f,c),m=o5(t,i.b,f,c);H5(t,i.a,o+(r-p)/2,s-n*.47,f,a,c),H5(t,i.b,o+(r-m)/2,s+n*.47,f,a,c),t.fillStyle=a,t.fillRect(o+n*.05,s-n*.04,r-n*.1,n*.08)}o+=r}}function I(t,e,o,s,n,l={}){const c=l.k??1;if(c<=.01)return 0;const h=a5(e),i=l.w??900;let a=o5(t,h,n,i);l.max&&a>l.max&&(n*=l.max/a,a=l.max);const r=l.al??"c",f=r==="c"?-a/2:r==="r"?-a:0;if(t.save(),t.translate(o,s),t.globalAlpha*=J(c*1.6),t.scale(.6+.4*c,.6+.4*c),l.out){t.lineJoin="round",t.strokeStyle=l.out,t.lineWidth=n*(l.ow??.22);let p=f;for(const m of h)P5(t,n,i),m.k==="t"&&(t.textBaseline="middle",t.textAlign="left",t.strokeText(m.s,p,n*.04)),p+=o5(t,[m],n,i)}return H5(t,h,f,0,n,l.col??Y,i),t.restore(),a}const C5=t=>/\{[^}]*\//.test(t);function X5(t,e,o,s,n=2,l=800){if(e.includes(`
`))return e.split(`
`);const c=m=>o5(t,a5(m),o,l);if(c(e)<=s)return[e];const h=[];let i=0,a=0;for(let m=1;m<e.length;m++){e.startsWith("**",m-1)&&e[m-2]!=="*"&&(i^=1),e[m-1]==="{"&&a++,e[m-1]==="}"&&a--;const b=e[m-1],y=e[m];if(i||a||y==="*"&&e[m+1]==="*"&&i||/[、。！？」）)!?,.…ーぁぃぅぇぉっゃゅょ*^_ァィゥェォッャュョ%％]/.test(y)||/[「（(^_{]/.test(b)||/[A-Za-z0-9.'−-]/.test(b)&&/[A-Za-z0-9.'−-]/.test(y))continue;const u=T=>/[ぁ-ん]/.test(T);let k=60;/[ 　]/.test(b)&&(/[＋−×÷＝≠<>≦≧+=]/.test(y)||/[＋−×÷＝≠<>≦≧+=]/.test(e[m-2]??""))?k=90:/[、。！？!? 　]/.test(b)?k=0:/[はがをにでともへ]/.test(b)&&!u(y)?k=8:/[」）]/.test(b)&&!u(y)||u(b)&&!u(y)?k=14:/[「（]/.test(y)?k=10:!u(b)&&!u(y)&&(k=70),h.push([m,k])}let r=null;const f=c(e),p=(m,b,y,u)=>{const k=e.slice(m);if(c(k)<=s){const T=[...y,k],x=Math.max(...T.map(c)),W=u+(x-f/T.length)/o*5+T.length*12;(!r||W<r[0])&&(r=[W,T])}if(!(b<=1))for(const[T,x]of h)T>m&&c(e.slice(m,T))<=s&&p(T,b-1,[...y,e.slice(m,T)],u+x)};return p(0,n,[],0),(r?r[1]:[e]).map(m=>m.trim())}function r5(t,e,o,s,n,l,c,h,i=8){t.beginPath(),t.roundRect(e,o,s,n,l),c&&(t.fillStyle=c,t.fill()),h&&(t.strokeStyle=h,t.lineWidth=i,t.stroke())}const E5=1440,F5=1100,Q=720,q5=150,m2=1050,_5=600,Y5={英語:["#f0426b","#ffe3ea","#ffc2d1","#ff8fa8"],数学:["#2f7bea","#e2eeff","#bcd6ff","#74b0ff"],理科:["#17a673","#dcf7ea","#b1ebd0","#55d3a3"],社会:["#f08a16","#ffeed6","#ffd9a3","#ffc053"]},m5=t=>(t=J(t),t>=1?1:1+2.4*(t-1)**3+1.4*(t-1)**2),f5=t=>(t=J(t),t*t*(3-2*t)),T1=["","中1","中2","中3","高1","高2","高3"],T5=["#2f7bea","#f08a16","#17a673","#9a5be0","#f0426b"],V1={eq(t,e,o){const s=e.lines,n=s.length,l=e.note?760:880,c=s.map(f=>C5(f)?1.5:1),h=c.reduce((f,p)=>f+p,0);let i=Math.min(210,l/h/1.32);P5(t,i),i=Math.min(i,...s.map(f=>i*1280/Math.max(1,o5(t,a5(f),i,900))));const a=Math.min(l/h,i*1.75);let r=q5+10+(l-a*h)/2;s.forEach((f,p)=>{const m=a*c[p],b=o.k(p,n);if(r+=m/2,o.f?.(Q,r,o5(t,a5(f),i,900)+60),p===e.hl&&b>.02){const y=o5(t,a5(f),i,900)+i*.9;t.save(),t.globalAlpha=J(b),r5(t,Q-y/2,r-m*.46,y*J(b),m*.92,34,"#fff3a8"),t.restore()}I(t,f,Q,r,i,{k:b}),r+=m/2}),e.note&&I(t,e.note,Q,975,72,{max:1260,col:"#5b5273",w:800,k:o.k(n-1,n)})},big(t,e,o){const s=String(e.x).split(`
`),n=o.k(0,2),l=e.s?String(e.s).split(`
`):[],c=l.length?520:760,h=Math.min(400,c/s.length/1.15),i=1+.018*Math.sin(o.t*3.2);let a=h;for(const f of s)a=Math.min(a,h*1240/Math.max(1,o5(t,a5(f),h,900)));const r=l.length?440:_5;t.save(),t.translate(Q,r),t.scale(i,i),s.forEach((f,p)=>I(t,f,0,(p-(s.length-1)/2)*a*1.15,a,{k:n})),t.restore(),l.forEach((f,p)=>I(t,f,Q,(l.length>1?800:860)+p*130,100,{max:1260,k:o.k(1,2),w:800,col:"#463c60"}))},cmp(t,e,o){[e.a,e.b].forEach((s,n)=>{const l=o.k(n,2),c=640,h=50+n*700,i=e.ok?e.ok==="ab"[n]?"#17a673":"#e5304a":T5[n],a=850;if(o.f?.(h+c/2,595,c,a),l<=.01)return;t.save(),t.translate(h+c/2,595),t.scale(.7+.3*l,.7+.3*l),t.globalAlpha=J(l*1.6),r5(t,-c/2,-a/2,c,a,50,"#fff",i,12),t.beginPath(),t.roundRect(-c/2,-a/2,c,170,[50,50,0,0]),t.fillStyle=i,t.fill(),I(t,s[0],0,-a/2+88,96,{col:"#fff",max:c-60});const r=(x,W)=>Math.min(W,W*(c-60)/Math.max(1,o5(t,a5(x),W,900))),f=e["ab"[1-n]].slice(1),p=s.slice(1),m=p.length,b=a-190-(e.ok?190:0),y=b/m,u=[...p,...f],k=u.every(x=>/^[\x20-\x7e’…]+$/.test(x)),T=Math.min(...u.map(x=>r(x,Math.min(300,y*.62))));if(p.forEach((x,W)=>I(t,x,0,-a/2+180+y*(W+.5),Math.min(k?T:T*1.5,r(x,Math.min(300,y*.62)),f.length===m?r(f[W],Math.min(300,y*.62)):999),{max:c-60})),e.ok){const x=a/2-115;if(t.lineWidth=30,t.lineCap="round",t.strokeStyle=i,t.beginPath(),e.ok==="ab"[n])t.arc(0,x,64,-1.57,-1.57+c5*J((o.lt-.5-n*.3)*2.5));else{const W=J((o.lt-.5)*3);t.moveTo(-54,x-54),t.lineTo(-54+108*W,x-54+108*W),t.moveTo(54,x-54),t.lineTo(54-108*W,x-54+108*W)}t.stroke()}t.restore()}),e.op&&(r5(t,Q-62,535,124,124,62,"#ffd23f",Y,8),I(t,e.op,Q,597,84))},table(t,e,o){const s=e.r,n=s[0].length,l=s.length+(e.h?1:0),c=Math.min(190,880/l),h=1310,i=e.w?e.w.map(p=>p/e.w.reduce((m,b)=>m+b,0)*h):Array(n).fill(h/n),a=i.map((p,m)=>65+i.slice(0,m).reduce((b,y)=>b+y,0));let r=q5+10+(880-c*l)/2;const f=Math.min(118,c*.6);e.h&&(r5(t,65,r+6,h,c-12,30,o.C[0]),e.h.forEach((p,m)=>I(t,p,a[m]+i[m]/2,r+c/2,f*.86,{col:"#fff",max:i[m]-30})),r+=c),s.forEach((p,m)=>{const b=o.k(m,s.length);if(o.f?.(Q,r+c/2,h),b>.01){if(t.save(),t.translate(Q,r+c/2),t.scale(.8+.2*b,.8+.2*b),t.globalAlpha=J(b*1.5),r5(t,-h/2,-c/2+7,h,c-14,30,e.hl===m?"#fff3a8":m%2?"#fff":o.C[1],e.hl===m?"#ffc400":null),p.forEach((y,u)=>I(t,y,a[u]+i[u]/2-Q,0,f,{max:i[u]-(e.op?90:34)})),e.op)for(let y=1;y<n;y++)I(t,e.op,a[y]-Q,0,f*.8,{col:t5});t.restore()}r+=c})},flow(t,e,o){const s=e.i,n=s.length;if(e.loop){const i=Q,a=610;s.forEach((r,f)=>{const p=-1.57+f/n*c5,m=o.k(f,n),b=-1.57+(f+1)/n*c5,y=.44+.1*(3-n);if(m>.05){t.strokeStyle=o.C[0],t.lineWidth=20,t.lineCap="round";const u=p+y+(b-p-y*2)*J(m);t.beginPath(),t.ellipse(i,a,470,320,0,p+y,u),t.stroke(),W5(t,i+470*Math.cos(u),a+320*Math.sin(u),Math.atan2(320*Math.cos(u),-470*Math.sin(u)),46,o.C[0])}}),s.forEach((r,f)=>{const p=-1.57+f/n*c5;o.f?.(i+470*Math.cos(p),a+320*Math.sin(p),1500),x1(t,r,i+470*Math.cos(p),a+320*Math.sin(p),430,170,o.k(f,n),o.C)}),e.c&&I(t,e.c,i,a,90,{max:480});return}if(e.side){const h=1310/n;s.forEach((i,a)=>{const r=o.k(a,n),f=String(i).split(`
`),p=65+h*(a+.5),m=T5[a%5];o.f?.(p,_5,h+160),a&&r>0&&W5(t,65+h*a+16+10*Math.sin(o.t*6),_5,0,50,t5),t.save(),t.translate(p,_5),t.scale(r,r),r5(t,-h/2+38,-330,h-76,660,46,"#fff",m,12),f.forEach((b,y)=>I(t,b,0,(y-(f.length-1)/2)*200,f.length>1&&!y?210:110,{max:h-110})),t.restore()});return}const l=880/n,c=Math.min(200,l*.7);s.forEach((h,i)=>{const a=q5+10+l*(i+.5),r=o.k(i,n);o.f?.(Q,a,1240),i&&r>0&&W5(t,Q,a-l/2+14+6*Math.sin(o.t*6),1.57,Math.min(44,(l-c)*.42),t5),x1(t,h,Q,a,1200,c,r,o.C,e.hl===i)})},pic(t,e,o){const s=e.i,n=s.length,l=1330/n,c=e.note&&s.some(p=>p[2]),h=Math.min(l*.76,n===1?s[0][2]?470:560:c?360:430),i=e.op?Array.isArray(e.op)?e.op:Array(n-1).fill(e.op):[],a=c?385:e.note?450:n===1&&s[0][2]?480:530;let r=108,f=78;P5(t,108);for(const p of s)r=Math.min(r,108*(l-24)/Math.max(1,o5(t,a5(p[1]??""),108,900))),f=Math.min(f,78*(l-24)/Math.max(1,o5(t,a5(p[2]??""),78,800)));s.forEach(([p,m,b],y)=>{const u=55+l*(y+.5),k=o.k(y,n),T=Math.abs(Math.sin(o.t*2.4+y*.9))*18;o.f?.(u,a+70,l+130),k>.01&&(t.save(),t.globalAlpha=.16*J(k),t.fillStyle="#000",t.beginPath(),t.ellipse(u,a+h*.56,h*.4-T,20,0,0,7),t.fill(),t.restore(),r1.test(p)?I(t,p,u,a-T,h,{k}):(r5(t,u-h*.55*k,a-h*.5*k-T,h*1.1*k,h*k,60,T5[y%5]),I(t,p,u,a-T,h*.62,{k,col:"#fff",max:h})),m&&I(t,m,u,a+h*.56+85,r,{k}),b&&I(t,b,u,a+h*.56+100+r*.85,f,{k,w:800,col:"#5b5273"})),y&&i[y-1]&&I(t,i[y-1],55+l*y,a,130,{k:o.k(y,n),col:t5})}),e.note&&I(t,e.note,Q,975,92,{max:1280,k:o.k(n-1,n)})},num(t,e,o){const{a:s,b:n}=e,l=a=>110+(a-s)/(n-s)*1220,c=e.j?700:640,h=e.step??1;t.strokeStyle=Y,t.lineWidth=12,t.lineCap="round",t.beginPath(),t.moveTo(60,c),t.lineTo(1380,c),t.stroke(),W5(t,1390,c,0,34,Y);for(let a=s;a<=n+1e-9;a+=h){const r=Math.abs(a)<1e-9;t.lineWidth=r?14:7,t.beginPath(),t.moveTo(l(a),c-26),t.lineTo(l(a),c+26),t.stroke(),I(t,String(Math.round(a*100)/100).replace("-","−"),l(a),c+85,72,{col:r?t5:Y,max:1220/((n-s)/h)*.92})}const i=e.j??[];i.forEach(([a,r,f],p)=>{const m=f5((o.lt-o.at(p,i.length))/.7);if(m<=0)return;const b=l(a),y=l(r),u=r>a?"#2f7bea":"#e5304a",k=210+30*p;t.strokeStyle=u,t.lineWidth=18,t.beginPath();for(let W=0;W<=1.001;W+=.04){const H=W*m,M=b+(y-b)*H,S=c-34-k*Math.sin(Math.PI*H);W?t.lineTo(M,S):t.moveTo(M,S)}t.stroke();const T=b+(y-b)*m,x=c-34-k*Math.sin(Math.PI*m);t.fillStyle=u,t.beginPath(),t.arc(T,x,26,0,7),t.fill(),f&&I(t,f,(b+y)/2,c-34-k-80,120,{col:u,k:J(m*1.4)})}),(e.m??[]).forEach(([a,r,f],p,m)=>{const b=o.k(p,m.length);b<=0||(t.fillStyle=f??t5,t.beginPath(),t.arc(l(a),c,30*b,0,7),t.fill(),r&&I(t,r,l(a),c-120,110,{k:b,col:f??t5}))}),e.s&&I(t,e.s,Q,245,130,{max:1260})},graph(t,e,o){const[s,n]=e.x,[l,c]=e.y,h=880/Math.max(c-l,1),i=Math.min(e.s2?760:1260,(n-s)*h*(e.sx??1)),a=e.s2?90:Q-i/2,r=u=>a+(u-s)/(n-s)*i,f=u=>1035-(u-l)/(c-l)*870;t.lineWidth=3,t.strokeStyle="#d9d3ea";const p=e.gx??1,m=e.gy??1;for(let u=Math.ceil(s/p)*p;u<=n;u+=p)t.beginPath(),t.moveTo(r(u),f(l)),t.lineTo(r(u),f(c)),t.stroke();for(let u=Math.ceil(l/m)*m;u<=c;u+=m)t.beginPath(),t.moveTo(r(s),f(u)),t.lineTo(r(n),f(u)),t.stroke();const b=J(0,s,n),y=J(0,l,c);if(t.lineWidth=9,t.strokeStyle=Y,t.beginPath(),t.moveTo(r(s),f(y)),t.lineTo(r(n),f(y)),t.moveTo(r(b),f(l)),t.lineTo(r(b),f(c)),t.stroke(),W5(t,r(n)+14,f(y),0,26,Y),W5(t,r(b),f(c)-14,-1.57,26,Y),I(t,e.xn??"x",r(n)-20,f(y)+(f(y)>985?-52:48),64,{out:"#fffdf8"}),I(t,e.yn??"y",r(b)-48,f(c)+24,64),t.save(),t.beginPath(),t.rect(r(s),f(c),r(n)-r(s),f(l)-f(c)),t.clip(),(e.f??[]).forEach((u,k)=>{const T=f5((o.lt-o.at(k,e.f.length))/1.1);t.strokeStyle=T5[(k+(e.c0??0))%5],t.lineWidth=17,t.lineJoin="round",t.beginPath();let x=0;for(let W=0;W<=T+1e-9;W+=.008){const H=s+(n-s)*W,M=u(H);if(!isFinite(M)||Math.abs(M)>1e3){x=0;continue}x?t.lineTo(r(H),f(M)):t.moveTo(r(H),f(M)),x=1}t.stroke()}),t.restore(),(e.dash??[]).forEach(([u,k,T,x])=>{t.setLineDash([22,18]),t.strokeStyle=t5,t.lineWidth=9,t.beginPath(),t.moveTo(r(u),f(k)),t.lineTo(r(T),f(x)),t.stroke(),t.setLineDash([])}),(e.pts??[]).forEach(([u,k,T,x=60,W=-60],H,M)=>{const S=o.k(H,M.length,.5);S<=0||(t.fillStyle=t5,t.beginPath(),t.arc(r(u),f(k),25*S,0,7),t.fill(),T&&I(t,T,r(u)+x,f(k)+W,78,{k:S,col:t5,out:"#fffdf8",al:x<0?"r":x>0?"l":"c"}))}),(e.lab??[]).forEach(([u,k,T,x=0])=>I(t,u,r(k),f(T),84,{col:T5[x],out:"#fffdf8"})),e.s2){const u=[].concat(e.s2),k=200;u.forEach((T,x)=>I(t,T,1130,_5+(x-(u.length-1)/2)*k,130,{max:500,k:o.k(x,u.length)}))}},tri(t,e,o){const s=e.s?[].concat(e.s):null,n=s?620:860,l=s?170:Q-n/2,c=930,h=n*(e.hr??.72),i={A:[l,c],B:[l+n,c],C:[l+n,c-h]},a=f5(o.lt/.6);t.lineJoin="round",t.lineCap="round",t.fillStyle=o.C[1],t.beginPath(),t.moveTo(...i.A),t.lineTo(...i.B),t.lineTo(...i.C),t.closePath(),t.globalAlpha=a,t.fill(),t.globalAlpha=1;const r={b:[i.A,i.B,0,70,"c"],a:[i.B,i.C,40,0,"l"],c:[i.A,i.C,-40,-46,"r"]};for(const f of"bac"){const[p,m,b,y,u]=r[f],k=(e.hl??"").includes(f),T=(e.hl??"").indexOf(f);t.strokeStyle=k?t5:Y,t.lineWidth=k?24+5*Math.sin(o.t*6+T):14,t.beginPath(),t.moveTo(...p),t.lineTo(p[0]+(m[0]-p[0])*a,p[1]+(m[1]-p[1])*a),t.stroke(),e[f]&&I(t,e[f],(p[0]+m[0])/2+b,(p[1]+m[1])/2+y,104,{al:u,k:a,col:k?t5:Y,max:f==="c"?420:380})}if(t.strokeStyle=Y,t.lineWidth=9,t.strokeRect(i.B[0]-60,c-60,60,60),e.ang){const f=Math.atan2(h,n);t.strokeStyle=t5,t.lineWidth=11,t.beginPath(),t.arc(l,c,130,-f,0),t.stroke(),I(t,e.ang,l+205,c-48,84,{col:t5})}s&&s.forEach((f,p)=>I(t,f,s.length>2?1155:1085,s.length>2?560+(p-1)*180:285+p*(C5(f)?205:175),128,{max:s.length>2?440:560,k:o.k(p,s.length)})),e.top&&I(t,e.top,Q,225,110,{max:1260})},circle(t,e,o){const s=e.s?[].concat(e.s):null,n=s?470:Q,l=600,c=400,h=k=>[n+c*Math.cos(k),l+c*Math.sin(k)],i=Math.PI*.5-.95,a=Math.PI*.5+.95,r=e.move?-1.57+.7*Math.sin(o.t*1.1):-1.57,f=h(r),p=h(i),m=h(a),b=f5(o.lt/.6);t.lineCap=t.lineJoin="round",t.strokeStyle=Y,t.lineWidth=13,t.beginPath(),t.arc(n,l,c,0,c5*b),t.stroke(),t.strokeStyle="#ffb400",t.lineWidth=30,t.beginPath(),t.arc(n,l,c,i,i+(a-i)*b),t.stroke(),e.c&&(t.fillStyle="rgba(47,123,234,.22)",t.beginPath(),t.moveTo(n,l),t.arc(n,l,120,i,a),t.fill(),t.strokeStyle="#2f7bea",t.lineWidth=13,t.beginPath(),t.moveTo(...p),t.lineTo(n,l),t.lineTo(...m),t.stroke(),I(t,e.c,n,l+190,112,{col:"#2f7bea",out:"#fffdf8",k:o.k(1,2)})),t.strokeStyle=t5,t.lineWidth=13,t.beginPath(),t.moveTo(...p),t.lineTo(...f),t.lineTo(...m),t.stroke();const y=[n-f[0],l-f[1]],u=Math.hypot(...y);e.i&&I(t,e.i,f[0]+y[0]/u*215,f[1]+y[1]/u*215,104,{col:t5,out:"#fffdf8",k:b}),s&&s.forEach((k,T)=>I(t,k,1140,600+(T-(s.length-1)/2)*190,120,{max:460,k:o.k(T,s.length)}))},bars(t,e,o){const s=e.r.length,n=e.s?290:170,l=(1040-n)/s,c=e.max??Math.max(...e.r.map(f=>f[1]));let h=Math.min(100,l*.55);const i=Math.max(200,Math.min(430,Math.max(...e.r.map(f=>o5(t,a5(f[0]),h,900))))),a=i+85,r=1135-a;h=Math.min(h,...e.r.map(f=>h*i/Math.max(1,o5(t,a5(f[0]),h,900)))),e.s&&I(t,e.s,Q,220,96,{max:1280}),e.r.forEach(([f,p,m],b)=>{const y=n+l*(b+.5),u=f5((o.lt-o.at(b,s))/.8),k=Math.min(130,l*.62);o.f?.(Q,y,1330),I(t,f,a-35,y,h,{al:"r",max:i}),r5(t,a,y-k/2,r,k,k*.3,"#eeeaf6"),u>0&&r5(t,a,y-k/2,Math.max(k*.4,r*p/c*u),k,k*.3,e.hl===b?t5:T5[b%5]),I(t,m??String(p),1160,y,Math.min(100,l*.55),{al:"l",max:230,k:J(u*1.3)})})},time(t,e,o){const s=e.r.length,n=880/s;t.strokeStyle=o.C[0],t.lineWidth=16,t.lineCap="round";const l=f5(o.lt/Math.max(1,o.at(s-1,s)));t.beginPath(),t.moveTo(470,q5+10+n/2),t.lineTo(470,q5+10+n/2+n*(s-1)*l),t.stroke(),e.r.forEach(([c,h],i)=>{const a=q5+10+n*(i+.5),r=o.k(i,s),f=Math.min(112,n*.5);if(o.f?.(Q,a,1300),r<=0)return;t.fillStyle=e.hl===i?t5:o.C[0],t.beginPath(),t.arc(470,a,32*r,0,7),t.fill(),t.fillStyle="#fff",t.beginPath(),t.arc(470,a,14*r,0,7),t.fill(),I(t,c,410,a,f,{al:"r",max:350,k:r,col:e.hl===i?t5:o.C[0]});const p=String(h).split(`
`);p.forEach((m,b)=>I(t,m,535,a+(b-(p.length-1)/2)*f*1.05,p.length>1?f*.85:f,{al:"l",max:850,k:r}))})},"3d"(t,e,o){e.s&&I(t,e.s,Q,235,112,{max:1280,k:o.k(0,2)}),e.n&&I(t,e.n,Q,975,C5(e.n)?100:118,{max:1280,k:o.k(1,2)})},quiz(t,e,o){const s=e.q,n=X5(t,e.ans&&o.la>0?s.question.replace(/_{3,}/,`**${s.choices[s.answer]}**`):s.question,112,1240,3,900),l=n.length,c=e.app,h=c?0:60,i=c?Math.min(170,640/l/1.3):l>2?86:Math.min(120,330/l/1.15),a=n.some(C5)?1.35:1;r5(t,Q-190,156,380,96,48,t5),I(t,c?"クイズ！":"3秒クイズ",Q,206,68,{col:"#fff"});const r=s.choices.some(C5),f=c?640:l>2?425:r?400:410;n.forEach((p,m)=>I(t,p,Q,f+(m-(l-1)/2)*i*1.25*a,i,{max:1290,k:e.ans?1:o.k(0,1)})),c?e.ans&&I(t,"答え："+s.choices[s.answer],Q,965,110,{max:1280,col:"#0d7a53",k:m5(o.la/.4)}):s.choices.forEach((p,m)=>{const b=r?630+m*172:645+m*150,y=r?160:132;o.f?.(Q,b,1180);const u=e.ans&&m===s.answer,k=e.ans&&!u,T=e.ans?1:m5((o.lt-.5-m*.22)/.4);if(T<=0)return;t.save(),t.translate(Q,b);const x=u?1.03+.02*Math.sin(o.t*8):1;t.scale(T*x,T*x),t.globalAlpha=k?.32:1,r5(t,-600,-y/2,1200,y,40,u?"#17a673":"#fff",u?"#0d7a53":o.C[0],9),t.fillStyle=u?"#fff":o.C[0],t.beginPath(),t.arc(-530,0,46,0,7),t.fill(),I(t,"ABC"[m],-530,0,62,{col:u?"#17a673":"#fff"}),I(t,p,40,0,C5(p)?94:92,{max:u?840:1e3,col:u?"#fff":Y}),u&&(t.save(),t.beginPath(),t.translate(505,0),t.scale(m5((o.la-.1)/.2),m5((o.la-.1)/.2)),t.arc(0,0,122,0,7),t.fillStyle="#fffdf8",t.fill(),t.restore(),s2(t,505,0,108,o.la-.22)),t.restore()})}};function W5(t,e,o,s,n,l){t.save(),t.translate(e,o),t.rotate(s),t.fillStyle=l,t.beginPath(),t.moveTo(n,0),t.lineTo(-n*.5,-n*.8),t.lineTo(-n*.5,n*.8),t.closePath(),t.lineJoin="round",t.fill(),t.restore()}function x1(t,e,o,s,n,l,c,h,i){if(c<=.01)return;const a=String(e).split(`
`);t.save(),t.translate(o,s),t.scale(c,c),r5(t,-n/2,-l/2,n,l,l*.32,i?"#fff3a8":"#fff",i?"#ffb400":h[0],11),a.forEach((r,f)=>I(t,r,0,(f-(a.length-1)/2)*l*.42,l*(a.length>1?.4:.56),{max:n-60})),t.restore()}function l1(t,e,o,s){const n=Y5[e.subject],l={t:s.t,f:s.f,lt:s.lt,la:s.la??0,C:n,at:(i,a)=>a<2?0:Math.min((o?.fast?.3:Math.max(.35,s.len*.78/a))*i,9),k:(i,a,r=0)=>m5((s.lt-r-l.at(i,a))/.42)};t.setTransform(1,0,0,1,0,0),t.globalAlpha=1,t.fillStyle="#fffdf8",t.fillRect(0,0,E5,F5),t.fillStyle=n[1];for(let i=60;i<E5;i+=90)for(let a=190;a<F5;a+=90)t.beginPath(),t.arc(i,a,6,0,7),t.fill();t.fillStyle=n[0],t.fillRect(0,0,E5,122);const c=`${T1[e.grade]}${e.course?" ":""}${e.course||e.subject}`;t.save(),P5(t,66);const h=Math.min(560,o5(t,a5(c),66,900))+70;r5(t,36,18,h,88,44,"#fff"),t.restore(),I(t,c,36+h/2,63,66,{col:n[0],max:560}),I(t,e.title,36+h+34,63,68,{al:"l",col:"#fff",max:E5-h-110}),o&&(t.save(),V1[o.t](t,o,l),t.restore())}const M5=(t,e=.26,o=Y,s)=>{const n=document.createElement("canvas"),l=n.getContext("2d"),c=Math.ceil(o5(l,a5(t),120,900))+50,h=w5(c,190,a=>{s&&r5(a,6,14,c-12,162,60,s,Y,9),H5(a,a5(t),25,95,s?100:120,o,900)}),i=new THREE.Mesh(new THREE.PlaneGeometry(e*c/190,e),new THREE.MeshBasicMaterial({map:h,transparent:!0,depthWrite:!1}));return i.renderOrder=5,i.userData.w=e*c/190,i},Z5=(...t)=>new THREE.Vector3(...t),h5=(t,e,o,s,n=0)=>(e.position.set(o,s,n),t.add(e),e),B5=(t,e=0)=>Math.max(.001,m5((t-e)/.5)),N1={H:["#ffffff",.17,Y],O:["#f0555f",.27,"#fff"],C:["#4a4658",.28,"#fff"],N:["#4d7df0",.27,"#fff"],S:["#ffd23f",.3,Y],Cl:["#5fce74",.3,Y],Na:["#b58cf2",.31,"#fff"],Cu:["#e08a4a",.31,"#fff"],Fe:["#9aa3b5",.31,"#fff"],Mg:["#c9ced9",.31,Y]},C1={H2:[["H",-.15,0],["H",.15,0]],O2:[["O",-.23,0],["O",.23,0]],N2:[["N",-.23,0],["N",.23,0]],H2O:[["O",0,.06],["H",-.26,-.14],["H",.26,-.14]],CO2:[["C",0,0],["O",-.42,0],["O",.42,0]],NH3:[["N",0,.06],["H",-.28,-.12],["H",.28,-.12],["H",0,-.2,.22]],CH4:[["C",0,0],["H",0,.36],["H",-.32,-.14],["H",.32,-.14],["H",0,-.14,.32]]};function c1(t){const e=new THREE.Group;for(const[o,s,n,l=0]of C1[t]??[[t,0,0]]){const[c,h,i]=N1[o];B(i5(28),c,{to:e,p:[s,n,l],s:h,line:.012}),h5(e,M5(o,h*1.15,i),s,n,l+h*1.05)}return e}function S1(t,e,o=1){const s=t*Math.PI/180,n=e*Math.PI/180;return Z5(o*Math.cos(s)*Math.sin(n),o*Math.sin(s),o*Math.cos(s)*Math.cos(n))}function J1(t={}){return w5(1440,720,(e,o,s)=>{e.fillStyle="#5cc2f2",e.fillRect(0,0,o,s);const n=c=>(c+180)*4,l=c=>(90-c)*4;e.lineJoin="round";for(const c of q1){e.beginPath();for(let h=0;h<c.length;h+=2)e[h?"lineTo":"moveTo"](n(c[h]),l(c[h+1]));e.closePath(),e.fillStyle="#8fd36b",e.fill(),e.strokeStyle="#3f8a3c",e.lineWidth=3,e.stroke()}if(t.grid!==0){e.strokeStyle="rgba(255,255,255,.75)",e.lineWidth=2.5;for(let c=-180;c<180;c+=t.dlon??30)e.beginPath(),e.moveTo(n(c),0),e.lineTo(n(c),s),e.stroke();for(let c=-60;c<=60;c+=30)e.beginPath(),e.moveTo(0,l(c)),e.lineTo(o,l(c)),e.stroke()}e.strokeStyle="#e5304a",e.lineWidth=8;for(const c of t.lat??[])e.beginPath(),e.moveTo(0,l(c)),e.lineTo(o,l(c)),e.stroke();e.strokeStyle="#ff9d00";for(const c of t.lon??[])e.beginPath(),e.moveTo(n(c),0),e.lineTo(n(c),s),e.stroke()})}const Q5={globe(t){const e=new THREE.Group,o=new THREE.Group;e.add(o);const s=B(new THREE.SphereGeometry(.98,64,48),A5("",{map:J1(t)}),{to:o,line:.022});s.rotation.y=-Math.PI/2;const[n,l]=t.at??[20,135],c=[];for(const[h,i,a,r=0]of t.pin??[]){const f=S1(h,i,.98);if(B(i5(16),t5,{to:o,p:f.toArray(),s:.06,line:.01}),a){const p=M5(a,.34,Y,"#ffffff");o.add(p),p.position.copy(S1(h+r,i,1.22)),c.push(p)}}return{g:e,tick:(h,i)=>{o.rotation.set(n*Math.PI/180,0,0);const a=-l*Math.PI/180+(t.spin?i*.7:.22*Math.sin(h*.9))+(1-f5(i/.9))*3;o.rotation.order="XYZ",o.rotation.y=a,c.forEach(r=>{r.quaternion.copy(o.quaternion).invert(),r.visible=r.position.clone().applyQuaternion(o.quaternion).z>.15})}}},scale(t){const e=new THREE.Group;B(l5(.9,.14,.5,.05),"#a86b3c",{to:e,p:[0,-.66,0]}),B(k5(.06,.09),"#a86b3c",{to:e,p:[0,-.1,0],s:[1,1.1,1]});const o=new THREE.Group;o.position.y=.45,e.add(o),B(l5(2.3,.1,.12,.04),"#ffd23f",{to:o}),B(i5(20),t5,{to:o,s:.11});const s=[-1,1].map(n=>{const l=new THREE.Group;e.add(l),B(k5(.52,.34),"#7fb2f5",{to:l,p:[0,-.62,0],s:[1,.1,1]});for(const h of[-.42,.42])$5(l,.014,.014,Y,0).userData.set([0,0,0],[h,-.58,0]);const c=[].concat(n<0?t.a:t.b);return c.forEach((h,i)=>{const a=n<0?"#ffc2d1":"#bcd6ff",r=c.length,f=new THREE.Group;f.position.set((i-(r-1)/2)*.44,-.35,0),l.add(f);const p=M5(h,.36),m=Math.max(.4,Math.min(.92,p.userData.w));B(l5(m,.44,.36,.05),a,{to:f}),p.userData.w>m-.04&&p.scale.setScalar((m-.04)/p.userData.w),h5(f,p,0,0,.2)}),[n,l]});return{g:e,tick:(n,l)=>{const c=-(t.tip??0)*.2*f5(l/.8)+.03*Math.exp(-l*1.6)*Math.sin(l*5)+.006*Math.sin(n*1.5);o.rotation.z=c;for(const[h,i]of s)i.position.set(h*1.08*Math.cos(c),.45+h*1.08*Math.sin(c),.02)}}},mol(t){const e=new THREE.Group,o=t.i,s=o.map(r=>Array.isArray(r)?C1[r[0]]?r[0]==="CO2"?1.45:r[0]==="H2"?.8:1.05:.75:.42),n=s.reduce((r,f)=>r+f,0),l=Math.min(1.25,3/n),c=r=>r[0]==="H2"?.46:.7,h=Math.min(...o.map(r=>Array.isArray(r)?-.42-((r[2]??1)-1)/2*c(r):0));let i=-n/2;const a=o.map((r,f)=>{const p=new THREE.Group;h5(e,p,(i+s[f]/2)*l,.05),i+=s[f];let m;if(Array.isArray(r)){const b=r[2]??1;m=new THREE.Group,p.add(m);for(let y=0;y<b;y++)h5(m,c1(r[0]),0,(y-(b-1)/2)*c(r));r[1]&&h5(p,M5(r[1],.36/l,Y,"#ffffff"),0,h-.2/l,.3)}else p.add(M5(r,.72,t5));return p.scale.setScalar(l),[p,m,f]});return{g:e,tick:(r,f)=>a.forEach(([p,m,b])=>{p.scale.setScalar(l*B5(f,b*(t.d??.45))),m&&m.children.forEach((y,u)=>{y.rotation.y=.35*Math.sin(r*1.6+b+u),y.position.x=.02*Math.sin(r*3+b)})})}},solid(t){const e=new THREE.Group,o=[].concat(t.k2),s=o.length,n=o.map((l,c)=>{const h=new THREE.Group;h5(e,h,(c-(s-1)/2)*1.55,.05);const i=t.col?.[c]??T5[c%5],a=s>1?.55:.72,r={cyl:()=>new THREE.CylinderGeometry(a,a,a*2,40),cone:()=>new THREE.ConeGeometry(a,a*2,40),ball:()=>new THREE.SphereGeometry(a,40,28),cube:()=>l5(a*1.7,a*1.7,a*1.7,.03),box:()=>l5(a*2.4,a*1.3,a*1.4,.03),prism:()=>new THREE.CylinderGeometry(a,a,a*2,3)}[l]();return B(r,i,{to:h,line:.022}),h});return(t.lab??[]).forEach(([l,c,h])=>h5(e,M5(l,.32,Y,"#ffffff"),c,h,.9)),{g:e,tick:(l,c)=>n.forEach((h,i)=>{h.scale.setScalar(B5(c,i*.35)),h.rotation.set(.35,.5+.5*Math.sin(l*.9+i)+(1-f5(c/.8))*3,0)})}},dice(t){const e=new THREE.Group,o=[].concat(t.d??1),s=o.map((n,l)=>{const c=new THREE.Group,h=o.length>1?.8:1.15;h5(e,c,(l-(o.length-1)/2)*1.25,0),B(l5(1,1,1,.12),"#ffffff",{to:c,line:.02});const i=[[n,0,0],[7-n,0,Math.PI],[n%6+1===7-n?2:n%6+1,0,1.5708],[3,0,-1.5708],[5,-1.5708,0],[2,1.5708,0]],a={1:[[0,0]],2:[[-1,1],[1,-1]],3:[[-1,1],[0,0],[1,-1]],4:[[-1,1],[1,1],[-1,-1],[1,-1]],5:[[-1,1],[1,1],[0,0],[-1,-1],[1,-1]],6:[[-1,1],[-1,0],[-1,-1],[1,1],[1,0],[1,-1]]};for(const[r,f,p]of i){const m=new THREE.Group;m.rotation.set(f,p,0),c.add(m);for(const[b,y]of a[r])B(i5(14),r===1?t5:Y,{to:m,line:0,p:[b*.24,y*.24,.49],s:[r===1?.15:.09,r===1?.15:.09,.03]})}return[c,h]});return{g:e,tick:(n,l)=>s.forEach(([c,h],i)=>{const a=1-f5((l-i*.2)/1);c.scale.setScalar(h*B5(l,i*.2)),c.rotation.set(.3+a*9,-.35+.12*Math.sin(n*1.3+i)+a*7,0),c.position.y=a*.6*Math.abs(Math.sin(a*9))})}},tank(t){const e=new THREE.Group,o=new THREE.MeshStandardMaterial({color:"#8ad4ff",transparent:!0,opacity:.38,roughness:.2,depthWrite:!1});B(l5(2.7,1.15,.9,.04),o,{to:e,p:[0,-.25,0],line:0,shadow:!1});const s=t.i.map(([n,l,c],h)=>{const i=new THREE.Group;h5(e,i,(h-(t.i.length-1)/2)*.95,0),B(l5(.52,.52,.42,.07),c??T5[h%5],{to:i});const a=M5(n,.36,Y);return a.userData.w>.5&&a.scale.setScalar(.5/a.userData.w),h5(i,a,0,0,.24),[i,l]});return{g:e,tick:(n,l)=>s.forEach(([c,h],i)=>{const a=J((l-.2-i*.35)/1.1),r=h==="up"?.34:-.52;c.position.y=1.3+(r-1.3)*f5(a)+(h==="up"?.05*Math.sin(n*2.2+i):0),c.rotation.z=h==="up"?.09*Math.sin(n*1.7+i):0})}},dna(t){const e=new THREE.Group,o=new THREE.Group;e.add(o);const s={A:"#f0555f",T:"#ffd23f",G:"#4d7df0",C:"#5fce74"},n=t.p??["AT","GC","TA","CG","AT","GC","TA"];o.rotation.z=Math.PI/2;const l=n.map((c,h)=>{const i=new THREE.Group;return h5(o,i,0,(h-(n.length-1)/2)*.4),i.userData.a=h*.62,[...c].forEach((a,r)=>{const f=r?1:-1,p=B(k5(.075,.075,14),s[a],{to:i,p:[f*.26,0,0],s:[1,.5,1],r:[0,0,Math.PI/2],line:.01}),m=B(i5(18),r?"#c9a7f7":"#8fd8f5",{to:i,p:[f*.6,0,0],s:.15}),b=M5(a,.24,a==="T"?Y:"#fff");h5(i,b,f*.26,0,.085),b.rotation.z=-Math.PI/2}),i});return{g:e,tick:c=>l.forEach(h=>{h.rotation.y=.75*Math.sin(h.userData.a+c*.9)})}},pyth(t){const e=new THREE.Group,o=.155,s=(f,p,m,b)=>{const y=[];for(let u=0;u<f;u++)for(let k=0;k<f;k++){const T=B(b5.pc??(b5.pc=l5(o*.95,o*.95,.2,.02)),p,{to:e,line:.009});y.push([T,m(u+.5,k+.5),b+(u+k)*.05])}return y},n=[-.02,-.34],l=3*o,c=4*o,h=[...s(4,"#2f7bea",(f,p)=>[n[0]+f*o,n[1]-p*o,0],0),...s(3,"#17a673",(f,p)=>[n[0]-f*o,n[1]+p*o,0],.8)],i=-Math.atan2(l,c),a=[Math.cos(i),Math.sin(i)],r=[-Math.sin(i),Math.cos(i)];return h.push(...s(5,"#e5304a",(f,p)=>[n[0]+a[0]*f*o+r[0]*p*o,n[1]+l+a[1]*f*o+r[1]*p*o,i],1.7)),[["4^2",.5,-1.06,0],["3^2",-.72,-.1,0],["5^2",.95,.66,0]].forEach(([f,p,m])=>h5(e,M5(f,.44,Y,"#ffffff"),p,m,.3)),{g:e,tick:(f,p)=>{e.rotation.y=.28*Math.sin(f*.9);for(const[m,[b,y,u],k]of h){const T=B5(p,k);m.position.set(b,y,(1-T)*1.2),m.rotation.z=u,m.scale.setScalar(T)}}}},states(t){const e=new THREE.Group,o=[],s=a1(5);return["固体","液体","気体"].forEach((n,l)=>{const c=new THREE.Group;h5(e,c,(l-1)*1.08,.05),B(l5(.94,1.1,.06,.03),["#e2f3ff","#d3ecff","#fff3d6"][l],{to:c,p:[0,0,-.2]}),h5(c,M5(n,.42,Y,"#ffffff"),0,-.8,.2);for(let h=0;h<9;h++){const i=h%3,a=h/3|0,r=B(i5(18),["#4d9df0","#2fb3d9","#f08a16"][l],{to:c,s:.1,line:.012});o.push([r,l,l===0?[(i-1)*.21,-.4+a*.21]:l===1?[(i-1)*.27+(a%2?.07:-.05),-.4+a*.23]:[s()*6,s()*6],h])}}),{g:e,tick:(n,l)=>o.forEach(([c,h,[i,a],r])=>{if(h===2)c.position.set(.34*Math.sin(n*(1.3+r*.13)+i),.42*Math.sin(n*(1.6+r*.11)+a),0);else{const f=h?.07:.012,p=h?2.2:16;c.position.set(i+f*Math.sin(n*p+r*2),a+f*Math.cos(n*p*.9+r),0)}c.scale.setScalar(.1*B5(l,h*.4))})}},blocks(t){const e=new THREE.Group,o=t.b,s=Math.max(...o),n=Math.min(.42,1.5/s,2.6/o.length*.8),l=[];return o.forEach((c,h)=>{var a;const i=(h-(o.length-1)/2)*Math.min(1,2.6/o.length);for(let r=0;r<c;r++){const f=B(b5[a="bk"+n]??(b5[a]=l5(n*.96,n*.96,n*.96,.03)),T5[h%5],{to:e});l.push([f,i,-.62+n*(r+.5),(h+r)*.16])}t.lab?.[h]&&h5(e,M5(t.lab[h],.38,Y,"#ffffff"),i,-.86,.35)}),{g:e,tick:(c,h)=>{e.rotation.y=.2*Math.sin(c*.8);for(const[i,a,r,f]of l){const p=J((h-f)/.35);i.visible=p>0,i.position.set(a,r+(1-p*p)*1.6,0)}}}}};function j1(t,e){const o=new THREE.Group;e.add(o);const s=[],n=(i,a,r,f,p=1,m=1)=>(i.position.set(a,r,f),i.scale.setScalar(p),o.add(i),s.push([i,r,m,a]),i),l=(i,a)=>{const r=new THREE.Group;return B(l5(.7,.7,.7,.08),a,{to:r}),h5(r,M5(i,.5,"#ffffff"),0,0,.36),r},c=(i,a=.35)=>{const r=new THREE.Group;return B(i5(),i,{to:r,s:a}),r};if(t==="英語")n(l("A","#f0426b"),-1.55,.36,-1.9,1.05,0),n(l("B","#2f7bea"),.12,.36,-2.2,1.05,0),n(l("C","#17a673"),1.6,.36,-1.9,1.05,0),n(l("D","#f08a16"),-.15,1.12,-2.25,.95,0).rotation.y=.35;else if(t==="数学"){const i=Q5.solid({k2:"cone",col:["#ffb400"]}),a=Q5.solid({k2:"cyl",col:["#f0426b"]});i.tick(0,9),a.tick(0,9),n(i.g,-1.55,.75,-2.1,.75),n(a.g,1.7,.75,-2.1,.7),n(l("+","#17a673"),.1,.4,-2.2,1,0),n(l("×","#9a5be0"),.2,1.15,-2.3,.85,0).rotation.y=-.4}else if(t==="理科"){const i=new THREE.Group,a=new THREE.MeshStandardMaterial({color:"#dff5ff",transparent:!0,opacity:.55,roughness:.2,depthWrite:!1});B(new THREE.ConeGeometry(.46,.8,36),a,{to:i,p:[0,.4,0],line:0,shadow:!1}),B(new THREE.ConeGeometry(.4,.5,36),"#5fd0a0",{to:i,p:[0,.27,0],line:0}),B(k5(.12,.12),"#eaf8ff",{to:i,p:[0,.84,0],s:[1,.36,1],line:.012}),B(i5(16),"#5fd0a0",{to:i,p:[.1,1.2,0],s:.07,line:.01}),B(i5(16),"#5fd0a0",{to:i,p:[-.06,1.38,0],s:.05,line:.01}),n(i,.12,0,-1.9,1.35,0),n(c1("H2O"),-1.6,1,-2.1,1.5),n(c1("CO2"),1.5,1.2,-2.3,1.2)}else{const i=Q5.globe({grid:0});i.tick(0,9),n(i.g,.1,.75,-2.1,.66);for(const[a,r,f,p]of[[-1.7,-2.4,1,"#7cc36a"],[1.75,-2.5,1.15,"#5fae6b"]]){const m=new THREE.Group;B(new THREE.ConeGeometry(.75,1.3,5),p,{to:m,p:[0,.65,0]}),B(new THREE.ConeGeometry(.28,.48,5),"#ffffff",{to:m,p:[0,1.09,0]}),n(m,a,0,r,f,0)}}const h=i=>s.forEach(([a,r,f,p],m)=>{f&&(a.position.y=r+.07*Math.sin(i*1.4+p*3),a.rotation.y=.35*Math.sin(i*.7+p))});return h.G=o,h}const K5=2.4,U1={cry:["#2f6fdc","#5b9cf5"],think:["#6d49d8","#9a7cf2"],wow:["#f0426b","#ff8a4a"],happy:["#ff9f1a","#ffd04a"]},R1=t=>{const e=/『([^』]{1,11})』/.exec(t);return e&&!/[{_^]/.test(e[1])?e[1]:null},P1=([t,e,o,s=0],n=0,l=1.6)=>({x:t,y:e,s:n,z:Math.max(1.06,Math.min(l,1500/o,s?1500/s:9))});function X1({sh:t,T:e,lines:o,marks:s,calm:n}){const l=[],c=[],h=t.lines.length,i=u=>e.c.filter(k=>k[2]===u),a=u=>u>=o.length?e.d:u===0?0:o[u].v?.ans?e.a:i(u)[0][0]-.12,r=(u,k,T,x={})=>l.push({t0:u,i:k,k:T,...x}),f=(u,k,T=.5)=>c.push({t:Math.max(0,u),k,v:T});let p=null,m=0,b=0,y=1;return o.forEach((u,k)=>{const T=i(k),x=a(k),W=a(k+1),H=W-x,M=q=>q?T[q][0]-.07:x,S=q=>q+1<T.length?M(q+1):W;u.t0=x,u.t1=W;const D=!!u.v;let Z=x,d=W,w=null,P=null;if(D&&(p=u.v),u.vv=p,u.v?.t==="quiz"){m=u.v0=x,u.v.len=H;const q=s(u.v);if(!u.v.ans)r(x,k,"board",{quiz:1,track:n?[{t:x,m:null}]:[{t:x,m:{x:720,y:380,z:1.12,s:-.7}},{t:Math.min(e.q-.3,Math.max(x+1.5,T[1]?M(1):0)),m:null,d:.45},{t:e.q+.1,m:{x:720,y:640,z:1.07,s:0},d:e.a-e.q-.2}]}),f(x-.16,"jan",.75);else{const E=!n&&!u.v.app&&q[u.v.q.answer];r(x,k,"board",{hit:1,track:E?[{t:x,m:{x:720,y:E[1]-60,z:1.13,s:.6}},{t:x+.95,m:null,d:.4}]:[{t:x,m:null}]}),f(x+.02,"kira",.6),f(x+.3,"pen",.5);const L=T.length-1;let R=!n&&L>0&&W-M(L)>.9&&M(L)-x>1.6?M(L):null;if(!n&&R==null&&H>3.4&&(R=T.map((F,s5)=>M(s5)).find(F=>F>x+1.6&&W-F>1.2)??x+H*.55),R!=null&&(r(R,k,"face",{who:"t"}),f(R,"swish",.35),W-R>K5)){const F=R+Math.min(1.9,(W-R)/2);r(F,k,"board",{track:[{t:F,m:E?{x:720,y:E[1]-40,z:1.14,s:-.6}:{x:720,y:600,z:1.12,s:-.6}},{t:F+.15,m:null,d:Math.max(.5,W-F-.3)}]}),f(F,"swish",.3)}}return}if(k>=h){r(x,k,"end",{who:"s"}),f(x,"pon",.5),!n&&T.length>1&&H>1.9&&M(1)-x>.5&&W-M(1)>.9&&(l[l.length-1].k="duo",r(M(1),k,"end",{who:"s"}),f(M(1),"kira",.35));return}if(k===0&&!D){u.v0=m;const q=["face","duo","close"],E=[];T.forEach((L,R)=>{(!R||M(R)-E[E.length-1]>.65&&W-M(R)>.55)&&E.push(M(R))}),E.length===1&&H>2&&E.push(x+H*.52),(n?[x]:E).forEach((L,R)=>{t.pre&&R&&R===E.length-1?r(L,k,"board",{pre:1,track:[{t:L,m:null}]}):r(L,k,E.length===2&&R?"close":q[R%3],{who:u.w}),f(L,R?"swish":"don",R?.4:.35)});return}if(!D){u.v0=m,r(x,k,"face",{who:u.w}),f(x,{wow:"boing",cry:"boing",think:"huh",happy:"kira"}[u.f]??"swish",.4),!n&&T.length>1&&M(1)-x>.75&&W-M(1)>.75&&(r(M(1),k,R1(u.s.split("/").slice(1).join(""))?"close":"duo",{who:u.w}),f(M(1),"swish",.3));return}const G=s(u.v),$=G.map(q=>[q[0],q[1],Math.max(...G.filter(E=>Math.abs(E[0]-q[0])<60).map(E=>E[2])),...q.slice(3)]),v=Math.max(1,$.length),C=.42*v+.75+(u.v.t==="table"||u.v.t==="eq"?.35:0);if(!n&&u.v.t==="big"&&!C5(u.v.x)&&!String(u.v.x).includes(`
`)){if(m=u.v0=x,u.v.len=H,r(x,k,"kw",{who:u.w,word:u.v.x,sub:u.v.s}),f(x,"don",.7),H>2.3){const q=T.map((E,L)=>M(L)).find(E=>E>x+1&&E<W-.8)??x+H/2;if(r(q,k,"kw",{who:u.w,word:u.v.x,sub:u.v.s,keep:1}),f(q,"swish",.35),W-q>2.4){const E=q+Math.min(1.7,(W-q)/2);r(E,k,"face",{who:u.w}),f(E,"swish",.3)}}return}if(!n&&u.w==="s"){const q=Math.min(1.05,T.length>1?M(1)-x:1.05,H-Math.max(1.9,C+.4));q>.6&&(P=q,Z=x+q)}!n&&b<3&&k!==l[l.length-1]?.kwi&&T.forEach((q,E)=>{const L=R1(q[3]),R=M(E),F=S(E);L&&!w&&F-R>.75&&R-Z>C&&(E===T.length-1||W-F>1)&&(w={w:L,a:R,b:Math.min(F,R+1.7)})}),w&&(b++,w.b>=W-.7&&(d=w.a)),m=u.v0=Z;const O=u.v.len=d-Z;P&&(r(x,k,"face",{who:"s"}),f(x,u.f==="happy"?"kira":"boing",.4)),y=-y;const _=u.v.fast?.3:Math.max(.35,O*.78/v),N={x:720,y:550,z:1,s:n?0:y*.75},X=[{t:Z,m:N}],z=u.v.note||u.v.c?v-1:v,V=Z+_*z-(z<v?.05:_-.62),e5=Math.min(V,Math.max(d-1.05,Z+_*(z-1)+.4));if(!n&&v>1&&v<=5&&_>=.58&&d-e5>.7&&P1($[0]).z>1.08){X.length=0;for(let q=0;q<z;q++)X.push({t:q?Z+_*q-.1:Z,m:P1($[q],(q%2?.7:-.7)*y,1.42),d:q?.26:0}),q&&f(Z+_*q-.1,"swish",.28);X.push({t:e5,m:N,d:.36})}f(Z,"whoosh",.4);let n5=0;if(!n){let q=0;for(let E=0;E<6;E++){const L=X[X.length-1],R=L.t+(L.d??0);if(d-R<=K5)break;const F=T.map(s5=>s5[0]-.07).find(s5=>s5>R+1&&s5<Math.min(d-.8,R+K5+.4))??R+Math.min(K5-.4,(d-R)/2);if(!n5&&!w&&$.length&&F>=Z+_*(v-1)+.5&&d-F>2.1){n5=F,X.push({t:F+1.15,m:{x:720,y:590,z:1.15,s:-y*1.9},d:0}),q=1;continue}X.push({t:F,m:q++%2?N:{x:720,y:590,z:1.15,s:-y*1.9},d:0}),f(F,"swish",.28)}}r(Z,k,"board",{track:X,first:1}),n5&&(r(n5,k,"face",{who:u.w}),f(n5,"swish",.3),r(n5+1.15,k,"board",{track:X}),f(n5+1.15,"swish",.3)),w&&(r(w.a,k,"kw",{who:u.w,word:w.w,sub:u.v.note,kwi:k+1}),f(w.a,"don",.75),w.b<W-.7&&(r(w.b,k,"board",{track:[{t:w.b,m:{x:720,y:600,z:1.07,s:y}}]}),f(w.b,"swish",.3)))}),l.sort((u,k)=>u.t0-k.t0),l.forEach((u,k)=>{u.t1=l[k+1]?.t0??e.d,u.n=k}),{cuts:l,sfx:c.sort((u,k)=>u.t-k.t)}}function Q1(t,e){const o={x:720,y:550,z:1,s:0};let s=0;for(;s+1<t.length&&e>=t[s+1].t;)s++;const n=t[s].m??o;if(!s||!t[s].d)return{...n,u:e-t[s].t,hard:!!s};const l=t[s-1].m??o,c=e-t[s].t,h=t[s].d>1?J(c/t[s].d):1-(1-J(c/t[s].d))**3;return{x:I5(l.x,n.x,h),y:I5(l.y,n.y,h),z:I5(l.z,n.z,h),s:I5(l.s,n.s,h),u:c}}function K1(t,e,o,s,n=200){const l=t.createRadialGradient(135,n,10,135,n,330);l.addColorStop(0,o),l.addColorStop(1,e),t.globalAlpha=1,t.fillStyle=l,t.fillRect(0,0,270,480),t.globalAlpha=.22,t.fillStyle="#fff";for(let c=0;c<14;c++){const h=c/14*c5+s*.25;t.beginPath(),t.moveTo(135,n),t.lineTo(135+700*Math.cos(h),n+700*Math.sin(h)),t.lineTo(135+700*Math.cos(h+.2),n+700*Math.sin(h+.2)),t.fill()}t.globalAlpha=1}function g1(t,e,o,s="255,255,255",n=800){if(e<0||e>.55)return;const l=(1-e/.55)*.85,c=a1(5+Math.floor(o*15));t.save(),t.translate(540,n),t.fillStyle=`rgba(${s},${l})`;for(let h=0;h<44;h++){const i=c()*c5,a=.012+c()*.028,r=610+c()*220+e*500;t.beginPath(),t.moveTo(Math.cos(i)*r,Math.sin(i)*r*1.25),t.lineTo(Math.cos(i-a)*1700,Math.sin(i-a)*1700),t.lineTo(Math.cos(i+a)*1700,Math.sin(i+a)*1700),t.fill()}t.restore()}function t2(t,e,o,s,n,l){const c=m5((n-.08)/.28);if(c<=0)return;t.save(),t.translate(o,s),t.scale(c,c),t.lineJoin=t.lineCap="round";const h=Math.sin(l*9)*.08;if(e==="wow"||e==="think")t.rotate(.16+h),I(t,e==="wow"?"！":"？",0,0,210,{col:e==="wow"?"#ffe23f":"#fff",out:Y,ow:.2});else if(e==="cry")for(const[i,a,r]of[[-26,-20,1],[42,30,.72]])t.save(),t.translate(i,a+10*Math.sin(l*6+i)),t.scale(r,r),t.rotate(-.35),t.beginPath(),t.moveTo(0,-62),t.bezierCurveTo(46,0,40,46,0,46),t.bezierCurveTo(-40,46,-46,0,0,-62),t.fillStyle="#c9ecff",t.strokeStyle=Y,t.lineWidth=11,t.stroke(),t.fill(),t.restore();else for(const[i,a,r,f]of[[0,0,1,0],[66,62,.6,1.5],[-46,74,.45,3]]){const p=r*(.8+.25*Math.sin(l*7+f))*64;t.beginPath();for(let m=0;m<8;m++){const b=m%2?p*.36:p,y=m/8*c5;t.lineTo(i+b*Math.sin(y),a-b*Math.cos(y))}t.closePath(),t.strokeStyle=Y,t.lineWidth=14,t.stroke(),t.fillStyle="#fff6a8",t.fill()}t.restore()}function e2(t,e,o,s,n,l){const c=String(e).length>6&&X5(t,String(e),200,820,2,900).length>1?X5(t,String(e),200,820,2,900):[String(e)];let h=c.length>1?210:330;h=Math.min(h,...c.map(f=>h*850/Math.max(1,o5(t,a5(f),h,900))));const i=J(s/.13),a=o?455:520;t.save(),t.translate(540,a),t.rotate(-.05+.008*Math.sin(n*4));const r=(1+(1-i)*.9)*(1+.05*Math.exp(-Math.max(0,s-.13)*9)*Math.sin(s*50));if(t.scale(r,r),t.globalAlpha=J(i*1.5),c.forEach((f,p)=>{const m=(p-(c.length-1)/2)*h*1.12;for(let b=18;b>0;b-=6)I(t,f,0,m+b,h,{col:Y,out:Y,ow:.2});I(t,f,0,m,h,{col:"#fff",out:Y,ow:.17})}),t.restore(),o){const f=String(o).split(`
`),p=f.length>1?62:72,m=Math.min(900,Math.max(...f.map(k=>o5(t,a5(k),p,800)))+80),b=f.length*p*1.3+44,y=m5((s-.2)/.3),u=455+h*(c.length>1?1.3:.68)+b/2+6;y>0&&(t.save(),t.translate(540,u),t.scale(y,y),r5(t,-m/2,-b/2,m,b,40,"#fff",Y,9),f.forEach((k,T)=>I(t,k,0,(T-(f.length-1)/2)*p*1.3,p,{max:m-50,w:800})),t.restore())}}function o2(t,e,o){if(e<-.24||e>.62)return;const s=f5((e+.24)/.2),n=f5((e-.36)/.26),l=1400-1700*s,c=1400-1700*n;t.save(),t.translate(0,640),t.rotate(-.1),t.beginPath(),t.rect(l,-400,Math.max(0,c-l)+.1,900),t.clip(),t.fillStyle=Y,t.fillRect(-300,-215,1800,430),t.fillStyle=o,t.fillRect(-300,-190,1800,380),t.fillStyle="rgba(255,255,255,.18)";for(let h=0;h<14;h++)t.beginPath(),t.moveTo(-300+h*130+e*200,190),t.lineTo(-240+h*130+e*200,190),t.lineTo(-160+h*130+e*200,-190),t.lineTo(-220+h*130+e*200,-190),t.fill();I(t,"3秒クイズ！",520,6,168,{col:"#fff",out:Y,ow:.16,k:m5((e+.14)/.26)}),t.restore()}function n2(t,e,o){const s=m5(e/.22);s<=0||(t.save(),t.translate(540,246),t.rotate(-.015),t.scale(s,s),r5(t,-485,-84,970,168,50,o,Y,11),I(t,"このあと、これが解ける！",0,4,74,{col:"#fff",max:880}),t.restore())}function a2(t,e,o){const s=m5(e/.26);if(s<=0)return;const n=o>.16,l=o>0?1-.13*Math.exp(-(((o-.12)/.09)**2)):1+.02*Math.sin(e*7);if(t.save(),t.translate(490,1338),t.scale(s*l,s*l),r5(t,-360,-80,720,160,80,n?"#17a673":t5,"#fff",14),I(t,n?"待ってるね！":"チャンネル登録",0,5,84,{col:"#fff",max:640}),t.restore(),o>.16&&o<.9){const c=(o-.16)/.74;t.save(),t.translate(490,1338),t.globalAlpha=1-c,t.fillStyle="#ffd04a";for(let h=0;h<12;h++){const i=h/12*c5,a=1+c*.55;t.beginPath(),t.arc(Math.cos(i)*400*a,Math.sin(i)*130*a,15*(1-c*.5),0,7),t.fill()}t.restore()}}function s2(t,e,o,s,n){if(n<=0)return;t.save(),t.translate(e,o),t.rotate(-.15),t.strokeStyle=t5,t.lineWidth=s*.13,t.lineCap=t.lineJoin="round";const l=J(n/.32),c=J((n-.3)/.35);t.beginPath();for(let h=0;h<=60*l;h++){const i=-1.57+h/60*c5*2.1,a=s*(.16+.46*h/60);t.lineTo(a*Math.cos(i),a*Math.sin(i))}if(t.stroke(),c>0){t.beginPath();for(let h=0;h<=120*c;h++){const i=-1.57+h/120*c5,a=s*(.8+.2*Math.abs(Math.sin(i*4)));t.lineTo(a*Math.cos(i),a*Math.sin(i))}t.stroke()}t.restore()}const i2=1080,b2=1920,M2={t:"happy",s:"neutral"},I5=(t,e,o)=>t+(e-t)*o,g5=(t,e,o)=>t.map((s,n)=>I5(s,e[n],o));function r2(t,e){const o={min:Z5(9,9,9),max:Z5(-9,-9,-9)},s=Z5(),n=(r,f,p,m)=>{o.min.min(s.set(r-m,f-m,p-m)),o.max.max(s.set(r+m,f+m,p+m))};for(let r=0;r<14;r++)t.tick(r*.63,10+r*.63),t.g.updateMatrixWorld(!0),t.g.traverseVisible(f=>{const p=f.geometry;if(!f.isMesh||!p)return;const m=Z5(),b=f.matrixWorld.elements;if(/Sphere/.test(p.type))p.boundingSphere||p.computeBoundingSphere(),m.copy(p.boundingSphere.center).applyMatrix4(f.matrixWorld),n(m.x,m.y,m.z,p.boundingSphere.radius*Math.max(Math.hypot(b[0],b[1],b[2]),Math.hypot(b[4],b[5],b[6]),Math.hypot(b[8],b[9],b[10])));else{p.boundingBox||p.computeBoundingBox();const{min:y,max:u}=p.boundingBox;for(let k=0;k<8;k++)m.set(k&1?y.x:u.x,k&2?y.y:u.y,k&4?y.z:u.z).applyMatrix4(f.matrixWorld),n(m.x,m.y,m.z,0)}});const l=3.36/E5,c=e.s?312:165,h=e.n?C5(e.n)?880:896:1050,i=o.max.x-o.min.x,a=o.max.y-o.min.y;return{s:Math.min(1290*l/i,(h-c)*l/a,1.5)*.95,bx:0,by:3.56+(F5/2-(c+h)/2)*l,cx:(o.min.x+o.max.x)/2,cy:(o.min.y+o.max.y)/2,back:-o.min.z}}function l2(t={}){N5=t.q??1;const e=t.w??i2,o=$1(e,Math.round(e*16/9)),s=O1(),n=A1(),l={},c=w5(E5,F5),h=w5(270,480),i=l5(3.5,2.7,.14,.06);{const d=new THREE.Group;B(l5(.95,.06,.95,.02),"#2b2f52",{to:d,p:[0,.16,0],r:[0,.78,0]}),B(k5(.36,.4),"#2b2f52",{to:d,p:[0,.03,0],s:[1,.22,1]}),B(i5(12),"#ffd23f",{to:d,p:[0,.2,0],s:.05,line:.008}),$5(d,.013,.013,"#ffd23f",0).userData.set([0,.2,0],[.5,.17,.3]),B(k5(.03,.055,12),"#ffd23f",{to:d,p:[.52,.03,.31],s:[1,.24,1],line:.008}),d.position.set(0,.9,0),d.rotation.set(-.06,0,.05),d.scale.setScalar(.86),s.head.add(d)}let a,r,f,p,m=new Map,b,y=[],u=null,k,T=-1,x=!!t.app,W;function H(d){if(l[d])return l[d];const w=Y5[d],P=new THREE.Scene;k1(P,{fill:2.3,keyP:[-3,5.5,7],sm:t.sm??1536,area:4.2}),P.background=w5(270,480,C=>{const O=C.createLinearGradient(0,0,0,480);O.addColorStop(0,w[2]),O.addColorStop(.62,w[1]),O.addColorStop(1,w[2]),C.fillStyle=O,C.fillRect(0,0,270,480),C.globalAlpha=.35,C.fillStyle="#fff";for(let _=0;_<16;_++){const N=_/16*c5;C.beginPath(),C.moveTo(135,170),C.lineTo(135+700*Math.cos(N),170+700*Math.sin(N)),C.lineTo(135+700*Math.cos(N+.19),170+700*Math.sin(N+.19)),C.fill()}}),B(new THREE.CylinderGeometry(4.6,4.6,.3,72),w[2],{to:P,p:[0,-.15,0],line:.03}),B(new THREE.CylinderGeometry(3.7,3.7,.02,72),"#ffffff",{to:P,p:[0,.01,0],line:0});const G=new THREE.Group;G.position.set(0,3.56,-.6),P.add(G),B(i,w[0],{to:G,line:.024});const $=new THREE.Mesh(new THREE.PlaneGeometry(3.36,3.36*F5/E5),new THREE.MeshBasicMaterial({map:c}));$.position.z=.085,G.add($);for(const C of[-1.2,1.2])B(k5(.055,.055),"#a86b3c",{to:G,p:[C,-2.41,-.08],s:[1,2.3,1]});B(new THREE.CylinderGeometry(.86,.9,.31,48),w[0],{to:P,p:[-.88,.155,.1],line:.02}),[["#2f7bea",.06],["#ffb400",-.05],["#17a673",.04],["#f0426b",-.03]].forEach(([C,O],_)=>{const N=new THREE.Group;N.position.set(.9+O,.08+_*.16,.3),N.rotation.y=O*2.5,P.add(N),B(l5(1.36,.15,.98,.03),C,{to:N,line:.016}),B(l5(1.3,.09,.96,.01),"#fffaf0",{to:N,p:[.05,0,.03],line:0})});const v=j1(d,P);return l[d]={sc:P,bd:G,bg:P.background,tick:v,G:v.G}}const M=d=>{let w=0;return y.forEach((P,G)=>{d>=P.t0-1e-4&&(w=G)}),y[w]},S=Z5(),D=(d,w)=>{const P=r.c.find(O=>w>=O[0]-.04&&w<O[1]+.06);if(!P||p[P[2]].w!==d)return 0;const G=w*20,$=Math.floor(G),v=+(r.m[$]??0),C=+(r.m[$+1]??0);return J((v+(C-v)*(G-$))/8)};W={gl:o.canvas,ans:!1,size(d){o.r.setSize(d,Math.round(d*16/9),!1)},cast(d){const w=new THREE.Scene;k1(w,{fill:2.3,keyP:[-3,5.5,7]}),o.r.setSize(d.px??900,d.px??900,!1),o.cam.aspect=1;const P=d.cy??1.25;return d.b&&(w.add(s.g),s.g.visible=!0,s.g.position.set(d.p?-.95:0,0,0),s.g.rotation.y=.12,s.g.scale.setScalar(.9),s.set({mood:d.b,arm:d.ba??"show",stick:d.ba==="point",open:d.open??.6,blink:0,yaw:.1,pitch:0,roll:.04,fkey:"c"+Math.random()},.4)),d.p&&(w.add(n.g),n.g.visible=!0,n.g.position.set(d.b?.95:0,0,.1),n.g.rotation.y=-.15,n.g.scale.setScalar(.98),n.set({mood:d.p,arm:d.pa??"cheer",open:d.open??.6,blink:0,pitch:0,look:0,ph:1.3,fkey:"c"+Math.random()},.4)),o.shot([0,P+.3,12],[0,P,0],d.fov??17),o.r.setClearColor(0,0),o.scene(w),o.canvas},get short(){return a},async load(d,w,P=""){await Promise.all([document.fonts.load("900 40px Study","あ漢A1"),document.fonts.load("800 40px Study","あ漢A1"),Y1(JSON.stringify(d),P)]),a=d,r=w,U5.clear();for(const v of m.values())v.g.removeFromParent();m.clear(),b=H(a.subject),u=null,T=-1,W.ans=!1,k={t:"quiz",q:a.quiz,len:3};const G=a.quiz;p=[...a.lines,["t:neutral:point",G.say,{t:"quiz",q:G,app:x}],["t:happy:cheer","",{t:"quiz",q:G,ans:1,app:x}],...r.out?[["s:happy:cheer",""]]:[]].map(([v,C,O],_)=>{const[N,X,z,V]=v.split(":");return{w:N,f:X,a:z,c:V,s:C,v:O}});const $=v=>{const C=[];return l1(c.userData.g,a,v,{t:0,lt:99,len:3,la:9,f:(...O)=>C.push(O)}),C};return{cuts:y,sfx:W.sfx}=X1({sh:a,T:r,lines:p,marks:$,calm:!!t.calm}),W.cuts=y,p.forEach(v=>{if(v.v?.t==="3d"){const C=Q5[v.v.k](v.v);C.g.traverse?.(O=>{O.isMesh&&(O.castShadow=!1)}),C.fit=r2(C,v.v),m.set(v.v,C)}}),W},get dur(){return r.d},draw(d){const w=M(d),P=w.i,G=p[P],$=d-G.t0,v=d-w.t0,C=G.w,O=b;W.cut=w;const _=w.pre?k:G.vv,N=w.pre?v*4+.3:d-G.v0,X=w.k!=="board",z=w.k==="end"?J((d-r.d+.36)/.3):0;X||l1(c.userData.g,a,_,{t:d,lt:N,len:_?.len??3,la:d-(r.a??0)}),X||(c.needsUpdate=!0),O.bd.visible=!X,O.G.visible=!X;const V=w.first||w.quiz?Math.exp(-Math.max(0,v)*7):0;if(X){const U=w.k==="kw"||P===0||z?null:U1[G.f];K1(h.userData.g,...U??[Y5[a.subject][0],Y5[a.subject][3]],d),h.needsUpdate=!0,O.sc.background=h}else O.sc.background=O.bg;O.bd.rotation.set(-.02+V*.1,V*.28*(P%2?1:-1),0),O.bd.position.y=3.56+.02*Math.sin(d*1.1),O.bd.scale.setScalar(1-V*.06),O.tick(d);const e5=p[P-1],K=C==="t"?"s":"t",n5=_?.t==="quiz"&&!_.ans&&d>r.q;let q={};q[C]=G.f||"neutral",q[K]=e5?.w===K&&$<.9?e5.f||"neutral":G.f==="wow"||G.f==="happy"?"happy":K==="s"&&$>1.6&&G.v?"think":"neutral",n5&&(q.s="think",q.t="neutral"),_?.ans&&G.v?.ans&&(q={t:"happy",s:"happy"}),w.k==="kw"&&(q.t=q.s="happy"),w.k==="duo"&&P===0&&(q.t="side"),z>.4&&(q.s=p[0].w==="s"?p[0].f:q.s);const E=D("t",d),L=D("s",d),R=n5?"point":C==="t"?G.a||(G.v?"point":$<1.6?"show":"down"):P&&p[P-1].vv===_?"down":"hip",F=j5[j5[R]?R:"point"],s5=T<0||Math.abs(d-T)>.3?9:d-T;T=d;const p5=1-Math.exp(-Math.max(0,s5)*11);u=u?{R:F.R.map((U,g)=>g5(u.R[g],U,p5)),L:F.L.map((U,g)=>g5(u.L[g],U,p5)),st:F.st}:{R:F.R,L:F.L,st:F.st};const S5=(U,g)=>(d*U+g)%3.3<.14,L5=(U,g)=>U==="happy"&&e1(d*.42+g,1)>.62?1:0,R5=Math.round(E*5)/5,V5=U=>U?.06*Math.max(0,Math.sin(d*3.4)):0,O5=(U,g,d5,x5,y5,v5)=>{(!U.g.parent||U.g.parent!==O.sc)&&O.sc.add(U.g),U.g.position.set(g,d5,x5),U.g.rotation.y=y5,U.g.scale.setScalar(v5)},t1=X&&w.k!=="duo"?w.who:0;s.g.visible=t1!=="s",n.g.visible=t1!=="t";const H1=_?.ans&&d>r.a?Math.abs(Math.sin((d-r.a)*6))*.12*Math.exp(-(d-r.a)*.8):0,c2=(G.w==="s"&&(G.f==="wow"||G.f==="happy")?Math.abs(Math.sin(v*7))*.16*Math.exp(-v*2):0)+H1;O5(s,-.88,.3+H1,.1,C==="t"&&!G.v?.22:.12,.9),O5(n,.88,.63+c2,.35,C==="s"?-.2:-.3,.98);const f2=G.v&&C==="t"?.16*Math.sin($*1.1):.12,h2=G.v&&$<1?-.1:0,L1=S5(.9,0),v1=S5(.8,1.3);s.set({mood:q.t,arm:u,stick:R==="point",open:R5,blink:L1,yaw:f2,pitch:h2+V5(C==="s"),roll:.03*Math.sin(d*1.9)*(E>.1?1.6:.6),fkey:`${a.id}${q.t}${R5}${L1}${L5(q.t,0)}${q.t==="cry"?Math.floor(d*10):""}`},d),n.set({mood:q.s,arm:C==="s"?(z?p[0].a:G.a)&&y1[z?p[0].a:G.a]?z?p[0].a:G.a:{wow:"wow",happy:"cheer",think:"think",cry:"think"}[q.s]??"ask":q.s==="think"?"think":q.s==="happy"?"cheer":"down",open:L,blink:v1,pitch:V5(C==="t")*1.4,look:C==="t"?-10:0,fkey:`${a.id}${q.s}${v1}${L5(q.s,.3)}${q.s==="cry"?Math.floor(d*10):""}`,ph:1.3},d);const p2=t.calm?0:.06*Math.exp(-v*10),f1=(U,g)=>Math.sin(d*U+g),G1=t.calm?0:w.k==="kw"&&!w.keep||w.hit||w.n===0?Math.exp(-v*9)*Math.sin(v*60)*.07:0;let u5;if(W.up=0,X)if(w.k==="duo")u5=[[-1.5+.5*J(v/2),1.7,11.9-.5*J(v/2)],[0,1.62,0],30.3,.03,[.5,.585]];else{const U=w.who==="s",g=U?.86:-.88,d5=U?1.42:1.6,x5=f5(J(v/2.5)),y5=[[g-.7,d5+.55,6.6],[g,d5+.5,0],30.3,0,[.5,.5]];u5=w.k==="kw"?[[g+(w.keep?-1.6:.9),d5+.1,7.2-.5*x5],[g,d5+.05,0],w.keep?28:30.3,w.keep?.03:-.03,[w.keep?.53:.46,.63]]:w.k==="close"?[[g+(U?.9:-.9),d5+.2,6-.5*x5],[g,d5+.42,0],30.3,U?.07:-.07,[.5,.52]]:[[g+(U?-.7:.7),d5+.55,7.2-.6*x5],[g,d5+.5,0],30.3,0,[.5,.5]],w.n===0&&(u5=y5.map(v5=>v5),u5[0]=[y5[0][0],y5[0][1],6.6+.7*f5(v/.35)-.5*J((v-.35)/2)]),z&&(u5=[g5(u5[0],y5[0],f5(z)),g5(u5[1],y5[1],f5(z)),30.3,0,[.5,.5]])}else{const U=Q1(w.track,d);W.up=J((U.z-1.08)/.05);const g=12.7/U.z-.1*J(U.u/3),d5=(U.x-720)*3.36/E5,x5=3.56+(550-U.y)*3.36/E5,y5=J((U.z-1)*4),v5=d5*.86,h1=!t.calm&&w.quiz&&!x&&d>r.q?.022*Math.exp(-((d-r.q)/(r.a-r.q-.15)*3%1)*5):0;u5=[[v5+U.s*1.1,x5+.1+.25*y5,g-.5],[v5,x5,-.5],30.3*(1+(U.hard?.05*Math.exp(-U.u*10):0)-h1),0,[.5,.281+.05*y5]]}o.shot([u5[0][0]+f1(.7,0)*.05+G1,u5[0][1]+f1(.9,1)*.03+G1*.7,u5[0][2]],u5[1],u5[2]*(1+(w.n&&!z?p2:0)),u5[3]+(t.calm?0:f1(.8,2)*.004),u5[4]);for(const[U,g]of m)if(U===_&&O.bd.visible){g.g.parent||O.sc.add(g.g),g.g.visible=!0;const{s:d5,bx:x5,by:y5,cx:v5,cy:h1,back:u2}=g.fit,z5=o.cam.position,D1=-.45+u2*d5,p1=(z5.z-D1)/(z5.z+.515),u1=d5*p1,d1=B5(N,.05);g.g.position.set(z5.x+(x5-z5.x)*p1-v5*u1*d1,z5.y+(y5-z5.y)*p1-h1*u1*d1+.012*Math.sin(d*1.7),D1),g.g.scale.setScalar(u1*d1),g.tick(d,N)}else g.g.visible=!1;o.scene(O.sc)},over(d,w){const P=W.cut,G=Y5[a.subject];if(!P)return;const $=P.i,v=p[$],C=w-P.t0,O=P.k!=="board",_=P.k==="end"&&w>r.d-.3&&!x;if(!t.calm&&(P.k==="kw"&&!P.keep||P.k==="close"||P.hit||P.n===0||P.k==="face"&&v.f==="wow")&&g1(d,C,w,"255,255,255",P.hit?640:900),P.hit&&C<.16&&!t.calm&&(d.fillStyle=`rgba(255,255,255,${.75*(1-C/.16)})`,d.fillRect(0,0,1080,1920)),O&&P.k!=="duo"&&P.k!=="kw"&&!_){const z=P.who==="s"?n:s,V=$===0&&v.f==="neutral"?"think":P.k==="end"?"happy":v.f;S.set(.62,P.who==="s"?1.52:1.62,0).applyMatrix4(z.g.matrixWorld).project(o.cam),V&&V!=="neutral"&&V!=="flat"&&V!=="side"&&t2(d,V,Math.min(930,540+S.x*540),J(960-S.y*960,$?700:800,1150),C,w)}if(P.k==="kw"&&e2(d,P.word,P.sub,P.keep?C+1:C,w,G[0]),$===0&&O||_){const z=String(a.hook).split(`
`),V=z.length,e5=_?w-r.d:w;let K=Math.min(158,540/V);P5(d,K),K=Math.min(K,...z.map(E=>K*950/Math.max(1,o5(d,a5(E),K,900))));const n5=1+(P.n&&!_?.09*Math.exp(-C*9):0);z.forEach((E,L)=>{const R=_?1:m5((w+.3-L*.1)/.3),F=470+(L-(V-1)/2)*K*1.28*(C5(E)?1.3:1);d.save(),d.translate(540,F),d.rotate(-.025+.008*Math.sin(e5*5)),d.scale(n5,n5),I(d,E,0,34,K,{k:R,col:Y,out:Y,ow:.36}),I(d,E,0,24,K,{k:R,out:"#ffffff",ow:.34}),d.restore()});const q=`${T1[a.grade]} ${a.course||a.subject}`;r5(d,340,186,400,84,42,"#fff",Y,8),I(d,q,540,230,52,{col:G[0],max:360})}if(P.pre&&n2(d,C-.12,G[0]),r.out===2&&$===p.length-1&&!x&&w<r.d-.3){const z=r.c[r.c.length-1];a2(d,w-r.c.find(V=>V[2]===$)[0]-.1,w-z[0]-.55)}const N=r.c.find((z,V)=>w>=z[0]-.08&&w<(r.c[V+1]?.[0]??r.d+1)-.08&&w<z[1]+.9);N&&!_&&(!O||N[2]===$)&&!(v.v?.t==="quiz"&&!v.v.ans&&w>r.q+.1)&&!(x&&W.ans==="wait")&&Z(d,N[3].replace(/『([^』]+)』/g,"『**$1**』"),p[N[2]].w,m5((w-N[0]+.2)/.22),w,O&&$>0&&P.k!=="kw",O?P.k==="kw"?{k:0,dy:56}:P.k==="duo"?{k:0,duo:1}:void 0:{k:W.up,y:J(960-S.set(0,3.56-550*3.36/E5,-.5).project(o.cam).y*960+34,780,1250)});const X=y.find(z=>z.quiz);if(X&&!t.calm&&o2(d,w-X.t0,G[0]),v.v?.t==="quiz"&&!v.v.ans&&w>r.q&&!x){const z=(w-r.q)/(r.a-r.q-.15),V=Math.ceil(3*(1-z));if(z<1){const n5=3*(1-z)%1,q=t.calm?1:1+.45*Math.exp(-(1-n5)*9);d.save(),d.translate(490,1335),d.scale(1.12*q,1.12*q),d.fillStyle="#fff",d.beginPath(),d.arc(0,0,96,0,7),d.fill(),d.lineWidth=22,d.strokeStyle="#eee6f5",d.beginPath(),d.arc(0,0,80,0,7),d.stroke(),d.strokeStyle=t5,d.lineCap="round",d.beginPath(),d.arc(0,0,80,-1.57,-1.57+c5*(1-z)),d.stroke();const E=3*(1-z)%1;I(d,String(Math.max(1,V)),0,4,100*(1+.15*E)),d.restore()}}if(v.v?.ans&&(!x||W.ans==="ok")){const z=w-r.a;if(z>0&&z<2.6){const V=a1(7);for(let e5=0;e5<46;e5++){const K=60+V()*860,n5=V(),q=-60-n5*500+z*(620+V()*420),E=V()*7+z*5;d.save(),d.translate(K+30*Math.sin(z*4+e5),q),d.rotate(E),d.fillStyle=T5[e5%5],d.globalAlpha=J((2.6-z)*2)*(q<1250?1:0),d.fillRect(-13,-8*Math.cos(E*2),26,16*Math.cos(E*2)),d.restore()}}}}};function Z(d,w,P,G,$,v,C={}){const _=v?1040:925,N=P==="t"?"#e2731c":"#3f66c9",X=C.k??0,z=v?104:60,V=v?880:800,e5=o5(d,a5(w),z,800)<V*(v?1.28:1.12),K=e5?[w]:X5(d,w,z,V,v?3:2,800),n5=Math.max(...K.map(O5=>o5(d,a5(O5),z,800))),q=Math.min(z,z*(V+10)/n5),E=v?134:70,L=K.length*E+(v?84:28),R=v?C.duo?590:470:I5((K.length>1?1354:1368)+(C.dy??0),(C.y??1200)+(K.length>1?44:0),X),F=Math.min(_-40,Math.max(v?560:430,Math.min(n5,V+10)+(v?120:86))),s5=v?540:J(P==="t"?290:700,40+F/2,_-F/2);d.save(),d.translate(s5,R),d.scale(.92+.08*G,.92+.08*G),d.globalAlpha=J(G*2);const p5=(v&&!C.duo?540:P==="t"?285:790)-s5,S5=v||X>.5?1:-1,L5=S5*L/2,R5=v?1.5:1,V5=[p5+(P==="t"?8:-8)*R5,L5+S5*42*R5];d.shadowColor="rgba(43,33,64,.25)",d.shadowBlur=18,d.shadowOffsetY=8,d.lineJoin="round",r5(d,-F/2,-L/2,F,L,v?64:44,"#fff",N,v?12:9),d.shadowColor="transparent",d.beginPath(),d.moveTo(p5-30*R5,L5-S5*8),d.lineTo(...V5),d.lineTo(p5+30*R5,L5-S5*8),d.closePath(),d.fillStyle="#fff",d.fill(),d.strokeStyle=N,d.lineWidth=v?12:9,d.beginPath(),d.moveTo(p5-30*R5,L5),d.lineTo(...V5),d.lineTo(p5+30*R5,L5),d.stroke(),K.forEach((O5,t1)=>I(d,O5,0,(t1-(K.length-1)/2)*E,q,{w:800})),d.restore()}return W}window.StudyShow=l2,window.StudyBoard=l1})();
