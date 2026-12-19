/* Three.js 0.180.0
The MIT License

Copyright © 2010-2025 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
*/
var ImpulsoTHREE=(()=>{var oa=Object.defineProperty;var Nh=Object.getOwnPropertyDescriptor;var Fh=Object.getOwnPropertyNames;var Oh=Object.prototype.hasOwnProperty;var Bh=(i,t)=>{for(var e in t)oa(i,e,{get:t[e],enumerable:!0})},zh=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Fh(t))!Oh.call(i,s)&&s!==e&&oa(i,s,{get:()=>t[s],enumerable:!(n=Nh(t,s))||n.enumerable});return i};var Vh=i=>zh(oa({},"__esModule",{value:!0}),i);var pg={};Bh(pg,{AdditiveBlending:()=>Ws,BackSide:()=>ve,BoxGeometry:()=>Pn,BufferAttribute:()=>fe,BufferGeometry:()=>le,CanvasTexture:()=>bs,CircleGeometry:()=>As,Clock:()=>Hs,Color:()=>Ct,ConeGeometry:()=>ws,CylinderGeometry:()=>Bi,DataTexture:()=>Di,DirectionalLight:()=>ks,DoubleSide:()=>Ge,EdgesGeometry:()=>Cs,Float32BufferAttribute:()=>kt,FogExp2:()=>_s,GridHelper:()=>Gs,Group:()=>pn,HemisphereLight:()=>Bs,InstancedMesh:()=>Ms,LatheGeometry:()=>Rs,LineBasicMaterial:()=>qn,LineSegments:()=>Fi,LinearFilter:()=>Ne,MathUtils:()=>nl,Matrix4:()=>Yt,Mesh:()=>Te,MeshBasicMaterial:()=>Xn,MeshLambertMaterial:()=>Ns,MeshPhongMaterial:()=>Us,MeshStandardMaterial:()=>Ds,NormalBlending:()=>xn,Object3D:()=>ue,OctahedronGeometry:()=>Is,PerspectiveCamera:()=>xe,PlaneGeometry:()=>Yn,PointLight:()=>zs,Points:()=>Ss,PointsMaterial:()=>Oi,Quaternion:()=>$e,RepeatWrapping:()=>bi,SRGBColorSpace:()=>Ce,Scene:()=>xs,ShaderMaterial:()=>Be,SphereGeometry:()=>Ps,Sprite:()=>ys,SpriteMaterial:()=>Li,TextureLoader:()=>Os,TorusGeometry:()=>Ls,Vector2:()=>Tt,Vector3:()=>I,WebGLRenderer:()=>na,mergeGeometries:()=>Ch});var oc=0,ka=1,ac=2;var Ha=1,lc=2,on=3,_n=0,ve=1,Ge=2,yn=0,xn=1,Ws=2,Ga=3,Wa=4,cc=5,In=100,hc=101,uc=102,dc=103,fc=104,pc=200,mc=201,gc=202,_c=203,Dr=204,Ur=205,xc=206,vc=207,yc=208,Mc=209,Sc=210,bc=211,Tc=212,Ec=213,Ac=214,oo=0,ao=1,lo=2,Gn=3,co=4,ho=5,uo=6,fo=7,Xs=0,wc=1,Cc=2,Mn=0,Rc=1,Ic=2,Pc=3,Lc=4,Dc=5,Uc=6,Nc=7;var Xa=300,Jn=301,$n=302,po=303,mo=304,qs=306,bi=1e3,Rn=1001,Nr=1002,Ie=1003,Fc=1004;var Ys=1005;var Ne=1006,go=1007;var Un=1008;var Ke=1009,qa=1010,Ya=1011,ki=1012,_o=1013,Nn=1014,Qe=1015,Hi=1016,xo=1017,vo=1018,Gi=1020,Za=35902,Ja=35899,$a=1021,Ka=1022,We=1023,Ti=1026,Wi=1027,yo=1028,Mo=1029,Qa=1030,So=1031;var bo=1033,Zs=33776,Js=33777,$s=33778,Ks=33779,To=35840,Eo=35841,Ao=35842,wo=35843,Co=36196,Ro=37492,Io=37496,Po=37808,Lo=37809,Do=37810,Uo=37811,No=37812,Fo=37813,Oo=37814,Bo=37815,zo=37816,Vo=37817,ko=37818,Ho=37819,Go=37820,Wo=37821,Xo=36492,qo=36494,Yo=36495,Zo=36283,Jo=36284,$o=36285,Ko=36286;var ls=2300,Fr=2301,Pr=2302,Da=2400,Ua=2401,Na=2402;var Oc=3200,Bc=3201;var Qs=0,zc=1,Sn="",Ce="srgb",Wn="srgb-linear",cs="linear",$t="srgb";var Hn=7680;var Fa=519,Vc=512,kc=513,Hc=514,ja=515,Gc=516,Wc=517,Xc=518,qc=519,Or=35044;var tl="300 es",Je=2e3,hs=2001;var vn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Me=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Rl=1234567,Mi=Math.PI/180,Ei=180/Math.PI;function mn(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Me[i&255]+Me[i>>8&255]+Me[i>>16&255]+Me[i>>24&255]+"-"+Me[t&255]+Me[t>>8&255]+"-"+Me[t>>16&15|64]+Me[t>>24&255]+"-"+Me[e&63|128]+Me[e>>8&255]+"-"+Me[e>>16&255]+Me[e>>24&255]+Me[n&255]+Me[n>>8&255]+Me[n>>16&255]+Me[n>>24&255]).toLowerCase()}function zt(i,t,e){return Math.max(t,Math.min(e,i))}function el(i,t){return(i%t+t)%t}function kh(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Hh(i,t,e){return i!==t?(e-i)/(t-i):0}function as(i,t,e){return(1-e)*i+e*t}function Gh(i,t,e,n){return as(i,t,1-Math.exp(-e*n))}function Wh(i,t=1){return t-Math.abs(el(i,t*2)-t)}function Xh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function qh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Yh(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Zh(i,t){return i+Math.random()*(t-i)}function Jh(i){return i*(.5-Math.random())}function $h(i){i!==void 0&&(Rl=i);let t=Rl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Kh(i){return i*Mi}function Qh(i){return i*Ei}function jh(i){return(i&i-1)===0&&i!==0}function tu(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function eu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function nu(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),p=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*u,c*f,a*l);break;case"YZY":i.set(c*f,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*f,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*p,a*l);break;case"YXY":i.set(c*p,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*p,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ze(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Zt(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var nl={DEG2RAD:Mi,RAD2DEG:Ei,generateUUID:mn,clamp:zt,euclideanModulo:el,mapLinear:kh,inverseLerp:Hh,lerp:as,damp:Gh,pingpong:Wh,smoothstep:Xh,smootherstep:qh,randInt:Yh,randFloat:Zh,randFloatSpread:Jh,seededRandom:$h,degToRad:Kh,radToDeg:Qh,isPowerOfTwo:jh,ceilPowerOfTwo:tu,floorPowerOfTwo:eu,setQuaternionFromProperEuler:nu,normalize:Zt,denormalize:Ze},Tt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=zt(this.x,t.x,e.x),this.y=zt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=zt(this.x,t,e),this.y=zt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$e=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],p=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=p,t[e+2]=g,t[e+3]=x;return}if(u!==x||c!==f||l!==p||h!==g){let m=1-a,d=c*f+l*p+h*g+u*x,b=d>=0?1:-1,T=1-d*d;if(T>Number.EPSILON){let w=Math.sqrt(T),A=Math.atan2(w,d*b);m=Math.sin(m*A)/w,a=Math.sin(a*A)/w}let y=a*b;if(c=c*m+f*y,l=l*m+p*y,h=h*m+g*y,u=u*m+x*y,m===1-a){let w=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=w,l*=w,h*=w,u*=w}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*p-l*f,t[e+1]=c*g+h*f+l*u-a*p,t[e+2]=l*g+h*p+a*f-c*u,t[e+3]=h*g-a*u-c*f-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),p=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u-f*p*g;break;case"YXZ":this._x=f*h*u+l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u+f*p*g;break;case"ZXY":this._x=f*h*u-l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u-f*p*g;break;case"ZYX":this._x=f*h*u-l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u+f*p*g;break;case"YZX":this._x=f*h*u+l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u-f*p*g;break;case"XZY":this._x=f*h*u-l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(h-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(zt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Il.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Il.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=zt(this.x,t.x,e.x),this.y=zt(this.y,t.y,e.y),this.z=zt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=zt(this.x,t,e),this.y=zt(this.y,t,e),this.z=zt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return aa.copy(this).projectOnVector(t),this.sub(aa)}reflect(t){return this.sub(aa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},aa=new I,Il=new $e,Ut=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],p=n[5],g=n[8],x=s[0],m=s[3],d=s[6],b=s[1],T=s[4],y=s[7],w=s[2],A=s[5],R=s[8];return r[0]=o*x+a*b+c*w,r[3]=o*m+a*T+c*A,r[6]=o*d+a*y+c*R,r[1]=l*x+h*b+u*w,r[4]=l*m+h*T+u*A,r[7]=l*d+h*y+u*R,r[2]=f*x+p*b+g*w,r[5]=f*m+p*T+g*A,r[8]=f*d+p*y+g*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,p=l*r-o*c,g=e*u+n*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*l-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=f*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=p*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(la.makeScale(t,e)),this}rotate(t){return this.premultiply(la.makeRotation(-t)),this}translate(t,e){return this.premultiply(la.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},la=new Ut;function il(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ai(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Yc(){let i=Ai("canvas");return i.style.display="block",i}var Pl={};function wi(i){i in Pl||(Pl[i]=!0,console.warn(i))}function Zc(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Ll=new Ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dl=new Ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function iu(){let i={enabled:!0,workingColorSpace:Wn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===$t&&(s.r=gn(s.r),s.g=gn(s.g),s.b=gn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===$t&&(s.r=Si(s.r),s.g=Si(s.g),s.b=Si(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Sn?cs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return wi("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return wi("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Wn]:{primaries:t,whitePoint:n,transfer:cs,toXYZ:Ll,fromXYZ:Dl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ce},outputColorSpaceConfig:{drawingBufferColorSpace:Ce}},[Ce]:{primaries:t,whitePoint:n,transfer:$t,toXYZ:Ll,fromXYZ:Dl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ce}}}),i}var Gt=iu();function gn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Si(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ii,Br=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ii===void 0&&(ii=Ai("canvas")),ii.width=t.width,ii.height=t.height;let s=ii.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ii}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ai("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=gn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(gn(e[n]/255)*255):e[n]=gn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},su=0,Ci=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:su++}),this.uuid=mn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ca(s[o].image)):r.push(ca(s[o]))}else r=ca(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ca(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Br.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ru=0,ha=new I,be=class i extends vn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Rn,s=Rn,r=Ne,o=Un,a=We,c=Ke,l=i.DEFAULT_ANISOTROPY,h=Sn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ru++}),this.uuid=mn(),this.name="",this.source=new Ci(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Tt(0,0),this.repeat=new Tt(1,1),this.center=new Tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ut,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ha).x}get height(){return this.source.getSize(ha).y}get depth(){return this.source.getSize(ha).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Xa)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case bi:t.x=t.x-Math.floor(t.x);break;case Rn:t.x=t.x<0?0:1;break;case Nr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case bi:t.y=t.y-Math.floor(t.y);break;case Rn:t.y=t.y<0?0:1;break;case Nr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};be.DEFAULT_IMAGE=null;be.DEFAULT_MAPPING=Xa;be.DEFAULT_ANISOTROPY=1;var Jt=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],p=c[5],g=c[9],x=c[2],m=c[6],d=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(l+1)/2,y=(p+1)/2,w=(d+1)/2,A=(h+f)/4,R=(u+x)/4,L=(g+m)/4;return T>y&&T>w?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=A/n,r=R/n):y>w?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=A/s,r=L/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=R/r,s=L/r),this.set(n,s,r,e),this}let b=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(u-x)/b,this.z=(f-h)/b,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=zt(this.x,t.x,e.x),this.y=zt(this.y,t.y,e.y),this.z=zt(this.z,t.z,e.z),this.w=zt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=zt(this.x,t,e),this.y=zt(this.y,t,e),this.z=zt(this.z,t,e),this.w=zt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},zr=class extends vn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ne,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Jt(0,0,t,e),this.scissorTest=!1,this.viewport=new Jt(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new be(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Ne,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ci(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},nn=class extends zr{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},us=class extends be{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ie,this.minFilter=Ie,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Vr=class extends be{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ie,this.minFilter=Ie,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var sn=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Xe.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Xe.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Xe.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Xe):Xe.fromBufferAttribute(r,o),Xe.applyMatrix4(t.matrixWorld),this.expandByPoint(Xe);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),nr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),nr.copy(n.boundingBox)),nr.applyMatrix4(t.matrixWorld),this.union(nr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Xe),Xe.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter($i),ir.subVectors(this.max,$i),si.subVectors(t.a,$i),ri.subVectors(t.b,$i),oi.subVectors(t.c,$i),bn.subVectors(ri,si),Tn.subVectors(oi,ri),Bn.subVectors(si,oi);let e=[0,-bn.z,bn.y,0,-Tn.z,Tn.y,0,-Bn.z,Bn.y,bn.z,0,-bn.x,Tn.z,0,-Tn.x,Bn.z,0,-Bn.x,-bn.y,bn.x,0,-Tn.y,Tn.x,0,-Bn.y,Bn.x,0];return!ua(e,si,ri,oi,ir)||(e=[1,0,0,0,1,0,0,0,1],!ua(e,si,ri,oi,ir))?!1:(sr.crossVectors(bn,Tn),e=[sr.x,sr.y,sr.z],ua(e,si,ri,oi,ir))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Xe).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Xe).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(cn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),cn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),cn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),cn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),cn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),cn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),cn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),cn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(cn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},cn=[new I,new I,new I,new I,new I,new I,new I,new I],Xe=new I,nr=new sn,si=new I,ri=new I,oi=new I,bn=new I,Tn=new I,Bn=new I,$i=new I,ir=new I,sr=new I,zn=new I;function ua(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){zn.fromArray(i,r);let a=s.x*Math.abs(zn.x)+s.y*Math.abs(zn.y)+s.z*Math.abs(zn.z),c=t.dot(zn),l=e.dot(zn),h=n.dot(zn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var ou=new sn,Ki=new I,da=new I,rn=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):ou.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ki.subVectors(t,this.center);let e=Ki.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ki,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(da.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ki.copy(t.center).add(da)),this.expandByPoint(Ki.copy(t.center).sub(da))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},hn=new I,fa=new I,rr=new I,En=new I,pa=new I,or=new I,ma=new I,Ri=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,hn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=hn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(hn.copy(this.origin).addScaledVector(this.direction,e),hn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){fa.copy(t).add(e).multiplyScalar(.5),rr.copy(e).sub(t).normalize(),En.copy(this.origin).sub(fa);let r=t.distanceTo(e)*.5,o=-this.direction.dot(rr),a=En.dot(this.direction),c=-En.dot(rr),l=En.lengthSq(),h=Math.abs(1-o*o),u,f,p,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,p=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(fa).addScaledVector(rr,f),p}intersectSphere(t,e){hn.subVectors(t.center,this.origin);let n=hn.dot(this.direction),s=hn.dot(hn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,hn)!==null}intersectTriangle(t,e,n,s,r){pa.subVectors(e,t),or.subVectors(n,t),ma.crossVectors(pa,or);let o=this.direction.dot(ma),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;En.subVectors(this.origin,t);let c=a*this.direction.dot(or.crossVectors(En,or));if(c<0)return null;let l=a*this.direction.dot(pa.cross(En));if(l<0||c+l>o)return null;let h=-a*En.dot(ma);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Yt=class i{constructor(t,e,n,s,r,o,a,c,l,h,u,f,p,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,f,p,g,x,m)}set(t,e,n,s,r,o,a,c,l,h,u,f,p,g,x,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=g,d[11]=x,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/ai.setFromMatrixColumn(t,0).length(),r=1/ai.setFromMatrixColumn(t,1).length(),o=1/ai.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,p=o*u,g=a*h,x=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=p+g*l,e[5]=f-x*l,e[9]=-a*c,e[2]=x-f*l,e[6]=g+p*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,p=c*u,g=l*h,x=l*u;e[0]=f+x*a,e[4]=g*a-p,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=p*a-g,e[6]=x+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,p=c*u,g=l*h,x=l*u;e[0]=f-x*a,e[4]=-o*u,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,p=o*u,g=a*h,x=a*u;e[0]=c*h,e[4]=g*l-p,e[8]=f*l+x,e[1]=c*u,e[5]=x*l+f,e[9]=p*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,p=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=x-f*u,e[8]=g*u+p,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=p*u+g,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*c,p=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+x,e[5]=o*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(au,t,lu)}lookAt(t,e,n){let s=this.elements;return De.subVectors(t,e),De.lengthSq()===0&&(De.z=1),De.normalize(),An.crossVectors(n,De),An.lengthSq()===0&&(Math.abs(n.z)===1?De.x+=1e-4:De.z+=1e-4,De.normalize(),An.crossVectors(n,De)),An.normalize(),ar.crossVectors(De,An),s[0]=An.x,s[4]=ar.x,s[8]=De.x,s[1]=An.y,s[5]=ar.y,s[9]=De.y,s[2]=An.z,s[6]=ar.z,s[10]=De.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],p=n[13],g=n[2],x=n[6],m=n[10],d=n[14],b=n[3],T=n[7],y=n[11],w=n[15],A=s[0],R=s[4],L=s[8],S=s[12],M=s[1],P=s[5],F=s[9],V=s[13],G=s[2],q=s[6],W=s[10],et=s[14],k=s[3],rt=s[7],ct=s[11],St=s[15];return r[0]=o*A+a*M+c*G+l*k,r[4]=o*R+a*P+c*q+l*rt,r[8]=o*L+a*F+c*W+l*ct,r[12]=o*S+a*V+c*et+l*St,r[1]=h*A+u*M+f*G+p*k,r[5]=h*R+u*P+f*q+p*rt,r[9]=h*L+u*F+f*W+p*ct,r[13]=h*S+u*V+f*et+p*St,r[2]=g*A+x*M+m*G+d*k,r[6]=g*R+x*P+m*q+d*rt,r[10]=g*L+x*F+m*W+d*ct,r[14]=g*S+x*V+m*et+d*St,r[3]=b*A+T*M+y*G+w*k,r[7]=b*R+T*P+y*q+w*rt,r[11]=b*L+T*F+y*W+w*ct,r[15]=b*S+T*V+y*et+w*St,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],p=t[14],g=t[3],x=t[7],m=t[11],d=t[15];return g*(+r*c*u-s*l*u-r*a*f+n*l*f+s*a*p-n*c*p)+x*(+e*c*p-e*l*f+r*o*f-s*o*p+s*l*h-r*c*h)+m*(+e*l*u-e*a*p-r*o*u+n*o*p+r*a*h-n*l*h)+d*(-s*a*h-e*c*u+e*a*f+s*o*u-n*o*f+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],p=t[11],g=t[12],x=t[13],m=t[14],d=t[15],b=u*m*l-x*f*l+x*c*p-a*m*p-u*c*d+a*f*d,T=g*f*l-h*m*l-g*c*p+o*m*p+h*c*d-o*f*d,y=h*x*l-g*u*l+g*a*p-o*x*p-h*a*d+o*u*d,w=g*u*c-h*x*c-g*a*f+o*x*f+h*a*m-o*u*m,A=e*b+n*T+s*y+r*w;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/A;return t[0]=b*R,t[1]=(x*f*r-u*m*r-x*s*p+n*m*p+u*s*d-n*f*d)*R,t[2]=(a*m*r-x*c*r+x*s*l-n*m*l-a*s*d+n*c*d)*R,t[3]=(u*c*r-a*f*r-u*s*l+n*f*l+a*s*p-n*c*p)*R,t[4]=T*R,t[5]=(h*m*r-g*f*r+g*s*p-e*m*p-h*s*d+e*f*d)*R,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*d-e*c*d)*R,t[7]=(o*f*r-h*c*r+h*s*l-e*f*l-o*s*p+e*c*p)*R,t[8]=y*R,t[9]=(g*u*r-h*x*r-g*n*p+e*x*p+h*n*d-e*u*d)*R,t[10]=(o*x*r-g*a*r+g*n*l-e*x*l-o*n*d+e*a*d)*R,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*p-e*a*p)*R,t[12]=w*R,t[13]=(h*x*s-g*u*s+g*n*f-e*x*f-h*n*m+e*u*m)*R,t[14]=(g*a*s-o*x*s-g*n*c+e*x*c+o*n*m-e*a*m)*R,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*f+e*a*f)*R,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,p=r*h,g=r*u,x=o*h,m=o*u,d=a*u,b=c*l,T=c*h,y=c*u,w=n.x,A=n.y,R=n.z;return s[0]=(1-(x+d))*w,s[1]=(p+y)*w,s[2]=(g-T)*w,s[3]=0,s[4]=(p-y)*A,s[5]=(1-(f+d))*A,s[6]=(m+b)*A,s[7]=0,s[8]=(g+T)*R,s[9]=(m-b)*R,s[10]=(1-(f+x))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=ai.set(s[0],s[1],s[2]).length(),o=ai.set(s[4],s[5],s[6]).length(),a=ai.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],qe.copy(this);let l=1/r,h=1/o,u=1/a;return qe.elements[0]*=l,qe.elements[1]*=l,qe.elements[2]*=l,qe.elements[4]*=h,qe.elements[5]*=h,qe.elements[6]*=h,qe.elements[8]*=u,qe.elements[9]*=u,qe.elements[10]*=u,e.setFromRotationMatrix(qe),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Je,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),p=(n+s)/(n-s),g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===Je)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===hs)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Je,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),p=-(n+s)/(n-s),g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===Je)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===hs)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ai=new I,qe=new Yt,au=new I(0,0,0),lu=new I(1,1,1),An=new I,ar=new I,De=new I,Ul=new Yt,Nl=new $e,Fe=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-zt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(zt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-zt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(zt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ul.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ul,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Nl.setFromEuler(this),this.setFromQuaternion(Nl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fe.DEFAULT_ORDER="XYZ";var ds=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},cu=0,Fl=new I,li=new $e,un=new Yt,lr=new I,Qi=new I,hu=new I,uu=new $e,Ol=new I(1,0,0),Bl=new I(0,1,0),zl=new I(0,0,1),Vl={type:"added"},du={type:"removed"},ci={type:"childadded",child:null},ga={type:"childremoved",child:null},ue=class i extends vn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cu++}),this.uuid=mn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new I,e=new Fe,n=new $e,s=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Yt},normalMatrix:{value:new Ut}}),this.matrix=new Yt,this.matrixWorld=new Yt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ds,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return li.setFromAxisAngle(t,e),this.quaternion.multiply(li),this}rotateOnWorldAxis(t,e){return li.setFromAxisAngle(t,e),this.quaternion.premultiply(li),this}rotateX(t){return this.rotateOnAxis(Ol,t)}rotateY(t){return this.rotateOnAxis(Bl,t)}rotateZ(t){return this.rotateOnAxis(zl,t)}translateOnAxis(t,e){return Fl.copy(t).applyQuaternion(this.quaternion),this.position.add(Fl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ol,t)}translateY(t){return this.translateOnAxis(Bl,t)}translateZ(t){return this.translateOnAxis(zl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(un.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?lr.copy(t):lr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Qi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?un.lookAt(Qi,lr,this.up):un.lookAt(lr,Qi,this.up),this.quaternion.setFromRotationMatrix(un),s&&(un.extractRotation(s.matrixWorld),li.setFromRotationMatrix(un),this.quaternion.premultiply(li.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Vl),ci.child=t,this.dispatchEvent(ci),ci.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(du),ga.child=t,this.dispatchEvent(ga),ga.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),un.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),un.multiply(t.parent.matrixWorld)),t.applyMatrix4(un),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Vl),ci.child=t,this.dispatchEvent(ci),ci.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qi,t,hu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qi,uu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};ue.DEFAULT_UP=new I(0,1,0);ue.DEFAULT_MATRIX_AUTO_UPDATE=!0;ue.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ye=new I,dn=new I,_a=new I,fn=new I,hi=new I,ui=new I,kl=new I,xa=new I,va=new I,ya=new I,Ma=new Jt,Sa=new Jt,ba=new Jt,en=class i{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ye.subVectors(t,e),s.cross(Ye);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ye.subVectors(s,e),dn.subVectors(n,e),_a.subVectors(t,e);let o=Ye.dot(Ye),a=Ye.dot(dn),c=Ye.dot(_a),l=dn.dot(dn),h=dn.dot(_a),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,fn)===null?!1:fn.x>=0&&fn.y>=0&&fn.x+fn.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,fn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,fn.x),c.addScaledVector(o,fn.y),c.addScaledVector(a,fn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Ma.setScalar(0),Sa.setScalar(0),ba.setScalar(0),Ma.fromBufferAttribute(t,e),Sa.fromBufferAttribute(t,n),ba.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ma,r.x),o.addScaledVector(Sa,r.y),o.addScaledVector(ba,r.z),o}static isFrontFacing(t,e,n,s){return Ye.subVectors(n,e),dn.subVectors(t,e),Ye.cross(dn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ye.subVectors(this.c,this.b),dn.subVectors(this.a,this.b),Ye.cross(dn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;hi.subVectors(s,n),ui.subVectors(r,n),xa.subVectors(t,n);let c=hi.dot(xa),l=ui.dot(xa);if(c<=0&&l<=0)return e.copy(n);va.subVectors(t,s);let h=hi.dot(va),u=ui.dot(va);if(h>=0&&u<=h)return e.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(hi,o);ya.subVectors(t,r);let p=hi.dot(ya),g=ui.dot(ya);if(g>=0&&p<=g)return e.copy(r);let x=p*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(ui,a);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return kl.subVectors(r,s),a=(u-h)/(u-h+(p-g)),e.copy(s).addScaledVector(kl,a);let d=1/(m+x+f);return o=x*d,a=f*d,e.copy(n).addScaledVector(hi,o).addScaledVector(ui,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Jc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wn={h:0,s:0,l:0},cr={h:0,s:0,l:0};function Ta(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ct=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ce){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Gt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Gt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Gt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Gt.workingColorSpace){if(t=el(t,1),e=zt(e,0,1),n=zt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ta(o,r,t+1/3),this.g=Ta(o,r,t),this.b=Ta(o,r,t-1/3)}return Gt.colorSpaceToWorking(this,s),this}setStyle(t,e=Ce){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ce){let n=Jc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=gn(t.r),this.g=gn(t.g),this.b=gn(t.b),this}copyLinearToSRGB(t){return this.r=Si(t.r),this.g=Si(t.g),this.b=Si(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ce){return Gt.workingToColorSpace(Se.copy(this),t),Math.round(zt(Se.r*255,0,255))*65536+Math.round(zt(Se.g*255,0,255))*256+Math.round(zt(Se.b*255,0,255))}getHexString(t=Ce){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Gt.workingColorSpace){Gt.workingToColorSpace(Se.copy(this),e);let n=Se.r,s=Se.g,r=Se.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Gt.workingColorSpace){return Gt.workingToColorSpace(Se.copy(this),e),t.r=Se.r,t.g=Se.g,t.b=Se.b,t}getStyle(t=Ce){Gt.workingToColorSpace(Se.copy(this),t);let e=Se.r,n=Se.g,s=Se.b;return t!==Ce?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(wn),this.setHSL(wn.h+t,wn.s+e,wn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(wn),t.getHSL(cr);let n=as(wn.h,cr.h,e),s=as(wn.s,cr.s,e),r=as(wn.l,cr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Se=new Ct;Ct.NAMES=Jc;var fu=0,Oe=class extends vn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fu++}),this.uuid=mn(),this.name="",this.type="Material",this.blending=xn,this.side=_n,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Dr,this.blendDst=Ur,this.blendEquation=In,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ct(0,0,0),this.blendAlpha=0,this.depthFunc=Gn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fa,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hn,this.stencilZFail=Hn,this.stencilZPass=Hn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==xn&&(n.blending=this.blending),this.side!==_n&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Dr&&(n.blendSrc=this.blendSrc),this.blendDst!==Ur&&(n.blendDst=this.blendDst),this.blendEquation!==In&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Gn&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Fa&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hn&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Hn&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Hn&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Xn=class extends Oe{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fe,this.combine=Xs,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var de=new I,hr=new Tt,pu=0,fe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:pu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Or,this.updateRanges=[],this.gpuType=Qe,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)hr.fromBufferAttribute(this,e),hr.applyMatrix3(t),this.setXY(e,hr.x,hr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)de.fromBufferAttribute(this,e),de.applyMatrix3(t),this.setXYZ(e,de.x,de.y,de.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)de.fromBufferAttribute(this,e),de.applyMatrix4(t),this.setXYZ(e,de.x,de.y,de.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)de.fromBufferAttribute(this,e),de.applyNormalMatrix(t),this.setXYZ(e,de.x,de.y,de.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)de.fromBufferAttribute(this,e),de.transformDirection(t),this.setXYZ(e,de.x,de.y,de.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ze(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Zt(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ze(e,this.array)),e}setX(t,e){return this.normalized&&(e=Zt(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ze(e,this.array)),e}setY(t,e){return this.normalized&&(e=Zt(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ze(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Zt(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ze(e,this.array)),e}setW(t,e){return this.normalized&&(e=Zt(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Zt(e,this.array),n=Zt(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Zt(e,this.array),n=Zt(n,this.array),s=Zt(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Zt(e,this.array),n=Zt(n,this.array),s=Zt(s,this.array),r=Zt(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Or&&(t.usage=this.usage),t}};var fs=class extends fe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ps=class extends fe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var kt=class extends fe{constructor(t,e,n){super(new Float32Array(t),e,n)}},mu=0,He=new Yt,Ea=new ue,di=new I,Ue=new sn,ji=new sn,_e=new I,le=class i extends vn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mu++}),this.uuid=mn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(il(t)?ps:fs)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ut().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return He.makeRotationFromQuaternion(t),this.applyMatrix4(He),this}rotateX(t){return He.makeRotationX(t),this.applyMatrix4(He),this}rotateY(t){return He.makeRotationY(t),this.applyMatrix4(He),this}rotateZ(t){return He.makeRotationZ(t),this.applyMatrix4(He),this}translate(t,e,n){return He.makeTranslation(t,e,n),this.applyMatrix4(He),this}scale(t,e,n){return He.makeScale(t,e,n),this.applyMatrix4(He),this}lookAt(t){return Ea.lookAt(t),Ea.updateMatrix(),this.applyMatrix4(Ea.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(di).negate(),this.translate(di.x,di.y,di.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new kt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new sn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ue.setFromBufferAttribute(r),this.morphTargetsRelative?(_e.addVectors(this.boundingBox.min,Ue.min),this.boundingBox.expandByPoint(_e),_e.addVectors(this.boundingBox.max,Ue.max),this.boundingBox.expandByPoint(_e)):(this.boundingBox.expandByPoint(Ue.min),this.boundingBox.expandByPoint(Ue.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let n=this.boundingSphere.center;if(Ue.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ji.setFromBufferAttribute(a),this.morphTargetsRelative?(_e.addVectors(Ue.min,ji.min),Ue.expandByPoint(_e),_e.addVectors(Ue.max,ji.max),Ue.expandByPoint(_e)):(Ue.expandByPoint(ji.min),Ue.expandByPoint(ji.max))}Ue.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)_e.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(_e));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)_e.fromBufferAttribute(a,l),c&&(di.fromBufferAttribute(t,l),_e.add(di)),s=Math.max(s,n.distanceToSquared(_e))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new fe(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let L=0;L<n.count;L++)a[L]=new I,c[L]=new I;let l=new I,h=new I,u=new I,f=new Tt,p=new Tt,g=new Tt,x=new I,m=new I;function d(L,S,M){l.fromBufferAttribute(n,L),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,M),f.fromBufferAttribute(r,L),p.fromBufferAttribute(r,S),g.fromBufferAttribute(r,M),h.sub(l),u.sub(l),p.sub(f),g.sub(f);let P=1/(p.x*g.y-g.x*p.y);isFinite(P)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(P),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(P),a[L].add(x),a[S].add(x),a[M].add(x),c[L].add(m),c[S].add(m),c[M].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let L=0,S=b.length;L<S;++L){let M=b[L],P=M.start,F=M.count;for(let V=P,G=P+F;V<G;V+=3)d(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let T=new I,y=new I,w=new I,A=new I;function R(L){w.fromBufferAttribute(s,L),A.copy(w);let S=a[L];T.copy(S),T.sub(w.multiplyScalar(w.dot(S))).normalize(),y.crossVectors(A,S);let P=y.dot(c[L])<0?-1:1;o.setXYZW(L,T.x,T.y,T.z,P)}for(let L=0,S=b.length;L<S;++L){let M=b[L],P=M.start,F=M.count;for(let V=P,G=P+F;V<G;V+=3)R(t.getX(V+0)),R(t.getX(V+1)),R(t.getX(V+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new fe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new I,r=new I,o=new I,a=new I,c=new I,l=new I,h=new I,u=new I;if(t)for(let f=0,p=t.count;f<p;f+=3){let g=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)_e.fromBufferAttribute(t,e),_e.normalize(),t.setXYZ(e,_e.x,_e.y,_e.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),p=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?p=c[x]*a.data.stride+a.offset:p=c[x]*h;for(let d=0;d<h;d++)f[g++]=l[p++]}return new fe(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],p=t(f,n);c.push(p)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let p=l[u];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hl=new Yt,Vn=new Ri,ur=new rn,Gl=new I,dr=new I,fr=new I,pr=new I,Aa=new I,mr=new I,Wl=new I,gr=new I,Te=class extends ue{constructor(t=new le,e=new Xn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){mr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Aa.fromBufferAttribute(u,t),o?mr.addScaledVector(Aa,h):mr.addScaledVector(Aa.sub(e),h))}e.add(mr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ur.copy(n.boundingSphere),ur.applyMatrix4(r),Vn.copy(t.ray).recast(t.near),!(ur.containsPoint(Vn.origin)===!1&&(Vn.intersectSphere(ur,Gl)===null||Vn.origin.distanceToSquared(Gl)>(t.far-t.near)**2))&&(Hl.copy(r).invert(),Vn.copy(t.ray).applyMatrix4(Hl),!(n.boundingBox!==null&&Vn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Vn)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],d=o[m.materialIndex],b=Math.max(m.start,p.start),T=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let y=b,w=T;y<w;y+=3){let A=a.getX(y),R=a.getX(y+1),L=a.getX(y+2);s=_r(this,d,t,n,l,h,u,A,R,L),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){let b=a.getX(m),T=a.getX(m+1),y=a.getX(m+2);s=_r(this,o,t,n,l,h,u,b,T,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],d=o[m.materialIndex],b=Math.max(m.start,p.start),T=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let y=b,w=T;y<w;y+=3){let A=y,R=y+1,L=y+2;s=_r(this,d,t,n,l,h,u,A,R,L),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){let b=m,T=m+1,y=m+2;s=_r(this,o,t,n,l,h,u,b,T,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function gu(i,t,e,n,s,r,o,a){let c;if(t.side===ve?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===_n,a),c===null)return null;gr.copy(a),gr.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(gr);return l<e.near||l>e.far?null:{distance:l,point:gr.clone(),object:i}}function _r(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,dr),i.getVertexPosition(c,fr),i.getVertexPosition(l,pr);let h=gu(i,t,e,n,dr,fr,pr,Wl);if(h){let u=new I;en.getBarycoord(Wl,dr,fr,pr,u),s&&(h.uv=en.getInterpolatedAttribute(s,a,c,l,u,new Tt)),r&&(h.uv1=en.getInterpolatedAttribute(r,a,c,l,u,new Tt)),o&&(h.normal=en.getInterpolatedAttribute(o,a,c,l,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new I,materialIndex:0};en.getNormal(dr,fr,pr,f.normal),h.face=f,h.barycoord=u}return h}var Pn=class i extends le{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,p=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new kt(l,3)),this.setAttribute("normal",new kt(h,3)),this.setAttribute("uv",new kt(u,2));function g(x,m,d,b,T,y,w,A,R,L,S){let M=y/R,P=w/L,F=y/2,V=w/2,G=A/2,q=R+1,W=L+1,et=0,k=0,rt=new I;for(let ct=0;ct<W;ct++){let St=ct*P-V;for(let Bt=0;Bt<q;Bt++){let jt=Bt*M-F;rt[x]=jt*b,rt[m]=St*T,rt[d]=G,l.push(rt.x,rt.y,rt.z),rt[x]=0,rt[m]=0,rt[d]=A>0?1:-1,h.push(rt.x,rt.y,rt.z),u.push(Bt/R),u.push(1-ct/L),et+=1}}for(let ct=0;ct<L;ct++)for(let St=0;St<R;St++){let Bt=f+St+q*ct,jt=f+St+q*(ct+1),ie=f+(St+1)+q*(ct+1),Xt=f+(St+1)+q*ct;c.push(Bt,jt,Xt),c.push(jt,ie,Xt),k+=6}a.addGroup(p,k,S),p+=k,f+=et}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Kn(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ee(i){let t={};for(let e=0;e<i.length;e++){let n=Kn(i[e]);for(let s in n)t[s]=n[s]}return t}function _u(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function sl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Gt.workingColorSpace}var $c={clone:Kn,merge:Ee},xu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Be=class extends Oe{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xu,this.fragmentShader=vu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Kn(t.uniforms),this.uniformsGroups=_u(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ms=class extends ue{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Yt,this.projectionMatrix=new Yt,this.projectionMatrixInverse=new Yt,this.coordinateSystem=Je,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Cn=new I,Xl=new Tt,ql=new Tt,xe=class extends ms{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ei*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Mi*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ei*2*Math.atan(Math.tan(Mi*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Cn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Cn.x,Cn.y).multiplyScalar(-t/Cn.z),Cn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Cn.x,Cn.y).multiplyScalar(-t/Cn.z)}getViewSize(t,e){return this.getViewBounds(t,Xl,ql),e.subVectors(ql,Xl)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Mi*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},fi=-90,pi=1,kr=class extends ue{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new xe(fi,pi,t,e);s.layers=this.layers,this.add(s);let r=new xe(fi,pi,t,e);r.layers=this.layers,this.add(r);let o=new xe(fi,pi,t,e);o.layers=this.layers,this.add(o);let a=new xe(fi,pi,t,e);a.layers=this.layers,this.add(a);let c=new xe(fi,pi,t,e);c.layers=this.layers,this.add(c);let l=new xe(fi,pi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Je)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===hs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},gs=class extends be{constructor(t=[],e=Jn,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Hr=class extends nn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new gs(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Pn(5,5,5),r=new Be({name:"CubemapFromEquirect",uniforms:Kn(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ve,blending:yn});r.uniforms.tEquirect.value=e;let o=new Te(s,r),a=e.minFilter;return e.minFilter===Un&&(e.minFilter=Ne),new kr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},pn=class extends ue{constructor(){super(),this.isGroup=!0,this.type="Group"}},yu={type:"move"},Ii=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),d=this._getHandJoint(l,x);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,g=.005;l.inputState.pinching&&f>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(yu)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new pn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},_s=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ct(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var xs=class extends ue{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fe,this.environmentIntensity=1,this.environmentRotation=new Fe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},vs=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Or,this.updateRanges=[],this.version=0,this.uuid=mn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},we=new I,Pi=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix4(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyNormalMatrix(t),this.setXYZ(e,we.x,we.y,we.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.transformDirection(t),this.setXYZ(e,we.x,we.y,we.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Ze(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Zt(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Zt(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Zt(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Zt(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Zt(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ze(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ze(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ze(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ze(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Zt(e,this.array),n=Zt(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Zt(e,this.array),n=Zt(n,this.array),s=Zt(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Zt(e,this.array),n=Zt(n,this.array),s=Zt(s,this.array),r=Zt(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new fe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Li=class extends Oe{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ct(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},mi,ts=new I,gi=new I,_i=new I,xi=new Tt,es=new Tt,Kc=new Yt,xr=new I,ns=new I,vr=new I,Yl=new Tt,wa=new Tt,Zl=new Tt,ys=class extends ue{constructor(t=new Li){if(super(),this.isSprite=!0,this.type="Sprite",mi===void 0){mi=new le;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new vs(e,5);mi.setIndex([0,1,2,0,2,3]),mi.setAttribute("position",new Pi(n,3,0,!1)),mi.setAttribute("uv",new Pi(n,2,3,!1))}this.geometry=mi,this.material=t,this.center=new Tt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),gi.setFromMatrixScale(this.matrixWorld),Kc.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),_i.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&gi.multiplyScalar(-_i.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;yr(xr.set(-.5,-.5,0),_i,o,gi,s,r),yr(ns.set(.5,-.5,0),_i,o,gi,s,r),yr(vr.set(.5,.5,0),_i,o,gi,s,r),Yl.set(0,0),wa.set(1,0),Zl.set(1,1);let a=t.ray.intersectTriangle(xr,ns,vr,!1,ts);if(a===null&&(yr(ns.set(-.5,.5,0),_i,o,gi,s,r),wa.set(0,1),a=t.ray.intersectTriangle(xr,vr,ns,!1,ts),a===null))return;let c=t.ray.origin.distanceTo(ts);c<t.near||c>t.far||e.push({distance:c,point:ts.clone(),uv:en.getInterpolation(ts,xr,ns,vr,Yl,wa,Zl,new Tt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function yr(i,t,e,n,s,r){xi.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(es.x=r*xi.x-s*xi.y,es.y=s*xi.x+r*xi.y):es.copy(xi),i.copy(t),i.x+=es.x,i.y+=es.y,i.applyMatrix4(Kc)}var Di=class extends be{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Ie,h=Ie,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ui=class extends fe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},vi=new Yt,Jl=new Yt,Mr=[],$l=new sn,Mu=new Yt,is=new Te,ss=new rn,Ms=class extends Te{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ui(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Mu)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new sn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,vi),$l.copy(t.boundingBox).applyMatrix4(vi),this.boundingBox.union($l)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new rn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,vi),ss.copy(t.boundingSphere).applyMatrix4(vi),this.boundingSphere.union(ss)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(is.geometry=this.geometry,is.material=this.material,is.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ss.copy(this.boundingSphere),ss.applyMatrix4(n),t.ray.intersectsSphere(ss)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,vi),Jl.multiplyMatrices(n,vi),is.matrixWorld=Jl,is.raycast(t,Mr);for(let o=0,a=Mr.length;o<a;o++){let c=Mr[o];c.instanceId=r,c.object=this,e.push(c)}Mr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ui(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Di(new Float32Array(s*this.count),s,this.count,yo,Qe));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ca=new I,Su=new I,bu=new Ut,tn=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ca.subVectors(n,e).cross(Su.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Ca),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||bu.getNormalMatrix(t),s=this.coplanarPoint(Ca).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},kn=new rn,Tu=new Tt(.5,.5),Sr=new I,Ni=class{constructor(t=new tn,e=new tn,n=new tn,s=new tn,r=new tn,o=new tn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Je,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],p=r[7],g=r[8],x=r[9],m=r[10],d=r[11],b=r[12],T=r[13],y=r[14],w=r[15];if(s[0].setComponents(l-o,p-h,d-g,w-b).normalize(),s[1].setComponents(l+o,p+h,d+g,w+b).normalize(),s[2].setComponents(l+a,p+u,d+x,w+T).normalize(),s[3].setComponents(l-a,p-u,d-x,w-T).normalize(),n)s[4].setComponents(c,f,m,y).normalize(),s[5].setComponents(l-c,p-f,d-m,w-y).normalize();else if(s[4].setComponents(l-c,p-f,d-m,w-y).normalize(),e===Je)s[5].setComponents(l+c,p+f,d+m,w+y).normalize();else if(e===hs)s[5].setComponents(c,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),kn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),kn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(kn)}intersectsSprite(t){kn.center.set(0,0,0);let e=Tu.distanceTo(t.center);return kn.radius=.7071067811865476+e,kn.applyMatrix4(t.matrixWorld),this.intersectsSphere(kn)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Sr.x=s.normal.x>0?t.max.x:t.min.x,Sr.y=s.normal.y>0?t.max.y:t.min.y,Sr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Sr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var qn=class extends Oe{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ct(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Gr=new I,Wr=new I,Kl=new Yt,rs=new Ri,br=new rn,Ra=new I,Ql=new I,Xr=class extends ue{constructor(t=new le,e=new qn){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Gr.fromBufferAttribute(e,s-1),Wr.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Gr.distanceTo(Wr);t.setAttribute("lineDistance",new kt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),br.copy(n.boundingSphere),br.applyMatrix4(s),br.radius+=r,t.ray.intersectsSphere(br)===!1)return;Kl.copy(s).invert(),rs.copy(t.ray).applyMatrix4(Kl);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=p,m=g-1;x<m;x+=l){let d=h.getX(x),b=h.getX(x+1),T=Tr(this,t,rs,c,d,b,x);T&&e.push(T)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(p),d=Tr(this,t,rs,c,x,m,g-1);d&&e.push(d)}}else{let p=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=p,m=g-1;x<m;x+=l){let d=Tr(this,t,rs,c,x,x+1,x);d&&e.push(d)}if(this.isLineLoop){let x=Tr(this,t,rs,c,g-1,p,g-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Tr(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(Gr.fromBufferAttribute(a,s),Wr.fromBufferAttribute(a,r),e.distanceSqToSegment(Gr,Wr,Ra,Ql)>n)return;Ra.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Ra);if(!(l<t.near||l>t.far))return{distance:l,point:Ql.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var jl=new I,tc=new I,Fi=class extends Xr{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)jl.fromBufferAttribute(e,s),tc.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+jl.distanceTo(tc);t.setAttribute("lineDistance",new kt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Oi=class extends Oe{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ct(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ec=new Yt,Oa=new Ri,Er=new rn,Ar=new I,Ss=class extends ue{constructor(t=new le,e=new Oi){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Er.copy(n.boundingSphere),Er.applyMatrix4(s),Er.radius+=r,t.ray.intersectsSphere(Er)===!1)return;ec.copy(s).invert(),Oa.copy(t.ray).applyMatrix4(ec);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let g=f,x=p;g<x;g++){let m=l.getX(g);Ar.fromBufferAttribute(u,m),nc(Ar,m,c,s,t,e,this)}}else{let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let g=f,x=p;g<x;g++)Ar.fromBufferAttribute(u,g),nc(Ar,g,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function nc(i,t,e,n,s,r,o){let a=Oa.distanceSqToPoint(i);if(a<e){let c=new I;Oa.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var bs=class extends be{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ts=class extends be{constructor(t,e,n=Nn,s,r,o,a=Ie,c=Ie,l,h=Ti,u=1){if(h!==Ti&&h!==Wi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ci(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Es=class extends be{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var As=class i extends le{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new I,h=new Tt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let p=n+u/e*s;l.x=t*Math.cos(p),l.y=t*Math.sin(p),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new kt(o,3)),this.setAttribute("normal",new kt(a,3)),this.setAttribute("uv",new kt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Bi=class i extends le{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],p=[],g=0,x=[],m=n/2,d=0;b(),o===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new kt(u,3)),this.setAttribute("normal",new kt(f,3)),this.setAttribute("uv",new kt(p,2));function b(){let y=new I,w=new I,A=0,R=(e-t)/n;for(let L=0;L<=r;L++){let S=[],M=L/r,P=M*(e-t)+t;for(let F=0;F<=s;F++){let V=F/s,G=V*c+a,q=Math.sin(G),W=Math.cos(G);w.x=P*q,w.y=-M*n+m,w.z=P*W,u.push(w.x,w.y,w.z),y.set(q,R,W).normalize(),f.push(y.x,y.y,y.z),p.push(V,1-M),S.push(g++)}x.push(S)}for(let L=0;L<s;L++)for(let S=0;S<r;S++){let M=x[S][L],P=x[S+1][L],F=x[S+1][L+1],V=x[S][L+1];(t>0||S!==0)&&(h.push(M,P,V),A+=3),(e>0||S!==r-1)&&(h.push(P,F,V),A+=3)}l.addGroup(d,A,0),d+=A}function T(y){let w=g,A=new Tt,R=new I,L=0,S=y===!0?t:e,M=y===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,m*M,0),f.push(0,M,0),p.push(.5,.5),g++;let P=g;for(let F=0;F<=s;F++){let G=F/s*c+a,q=Math.cos(G),W=Math.sin(G);R.x=S*W,R.y=m*M,R.z=S*q,u.push(R.x,R.y,R.z),f.push(0,M,0),A.x=q*.5+.5,A.y=W*.5*M+.5,p.push(A.x,A.y),g++}for(let F=0;F<s;F++){let V=w+F,G=P+F;y===!0?h.push(G,G+1,V):h.push(G+1,G,V),L+=3}l.addGroup(d,L,y===!0?1:2),d+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ws=class i extends Bi{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},qr=class i extends le{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new kt(r,3)),this.setAttribute("normal",new kt(r.slice(),3)),this.setAttribute("uv",new kt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let T=new I,y=new I,w=new I;for(let A=0;A<e.length;A+=3)p(e[A+0],T),p(e[A+1],y),p(e[A+2],w),c(T,y,w,b)}function c(b,T,y,w){let A=w+1,R=[];for(let L=0;L<=A;L++){R[L]=[];let S=b.clone().lerp(y,L/A),M=T.clone().lerp(y,L/A),P=A-L;for(let F=0;F<=P;F++)F===0&&L===A?R[L][F]=S:R[L][F]=S.clone().lerp(M,F/P)}for(let L=0;L<A;L++)for(let S=0;S<2*(A-L)-1;S++){let M=Math.floor(S/2);S%2===0?(f(R[L][M+1]),f(R[L+1][M]),f(R[L][M])):(f(R[L][M+1]),f(R[L+1][M+1]),f(R[L+1][M]))}}function l(b){let T=new I;for(let y=0;y<r.length;y+=3)T.x=r[y+0],T.y=r[y+1],T.z=r[y+2],T.normalize().multiplyScalar(b),r[y+0]=T.x,r[y+1]=T.y,r[y+2]=T.z}function h(){let b=new I;for(let T=0;T<r.length;T+=3){b.x=r[T+0],b.y=r[T+1],b.z=r[T+2];let y=m(b)/2/Math.PI+.5,w=d(b)/Math.PI+.5;o.push(y,1-w)}g(),u()}function u(){for(let b=0;b<o.length;b+=6){let T=o[b+0],y=o[b+2],w=o[b+4],A=Math.max(T,y,w),R=Math.min(T,y,w);A>.9&&R<.1&&(T<.2&&(o[b+0]+=1),y<.2&&(o[b+2]+=1),w<.2&&(o[b+4]+=1))}}function f(b){r.push(b.x,b.y,b.z)}function p(b,T){let y=b*3;T.x=t[y+0],T.y=t[y+1],T.z=t[y+2]}function g(){let b=new I,T=new I,y=new I,w=new I,A=new Tt,R=new Tt,L=new Tt;for(let S=0,M=0;S<r.length;S+=9,M+=6){b.set(r[S+0],r[S+1],r[S+2]),T.set(r[S+3],r[S+4],r[S+5]),y.set(r[S+6],r[S+7],r[S+8]),A.set(o[M+0],o[M+1]),R.set(o[M+2],o[M+3]),L.set(o[M+4],o[M+5]),w.copy(b).add(T).add(y).divideScalar(3);let P=m(w);x(A,M+0,b,P),x(R,M+2,T,P),x(L,M+4,y,P)}}function x(b,T,y,w){w<0&&b.x===1&&(o[T]=b.x-1),y.x===0&&y.z===0&&(o[T]=w/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function d(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var wr=new I,Cr=new I,Ia=new I,Rr=new en,Cs=class extends le{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(Mi*e),o=t.getIndex(),a=t.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],h=["a","b","c"],u=new Array(3),f={},p=[];for(let g=0;g<c;g+=3){o?(l[0]=o.getX(g),l[1]=o.getX(g+1),l[2]=o.getX(g+2)):(l[0]=g,l[1]=g+1,l[2]=g+2);let{a:x,b:m,c:d}=Rr;if(x.fromBufferAttribute(a,l[0]),m.fromBufferAttribute(a,l[1]),d.fromBufferAttribute(a,l[2]),Rr.getNormal(Ia),u[0]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,u[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,u[2]=`${Math.round(d.x*s)},${Math.round(d.y*s)},${Math.round(d.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let b=0;b<3;b++){let T=(b+1)%3,y=u[b],w=u[T],A=Rr[h[b]],R=Rr[h[T]],L=`${y}_${w}`,S=`${w}_${y}`;S in f&&f[S]?(Ia.dot(f[S].normal)<=r&&(p.push(A.x,A.y,A.z),p.push(R.x,R.y,R.z)),f[S]=null):L in f||(f[L]={index0:l[b],index1:l[T],normal:Ia.clone()})}}for(let g in f)if(f[g]){let{index0:x,index1:m}=f[g];wr.fromBufferAttribute(a,x),Cr.fromBufferAttribute(a,m),p.push(wr.x,wr.y,wr.z),p.push(Cr.x,Cr.y,Cr.z)}this.setAttribute("position",new kt(p,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};var Rs=class i extends le{constructor(t=[new Tt(0,-.5),new Tt(.5,0),new Tt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=zt(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,u=new I,f=new Tt,p=new I,g=new I,x=new I,m=0,d=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:m=t[b+1].x-t[b].x,d=t[b+1].y-t[b].y,p.x=d*1,p.y=-m,p.z=d*0,x.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:m=t[b+1].x-t[b].x,d=t[b+1].y-t[b].y,p.x=d*1,p.y=-m,p.z=d*0,g.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),c.push(p.x,p.y,p.z),x.copy(g)}for(let b=0;b<=e;b++){let T=n+b*h*s,y=Math.sin(T),w=Math.cos(T);for(let A=0;A<=t.length-1;A++){u.x=t[A].x*y,u.y=t[A].y,u.z=t[A].x*w,o.push(u.x,u.y,u.z),f.x=b/e,f.y=A/(t.length-1),a.push(f.x,f.y);let R=c[3*A+0]*y,L=c[3*A+1],S=c[3*A+0]*w;l.push(R,L,S)}}for(let b=0;b<e;b++)for(let T=0;T<t.length-1;T++){let y=T+b*t.length,w=y,A=y+t.length,R=y+t.length+1,L=y+1;r.push(w,A,L),r.push(R,L,A)}this.setIndex(r),this.setAttribute("position",new kt(o,3)),this.setAttribute("uv",new kt(a,2)),this.setAttribute("normal",new kt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},Is=class i extends qr{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Yn=class i extends le{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=e/c,p=[],g=[],x=[],m=[];for(let d=0;d<h;d++){let b=d*f-o;for(let T=0;T<l;T++){let y=T*u-r;g.push(y,-b,0),x.push(0,0,1),m.push(T/a),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let b=0;b<a;b++){let T=b+l*d,y=b+l*(d+1),w=b+1+l*(d+1),A=b+1+l*d;p.push(T,y,A),p.push(y,w,A)}this.setIndex(p),this.setAttribute("position",new kt(g,3)),this.setAttribute("normal",new kt(x,3)),this.setAttribute("uv",new kt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ps=class i extends le{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new I,f=new I,p=[],g=[],x=[],m=[];for(let d=0;d<=n;d++){let b=[],T=d/n,y=0;d===0&&o===0?y=.5/e:d===n&&c===Math.PI&&(y=-.5/e);for(let w=0;w<=e;w++){let A=w/e;u.x=-t*Math.cos(s+A*r)*Math.sin(o+T*a),u.y=t*Math.cos(o+T*a),u.z=t*Math.sin(s+A*r)*Math.sin(o+T*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(A+y,1-T),b.push(l++)}h.push(b)}for(let d=0;d<n;d++)for(let b=0;b<e;b++){let T=h[d][b+1],y=h[d][b],w=h[d+1][b],A=h[d+1][b+1];(d!==0||o>0)&&p.push(T,y,A),(d!==n-1||c<Math.PI)&&p.push(y,w,A)}this.setIndex(p),this.setAttribute("position",new kt(g,3)),this.setAttribute("normal",new kt(x,3)),this.setAttribute("uv",new kt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ls=class i extends le{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new I,u=new I,f=new I;for(let p=0;p<=n;p++)for(let g=0;g<=s;g++){let x=g/s*r,m=p/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=s;g++){let x=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,d=(s+1)*(p-1)+g,b=(s+1)*p+g;o.push(x,m,b),o.push(m,d,b)}this.setIndex(o),this.setAttribute("position",new kt(a,3)),this.setAttribute("normal",new kt(c,3)),this.setAttribute("uv",new kt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Ds=class extends Oe{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ct(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qs,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fe,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Us=class extends Oe{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ct(16777215),this.specular=new Ct(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qs,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fe,this.combine=Xs,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ns=class extends Oe{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qs,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fe,this.combine=Xs,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Yr=class extends Oe{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Oc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Zr=class extends Oe{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ir(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Eu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Zn=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Jr=class extends Zn{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Da,endingEnd:Da}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ua:r=t,a=2*e-n;break;case Na:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ua:o=t,c=2*n-e;break;case Na:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),x=g*g,m=x*g,d=-f*m+2*f*x-f*g,b=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,T=(-1-p)*m+(1.5+p)*x+.5*g,y=p*m-p*x;for(let w=0;w!==a;++w)r[w]=d*o[h+w]+b*o[l+w]+T*o[c+w]+y*o[u+w];return r}},$r=class extends Zn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},Kr=class extends Zn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ze=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ir(e,this.TimeBufferType),this.values=Ir(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ir(t.times,Array),values:Ir(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Kr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new $r(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Jr(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ls:e=this.InterpolantFactoryMethodDiscrete;break;case Fr:e=this.InterpolantFactoryMethodLinear;break;case Pr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ls;case this.InterpolantFactoryMethodLinear:return Fr;case this.InterpolantFactoryMethodSmooth:return Pr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Eu(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Pr,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,f=u-n,p=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[f+g]||x!==e[p+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let p=0;p!==n;++p)e[f+p]=e[u+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ze.prototype.ValueTypeName="";ze.prototype.TimeBufferType=Float32Array;ze.prototype.ValueBufferType=Float32Array;ze.prototype.DefaultInterpolation=Fr;var Ln=class extends ze{constructor(t,e,n){super(t,e,n)}};Ln.prototype.ValueTypeName="bool";Ln.prototype.ValueBufferType=Array;Ln.prototype.DefaultInterpolation=ls;Ln.prototype.InterpolantFactoryMethodLinear=void 0;Ln.prototype.InterpolantFactoryMethodSmooth=void 0;var Qr=class extends ze{constructor(t,e,n,s){super(t,e,n,s)}};Qr.prototype.ValueTypeName="color";var jr=class extends ze{constructor(t,e,n,s){super(t,e,n,s)}};jr.prototype.ValueTypeName="number";var to=class extends Zn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)$e.slerpFlat(r,0,o,l-a,o,l,c);return r}},Fs=class extends ze{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new to(this.times,this.values,this.getValueSize(),t)}};Fs.prototype.ValueTypeName="quaternion";Fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Dn=class extends ze{constructor(t,e,n){super(t,e,n)}};Dn.prototype.ValueTypeName="string";Dn.prototype.ValueBufferType=Array;Dn.prototype.DefaultInterpolation=ls;Dn.prototype.InterpolantFactoryMethodLinear=void 0;Dn.prototype.InterpolantFactoryMethodSmooth=void 0;var eo=class extends ze{constructor(t,e,n,s){super(t,e,n,s)}};eo.prototype.ValueTypeName="vector";var Lr={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},no=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let p=l[u],g=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Qc=new no,zi=class{constructor(t){this.manager=t!==void 0?t:Qc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};zi.DEFAULT_MATERIAL_NAME="__DEFAULT";var yi=new WeakMap,io=class extends zi{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Lr.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=yi.get(o);u===void 0&&(u=[],yi.set(o,u)),u.push({onLoad:e,onError:s})}return o}let a=Ai("img");function c(){h(),e&&e(this);let u=yi.get(this)||[];for(let f=0;f<u.length;f++){let p=u[f];p.onLoad&&p.onLoad(this)}yi.delete(this),r.manager.itemEnd(t)}function l(u){h(),s&&s(u),Lr.remove(`image:${t}`);let f=yi.get(this)||[];for(let p=0;p<f.length;p++){let g=f[p];g.onError&&g.onError(u)}yi.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Lr.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}};var Os=class extends zi{constructor(t){super(t)}load(t,e,n,s){let r=new be,o=new io(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Vi=class extends ue{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ct(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Bs=class extends Vi{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ue.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ct(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Pa=new Yt,ic=new I,sc=new I,so=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Tt(512,512),this.mapType=Ke,this.map=null,this.mapPass=null,this.matrix=new Yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ni,this._frameExtents=new Tt(1,1),this._viewportCount=1,this._viewports=[new Jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;ic.setFromMatrixPosition(t.matrixWorld),e.position.copy(ic),sc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(sc),e.updateMatrixWorld(),Pa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Pa,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Pa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var rc=new Yt,os=new I,La=new I,Ba=class extends so{constructor(){super(new xe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Tt(4,2),this._viewportCount=6,this._viewports=[new Jt(2,1,1,1),new Jt(0,1,1,1),new Jt(3,1,1,1),new Jt(1,1,1,1),new Jt(3,0,1,1),new Jt(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),os.setFromMatrixPosition(t.matrixWorld),n.position.copy(os),La.copy(n.position),La.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(La),n.updateMatrixWorld(),s.makeTranslation(-os.x,-os.y,-os.z),rc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(rc,n.coordinateSystem,n.reversedDepth)}},zs=class extends Vi{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ba}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Vs=class extends ms{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},za=class extends so{constructor(){super(new Vs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ks=class extends Vi{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ue.DEFAULT_UP),this.updateMatrix(),this.target=new ue,this.shadow=new za}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ro=class extends xe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}},Hs=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};var rl="\\[\\]\\.:\\/",Au=new RegExp("["+rl+"]","g"),ol="[^"+rl+"]",wu="[^"+rl.replace("\\.","")+"]",Cu=/((?:WC+[\/:])*)/.source.replace("WC",ol),Ru=/(WCOD+)?/.source.replace("WCOD",wu),Iu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ol),Pu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ol),Lu=new RegExp("^"+Cu+Ru+Iu+Pu+"$"),Du=["material","materials","bones","map"],Va=class{constructor(t,e,n){let s=n||ne.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ne=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Au,"")}static parseTrackName(t){let e=Lu.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Du.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ne.Composite=Va;ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ne.prototype.GetterByBindingType=[ne.prototype._getValue_direct,ne.prototype._getValue_array,ne.prototype._getValue_arrayElement,ne.prototype._getValue_toArray];ne.prototype.SetterByBindingTypeAndVersioning=[[ne.prototype._setValue_direct,ne.prototype._setValue_direct_setNeedsUpdate,ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ne.prototype._setValue_array,ne.prototype._setValue_array_setNeedsUpdate,ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ne.prototype._setValue_arrayElement,ne.prototype._setValue_arrayElement_setNeedsUpdate,ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ne.prototype._setValue_fromArray,ne.prototype._setValue_fromArray_setNeedsUpdate,ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var gg=new Float32Array(1);var Gs=class extends Fi{constructor(t=10,e=10,n=4473924,s=8947848){n=new Ct(n),s=new Ct(s);let r=e/2,o=t/e,a=t/2,c=[],l=[];for(let f=0,p=0,g=-a;f<=e;f++,g+=o){c.push(-a,0,g,a,0,g),c.push(g,0,-a,g,0,a);let x=f===r?n:s;x.toArray(l,p),p+=3,x.toArray(l,p),p+=3,x.toArray(l,p),p+=3,x.toArray(l,p),p+=3}let h=new le;h.setAttribute("position",new kt(c,3)),h.setAttribute("color",new kt(l,3));let u=new qn({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}};function al(i,t,e,n){let s=Uu(n);switch(e){case $a:return i*t;case yo:return i*t/s.components*s.byteLength;case Mo:return i*t/s.components*s.byteLength;case Qa:return i*t*2/s.components*s.byteLength;case So:return i*t*2/s.components*s.byteLength;case Ka:return i*t*3/s.components*s.byteLength;case We:return i*t*4/s.components*s.byteLength;case bo:return i*t*4/s.components*s.byteLength;case Zs:case Js:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case $s:case Ks:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Eo:case wo:return Math.max(i,16)*Math.max(t,8)/4;case To:case Ao:return Math.max(i,8)*Math.max(t,8)/2;case Co:case Ro:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Io:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Po:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Lo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Do:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Uo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case No:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Fo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Oo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Bo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case zo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Vo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ko:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ho:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Go:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Wo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Xo:case qo:case Yo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Zo:case Jo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case $o:case Ko:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Uu(i){switch(i){case Ke:case qa:return{byteLength:1,components:1};case ki:case Ya:case Hi:return{byteLength:2,components:1};case xo:case vo:return{byteLength:2,components:4};case Nn:case _o:case Qe:return{byteLength:4,components:1};case Za:case Ja:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Sh(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function zu(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<u.length;p++){let g=u[f],x=u[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let p=0,g=u.length;p<g;p++){let x=u[p];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Vu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ku=`#ifdef USE_ALPHAHASH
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
#endif`,Hu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qu=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Yu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zu=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Ju=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$u=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ku=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ju=`#ifdef USE_IRIDESCENCE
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
#endif`,td=`#ifdef USE_BUMPMAP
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
#endif`,ed=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,nd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,id=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,od=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ad=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ld=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,cd=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,hd=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,ud=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,dd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,md=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gd="gl_FragColor = linearToOutputTexel( gl_FragColor );",_d=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,vd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,yd=`#ifdef USE_ENVMAP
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
#endif`,Md=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,bd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Td=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ed=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ad=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wd=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Cd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Id=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Pd=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif`,Ld=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Dd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ud=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Nd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Od=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Bd=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,zd=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Vd=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,kd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jd=`#if defined( USE_POINTS_UV )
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
#endif`,$d=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,tf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ef=`#ifdef USE_MORPHTARGETS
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
#endif`,nf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,rf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,of=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,af=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,cf=`#ifdef USE_NORMALMAP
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
#endif`,hf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,uf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,df=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ff=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,pf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,gf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_f=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sf=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,bf=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Tf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Ef=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Af=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wf=`#ifdef USE_SKINNING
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
#endif`,Cf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Rf=`#ifdef USE_SKINNING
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
#endif`,If=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Pf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Df=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Uf=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Nf=`#ifdef USE_TRANSMISSION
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
#endif`,Ff=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Of=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Vf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,kf=`uniform sampler2D t2D;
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
}`,Hf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gf=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qf=`#include <common>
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
}`,Yf=`#if DEPTH_PACKING == 3200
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
}`,Zf=`#define DISTANCE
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
}`,Jf=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,$f=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Kf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qf=`uniform float scale;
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
}`,jf=`uniform vec3 diffuse;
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
}`,tp=`#include <common>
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
}`,ep=`uniform vec3 diffuse;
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
}`,np=`#define LAMBERT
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
}`,ip=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,sp=`#define MATCAP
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
}`,rp=`#define MATCAP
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
}`,op=`#define NORMAL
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
}`,ap=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,lp=`#define PHONG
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
}`,cp=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,hp=`#define STANDARD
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
}`,up=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,dp=`#define TOON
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
}`,fp=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,pp=`uniform float size;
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
}`,mp=`uniform vec3 diffuse;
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
}`,gp=`#include <common>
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
}`,_p=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,xp=`uniform float rotation;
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
}`,vp=`uniform vec3 diffuse;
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
}`,Ot={alphahash_fragment:Vu,alphahash_pars_fragment:ku,alphamap_fragment:Hu,alphamap_pars_fragment:Gu,alphatest_fragment:Wu,alphatest_pars_fragment:Xu,aomap_fragment:qu,aomap_pars_fragment:Yu,batching_pars_vertex:Zu,batching_vertex:Ju,begin_vertex:$u,beginnormal_vertex:Ku,bsdfs:Qu,iridescence_fragment:ju,bumpmap_pars_fragment:td,clipping_planes_fragment:ed,clipping_planes_pars_fragment:nd,clipping_planes_pars_vertex:id,clipping_planes_vertex:sd,color_fragment:rd,color_pars_fragment:od,color_pars_vertex:ad,color_vertex:ld,common:cd,cube_uv_reflection_fragment:hd,defaultnormal_vertex:ud,displacementmap_pars_vertex:dd,displacementmap_vertex:fd,emissivemap_fragment:pd,emissivemap_pars_fragment:md,colorspace_fragment:gd,colorspace_pars_fragment:_d,envmap_fragment:xd,envmap_common_pars_fragment:vd,envmap_pars_fragment:yd,envmap_pars_vertex:Md,envmap_physical_pars_fragment:Ld,envmap_vertex:Sd,fog_vertex:bd,fog_pars_vertex:Td,fog_fragment:Ed,fog_pars_fragment:Ad,gradientmap_pars_fragment:wd,lightmap_pars_fragment:Cd,lights_lambert_fragment:Rd,lights_lambert_pars_fragment:Id,lights_pars_begin:Pd,lights_toon_fragment:Dd,lights_toon_pars_fragment:Ud,lights_phong_fragment:Nd,lights_phong_pars_fragment:Fd,lights_physical_fragment:Od,lights_physical_pars_fragment:Bd,lights_fragment_begin:zd,lights_fragment_maps:Vd,lights_fragment_end:kd,logdepthbuf_fragment:Hd,logdepthbuf_pars_fragment:Gd,logdepthbuf_pars_vertex:Wd,logdepthbuf_vertex:Xd,map_fragment:qd,map_pars_fragment:Yd,map_particle_fragment:Zd,map_particle_pars_fragment:Jd,metalnessmap_fragment:$d,metalnessmap_pars_fragment:Kd,morphinstance_vertex:Qd,morphcolor_vertex:jd,morphnormal_vertex:tf,morphtarget_pars_vertex:ef,morphtarget_vertex:nf,normal_fragment_begin:sf,normal_fragment_maps:rf,normal_pars_fragment:of,normal_pars_vertex:af,normal_vertex:lf,normalmap_pars_fragment:cf,clearcoat_normal_fragment_begin:hf,clearcoat_normal_fragment_maps:uf,clearcoat_pars_fragment:df,iridescence_pars_fragment:ff,opaque_fragment:pf,packing:mf,premultiplied_alpha_fragment:gf,project_vertex:_f,dithering_fragment:xf,dithering_pars_fragment:vf,roughnessmap_fragment:yf,roughnessmap_pars_fragment:Mf,shadowmap_pars_fragment:Sf,shadowmap_pars_vertex:bf,shadowmap_vertex:Tf,shadowmask_pars_fragment:Ef,skinbase_vertex:Af,skinning_pars_vertex:wf,skinning_vertex:Cf,skinnormal_vertex:Rf,specularmap_fragment:If,specularmap_pars_fragment:Pf,tonemapping_fragment:Lf,tonemapping_pars_fragment:Df,transmission_fragment:Uf,transmission_pars_fragment:Nf,uv_pars_fragment:Ff,uv_pars_vertex:Of,uv_vertex:Bf,worldpos_vertex:zf,background_vert:Vf,background_frag:kf,backgroundCube_vert:Hf,backgroundCube_frag:Gf,cube_vert:Wf,cube_frag:Xf,depth_vert:qf,depth_frag:Yf,distanceRGBA_vert:Zf,distanceRGBA_frag:Jf,equirect_vert:$f,equirect_frag:Kf,linedashed_vert:Qf,linedashed_frag:jf,meshbasic_vert:tp,meshbasic_frag:ep,meshlambert_vert:np,meshlambert_frag:ip,meshmatcap_vert:sp,meshmatcap_frag:rp,meshnormal_vert:op,meshnormal_frag:ap,meshphong_vert:lp,meshphong_frag:cp,meshphysical_vert:hp,meshphysical_frag:up,meshtoon_vert:dp,meshtoon_frag:fp,points_vert:pp,points_frag:mp,shadow_vert:gp,shadow_frag:_p,sprite_vert:xp,sprite_frag:vp},st={common:{diffuse:{value:new Ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ut}},envmap:{envMap:{value:null},envMapRotation:{value:new Ut},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ut},normalScale:{value:new Tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0},uvTransform:{value:new Ut}},sprite:{diffuse:{value:new Ct(16777215)},opacity:{value:1},center:{value:new Tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}}},an={basic:{uniforms:Ee([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.fog]),vertexShader:Ot.meshbasic_vert,fragmentShader:Ot.meshbasic_frag},lambert:{uniforms:Ee([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.fog,st.lights,{emissive:{value:new Ct(0)}}]),vertexShader:Ot.meshlambert_vert,fragmentShader:Ot.meshlambert_frag},phong:{uniforms:Ee([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.fog,st.lights,{emissive:{value:new Ct(0)},specular:{value:new Ct(1118481)},shininess:{value:30}}]),vertexShader:Ot.meshphong_vert,fragmentShader:Ot.meshphong_frag},standard:{uniforms:Ee([st.common,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.roughnessmap,st.metalnessmap,st.fog,st.lights,{emissive:{value:new Ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag},toon:{uniforms:Ee([st.common,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.gradientmap,st.fog,st.lights,{emissive:{value:new Ct(0)}}]),vertexShader:Ot.meshtoon_vert,fragmentShader:Ot.meshtoon_frag},matcap:{uniforms:Ee([st.common,st.bumpmap,st.normalmap,st.displacementmap,st.fog,{matcap:{value:null}}]),vertexShader:Ot.meshmatcap_vert,fragmentShader:Ot.meshmatcap_frag},points:{uniforms:Ee([st.points,st.fog]),vertexShader:Ot.points_vert,fragmentShader:Ot.points_frag},dashed:{uniforms:Ee([st.common,st.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ot.linedashed_vert,fragmentShader:Ot.linedashed_frag},depth:{uniforms:Ee([st.common,st.displacementmap]),vertexShader:Ot.depth_vert,fragmentShader:Ot.depth_frag},normal:{uniforms:Ee([st.common,st.bumpmap,st.normalmap,st.displacementmap,{opacity:{value:1}}]),vertexShader:Ot.meshnormal_vert,fragmentShader:Ot.meshnormal_frag},sprite:{uniforms:Ee([st.sprite,st.fog]),vertexShader:Ot.sprite_vert,fragmentShader:Ot.sprite_frag},background:{uniforms:{uvTransform:{value:new Ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ot.background_vert,fragmentShader:Ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ut}},vertexShader:Ot.backgroundCube_vert,fragmentShader:Ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ot.cube_vert,fragmentShader:Ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ot.equirect_vert,fragmentShader:Ot.equirect_frag},distanceRGBA:{uniforms:Ee([st.common,st.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ot.distanceRGBA_vert,fragmentShader:Ot.distanceRGBA_frag},shadow:{uniforms:Ee([st.lights,st.fog,{color:{value:new Ct(0)},opacity:{value:1}}]),vertexShader:Ot.shadow_vert,fragmentShader:Ot.shadow_frag}};an.physical={uniforms:Ee([an.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ut},clearcoatNormalScale:{value:new Tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ut},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ut},sheen:{value:0},sheenColor:{value:new Ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ut},transmissionSamplerSize:{value:new Tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ut},attenuationDistance:{value:0},attenuationColor:{value:new Ct(0)},specularColor:{value:new Ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ut},anisotropyVector:{value:new Tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ut}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag};var Qo={r:0,b:0,g:0},Qn=new Fe,yp=new Yt;function Mp(i,t,e,n,s,r,o){let a=new Ct(0),c=r===!0?0:1,l,h,u=null,f=0,p=null;function g(T){let y=T.isScene===!0?T.background:null;return y&&y.isTexture&&(y=(T.backgroundBlurriness>0?e:t).get(y)),y}function x(T){let y=!1,w=g(T);w===null?d(a,c):w&&w.isColor&&(d(w,1),y=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(T,y){let w=g(y);w&&(w.isCubeTexture||w.mapping===qs)?(h===void 0&&(h=new Te(new Pn(1,1,1),new Be({name:"BackgroundCubeMaterial",uniforms:Kn(an.backgroundCube.uniforms),vertexShader:an.backgroundCube.vertexShader,fragmentShader:an.backgroundCube.fragmentShader,side:ve,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,R,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Qn.copy(y.backgroundRotation),Qn.x*=-1,Qn.y*=-1,Qn.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Qn.y*=-1,Qn.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(yp.makeRotationFromEuler(Qn)),h.material.toneMapped=Gt.getTransfer(w.colorSpace)!==$t,(u!==w||f!==w.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=w,f=w.version,p=i.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new Te(new Yn(2,2),new Be({name:"BackgroundMaterial",uniforms:Kn(an.background.uniforms),vertexShader:an.background.vertexShader,fragmentShader:an.background.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=Gt.getTransfer(w.colorSpace)!==$t,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||f!==w.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,u=w,f=w.version,p=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function d(T,y){T.getRGB(Qo,sl(i)),n.buffers.color.setClear(Qo.r,Qo.g,Qo.b,y,o)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(T,y=1){a.set(T),c=y,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(T){c=T,d(a,c)},render:x,addToRenderList:m,dispose:b}}function Sp(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(M,P,F,V,G){let q=!1,W=u(V,F,P);r!==W&&(r=W,l(r.object)),q=p(M,V,F,G),q&&g(M,V,F,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,y(M,P,F,V),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,P,F){let V=F.wireframe===!0,G=n[M.id];G===void 0&&(G={},n[M.id]=G);let q=G[P.id];q===void 0&&(q={},G[P.id]=q);let W=q[V];return W===void 0&&(W=f(c()),q[V]=W),W}function f(M){let P=[],F=[],V=[];for(let G=0;G<e;G++)P[G]=0,F[G]=0,V[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:F,attributeDivisors:V,object:M,attributes:{},index:null}}function p(M,P,F,V){let G=r.attributes,q=P.attributes,W=0,et=F.getAttributes();for(let k in et)if(et[k].location>=0){let ct=G[k],St=q[k];if(St===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(St=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(St=M.instanceColor)),ct===void 0||ct.attribute!==St||St&&ct.data!==St.data)return!0;W++}return r.attributesNum!==W||r.index!==V}function g(M,P,F,V){let G={},q=P.attributes,W=0,et=F.getAttributes();for(let k in et)if(et[k].location>=0){let ct=q[k];ct===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(ct=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(ct=M.instanceColor));let St={};St.attribute=ct,ct&&ct.data&&(St.data=ct.data),G[k]=St,W++}r.attributes=G,r.attributesNum=W,r.index=V}function x(){let M=r.newAttributes;for(let P=0,F=M.length;P<F;P++)M[P]=0}function m(M){d(M,0)}function d(M,P){let F=r.newAttributes,V=r.enabledAttributes,G=r.attributeDivisors;F[M]=1,V[M]===0&&(i.enableVertexAttribArray(M),V[M]=1),G[M]!==P&&(i.vertexAttribDivisor(M,P),G[M]=P)}function b(){let M=r.newAttributes,P=r.enabledAttributes;for(let F=0,V=P.length;F<V;F++)P[F]!==M[F]&&(i.disableVertexAttribArray(F),P[F]=0)}function T(M,P,F,V,G,q,W){W===!0?i.vertexAttribIPointer(M,P,F,G,q):i.vertexAttribPointer(M,P,F,V,G,q)}function y(M,P,F,V){x();let G=V.attributes,q=F.getAttributes(),W=P.defaultAttributeValues;for(let et in q){let k=q[et];if(k.location>=0){let rt=G[et];if(rt===void 0&&(et==="instanceMatrix"&&M.instanceMatrix&&(rt=M.instanceMatrix),et==="instanceColor"&&M.instanceColor&&(rt=M.instanceColor)),rt!==void 0){let ct=rt.normalized,St=rt.itemSize,Bt=t.get(rt);if(Bt===void 0)continue;let jt=Bt.buffer,ie=Bt.type,Xt=Bt.bytesPerElement,Y=ie===i.INT||ie===i.UNSIGNED_INT||rt.gpuType===_o;if(rt.isInterleavedBufferAttribute){let $=rt.data,dt=$.stride,Pt=rt.offset;if($.isInstancedInterleavedBuffer){for(let Mt=0;Mt<k.locationSize;Mt++)d(k.location+Mt,$.meshPerAttribute);M.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let Mt=0;Mt<k.locationSize;Mt++)m(k.location+Mt);i.bindBuffer(i.ARRAY_BUFFER,jt);for(let Mt=0;Mt<k.locationSize;Mt++)T(k.location+Mt,St/k.locationSize,ie,ct,dt*Xt,(Pt+St/k.locationSize*Mt)*Xt,Y)}else{if(rt.isInstancedBufferAttribute){for(let $=0;$<k.locationSize;$++)d(k.location+$,rt.meshPerAttribute);M.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let $=0;$<k.locationSize;$++)m(k.location+$);i.bindBuffer(i.ARRAY_BUFFER,jt);for(let $=0;$<k.locationSize;$++)T(k.location+$,St/k.locationSize,ie,ct,St*Xt,St/k.locationSize*$*Xt,Y)}}else if(W!==void 0){let ct=W[et];if(ct!==void 0)switch(ct.length){case 2:i.vertexAttrib2fv(k.location,ct);break;case 3:i.vertexAttrib3fv(k.location,ct);break;case 4:i.vertexAttrib4fv(k.location,ct);break;default:i.vertexAttrib1fv(k.location,ct)}}}}b()}function w(){L();for(let M in n){let P=n[M];for(let F in P){let V=P[F];for(let G in V)h(V[G].object),delete V[G];delete P[F]}delete n[M]}}function A(M){if(n[M.id]===void 0)return;let P=n[M.id];for(let F in P){let V=P[F];for(let G in V)h(V[G].object),delete V[G];delete P[F]}delete n[M.id]}function R(M){for(let P in n){let F=n[P];if(F[M.id]===void 0)continue;let V=F[M.id];for(let G in V)h(V[G].object),delete V[G];delete F[M.id]}}function L(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:S,dispose:w,releaseStatesOfGeometry:A,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:m,disableUnusedAttributes:b}}function bp(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];e.update(p,n,1)}function c(l,h,u,f){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Tp(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==We&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let L=R===Hi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Ke&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Qe&&!L)}function c(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:b,maxVaryings:T,maxFragmentUniforms:y,vertexTextures:w,maxSamples:A}}function Ep(i){let t=this,e=null,n=0,s=!1,r=!1,o=new tn,a=new Ut,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||s;return s=f,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,d=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let b=r?0:n,T=b*4,y=d.clippingState||null;c.value=y,y=h(g,f,T,p);for(let w=0;w!==T;++w)y[w]=e[w];d.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,p,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let d=p+x*4,b=f.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<d)&&(m=new Float32Array(d));for(let T=0,y=p;T!==x;++T,y+=4)o.copy(u[T]).applyMatrix4(b,a),o.normal.toArray(m,y),m[y+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function Ap(i){let t=new WeakMap;function e(o,a){return a===po?o.mapping=Jn:a===mo&&(o.mapping=$n),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===po||a===mo)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Hr(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var qi=4,jc=[.125,.215,.35,.446,.526,.582],ei=20,ll=new Vs,th=new Ct,cl=null,hl=0,ul=0,dl=!1,ti=(1+Math.sqrt(5))/2,Xi=1/ti,eh=[new I(-ti,Xi,0),new I(ti,Xi,0),new I(-Xi,0,ti),new I(Xi,0,ti),new I(0,ti,-Xi),new I(0,ti,Xi),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],wp=new I,ea=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=wp}=r;cl=this._renderer.getRenderTarget(),hl=this._renderer.getActiveCubeFace(),ul=this._renderer.getActiveMipmapLevel(),dl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ih(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(cl,hl,ul),this._renderer.xr.enabled=dl,t.scissorTest=!1,jo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Jn||t.mapping===$n?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),cl=this._renderer.getRenderTarget(),hl=this._renderer.getActiveCubeFace(),ul=this._renderer.getActiveMipmapLevel(),dl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ne,minFilter:Ne,generateMipmaps:!1,type:Hi,format:We,colorSpace:Wn,depthBuffer:!1},s=nh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=nh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Cp(r)),this._blurMaterial=Rp(r,t,e)}return s}_compileMaterial(t){let e=new Te(this._lodPlanes[0],t);this._renderer.compile(e,ll)}_sceneToCubeUV(t,e,n,s,r){let c=new xe(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,p=u.toneMapping;u.getClearColor(th),u.toneMapping=Mn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new Xn({name:"PMREM.Background",side:ve,depthWrite:!1,depthTest:!1}),m=new Te(new Pn,x),d=!1,b=t.background;b?b.isColor&&(x.color.copy(b),t.background=null,d=!0):(x.color.copy(th),d=!0);for(let T=0;T<6;T++){let y=T%3;y===0?(c.up.set(0,l[T],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[T],r.y,r.z)):y===1?(c.up.set(0,0,l[T]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[T],r.z)):(c.up.set(0,l[T],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[T]));let w=this._cubeSize;jo(s,y*w,T>2?w:0,w,w),u.setRenderTarget(s),d&&u.render(m,c),u.render(t,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=p,u.autoClear=f,t.background=b}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Jn||t.mapping===$n;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=sh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ih());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Te(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;jo(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,ll)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=eh[(s-r-1)%eh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Te(this._lodPlanes[s],l),f=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*ei-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):ei;m>ei&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ei}`);let d=[],b=0;for(let R=0;R<ei;++R){let L=R/x,S=Math.exp(-L*L/2);d.push(S),R===0?b+=S:R<m&&(b+=2*S)}for(let R=0;R<d.length;R++)d[R]=d[R]/b;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:T}=this;f.dTheta.value=g,f.mipInt.value=T-n;let y=this._sizeLods[s],w=3*y*(s>T-qi?s-T+qi:0),A=4*(this._cubeSize-y);jo(e,w,A,3*y,2*y),c.setRenderTarget(e),c.render(u,ll)}};function Cp(i){let t=[],e=[],n=[],s=i,r=i-qi+1+jc.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-qi?c=jc[o-i+qi-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,x=3,m=2,d=1,b=new Float32Array(x*g*p),T=new Float32Array(m*g*p),y=new Float32Array(d*g*p);for(let A=0;A<p;A++){let R=A%3*2/3-1,L=A>2?0:-1,S=[R,L,0,R+2/3,L,0,R+2/3,L+1,0,R,L,0,R+2/3,L+1,0,R,L+1,0];b.set(S,x*g*A),T.set(f,m*g*A);let M=[A,A,A,A,A,A];y.set(M,d*g*A)}let w=new le;w.setAttribute("position",new fe(b,x)),w.setAttribute("uv",new fe(T,m)),w.setAttribute("faceIndex",new fe(y,d)),t.push(w),s>qi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function nh(i,t,e){let n=new nn(i,t,e);return n.texture.mapping=qs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function jo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Rp(i,t,e){let n=new Float32Array(ei),s=new I(0,1,0);return new Be({name:"SphericalGaussianBlur",defines:{n:ei,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Sl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:yn,depthTest:!1,depthWrite:!1})}function ih(){return new Be({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Sl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:yn,depthTest:!1,depthWrite:!1})}function sh(){return new Be({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Sl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:yn,depthTest:!1,depthWrite:!1})}function Sl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Ip(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===po||c===mo,h=c===Jn||c===$n;if(l||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new ea(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return l&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new ea(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Pp(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&wi("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Lp(i,t,e,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let p=r.get(f);p&&(t.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(u){let f=u.attributes;for(let p in f)t.update(f[p],i.ARRAY_BUFFER)}function l(u){let f=[],p=u.index,g=u.attributes.position,x=0;if(p!==null){let b=p.array;x=p.version;for(let T=0,y=b.length;T<y;T+=3){let w=b[T+0],A=b[T+1],R=b[T+2];f.push(w,A,A,R,R,w)}}else if(g!==void 0){let b=g.array;x=g.version;for(let T=0,y=b.length/3-1;T<y;T+=3){let w=T+0,A=T+1,R=T+2;f.push(w,A,A,R,R,w)}}else return;let m=new(il(f)?ps:fs)(f,1);m.version=x;let d=r.get(u);d&&t.remove(d),r.set(u,m)}function h(u){let f=r.get(u);if(f){let p=u.index;p!==null&&f.version<p.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Dp(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,p){i.drawElements(n,p,r,f*o),e.update(p,n,1)}function l(f,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,f*o,g),e.update(p,n,g))}function h(f,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];e.update(m,n,1)}function u(f,p,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)l(f[d]/o,p[d],x[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,x,0,g);let d=0;for(let b=0;b<g;b++)d+=p[b]*x[b];e.update(d,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Up(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Np(i,t,e){let n=new WeakMap,s=new Jt;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let S=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],T=0;p===!0&&(T=1),g===!0&&(T=2),x===!0&&(T=3);let y=a.attributes.position.count*T,w=1;y>t.maxTextureSize&&(w=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let A=new Float32Array(y*w*4*u),R=new us(A,y,w,u);R.type=Qe,R.needsUpdate=!0;let L=T*4;for(let M=0;M<u;M++){let P=m[M],F=d[M],V=b[M],G=y*w*4*M;for(let q=0;q<P.count;q++){let W=q*L;p===!0&&(s.fromBufferAttribute(P,q),A[G+W+0]=s.x,A[G+W+1]=s.y,A[G+W+2]=s.z,A[G+W+3]=0),g===!0&&(s.fromBufferAttribute(F,q),A[G+W+4]=s.x,A[G+W+5]=s.y,A[G+W+6]=s.z,A[G+W+7]=0),x===!0&&(s.fromBufferAttribute(V,q),A[G+W+8]=s.x,A[G+W+9]=s.y,A[G+W+10]=s.z,A[G+W+11]=V.itemSize===4?s.w:1)}}f={count:u,texture:R,size:new Tt(y,w)},n.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let x=0;x<l.length;x++)p+=l[x];let g=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Fp(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var bh=new be,rh=new Ts(1,1),Th=new us,Eh=new Vr,Ah=new gs,oh=[],ah=[],lh=new Float32Array(16),ch=new Float32Array(9),hh=new Float32Array(4);function Zi(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=oh[s];if(r===void 0&&(r=new Float32Array(s),oh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function pe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function me(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ia(i,t){let e=ah[t];e===void 0&&(e=new Int32Array(t),ah[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Op(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Bp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pe(e,t))return;i.uniform2fv(this.addr,t),me(e,t)}}function zp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(pe(e,t))return;i.uniform3fv(this.addr,t),me(e,t)}}function Vp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pe(e,t))return;i.uniform4fv(this.addr,t),me(e,t)}}function kp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),me(e,t)}else{if(pe(e,n))return;hh.set(n),i.uniformMatrix2fv(this.addr,!1,hh),me(e,n)}}function Hp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),me(e,t)}else{if(pe(e,n))return;ch.set(n),i.uniformMatrix3fv(this.addr,!1,ch),me(e,n)}}function Gp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),me(e,t)}else{if(pe(e,n))return;lh.set(n),i.uniformMatrix4fv(this.addr,!1,lh),me(e,n)}}function Wp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Xp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pe(e,t))return;i.uniform2iv(this.addr,t),me(e,t)}}function qp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pe(e,t))return;i.uniform3iv(this.addr,t),me(e,t)}}function Yp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pe(e,t))return;i.uniform4iv(this.addr,t),me(e,t)}}function Zp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Jp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pe(e,t))return;i.uniform2uiv(this.addr,t),me(e,t)}}function $p(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pe(e,t))return;i.uniform3uiv(this.addr,t),me(e,t)}}function Kp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pe(e,t))return;i.uniform4uiv(this.addr,t),me(e,t)}}function Qp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(rh.compareFunction=ja,r=rh):r=bh,e.setTexture2D(t||r,s)}function jp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Eh,s)}function tm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Ah,s)}function em(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Th,s)}function nm(i){switch(i){case 5126:return Op;case 35664:return Bp;case 35665:return zp;case 35666:return Vp;case 35674:return kp;case 35675:return Hp;case 35676:return Gp;case 5124:case 35670:return Wp;case 35667:case 35671:return Xp;case 35668:case 35672:return qp;case 35669:case 35673:return Yp;case 5125:return Zp;case 36294:return Jp;case 36295:return $p;case 36296:return Kp;case 35678:case 36198:case 36298:case 36306:case 35682:return Qp;case 35679:case 36299:case 36307:return jp;case 35680:case 36300:case 36308:case 36293:return tm;case 36289:case 36303:case 36311:case 36292:return em}}function im(i,t){i.uniform1fv(this.addr,t)}function sm(i,t){let e=Zi(t,this.size,2);i.uniform2fv(this.addr,e)}function rm(i,t){let e=Zi(t,this.size,3);i.uniform3fv(this.addr,e)}function om(i,t){let e=Zi(t,this.size,4);i.uniform4fv(this.addr,e)}function am(i,t){let e=Zi(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function lm(i,t){let e=Zi(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function cm(i,t){let e=Zi(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function hm(i,t){i.uniform1iv(this.addr,t)}function um(i,t){i.uniform2iv(this.addr,t)}function dm(i,t){i.uniform3iv(this.addr,t)}function fm(i,t){i.uniform4iv(this.addr,t)}function pm(i,t){i.uniform1uiv(this.addr,t)}function mm(i,t){i.uniform2uiv(this.addr,t)}function gm(i,t){i.uniform3uiv(this.addr,t)}function _m(i,t){i.uniform4uiv(this.addr,t)}function xm(i,t,e){let n=this.cache,s=t.length,r=ia(e,s);pe(n,r)||(i.uniform1iv(this.addr,r),me(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||bh,r[o])}function vm(i,t,e){let n=this.cache,s=t.length,r=ia(e,s);pe(n,r)||(i.uniform1iv(this.addr,r),me(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Eh,r[o])}function ym(i,t,e){let n=this.cache,s=t.length,r=ia(e,s);pe(n,r)||(i.uniform1iv(this.addr,r),me(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Ah,r[o])}function Mm(i,t,e){let n=this.cache,s=t.length,r=ia(e,s);pe(n,r)||(i.uniform1iv(this.addr,r),me(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Th,r[o])}function Sm(i){switch(i){case 5126:return im;case 35664:return sm;case 35665:return rm;case 35666:return om;case 35674:return am;case 35675:return lm;case 35676:return cm;case 5124:case 35670:return hm;case 35667:case 35671:return um;case 35668:case 35672:return dm;case 35669:case 35673:return fm;case 5125:return pm;case 36294:return mm;case 36295:return gm;case 36296:return _m;case 35678:case 36198:case 36298:case 36306:case 35682:return xm;case 35679:case 36299:case 36307:return vm;case 35680:case 36300:case 36308:case 36293:return ym;case 36289:case 36303:case 36311:case 36292:return Mm}}var pl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=nm(e.type)}},ml=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Sm(e.type)}},gl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},fl=/(\w+)(\])?(\[|\.)?/g;function uh(i,t){i.seq.push(t),i.map[t.id]=t}function bm(i,t,e){let n=i.name,s=n.length;for(fl.lastIndex=0;;){let r=fl.exec(n),o=fl.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){uh(e,l===void 0?new pl(a,i,t):new ml(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new gl(a),uh(e,u)),e=u}}}var Yi=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);bm(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function dh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Tm=37297,Em=0;function Am(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var fh=new Ut;function wm(i){Gt._getMatrix(fh,Gt.workingColorSpace,i);let t=`mat3( ${fh.elements.map(e=>e.toFixed(4))} )`;switch(Gt.getTransfer(i)){case cs:return[t,"LinearTransferOETF"];case $t:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ph(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Am(i.getShaderSource(t),a)}else return r}function Cm(i,t){let e=wm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Rm(i,t){let e;switch(t){case Rc:e="Linear";break;case Ic:e="Reinhard";break;case Pc:e="Cineon";break;case Lc:e="ACESFilmic";break;case Uc:e="AgX";break;case Nc:e="Neutral";break;case Dc:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ta=new I;function Im(){Gt.getLuminanceCoefficients(ta);let i=ta.x.toFixed(4),t=ta.y.toFixed(4),e=ta.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Pm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(js).join(`
`)}function Lm(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Dm(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function js(i){return i!==""}function mh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function gh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Um=/^[ \t]*#include +<([\w\d./]+)>/gm;function _l(i){return i.replace(Um,Fm)}var Nm=new Map;function Fm(i,t){let e=Ot[t];if(e===void 0){let n=Nm.get(t);if(n!==void 0)e=Ot[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return _l(e)}var Om=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _h(i){return i.replace(Om,Bm)}function Bm(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function xh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function zm(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ha?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===lc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===on&&(t="SHADOWMAP_TYPE_VSM"),t}function Vm(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Jn:case $n:t="ENVMAP_TYPE_CUBE";break;case qs:t="ENVMAP_TYPE_CUBE_UV";break}return t}function km(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case $n:t="ENVMAP_MODE_REFRACTION";break}return t}function Hm(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Xs:t="ENVMAP_BLENDING_MULTIPLY";break;case wc:t="ENVMAP_BLENDING_MIX";break;case Cc:t="ENVMAP_BLENDING_ADD";break}return t}function Gm(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Wm(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=zm(e),l=Vm(e),h=km(e),u=Hm(e),f=Gm(e),p=Pm(e),g=Lm(r),x=s.createProgram(),m,d,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(js).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(js).join(`
`),d.length>0&&(d+=`
`)):(m=[xh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(js).join(`
`),d=[xh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Mn?"#define TONE_MAPPING":"",e.toneMapping!==Mn?Ot.tonemapping_pars_fragment:"",e.toneMapping!==Mn?Rm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ot.colorspace_pars_fragment,Cm("linearToOutputTexel",e.outputColorSpace),Im(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(js).join(`
`)),o=_l(o),o=mh(o,e),o=gh(o,e),a=_l(a),a=mh(a,e),a=gh(a,e),o=_h(o),a=_h(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===tl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===tl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let T=b+m+o,y=b+d+a,w=dh(s,s.VERTEX_SHADER,T),A=dh(s,s.FRAGMENT_SHADER,y);s.attachShader(x,w),s.attachShader(x,A),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function R(P){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(x)||"",V=s.getShaderInfoLog(w)||"",G=s.getShaderInfoLog(A)||"",q=F.trim(),W=V.trim(),et=G.trim(),k=!0,rt=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,w,A);else{let ct=ph(s,w,"vertex"),St=ph(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+q+`
`+ct+`
`+St)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(W===""||et==="")&&(rt=!1);rt&&(P.diagnostics={runnable:k,programLog:q,vertexShader:{log:W,prefix:m},fragmentShader:{log:et,prefix:d}})}s.deleteShader(w),s.deleteShader(A),L=new Yi(s,x),S=Dm(s,x)}let L;this.getUniforms=function(){return L===void 0&&R(this),L};let S;this.getAttributes=function(){return S===void 0&&R(this),S};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,Tm)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Em++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=A,this}var Xm=0,xl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new vl(t),e.set(t,n)),n}},vl=class{constructor(t){this.id=Xm++,this.code=t,this.usedTimes=0}};function qm(i,t,e,n,s,r,o){let a=new ds,c=new xl,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,M,P,F,V){let G=F.fog,q=V.geometry,W=S.isMeshStandardMaterial?F.environment:null,et=(S.isMeshStandardMaterial?e:t).get(S.envMap||W),k=et&&et.mapping===qs?et.image.height:null,rt=g[S.type];S.precision!==null&&(p=s.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));let ct=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,St=ct!==void 0?ct.length:0,Bt=0;q.morphAttributes.position!==void 0&&(Bt=1),q.morphAttributes.normal!==void 0&&(Bt=2),q.morphAttributes.color!==void 0&&(Bt=3);let jt,ie,Xt,Y;if(rt){let qt=an[rt];jt=qt.vertexShader,ie=qt.fragmentShader}else jt=S.vertexShader,ie=S.fragmentShader,c.update(S),Xt=c.getVertexShaderID(S),Y=c.getFragmentShaderID(S);let $=i.getRenderTarget(),dt=i.state.buffers.depth.getReversed(),Pt=V.isInstancedMesh===!0,Mt=V.isBatchedMesh===!0,Ht=!!S.map,ye=!!S.matcap,C=!!et,se=!!S.aoMap,Dt=!!S.lightMap,Rt=!!S.bumpMap,mt=!!S.normalMap,re=!!S.displacementMap,gt=!!S.emissiveMap,Ft=!!S.metalnessMap,ge=!!S.roughnessMap,he=S.anisotropy>0,E=S.clearcoat>0,_=S.dispersion>0,O=S.iridescence>0,X=S.sheen>0,J=S.transmission>0,H=he&&!!S.anisotropyMap,yt=E&&!!S.clearcoatMap,nt=E&&!!S.clearcoatNormalMap,_t=E&&!!S.clearcoatRoughnessMap,xt=O&&!!S.iridescenceMap,j=O&&!!S.iridescenceThicknessMap,lt=X&&!!S.sheenColorMap,wt=X&&!!S.sheenRoughnessMap,vt=!!S.specularMap,ot=!!S.specularColorMap,Nt=!!S.specularIntensityMap,D=J&&!!S.transmissionMap,tt=J&&!!S.thicknessMap,it=!!S.gradientMap,ut=!!S.alphaMap,K=S.alphaTest>0,Z=!!S.alphaHash,pt=!!S.extensions,Lt=Mn;S.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Lt=i.toneMapping);let te={shaderID:rt,shaderType:S.type,shaderName:S.name,vertexShader:jt,fragmentShader:ie,defines:S.defines,customVertexShaderID:Xt,customFragmentShaderID:Y,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:Mt,batchingColor:Mt&&V._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&V.instanceColor!==null,instancingMorph:Pt&&V.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:$===null?i.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Wn,alphaToCoverage:!!S.alphaToCoverage,map:Ht,matcap:ye,envMap:C,envMapMode:C&&et.mapping,envMapCubeUVHeight:k,aoMap:se,lightMap:Dt,bumpMap:Rt,normalMap:mt,displacementMap:f&&re,emissiveMap:gt,normalMapObjectSpace:mt&&S.normalMapType===zc,normalMapTangentSpace:mt&&S.normalMapType===Qs,metalnessMap:Ft,roughnessMap:ge,anisotropy:he,anisotropyMap:H,clearcoat:E,clearcoatMap:yt,clearcoatNormalMap:nt,clearcoatRoughnessMap:_t,dispersion:_,iridescence:O,iridescenceMap:xt,iridescenceThicknessMap:j,sheen:X,sheenColorMap:lt,sheenRoughnessMap:wt,specularMap:vt,specularColorMap:ot,specularIntensityMap:Nt,transmission:J,transmissionMap:D,thicknessMap:tt,gradientMap:it,opaque:S.transparent===!1&&S.blending===xn&&S.alphaToCoverage===!1,alphaMap:ut,alphaTest:K,alphaHash:Z,combine:S.combine,mapUv:Ht&&x(S.map.channel),aoMapUv:se&&x(S.aoMap.channel),lightMapUv:Dt&&x(S.lightMap.channel),bumpMapUv:Rt&&x(S.bumpMap.channel),normalMapUv:mt&&x(S.normalMap.channel),displacementMapUv:re&&x(S.displacementMap.channel),emissiveMapUv:gt&&x(S.emissiveMap.channel),metalnessMapUv:Ft&&x(S.metalnessMap.channel),roughnessMapUv:ge&&x(S.roughnessMap.channel),anisotropyMapUv:H&&x(S.anisotropyMap.channel),clearcoatMapUv:yt&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:nt&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_t&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:xt&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:j&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:lt&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:wt&&x(S.sheenRoughnessMap.channel),specularMapUv:vt&&x(S.specularMap.channel),specularColorMapUv:ot&&x(S.specularColorMap.channel),specularIntensityMapUv:Nt&&x(S.specularIntensityMap.channel),transmissionMapUv:D&&x(S.transmissionMap.channel),thicknessMapUv:tt&&x(S.thicknessMap.channel),alphaMapUv:ut&&x(S.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(mt||he),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!q.attributes.uv&&(Ht||ut),fog:!!G,useFog:S.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:dt,skinning:V.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:St,morphTextureStride:Bt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Lt,decodeVideoTexture:Ht&&S.map.isVideoTexture===!0&&Gt.getTransfer(S.map.colorSpace)===$t,decodeVideoTextureEmissive:gt&&S.emissiveMap.isVideoTexture===!0&&Gt.getTransfer(S.emissiveMap.colorSpace)===$t,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ge,flipSided:S.side===ve,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:pt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pt&&S.extensions.multiDraw===!0||Mt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return te.vertexUv1s=l.has(1),te.vertexUv2s=l.has(2),te.vertexUv3s=l.has(3),l.clear(),te}function d(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let P in S.defines)M.push(P),M.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(b(M,S),T(M,S),M.push(i.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function b(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function T(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function y(S){let M=g[S.type],P;if(M){let F=an[M];P=$c.clone(F.uniforms)}else P=S.uniforms;return P}function w(S,M){let P;for(let F=0,V=h.length;F<V;F++){let G=h[F];if(G.cacheKey===M){P=G,++P.usedTimes;break}}return P===void 0&&(P=new Wm(i,M,S,r),h.push(P)),P}function A(S){if(--S.usedTimes===0){let M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function R(S){c.remove(S)}function L(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:y,acquireProgram:w,releaseProgram:A,releaseShaderCache:R,programs:h,dispose:L}}function Ym(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Zm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function vh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function yh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,p,g,x,m){let d=i[t];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[t]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=x,d.group=m),t++,d}function a(u,f,p,g,x,m){let d=o(u,f,p,g,x,m);p.transmission>0?n.push(d):p.transparent===!0?s.push(d):e.push(d)}function c(u,f,p,g,x,m){let d=o(u,f,p,g,x,m);p.transmission>0?n.unshift(d):p.transparent===!0?s.unshift(d):e.unshift(d)}function l(u,f){e.length>1&&e.sort(u||Zm),n.length>1&&n.sort(f||vh),s.length>1&&s.sort(f||vh)}function h(){for(let u=t,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Jm(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new yh,i.set(n,[o])):s>=r.length?(o=new yh,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function $m(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new Ct};break;case"SpotLight":e={position:new I,direction:new I,color:new Ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Ct,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Ct,groundColor:new Ct};break;case"RectAreaLight":e={color:new Ct,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function Km(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Qm=0;function jm(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function tg(i){let t=new $m,e=Km(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new I);let s=new I,r=new Yt,o=new Yt;function a(l){let h=0,u=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let p=0,g=0,x=0,m=0,d=0,b=0,T=0,y=0,w=0,A=0,R=0;l.sort(jm);for(let S=0,M=l.length;S<M;S++){let P=l[S],F=P.color,V=P.intensity,G=P.distance,q=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=F.r*V,u+=F.g*V,f+=F.b*V;else if(P.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(P.sh.coefficients[W],V);R++}else if(P.isDirectionalLight){let W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let et=P.shadow,k=e.get(P);k.shadowIntensity=et.intensity,k.shadowBias=et.bias,k.shadowNormalBias=et.normalBias,k.shadowRadius=et.radius,k.shadowMapSize=et.mapSize,n.directionalShadow[p]=k,n.directionalShadowMap[p]=q,n.directionalShadowMatrix[p]=P.shadow.matrix,b++}n.directional[p]=W,p++}else if(P.isSpotLight){let W=t.get(P);W.position.setFromMatrixPosition(P.matrixWorld),W.color.copy(F).multiplyScalar(V),W.distance=G,W.coneCos=Math.cos(P.angle),W.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),W.decay=P.decay,n.spot[x]=W;let et=P.shadow;if(P.map&&(n.spotLightMap[w]=P.map,w++,et.updateMatrices(P),P.castShadow&&A++),n.spotLightMatrix[x]=et.matrix,P.castShadow){let k=e.get(P);k.shadowIntensity=et.intensity,k.shadowBias=et.bias,k.shadowNormalBias=et.normalBias,k.shadowRadius=et.radius,k.shadowMapSize=et.mapSize,n.spotShadow[x]=k,n.spotShadowMap[x]=q,y++}x++}else if(P.isRectAreaLight){let W=t.get(P);W.color.copy(F).multiplyScalar(V),W.halfWidth.set(P.width*.5,0,0),W.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=W,m++}else if(P.isPointLight){let W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),W.distance=P.distance,W.decay=P.decay,P.castShadow){let et=P.shadow,k=e.get(P);k.shadowIntensity=et.intensity,k.shadowBias=et.bias,k.shadowNormalBias=et.normalBias,k.shadowRadius=et.radius,k.shadowMapSize=et.mapSize,k.shadowCameraNear=et.camera.near,k.shadowCameraFar=et.camera.far,n.pointShadow[g]=k,n.pointShadowMap[g]=q,n.pointShadowMatrix[g]=P.shadow.matrix,T++}n.point[g]=W,g++}else if(P.isHemisphereLight){let W=t.get(P);W.skyColor.copy(P.color).multiplyScalar(V),W.groundColor.copy(P.groundColor).multiplyScalar(V),n.hemi[d]=W,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=st.LTC_FLOAT_1,n.rectAreaLTC2=st.LTC_FLOAT_2):(n.rectAreaLTC1=st.LTC_HALF_1,n.rectAreaLTC2=st.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let L=n.hash;(L.directionalLength!==p||L.pointLength!==g||L.spotLength!==x||L.rectAreaLength!==m||L.hemiLength!==d||L.numDirectionalShadows!==b||L.numPointShadows!==T||L.numSpotShadows!==y||L.numSpotMaps!==w||L.numLightProbes!==R)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=y+w-A,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=R,L.directionalLength=p,L.pointLength=g,L.spotLength=x,L.rectAreaLength=m,L.hemiLength=d,L.numDirectionalShadows=b,L.numPointShadows=T,L.numSpotShadows=y,L.numSpotMaps=w,L.numLightProbes=R,n.version=Qm++)}function c(l,h){let u=0,f=0,p=0,g=0,x=0,m=h.matrixWorldInverse;for(let d=0,b=l.length;d<b;d++){let T=l[d];if(T.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(T.isSpotLight){let y=n.spot[p];y.position.setFromMatrixPosition(T.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),p++}else if(T.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(T.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(T.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(T.width*.5,0,0),y.halfHeight.set(0,T.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(T.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(T.matrixWorld),y.position.applyMatrix4(m),f++}else if(T.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(T.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function Mh(i){let t=new tg(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function eg(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Mh(i),t.set(s,[a])):r>=o.length?(a=new Mh(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var ng=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ig=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function sg(i,t,e){let n=new Ni,s=new Tt,r=new Tt,o=new Jt,a=new Yr({depthPacking:Bc}),c=new Zr,l={},h=e.maxTextureSize,u={[_n]:ve,[ve]:_n,[Ge]:Ge},f=new Be({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Tt},radius:{value:4}},vertexShader:ng,fragmentShader:ig}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new le;g.setAttribute("position",new fe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Te(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ha;let d=this.type;this.render=function(A,R,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let S=i.getRenderTarget(),M=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),F=i.state;F.setBlending(yn),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let V=d!==on&&this.type===on,G=d===on&&this.type!==on;for(let q=0,W=A.length;q<W;q++){let et=A[q],k=et.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",et,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let rt=k.getFrameExtents();if(s.multiply(rt),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/rt.x),s.x=r.x*rt.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/rt.y),s.y=r.y*rt.y,k.mapSize.y=r.y)),k.map===null||V===!0||G===!0){let St=this.type!==on?{minFilter:Ie,magFilter:Ie}:{};k.map!==null&&k.map.dispose(),k.map=new nn(s.x,s.y,St),k.map.texture.name=et.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();let ct=k.getViewportCount();for(let St=0;St<ct;St++){let Bt=k.getViewport(St);o.set(r.x*Bt.x,r.y*Bt.y,r.x*Bt.z,r.y*Bt.w),F.viewport(o),k.updateMatrices(et,St),n=k.getFrustum(),y(R,L,k.camera,et,this.type)}k.isPointLightShadow!==!0&&this.type===on&&b(k,L),k.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(S,M,P)};function b(A,R){let L=t.update(x);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new nn(s.x,s.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(R,null,L,f,x,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(R,null,L,p,x,null)}function T(A,R,L,S){let M=null,P=L.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)M=P;else if(M=L.isPointLight===!0?c:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let F=M.uuid,V=R.uuid,G=l[F];G===void 0&&(G={},l[F]=G);let q=G[V];q===void 0&&(q=M.clone(),G[V]=q,R.addEventListener("dispose",w)),M=q}if(M.visible=R.visible,M.wireframe=R.wireframe,S===on?M.side=R.shadowSide!==null?R.shadowSide:R.side:M.side=R.shadowSide!==null?R.shadowSide:u[R.side],M.alphaMap=R.alphaMap,M.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,M.map=R.map,M.clipShadows=R.clipShadows,M.clippingPlanes=R.clippingPlanes,M.clipIntersection=R.clipIntersection,M.displacementMap=R.displacementMap,M.displacementScale=R.displacementScale,M.displacementBias=R.displacementBias,M.wireframeLinewidth=R.wireframeLinewidth,M.linewidth=R.linewidth,L.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let F=i.properties.get(M);F.light=L}return M}function y(A,R,L,S,M){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&M===on)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,A.matrixWorld);let V=t.update(A),G=A.material;if(Array.isArray(G)){let q=V.groups;for(let W=0,et=q.length;W<et;W++){let k=q[W],rt=G[k.materialIndex];if(rt&&rt.visible){let ct=T(A,rt,S,M);A.onBeforeShadow(i,A,R,L,V,ct,k),i.renderBufferDirect(L,null,V,ct,A,k),A.onAfterShadow(i,A,R,L,V,ct,k)}}}else if(G.visible){let q=T(A,G,S,M);A.onBeforeShadow(i,A,R,L,V,q,null),i.renderBufferDirect(L,null,V,q,A,null),A.onAfterShadow(i,A,R,L,V,q,null)}}let F=A.children;for(let V=0,G=F.length;V<G;V++)y(F[V],R,L,S,M)}function w(A){A.target.removeEventListener("dispose",w);for(let L in l){let S=l[L],M=A.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var rg={[oo]:ao,[lo]:uo,[co]:fo,[Gn]:ho,[ao]:oo,[uo]:lo,[fo]:co,[ho]:Gn};function og(i,t){function e(){let D=!1,tt=new Jt,it=null,ut=new Jt(0,0,0,0);return{setMask:function(K){it!==K&&!D&&(i.colorMask(K,K,K,K),it=K)},setLocked:function(K){D=K},setClear:function(K,Z,pt,Lt,te){te===!0&&(K*=Lt,Z*=Lt,pt*=Lt),tt.set(K,Z,pt,Lt),ut.equals(tt)===!1&&(i.clearColor(K,Z,pt,Lt),ut.copy(tt))},reset:function(){D=!1,it=null,ut.set(-1,0,0,0)}}}function n(){let D=!1,tt=!1,it=null,ut=null,K=null;return{setReversed:function(Z){if(tt!==Z){let pt=t.get("EXT_clip_control");Z?pt.clipControlEXT(pt.LOWER_LEFT_EXT,pt.ZERO_TO_ONE_EXT):pt.clipControlEXT(pt.LOWER_LEFT_EXT,pt.NEGATIVE_ONE_TO_ONE_EXT),tt=Z;let Lt=K;K=null,this.setClear(Lt)}},getReversed:function(){return tt},setTest:function(Z){Z?$(i.DEPTH_TEST):dt(i.DEPTH_TEST)},setMask:function(Z){it!==Z&&!D&&(i.depthMask(Z),it=Z)},setFunc:function(Z){if(tt&&(Z=rg[Z]),ut!==Z){switch(Z){case oo:i.depthFunc(i.NEVER);break;case ao:i.depthFunc(i.ALWAYS);break;case lo:i.depthFunc(i.LESS);break;case Gn:i.depthFunc(i.LEQUAL);break;case co:i.depthFunc(i.EQUAL);break;case ho:i.depthFunc(i.GEQUAL);break;case uo:i.depthFunc(i.GREATER);break;case fo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ut=Z}},setLocked:function(Z){D=Z},setClear:function(Z){K!==Z&&(tt&&(Z=1-Z),i.clearDepth(Z),K=Z)},reset:function(){D=!1,it=null,ut=null,K=null,tt=!1}}}function s(){let D=!1,tt=null,it=null,ut=null,K=null,Z=null,pt=null,Lt=null,te=null;return{setTest:function(qt){D||(qt?$(i.STENCIL_TEST):dt(i.STENCIL_TEST))},setMask:function(qt){tt!==qt&&!D&&(i.stencilMask(qt),tt=qt)},setFunc:function(qt,ln,je){(it!==qt||ut!==ln||K!==je)&&(i.stencilFunc(qt,ln,je),it=qt,ut=ln,K=je)},setOp:function(qt,ln,je){(Z!==qt||pt!==ln||Lt!==je)&&(i.stencilOp(qt,ln,je),Z=qt,pt=ln,Lt=je)},setLocked:function(qt){D=qt},setClear:function(qt){te!==qt&&(i.clearStencil(qt),te=qt)},reset:function(){D=!1,tt=null,it=null,ut=null,K=null,Z=null,pt=null,Lt=null,te=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,p=[],g=null,x=!1,m=null,d=null,b=null,T=null,y=null,w=null,A=null,R=new Ct(0,0,0),L=0,S=!1,M=null,P=null,F=null,V=null,G=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,et=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(k)[1]),W=et>=1):k.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),W=et>=2);let rt=null,ct={},St=i.getParameter(i.SCISSOR_BOX),Bt=i.getParameter(i.VIEWPORT),jt=new Jt().fromArray(St),ie=new Jt().fromArray(Bt);function Xt(D,tt,it,ut){let K=new Uint8Array(4),Z=i.createTexture();i.bindTexture(D,Z),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let pt=0;pt<it;pt++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(tt,0,i.RGBA,1,1,ut,0,i.RGBA,i.UNSIGNED_BYTE,K):i.texImage2D(tt+pt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,K);return Z}let Y={};Y[i.TEXTURE_2D]=Xt(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=Xt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=Xt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=Xt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),$(i.DEPTH_TEST),o.setFunc(Gn),Rt(!1),mt(ka),$(i.CULL_FACE),se(yn);function $(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function dt(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function Pt(D,tt){return u[D]!==tt?(i.bindFramebuffer(D,tt),u[D]=tt,D===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=tt),D===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=tt),!0):!1}function Mt(D,tt){let it=p,ut=!1;if(D){it=f.get(tt),it===void 0&&(it=[],f.set(tt,it));let K=D.textures;if(it.length!==K.length||it[0]!==i.COLOR_ATTACHMENT0){for(let Z=0,pt=K.length;Z<pt;Z++)it[Z]=i.COLOR_ATTACHMENT0+Z;it.length=K.length,ut=!0}}else it[0]!==i.BACK&&(it[0]=i.BACK,ut=!0);ut&&i.drawBuffers(it)}function Ht(D){return g!==D?(i.useProgram(D),g=D,!0):!1}let ye={[In]:i.FUNC_ADD,[hc]:i.FUNC_SUBTRACT,[uc]:i.FUNC_REVERSE_SUBTRACT};ye[dc]=i.MIN,ye[fc]=i.MAX;let C={[pc]:i.ZERO,[mc]:i.ONE,[gc]:i.SRC_COLOR,[Dr]:i.SRC_ALPHA,[Sc]:i.SRC_ALPHA_SATURATE,[yc]:i.DST_COLOR,[xc]:i.DST_ALPHA,[_c]:i.ONE_MINUS_SRC_COLOR,[Ur]:i.ONE_MINUS_SRC_ALPHA,[Mc]:i.ONE_MINUS_DST_COLOR,[vc]:i.ONE_MINUS_DST_ALPHA,[bc]:i.CONSTANT_COLOR,[Tc]:i.ONE_MINUS_CONSTANT_COLOR,[Ec]:i.CONSTANT_ALPHA,[Ac]:i.ONE_MINUS_CONSTANT_ALPHA};function se(D,tt,it,ut,K,Z,pt,Lt,te,qt){if(D===yn){x===!0&&(dt(i.BLEND),x=!1);return}if(x===!1&&($(i.BLEND),x=!0),D!==cc){if(D!==m||qt!==S){if((d!==In||y!==In)&&(i.blendEquation(i.FUNC_ADD),d=In,y=In),qt)switch(D){case xn:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ws:i.blendFunc(i.ONE,i.ONE);break;case Ga:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Wa:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case xn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ws:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ga:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wa:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}b=null,T=null,w=null,A=null,R.set(0,0,0),L=0,m=D,S=qt}return}K=K||tt,Z=Z||it,pt=pt||ut,(tt!==d||K!==y)&&(i.blendEquationSeparate(ye[tt],ye[K]),d=tt,y=K),(it!==b||ut!==T||Z!==w||pt!==A)&&(i.blendFuncSeparate(C[it],C[ut],C[Z],C[pt]),b=it,T=ut,w=Z,A=pt),(Lt.equals(R)===!1||te!==L)&&(i.blendColor(Lt.r,Lt.g,Lt.b,te),R.copy(Lt),L=te),m=D,S=!1}function Dt(D,tt){D.side===Ge?dt(i.CULL_FACE):$(i.CULL_FACE);let it=D.side===ve;tt&&(it=!it),Rt(it),D.blending===xn&&D.transparent===!1?se(yn):se(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let ut=D.stencilWrite;a.setTest(ut),ut&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),gt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?$(i.SAMPLE_ALPHA_TO_COVERAGE):dt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Rt(D){M!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),M=D)}function mt(D){D!==oc?($(i.CULL_FACE),D!==P&&(D===ka?i.cullFace(i.BACK):D===ac?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):dt(i.CULL_FACE),P=D}function re(D){D!==F&&(W&&i.lineWidth(D),F=D)}function gt(D,tt,it){D?($(i.POLYGON_OFFSET_FILL),(V!==tt||G!==it)&&(i.polygonOffset(tt,it),V=tt,G=it)):dt(i.POLYGON_OFFSET_FILL)}function Ft(D){D?$(i.SCISSOR_TEST):dt(i.SCISSOR_TEST)}function ge(D){D===void 0&&(D=i.TEXTURE0+q-1),rt!==D&&(i.activeTexture(D),rt=D)}function he(D,tt,it){it===void 0&&(rt===null?it=i.TEXTURE0+q-1:it=rt);let ut=ct[it];ut===void 0&&(ut={type:void 0,texture:void 0},ct[it]=ut),(ut.type!==D||ut.texture!==tt)&&(rt!==it&&(i.activeTexture(it),rt=it),i.bindTexture(D,tt||Y[D]),ut.type=D,ut.texture=tt)}function E(){let D=ct[rt];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function _(){try{i.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function O(){try{i.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function X(){try{i.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function J(){try{i.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function H(){try{i.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function yt(){try{i.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function nt(){try{i.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function _t(){try{i.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function xt(){try{i.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function j(){try{i.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function lt(D){jt.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),jt.copy(D))}function wt(D){ie.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),ie.copy(D))}function vt(D,tt){let it=l.get(tt);it===void 0&&(it=new WeakMap,l.set(tt,it));let ut=it.get(D);ut===void 0&&(ut=i.getUniformBlockIndex(tt,D.name),it.set(D,ut))}function ot(D,tt){let ut=l.get(tt).get(D);c.get(tt)!==ut&&(i.uniformBlockBinding(tt,ut,D.__bindingPointIndex),c.set(tt,ut))}function Nt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},rt=null,ct={},u={},f=new WeakMap,p=[],g=null,x=!1,m=null,d=null,b=null,T=null,y=null,w=null,A=null,R=new Ct(0,0,0),L=0,S=!1,M=null,P=null,F=null,V=null,G=null,jt.set(0,0,i.canvas.width,i.canvas.height),ie.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:$,disable:dt,bindFramebuffer:Pt,drawBuffers:Mt,useProgram:Ht,setBlending:se,setMaterial:Dt,setFlipSided:Rt,setCullFace:mt,setLineWidth:re,setPolygonOffset:gt,setScissorTest:Ft,activeTexture:ge,bindTexture:he,unbindTexture:E,compressedTexImage2D:_,compressedTexImage3D:O,texImage2D:xt,texImage3D:j,updateUBOMapping:vt,uniformBlockBinding:ot,texStorage2D:nt,texStorage3D:_t,texSubImage2D:X,texSubImage3D:J,compressedTexSubImage2D:H,compressedTexSubImage3D:yt,scissor:lt,viewport:wt,reset:Nt}}function ag(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Tt,h=new WeakMap,u,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,_){return p?new OffscreenCanvas(E,_):Ai("canvas")}function x(E,_,O){let X=1,J=he(E);if((J.width>O||J.height>O)&&(X=O/Math.max(J.width,J.height)),X<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let H=Math.floor(X*J.width),yt=Math.floor(X*J.height);u===void 0&&(u=g(H,yt));let nt=_?g(H,yt):u;return nt.width=H,nt.height=yt,nt.getContext("2d").drawImage(E,0,0,H,yt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+H+"x"+yt+")."),nt}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),E;return E}function m(E){return E.generateMipmaps}function d(E){i.generateMipmap(E)}function b(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(E,_,O,X,J=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let H=_;if(_===i.RED&&(O===i.FLOAT&&(H=i.R32F),O===i.HALF_FLOAT&&(H=i.R16F),O===i.UNSIGNED_BYTE&&(H=i.R8)),_===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(H=i.R8UI),O===i.UNSIGNED_SHORT&&(H=i.R16UI),O===i.UNSIGNED_INT&&(H=i.R32UI),O===i.BYTE&&(H=i.R8I),O===i.SHORT&&(H=i.R16I),O===i.INT&&(H=i.R32I)),_===i.RG&&(O===i.FLOAT&&(H=i.RG32F),O===i.HALF_FLOAT&&(H=i.RG16F),O===i.UNSIGNED_BYTE&&(H=i.RG8)),_===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(H=i.RG8UI),O===i.UNSIGNED_SHORT&&(H=i.RG16UI),O===i.UNSIGNED_INT&&(H=i.RG32UI),O===i.BYTE&&(H=i.RG8I),O===i.SHORT&&(H=i.RG16I),O===i.INT&&(H=i.RG32I)),_===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(H=i.RGB8UI),O===i.UNSIGNED_SHORT&&(H=i.RGB16UI),O===i.UNSIGNED_INT&&(H=i.RGB32UI),O===i.BYTE&&(H=i.RGB8I),O===i.SHORT&&(H=i.RGB16I),O===i.INT&&(H=i.RGB32I)),_===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(H=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(H=i.RGBA16UI),O===i.UNSIGNED_INT&&(H=i.RGBA32UI),O===i.BYTE&&(H=i.RGBA8I),O===i.SHORT&&(H=i.RGBA16I),O===i.INT&&(H=i.RGBA32I)),_===i.RGB&&(O===i.UNSIGNED_INT_5_9_9_9_REV&&(H=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&(H=i.R11F_G11F_B10F)),_===i.RGBA){let yt=J?cs:Gt.getTransfer(X);O===i.FLOAT&&(H=i.RGBA32F),O===i.HALF_FLOAT&&(H=i.RGBA16F),O===i.UNSIGNED_BYTE&&(H=yt===$t?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(H=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(H=i.RGB5_A1)}return(H===i.R16F||H===i.R32F||H===i.RG16F||H===i.RG32F||H===i.RGBA16F||H===i.RGBA32F)&&t.get("EXT_color_buffer_float"),H}function y(E,_){let O;return E?_===null||_===Nn||_===Gi?O=i.DEPTH24_STENCIL8:_===Qe?O=i.DEPTH32F_STENCIL8:_===ki&&(O=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Nn||_===Gi?O=i.DEPTH_COMPONENT24:_===Qe?O=i.DEPTH_COMPONENT32F:_===ki&&(O=i.DEPTH_COMPONENT16),O}function w(E,_){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==Ie&&E.minFilter!==Ne?Math.log2(Math.max(_.width,_.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?_.mipmaps.length:1}function A(E){let _=E.target;_.removeEventListener("dispose",A),L(_),_.isVideoTexture&&h.delete(_)}function R(E){let _=E.target;_.removeEventListener("dispose",R),M(_)}function L(E){let _=n.get(E);if(_.__webglInit===void 0)return;let O=E.source,X=f.get(O);if(X){let J=X[_.__cacheKey];J.usedTimes--,J.usedTimes===0&&S(E),Object.keys(X).length===0&&f.delete(O)}n.remove(E)}function S(E){let _=n.get(E);i.deleteTexture(_.__webglTexture);let O=E.source,X=f.get(O);delete X[_.__cacheKey],o.memory.textures--}function M(E){let _=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(_.__webglFramebuffer[X]))for(let J=0;J<_.__webglFramebuffer[X].length;J++)i.deleteFramebuffer(_.__webglFramebuffer[X][J]);else i.deleteFramebuffer(_.__webglFramebuffer[X]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[X])}else{if(Array.isArray(_.__webglFramebuffer))for(let X=0;X<_.__webglFramebuffer.length;X++)i.deleteFramebuffer(_.__webglFramebuffer[X]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let X=0;X<_.__webglColorRenderbuffer.length;X++)_.__webglColorRenderbuffer[X]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[X]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let O=E.textures;for(let X=0,J=O.length;X<J;X++){let H=n.get(O[X]);H.__webglTexture&&(i.deleteTexture(H.__webglTexture),o.memory.textures--),n.remove(O[X])}n.remove(E)}let P=0;function F(){P=0}function V(){let E=P;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),P+=1,E}function G(E){let _=[];return _.push(E.wrapS),_.push(E.wrapT),_.push(E.wrapR||0),_.push(E.magFilter),_.push(E.minFilter),_.push(E.anisotropy),_.push(E.internalFormat),_.push(E.format),_.push(E.type),_.push(E.generateMipmaps),_.push(E.premultiplyAlpha),_.push(E.flipY),_.push(E.unpackAlignment),_.push(E.colorSpace),_.join()}function q(E,_){let O=n.get(E);if(E.isVideoTexture&&Ft(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&O.__version!==E.version){let X=E.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(O,E,_);return}}else E.isExternalTexture&&(O.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+_)}function W(E,_){let O=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&O.__version!==E.version){Y(O,E,_);return}e.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+_)}function et(E,_){let O=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&O.__version!==E.version){Y(O,E,_);return}e.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+_)}function k(E,_){let O=n.get(E);if(E.version>0&&O.__version!==E.version){$(O,E,_);return}e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+_)}let rt={[bi]:i.REPEAT,[Rn]:i.CLAMP_TO_EDGE,[Nr]:i.MIRRORED_REPEAT},ct={[Ie]:i.NEAREST,[Fc]:i.NEAREST_MIPMAP_NEAREST,[Ys]:i.NEAREST_MIPMAP_LINEAR,[Ne]:i.LINEAR,[go]:i.LINEAR_MIPMAP_NEAREST,[Un]:i.LINEAR_MIPMAP_LINEAR},St={[Vc]:i.NEVER,[qc]:i.ALWAYS,[kc]:i.LESS,[ja]:i.LEQUAL,[Hc]:i.EQUAL,[Xc]:i.GEQUAL,[Gc]:i.GREATER,[Wc]:i.NOTEQUAL};function Bt(E,_){if(_.type===Qe&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===Ne||_.magFilter===go||_.magFilter===Ys||_.magFilter===Un||_.minFilter===Ne||_.minFilter===go||_.minFilter===Ys||_.minFilter===Un)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,rt[_.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,rt[_.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,rt[_.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,ct[_.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,ct[_.minFilter]),_.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,St[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Ie||_.minFilter!==Ys&&_.minFilter!==Un||_.type===Qe&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let O=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function jt(E,_){let O=!1;E.__webglInit===void 0&&(E.__webglInit=!0,_.addEventListener("dispose",A));let X=_.source,J=f.get(X);J===void 0&&(J={},f.set(X,J));let H=G(_);if(H!==E.__cacheKey){J[H]===void 0&&(J[H]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,O=!0),J[H].usedTimes++;let yt=J[E.__cacheKey];yt!==void 0&&(J[E.__cacheKey].usedTimes--,yt.usedTimes===0&&S(_)),E.__cacheKey=H,E.__webglTexture=J[H].texture}return O}function ie(E,_,O){return Math.floor(Math.floor(E/O)/_)}function Xt(E,_,O,X){let H=E.updateRanges;if(H.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,O,X,_.data);else{H.sort((j,lt)=>j.start-lt.start);let yt=0;for(let j=1;j<H.length;j++){let lt=H[yt],wt=H[j],vt=lt.start+lt.count,ot=ie(wt.start,_.width,4),Nt=ie(lt.start,_.width,4);wt.start<=vt+1&&ot===Nt&&ie(wt.start+wt.count-1,_.width,4)===ot?lt.count=Math.max(lt.count,wt.start+wt.count-lt.start):(++yt,H[yt]=wt)}H.length=yt+1;let nt=i.getParameter(i.UNPACK_ROW_LENGTH),_t=i.getParameter(i.UNPACK_SKIP_PIXELS),xt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let j=0,lt=H.length;j<lt;j++){let wt=H[j],vt=Math.floor(wt.start/4),ot=Math.ceil(wt.count/4),Nt=vt%_.width,D=Math.floor(vt/_.width),tt=ot,it=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Nt),i.pixelStorei(i.UNPACK_SKIP_ROWS,D),e.texSubImage2D(i.TEXTURE_2D,0,Nt,D,tt,it,O,X,_.data)}E.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,nt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,_t),i.pixelStorei(i.UNPACK_SKIP_ROWS,xt)}}function Y(E,_,O){let X=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(X=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(X=i.TEXTURE_3D);let J=jt(E,_),H=_.source;e.bindTexture(X,E.__webglTexture,i.TEXTURE0+O);let yt=n.get(H);if(H.version!==yt.__version||J===!0){e.activeTexture(i.TEXTURE0+O);let nt=Gt.getPrimaries(Gt.workingColorSpace),_t=_.colorSpace===Sn?null:Gt.getPrimaries(_.colorSpace),xt=_.colorSpace===Sn||nt===_t?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);let j=x(_.image,!1,s.maxTextureSize);j=ge(_,j);let lt=r.convert(_.format,_.colorSpace),wt=r.convert(_.type),vt=T(_.internalFormat,lt,wt,_.colorSpace,_.isVideoTexture);Bt(X,_);let ot,Nt=_.mipmaps,D=_.isVideoTexture!==!0,tt=yt.__version===void 0||J===!0,it=H.dataReady,ut=w(_,j);if(_.isDepthTexture)vt=y(_.format===Wi,_.type),tt&&(D?e.texStorage2D(i.TEXTURE_2D,1,vt,j.width,j.height):e.texImage2D(i.TEXTURE_2D,0,vt,j.width,j.height,0,lt,wt,null));else if(_.isDataTexture)if(Nt.length>0){D&&tt&&e.texStorage2D(i.TEXTURE_2D,ut,vt,Nt[0].width,Nt[0].height);for(let K=0,Z=Nt.length;K<Z;K++)ot=Nt[K],D?it&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,ot.width,ot.height,lt,wt,ot.data):e.texImage2D(i.TEXTURE_2D,K,vt,ot.width,ot.height,0,lt,wt,ot.data);_.generateMipmaps=!1}else D?(tt&&e.texStorage2D(i.TEXTURE_2D,ut,vt,j.width,j.height),it&&Xt(_,j,lt,wt)):e.texImage2D(i.TEXTURE_2D,0,vt,j.width,j.height,0,lt,wt,j.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){D&&tt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ut,vt,Nt[0].width,Nt[0].height,j.depth);for(let K=0,Z=Nt.length;K<Z;K++)if(ot=Nt[K],_.format!==We)if(lt!==null)if(D){if(it)if(_.layerUpdates.size>0){let pt=al(ot.width,ot.height,_.format,_.type);for(let Lt of _.layerUpdates){let te=ot.data.subarray(Lt*pt/ot.data.BYTES_PER_ELEMENT,(Lt+1)*pt/ot.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,Lt,ot.width,ot.height,1,lt,te)}_.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,ot.width,ot.height,j.depth,lt,ot.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,K,vt,ot.width,ot.height,j.depth,0,ot.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?it&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,ot.width,ot.height,j.depth,lt,wt,ot.data):e.texImage3D(i.TEXTURE_2D_ARRAY,K,vt,ot.width,ot.height,j.depth,0,lt,wt,ot.data)}else{D&&tt&&e.texStorage2D(i.TEXTURE_2D,ut,vt,Nt[0].width,Nt[0].height);for(let K=0,Z=Nt.length;K<Z;K++)ot=Nt[K],_.format!==We?lt!==null?D?it&&e.compressedTexSubImage2D(i.TEXTURE_2D,K,0,0,ot.width,ot.height,lt,ot.data):e.compressedTexImage2D(i.TEXTURE_2D,K,vt,ot.width,ot.height,0,ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?it&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,ot.width,ot.height,lt,wt,ot.data):e.texImage2D(i.TEXTURE_2D,K,vt,ot.width,ot.height,0,lt,wt,ot.data)}else if(_.isDataArrayTexture)if(D){if(tt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ut,vt,j.width,j.height,j.depth),it)if(_.layerUpdates.size>0){let K=al(j.width,j.height,_.format,_.type);for(let Z of _.layerUpdates){let pt=j.data.subarray(Z*K/j.data.BYTES_PER_ELEMENT,(Z+1)*K/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Z,j.width,j.height,1,lt,wt,pt)}_.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,lt,wt,j.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,vt,j.width,j.height,j.depth,0,lt,wt,j.data);else if(_.isData3DTexture)D?(tt&&e.texStorage3D(i.TEXTURE_3D,ut,vt,j.width,j.height,j.depth),it&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,lt,wt,j.data)):e.texImage3D(i.TEXTURE_3D,0,vt,j.width,j.height,j.depth,0,lt,wt,j.data);else if(_.isFramebufferTexture){if(tt)if(D)e.texStorage2D(i.TEXTURE_2D,ut,vt,j.width,j.height);else{let K=j.width,Z=j.height;for(let pt=0;pt<ut;pt++)e.texImage2D(i.TEXTURE_2D,pt,vt,K,Z,0,lt,wt,null),K>>=1,Z>>=1}}else if(Nt.length>0){if(D&&tt){let K=he(Nt[0]);e.texStorage2D(i.TEXTURE_2D,ut,vt,K.width,K.height)}for(let K=0,Z=Nt.length;K<Z;K++)ot=Nt[K],D?it&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,lt,wt,ot):e.texImage2D(i.TEXTURE_2D,K,vt,lt,wt,ot);_.generateMipmaps=!1}else if(D){if(tt){let K=he(j);e.texStorage2D(i.TEXTURE_2D,ut,vt,K.width,K.height)}it&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,lt,wt,j)}else e.texImage2D(i.TEXTURE_2D,0,vt,lt,wt,j);m(_)&&d(X),yt.__version=H.version,_.onUpdate&&_.onUpdate(_)}E.__version=_.version}function $(E,_,O){if(_.image.length!==6)return;let X=jt(E,_),J=_.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+O);let H=n.get(J);if(J.version!==H.__version||X===!0){e.activeTexture(i.TEXTURE0+O);let yt=Gt.getPrimaries(Gt.workingColorSpace),nt=_.colorSpace===Sn?null:Gt.getPrimaries(_.colorSpace),_t=_.colorSpace===Sn||yt===nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);let xt=_.isCompressedTexture||_.image[0].isCompressedTexture,j=_.image[0]&&_.image[0].isDataTexture,lt=[];for(let Z=0;Z<6;Z++)!xt&&!j?lt[Z]=x(_.image[Z],!0,s.maxCubemapSize):lt[Z]=j?_.image[Z].image:_.image[Z],lt[Z]=ge(_,lt[Z]);let wt=lt[0],vt=r.convert(_.format,_.colorSpace),ot=r.convert(_.type),Nt=T(_.internalFormat,vt,ot,_.colorSpace),D=_.isVideoTexture!==!0,tt=H.__version===void 0||X===!0,it=J.dataReady,ut=w(_,wt);Bt(i.TEXTURE_CUBE_MAP,_);let K;if(xt){D&&tt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ut,Nt,wt.width,wt.height);for(let Z=0;Z<6;Z++){K=lt[Z].mipmaps;for(let pt=0;pt<K.length;pt++){let Lt=K[pt];_.format!==We?vt!==null?D?it&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,pt,0,0,Lt.width,Lt.height,vt,Lt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,pt,Nt,Lt.width,Lt.height,0,Lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,pt,0,0,Lt.width,Lt.height,vt,ot,Lt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,pt,Nt,Lt.width,Lt.height,0,vt,ot,Lt.data)}}}else{if(K=_.mipmaps,D&&tt){K.length>0&&ut++;let Z=he(lt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ut,Nt,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(j){D?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,lt[Z].width,lt[Z].height,vt,ot,lt[Z].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Nt,lt[Z].width,lt[Z].height,0,vt,ot,lt[Z].data);for(let pt=0;pt<K.length;pt++){let te=K[pt].image[Z].image;D?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,pt+1,0,0,te.width,te.height,vt,ot,te.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,pt+1,Nt,te.width,te.height,0,vt,ot,te.data)}}else{D?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,vt,ot,lt[Z]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Nt,vt,ot,lt[Z]);for(let pt=0;pt<K.length;pt++){let Lt=K[pt];D?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,pt+1,0,0,vt,ot,Lt.image[Z]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,pt+1,Nt,vt,ot,Lt.image[Z])}}}m(_)&&d(i.TEXTURE_CUBE_MAP),H.__version=J.version,_.onUpdate&&_.onUpdate(_)}E.__version=_.version}function dt(E,_,O,X,J,H){let yt=r.convert(O.format,O.colorSpace),nt=r.convert(O.type),_t=T(O.internalFormat,yt,nt,O.colorSpace),xt=n.get(_),j=n.get(O);if(j.__renderTarget=_,!xt.__hasExternalTextures){let lt=Math.max(1,_.width>>H),wt=Math.max(1,_.height>>H);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?e.texImage3D(J,H,_t,lt,wt,_.depth,0,yt,nt,null):e.texImage2D(J,H,_t,lt,wt,0,yt,nt,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),gt(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,X,J,j.__webglTexture,0,re(_)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,X,J,j.__webglTexture,H),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Pt(E,_,O){if(i.bindRenderbuffer(i.RENDERBUFFER,E),_.depthBuffer){let X=_.depthTexture,J=X&&X.isDepthTexture?X.type:null,H=y(_.stencilBuffer,J),yt=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=re(_);gt(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,nt,H,_.width,_.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,nt,H,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,H,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,yt,i.RENDERBUFFER,E)}else{let X=_.textures;for(let J=0;J<X.length;J++){let H=X[J],yt=r.convert(H.format,H.colorSpace),nt=r.convert(H.type),_t=T(H.internalFormat,yt,nt,H.colorSpace),xt=re(_);O&&gt(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,xt,_t,_.width,_.height):gt(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xt,_t,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,_t,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Mt(E,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let X=n.get(_.depthTexture);X.__renderTarget=_,(!X.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),q(_.depthTexture,0);let J=X.__webglTexture,H=re(_);if(_.depthTexture.format===Ti)gt(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0,H):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0);else if(_.depthTexture.format===Wi)gt(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0,H):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function Ht(E){let _=n.get(E),O=E.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==E.depthTexture){let X=E.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),X){let J=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,X.removeEventListener("dispose",J)};X.addEventListener("dispose",J),_.__depthDisposeCallback=J}_.__boundDepthTexture=X}if(E.depthTexture&&!_.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");let X=E.texture.mipmaps;X&&X.length>0?Mt(_.__webglFramebuffer[0],E):Mt(_.__webglFramebuffer,E)}else if(O){_.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[X]),_.__webglDepthbuffer[X]===void 0)_.__webglDepthbuffer[X]=i.createRenderbuffer(),Pt(_.__webglDepthbuffer[X],E,!1);else{let J=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,H=_.__webglDepthbuffer[X];i.bindRenderbuffer(i.RENDERBUFFER,H),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,H)}}else{let X=E.texture.mipmaps;if(X&&X.length>0?e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),Pt(_.__webglDepthbuffer,E,!1);else{let J=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,H=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,H),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,H)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ye(E,_,O){let X=n.get(E);_!==void 0&&dt(X.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&Ht(E)}function C(E){let _=E.texture,O=n.get(E),X=n.get(_);E.addEventListener("dispose",R);let J=E.textures,H=E.isWebGLCubeRenderTarget===!0,yt=J.length>1;if(yt||(X.__webglTexture===void 0&&(X.__webglTexture=i.createTexture()),X.__version=_.version,o.memory.textures++),H){O.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(_.mipmaps&&_.mipmaps.length>0){O.__webglFramebuffer[nt]=[];for(let _t=0;_t<_.mipmaps.length;_t++)O.__webglFramebuffer[nt][_t]=i.createFramebuffer()}else O.__webglFramebuffer[nt]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){O.__webglFramebuffer=[];for(let nt=0;nt<_.mipmaps.length;nt++)O.__webglFramebuffer[nt]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(yt)for(let nt=0,_t=J.length;nt<_t;nt++){let xt=n.get(J[nt]);xt.__webglTexture===void 0&&(xt.__webglTexture=i.createTexture(),o.memory.textures++)}if(E.samples>0&&gt(E)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let nt=0;nt<J.length;nt++){let _t=J[nt];O.__webglColorRenderbuffer[nt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[nt]);let xt=r.convert(_t.format,_t.colorSpace),j=r.convert(_t.type),lt=T(_t.internalFormat,xt,j,_t.colorSpace,E.isXRRenderTarget===!0),wt=re(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,wt,lt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.RENDERBUFFER,O.__webglColorRenderbuffer[nt])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),Pt(O.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(H){e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture),Bt(i.TEXTURE_CUBE_MAP,_);for(let nt=0;nt<6;nt++)if(_.mipmaps&&_.mipmaps.length>0)for(let _t=0;_t<_.mipmaps.length;_t++)dt(O.__webglFramebuffer[nt][_t],E,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,_t);else dt(O.__webglFramebuffer[nt],E,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);m(_)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(yt){for(let nt=0,_t=J.length;nt<_t;nt++){let xt=J[nt],j=n.get(xt),lt=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(lt=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(lt,j.__webglTexture),Bt(lt,xt),dt(O.__webglFramebuffer,E,xt,i.COLOR_ATTACHMENT0+nt,lt,0),m(xt)&&d(lt)}e.unbindTexture()}else{let nt=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(nt=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(nt,X.__webglTexture),Bt(nt,_),_.mipmaps&&_.mipmaps.length>0)for(let _t=0;_t<_.mipmaps.length;_t++)dt(O.__webglFramebuffer[_t],E,_,i.COLOR_ATTACHMENT0,nt,_t);else dt(O.__webglFramebuffer,E,_,i.COLOR_ATTACHMENT0,nt,0);m(_)&&d(nt),e.unbindTexture()}E.depthBuffer&&Ht(E)}function se(E){let _=E.textures;for(let O=0,X=_.length;O<X;O++){let J=_[O];if(m(J)){let H=b(E),yt=n.get(J).__webglTexture;e.bindTexture(H,yt),d(H),e.unbindTexture()}}}let Dt=[],Rt=[];function mt(E){if(E.samples>0){if(gt(E)===!1){let _=E.textures,O=E.width,X=E.height,J=i.COLOR_BUFFER_BIT,H=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=n.get(E),nt=_.length>1;if(nt)for(let xt=0;xt<_.length;xt++)e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer);let _t=E.texture.mipmaps;_t&&_t.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let xt=0;xt<_.length;xt++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),nt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,yt.__webglColorRenderbuffer[xt]);let j=n.get(_[xt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,j,0)}i.blitFramebuffer(0,0,O,X,0,0,O,X,J,i.NEAREST),c===!0&&(Dt.length=0,Rt.length=0,Dt.push(i.COLOR_ATTACHMENT0+xt),E.depthBuffer&&E.resolveDepthBuffer===!1&&(Dt.push(H),Rt.push(H),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Rt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Dt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),nt)for(let xt=0;xt<_.length;xt++){e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,yt.__webglColorRenderbuffer[xt]);let j=n.get(_[xt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,j,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&c){let _=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function re(E){return Math.min(s.maxSamples,E.samples)}function gt(E){let _=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Ft(E){let _=o.render.frame;h.get(E)!==_&&(h.set(E,_),E.update())}function ge(E,_){let O=E.colorSpace,X=E.format,J=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||O!==Wn&&O!==Sn&&(Gt.getTransfer(O)===$t?(X!==We||J!==Ke)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),_}function he(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=V,this.resetTextureUnits=F,this.setTexture2D=q,this.setTexture2DArray=W,this.setTexture3D=et,this.setTextureCube=k,this.rebindTextures=ye,this.setupRenderTarget=C,this.updateRenderTargetMipmap=se,this.updateMultisampleRenderTarget=mt,this.setupDepthRenderbuffer=Ht,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=gt}function lg(i,t){function e(n,s=Sn){let r,o=Gt.getTransfer(s);if(n===Ke)return i.UNSIGNED_BYTE;if(n===xo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===vo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Za)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ja)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===qa)return i.BYTE;if(n===Ya)return i.SHORT;if(n===ki)return i.UNSIGNED_SHORT;if(n===_o)return i.INT;if(n===Nn)return i.UNSIGNED_INT;if(n===Qe)return i.FLOAT;if(n===Hi)return i.HALF_FLOAT;if(n===$a)return i.ALPHA;if(n===Ka)return i.RGB;if(n===We)return i.RGBA;if(n===Ti)return i.DEPTH_COMPONENT;if(n===Wi)return i.DEPTH_STENCIL;if(n===yo)return i.RED;if(n===Mo)return i.RED_INTEGER;if(n===Qa)return i.RG;if(n===So)return i.RG_INTEGER;if(n===bo)return i.RGBA_INTEGER;if(n===Zs||n===Js||n===$s||n===Ks)if(o===$t)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Zs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Js)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===$s)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ks)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Zs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Js)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===$s)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ks)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===To||n===Eo||n===Ao||n===wo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===To)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Eo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ao)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===wo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Co||n===Ro||n===Io)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Co||n===Ro)return o===$t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Io)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Po||n===Lo||n===Do||n===Uo||n===No||n===Fo||n===Oo||n===Bo||n===zo||n===Vo||n===ko||n===Ho||n===Go||n===Wo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Po)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Lo)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Do)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Uo)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===No)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fo)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Oo)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Bo)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===zo)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Vo)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ko)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ho)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Go)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Wo)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Xo||n===qo||n===Yo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Xo)return o===$t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===qo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Yo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Zo||n===Jo||n===$o||n===Ko)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Zo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Jo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===$o)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ko)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Gi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var cg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hg=`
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

}`,yl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Es(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Be({vertexShader:cg,fragmentShader:hg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Te(new Yn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ml=class extends vn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,p=null,g=null,x=typeof XRWebGLBinding<"u",m=new yl,d={},b=e.getContextAttributes(),T=null,y=null,w=[],A=[],R=new Tt,L=null,S=new xe;S.viewport=new Jt;let M=new xe;M.viewport=new Jt;let P=[S,M],F=new ro,V=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let $=w[Y];return $===void 0&&($=new Ii,w[Y]=$),$.getTargetRaySpace()},this.getControllerGrip=function(Y){let $=w[Y];return $===void 0&&($=new Ii,w[Y]=$),$.getGripSpace()},this.getHand=function(Y){let $=w[Y];return $===void 0&&($=new Ii,w[Y]=$),$.getHandSpace()};function q(Y){let $=A.indexOf(Y.inputSource);if($===-1)return;let dt=w[$];dt!==void 0&&(dt.update(Y.inputSource,Y.frame,l||o),dt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function W(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",et);for(let Y=0;Y<w.length;Y++){let $=A[Y];$!==null&&(A[Y]=null,w[Y].disconnect($))}V=null,G=null,m.reset();for(let Y in d)delete d[Y];t.setRenderTarget(T),p=null,f=null,u=null,s=null,y=null,Xt.stop(),n.isPresenting=!1,t.setPixelRatio(L),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",W),s.addEventListener("inputsourceschange",et),b.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(R),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let dt=null,Pt=null,Mt=null;b.depth&&(Mt=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,dt=b.stencil?Wi:Ti,Pt=b.stencil?Gi:Nn);let Ht={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Ht),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new nn(f.textureWidth,f.textureHeight,{format:We,type:Ke,depthTexture:new Ts(f.textureWidth,f.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,dt),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let dt={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,dt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new nn(p.framebufferWidth,p.framebufferHeight,{format:We,type:Ke,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Xt.setContext(s),Xt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function et(Y){for(let $=0;$<Y.removed.length;$++){let dt=Y.removed[$],Pt=A.indexOf(dt);Pt>=0&&(A[Pt]=null,w[Pt].disconnect(dt))}for(let $=0;$<Y.added.length;$++){let dt=Y.added[$],Pt=A.indexOf(dt);if(Pt===-1){for(let Ht=0;Ht<w.length;Ht++)if(Ht>=A.length){A.push(dt),Pt=Ht;break}else if(A[Ht]===null){A[Ht]=dt,Pt=Ht;break}if(Pt===-1)break}let Mt=w[Pt];Mt&&Mt.connect(dt)}}let k=new I,rt=new I;function ct(Y,$,dt){k.setFromMatrixPosition($.matrixWorld),rt.setFromMatrixPosition(dt.matrixWorld);let Pt=k.distanceTo(rt),Mt=$.projectionMatrix.elements,Ht=dt.projectionMatrix.elements,ye=Mt[14]/(Mt[10]-1),C=Mt[14]/(Mt[10]+1),se=(Mt[9]+1)/Mt[5],Dt=(Mt[9]-1)/Mt[5],Rt=(Mt[8]-1)/Mt[0],mt=(Ht[8]+1)/Ht[0],re=ye*Rt,gt=ye*mt,Ft=Pt/(-Rt+mt),ge=Ft*-Rt;if($.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(ge),Y.translateZ(Ft),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Mt[10]===-1)Y.projectionMatrix.copy($.projectionMatrix),Y.projectionMatrixInverse.copy($.projectionMatrixInverse);else{let he=ye+Ft,E=C+Ft,_=re-ge,O=gt+(Pt-ge),X=se*C/E*he,J=Dt*C/E*he;Y.projectionMatrix.makePerspective(_,O,X,J,he,E),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function St(Y,$){$===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices($.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let $=Y.near,dt=Y.far;m.texture!==null&&(m.depthNear>0&&($=m.depthNear),m.depthFar>0&&(dt=m.depthFar)),F.near=M.near=S.near=$,F.far=M.far=S.far=dt,(V!==F.near||G!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),V=F.near,G=F.far),F.layers.mask=Y.layers.mask|6,S.layers.mask=F.layers.mask&3,M.layers.mask=F.layers.mask&5;let Pt=Y.parent,Mt=F.cameras;St(F,Pt);for(let Ht=0;Ht<Mt.length;Ht++)St(Mt[Ht],Pt);Mt.length===2?ct(F,S,M):F.projectionMatrix.copy(S.projectionMatrix),Bt(Y,F,Pt)};function Bt(Y,$,dt){dt===null?Y.matrix.copy($.matrixWorld):(Y.matrix.copy(dt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply($.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy($.projectionMatrix),Y.projectionMatrixInverse.copy($.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Ei*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(Y){c=Y,f!==null&&(f.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(Y){return d[Y]};let jt=null;function ie(Y,$){if(h=$.getViewerPose(l||o),g=$,h!==null){let dt=h.views;p!==null&&(t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y));let Pt=!1;dt.length!==F.cameras.length&&(F.cameras.length=0,Pt=!0);for(let C=0;C<dt.length;C++){let se=dt[C],Dt=null;if(p!==null)Dt=p.getViewport(se);else{let mt=u.getViewSubImage(f,se);Dt=mt.viewport,C===0&&(t.setRenderTargetTextures(y,mt.colorTexture,mt.depthStencilTexture),t.setRenderTarget(y))}let Rt=P[C];Rt===void 0&&(Rt=new xe,Rt.layers.enable(C),Rt.viewport=new Jt,P[C]=Rt),Rt.matrix.fromArray(se.transform.matrix),Rt.matrix.decompose(Rt.position,Rt.quaternion,Rt.scale),Rt.projectionMatrix.fromArray(se.projectionMatrix),Rt.projectionMatrixInverse.copy(Rt.projectionMatrix).invert(),Rt.viewport.set(Dt.x,Dt.y,Dt.width,Dt.height),C===0&&(F.matrix.copy(Rt.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Pt===!0&&F.cameras.push(Rt)}let Mt=s.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let C=u.getDepthInformation(dt[0]);C&&C.isValid&&C.texture&&m.init(C,s.renderState)}if(Mt&&Mt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let C=0;C<dt.length;C++){let se=dt[C].camera;if(se){let Dt=d[se];Dt||(Dt=new Es,d[se]=Dt);let Rt=u.getCameraImage(se);Dt.sourceTexture=Rt}}}}for(let dt=0;dt<w.length;dt++){let Pt=A[dt],Mt=w[dt];Pt!==null&&Mt!==void 0&&Mt.update(Pt,$,l||o)}jt&&jt(Y,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),g=null}let Xt=new Sh;Xt.setAnimationLoop(ie),this.setAnimationLoop=function(Y){jt=Y},this.dispose=function(){}}},jn=new Fe,ug=new Yt;function dg(i,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,sl(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,b,T,y){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,y)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),x(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?c(m,d,b,T):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===ve&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===ve&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let b=t.get(d),T=b.envMap,y=b.envMapRotation;T&&(m.envMap.value=T,jn.copy(y),jn.x*=-1,jn.y*=-1,jn.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(jn.y*=-1,jn.z*=-1),m.envMapRotation.value.setFromMatrix4(ug.makeRotationFromEuler(jn)),m.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,b,T){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*b,m.scale.value=T*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,b){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===ve&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function x(m,d){let b=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function fg(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,T){let y=T.program;n.uniformBlockBinding(b,y)}function l(b,T){let y=s[b.id];y===void 0&&(g(b),y=h(b),s[b.id]=y,b.addEventListener("dispose",m));let w=T.program;n.updateUBOMapping(b,w);let A=t.render.frame;r[b.id]!==A&&(f(b),r[b.id]=A)}function h(b){let T=u();b.__bindingPointIndex=T;let y=i.createBuffer(),w=b.__size,A=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,w,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,T,y),y}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){let T=s[b.id],y=b.uniforms,w=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let A=0,R=y.length;A<R;A++){let L=Array.isArray(y[A])?y[A]:[y[A]];for(let S=0,M=L.length;S<M;S++){let P=L[S];if(p(P,A,S,w)===!0){let F=P.__offset,V=Array.isArray(P.value)?P.value:[P.value],G=0;for(let q=0;q<V.length;q++){let W=V[q],et=x(W);typeof W=="number"||typeof W=="boolean"?(P.__data[0]=W,i.bufferSubData(i.UNIFORM_BUFFER,F+G,P.__data)):W.isMatrix3?(P.__data[0]=W.elements[0],P.__data[1]=W.elements[1],P.__data[2]=W.elements[2],P.__data[3]=0,P.__data[4]=W.elements[3],P.__data[5]=W.elements[4],P.__data[6]=W.elements[5],P.__data[7]=0,P.__data[8]=W.elements[6],P.__data[9]=W.elements[7],P.__data[10]=W.elements[8],P.__data[11]=0):(W.toArray(P.__data,G),G+=et.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(b,T,y,w){let A=b.value,R=T+"_"+y;if(w[R]===void 0)return typeof A=="number"||typeof A=="boolean"?w[R]=A:w[R]=A.clone(),!0;{let L=w[R];if(typeof A=="number"||typeof A=="boolean"){if(L!==A)return w[R]=A,!0}else if(L.equals(A)===!1)return L.copy(A),!0}return!1}function g(b){let T=b.uniforms,y=0,w=16;for(let R=0,L=T.length;R<L;R++){let S=Array.isArray(T[R])?T[R]:[T[R]];for(let M=0,P=S.length;M<P;M++){let F=S[M],V=Array.isArray(F.value)?F.value:[F.value];for(let G=0,q=V.length;G<q;G++){let W=V[G],et=x(W),k=y%w,rt=k%et.boundary,ct=k+rt;y+=rt,ct!==0&&w-ct<et.storage&&(y+=w-ct),F.__data=new Float32Array(et.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=y,y+=et.storage}}}let A=y%w;return A>0&&(y+=w-A),b.__size=y,b.__cache={},this}function x(b){let T={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(T.boundary=4,T.storage=4):b.isVector2?(T.boundary=8,T.storage=8):b.isVector3||b.isColor?(T.boundary=16,T.storage=12):b.isVector4?(T.boundary=16,T.storage=16):b.isMatrix3?(T.boundary=48,T.storage=48):b.isMatrix4?(T.boundary=64,T.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),T}function m(b){let T=b.target;T.removeEventListener("dispose",m);let y=o.indexOf(T.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function d(){for(let b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:c,update:l,dispose:d}}var na=class{constructor(t={}){let{canvas:e=Yc(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,d=null,b=[],T=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Mn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,w=!1;this._outputColorSpace=Ce;let A=0,R=0,L=null,S=-1,M=null,P=new Jt,F=new Jt,V=null,G=new Ct(0),q=0,W=e.width,et=e.height,k=1,rt=null,ct=null,St=new Jt(0,0,W,et),Bt=new Jt(0,0,W,et),jt=!1,ie=new Ni,Xt=!1,Y=!1,$=new Yt,dt=new I,Pt=new Jt,Mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ht=!1;function ye(){return L===null?k:1}let C=n;function se(v,U){return e.getContext(v,U)}try{let v={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",it,!1),e.addEventListener("webglcontextrestored",ut,!1),e.addEventListener("webglcontextcreationerror",K,!1),C===null){let U="webgl2";if(C=se(U,v),C===null)throw se(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(v){throw console.error("THREE.WebGLRenderer: "+v.message),v}let Dt,Rt,mt,re,gt,Ft,ge,he,E,_,O,X,J,H,yt,nt,_t,xt,j,lt,wt,vt,ot,Nt;function D(){Dt=new Pp(C),Dt.init(),vt=new lg(C,Dt),Rt=new Tp(C,Dt,t,vt),mt=new og(C,Dt),Rt.reversedDepthBuffer&&f&&mt.buffers.depth.setReversed(!0),re=new Up(C),gt=new Ym,Ft=new ag(C,Dt,mt,gt,Rt,vt,re),ge=new Ap(y),he=new Ip(y),E=new zu(C),ot=new Sp(C,E),_=new Lp(C,E,re,ot),O=new Fp(C,_,E,re),j=new Np(C,Rt,Ft),nt=new Ep(gt),X=new qm(y,ge,he,Dt,Rt,ot,nt),J=new dg(y,gt),H=new Jm,yt=new eg(Dt),xt=new Mp(y,ge,he,mt,O,p,c),_t=new sg(y,O,Rt),Nt=new fg(C,re,Rt,mt),lt=new bp(C,Dt,re),wt=new Dp(C,Dt,re),re.programs=X.programs,y.capabilities=Rt,y.extensions=Dt,y.properties=gt,y.renderLists=H,y.shadowMap=_t,y.state=mt,y.info=re}D();let tt=new Ml(y,C);this.xr=tt,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let v=Dt.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=Dt.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(v){v!==void 0&&(k=v,this.setSize(W,et,!1))},this.getSize=function(v){return v.set(W,et)},this.setSize=function(v,U,B=!0){if(tt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=v,et=U,e.width=Math.floor(v*k),e.height=Math.floor(U*k),B===!0&&(e.style.width=v+"px",e.style.height=U+"px"),this.setViewport(0,0,v,U)},this.getDrawingBufferSize=function(v){return v.set(W*k,et*k).floor()},this.setDrawingBufferSize=function(v,U,B){W=v,et=U,k=B,e.width=Math.floor(v*B),e.height=Math.floor(U*B),this.setViewport(0,0,v,U)},this.getCurrentViewport=function(v){return v.copy(P)},this.getViewport=function(v){return v.copy(St)},this.setViewport=function(v,U,B,z){v.isVector4?St.set(v.x,v.y,v.z,v.w):St.set(v,U,B,z),mt.viewport(P.copy(St).multiplyScalar(k).round())},this.getScissor=function(v){return v.copy(Bt)},this.setScissor=function(v,U,B,z){v.isVector4?Bt.set(v.x,v.y,v.z,v.w):Bt.set(v,U,B,z),mt.scissor(F.copy(Bt).multiplyScalar(k).round())},this.getScissorTest=function(){return jt},this.setScissorTest=function(v){mt.setScissorTest(jt=v)},this.setOpaqueSort=function(v){rt=v},this.setTransparentSort=function(v){ct=v},this.getClearColor=function(v){return v.copy(xt.getClearColor())},this.setClearColor=function(){xt.setClearColor(...arguments)},this.getClearAlpha=function(){return xt.getClearAlpha()},this.setClearAlpha=function(){xt.setClearAlpha(...arguments)},this.clear=function(v=!0,U=!0,B=!0){let z=0;if(v){let N=!1;if(L!==null){let Q=L.texture.format;N=Q===bo||Q===So||Q===Mo}if(N){let Q=L.texture.type,at=Q===Ke||Q===Nn||Q===ki||Q===Gi||Q===xo||Q===vo,ft=xt.getClearColor(),ht=xt.getClearAlpha(),At=ft.r,It=ft.g,bt=ft.b;at?(g[0]=At,g[1]=It,g[2]=bt,g[3]=ht,C.clearBufferuiv(C.COLOR,0,g)):(x[0]=At,x[1]=It,x[2]=bt,x[3]=ht,C.clearBufferiv(C.COLOR,0,x))}else z|=C.COLOR_BUFFER_BIT}U&&(z|=C.DEPTH_BUFFER_BIT),B&&(z|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",it,!1),e.removeEventListener("webglcontextrestored",ut,!1),e.removeEventListener("webglcontextcreationerror",K,!1),xt.dispose(),H.dispose(),yt.dispose(),gt.dispose(),ge.dispose(),he.dispose(),O.dispose(),ot.dispose(),Nt.dispose(),X.dispose(),tt.dispose(),tt.removeEventListener("sessionstart",je),tt.removeEventListener("sessionend",bl),Fn.stop()};function it(v){v.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function ut(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let v=re.autoReset,U=_t.enabled,B=_t.autoUpdate,z=_t.needsUpdate,N=_t.type;D(),re.autoReset=v,_t.enabled=U,_t.autoUpdate=B,_t.needsUpdate=z,_t.type=N}function K(v){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function Z(v){let U=v.target;U.removeEventListener("dispose",Z),pt(U)}function pt(v){Lt(v),gt.remove(v)}function Lt(v){let U=gt.get(v).programs;U!==void 0&&(U.forEach(function(B){X.releaseProgram(B)}),v.isShaderMaterial&&X.releaseShaderCache(v))}this.renderBufferDirect=function(v,U,B,z,N,Q){U===null&&(U=Mt);let at=N.isMesh&&N.matrixWorld.determinant()<0,ft=Rh(v,U,B,z,N);mt.setMaterial(z,at);let ht=B.index,At=1;if(z.wireframe===!0){if(ht=_.getWireframeAttribute(B),ht===void 0)return;At=2}let It=B.drawRange,bt=B.attributes.position,Vt=It.start*At,Kt=(It.start+It.count)*At;Q!==null&&(Vt=Math.max(Vt,Q.start*At),Kt=Math.min(Kt,(Q.start+Q.count)*At)),ht!==null?(Vt=Math.max(Vt,0),Kt=Math.min(Kt,ht.count)):bt!=null&&(Vt=Math.max(Vt,0),Kt=Math.min(Kt,bt.count));let ce=Kt-Vt;if(ce<0||ce===1/0)return;ot.setup(N,z,ft,B,ht);let ee,Qt=lt;if(ht!==null&&(ee=E.get(ht),Qt=wt,Qt.setIndex(ee)),N.isMesh)z.wireframe===!0?(mt.setLineWidth(z.wireframeLinewidth*ye()),Qt.setMode(C.LINES)):Qt.setMode(C.TRIANGLES);else if(N.isLine){let Et=z.linewidth;Et===void 0&&(Et=1),mt.setLineWidth(Et*ye()),N.isLineSegments?Qt.setMode(C.LINES):N.isLineLoop?Qt.setMode(C.LINE_LOOP):Qt.setMode(C.LINE_STRIP)}else N.isPoints?Qt.setMode(C.POINTS):N.isSprite&&Qt.setMode(C.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)wi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Qt.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Dt.get("WEBGL_multi_draw"))Qt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let Et=N._multiDrawStarts,oe=N._multiDrawCounts,Wt=N._multiDrawCount,Pe=ht?E.get(ht).bytesPerElement:1,ni=gt.get(z).currentProgram.getUniforms();for(let Le=0;Le<Wt;Le++)ni.setValue(C,"_gl_DrawID",Le),Qt.render(Et[Le]/Pe,oe[Le])}else if(N.isInstancedMesh)Qt.renderInstances(Vt,ce,N.count);else if(B.isInstancedBufferGeometry){let Et=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,oe=Math.min(B.instanceCount,Et);Qt.renderInstances(Vt,ce,oe)}else Qt.render(Vt,ce)};function te(v,U,B){v.transparent===!0&&v.side===Ge&&v.forceSinglePass===!1?(v.side=ve,v.needsUpdate=!0,er(v,U,B),v.side=_n,v.needsUpdate=!0,er(v,U,B),v.side=Ge):er(v,U,B)}this.compile=function(v,U,B=null){B===null&&(B=v),d=yt.get(B),d.init(U),T.push(d),B.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(d.pushLight(N),N.castShadow&&d.pushShadow(N))}),v!==B&&v.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(d.pushLight(N),N.castShadow&&d.pushShadow(N))}),d.setupLights();let z=new Set;return v.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let Q=N.material;if(Q)if(Array.isArray(Q))for(let at=0;at<Q.length;at++){let ft=Q[at];te(ft,B,N),z.add(ft)}else te(Q,B,N),z.add(Q)}),d=T.pop(),z},this.compileAsync=function(v,U,B=null){let z=this.compile(v,U,B);return new Promise(N=>{function Q(){if(z.forEach(function(at){gt.get(at).currentProgram.isReady()&&z.delete(at)}),z.size===0){N(v);return}setTimeout(Q,10)}Dt.get("KHR_parallel_shader_compile")!==null?Q():setTimeout(Q,10)})};let qt=null;function ln(v){qt&&qt(v)}function je(){Fn.stop()}function bl(){Fn.start()}let Fn=new Sh;Fn.setAnimationLoop(ln),typeof self<"u"&&Fn.setContext(self),this.setAnimationLoop=function(v){qt=v,tt.setAnimationLoop(v),v===null?Fn.stop():Fn.start()},tt.addEventListener("sessionstart",je),tt.addEventListener("sessionend",bl),this.render=function(v,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),tt.enabled===!0&&tt.isPresenting===!0&&(tt.cameraAutoUpdate===!0&&tt.updateCamera(U),U=tt.getCamera()),v.isScene===!0&&v.onBeforeRender(y,v,U,L),d=yt.get(v,T.length),d.init(U),T.push(d),$.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),ie.setFromProjectionMatrix($,Je,U.reversedDepth),Y=this.localClippingEnabled,Xt=nt.init(this.clippingPlanes,Y),m=H.get(v,b.length),m.init(),b.push(m),tt.enabled===!0&&tt.isPresenting===!0){let Q=y.xr.getDepthSensingMesh();Q!==null&&sa(Q,U,-1/0,y.sortObjects)}sa(v,U,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(rt,ct),Ht=tt.enabled===!1||tt.isPresenting===!1||tt.hasDepthSensing()===!1,Ht&&xt.addToRenderList(m,v),this.info.render.frame++,Xt===!0&&nt.beginShadows();let B=d.state.shadowsArray;_t.render(B,v,U),Xt===!0&&nt.endShadows(),this.info.autoReset===!0&&this.info.reset();let z=m.opaque,N=m.transmissive;if(d.setupLights(),U.isArrayCamera){let Q=U.cameras;if(N.length>0)for(let at=0,ft=Q.length;at<ft;at++){let ht=Q[at];El(z,N,v,ht)}Ht&&xt.render(v);for(let at=0,ft=Q.length;at<ft;at++){let ht=Q[at];Tl(m,v,ht,ht.viewport)}}else N.length>0&&El(z,N,v,U),Ht&&xt.render(v),Tl(m,v,U);L!==null&&R===0&&(Ft.updateMultisampleRenderTarget(L),Ft.updateRenderTargetMipmap(L)),v.isScene===!0&&v.onAfterRender(y,v,U),ot.resetDefaultState(),S=-1,M=null,T.pop(),T.length>0?(d=T[T.length-1],Xt===!0&&nt.setGlobalState(y.clippingPlanes,d.state.camera)):d=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function sa(v,U,B,z){if(v.visible===!1)return;if(v.layers.test(U.layers)){if(v.isGroup)B=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(U);else if(v.isLight)d.pushLight(v),v.castShadow&&d.pushShadow(v);else if(v.isSprite){if(!v.frustumCulled||ie.intersectsSprite(v)){z&&Pt.setFromMatrixPosition(v.matrixWorld).applyMatrix4($);let at=O.update(v),ft=v.material;ft.visible&&m.push(v,at,ft,B,Pt.z,null)}}else if((v.isMesh||v.isLine||v.isPoints)&&(!v.frustumCulled||ie.intersectsObject(v))){let at=O.update(v),ft=v.material;if(z&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),Pt.copy(v.boundingSphere.center)):(at.boundingSphere===null&&at.computeBoundingSphere(),Pt.copy(at.boundingSphere.center)),Pt.applyMatrix4(v.matrixWorld).applyMatrix4($)),Array.isArray(ft)){let ht=at.groups;for(let At=0,It=ht.length;At<It;At++){let bt=ht[At],Vt=ft[bt.materialIndex];Vt&&Vt.visible&&m.push(v,at,Vt,B,Pt.z,bt)}}else ft.visible&&m.push(v,at,ft,B,Pt.z,null)}}let Q=v.children;for(let at=0,ft=Q.length;at<ft;at++)sa(Q[at],U,B,z)}function Tl(v,U,B,z){let N=v.opaque,Q=v.transmissive,at=v.transparent;d.setupLightsView(B),Xt===!0&&nt.setGlobalState(y.clippingPlanes,B),z&&mt.viewport(P.copy(z)),N.length>0&&tr(N,U,B),Q.length>0&&tr(Q,U,B),at.length>0&&tr(at,U,B),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function El(v,U,B,z){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[z.id]===void 0&&(d.state.transmissionRenderTarget[z.id]=new nn(1,1,{generateMipmaps:!0,type:Dt.has("EXT_color_buffer_half_float")||Dt.has("EXT_color_buffer_float")?Hi:Ke,minFilter:Un,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Gt.workingColorSpace}));let Q=d.state.transmissionRenderTarget[z.id],at=z.viewport||P;Q.setSize(at.z*y.transmissionResolutionScale,at.w*y.transmissionResolutionScale);let ft=y.getRenderTarget(),ht=y.getActiveCubeFace(),At=y.getActiveMipmapLevel();y.setRenderTarget(Q),y.getClearColor(G),q=y.getClearAlpha(),q<1&&y.setClearColor(16777215,.5),y.clear(),Ht&&xt.render(B);let It=y.toneMapping;y.toneMapping=Mn;let bt=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),d.setupLightsView(z),Xt===!0&&nt.setGlobalState(y.clippingPlanes,z),tr(v,B,z),Ft.updateMultisampleRenderTarget(Q),Ft.updateRenderTargetMipmap(Q),Dt.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let Kt=0,ce=U.length;Kt<ce;Kt++){let ee=U[Kt],Qt=ee.object,Et=ee.geometry,oe=ee.material,Wt=ee.group;if(oe.side===Ge&&Qt.layers.test(z.layers)){let Pe=oe.side;oe.side=ve,oe.needsUpdate=!0,Al(Qt,B,z,Et,oe,Wt),oe.side=Pe,oe.needsUpdate=!0,Vt=!0}}Vt===!0&&(Ft.updateMultisampleRenderTarget(Q),Ft.updateRenderTargetMipmap(Q))}y.setRenderTarget(ft,ht,At),y.setClearColor(G,q),bt!==void 0&&(z.viewport=bt),y.toneMapping=It}function tr(v,U,B){let z=U.isScene===!0?U.overrideMaterial:null;for(let N=0,Q=v.length;N<Q;N++){let at=v[N],ft=at.object,ht=at.geometry,At=at.group,It=at.material;It.allowOverride===!0&&z!==null&&(It=z),ft.layers.test(B.layers)&&Al(ft,U,B,ht,It,At)}}function Al(v,U,B,z,N,Q){v.onBeforeRender(y,U,B,z,N,Q),v.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),N.onBeforeRender(y,U,B,z,v,Q),N.transparent===!0&&N.side===Ge&&N.forceSinglePass===!1?(N.side=ve,N.needsUpdate=!0,y.renderBufferDirect(B,U,z,N,v,Q),N.side=_n,N.needsUpdate=!0,y.renderBufferDirect(B,U,z,N,v,Q),N.side=Ge):y.renderBufferDirect(B,U,z,N,v,Q),v.onAfterRender(y,U,B,z,N,Q)}function er(v,U,B){U.isScene!==!0&&(U=Mt);let z=gt.get(v),N=d.state.lights,Q=d.state.shadowsArray,at=N.state.version,ft=X.getParameters(v,N.state,Q,U,B),ht=X.getProgramCacheKey(ft),At=z.programs;z.environment=v.isMeshStandardMaterial?U.environment:null,z.fog=U.fog,z.envMap=(v.isMeshStandardMaterial?he:ge).get(v.envMap||z.environment),z.envMapRotation=z.environment!==null&&v.envMap===null?U.environmentRotation:v.envMapRotation,At===void 0&&(v.addEventListener("dispose",Z),At=new Map,z.programs=At);let It=At.get(ht);if(It!==void 0){if(z.currentProgram===It&&z.lightsStateVersion===at)return Cl(v,ft),It}else ft.uniforms=X.getUniforms(v),v.onBeforeCompile(ft,y),It=X.acquireProgram(ft,ht),At.set(ht,It),z.uniforms=ft.uniforms;let bt=z.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(bt.clippingPlanes=nt.uniform),Cl(v,ft),z.needsLights=Ph(v),z.lightsStateVersion=at,z.needsLights&&(bt.ambientLightColor.value=N.state.ambient,bt.lightProbe.value=N.state.probe,bt.directionalLights.value=N.state.directional,bt.directionalLightShadows.value=N.state.directionalShadow,bt.spotLights.value=N.state.spot,bt.spotLightShadows.value=N.state.spotShadow,bt.rectAreaLights.value=N.state.rectArea,bt.ltc_1.value=N.state.rectAreaLTC1,bt.ltc_2.value=N.state.rectAreaLTC2,bt.pointLights.value=N.state.point,bt.pointLightShadows.value=N.state.pointShadow,bt.hemisphereLights.value=N.state.hemi,bt.directionalShadowMap.value=N.state.directionalShadowMap,bt.directionalShadowMatrix.value=N.state.directionalShadowMatrix,bt.spotShadowMap.value=N.state.spotShadowMap,bt.spotLightMatrix.value=N.state.spotLightMatrix,bt.spotLightMap.value=N.state.spotLightMap,bt.pointShadowMap.value=N.state.pointShadowMap,bt.pointShadowMatrix.value=N.state.pointShadowMatrix),z.currentProgram=It,z.uniformsList=null,It}function wl(v){if(v.uniformsList===null){let U=v.currentProgram.getUniforms();v.uniformsList=Yi.seqWithValue(U.seq,v.uniforms)}return v.uniformsList}function Cl(v,U){let B=gt.get(v);B.outputColorSpace=U.outputColorSpace,B.batching=U.batching,B.batchingColor=U.batchingColor,B.instancing=U.instancing,B.instancingColor=U.instancingColor,B.instancingMorph=U.instancingMorph,B.skinning=U.skinning,B.morphTargets=U.morphTargets,B.morphNormals=U.morphNormals,B.morphColors=U.morphColors,B.morphTargetsCount=U.morphTargetsCount,B.numClippingPlanes=U.numClippingPlanes,B.numIntersection=U.numClipIntersection,B.vertexAlphas=U.vertexAlphas,B.vertexTangents=U.vertexTangents,B.toneMapping=U.toneMapping}function Rh(v,U,B,z,N){U.isScene!==!0&&(U=Mt),Ft.resetTextureUnits();let Q=U.fog,at=z.isMeshStandardMaterial?U.environment:null,ft=L===null?y.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Wn,ht=(z.isMeshStandardMaterial?he:ge).get(z.envMap||at),At=z.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,It=!!B.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),bt=!!B.morphAttributes.position,Vt=!!B.morphAttributes.normal,Kt=!!B.morphAttributes.color,ce=Mn;z.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(ce=y.toneMapping);let ee=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,Qt=ee!==void 0?ee.length:0,Et=gt.get(z),oe=d.state.lights;if(Xt===!0&&(Y===!0||v!==M)){let Ae=v===M&&z.id===S;nt.setState(z,v,Ae)}let Wt=!1;z.version===Et.__version?(Et.needsLights&&Et.lightsStateVersion!==oe.state.version||Et.outputColorSpace!==ft||N.isBatchedMesh&&Et.batching===!1||!N.isBatchedMesh&&Et.batching===!0||N.isBatchedMesh&&Et.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Et.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Et.instancing===!1||!N.isInstancedMesh&&Et.instancing===!0||N.isSkinnedMesh&&Et.skinning===!1||!N.isSkinnedMesh&&Et.skinning===!0||N.isInstancedMesh&&Et.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Et.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Et.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Et.instancingMorph===!1&&N.morphTexture!==null||Et.envMap!==ht||z.fog===!0&&Et.fog!==Q||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==nt.numPlanes||Et.numIntersection!==nt.numIntersection)||Et.vertexAlphas!==At||Et.vertexTangents!==It||Et.morphTargets!==bt||Et.morphNormals!==Vt||Et.morphColors!==Kt||Et.toneMapping!==ce||Et.morphTargetsCount!==Qt)&&(Wt=!0):(Wt=!0,Et.__version=z.version);let Pe=Et.currentProgram;Wt===!0&&(Pe=er(z,U,N));let ni=!1,Le=!1,Ji=!1,ae=Pe.getUniforms(),Ve=Et.uniforms;if(mt.useProgram(Pe.program)&&(ni=!0,Le=!0,Ji=!0),z.id!==S&&(S=z.id,Le=!0),ni||M!==v){mt.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),ae.setValue(C,"projectionMatrix",v.projectionMatrix),ae.setValue(C,"viewMatrix",v.matrixWorldInverse);let Re=ae.map.cameraPosition;Re!==void 0&&Re.setValue(C,dt.setFromMatrixPosition(v.matrixWorld)),Rt.logarithmicDepthBuffer&&ae.setValue(C,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&ae.setValue(C,"isOrthographic",v.isOrthographicCamera===!0),M!==v&&(M=v,Le=!0,Ji=!0)}if(N.isSkinnedMesh){ae.setOptional(C,N,"bindMatrix"),ae.setOptional(C,N,"bindMatrixInverse");let Ae=N.skeleton;Ae&&(Ae.boneTexture===null&&Ae.computeBoneTexture(),ae.setValue(C,"boneTexture",Ae.boneTexture,Ft))}N.isBatchedMesh&&(ae.setOptional(C,N,"batchingTexture"),ae.setValue(C,"batchingTexture",N._matricesTexture,Ft),ae.setOptional(C,N,"batchingIdTexture"),ae.setValue(C,"batchingIdTexture",N._indirectTexture,Ft),ae.setOptional(C,N,"batchingColorTexture"),N._colorsTexture!==null&&ae.setValue(C,"batchingColorTexture",N._colorsTexture,Ft));let ke=B.morphAttributes;if((ke.position!==void 0||ke.normal!==void 0||ke.color!==void 0)&&j.update(N,B,Pe),(Le||Et.receiveShadow!==N.receiveShadow)&&(Et.receiveShadow=N.receiveShadow,ae.setValue(C,"receiveShadow",N.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(Ve.envMap.value=ht,Ve.flipEnvMap.value=ht.isCubeTexture&&ht.isRenderTargetTexture===!1?-1:1),z.isMeshStandardMaterial&&z.envMap===null&&U.environment!==null&&(Ve.envMapIntensity.value=U.environmentIntensity),Le&&(ae.setValue(C,"toneMappingExposure",y.toneMappingExposure),Et.needsLights&&Ih(Ve,Ji),Q&&z.fog===!0&&J.refreshFogUniforms(Ve,Q),J.refreshMaterialUniforms(Ve,z,k,et,d.state.transmissionRenderTarget[v.id]),Yi.upload(C,wl(Et),Ve,Ft)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Yi.upload(C,wl(Et),Ve,Ft),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&ae.setValue(C,"center",N.center),ae.setValue(C,"modelViewMatrix",N.modelViewMatrix),ae.setValue(C,"normalMatrix",N.normalMatrix),ae.setValue(C,"modelMatrix",N.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){let Ae=z.uniformsGroups;for(let Re=0,ra=Ae.length;Re<ra;Re++){let On=Ae[Re];Nt.update(On,Pe),Nt.bind(On,Pe)}}return Pe}function Ih(v,U){v.ambientLightColor.needsUpdate=U,v.lightProbe.needsUpdate=U,v.directionalLights.needsUpdate=U,v.directionalLightShadows.needsUpdate=U,v.pointLights.needsUpdate=U,v.pointLightShadows.needsUpdate=U,v.spotLights.needsUpdate=U,v.spotLightShadows.needsUpdate=U,v.rectAreaLights.needsUpdate=U,v.hemisphereLights.needsUpdate=U}function Ph(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(v,U,B){let z=gt.get(v);z.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),gt.get(v.texture).__webglTexture=U,gt.get(v.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:B,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,U){let B=gt.get(v);B.__webglFramebuffer=U,B.__useDefaultFramebuffer=U===void 0};let Lh=C.createFramebuffer();this.setRenderTarget=function(v,U=0,B=0){L=v,A=U,R=B;let z=!0,N=null,Q=!1,at=!1;if(v){let ht=gt.get(v);if(ht.__useDefaultFramebuffer!==void 0)mt.bindFramebuffer(C.FRAMEBUFFER,null),z=!1;else if(ht.__webglFramebuffer===void 0)Ft.setupRenderTarget(v);else if(ht.__hasExternalTextures)Ft.rebindTextures(v,gt.get(v.texture).__webglTexture,gt.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let bt=v.depthTexture;if(ht.__boundDepthTexture!==bt){if(bt!==null&&gt.has(bt)&&(v.width!==bt.image.width||v.height!==bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ft.setupDepthRenderbuffer(v)}}let At=v.texture;(At.isData3DTexture||At.isDataArrayTexture||At.isCompressedArrayTexture)&&(at=!0);let It=gt.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(It[U])?N=It[U][B]:N=It[U],Q=!0):v.samples>0&&Ft.useMultisampledRTT(v)===!1?N=gt.get(v).__webglMultisampledFramebuffer:Array.isArray(It)?N=It[B]:N=It,P.copy(v.viewport),F.copy(v.scissor),V=v.scissorTest}else P.copy(St).multiplyScalar(k).floor(),F.copy(Bt).multiplyScalar(k).floor(),V=jt;if(B!==0&&(N=Lh),mt.bindFramebuffer(C.FRAMEBUFFER,N)&&z&&mt.drawBuffers(v,N),mt.viewport(P),mt.scissor(F),mt.setScissorTest(V),Q){let ht=gt.get(v.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+U,ht.__webglTexture,B)}else if(at){let ht=U;for(let At=0;At<v.textures.length;At++){let It=gt.get(v.textures[At]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+At,It.__webglTexture,B,ht)}}else if(v!==null&&B!==0){let ht=gt.get(v.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,ht.__webglTexture,B)}S=-1},this.readRenderTargetPixels=function(v,U,B,z,N,Q,at,ft=0){if(!(v&&v.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ht=gt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&at!==void 0&&(ht=ht[at]),ht){mt.bindFramebuffer(C.FRAMEBUFFER,ht);try{let At=v.textures[ft],It=At.format,bt=At.type;if(!Rt.textureFormatReadable(It)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Rt.textureTypeReadable(bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=v.width-z&&B>=0&&B<=v.height-N&&(v.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+ft),C.readPixels(U,B,z,N,vt.convert(It),vt.convert(bt),Q))}finally{let At=L!==null?gt.get(L).__webglFramebuffer:null;mt.bindFramebuffer(C.FRAMEBUFFER,At)}}},this.readRenderTargetPixelsAsync=async function(v,U,B,z,N,Q,at,ft=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ht=gt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&at!==void 0&&(ht=ht[at]),ht)if(U>=0&&U<=v.width-z&&B>=0&&B<=v.height-N){mt.bindFramebuffer(C.FRAMEBUFFER,ht);let At=v.textures[ft],It=At.format,bt=At.type;if(!Rt.textureFormatReadable(It))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Rt.textureTypeReadable(bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Vt=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Vt),C.bufferData(C.PIXEL_PACK_BUFFER,Q.byteLength,C.STREAM_READ),v.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+ft),C.readPixels(U,B,z,N,vt.convert(It),vt.convert(bt),0);let Kt=L!==null?gt.get(L).__webglFramebuffer:null;mt.bindFramebuffer(C.FRAMEBUFFER,Kt);let ce=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Zc(C,ce,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Vt),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,Q),C.deleteBuffer(Vt),C.deleteSync(ce),Q}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,U=null,B=0){let z=Math.pow(2,-B),N=Math.floor(v.image.width*z),Q=Math.floor(v.image.height*z),at=U!==null?U.x:0,ft=U!==null?U.y:0;Ft.setTexture2D(v,0),C.copyTexSubImage2D(C.TEXTURE_2D,B,0,0,at,ft,N,Q),mt.unbindTexture()};let Dh=C.createFramebuffer(),Uh=C.createFramebuffer();this.copyTextureToTexture=function(v,U,B=null,z=null,N=0,Q=null){Q===null&&(N!==0?(wi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Q=N,N=0):Q=0);let at,ft,ht,At,It,bt,Vt,Kt,ce,ee=v.isCompressedTexture?v.mipmaps[Q]:v.image;if(B!==null)at=B.max.x-B.min.x,ft=B.max.y-B.min.y,ht=B.isBox3?B.max.z-B.min.z:1,At=B.min.x,It=B.min.y,bt=B.isBox3?B.min.z:0;else{let ke=Math.pow(2,-N);at=Math.floor(ee.width*ke),ft=Math.floor(ee.height*ke),v.isDataArrayTexture?ht=ee.depth:v.isData3DTexture?ht=Math.floor(ee.depth*ke):ht=1,At=0,It=0,bt=0}z!==null?(Vt=z.x,Kt=z.y,ce=z.z):(Vt=0,Kt=0,ce=0);let Qt=vt.convert(U.format),Et=vt.convert(U.type),oe;U.isData3DTexture?(Ft.setTexture3D(U,0),oe=C.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Ft.setTexture2DArray(U,0),oe=C.TEXTURE_2D_ARRAY):(Ft.setTexture2D(U,0),oe=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,U.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,U.unpackAlignment);let Wt=C.getParameter(C.UNPACK_ROW_LENGTH),Pe=C.getParameter(C.UNPACK_IMAGE_HEIGHT),ni=C.getParameter(C.UNPACK_SKIP_PIXELS),Le=C.getParameter(C.UNPACK_SKIP_ROWS),Ji=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,ee.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,ee.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,At),C.pixelStorei(C.UNPACK_SKIP_ROWS,It),C.pixelStorei(C.UNPACK_SKIP_IMAGES,bt);let ae=v.isDataArrayTexture||v.isData3DTexture,Ve=U.isDataArrayTexture||U.isData3DTexture;if(v.isDepthTexture){let ke=gt.get(v),Ae=gt.get(U),Re=gt.get(ke.__renderTarget),ra=gt.get(Ae.__renderTarget);mt.bindFramebuffer(C.READ_FRAMEBUFFER,Re.__webglFramebuffer),mt.bindFramebuffer(C.DRAW_FRAMEBUFFER,ra.__webglFramebuffer);for(let On=0;On<ht;On++)ae&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,gt.get(v).__webglTexture,N,bt+On),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,gt.get(U).__webglTexture,Q,ce+On)),C.blitFramebuffer(At,It,at,ft,Vt,Kt,at,ft,C.DEPTH_BUFFER_BIT,C.NEAREST);mt.bindFramebuffer(C.READ_FRAMEBUFFER,null),mt.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(N!==0||v.isRenderTargetTexture||gt.has(v)){let ke=gt.get(v),Ae=gt.get(U);mt.bindFramebuffer(C.READ_FRAMEBUFFER,Dh),mt.bindFramebuffer(C.DRAW_FRAMEBUFFER,Uh);for(let Re=0;Re<ht;Re++)ae?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ke.__webglTexture,N,bt+Re):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,ke.__webglTexture,N),Ve?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ae.__webglTexture,Q,ce+Re):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Ae.__webglTexture,Q),N!==0?C.blitFramebuffer(At,It,at,ft,Vt,Kt,at,ft,C.COLOR_BUFFER_BIT,C.NEAREST):Ve?C.copyTexSubImage3D(oe,Q,Vt,Kt,ce+Re,At,It,at,ft):C.copyTexSubImage2D(oe,Q,Vt,Kt,At,It,at,ft);mt.bindFramebuffer(C.READ_FRAMEBUFFER,null),mt.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else Ve?v.isDataTexture||v.isData3DTexture?C.texSubImage3D(oe,Q,Vt,Kt,ce,at,ft,ht,Qt,Et,ee.data):U.isCompressedArrayTexture?C.compressedTexSubImage3D(oe,Q,Vt,Kt,ce,at,ft,ht,Qt,ee.data):C.texSubImage3D(oe,Q,Vt,Kt,ce,at,ft,ht,Qt,Et,ee):v.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,Q,Vt,Kt,at,ft,Qt,Et,ee.data):v.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,Q,Vt,Kt,ee.width,ee.height,Qt,ee.data):C.texSubImage2D(C.TEXTURE_2D,Q,Vt,Kt,at,ft,Qt,Et,ee);C.pixelStorei(C.UNPACK_ROW_LENGTH,Wt),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Pe),C.pixelStorei(C.UNPACK_SKIP_PIXELS,ni),C.pixelStorei(C.UNPACK_SKIP_ROWS,Le),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Ji),Q===0&&U.generateMipmaps&&C.generateMipmap(oe),mt.unbindTexture()},this.initRenderTarget=function(v){gt.get(v).__webglFramebuffer===void 0&&Ft.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?Ft.setTextureCube(v,0):v.isData3DTexture?Ft.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?Ft.setTexture2DArray(v,0):Ft.setTexture2D(v,0),mt.unbindTexture()},this.resetState=function(){A=0,R=0,L=null,mt.reset(),ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Je}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Gt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Gt._getUnpackColorSpace()}};function Ch(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new le,l=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p])}if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(e){let h=0,u=[];for(let f=0;f<i.length;++f){let p=i[f].index;for(let g=0;g<p.count;++g)u.push(p.getX(g)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=wh(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let p=[];for(let x=0;x<o[h].length;++x)p.push(o[h][x][f]);let g=wh(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function wh(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new fe(o,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let f=0,p=h.count;f<p;f++)for(let g=0;g<e;g++){let x=h.getComponent(f,g);a.setComponent(f+u,g,x)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}return Vh(pg);})();

// Poly Haven, Metal Plate 02 (CC0)
var impulsoMetal="data:image/jpeg;base64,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";
