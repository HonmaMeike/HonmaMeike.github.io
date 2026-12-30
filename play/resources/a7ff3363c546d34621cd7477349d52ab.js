
      (()=>{var Pf=Object.defineProperty;var Lf=(n,t,e)=>t in n?Pf(n,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[t]=e;var Ln=(n,t,e)=>Lf(n,typeof t!="symbol"?t+"":t,e);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Kc=0,sl=1,jc=2;var Zs=1,th=2,hs=3,pi=0,qe=1,xn=2,Ri=0,us=1,rl=2,al=3,ol=4,eh=5;var Ci=100,nh=101,ih=102,sh=103,rh=104,ah=200,oh=201,lh=202,ch=203,ll=204,cl=205,hh=206,uh=207,fh=208,dh=209,ph=210,mh=211,gh=212,xh=213,_h=214,Hr=0,Vr=1,Gr=2,ns=3,Wr=4,Xr=5,qr=6,Zr=7,hl=0,vh=1,yh=2,On=0,ul=1,fl=2,dl=3,pl=4,ml=5,gl=6,xl=7;var _l=300,Ii=301,fs=302,ya=303,Ma=304,$r=1e3,Nn=1001,Yr=1002,Le=1003,Mh=1004;var $s=1005;var Xe=1006,ba=1007;var Qn=1008;var en=1009,vl=1010,yl=1011,ds=1012,Sa=1013,Tn=1014,An=1015,En=1016,wa=1017,Ta=1018,Pi=1020,Ml=35902,bl=35899,Sl=1021,wl=1022,Rn=1023,$n=1026,Jn=1027,Tl=1028,Aa=1029,mi=1030,Ea=1031;var Ra=1033,Ys=33776,Qs=33777,Js=33778,Ks=33779,Ca=35840,Ia=35841,Pa=35842,La=35843,Da=36196,Na=37492,Ua=37496,Fa=37488,Oa=37489,js=37490,Ba=37491,za=37808,ka=37809,Ha=37810,Va=37811,Ga=37812,Wa=37813,Xa=37814,qa=37815,Za=37816,$a=37817,Ya=37818,Qa=37819,Ja=37820,Ka=37821,ja=36492,to=36494,eo=36495,no=36283,io=36284,tr=36285,so=36286;var Is=2300,Qr=2301,zr=2302,Ko=2303,jo=2400,tl=2401,el=2402;var bh=3200;var Al=0,Sh=1,Kn="",Ue="srgb",Ps="srgb-linear",Ls="linear",ie="srgb";var kr=7680;var wh=519,Th=512,Ah=513,Eh=514,El=515,Rh=516,Ch=517,Rl=518,Cl=519,Ih=35044;var Il="300 es",un=2e3,Ds=2001;function Df(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Nf(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ns(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ph(){let n=Ns("canvas");return n.style.display="block",n}var Pc={},is=null;function Pl(...n){let t="THREE."+n.shift();is?is("log",t,...n):console.log(t,...n)}function Lh(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ut(...n){n=Lh(n);let t="THREE."+n.shift();if(is)is("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Ft(...n){n=Lh(n);let t="THREE."+n.shift();if(is)is("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Cs(...n){let t=n.join(" ");t in Pc||(Pc[t]=!0,Ut(...n))}function Dh(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Nh={[Hr]:Hr,[Gr]:qr,[Wr]:Wr,[ns]:Xr,[Vr]:Vr,[qr]:Gr,[Zr]:Zr,[Xr]:ns},Fn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},He=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Po=Math.PI/180,Jr=180/Math.PI;function er(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(He[n&255]+He[n>>8&255]+He[n>>16&255]+He[n>>24&255]+"-"+He[t&255]+He[t>>8&255]+"-"+He[t>>16&15|64]+He[t>>24&255]+"-"+He[e&63|128]+He[e>>8&255]+"-"+He[e>>16&255]+He[e>>24&255]+He[i&255]+He[i>>8&255]+He[i>>16&255]+He[i>>24&255]).toLowerCase()}function Qt(n,t,e){return Math.max(t,Math.min(e,n))}function Uf(n,t){return(n%t+t)%t}function Lo(n,t,e){return(1-e)*n+e*t}function Uh(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Ll(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ff(n,t){if(t.constructor===Float32Array)return n;let e=Ll(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Of(n,t){if(t.constructor===Float32Array)return n;let e=Ll(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Ol=class Ol{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Qt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ol.prototype.isVector2=!0;var jt=Ol,Me=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,l){let c=i[s+0],o=i[s+1],h=i[s+2],f=i[s+3],u=r[a+0],m=r[a+1],g=r[a+2],M=r[a+3];if(f!==M||c!==u||o!==m||h!==g){let d=c*u+o*m+h*g+f*M;d<0&&(u=-u,m=-m,g=-g,M=-M,d=-d);let p=1-l;if(d<.9995){let y=Math.acos(d),T=Math.sin(y);p=Math.sin(p*y)/T,l=Math.sin(l*y)/T,c=c*p+u*l,o=o*p+m*l,h=h*p+g*l,f=f*p+M*l}else{c=c*p+u*l,o=o*p+m*l,h=h*p+g*l,f=f*p+M*l;let y=1/Math.sqrt(c*c+o*o+h*h+f*f);c*=y,o*=y,h*=y,f*=y}}t[e]=c,t[e+1]=o,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,a){let l=i[s],c=i[s+1],o=i[s+2],h=i[s+3],f=r[a],u=r[a+1],m=r[a+2],g=r[a+3];return t[e]=l*g+h*f+c*m-o*u,t[e+1]=c*g+h*u+o*f-l*m,t[e+2]=o*g+h*m+l*u-c*f,t[e+3]=h*g-l*f-c*u-o*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,l=Math.cos,c=Math.sin,o=l(i/2),h=l(s/2),f=l(r/2),u=c(i/2),m=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=u*h*f+o*m*g,this._y=o*m*f-u*h*g,this._z=o*h*g+u*m*f,this._w=o*h*f-u*m*g;break;case"YXZ":this._x=u*h*f+o*m*g,this._y=o*m*f-u*h*g,this._z=o*h*g-u*m*f,this._w=o*h*f+u*m*g;break;case"ZXY":this._x=u*h*f-o*m*g,this._y=o*m*f+u*h*g,this._z=o*h*g+u*m*f,this._w=o*h*f-u*m*g;break;case"ZYX":this._x=u*h*f-o*m*g,this._y=o*m*f+u*h*g,this._z=o*h*g-u*m*f,this._w=o*h*f+u*m*g;break;case"YZX":this._x=u*h*f+o*m*g,this._y=o*m*f+u*h*g,this._z=o*h*g-u*m*f,this._w=o*h*f-u*m*g;break;case"XZY":this._x=u*h*f-o*m*g,this._y=o*m*f-u*h*g,this._z=o*h*g+u*m*f,this._w=o*h*f+u*m*g;break;default:Ut("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],l=e[5],c=e[9],o=e[2],h=e[6],f=e[10],u=i+l+f;if(u>0){let m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-c)*m,this._y=(r-o)*m,this._z=(a-s)*m}else if(i>l&&i>f){let m=2*Math.sqrt(1+i-l-f);this._w=(h-c)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+o)/m}else if(l>f){let m=2*Math.sqrt(1+l-i-f);this._w=(r-o)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(c+h)/m}else{let m=2*Math.sqrt(1+f-i-l);this._w=(a-s)/m,this._x=(r+o)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,l=e._x,c=e._y,o=e._z,h=e._w;return this._x=i*h+a*l+s*o-r*c,this._y=s*h+a*c+r*l-i*o,this._z=r*h+a*o+i*c-s*l,this._w=a*h-i*l-s*c-r*o,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,l=this.dot(t);l<0&&(i=-i,s=-s,r=-r,a=-a,l=-l);let c=1-e;if(l<.9995){let o=Math.acos(l),h=Math.sin(o);c=Math.sin(c*o)/h,e=Math.sin(e*o)/h,this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Bl=class Bl{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Lc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Lc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,l=t.z,c=t.w,o=2*(a*s-l*i),h=2*(l*e-r*s),f=2*(r*i-a*e);return this.x=e+c*o+a*f-l*h,this.y=i+c*h+l*o-r*f,this.z=s+c*f+r*h-a*o,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,l=e.y,c=e.z;return this.x=s*c-r*l,this.y=r*a-i*c,this.z=i*l-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Do.copy(this).projectOnVector(t),this.sub(Do)}reflect(t){return this.sub(Do.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Qt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Bl.prototype.isVector3=!0;var H=Bl,Do=new H,Lc=new Me,zl=class zl{constructor(t,e,i,s,r,a,l,c,o){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,l,c,o)}set(t,e,i,s,r,a,l,c,o){let h=this.elements;return h[0]=t,h[1]=s,h[2]=l,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=o,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],l=i[3],c=i[6],o=i[1],h=i[4],f=i[7],u=i[2],m=i[5],g=i[8],M=s[0],d=s[3],p=s[6],y=s[1],T=s[4],b=s[7],A=s[2],E=s[5],x=s[8];return r[0]=a*M+l*y+c*A,r[3]=a*d+l*T+c*E,r[6]=a*p+l*b+c*x,r[1]=o*M+h*y+f*A,r[4]=o*d+h*T+f*E,r[7]=o*p+h*b+f*x,r[2]=u*M+m*y+g*A,r[5]=u*d+m*T+g*E,r[8]=u*p+m*b+g*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],l=t[5],c=t[6],o=t[7],h=t[8];return e*a*h-e*l*o-i*r*h+i*l*c+s*r*o-s*a*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],l=t[5],c=t[6],o=t[7],h=t[8],f=h*a-l*o,u=l*c-h*r,m=o*r-a*c,g=e*f+i*u+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/g;return t[0]=f*M,t[1]=(s*o-h*i)*M,t[2]=(l*i-s*a)*M,t[3]=u*M,t[4]=(h*e-s*c)*M,t[5]=(s*r-l*e)*M,t[6]=m*M,t[7]=(i*c-o*e)*M,t[8]=(a*e-i*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,l){let c=Math.cos(r),o=Math.sin(r);return this.set(i*c,i*o,-i*(c*a+o*l)+a+t,-s*o,s*c,-s*(-o*a+c*l)+l+e,0,0,1),this}scale(t,e){return Cs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(No.makeScale(t,e)),this}rotate(t){return Cs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(No.makeRotation(-t)),this}translate(t,e){return Cs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(No.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};zl.prototype.isMatrix3=!0;var Bt=zl,No=new Bt,Dc=new Bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nc=new Bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bf(){let n={enabled:!0,workingColorSpace:Ps,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ie&&(s.r=Zn(s.r),s.g=Zn(s.g),s.b=Zn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ie&&(s.r=es(s.r),s.g=es(s.g),s.b=es(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Kn?Ls:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ps]:{primaries:t,whitePoint:i,transfer:Ls,toXYZ:Dc,fromXYZ:Nc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ue},outputColorSpaceConfig:{drawingBufferColorSpace:Ue}},[Ue]:{primaries:t,whitePoint:i,transfer:ie,toXYZ:Dc,fromXYZ:Nc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ue}}}),n}var Yt=Bf();function Zn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function es(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Vi,Kr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Vi===void 0&&(Vi=Ns("canvas")),Vi.width=t.width,Vi.height=t.height;let s=Vi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Vi}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ns("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Zn(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Zn(e[i]/255)*255):e[i]=Zn(e[i]);return{data:e,width:t.width,height:t.height}}else return Ut("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},zf=0,ss=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:zf++}),this.uuid=er(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(Uo(s[a].image)):r.push(Uo(s[a]))}else r=Uo(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Uo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Kr.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ut("Texture: Unable to serialize Texture."),{})}var kf=0,Fo=new H,Fe=class n extends Fn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Nn,s=Nn,r=Xe,a=Qn,l=Rn,c=en,o=n.DEFAULT_ANISOTROPY,h=Kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:kf++}),this.uuid=er(),this.name="",this.source=new ss(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=o,this.format=l,this.internalFormat=null,this.type=c,this.offset=new jt(0,0),this.repeat=new jt(1,1),this.center=new jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Bt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Fo).x}get height(){return this.source.getSize(Fo).y}get depth(){return this.source.getSize(Fo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Ut(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ut(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==_l)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case $r:t.x=t.x-Math.floor(t.x);break;case Nn:t.x=t.x<0?0:1;break;case Yr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case $r:t.y=t.y-Math.floor(t.y);break;case Nn:t.y=t.y<0?0:1;break;case Yr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Fe.DEFAULT_IMAGE=null;Fe.DEFAULT_MAPPING=_l;Fe.DEFAULT_ANISOTROPY=1;var kl=class kl{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,o=c[0],h=c[4],f=c[8],u=c[1],m=c[5],g=c[9],M=c[2],d=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-M)<.01&&Math.abs(g-d)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+M)<.1&&Math.abs(g+d)<.1&&Math.abs(o+m+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(o+1)/2,b=(m+1)/2,A=(p+1)/2,E=(h+u)/4,x=(f+M)/4,S=(g+d)/4;return T>b&&T>A?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=E/i,r=x/i):b>A?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=E/s,r=S/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=x/r,s=S/r),this.set(i,s,r,e),this}let y=Math.sqrt((d-g)*(d-g)+(f-M)*(f-M)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(d-g)/y,this.y=(f-M)/y,this.z=(u-h)/y,this.w=Math.acos((o+m+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this.w=Qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this.w=Qt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};kl.prototype.isVector4=!0;var he=kl,jr=class extends Fn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new he(0,0,t,e),this.scissorTest=!1,this.viewport=new he(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Fe({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Xe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ss(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},je=class extends jr{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Us=class extends Fe{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Le,this.minFilter=Le,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ta=class extends Fe{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Le,this.minFilter=Le,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var va=class va{constructor(t,e,i,s,r,a,l,c,o,h,f,u,m,g,M,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,l,c,o,h,f,u,m,g,M,d)}set(t,e,i,s,r,a,l,c,o,h,f,u,m,g,M,d){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=l,p[13]=c,p[2]=o,p[6]=h,p[10]=f,p[14]=u,p[3]=m,p[7]=g,p[11]=M,p[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new va().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Gi.setFromMatrixColumn(t,0).length(),r=1/Gi.setFromMatrixColumn(t,1).length(),a=1/Gi.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),l=Math.sin(i),c=Math.cos(s),o=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,m=a*f,g=l*h,M=l*f;e[0]=c*h,e[4]=-c*f,e[8]=o,e[1]=m+g*o,e[5]=u-M*o,e[9]=-l*c,e[2]=M-u*o,e[6]=g+m*o,e[10]=a*c}else if(t.order==="YXZ"){let u=c*h,m=c*f,g=o*h,M=o*f;e[0]=u+M*l,e[4]=g*l-m,e[8]=a*o,e[1]=a*f,e[5]=a*h,e[9]=-l,e[2]=m*l-g,e[6]=M+u*l,e[10]=a*c}else if(t.order==="ZXY"){let u=c*h,m=c*f,g=o*h,M=o*f;e[0]=u-M*l,e[4]=-a*f,e[8]=g+m*l,e[1]=m+g*l,e[5]=a*h,e[9]=M-u*l,e[2]=-a*o,e[6]=l,e[10]=a*c}else if(t.order==="ZYX"){let u=a*h,m=a*f,g=l*h,M=l*f;e[0]=c*h,e[4]=g*o-m,e[8]=u*o+M,e[1]=c*f,e[5]=M*o+u,e[9]=m*o-g,e[2]=-o,e[6]=l*c,e[10]=a*c}else if(t.order==="YZX"){let u=a*c,m=a*o,g=l*c,M=l*o;e[0]=c*h,e[4]=M-u*f,e[8]=g*f+m,e[1]=f,e[5]=a*h,e[9]=-l*h,e[2]=-o*h,e[6]=m*f+g,e[10]=u-M*f}else if(t.order==="XZY"){let u=a*c,m=a*o,g=l*c,M=l*o;e[0]=c*h,e[4]=-f,e[8]=o*h,e[1]=u*f+M,e[5]=a*h,e[9]=m*f-g,e[2]=g*f-m,e[6]=l*h,e[10]=M*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Hf,t,Vf)}lookAt(t,e,i){let s=this.elements;return Qe.subVectors(t,e),Qe.lengthSq()===0&&(Qe.z=1),Qe.normalize(),si.crossVectors(i,Qe),si.lengthSq()===0&&(Math.abs(i.z)===1?Qe.x+=1e-4:Qe.z+=1e-4,Qe.normalize(),si.crossVectors(i,Qe)),si.normalize(),vr.crossVectors(Qe,si),s[0]=si.x,s[4]=vr.x,s[8]=Qe.x,s[1]=si.y,s[5]=vr.y,s[9]=Qe.y,s[2]=si.z,s[6]=vr.z,s[10]=Qe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],l=i[4],c=i[8],o=i[12],h=i[1],f=i[5],u=i[9],m=i[13],g=i[2],M=i[6],d=i[10],p=i[14],y=i[3],T=i[7],b=i[11],A=i[15],E=s[0],x=s[4],S=s[8],U=s[12],P=s[1],L=s[5],k=s[9],X=s[13],C=s[2],z=s[6],W=s[10],V=s[14],et=s[3],N=s[7],K=s[11],tt=s[15];return r[0]=a*E+l*P+c*C+o*et,r[4]=a*x+l*L+c*z+o*N,r[8]=a*S+l*k+c*W+o*K,r[12]=a*U+l*X+c*V+o*tt,r[1]=h*E+f*P+u*C+m*et,r[5]=h*x+f*L+u*z+m*N,r[9]=h*S+f*k+u*W+m*K,r[13]=h*U+f*X+u*V+m*tt,r[2]=g*E+M*P+d*C+p*et,r[6]=g*x+M*L+d*z+p*N,r[10]=g*S+M*k+d*W+p*K,r[14]=g*U+M*X+d*V+p*tt,r[3]=y*E+T*P+b*C+A*et,r[7]=y*x+T*L+b*z+A*N,r[11]=y*S+T*k+b*W+A*K,r[15]=y*U+T*X+b*V+A*tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],l=t[5],c=t[9],o=t[13],h=t[2],f=t[6],u=t[10],m=t[14],g=t[3],M=t[7],d=t[11],p=t[15],y=c*m-o*u,T=l*m-o*f,b=l*u-c*f,A=a*m-o*h,E=a*u-c*h,x=a*f-l*h;return e*(M*y-d*T+p*b)-i*(g*y-d*A+p*E)+s*(g*T-M*A+p*x)-r*(g*b-M*E+d*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],l=t[9],c=t[2],o=t[6],h=t[10];return e*(a*h-l*o)-i*(r*h-l*c)+s*(r*o-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],l=t[5],c=t[6],o=t[7],h=t[8],f=t[9],u=t[10],m=t[11],g=t[12],M=t[13],d=t[14],p=t[15],y=e*l-i*a,T=e*c-s*a,b=e*o-r*a,A=i*c-s*l,E=i*o-r*l,x=s*o-r*c,S=h*M-f*g,U=h*d-u*g,P=h*p-m*g,L=f*d-u*M,k=f*p-m*M,X=u*p-m*d,C=y*X-T*k+b*L+A*P-E*U+x*S;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/C;return t[0]=(l*X-c*k+o*L)*z,t[1]=(s*k-i*X-r*L)*z,t[2]=(M*x-d*E+p*A)*z,t[3]=(u*E-f*x-m*A)*z,t[4]=(c*P-a*X-o*U)*z,t[5]=(e*X-s*P+r*U)*z,t[6]=(d*b-g*x-p*T)*z,t[7]=(h*x-u*b+m*T)*z,t[8]=(a*k-l*P+o*S)*z,t[9]=(i*P-e*k-r*S)*z,t[10]=(g*E-M*b+p*y)*z,t[11]=(f*b-h*E-m*y)*z,t[12]=(l*U-a*L-c*S)*z,t[13]=(e*L-i*U+s*S)*z,t[14]=(M*T-g*A-d*y)*z,t[15]=(h*A-f*T+u*y)*z,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,l=t.y,c=t.z,o=r*a,h=r*l;return this.set(o*a+i,o*l-s*c,o*c+s*l,0,o*l+s*c,h*l+i,h*c-s*a,0,o*c-s*l,h*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,l=e._z,c=e._w,o=r+r,h=a+a,f=l+l,u=r*o,m=r*h,g=r*f,M=a*h,d=a*f,p=l*f,y=c*o,T=c*h,b=c*f,A=i.x,E=i.y,x=i.z;return s[0]=(1-(M+p))*A,s[1]=(m+b)*A,s[2]=(g-T)*A,s[3]=0,s[4]=(m-b)*E,s[5]=(1-(u+p))*E,s[6]=(d+y)*E,s[7]=0,s[8]=(g+T)*x,s[9]=(d-y)*x,s[10]=(1-(u+M))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Gi.set(s[0],s[1],s[2]).length(),l=Gi.set(s[4],s[5],s[6]).length(),c=Gi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Mn.copy(this);let o=1/a,h=1/l,f=1/c;return Mn.elements[0]*=o,Mn.elements[1]*=o,Mn.elements[2]*=o,Mn.elements[4]*=h,Mn.elements[5]*=h,Mn.elements[6]*=h,Mn.elements[8]*=f,Mn.elements[9]*=f,Mn.elements[10]*=f,e.setFromRotationMatrix(Mn),i.x=a,i.y=l,i.z=c,this}makePerspective(t,e,i,s,r,a,l=un,c=!1){let o=this.elements,h=2*r/(e-t),f=2*r/(i-s),u=(e+t)/(e-t),m=(i+s)/(i-s),g,M;if(c)g=r/(a-r),M=a*r/(a-r);else if(l===un)g=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(l===Ds)g=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return o[0]=h,o[4]=0,o[8]=u,o[12]=0,o[1]=0,o[5]=f,o[9]=m,o[13]=0,o[2]=0,o[6]=0,o[10]=g,o[14]=M,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(t,e,i,s,r,a,l=un,c=!1){let o=this.elements,h=2/(e-t),f=2/(i-s),u=-(e+t)/(e-t),m=-(i+s)/(i-s),g,M;if(c)g=1/(a-r),M=a/(a-r);else if(l===un)g=-2/(a-r),M=-(a+r)/(a-r);else if(l===Ds)g=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return o[0]=h,o[4]=0,o[8]=0,o[12]=u,o[1]=0,o[5]=f,o[9]=0,o[13]=m,o[2]=0,o[6]=0,o[10]=g,o[14]=M,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};va.prototype.isMatrix4=!0;var xe=va,Gi=new H,Mn=new xe,Hf=new H(0,0,0),Vf=new H(1,1,1),si=new H,vr=new H,Qe=new H,Uc=new xe,Fc=new Me,dn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],l=s[8],c=s[1],o=s[5],h=s[9],f=s[2],u=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,o),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,m),this._z=Math.atan2(c,o)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-a,o)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Qt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,o));break;case"YZX":this._z=Math.asin(Qt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,o),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(l,m));break;case"XZY":this._z=Math.asin(-Qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,o),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:Ut("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Uc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Uc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Fc.setFromEuler(this),this.setFromQuaternion(Fc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};dn.DEFAULT_ORDER="XYZ";var Fs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Gf=0,Oc=new H,Wi=new Me,Vn=new xe,yr=new H,Ts=new H,Wf=new H,Xf=new Me,Bc=new H(1,0,0),zc=new H(0,1,0),kc=new H(0,0,1),Hc={type:"added"},qf={type:"removed"},Xi={type:"childadded",child:null},Oo={type:"childremoved",child:null},pn=class n extends Fn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gf++}),this.uuid=er(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new H,e=new dn,i=new Me,s=new H(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new xe},normalMatrix:{value:new Bt}}),this.matrix=new xe,this.matrixWorld=new xe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Wi.setFromAxisAngle(t,e),this.quaternion.multiply(Wi),this}rotateOnWorldAxis(t,e){return Wi.setFromAxisAngle(t,e),this.quaternion.premultiply(Wi),this}rotateX(t){return this.rotateOnAxis(Bc,t)}rotateY(t){return this.rotateOnAxis(zc,t)}rotateZ(t){return this.rotateOnAxis(kc,t)}translateOnAxis(t,e){return Oc.copy(t).applyQuaternion(this.quaternion),this.position.add(Oc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Bc,t)}translateY(t){return this.translateOnAxis(zc,t)}translateZ(t){return this.translateOnAxis(kc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Vn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?yr.copy(t):yr.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ts.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vn.lookAt(Ts,yr,this.up):Vn.lookAt(yr,Ts,this.up),this.quaternion.setFromRotationMatrix(Vn),s&&(Vn.extractRotation(s.matrixWorld),Wi.setFromRotationMatrix(Vn),this.quaternion.premultiply(Wi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ft("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Hc),Xi.child=t,this.dispatchEvent(Xi),Xi.child=null):Ft("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(qf),Oo.child=t,this.dispatchEvent(Oo),Oo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Vn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Vn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Vn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Hc),Xi.child=t,this.dispatchEvent(Xi),Xi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ts,t,Wf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ts,Xf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let c=l.shapes;if(Array.isArray(c))for(let o=0,h=c.length;o<h;o++){let f=c[o];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let c=0,o=this.material.length;c<o;c++)l.push(r(t.materials,this.material[c]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let c=this.animations[l];s.animations.push(r(t.animations,c))}}if(e){let l=a(t.geometries),c=a(t.materials),o=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),m=a(t.animations),g=a(t.nodes);l.length>0&&(i.geometries=l),c.length>0&&(i.materials=c),o.length>0&&(i.textures=o),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),m.length>0&&(i.animations=m),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(l){let c=[];for(let o in l){let h=l[o];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};pn.DEFAULT_UP=new H(0,1,0);pn.DEFAULT_MATRIX_AUTO_UPDATE=!0;pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Un=class extends pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Zf={type:"move"},rs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Un,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Un,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Un,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,l=this._targetRay,c=this._grip,o=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(o&&t.hand){a=!0;for(let M of t.hand.values()){let d=e.getJointPose(M,i),p=this._getHandJoint(o,M);d!==null&&(p.matrix.fromArray(d.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=d.radius),p.visible=d!==null}let h=o.joints["index-finger-tip"],f=o.joints["thumb-tip"],u=h.position.distanceTo(f.position),m=.02,g=.005;o.inputState.pinching&&u>m+g?(o.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!o.inputState.pinching&&u<=m-g&&(o.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Zf)))}return l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),o!==null&&(o.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Un;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Fh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ri={h:0,s:0,l:0},Mr={h:0,s:0,l:0};function Bo(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Wt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ue){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Yt.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Yt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Yt.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Yt.workingColorSpace){if(t=Uf(t,1),e=Qt(e,0,1),i=Qt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Bo(a,r,t+1/3),this.g=Bo(a,r,t),this.b=Bo(a,r,t-1/3)}return Yt.colorSpaceToWorking(this,s),this}setStyle(t,e=Ue){function i(r){r!==void 0&&parseFloat(r)<1&&Ut("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ut("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ut("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ue){let i=Fh[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Ut("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Zn(t.r),this.g=Zn(t.g),this.b=Zn(t.b),this}copyLinearToSRGB(t){return this.r=es(t.r),this.g=es(t.g),this.b=es(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ue){return Yt.workingToColorSpace(Ve.copy(this),t),Math.round(Qt(Ve.r*255,0,255))*65536+Math.round(Qt(Ve.g*255,0,255))*256+Math.round(Qt(Ve.b*255,0,255))}getHexString(t=Ue){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Yt.workingColorSpace){Yt.workingToColorSpace(Ve.copy(this),e);let i=Ve.r,s=Ve.g,r=Ve.b,a=Math.max(i,s,r),l=Math.min(i,s,r),c,o,h=(l+a)/2;if(l===a)c=0,o=0;else{let f=a-l;switch(o=h<=.5?f/(a+l):f/(2-a-l),a){case i:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-i)/f+2;break;case r:c=(i-s)/f+4;break}c/=6}return t.h=c,t.s=o,t.l=h,t}getRGB(t,e=Yt.workingColorSpace){return Yt.workingToColorSpace(Ve.copy(this),e),t.r=Ve.r,t.g=Ve.g,t.b=Ve.b,t}getStyle(t=Ue){Yt.workingToColorSpace(Ve.copy(this),t);let e=Ve.r,i=Ve.g,s=Ve.b;return t!==Ue?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ri),this.setHSL(ri.h+t,ri.s+e,ri.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ri),t.getHSL(Mr);let i=Lo(ri.h,Mr.h,e),s=Lo(ri.s,Mr.s,e),r=Lo(ri.l,Mr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ve=new Wt;Wt.NAMES=Fh;var Os=class extends pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new dn,this.environmentIntensity=1,this.environmentRotation=new dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},bn=new H,Gn=new H,zo=new H,Wn=new H,qi=new H,Zi=new H,Vc=new H,ko=new H,Ho=new H,Vo=new H,Go=new he,Wo=new he,Xo=new he,ci=class n{constructor(t=new H,e=new H,i=new H){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),bn.subVectors(t,e),s.cross(bn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){bn.subVectors(s,e),Gn.subVectors(i,e),zo.subVectors(t,e);let a=bn.dot(bn),l=bn.dot(Gn),c=bn.dot(zo),o=Gn.dot(Gn),h=Gn.dot(zo),f=a*o-l*l;if(f===0)return r.set(0,0,0),null;let u=1/f,m=(o*c-l*h)*u,g=(a*h-l*c)*u;return r.set(1-m-g,g,m)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Wn)===null?!1:Wn.x>=0&&Wn.y>=0&&Wn.x+Wn.y<=1}static getInterpolation(t,e,i,s,r,a,l,c){return this.getBarycoord(t,e,i,s,Wn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Wn.x),c.addScaledVector(a,Wn.y),c.addScaledVector(l,Wn.z),c)}static getInterpolatedAttribute(t,e,i,s,r,a){return Go.setScalar(0),Wo.setScalar(0),Xo.setScalar(0),Go.fromBufferAttribute(t,e),Wo.fromBufferAttribute(t,i),Xo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Go,r.x),a.addScaledVector(Wo,r.y),a.addScaledVector(Xo,r.z),a}static isFrontFacing(t,e,i,s){return bn.subVectors(i,e),Gn.subVectors(t,e),bn.cross(Gn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return bn.subVectors(this.c,this.b),Gn.subVectors(this.a,this.b),bn.cross(Gn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,l;qi.subVectors(s,i),Zi.subVectors(r,i),ko.subVectors(t,i);let c=qi.dot(ko),o=Zi.dot(ko);if(c<=0&&o<=0)return e.copy(i);Ho.subVectors(t,s);let h=qi.dot(Ho),f=Zi.dot(Ho);if(h>=0&&f<=h)return e.copy(s);let u=c*f-h*o;if(u<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(i).addScaledVector(qi,a);Vo.subVectors(t,r);let m=qi.dot(Vo),g=Zi.dot(Vo);if(g>=0&&m<=g)return e.copy(r);let M=m*o-c*g;if(M<=0&&o>=0&&g<=0)return l=o/(o-g),e.copy(i).addScaledVector(Zi,l);let d=h*g-m*f;if(d<=0&&f-h>=0&&m-g>=0)return Vc.subVectors(r,s),l=(f-h)/(f-h+(m-g)),e.copy(s).addScaledVector(Vc,l);let p=1/(d+M+u);return a=M*p,l=u*p,e.copy(i).addScaledVector(qi,a).addScaledVector(Zi,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},hi=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Sn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Sn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Sn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)t.isMesh===!0?t.getVertexPosition(a,Sn):Sn.fromBufferAttribute(r,a),Sn.applyMatrix4(t.matrixWorld),this.expandByPoint(Sn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),br.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),br.copy(i.boundingBox)),br.applyMatrix4(t.matrixWorld),this.union(br)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Sn),Sn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(As),Sr.subVectors(this.max,As),$i.subVectors(t.a,As),Yi.subVectors(t.b,As),Qi.subVectors(t.c,As),ai.subVectors(Yi,$i),oi.subVectors(Qi,Yi),bi.subVectors($i,Qi);let e=[0,-ai.z,ai.y,0,-oi.z,oi.y,0,-bi.z,bi.y,ai.z,0,-ai.x,oi.z,0,-oi.x,bi.z,0,-bi.x,-ai.y,ai.x,0,-oi.y,oi.x,0,-bi.y,bi.x,0];return!qo(e,$i,Yi,Qi,Sr)||(e=[1,0,0,0,1,0,0,0,1],!qo(e,$i,Yi,Qi,Sr))?!1:(wr.crossVectors(ai,oi),e=[wr.x,wr.y,wr.z],qo(e,$i,Yi,Qi,Sr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Sn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Sn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Xn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Xn=[new H,new H,new H,new H,new H,new H,new H,new H],Sn=new H,br=new hi,$i=new H,Yi=new H,Qi=new H,ai=new H,oi=new H,bi=new H,As=new H,Sr=new H,wr=new H,Si=new H;function qo(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Si.fromArray(n,r);let l=s.x*Math.abs(Si.x)+s.y*Math.abs(Si.y)+s.z*Math.abs(Si.z),c=t.dot(Si),o=e.dot(Si),h=i.dot(Si);if(Math.max(-Math.max(c,o,h),Math.min(c,o,h))>l)return!1}return!0}var ve=new H,Tr=new jt,$f=0,ye=class extends Fn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$f++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Ih,this.updateRanges=[],this.gpuType=An,this.version=0,this._normalizationScale=t!==void 0?Ll(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Tr.fromBufferAttribute(this,e),Tr.applyMatrix3(t),this.setXY(e,Tr.x,Tr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ve.fromBufferAttribute(this,e),ve.applyMatrix3(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ve.fromBufferAttribute(this,e),ve.applyMatrix4(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ve.fromBufferAttribute(this,e),ve.applyNormalMatrix(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ve.fromBufferAttribute(this,e),ve.transformDirection(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ff(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Of(t,this.array)}};var Bs=class extends ye{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var zs=class extends ye{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var fn=class extends ye{constructor(t,e,i){super(new Float32Array(t),e,i)}},Yf=new hi,Es=new H,Zo=new H,as=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Yf.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Es.subVectors(t,this.center);let e=Es.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Es,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Zo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Es.copy(t.center).add(Zo)),this.expandByPoint(Es.copy(t.center).sub(Zo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Qf=0,hn=new xe,$o=new pn,Ji=new H,Je=new hi,Rs=new hi,Pe=new H,mn=class n extends Fn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qf++}),this.uuid=er(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Df(t)?zs:Bs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Bt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return hn.makeRotationFromQuaternion(t),this.applyMatrix4(hn),this}rotateX(t){return hn.makeRotationX(t),this.applyMatrix4(hn),this}rotateY(t){return hn.makeRotationY(t),this.applyMatrix4(hn),this}rotateZ(t){return hn.makeRotationZ(t),this.applyMatrix4(hn),this}translate(t,e,i){return hn.makeTranslation(t,e,i),this.applyMatrix4(hn),this}scale(t,e,i){return hn.makeScale(t,e,i),this.applyMatrix4(hn),this}lookAt(t){return $o.lookAt(t),$o.updateMatrix(),this.applyMatrix4($o.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ji).negate(),this.translate(Ji.x,Ji.y,Ji.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new fn(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ut("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Je.setFromBufferAttribute(r),this.morphTargetsRelative?(Pe.addVectors(this.boundingBox.min,Je.min),this.boundingBox.expandByPoint(Pe),Pe.addVectors(this.boundingBox.max,Je.max),this.boundingBox.expandByPoint(Pe)):(this.boundingBox.expandByPoint(Je.min),this.boundingBox.expandByPoint(Je.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ft('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new as);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let i=this.boundingSphere.center;if(Je.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let l=e[r];Rs.setFromBufferAttribute(l),this.morphTargetsRelative?(Pe.addVectors(Je.min,Rs.min),Je.expandByPoint(Pe),Pe.addVectors(Je.max,Rs.max),Je.expandByPoint(Pe)):(Je.expandByPoint(Rs.min),Je.expandByPoint(Rs.max))}Je.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Pe.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Pe));if(e)for(let r=0,a=e.length;r<a;r++){let l=e[r],c=this.morphTargetsRelative;for(let o=0,h=l.count;o<h;o++)Pe.fromBufferAttribute(l,o),c&&(Ji.fromBufferAttribute(t,o),Pe.add(Ji)),s=Math.max(s,i.distanceToSquared(Pe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ft('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ft("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new ye(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let l=[],c=[],o=new Uint8Array(i.count);for(let U=0;U<i.count;U++)l[U]=new H,c[U]=new H;let h=new H,f=new H,u=new H,m=new jt,g=new jt,M=new jt,d=new H,p=new H;function y(U,P,L){o[U]=o[P]=o[L]=1,h.fromBufferAttribute(i,U),f.fromBufferAttribute(i,P),u.fromBufferAttribute(i,L),m.fromBufferAttribute(r,U),g.fromBufferAttribute(r,P),M.fromBufferAttribute(r,L),f.sub(h),u.sub(h),g.sub(m),M.sub(m);let k=1/(g.x*M.y-M.x*g.y);isFinite(k)&&(d.copy(f).multiplyScalar(M.y).addScaledVector(u,-g.y).multiplyScalar(k),p.copy(u).multiplyScalar(g.x).addScaledVector(f,-M.x).multiplyScalar(k),l[U].add(d),l[P].add(d),l[L].add(d),c[U].add(p),c[P].add(p),c[L].add(p))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let U=0,P=T.length;U<P;++U){let L=T[U],k=L.start,X=L.count;for(let C=k,z=k+X;C<z;C+=3)y(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let b=new H,A=new H,E=new H,x=new H;function S(U){E.fromBufferAttribute(s,U),x.copy(E);let P=l[U];b.copy(P),b.sub(E.multiplyScalar(E.dot(P))).normalize(),A.crossVectors(x,P);let k=A.dot(c[U])<0?-1:1;a.setXYZW(U,b.x,b.y,b.z,k)}for(let U=0,P=i.count;U<P;++U)o[U]&&S(U);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new ye(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,m=i.count;u<m;u++)i.setXYZ(u,0,0,0);let s=new H,r=new H,a=new H,l=new H,c=new H,o=new H,h=new H,f=new H;if(t)for(let u=0,m=t.count;u<m;u+=3){let g=t.getX(u+0),M=t.getX(u+1),d=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,M),a.fromBufferAttribute(e,d),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,M),o.fromBufferAttribute(i,d),l.add(h),c.add(h),o.add(h),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(M,c.x,c.y,c.z),i.setXYZ(d,o.x,o.y,o.z)}else for(let u=0,m=e.count;u<m;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Pe.fromBufferAttribute(t,e),Pe.normalize(),t.setXYZ(e,Pe.x,Pe.y,Pe.z)}toNonIndexed(){function t(l,c){let o=l.array,h=l.itemSize,f=l.normalized,u=new o.constructor(c.length*h),m=0,g=0;for(let M=0,d=c.length;M<d;M++){l.isInterleavedBufferAttribute?m=c[M]*l.data.stride+l.offset:m=c[M]*h;for(let p=0;p<h;p++)u[g++]=o[m++]}return new ye(u,h,f)}if(this.index===null)return Ut("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let l in s){let c=s[l],o=t(c,i);e.setAttribute(l,o)}let r=this.morphAttributes;for(let l in r){let c=[],o=r[l];for(let h=0,f=o.length;h<f;h++){let u=o[h],m=t(u,i);c.push(m)}e.morphAttributes[l]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,c=a.length;l<c;l++){let o=a[l];e.addGroup(o.start,o.count,o.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let o in c)c[o]!==void 0&&(t[o]=c[o]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let o=i[c];t.data.attributes[c]=o.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let o=this.morphAttributes[c],h=[];for(let f=0,u=o.length;f<u;f++){let m=o[f];h.push(m.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let o in s){let h=s[o];this.setAttribute(o,h.clone(e))}let r=t.morphAttributes;for(let o in r){let h=[],f=r[o];for(let u=0,m=f.length;u<m;u++)h.push(f[u].clone(e));this.morphAttributes[o]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let o=0,h=a.length;o<h;o++){let f=a[o];this.addGroup(f.start,f.count,f.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Yo=new H,Jf=new H,Kf=new Bt,wn=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Yo.subVectors(i,e).cross(Jf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Yo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Kf.getNormalMatrix(t),s=this.coplanarPoint(Yo).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},jf=0,Ai=class extends Fn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jf++}),this.uuid=er(),this.name="",this.type="Material",this.blending=us,this.side=pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ll,this.blendDst=cl,this.blendEquation=Ci,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=kr,this.stencilZFail=kr,this.stencilZPass=kr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Ut(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ut(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let l in r){let c=r[l];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Wt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new wn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new jt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new jt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var qn=new H,Qo=new H,Ar=new H,Er=new H,ea=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,qn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=qn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(qn.copy(this.origin).addScaledVector(this.direction,e),qn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Qo.copy(t).add(e).multiplyScalar(.5),Ar.copy(e).sub(t).normalize(),Er.copy(this.origin).sub(Qo);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ar),l=Er.dot(this.direction),c=-Er.dot(Ar),o=Er.lengthSq(),h=Math.abs(1-a*a),f,u,m,g;if(h>0)if(f=a*c-l,u=a*l-c,g=r*h,f>=0)if(u>=-g)if(u<=g){let M=1/h;f*=M,u*=M,m=f*(f+a*u+2*l)+u*(a*f+u+2*c)+o}else u=r,f=Math.max(0,-(a*u+l)),m=-f*f+u*(u+2*c)+o;else u=-r,f=Math.max(0,-(a*u+l)),m=-f*f+u*(u+2*c)+o;else u<=-g?(f=Math.max(0,-(-a*r+l)),u=f>0?-r:Math.min(Math.max(-r,-c),r),m=-f*f+u*(u+2*c)+o):u<=g?(f=0,u=Math.min(Math.max(-r,-c),r),m=u*(u+2*c)+o):(f=Math.max(0,-(a*r+l)),u=f>0?r:Math.min(Math.max(-r,-c),r),m=-f*f+u*(u+2*c)+o);else u=a>0?-r:r,f=Math.max(0,-(a*u+l)),m=-f*f+u*(u+2*c)+o;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Qo).addScaledVector(Ar,u),m}intersectSphere(t,e){if(t.radius<0)return null;qn.subVectors(t.center,this.origin);let i=qn.dot(this.direction),s=qn.dot(qn)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=i-a,c=i+a;return c<0?null:l<0?this.at(c,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,l,c,o=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return o>=0?(i=(t.min.x-u.x)*o,s=(t.max.x-u.x)*o):(i=(t.max.x-u.x)*o,s=(t.min.x-u.x)*o),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(l=(t.min.z-u.z)*f,c=(t.max.z-u.z)*f):(l=(t.max.z-u.z)*f,c=(t.min.z-u.z)*f),i>c||l>s)||((l>i||i!==i)&&(i=l),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,qn)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,l=this.direction,c=l.x,o=l.y,h=l.z,f=t.x-a.x,u=t.y-a.y,m=t.z-a.z,g=e.x-a.x,M=e.y-a.y,d=e.z-a.z,p=i.x-a.x,y=i.y-a.y,T=i.z-a.z,b=Math.abs(c),A=Math.abs(o),E=Math.abs(h),x,S,U,P,L,k,X,C,z,W,V,et;if(b>=A&&b>=E?(U=c,k=f,z=g,et=p,c>=0?(x=o,S=h,P=u,L=m,X=M,C=d,W=y,V=T):(x=h,S=o,P=m,L=u,X=d,C=M,W=T,V=y)):A>=E?(U=o,k=u,z=M,et=y,o>=0?(x=h,S=c,P=m,L=f,X=d,C=g,W=T,V=p):(x=c,S=h,P=f,L=m,X=g,C=d,W=p,V=T)):(U=h,k=m,z=d,et=T,h>=0?(x=c,S=o,P=f,L=u,X=g,C=M,W=p,V=y):(x=o,S=c,P=u,L=f,X=M,C=g,W=y,V=p)),U===0)return null;let N=x/U,K=S/U,tt=1/U,vt=P-N*k,Dt=L-K*k,$=X-N*z,dt=C-K*z,yt=W-N*et,Ct=V-K*et,mt=yt*dt-Ct*$,Ot=vt*Ct-Dt*yt,ge=$*Dt-dt*vt;if(s){if(mt<0||Ot<0||ge<0)return null}else if((mt<0||Ot<0||ge<0)&&(mt>0||Ot>0||ge>0))return null;let Pt=mt+Ot+ge;if(Pt===0)return null;let Kt=tt*(mt*k+Ot*z+ge*et);return(Pt>0?Kt<0:Kt>0)?null:this.at(Kt/Pt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},na=class extends Ai{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=hl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Gc=new xe,wi=new ea,Rr=new as,Wc=new H,Cr=new H,Ir=new H,Pr=new H,Jo=new H,Lr=new H,Xc=new H,Dr=new H,Ye=class extends pn{constructor(t=new mn,e=new na){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(r&&l){Lr.set(0,0,0);for(let c=0,o=r.length;c<o;c++){let h=l[c],f=r[c];h!==0&&(Jo.fromBufferAttribute(f,t),a?Lr.addScaledVector(Jo,h):Lr.addScaledVector(Jo.sub(e),h))}e.add(Lr)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Rr.copy(i.boundingSphere),Rr.applyMatrix4(r),wi.copy(t.ray).recast(t.near),!(Rr.containsPoint(wi.origin)===!1&&(wi.intersectSphere(Rr,Wc)===null||wi.origin.distanceToSquared(Wc)>(t.far-t.near)**2))&&(Gc.copy(r).invert(),wi.copy(t.ray).applyMatrix4(Gc),!(i.boundingBox!==null&&wi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,wi)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,l=r.index,c=r.attributes.position,o=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,m=r.drawRange;if(l!==null)if(Array.isArray(a))for(let g=0,M=u.length;g<M;g++){let d=u[g],p=a[d.materialIndex],y=Math.max(d.start,m.start),T=Math.min(l.count,Math.min(d.start+d.count,m.start+m.count));for(let b=y,A=T;b<A;b+=3){let E=l.getX(b),x=l.getX(b+1),S=l.getX(b+2);s=Nr(this,p,t,i,o,h,f,E,x,S),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),M=Math.min(l.count,m.start+m.count);for(let d=g,p=M;d<p;d+=3){let y=l.getX(d),T=l.getX(d+1),b=l.getX(d+2);s=Nr(this,a,t,i,o,h,f,y,T,b),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,M=u.length;g<M;g++){let d=u[g],p=a[d.materialIndex],y=Math.max(d.start,m.start),T=Math.min(c.count,Math.min(d.start+d.count,m.start+m.count));for(let b=y,A=T;b<A;b+=3){let E=b,x=b+1,S=b+2;s=Nr(this,p,t,i,o,h,f,E,x,S),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),M=Math.min(c.count,m.start+m.count);for(let d=g,p=M;d<p;d+=3){let y=d,T=d+1,b=d+2;s=Nr(this,a,t,i,o,h,f,y,T,b),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}};function td(n,t,e,i,s,r,a,l){let c;if(t.side===qe?c=i.intersectTriangle(a,r,s,!0,l):c=i.intersectTriangle(s,r,a,t.side===pi,l),c===null)return null;Dr.copy(l),Dr.applyMatrix4(n.matrixWorld);let o=e.ray.origin.distanceTo(Dr);return o<e.near||o>e.far?null:{distance:o,point:Dr.clone(),object:n}}function Nr(n,t,e,i,s,r,a,l,c,o){n.getVertexPosition(l,Cr),n.getVertexPosition(c,Ir),n.getVertexPosition(o,Pr);let h=td(n,t,e,i,Cr,Ir,Pr,Xc);if(h){let f=new H;ci.getBarycoord(Xc,Cr,Ir,Pr,f),s&&(h.uv=ci.getInterpolatedAttribute(s,l,c,o,f,new jt)),r&&(h.uv1=ci.getInterpolatedAttribute(r,l,c,o,f,new jt)),a&&(h.normal=ci.getInterpolatedAttribute(a,l,c,o,f,new H),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:l,b:c,c:o,normal:new H,materialIndex:0};ci.getNormal(Cr,Ir,Pr,u.normal),h.face=u,h.barycoord=f}return h}var ia=class extends Fe{constructor(t=null,e=1,i=1,s,r,a,l,c,o=Le,h=Le,f,u){super(null,a,l,c,o,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ti=new as,ed=new jt(.5,.5),Ur=new H,Ei=class{constructor(t=new wn,e=new wn,i=new wn,s=new wn,r=new wn,a=new wn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(i),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=un,i=!1){let s=this.planes,r=t.elements,a=r[0],l=r[1],c=r[2],o=r[3],h=r[4],f=r[5],u=r[6],m=r[7],g=r[8],M=r[9],d=r[10],p=r[11],y=r[12],T=r[13],b=r[14],A=r[15];if(s[0].setComponents(o-a,m-h,p-g,A-y).normalize(),s[1].setComponents(o+a,m+h,p+g,A+y).normalize(),s[2].setComponents(o+l,m+f,p+M,A+T).normalize(),s[3].setComponents(o-l,m-f,p-M,A-T).normalize(),i)s[4].setComponents(c,u,d,b).normalize(),s[5].setComponents(o-c,m-u,p-d,A-b).normalize();else if(s[4].setComponents(o-c,m-u,p-d,A-b).normalize(),e===un)s[5].setComponents(o+c,m+u,p+d,A+b).normalize();else if(e===Ds)s[5].setComponents(c,u,d,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ti.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ti.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ti)}intersectsSprite(t){Ti.center.set(0,0,0);let e=ed.distanceTo(t.center);return Ti.radius=.7071067811865476+e,Ti.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ti)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Ur.x=s.normal.x>0?t.max.x:t.min.x,Ur.y=s.normal.y>0?t.max.y:t.min.y,Ur.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ur)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},qc=new xe,sa=class n{constructor(){this.coordinateSystem=un,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];qc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ei),i[s].setFromProjectionMatrix(qc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ei),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var ks=class extends Fe{constructor(t=[],e=Ii,i,s,r,a,l,c,o,h){super(t,e,i,s,r,a,l,c,o,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Hs=class extends Fe{constructor(t,e,i,s,r,a,l,c,o){super(t,e,i,s,r,a,l,c,o),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Yn=class extends Fe{constructor(t,e,i=Tn,s,r,a,l=Le,c=Le,o,h=$n,f=1){if(h!==$n&&h!==Jn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,a,l,c,h,i,o),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ss(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Vs=class extends Yn{constructor(t,e=Tn,i=Ii,s,r,a=Le,l=Le,c,o=$n){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,l,c,o),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Gs=class extends Fe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},os=class n extends mn{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],o=[],h=[],f=[],u=0,m=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new fn(o,3)),this.setAttribute("normal",new fn(h,3)),this.setAttribute("uv",new fn(f,2));function g(M,d,p,y,T,b,A,E,x,S,U){let P=b/x,L=A/S,k=b/2,X=A/2,C=E/2,z=x+1,W=S+1,V=0,et=0,N=new H;for(let K=0;K<W;K++){let tt=K*L-X;for(let vt=0;vt<z;vt++){let Dt=vt*P-k;N[M]=Dt*y,N[d]=tt*T,N[p]=C,o.push(N.x,N.y,N.z),N[M]=0,N[d]=0,N[p]=E>0?1:-1,h.push(N.x,N.y,N.z),f.push(vt/x),f.push(1-K/S),V+=1}}for(let K=0;K<S;K++)for(let tt=0;tt<x;tt++){let vt=u+tt+z*K,Dt=u+tt+z*(K+1),$=u+(tt+1)+z*(K+1),dt=u+(tt+1)+z*K;c.push(vt,Dt,dt),c.push(Dt,$,dt),et+=6}l.addGroup(m,et,U),m+=et,u+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ws=class n extends mn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,l=Math.floor(i),c=Math.floor(s),o=l+1,h=c+1,f=t/l,u=e/c,m=[],g=[],M=[],d=[];for(let p=0;p<h;p++){let y=p*u-a;for(let T=0;T<o;T++){let b=T*f-r;g.push(b,-y,0),M.push(0,0,1),d.push(T/l),d.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<l;y++){let T=y+o*p,b=y+o*(p+1),A=y+1+o*(p+1),E=y+1+o*p;m.push(T,b,E),m.push(b,A,E)}this.setIndex(m),this.setAttribute("position",new fn(g,3)),this.setAttribute("normal",new fn(M,3)),this.setAttribute("uv",new fn(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};function Li(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Zc(s))s.isRenderTargetTexture?(Ut("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Zc(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Ge(n){let t={};for(let e=0;e<n.length;e++){let i=Li(n[e]);for(let s in i)t[s]=i[s]}return t}function Zc(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function nd(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Dl(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Yt.workingColorSpace}var Oh={clone:Li,merge:Ge},id=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gn=class extends Ai{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=id,this.fragmentShader=sd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Li(t.uniforms),this.uniformsGroups=nd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Wt().setHex(s.value);break;case"v2":this.uniforms[i].value=new jt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new H().fromArray(s.value);break;case"v4":this.uniforms[i].value=new he().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Bt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new xe().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ra=class extends gn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var aa=class extends Ai{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},oa=class extends Ai{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ki(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Fr(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var ui=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let l=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===l)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let l=e[1];t<l&&(i=2,r=l);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let l=i+a>>>1;t<e[l]?a=l:i=l+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},la=class extends ui{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:jo,endingEnd:jo}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,l=s[r],c=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case tl:r=t,l=2*e-i;break;case el:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=i}if(c===void 0)switch(this.getSettings_().endingEnd){case tl:a=t,c=2*i-e;break;case el:a=1,c=i+s[1]-s[0];break;default:a=t-1,c=e}let o=(i-e)*.5,h=this.valueSize;this._weightPrev=o/(e-l),this._weightNext=o/(c-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=t*l,o=c-l,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,m=this._weightNext,g=(i-e)/(s-e),M=g*g,d=M*g,p=-u*d+2*u*M-u*g,y=(1+u)*d+(-1.5-2*u)*M+(-.5+u)*g+1,T=(-1-m)*d+(1.5+m)*M+.5*g,b=m*d-m*M;for(let A=0;A!==l;++A)r[A]=p*a[h+A]+y*a[o+A]+T*a[c+A]+b*a[f+A];return r}},ca=class extends ui{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=t*l,o=c-l,h=(i-e)/(s-e),f=1-h;for(let u=0;u!==l;++u)r[u]=a[o+u]*f+a[c+u]*h;return r}},ha=class extends ui{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ua=class extends ui{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=t*l,o=c-l,h=this.inTangents,f=this.outTangents;if(!h||!f){let g=(i-e)/(s-e),M=1-g;for(let d=0;d!==l;++d)r[d]=a[o+d]*M+a[c+d]*g;return r}let u=l*2,m=t-1;for(let g=0;g!==l;++g){let M=a[o+g],d=a[c+g],p=m*u+g*2,y=f[p],T=f[p+1],b=t*u+g*2,A=h[b],E=h[b+1],x=ad(i,e,y,A,s);r[g]=Bh(x,M,T,E,d)}return r}};function Bh(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function rd(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function ad(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let l=Bh(r,t,e,i,s)-n;if(Math.abs(l)<1e-10)break;let c=rd(r,t,e,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-l/c))}return r}var tn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ki(e,this.TimeBufferType),this.values=Ki(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ki(t.times,Array),values:Ki(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Fr(t.settings)&&(i.settings={inTangents:Ki(t.settings.inTangents,Array),outTangents:Ki(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ha(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ca(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new la(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ua(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Is:e=this.InterpolantFactoryMethodDiscrete;break;case Qr:e=this.InterpolantFactoryMethodLinear;break;case zr:e=this.InterpolantFactoryMethodSmooth;break;case Ko:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ut("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Is;case this.InterpolantFactoryMethodLinear:return Qr;case this.InterpolantFactoryMethodSmooth:return zr;case this.InterpolantFactoryMethodBezier:return Ko}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Fr(this.settings)&&($c(this.settings.inTangents,t),$c(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Fr(this.settings)&&(Yc(this.settings.inTangents,t),Yc(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ft("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ft("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let l=0;l!==r;l++){let c=i[l];if(typeof c=="number"&&isNaN(c)){Ft("KeyframeTrack: Time is not a valid number.",this,l,c),t=!1;break}if(a!==null&&a>c){Ft("KeyframeTrack: Out of order keys.",this,l,c,a),t=!1;break}a=c}if(s!==void 0&&Nf(s))for(let l=0,c=s.length;l!==c;++l){let o=s[l];if(isNaN(o)){Ft("KeyframeTrack: Value is not a valid number.",this,l,o),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===zr,r=t.length-1,a=1;for(let l=1;l<r;++l){let c=!1,o=t[l],h=t[l+1];if(o!==h&&(l!==1||o!==t[0]))if(s)c=!0;else{let f=l*i,u=f-i,m=f+i;for(let g=0;g!==i;++g){let M=e[f+g];if(M!==e[u+g]||M!==e[m+g]){c=!0;break}}}if(c){if(l!==a){t[a]=t[l];let f=l*i,u=a*i;for(let m=0;m!==i;++m)e[u+m]=e[f+m]}++a}}if(r>0){t[a]=t[r];for(let l=r*i,c=a*i,o=0;o!==i;++o)e[c+o]=e[l+o];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Fr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function $c(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Yc(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}tn.prototype.ValueTypeName="";tn.prototype.TimeBufferType=Float32Array;tn.prototype.ValueBufferType=Float32Array;tn.prototype.DefaultInterpolation=Qr;var fi=class extends tn{constructor(t,e,i){super(t,e,i)}};fi.prototype.ValueTypeName="bool";fi.prototype.ValueBufferType=Array;fi.prototype.DefaultInterpolation=Is;fi.prototype.InterpolantFactoryMethodLinear=void 0;fi.prototype.InterpolantFactoryMethodSmooth=void 0;var fa=class extends tn{constructor(t,e,i,s){super(t,e,i,s)}};fa.prototype.ValueTypeName="color";var da=class extends tn{constructor(t,e,i,s){super(t,e,i,s)}};da.prototype.ValueTypeName="number";var pa=class extends ui{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=(i-e)/(s-e),o=t*l;for(let h=o+l;o!==h;o+=4)Me.slerpFlat(r,0,a,o-l,a,o,c);return r}},Xs=class extends tn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new pa(this.times,this.values,this.getValueSize(),t)}};Xs.prototype.ValueTypeName="quaternion";Xs.prototype.InterpolantFactoryMethodSmooth=void 0;var di=class extends tn{constructor(t,e,i){super(t,e,i)}};di.prototype.ValueTypeName="string";di.prototype.ValueBufferType=Array;di.prototype.DefaultInterpolation=Is;di.prototype.InterpolantFactoryMethodLinear=void 0;di.prototype.InterpolantFactoryMethodSmooth=void 0;var ma=class extends tn{constructor(t,e,i,s){super(t,e,i,s)}};ma.prototype.ValueTypeName="vector";var ga=class{constructor(t,e,i){let s=this,r=!1,a=0,l=0,c,o=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){l++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,l),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return o.push(h,f),this},this.removeHandler=function(h){let f=o.indexOf(h);return f!==-1&&o.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=o.length;f<u;f+=2){let m=o[f],g=o[f+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},zh=new ga,xa=class{constructor(t){this.manager=t!==void 0?t:zh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};xa.DEFAULT_MATERIAL_NAME="__DEFAULT";var Or=new H,Br=new Me,Dn=new H,qs=class extends pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xe,this.projectionMatrix=new xe,this.projectionMatrixInverse=new xe,this.coordinateSystem=un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Or,Br,Dn),Dn.x===1&&Dn.y===1&&Dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Or,Br,Dn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Or,Br,Dn),Dn.x===1&&Dn.y===1&&Dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Or,Br,Dn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},li=new H,Qc=new jt,Jc=new jt,Ke=class extends qs{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Jr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Po*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Jr*2*Math.atan(Math.tan(Po*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(li.x,li.y).multiplyScalar(-t/li.z),li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(li.x,li.y).multiplyScalar(-t/li.z)}getViewSize(t,e){return this.getViewBounds(t,Qc,Jc),e.subVectors(Jc,Qc)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Po*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,o=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*i/o,s*=a.width/c,i*=a.height/o}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ls=class extends qs{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,l=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let o=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=o*this.view.offsetX,a=r+o*this.view.width,l-=h*this.view.offsetY,c=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var ji=-90,ts=1,cs=class extends pn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ke(ji,ts,t,e);s.layers=this.layers,this.add(s);let r=new Ke(ji,ts,t,e);r.layers=this.layers,this.add(r);let a=new Ke(ji,ts,t,e);a.layers=this.layers,this.add(a);let l=new Ke(ji,ts,t,e);l.layers=this.layers,this.add(l);let c=new Ke(ji,ts,t,e);c.layers=this.layers,this.add(c);let o=new Ke(ji,ts,t,e);o.layers=this.layers,this.add(o)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,l,c]=e;for(let o of e)this.remove(o);if(t===un)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ds)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let o of e)this.add(o),o.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,c,o,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let M=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let d=!1;t.isWebGLRenderer===!0?d=t.state.buffers.depth.getReversed():d=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,3,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),i.texture.mipmapsAutoUpdate=M,t.setRenderTarget(i,5,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,m),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},_a=class extends Ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Nl="\\[\\]\\.:\\/",od=new RegExp("["+Nl+"]","g"),Ul="[^"+Nl+"]",ld="[^"+Nl.replace("\\.","")+"]",cd=/((?:WC+[\/:])*)/.source.replace("WC",Ul),hd=/(WCOD+)?/.source.replace("WCOD",ld),ud=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ul),fd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ul),dd=new RegExp("^"+cd+hd+ud+fd+"$"),pd=["material","materials","bones","map"],nl=class{constructor(t,e,i){let s=i||ce.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ce=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(od,"")}static parseTrackName(t){let e=dd.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);pd.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===e||l.uuid===e)return l;let c=i(l.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ut("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let o=e.objectIndex;switch(i){case"materials":if(!t.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ft("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ft("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===o){o=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ft("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Ft("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(o!==void 0){if(t[o]===void 0){Ft("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[o]}}let a=t[s];if(a===void 0){let o=e.nodeName;Ft("PropertyBinding: Trying to update property for track: "+o+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ce.Composite=nl;ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ce.prototype.GetterByBindingType=[ce.prototype._getValue_direct,ce.prototype._getValue_array,ce.prototype._getValue_arrayElement,ce.prototype._getValue_toArray];ce.prototype.SetterByBindingTypeAndVersioning=[[ce.prototype._setValue_direct,ce.prototype._setValue_direct_setNeedsUpdate,ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ce.prototype._setValue_array,ce.prototype._setValue_array_setNeedsUpdate,ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ce.prototype._setValue_arrayElement,ce.prototype._setValue_arrayElement_setNeedsUpdate,ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ce.prototype._setValue_fromArray,ce.prototype._setValue_fromArray_setNeedsUpdate,ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var p1=new Float32Array(1);var Hl=class Hl{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};Hl.prototype.isMatrix2=!0;var il=Hl;function Fl(n,t,e,i){let s=md(i);switch(e){case Sl:return n*t;case Tl:return n*t/s.components*s.byteLength;case Aa:return n*t/s.components*s.byteLength;case mi:return n*t*2/s.components*s.byteLength;case Ea:return n*t*2/s.components*s.byteLength;case wl:return n*t*3/s.components*s.byteLength;case Rn:return n*t*4/s.components*s.byteLength;case Ra:return n*t*4/s.components*s.byteLength;case Ys:case Qs:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Js:case Ks:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ia:case La:return Math.max(n,16)*Math.max(t,8)/4;case Ca:case Pa:return Math.max(n,8)*Math.max(t,8)/2;case Da:case Na:case Fa:case Oa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ua:case js:case Ba:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case za:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ka:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Ha:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Va:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Ga:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Wa:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Xa:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case qa:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Za:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case $a:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Ya:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Qa:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Ja:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Ka:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case ja:case to:case eo:return Math.ceil(n/4)*Math.ceil(t/4)*16;case no:case io:return Math.ceil(n/4)*Math.ceil(t/4)*8;case tr:case so:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function md(n){switch(n){case en:case vl:return{byteLength:1,components:1};case ds:case yl:case En:return{byteLength:2,components:1};case wa:case Ta:return{byteLength:2,components:4};case Tn:case Sa:case An:return{byteLength:4,components:1};case Ml:case bl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ut("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ou(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function xd(n){let t=new WeakMap;function e(l,c){let o=l.array,h=l.usage,f=o.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,o,h),l.onUploadCallback();let m;if(o instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)m=n.HALF_FLOAT;else if(o instanceof Uint16Array)l.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(o instanceof Int16Array)m=n.SHORT;else if(o instanceof Uint32Array)m=n.UNSIGNED_INT;else if(o instanceof Int32Array)m=n.INT;else if(o instanceof Int8Array)m=n.BYTE;else if(o instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(o instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);return{buffer:u,type:m,bytesPerElement:o.BYTES_PER_ELEMENT,version:l.version,size:f}}function i(l,c,o){let h=c.array,f=c.updateRanges;if(n.bindBuffer(o,l),f.length===0)n.bufferSubData(o,0,h);else{f.sort((m,g)=>m.start-g.start);let u=0;for(let m=1;m<f.length;m++){let g=f[u],M=f[m];M.start<=g.start+g.count+1?g.count=Math.max(g.count,M.start+M.count-g.start):(++u,f[u]=M)}f.length=u+1;for(let m=0,g=f.length;m<g;m++){let M=f[m];n.bufferSubData(o,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=t.get(l);(!h||h.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let o=t.get(l);if(o===void 0)t.set(l,e(l,c));else if(o.version<l.version){if(o.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(o.buffer,l,c),o.version=l.version}}return{get:s,remove:r,update:a}}var _d=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vd=`#ifdef USE_ALPHAHASH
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
#endif`,yd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Md=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wd=`#ifdef USE_AOMAP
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
#endif`,Td=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ad=`#ifdef USE_BATCHING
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
#endif`,Ed=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Id=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Pd=`#ifdef USE_IRIDESCENCE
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
#endif`,Ld=`#ifdef USE_BUMPMAP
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
#endif`,Dd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Nd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ud=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Od=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Bd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,zd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,kd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Hd=`#define PI 3.141592653589793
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
} // validated`,Vd=`vec3 transformedNormal = objectNormal;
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
#endif`,Gd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zd="gl_FragColor = linearToOutputTexel( gl_FragColor );",$d=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Yd=`#ifdef USE_ENVMAP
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
#endif`,Qd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Jd=`#ifdef USE_ENVMAP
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
#endif`,Kd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jd=`#ifdef USE_ENVMAP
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
#endif`,tp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ep=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,np=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ip=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sp=`#ifdef USE_GRADIENTMAP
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
}`,rp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ap=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lp=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,cp=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,hp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,up=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pp=`PhysicalMaterial material;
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
#endif`,mp=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,gp=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,xp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,_p=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vp=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,yp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Tp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ap=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ep=`#if defined( USE_POINTS_UV )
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
#endif`,Rp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ip=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Pp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Lp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dp=`#ifdef USE_MORPHTARGETS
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
#endif`,Np=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Up=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Fp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Op=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,kp=`#ifdef USE_NORMALMAP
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
#endif`,Hp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Zp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$p=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Yp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Kp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,tm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,em=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,nm=`float getShadowMask() {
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
}`,im=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sm=`#ifdef USE_SKINNING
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
#endif`,rm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,am=`#ifdef USE_SKINNING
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
#endif`,om=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,um=`#ifdef USE_TRANSMISSION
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
#endif`,fm=`#ifdef USE_TRANSMISSION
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
#endif`,dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,xm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_m=`uniform sampler2D t2D;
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
}`,vm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ym=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sm=`#include <common>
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
}`,Tm=`#define DISTANCE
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
}`,Am=`#define DISTANCE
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
}`,Em=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Rm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cm=`uniform float scale;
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
}`,Im=`uniform vec3 diffuse;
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
}`,Pm=`#include <common>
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
}`,Lm=`uniform vec3 diffuse;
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
}`,Dm=`#define LAMBERT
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
}`,Nm=`#define LAMBERT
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
}`,Um=`#define MATCAP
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
}`,Fm=`#define MATCAP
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
}`,Om=`#define NORMAL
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
}`,Bm=`#define NORMAL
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
}`,zm=`#define PHONG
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
}`,km=`#define PHONG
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
}`,Hm=`#define STANDARD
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
}`,Vm=`#define STANDARD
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
}`,Gm=`#define TOON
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
}`,Wm=`#define TOON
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
}`,Xm=`uniform float size;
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
}`,qm=`uniform vec3 diffuse;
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
}`,Zm=`#include <common>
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
}`,$m=`uniform vec3 color;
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
}`,Ym=`uniform float rotation;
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
}`,Qm=`uniform vec3 diffuse;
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
}`,Gt={alphahash_fragment:_d,alphahash_pars_fragment:vd,alphamap_fragment:yd,alphamap_pars_fragment:Md,alphatest_fragment:bd,alphatest_pars_fragment:Sd,aomap_fragment:wd,aomap_pars_fragment:Td,batching_pars_vertex:Ad,batching_vertex:Ed,begin_vertex:Rd,beginnormal_vertex:Cd,bsdfs:Id,iridescence_fragment:Pd,bumpmap_pars_fragment:Ld,clipping_planes_fragment:Dd,clipping_planes_pars_fragment:Nd,clipping_planes_pars_vertex:Ud,clipping_planes_vertex:Fd,color_fragment:Od,color_pars_fragment:Bd,color_pars_vertex:zd,color_vertex:kd,common:Hd,defaultnormal_vertex:Vd,displacementmap_pars_vertex:Gd,displacementmap_vertex:Wd,emissivemap_fragment:Xd,emissivemap_pars_fragment:qd,colorspace_fragment:Zd,colorspace_pars_fragment:$d,envmap_fragment:Yd,envmap_common_pars_fragment:Qd,envmap_pars_fragment:Jd,envmap_pars_vertex:Kd,envmap_physical_pars_fragment:cp,envmap_vertex:jd,fog_vertex:tp,fog_pars_vertex:ep,fog_fragment:np,fog_pars_fragment:ip,gradientmap_pars_fragment:sp,lightmap_pars_fragment:rp,lights_lambert_fragment:ap,lights_lambert_pars_fragment:op,lights_pars_begin:lp,lights_toon_fragment:hp,lights_toon_pars_fragment:up,lights_phong_fragment:fp,lights_phong_pars_fragment:dp,lights_physical_fragment:pp,lights_physical_pars_fragment:mp,lights_fragment_begin:gp,lights_fragment_maps:xp,lights_fragment_end:_p,lightprobes_pars_fragment:vp,logdepthbuf_fragment:yp,logdepthbuf_pars_fragment:Mp,logdepthbuf_pars_vertex:bp,logdepthbuf_vertex:Sp,map_fragment:wp,map_pars_fragment:Tp,map_particle_fragment:Ap,map_particle_pars_fragment:Ep,metalnessmap_fragment:Rp,metalnessmap_pars_fragment:Cp,morphinstance_vertex:Ip,morphcolor_vertex:Pp,morphnormal_vertex:Lp,morphtarget_pars_vertex:Dp,morphtarget_vertex:Np,normal_fragment_begin:Up,normal_fragment_maps:Fp,normal_pars_fragment:Op,normal_pars_vertex:Bp,normal_vertex:zp,normalmap_pars_fragment:kp,clearcoat_normal_fragment_begin:Hp,clearcoat_normal_fragment_maps:Vp,clearcoat_pars_fragment:Gp,iridescence_pars_fragment:Wp,opaque_fragment:Xp,packing:qp,premultiplied_alpha_fragment:Zp,project_vertex:$p,dithering_fragment:Yp,dithering_pars_fragment:Qp,roughnessmap_fragment:Jp,roughnessmap_pars_fragment:Kp,shadowmap_pars_fragment:jp,shadowmap_pars_vertex:tm,shadowmap_vertex:em,shadowmask_pars_fragment:nm,skinbase_vertex:im,skinning_pars_vertex:sm,skinning_vertex:rm,skinnormal_vertex:am,specularmap_fragment:om,specularmap_pars_fragment:lm,tonemapping_fragment:cm,tonemapping_pars_fragment:hm,transmission_fragment:um,transmission_pars_fragment:fm,uv_pars_fragment:dm,uv_pars_vertex:pm,uv_vertex:mm,worldpos_vertex:gm,background_vert:xm,background_frag:_m,backgroundCube_vert:vm,backgroundCube_frag:ym,cube_vert:Mm,cube_frag:bm,depth_vert:Sm,depth_frag:wm,distance_vert:Tm,distance_frag:Am,equirect_vert:Em,equirect_frag:Rm,linedashed_vert:Cm,linedashed_frag:Im,meshbasic_vert:Pm,meshbasic_frag:Lm,meshlambert_vert:Dm,meshlambert_frag:Nm,meshmatcap_vert:Um,meshmatcap_frag:Fm,meshnormal_vert:Om,meshnormal_frag:Bm,meshphong_vert:zm,meshphong_frag:km,meshphysical_vert:Hm,meshphysical_frag:Vm,meshtoon_vert:Gm,meshtoon_frag:Wm,points_vert:Xm,points_frag:qm,shadow_vert:Zm,shadow_frag:$m,sprite_vert:Ym,sprite_frag:Qm},xt={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Bt}},envmap:{envMap:{value:null},envMapRotation:{value:new Bt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Bt},normalScale:{value:new jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0},uvTransform:{value:new Bt}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}}},zn={basic:{uniforms:Ge([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:Gt.meshbasic_vert,fragmentShader:Gt.meshbasic_frag},lambert:{uniforms:Ge([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Wt(0)},envMapIntensity:{value:1}}]),vertexShader:Gt.meshlambert_vert,fragmentShader:Gt.meshlambert_frag},phong:{uniforms:Ge([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphong_vert,fragmentShader:Gt.meshphong_frag},standard:{uniforms:Ge([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag},toon:{uniforms:Ge([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new Wt(0)}}]),vertexShader:Gt.meshtoon_vert,fragmentShader:Gt.meshtoon_frag},matcap:{uniforms:Ge([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:Gt.meshmatcap_vert,fragmentShader:Gt.meshmatcap_frag},points:{uniforms:Ge([xt.points,xt.fog]),vertexShader:Gt.points_vert,fragmentShader:Gt.points_frag},dashed:{uniforms:Ge([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Gt.linedashed_vert,fragmentShader:Gt.linedashed_frag},depth:{uniforms:Ge([xt.common,xt.displacementmap]),vertexShader:Gt.depth_vert,fragmentShader:Gt.depth_frag},normal:{uniforms:Ge([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:Gt.meshnormal_vert,fragmentShader:Gt.meshnormal_frag},sprite:{uniforms:Ge([xt.sprite,xt.fog]),vertexShader:Gt.sprite_vert,fragmentShader:Gt.sprite_frag},background:{uniforms:{uvTransform:{value:new Bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Gt.background_vert,fragmentShader:Gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Bt}},vertexShader:Gt.backgroundCube_vert,fragmentShader:Gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Gt.cube_vert,fragmentShader:Gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Gt.equirect_vert,fragmentShader:Gt.equirect_frag},distance:{uniforms:Ge([xt.common,xt.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Gt.distance_vert,fragmentShader:Gt.distance_frag},shadow:{uniforms:Ge([xt.lights,xt.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:Gt.shadow_vert,fragmentShader:Gt.shadow_frag}};zn.physical={uniforms:Ge([zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Bt},clearcoatNormalScale:{value:new jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Bt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Bt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Bt},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Bt},transmissionSamplerSize:{value:new jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Bt},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Bt},anisotropyVector:{value:new jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Bt}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag};var ro={r:0,b:0,g:0},Jm=new xe,lu=new Bt;lu.set(-1,0,0,0,1,0,0,0,1);function Km(n,t,e,i,s,r){let a=new Wt(0),l=s===!0?0:1,c,o,h=null,f=0,u=null;function m(y){let T=y.isScene===!0?y.background:null;if(T&&T.isTexture){let b=y.backgroundBlurriness>0;T=t.get(T,b)}return T}function g(y){let T=!1,b=m(y);b===null?d(a,l):b&&b.isColor&&(d(b,1),T=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?e.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(y,T){let b=m(T);b&&b.isCubeTexture?(o===void 0&&(o=new Ye(new os(1,1,1),new gn({name:"BackgroundCubeMaterial",uniforms:Li(zn.backgroundCube.uniforms),vertexShader:zn.backgroundCube.vertexShader,fragmentShader:zn.backgroundCube.fragmentShader,side:qe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),o.geometry.deleteAttribute("uv"),o.onBeforeRender=function(A,E,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(o.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(o)),o.material.uniforms.envMap.value=b,o.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,o.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,o.material.uniforms.backgroundRotation.value.setFromMatrix4(Jm.makeRotationFromEuler(T.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&o.material.uniforms.backgroundRotation.value.premultiply(lu),o.material.toneMapped=Yt.getTransfer(b.colorSpace)!==ie,(h!==b||f!==b.version||u!==n.toneMapping)&&(o.material.needsUpdate=!0,h=b,f=b.version,u=n.toneMapping),o.layers.enableAll(),y.unshift(o,o.geometry,o.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new Ye(new Ws(2,2),new gn({name:"BackgroundMaterial",uniforms:Li(zn.background.uniforms),vertexShader:zn.background.vertexShader,fragmentShader:zn.background.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=Yt.getTransfer(b.colorSpace)!==ie,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||f!==b.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=b,f=b.version,u=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function d(y,T){y.getRGB(ro,Dl(n)),e.buffers.color.setClear(ro.r,ro.g,ro.b,T,r)}function p(){o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,T=1){a.set(y),l=T,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,d(a,l)},render:g,addToRenderList:M,dispose:p}}function jm(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function l(L,k,X,C,z){let W=!1,V=f(L,C,X,k);r!==V&&(r=V,o(r.object)),W=m(L,C,X,z),W&&g(L,C,X,z),z!==null&&t.update(z,n.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,b(L,k,X,C),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function c(){return n.createVertexArray()}function o(L){return n.bindVertexArray(L)}function h(L){return n.deleteVertexArray(L)}function f(L,k,X,C){let z=C.wireframe===!0,W=i[k.id];W===void 0&&(W={},i[k.id]=W);let V=L.isInstancedMesh===!0?L.id:0,et=W[V];et===void 0&&(et={},W[V]=et);let N=et[X.id];N===void 0&&(N={},et[X.id]=N);let K=N[z];return K===void 0&&(K=u(c()),N[z]=K),K}function u(L){let k=[],X=[],C=[];for(let z=0;z<e;z++)k[z]=0,X[z]=0,C[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:X,attributeDivisors:C,object:L,attributes:{},index:null}}function m(L,k,X,C){let z=r.attributes,W=k.attributes,V=0,et=X.getAttributes();for(let N in et)if(et[N].location>=0){let tt=z[N],vt=W[N];if(vt===void 0&&(N==="instanceMatrix"&&L.instanceMatrix&&(vt=L.instanceMatrix),N==="instanceColor"&&L.instanceColor&&(vt=L.instanceColor)),tt===void 0||tt.attribute!==vt||vt&&tt.data!==vt.data)return!0;V++}return r.attributesNum!==V||r.index!==C}function g(L,k,X,C){let z={},W=k.attributes,V=0,et=X.getAttributes();for(let N in et)if(et[N].location>=0){let tt=W[N];tt===void 0&&(N==="instanceMatrix"&&L.instanceMatrix&&(tt=L.instanceMatrix),N==="instanceColor"&&L.instanceColor&&(tt=L.instanceColor));let vt={};vt.attribute=tt,tt&&tt.data&&(vt.data=tt.data),z[N]=vt,V++}r.attributes=z,r.attributesNum=V,r.index=C}function M(){let L=r.newAttributes;for(let k=0,X=L.length;k<X;k++)L[k]=0}function d(L){p(L,0)}function p(L,k){let X=r.newAttributes,C=r.enabledAttributes,z=r.attributeDivisors;X[L]=1,C[L]===0&&(n.enableVertexAttribArray(L),C[L]=1),z[L]!==k&&(n.vertexAttribDivisor(L,k),z[L]=k)}function y(){let L=r.newAttributes,k=r.enabledAttributes;for(let X=0,C=k.length;X<C;X++)k[X]!==L[X]&&(n.disableVertexAttribArray(X),k[X]=0)}function T(L,k,X,C,z,W,V){V===!0?n.vertexAttribIPointer(L,k,X,z,W):n.vertexAttribPointer(L,k,X,C,z,W)}function b(L,k,X,C){M();let z=C.attributes,W=X.getAttributes(),V=k.defaultAttributeValues;for(let et in W){let N=W[et];if(N.location>=0){let K=z[et];if(K===void 0&&(et==="instanceMatrix"&&L.instanceMatrix&&(K=L.instanceMatrix),et==="instanceColor"&&L.instanceColor&&(K=L.instanceColor)),K!==void 0){let tt=K.normalized,vt=K.itemSize,Dt=t.get(K);if(Dt===void 0)continue;let $=Dt.buffer,dt=Dt.type,yt=Dt.bytesPerElement,Ct=dt===n.INT||dt===n.UNSIGNED_INT||K.gpuType===Sa;if(K.isInterleavedBufferAttribute){let mt=K.data,Ot=mt.isInterleavedBuffer===!0?mt.stride:mt.itemSize,ge=K.offset;if(mt.isInstancedInterleavedBuffer||mt.isInstancedBufferAttribute){for(let Pt=0;Pt<N.locationSize;Pt++)p(N.location+Pt,mt.meshPerAttribute);L.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let Pt=0;Pt<N.locationSize;Pt++)d(N.location+Pt);n.bindBuffer(n.ARRAY_BUFFER,$);for(let Pt=0;Pt<N.locationSize;Pt++)T(N.location+Pt,vt/N.locationSize,dt,tt,Ot*yt,(ge+vt/N.locationSize*Pt)*yt,Ct)}else{if(K.isInstancedBufferAttribute){for(let mt=0;mt<N.locationSize;mt++)p(N.location+mt,K.meshPerAttribute);L.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let mt=0;mt<N.locationSize;mt++)d(N.location+mt);n.bindBuffer(n.ARRAY_BUFFER,$);for(let mt=0;mt<N.locationSize;mt++)T(N.location+mt,vt/N.locationSize,dt,tt,vt*yt,vt/N.locationSize*mt*yt,Ct)}}else if(V!==void 0){let tt=V[et];if(tt!==void 0)switch(tt.length){case 2:n.vertexAttrib2fv(N.location,tt);break;case 3:n.vertexAttrib3fv(N.location,tt);break;case 4:n.vertexAttrib4fv(N.location,tt);break;default:n.vertexAttrib1fv(N.location,tt)}}}}y()}function A(){U();for(let L in i){let k=i[L];for(let X in k){let C=k[X];for(let z in C){let W=C[z];for(let V in W)h(W[V].object),delete W[V];delete C[z]}}delete i[L]}}function E(L){if(i[L.id]===void 0)return;let k=i[L.id];for(let X in k){let C=k[X];for(let z in C){let W=C[z];for(let V in W)h(W[V].object),delete W[V];delete C[z]}}delete i[L.id]}function x(L){for(let k in i){let X=i[k];for(let C in X){let z=X[C];if(z[L.id]===void 0)continue;let W=z[L.id];for(let V in W)h(W[V].object),delete W[V];delete z[L.id]}}}function S(L){for(let k in i){let X=i[k],C=L.isInstancedMesh===!0?L.id:0,z=X[C];if(z!==void 0){for(let W in z){let V=z[W];for(let et in V)h(V[et].object),delete V[et];delete z[W]}delete X[C],Object.keys(X).length===0&&delete i[k]}}}function U(){P(),a=!0,r!==s&&(r=s,o(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:U,resetDefaultState:P,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:M,enableAttribute:d,disableUnusedAttributes:y}}function t0(n,t,e){let i;function s(c){i=c}function r(c,o){n.drawArrays(i,c,o),e.update(o,i,1)}function a(c,o,h){h!==0&&(n.drawArraysInstanced(i,c,o,h),e.update(o,i,h))}function l(c,o,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,o,0,h);let u=0;for(let m=0;m<h;m++)u+=o[m];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function e0(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Rn&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(x){let S=x===En&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==en&&x!==An&&!S&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=e.precision!==void 0?e.precision:"highp",h=c(o);h!==o&&(Ut("WebGLRenderer:",o,"not supported, using",h,"instead."),o=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Ut("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Ut("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_TEXTURE_SIZE),d=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:l,precision:o,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:g,maxTextureSize:M,maxCubemapSize:d,maxAttributes:p,maxVertexUniforms:y,maxVaryings:T,maxFragmentUniforms:b,maxSamples:A,samples:E}}function n0(n){let t=this,e=null,i=0,s=!1,r=!1,a=new wn,l=new Bt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let m=f.length!==0||u||i!==0||s;return s=u,i=f.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,m){let g=f.clippingPlanes,M=f.clipIntersection,d=f.clipShadows,p=n.get(f);if(!s||g===null||g.length===0||r&&!d)r?h(null):o();else{let y=r?0:i,T=y*4,b=p.clippingState||null;c.value=b,b=h(g,u,T,m);for(let A=0;A!==T;++A)b[A]=e[A];p.clippingState=b,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=y}};function o(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,m,g){let M=f!==null?f.length:0,d=null;if(M!==0){if(d=c.value,g!==!0||d===null){let p=m+M*4,y=u.matrixWorldInverse;l.getNormalMatrix(y),(d===null||d.length<p)&&(d=new Float32Array(p));for(let T=0,b=m;T!==M;++T,b+=4)a.copy(f[T]).applyMatrix4(y,l),a.normal.toArray(d,b),d[b+3]=a.constant}c.value=d,c.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,d}}var sr=class extends je{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ks(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new os(5,5,5),r=new gn({name:"CubemapFromEquirect",uniforms:Li(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:qe,blending:Ri});r.uniforms.tEquirect.value=e;let a=new Ye(s,r),l=e.minFilter;return e.minFilter===Qn&&(e.minFilter=Xe),new cs(1,10,this).update(t,a),e.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},kh=256,i0=3,s0=20,cu=256,hu=16,r0=3,a0=new H,o0=new Wt,oo=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new cs(1,10,null),this._boxMesh=new Ye(new os(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:l=a0}=r,c=this._renderer;this._setSize(a);let o=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,u=c.autoClearColor,m=c.autoClearDepth,g=c.autoClearStencil,M=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,M===null&&(t.background=c.getClearColor(o0));let d=new cs(i,s,h);return d.position.copy(l),d.update(c,t),c.autoClear=f,c.autoClearColor=u,c.autoClearDepth=m,c.autoClearStencil=g,t.background=M,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(o,e)),this._applyPMREM(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(kh,Uh(t))}_fromTexture(t,e){t.mapping===Ii||t.mapping===fs?this._setSize(t.image.length===0?kh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Hh(t,!1,!1),i=Math.log2(t)-i0;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Hh(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Ii||t.mapping===fs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gh()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Vh()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=l0(),this._integrationMaterial=c0());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/hu);for(let a=0;a<=i;a++){let l=n.lodToRoughness(a,i);if(a>i-r0)r.roughness.value=l,this._renderCube(t,a,this._integrationMaterial);else{let c=l>0?Math.log2(e)+.5*Math.log2(6/(cu*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=c,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=h0());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function Hh(n,t,e){return new sr(n,{minFilter:Qn,generateMipmaps:t,type:En,colorSpace:Ps,depthBuffer:e})}function rr(n,t,e){return new gn({name:n,uniforms:t,vertexShader:Gt.cube_vert,fragmentShader:e,side:qe,blending:Ri,depthTest:!1,depthWrite:!1})}function l0(){return rr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${cu}u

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
	`)}function c0(){return rr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:hu}},`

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
	`)}function h0(){return rr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${s0}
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
	`)}function Vh(){return rr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Gh(){return rr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function u0(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,m=!1){return u==null?null:m?a(u):r(u)}function r(u){if(u&&u.isTexture){let m=u.mapping;if(m===ya||m===Ma)if(t.has(u)){let g=t.get(u).texture;return l(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let M=new sr(g.height);return M.fromEquirectangularTexture(n,u),t.set(u,M),u.addEventListener("dispose",o),l(M.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let m=u.mapping,g=m===ya||m===Ma,M=m===Ii||m===fs;if(g||M){let d=e.get(u),p=d!==void 0?d.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return i===null&&(i=new oo(n)),d=g?i.fromEquirectangular(u,d):i.fromCubemap(u,d),d.texture.pmremVersion=u.pmremVersion,e.set(u,d),d.texture;if(d!==void 0)return d.texture;{let y=u.image;return g&&y&&y.height>0||M&&y&&c(y)?(i===null&&(i=new oo(n)),d=g?i.fromEquirectangular(u):i.fromCubemap(u),d.texture.pmremVersion=u.pmremVersion,e.set(u,d),u.addEventListener("dispose",h),d.texture):null}}}return u}function l(u,m){return m===ya?u.mapping=Ii:m===Ma&&(u.mapping=fs),u}function c(u){let m=0,g=6;for(let M=0;M<g;M++)u[M]!==void 0&&m++;return m===g}function o(u){let m=u.target;m.removeEventListener("dispose",o);let g=t.get(m);g!==void 0&&(t.delete(m),g.dispose())}function h(u){let m=u.target;m.removeEventListener("dispose",h);let g=e.get(m);g!==void 0&&(e.delete(m),g.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function f0(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Cs("WebGLRenderer: "+i+" extension not supported."),s}}}function d0(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function l(g){c(g.target)}function c(g){g.index!==null&&t.remove(g.index);for(let d in g.attributes)t.remove(g.attributes[d]);g.removeEventListener("dispose",l),delete s[g.id],a.unregister(g);let M=r.get(g);M&&(t.remove(M),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function o(g,M){return s[M.id]!==void 0||(M.addEventListener("dispose",l),s[M.id]=new WeakRef(M),a.register(M,M.id,M),e.memory.geometries++),M}function h(g){let M=g.attributes;for(let d in M)t.update(M[d],n.ARRAY_BUFFER)}function f(g){let M=g.index,d=g.attributes.position,p=0;if(d===void 0)return;let y=M!==null?M.array.length:d.array.length/3-1,T=d.count>=65535?zs:Bs,b=new T(Math.ceil(y/3)*6,1),A=b.array;if(M!==null){let x=M.array;p=M.version;for(let S=0,U=0;S<y;S+=3){let P=x[S+0],L=x[S+1],k=x[S+2];A[U++]=P,A[U++]=L,A[U++]=L,A[U++]=k,A[U++]=k,A[U++]=P}}else{p=d.version;for(let x=0,S=0;x<y;x+=3){let U=x+0,P=x+1,L=x+2;A[S++]=U,A[S++]=P,A[S++]=P,A[S++]=L,A[S++]=L,A[S++]=U}}b.version=p;let E=r.get(g);E&&t.remove(E),r.set(g,b)}function u(g){let M=r.get(g);if(M){let d=g.index;d!==null&&M.version<d.version&&f(g)}else f(g);return r.get(g)}function m(){for(let g in s){let M=s[g].deref();M!==void 0&&c(M)}}return{get:o,update:h,getWireframeAttribute:u,dispose:m}}function p0(n,t,e){let i;function s(f){i=f}let r,a;function l(f){r=f.type,a=f.bytesPerElement}function c(f,u){n.drawElements(i,u,r,f*a),e.update(u,i,1)}function o(f,u,m){m!==0&&(n.drawElementsInstanced(i,u,r,f*a,m),e.update(u,i,m))}function h(f,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,f,0,m);let M=0;for(let d=0;d<m;d++)M+=u[d];e.update(M,i,1)}this.setMode=s,this.setIndex=l,this.render=c,this.renderInstances=o,this.renderMultiDraw=h}function m0(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,l){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=l*(r/3);break;case n.LINES:e.lines+=l*(r/2);break;case n.LINE_STRIP:e.lines+=l*(r-1);break;case n.LINE_LOOP:e.lines+=l*r;break;case n.POINTS:e.points+=l*r;break;default:Ft("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function g0(n,t,e){let i=new WeakMap,s=new he;function r(a,l,c){let o=a.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(l);if(u===void 0||u.count!==f){let U=function(){x.dispose(),i.delete(l),l.removeEventListener("dispose",U)};u!==void 0&&u.texture.dispose();let m=l.morphAttributes.position!==void 0,g=l.morphAttributes.normal!==void 0,M=l.morphAttributes.color!==void 0,d=l.morphAttributes.position||[],p=l.morphAttributes.normal||[],y=l.morphAttributes.color||[],T=0;m===!0&&(T=1),g===!0&&(T=2),M===!0&&(T=3);let b=l.attributes.position.count*T,A=1;b>t.maxTextureSize&&(A=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let E=new Float32Array(b*A*4*f),x=new Us(E,b,A,f);x.type=An,x.needsUpdate=!0;let S=T*4;for(let P=0;P<f;P++){let L=d[P],k=p[P],X=y[P],C=b*A*4*P;for(let z=0;z<L.count;z++){let W=z*S;m===!0&&(s.fromBufferAttribute(L,z),E[C+W+0]=s.x,E[C+W+1]=s.y,E[C+W+2]=s.z,E[C+W+3]=0),g===!0&&(s.fromBufferAttribute(k,z),E[C+W+4]=s.x,E[C+W+5]=s.y,E[C+W+6]=s.z,E[C+W+7]=0),M===!0&&(s.fromBufferAttribute(X,z),E[C+W+8]=s.x,E[C+W+9]=s.y,E[C+W+10]=s.z,E[C+W+11]=X.itemSize===4?s.w:1)}}u={count:f,texture:x,size:new jt(b,A)},i.set(l,u),l.addEventListener("dispose",U)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let m=0;for(let M=0;M<o.length;M++)m+=o[M];let g=l.morphTargetsRelative?1:1-m;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",o)}c.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function x0(n,t,e,i,s){let r=new WeakMap;function a(o){let h=s.render.frame,f=o.geometry,u=t.get(o,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),o.isInstancedMesh&&(o.hasEventListener("dispose",c)===!1&&o.addEventListener("dispose",c),r.get(o)!==h&&(e.update(o.instanceMatrix,n.ARRAY_BUFFER),o.instanceColor!==null&&e.update(o.instanceColor,n.ARRAY_BUFFER),r.set(o,h))),o.isSkinnedMesh){let m=o.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return u}function l(){r=new WeakMap}function c(o){let h=o.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:l}}var _0={[ul]:"LINEAR_TONE_MAPPING",[fl]:"REINHARD_TONE_MAPPING",[dl]:"CINEON_TONE_MAPPING",[pl]:"ACES_FILMIC_TONE_MAPPING",[gl]:"AGX_TONE_MAPPING",[xl]:"NEUTRAL_TONE_MAPPING",[ml]:"CUSTOM_TONE_MAPPING"};function v0(n,t,e,i,s,r){let a=new je(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,c=null,o=null,h=new mn;h.setAttribute("position",new fn([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new fn([0,2,0,0,2,0],2));let f=new ra({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ye(h,f),m=new ls(-1,1,1,-1,0,1),g=null,M=null,d=!1,p,y=null,T=[],b=!1;this.setSize=function(A,E){a.setSize(A,E),l!==null&&l.setSize(A,E),c!==null&&c.setSize(A,E);for(let x=0;x<T.length;x++){let S=T[x];S.setSize&&S.setSize(A,E)}},this.setEffects=function(A){T=A,b=T.length>0&&T[0].isRenderPass===!0;let E=a.width,x=a.height;T.length>0&&l===null&&(l=new je(E,x,{type:En,depthBuffer:!1,stencilBuffer:!1}),c=new je(E,x,{type:En,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&T.some(U=>U.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&o===null&&(o=new Yn(E,x),r===!0&&(o.format=Jn,o.type=Pi)),a.dispose(),a.depthTexture=S?o:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let U=0;U<T.length;U++){let P=T[U];P.setSize&&P.setSize(E,x),S&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(o)}},this.begin=function(A,E){if(d||A.toneMapping===On&&T.length===0)return!1;if(y=E,E!==null){let x=E.width,S=E.height;(a.width!==x||a.height!==S)&&this.setSize(x,S)}return b===!1&&A.setRenderTarget(a),p=A.toneMapping,A.toneMapping=On,!0},this.hasRenderPass=function(){return b},this.end=function(A,E){A.toneMapping=p,d=!0;let x=a,S=l;for(let U=0;U<T.length;U++){let P=T[U];P.enabled!==!1&&(P.render(A,S,x,E),P.needsSwap!==!1&&(x=S,S=S===l?c:l))}if(g!==A.outputColorSpace||M!==A.toneMapping){g=A.outputColorSpace,M=A.toneMapping,f.defines={},Yt.getTransfer(g)===ie&&(f.defines.SRGB_TRANSFER="");let U=_0[M];U&&(f.defines[U]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=x.texture,A.setRenderTarget(y),A.render(u,m),y=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var uu=new Fe,fu=new Yn(1,1),du=new Vs(1),pu=new Us,mu=new ta,gu=new ks,Wh=[],Xh=[],qh=new Float32Array(16),Zh=new Float32Array(9),$h=new Float32Array(4);function ms(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Wh[s];if(r===void 0&&(r=new Float32Array(s),Wh[s]=r),t!==0){i.toArray(r,0);for(let a=1,l=0;a!==t;++a)l+=e,n[a].toArray(r,l)}return r}function we(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Te(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function co(n,t){let e=Xh[t];e===void 0&&(e=new Int32Array(t),Xh[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function y0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function M0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;n.uniform2fv(this.addr,t),Te(e,t)}}function b0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(we(e,t))return;n.uniform3fv(this.addr,t),Te(e,t)}}function S0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;n.uniform4fv(this.addr,t),Te(e,t)}}function w0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(we(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Te(e,t)}else{if(we(e,i))return;$h.set(i),n.uniformMatrix2fv(this.addr,!1,$h),Te(e,i)}}function T0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(we(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Te(e,t)}else{if(we(e,i))return;Zh.set(i),n.uniformMatrix3fv(this.addr,!1,Zh),Te(e,i)}}function A0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(we(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Te(e,t)}else{if(we(e,i))return;qh.set(i),n.uniformMatrix4fv(this.addr,!1,qh),Te(e,i)}}function E0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function R0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;n.uniform2iv(this.addr,t),Te(e,t)}}function C0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;n.uniform3iv(this.addr,t),Te(e,t)}}function I0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;n.uniform4iv(this.addr,t),Te(e,t)}}function P0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function L0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;n.uniform2uiv(this.addr,t),Te(e,t)}}function D0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;n.uniform3uiv(this.addr,t),Te(e,t)}}function N0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;n.uniform4uiv(this.addr,t),Te(e,t)}}function ho(n){return n.version===0&&(n.compareFunction=Cl,n.needsUpdate=!0),n}function U0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=ho(fu):r=uu,e.setTexture2D(t||r,s)}function F0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||mu,s)}function O0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=ho(du):r=gu,e.setTextureCube(t||r,s)}function B0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||pu,s)}function z0(n){switch(n){case 5126:return y0;case 35664:return M0;case 35665:return b0;case 35666:return S0;case 35674:return w0;case 35675:return T0;case 35676:return A0;case 5124:case 35670:return E0;case 35667:case 35671:return R0;case 35668:case 35672:return C0;case 35669:case 35673:return I0;case 5125:return P0;case 36294:return L0;case 36295:return D0;case 36296:return N0;case 35678:case 36198:case 36298:case 36306:case 35682:return U0;case 35679:case 36299:case 36307:return F0;case 35680:case 36300:case 36308:case 36293:return O0;case 36289:case 36303:case 36311:case 36292:return B0}}function k0(n,t){n.uniform1fv(this.addr,t)}function H0(n,t){let e=ms(t,this.size,2);n.uniform2fv(this.addr,e)}function V0(n,t){let e=ms(t,this.size,3);n.uniform3fv(this.addr,e)}function G0(n,t){let e=ms(t,this.size,4);n.uniform4fv(this.addr,e)}function W0(n,t){let e=ms(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function X0(n,t){let e=ms(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function q0(n,t){let e=ms(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Z0(n,t){n.uniform1iv(this.addr,t)}function $0(n,t){n.uniform2iv(this.addr,t)}function Y0(n,t){n.uniform3iv(this.addr,t)}function Q0(n,t){n.uniform4iv(this.addr,t)}function J0(n,t){n.uniform1uiv(this.addr,t)}function K0(n,t){n.uniform2uiv(this.addr,t)}function j0(n,t){n.uniform3uiv(this.addr,t)}function tg(n,t){n.uniform4uiv(this.addr,t)}function eg(n,t,e){let i=this.cache,s=t.length,r=co(e,s);we(i,r)||(n.uniform1iv(this.addr,r),Te(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=ho(fu):a=uu;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||a,r[l])}function ng(n,t,e){let i=this.cache,s=t.length,r=co(e,s);we(i,r)||(n.uniform1iv(this.addr,r),Te(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||mu,r[a])}function ig(n,t,e){let i=this.cache,s=t.length,r=co(e,s);we(i,r)||(n.uniform1iv(this.addr,r),Te(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=ho(du):a=gu;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||a,r[l])}function sg(n,t,e){let i=this.cache,s=t.length,r=co(e,s);we(i,r)||(n.uniform1iv(this.addr,r),Te(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||pu,r[a])}function rg(n){switch(n){case 5126:return k0;case 35664:return H0;case 35665:return V0;case 35666:return G0;case 35674:return W0;case 35675:return X0;case 35676:return q0;case 5124:case 35670:return Z0;case 35667:case 35671:return $0;case 35668:case 35672:return Y0;case 35669:case 35673:return Q0;case 5125:return J0;case 36294:return K0;case 36295:return j0;case 36296:return tg;case 35678:case 36198:case 36298:case 36306:case 35682:return eg;case 35679:case 36299:case 36307:return ng;case 35680:case 36300:case 36308:case 36293:return ig;case 36289:case 36303:case 36311:case 36292:return sg}}var Wl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=z0(e.type)}},Xl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=rg(e.type)}},ql=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(t,e[l.id],i)}}},Vl=/(\w+)(\])?(\[|\.)?/g;function Yh(n,t){n.seq.push(t),n.map[t.id]=t}function ag(n,t,e){let i=n.name,s=i.length;for(Vl.lastIndex=0;;){let r=Vl.exec(i),a=Vl.lastIndex,l=r[1],c=r[2]==="]",o=r[3];if(c&&(l=l|0),o===void 0||o==="["&&a+2===s){Yh(e,o===void 0?new Wl(l,n,t):new Xl(l,n,t));break}else{let f=e.map[l];f===void 0&&(f=new ql(l),Yh(e,f)),e=f}}}var ps=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let l=t.getActiveUniform(e,a),c=t.getUniformLocation(e,l.name);ag(l,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let l=e[r],c=i[l.id];c.needsUpdate!==!1&&l.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Qh(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var og=37297,lg=0;function cg(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let l=a+1;i.push(`${l===t?">":" "} ${l}: ${e[a]}`)}return i.join(`
`)}var Jh=new Bt;function hg(n){Yt._getMatrix(Jh,Yt.workingColorSpace,n);let t=`mat3( ${Jh.elements.map(e=>e.toFixed(4))} )`;switch(Yt.getTransfer(n)){case Ls:return[t,"LinearTransferOETF"];case ie:return[t,"sRGBTransferOETF"];default:return Ut("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Kh(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+cg(n.getShaderSource(t),l)}else return r}function ug(n,t){let e=hg(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var fg={[ul]:"Linear",[fl]:"Reinhard",[dl]:"Cineon",[pl]:"ACESFilmic",[gl]:"AgX",[xl]:"Neutral",[ml]:"Custom"};function dg(n,t){let e=fg[t];return e===void 0?(Ut("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ao=new H;function pg(){Yt.getLuminanceCoefficients(ao);let n=ao.x.toFixed(4),t=ao.y.toFixed(4),e=ao.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function mg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ir).join(`
`)}function gg(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function xg(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,l=1;r.type===n.FLOAT_MAT2&&(l=2),r.type===n.FLOAT_MAT3&&(l=3),r.type===n.FLOAT_MAT4&&(l=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:l}}return e}function ir(n){return n!==""}function jh(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function tu(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var _g=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zl(n){return n.replace(_g,vg)}function vg(n,t){let e=Gt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Zl(e)}var yg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function eu(n){return n.replace(yg,Mg)}function Mg(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function nu(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var bg={[Zs]:"SHADOWMAP_TYPE_PCF",[hs]:"SHADOWMAP_TYPE_VSM"};function Sg(n){return bg[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var wg={[fs]:"ENVMAP_MODE_REFRACTION"};function Tg(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":wg[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ag={[hl]:"ENVMAP_BLENDING_MULTIPLY",[vh]:"ENVMAP_BLENDING_MIX",[yh]:"ENVMAP_BLENDING_ADD"};function Eg(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Ag[n.combine]||"ENVMAP_BLENDING_NONE"}function Rg(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,l=e.fragmentShader,c=Sg(e),o=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Tg(e),f=Eg(e),u=mg(e),m=gg(r),g=s.createProgram(),M,d,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ir).join(`
`),M.length>0&&(M+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ir).join(`
`),d.length>0&&(d+=`
`)):(M=[nu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ir).join(`
`),d=[nu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+o:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==On?"#define TONE_MAPPING":"",e.toneMapping!==On?Gt.tonemapping_pars_fragment:"",e.toneMapping!==On?dg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Gt.colorspace_pars_fragment,ug("linearToOutputTexel",e.outputColorSpace),pg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ir).join(`
`)),a=Zl(a),a=jh(a,e),a=tu(a,e),l=Zl(l),l=jh(l,e),l=tu(l,e),a=eu(a),l=eu(l),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,M=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,d=["#define varying in",e.glslVersion===Il?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Il?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let y=p+M+a,T=p+d+l,b=Qh(s,s.VERTEX_SHADER,y),A=Qh(s,s.FRAGMENT_SHADER,T);s.attachShader(g,b),s.attachShader(g,A),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function E(P){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(g)||"",k=s.getShaderInfoLog(b)||"",X=s.getShaderInfoLog(A)||"",C=L.trim(),z=k.trim(),W=X.trim(),V=!0,et=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,b,A);else{let N=Kh(s,b,"vertex"),K=Kh(s,A,"fragment");Ft("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+C+`
`+N+`
`+K)}else C!==""?Ut("WebGLProgram: Program Info Log:",C):(z===""||W==="")&&(et=!1);et&&(P.diagnostics={runnable:V,programLog:C,vertexShader:{log:z,prefix:M},fragmentShader:{log:W,prefix:d}})}s.deleteShader(b),s.deleteShader(A),x=new ps(s,g),S=xg(s,g)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let U=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(g,og)),U},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=lg++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=A,this}var Cg=0,$l=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Yl(t),e.set(t,i)),i}},Yl=class{constructor(t){this.id=Cg++,this.code=t,this.usedTimes=0}};function Ig(n){return n===mi||n===js||n===tr}function Pg(n,t,e,i,s,r){let a=new Fs,l=new $l,c=new Set,o=[],h=new Map,f=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(x){return c.add(x),x===0?"uv":`uv${x}`}function g(x,S,U,P,L,k){let X=P.fog,C=L.geometry,z=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?P.environment:null,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,V=t.get(x.envMap||z,W),et=u[x.type],N=i.precision;x.precision!==null&&(N=i.getMaxPrecision(x.precision),N!==x.precision&&Ut("WebGLProgram.getParameters:",x.precision,"not supported, using",N,"instead."));let K=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,tt=K!==void 0?K.length:0,vt=0;C.morphAttributes.position!==void 0&&(vt=1),C.morphAttributes.normal!==void 0&&(vt=2),C.morphAttributes.color!==void 0&&(vt=3);let Dt,$,dt,yt;if(et){let gt=zn[et];Dt=gt.vertexShader,$=gt.fragmentShader}else{Dt=x.vertexShader,$=x.fragmentShader;let gt=l.getVertexShaderStage(x),re=l.getFragmentShaderStage(x);l.update(x,gt,re),dt=gt.id,yt=re.id}let Ct=n.getRenderTarget(),mt=n.state.buffers.depth.getReversed(),Ot=L.isInstancedMesh===!0,ge=L.isBatchedMesh===!0,Pt=!!x.map,Kt=!!x.matcap,ne=!!V,qt=ne&&V.isPMREMTexture===!0,De=!!x.aoMap,be=!!x.lightMap,$e=!!x.bumpMap&&x.wireframe===!1,de=!!x.normalMap,Pn=!!x.displacementMap,Re=!!x.emissiveMap,an=!!x.metalnessMap,on=!!x.roughnessMap,ln=x.anisotropy>0,D=x.clearcoat>0,cn=x.diffuseRoughness>0,ue=x.dispersion>0,fe=x.retroreflectivity>0,pt=x.iridescence>0,Se=x.sheen>0,Nt=x.transmission>0,zt=ln&&!!x.anisotropyMap,w=D&&!!x.clearcoatMap,_=D&&!!x.clearcoatNormalMap,O=D&&!!x.clearcoatRoughnessMap,nt=cn&&!!x.diffuseRoughnessMap,j=pt&&!!x.iridescenceMap,rt=pt&&!!x.iridescenceThicknessMap,ut=Se&&!!x.sheenColorMap,Z=Se&&!!x.sheenRoughnessMap,Y=!!x.specularMap,ot=!!x.specularColorMap,R=!!x.specularIntensityMap,J=Nt&&!!x.transmissionMap,q=Nt&&!!x.thicknessMap,lt=!!x.gradientMap,st=!!x.alphaMap,at=x.alphaTest>0,Et=!!x.alphaHash,Vt=!!x.extensions,it=On;x.toneMapped&&(Ct===null||Ct.isXRRenderTarget===!0)&&(it=n.toneMapping);let It=qt?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Ht={shaderID:et,shaderType:x.type,shaderName:x.name,vertexShader:Dt,fragmentShader:$,defines:x.defines,customVertexShaderID:dt,customFragmentShaderID:yt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:N,batching:ge,batchingColor:ge&&L._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&L.instanceColor!==null,instancingMorph:Ot&&L.morphTexture!==null,outputColorSpace:Ct===null?n.outputColorSpace:Ct.isXRRenderTarget===!0?Ct.texture.colorSpace:Yt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Pt,matcap:Kt,envMap:ne,envMapMode:ne&&V.mapping,envMapPMREM:qt,envMapMaxLod:qt?It.length-1:null,envMapSize:qt?It[0].width:null,aoMap:De,lightMap:be,bumpMap:$e,normalMap:de,displacementMap:Pn,emissiveMap:Re,normalMapObjectSpace:de&&x.normalMapType===Sh,normalMapTangentSpace:de&&x.normalMapType===Al,packedNormalMap:de&&x.normalMapType===Al&&Ig(x.normalMap.format),metalnessMap:an,roughnessMap:on,anisotropy:ln,anisotropyMap:zt,clearcoat:D,clearcoatMap:w,clearcoatNormalMap:_,clearcoatRoughnessMap:O,diffuseRoughness:cn,diffuseRoughnessMap:nt,dispersion:ue,retroreflection:fe,iridescence:pt,iridescenceMap:j,iridescenceThicknessMap:rt,sheen:Se,sheenColorMap:ut,sheenRoughnessMap:Z,specularMap:Y,specularColorMap:ot,specularIntensityMap:R,transmission:Nt,transmissionMap:J,thicknessMap:q,gradientMap:lt,opaque:x.transparent===!1&&x.blending===us&&x.alphaToCoverage===!1,alphaMap:st,alphaTest:at,alphaHash:Et,combine:x.combine,mapUv:Pt&&m(x.map.channel),aoMapUv:De&&m(x.aoMap.channel),lightMapUv:be&&m(x.lightMap.channel),bumpMapUv:$e&&m(x.bumpMap.channel),normalMapUv:de&&m(x.normalMap.channel),displacementMapUv:Pn&&m(x.displacementMap.channel),emissiveMapUv:Re&&m(x.emissiveMap.channel),metalnessMapUv:an&&m(x.metalnessMap.channel),roughnessMapUv:on&&m(x.roughnessMap.channel),anisotropyMapUv:zt&&m(x.anisotropyMap.channel),clearcoatMapUv:w&&m(x.clearcoatMap.channel),clearcoatNormalMapUv:_&&m(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&m(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&m(x.diffuseRoughnessMap.channel),iridescenceMapUv:j&&m(x.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&m(x.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&m(x.sheenColorMap.channel),sheenRoughnessMapUv:Z&&m(x.sheenRoughnessMap.channel),specularMapUv:Y&&m(x.specularMap.channel),specularColorMapUv:ot&&m(x.specularColorMap.channel),specularIntensityMapUv:R&&m(x.specularIntensityMap.channel),transmissionMapUv:J&&m(x.transmissionMap.channel),thicknessMapUv:q&&m(x.thicknessMap.channel),alphaMapUv:st&&m(x.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(de||ln),vertexNormals:!!C.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!C.attributes.uv&&(Pt||st),fog:!!X,useFog:x.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||C.attributes.normal===void 0&&de===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:mt,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:vt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:k.filter(gt=>gt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&U.length>0,shadowMapType:n.shadowMap.type,toneMapping:it,decodeVideoTexture:Pt&&x.map.isVideoTexture===!0&&Yt.getTransfer(x.map.colorSpace)===ie,decodeVideoTextureEmissive:Re&&x.emissiveMap.isVideoTexture===!0&&Yt.getTransfer(x.emissiveMap.colorSpace)===ie,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===xn,flipSided:x.side===qe,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Vt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&x.extensions.multiDraw===!0||ge)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ht.vertexUv1s=c.has(1),Ht.vertexUv2s=c.has(2),Ht.vertexUv3s=c.has(3),c.clear(),Ht}function M(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let U in x.defines)S.push(U),S.push(x.defines[U]);return x.isRawShaderMaterial===!1&&(d(S,x),p(S,x),S.push(n.outputColorSpace)),S.push(x.customProgramCacheKey),S.join()}function d(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbes),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function p(x,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function y(x){let S=u[x.type],U;if(S){let P=zn[S];U=Oh.clone(P.uniforms)}else U=x.uniforms;return U}function T(x,S){let U=h.get(S);return U!==void 0?++U.usedTimes:(U=new Rg(n,S,x,s),o.push(U),h.set(S,U)),U}function b(x){if(--x.usedTimes===0){let S=o.indexOf(x);o[S]=o[o.length-1],o.pop(),h.delete(x.cacheKey),x.destroy()}}function A(x){l.remove(x)}function E(){l.dispose()}return{getParameters:g,getProgramCacheKey:M,getUniforms:y,acquireProgram:T,releaseProgram:b,releaseShaderCache:A,programs:o,dispose:E}}function Lg(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let l=n.get(a);return l===void 0&&(l={},n.set(a,l)),l}function i(a){n.delete(a)}function s(a,l,c){n.get(a)[l]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Dg(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function iu(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function su(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u){let m=0;return u.isInstancedMesh&&(m+=2),u.isSkinnedMesh&&(m+=1),m}function l(u,m,g,M,d,p){let y=n[t];return y===void 0?(y={id:u.id,object:u,geometry:m,material:g,materialVariant:a(u),groupOrder:M,renderOrder:u.renderOrder,z:d,group:p},n[t]=y):(y.id=u.id,y.object=u,y.geometry=m,y.material=g,y.materialVariant=a(u),y.groupOrder=M,y.renderOrder=u.renderOrder,y.z=d,y.group=p),t++,y}function c(u,m,g,M,d,p,y){y.reversedDepth===!0&&(d=-d);let T=l(u,m,g,M,d,p);g.transmission>0?i.push(T):g.transparent===!0?s.push(T):e.push(T)}function o(u,m,g,M,d,p){let y=l(u,m,g,M,d,p);g.transmission>0?i.unshift(y):g.transparent===!0?s.unshift(y):e.unshift(y)}function h(u,m){e.length>1&&e.sort(u||Dg),i.length>1&&i.sort(m||iu),s.length>1&&s.sort(m||iu)}function f(){for(let u=t,m=n.length;u<m;u++){let g=n[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:c,unshift:o,finish:f,sort:h}}function Ng(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new su,n.set(i,[a])):s>=r.length?(a=new su,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Ug(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new H,color:new Wt};break;case"SpotLight":e={position:new H,direction:new H,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new H,halfWidth:new H,halfHeight:new H};break}return n[t.id]=e,e}}}function Fg(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Og=0;function Bg(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function zg(n){let t=new Ug,e=Fg(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)i.probe.push(new H);let s=new H,r=new xe,a=new xe;function l(o){let h=0,f=0,u=0;for(let k=0;k<9;k++)i.probe[k].set(0,0,0);let m=0,g=0,M=0,d=0,p=0,y=0,T=0,b=0,A=0,E=0,x=0,S=0,U=0,P=0;o.sort(Bg);for(let k=0,X=o.length;k<X;k++){let C=o[k],z=C.color,W=C.intensity,V=C.distance,et=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===mi?et=C.shadow.map.texture:et=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=z.r*W,f+=z.g*W,u+=z.b*W;else if(C.isLightProbe){for(let N=0;N<9;N++)i.probe[N].addScaledVector(C.sh.coefficients[N],W);P++}else if(C.isSunLight){let N=t.get(C);if(N.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let K=C.shadow,tt=e.get(C);tt.shadowIntensity=K.intensity,tt.shadowBias=K.bias,tt.shadowNormalBias=K.normalBias,tt.shadowRadius=K.radius,tt.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),i.sunShadow[g]=tt,i.sunShadowMap[g]=et;let vt=K.getViewportCount();for(let Dt=0;Dt<vt;Dt++)i.sunShadowMatrix[M+Dt]=K.getMatrix(Dt),i.sunShadowCascade[M+Dt]=K._cascadeData[Dt];M+=vt,g++}i.sun[m]=N,m++}else if(C.isDirectionalLight){let N=t.get(C);if(N.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let K=C.shadow,tt=e.get(C);tt.shadowIntensity=K.intensity,tt.shadowBias=K.bias,tt.shadowNormalBias=K.normalBias,tt.shadowRadius=K.radius,tt.shadowMapSize=K.mapSize,i.directionalShadow[d]=tt,i.directionalShadowMap[d]=et,i.directionalShadowMatrix[d]=C.shadow.matrix,A++}i.directional[d]=N,d++}else if(C.isSpotLight){let N=t.get(C);N.position.setFromMatrixPosition(C.matrixWorld),N.color.copy(z).multiplyScalar(W),N.distance=V,N.coneCos=Math.cos(C.angle),N.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),N.decay=C.decay,i.spot[y]=N;let K=C.shadow;if(C.map&&(i.spotLightMap[S]=C.map,S++,K.updateMatrices(C),C.castShadow&&U++),i.spotLightMatrix[y]=K.matrix,C.castShadow){let tt=e.get(C);tt.shadowIntensity=K.intensity,tt.shadowBias=K.bias,tt.shadowNormalBias=K.normalBias,tt.shadowRadius=K.radius,tt.shadowMapSize=K.mapSize,i.spotShadow[y]=tt,i.spotShadowMap[y]=et,x++}y++}else if(C.isRectAreaLight){let N=t.get(C);N.color.copy(z).multiplyScalar(W),N.halfWidth.set(C.width*.5,0,0),N.halfHeight.set(0,C.height*.5,0),i.rectArea[T]=N,T++}else if(C.isPointLight){let N=t.get(C);if(N.color.copy(C.color).multiplyScalar(C.intensity),N.distance=C.distance,N.decay=C.decay,C.castShadow){let K=C.shadow,tt=e.get(C);tt.shadowIntensity=K.intensity,tt.shadowBias=K.bias,tt.shadowNormalBias=K.normalBias,tt.shadowRadius=K.radius,tt.shadowMapSize=K.mapSize,tt.shadowCameraNear=K.camera.near,tt.shadowCameraFar=K.camera.far,i.pointShadow[p]=tt,i.pointShadowMap[p]=et,i.pointShadowMatrix[p]=C.shadow.matrix,E++}i.point[p]=N,p++}else if(C.isHemisphereLight){let N=t.get(C);N.skyColor.copy(C.color).multiplyScalar(W),N.groundColor.copy(C.groundColor).multiplyScalar(W),i.hemi[b]=N,b++}}T>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xt.LTC_FLOAT_1,i.rectAreaLTC2=xt.LTC_FLOAT_2):(i.rectAreaLTC1=xt.LTC_HALF_1,i.rectAreaLTC2=xt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let L=i.hash;(L.sunLength!==m||L.directionalLength!==d||L.pointLength!==p||L.spotLength!==y||L.rectAreaLength!==T||L.hemiLength!==b||L.numSunShadows!==g||L.numDirectionalShadows!==A||L.numPointShadows!==E||L.numSpotShadows!==x||L.numSpotMaps!==S||L.numLightProbes!==P)&&(i.sun.length=m,i.directional.length=d,i.spot.length=y,i.rectArea.length=T,i.point.length=p,i.hemi.length=b,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=M,i.sunShadowCascade.length=M,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+S-U,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=U,i.numLightProbes=P,L.sunLength=m,L.directionalLength=d,L.pointLength=p,L.spotLength=y,L.rectAreaLength=T,L.hemiLength=b,L.numSunShadows=g,L.numDirectionalShadows=A,L.numPointShadows=E,L.numSpotShadows=x,L.numSpotMaps=S,L.numLightProbes=P,i.version=Og++)}function c(o,h){let f=0,u=0,m=0,g=0,M=0,d=0,p=h.matrixWorldInverse;for(let y=0,T=o.length;y<T;y++){let b=o[y];if(b.isSunLight){let A=i.sun[f];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(p),f++}else if(b.isDirectionalLight){let A=i.directional[u];A.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),u++}else if(b.isSpotLight){let A=i.spot[g];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(p),A.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),g++}else if(b.isRectAreaLight){let A=i.rectArea[M];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(p),a.identity(),r.copy(b.matrixWorld),r.premultiply(p),a.extractRotation(r),A.halfWidth.set(b.width*.5,0,0),A.halfHeight.set(0,b.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),M++}else if(b.isPointLight){let A=i.point[m];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(p),m++}else if(b.isHemisphereLight){let A=i.hemi[d];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(p),d++}}}return{setup:l,setupView:c,state:i}}function ru(n){let t=new zg(n),e=[],i=[],s=[];function r(f){h.camera=f,e.length=0,i.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function l(f){i.push(f)}function c(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function o(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:o,pushLight:a,pushShadow:l}}function kg(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),l;return a===void 0?(l=new ru(n),t.set(s,[l])):r>=a.length?(l=new ru(n),a.push(l)):l=a[r],l}function i(){t=new WeakMap}return{get:e,dispose:i}}var Hg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Vg=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Gg=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],Wg=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],au=new xe,nr=new H,Gl=new H;function Xg(n,t,e){let i=new Ei,s=new jt,r=new jt,a=new he,l=new aa,c=new oa,o={},h=e.maxTextureSize,f={[pi]:qe,[qe]:pi,[xn]:xn},u=new gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new jt},radius:{value:4}},vertexShader:Hg,fragmentShader:Vg}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let g=new mn;g.setAttribute("position",new ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Ye(g,u),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zs;let p=this.type;this.render=function(E,x,S){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||E.length===0)return;this.type===th&&(Ut("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Zs);let U=n.getRenderTarget(),P=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),k=n.state;k.setBlending(Ri),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let X=p!==this.type;X&&x.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(z=>z.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,z=E.length;C<z;C++){let W=E[C],V=W.shadow;if(V===void 0){Ut("WebGLShadowMap:",W,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let et=V.getFrameExtents();s.multiply(et),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/et.x),s.x=r.x*et.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/et.y),s.y=r.y*et.y,V.mapSize.y=r.y));let N=n.state.buffers.depth.getReversed();if(V.camera._reversedDepth=N,V.map===null||X===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===hs){if(W.isPointLight){Ut("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new je(s.x,s.y,{format:mi,type:En,minFilter:Xe,magFilter:Xe,generateMipmaps:!1}),V.map.texture.name=W.name+".shadowMap",V.map.depthTexture=new Yn(s.x,s.y,An),V.map.depthTexture.name=W.name+".shadowMapDepth",V.map.depthTexture.format=$n,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Le,V.map.depthTexture.magFilter=Le}else W.isPointLight?(V.map=new sr(s.x),V.map.depthTexture=new Vs(s.x,Tn)):(V.map=new je(s.x,s.y),V.map.depthTexture=new Yn(s.x,s.y,Tn)),V.map.depthTexture.name=W.name+".shadowMap",V.map.depthTexture.format=$n,this.type===Zs?(V.map.depthTexture.compareFunction=N?Rl:El,V.map.depthTexture.minFilter=Xe,V.map.depthTexture.magFilter=Xe):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Le,V.map.depthTexture.magFilter=Le);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let K=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();W.isPointLight!==!0&&V.updateMatrices(W,S);let tt=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:S.layers;for(let vt=0;vt<K;vt++){let Dt=V.getCamera(vt);if(W.isPointLight){let $=V.camera,dt=V.matrix,yt=W.distance||$.far;yt!==$.far&&($.far=yt,$.updateProjectionMatrix()),nr.setFromMatrixPosition(W.matrixWorld),$.position.copy(nr),Gl.copy($.position),Gl.add(Gg[vt]),$.up.copy(Wg[vt]),$.lookAt(Gl),$.updateMatrixWorld(),dt.makeTranslation(-nr.x,-nr.y,-nr.z),au.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),V._frustum.setFromProjectionMatrix(au,$.coordinateSystem,$.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)n.setRenderTarget(V.map,vt),n.clear();else{vt===0&&(n.setRenderTarget(V.map),n.clear());let $=V.getViewport(vt);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),k.viewport(a)}i=V.getFrustum(vt),b(x,S,Dt,W,tt,this.type)}V.isPointLightShadow!==!0&&this.type===hs&&y(V,S),V.needsUpdate=!1}p=this.type,d.needsUpdate=!1,n.setRenderTarget(U,P,L)};function y(E,x){let S=t.update(M);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,m.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),E.mapPass===null?E.mapPass=new je(s.x,s.y,{format:mi,type:En}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(x,null,S,u,M,null),m.uniforms.shadow_pass.value=E.mapPass.texture,m.uniforms.resolution.value.set(E.map.width,E.map.height),m.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(x,null,S,m,M,null)}function T(E,x,S,U){let P=null,L=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(L!==void 0)P=L;else if(P=S.isPointLight===!0?c:l,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let k=P.uuid,X=x.uuid,C=o[k];C===void 0&&(C={},o[k]=C);let z=C[X];z===void 0&&(z=P.clone(),C[X]=z,x.addEventListener("dispose",A)),P=z}if(P.visible=x.visible,P.wireframe=x.wireframe,U===hs?P.side=x.shadowSide!==null?x.shadowSide:x.side:P.side=x.shadowSide!==null?x.shadowSide:f[x.side],P.alphaMap=x.alphaMap,P.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,P.map=x.map,P.clipShadows=x.clipShadows,P.clippingPlanes=x.clippingPlanes,P.clipIntersection=x.clipIntersection,P.displacementMap=x.displacementMap,P.displacementScale=x.displacementScale,P.displacementBias=x.displacementBias,P.wireframeLinewidth=x.wireframeLinewidth,P.linewidth=x.linewidth,S.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let k=n.properties.get(P);k.light=S}return P}function b(E,x,S,U,P,L){if(E.visible===!1)return;if(E.layers.test(P)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&L===hs)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);let C=t.update(E),z=E.material;if(Array.isArray(z)){let W=C.groups;for(let V=0,et=W.length;V<et;V++){let N=W[V],K=z[N.materialIndex];if(K&&K.visible){let tt=T(E,K,U,L);E.onBeforeShadow(n,E,x,S,C,tt,N),n.renderBufferDirect(S,null,C,tt,E,N),E.onAfterShadow(n,E,x,S,C,tt,N)}}}else if(z.visible){let W=T(E,z,U,L);E.onBeforeShadow(n,E,x,S,C,W,null),n.renderBufferDirect(S,null,C,W,E,null),E.onAfterShadow(n,E,x,S,C,W,null)}}let X=E.children;for(let C=0,z=X.length;C<z;C++)b(X[C],x,S,U,P,L)}function A(E){E.target.removeEventListener("dispose",A);for(let S in o){let U=o[S],P=E.target.uuid;P in U&&(U[P].dispose(),delete U[P])}}}function qg(n,t){function e(){let R=!1,J=new he,q=null,lt=new he(0,0,0,0);return{setMask:function(st){q!==st&&!R&&(n.colorMask(st,st,st,st),q=st)},setLocked:function(st){R=st},setClear:function(st,at,Et,Vt,it){it===!0&&(st*=Vt,at*=Vt,Et*=Vt),J.set(st,at,Et,Vt),lt.equals(J)===!1&&(n.clearColor(st,at,Et,Vt),lt.copy(J))},reset:function(){R=!1,q=null,lt.set(-1,0,0,0)}}}function i(){let R=!1,J=!1,q=null,lt=null,st=null;return{setReversed:function(at){if(J!==at){let Et=t.get("EXT_clip_control");at?Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.ZERO_TO_ONE_EXT):Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.NEGATIVE_ONE_TO_ONE_EXT),J=at;let Vt=st;st=null,this.setClear(Vt)}},getReversed:function(){return J},setTest:function(at){at?mt(n.DEPTH_TEST):Ot(n.DEPTH_TEST)},setMask:function(at){q!==at&&!R&&(n.depthMask(at),q=at)},setFunc:function(at){if(J&&(at=Nh[at]),lt!==at){switch(at){case Hr:n.depthFunc(n.NEVER);break;case Vr:n.depthFunc(n.ALWAYS);break;case Gr:n.depthFunc(n.LESS);break;case ns:n.depthFunc(n.LEQUAL);break;case Wr:n.depthFunc(n.EQUAL);break;case Xr:n.depthFunc(n.GEQUAL);break;case qr:n.depthFunc(n.GREATER);break;case Zr:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}lt=at}},setLocked:function(at){R=at},setClear:function(at){st!==at&&(st=at,J&&(at=1-at),n.clearDepth(at))},reset:function(){R=!1,q=null,lt=null,st=null,J=!1}}}function s(){let R=!1,J=null,q=null,lt=null,st=null,at=null,Et=null,Vt=null,it=null;return{setTest:function(It){R||(It?mt(n.STENCIL_TEST):Ot(n.STENCIL_TEST))},setMask:function(It){J!==It&&!R&&(n.stencilMask(It),J=It)},setFunc:function(It,Ht,gt){(q!==It||lt!==Ht||st!==gt)&&(n.stencilFunc(It,Ht,gt),q=It,lt=Ht,st=gt)},setOp:function(It,Ht,gt){(at!==It||Et!==Ht||Vt!==gt)&&(n.stencilOp(It,Ht,gt),at=It,Et=Ht,Vt=gt)},setLocked:function(It){R=It},setClear:function(It){it!==It&&(n.clearStencil(It),it=It)},reset:function(){R=!1,J=null,q=null,lt=null,st=null,at=null,Et=null,Vt=null,it=null}}}let r=new e,a=new i,l=new s,c={},o=new WeakMap,h={},f={},u={},m=new WeakMap,g=[],M=null,d=!1,p=null,y=null,T=null,b=null,A=null,E=null,x=null,S=new Wt(0,0,0),U=0,P=!1,L=null,k=null,X=null,C=null,z=null,W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,et=0,N=n.getParameter(n.VERSION);N.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(N)[1]),V=et>=1):N.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),V=et>=2);let K=null,tt={},vt=n.getParameter(n.SCISSOR_BOX),Dt=n.getParameter(n.VIEWPORT),$=new he().fromArray(vt),dt=new he().fromArray(Dt);function yt(R,J,q,lt){let st=new Uint8Array(4),at=n.createTexture();n.bindTexture(R,at),n.texParameteri(R,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(R,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Et=0;Et<q;Et++)R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY?n.texImage3D(J,0,n.RGBA,1,1,lt,0,n.RGBA,n.UNSIGNED_BYTE,st):n.texImage2D(J+Et,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,st);return at}let Ct={};Ct[n.TEXTURE_2D]=yt(n.TEXTURE_2D,n.TEXTURE_2D,1),Ct[n.TEXTURE_CUBE_MAP]=yt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ct[n.TEXTURE_2D_ARRAY]=yt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ct[n.TEXTURE_3D]=yt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),mt(n.DEPTH_TEST),a.setFunc(ns),$e(!1),de(sl),mt(n.CULL_FACE),De(Ri);function mt(R){h[R]!==!0&&(n.enable(R),h[R]=!0)}function Ot(R){h[R]!==!1&&(n.disable(R),h[R]=!1)}function ge(R,J){return u[R]!==J?(n.bindFramebuffer(R,J),u[R]=J,R===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=J),R===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=J),!0):!1}function Pt(R,J){let q=g,lt=!1;if(R){q=m.get(J),q===void 0&&(q=[],m.set(J,q));let st=R.textures;if(q.length!==st.length||q[0]!==n.COLOR_ATTACHMENT0){for(let at=0,Et=st.length;at<Et;at++)q[at]=n.COLOR_ATTACHMENT0+at;q.length=st.length,lt=!0}}else q[0]!==n.BACK&&(q[0]=n.BACK,lt=!0);lt&&n.drawBuffers(q)}function Kt(R){return M!==R?(n.useProgram(R),M=R,!0):!1}let ne={[Ci]:n.FUNC_ADD,[nh]:n.FUNC_SUBTRACT,[ih]:n.FUNC_REVERSE_SUBTRACT};ne[sh]=n.MIN,ne[rh]=n.MAX;let qt={[ah]:n.ZERO,[oh]:n.ONE,[lh]:n.SRC_COLOR,[ll]:n.SRC_ALPHA,[ph]:n.SRC_ALPHA_SATURATE,[fh]:n.DST_COLOR,[hh]:n.DST_ALPHA,[ch]:n.ONE_MINUS_SRC_COLOR,[cl]:n.ONE_MINUS_SRC_ALPHA,[dh]:n.ONE_MINUS_DST_COLOR,[uh]:n.ONE_MINUS_DST_ALPHA,[mh]:n.CONSTANT_COLOR,[gh]:n.ONE_MINUS_CONSTANT_COLOR,[xh]:n.CONSTANT_ALPHA,[_h]:n.ONE_MINUS_CONSTANT_ALPHA};function De(R,J,q,lt,st,at,Et,Vt,it,It){if(R===Ri){d===!0&&(Ot(n.BLEND),d=!1);return}if(d===!1&&(mt(n.BLEND),d=!0),R!==eh){if(R!==p||It!==P){if((y!==Ci||A!==Ci)&&(n.blendEquation(n.FUNC_ADD),y=Ci,A=Ci),It)switch(R){case us:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case rl:n.blendFunc(n.ONE,n.ONE);break;case al:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ol:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ft("WebGLState: Invalid blending: ",R);break}else switch(R){case us:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case rl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case al:Ft("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ol:Ft("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ft("WebGLState: Invalid blending: ",R);break}T=null,b=null,E=null,x=null,S.set(0,0,0),U=0,p=R,P=It}return}st=st||J,at=at||q,Et=Et||lt,(J!==y||st!==A)&&(n.blendEquationSeparate(ne[J],ne[st]),y=J,A=st),(q!==T||lt!==b||at!==E||Et!==x)&&(n.blendFuncSeparate(qt[q],qt[lt],qt[at],qt[Et]),T=q,b=lt,E=at,x=Et),(Vt.equals(S)===!1||it!==U)&&(n.blendColor(Vt.r,Vt.g,Vt.b,it),S.copy(Vt),U=it),p=R,P=!1}function be(R,J){R.side===xn?Ot(n.CULL_FACE):mt(n.CULL_FACE);let q=R.side===qe;J&&(q=!q),$e(q),R.blending===us&&R.transparent===!1?De(Ri):De(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),a.setFunc(R.depthFunc),a.setTest(R.depthTest),a.setMask(R.depthWrite),r.setMask(R.colorWrite);let lt=R.stencilWrite;l.setTest(lt),lt&&(l.setMask(R.stencilWriteMask),l.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),l.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),Re(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?mt(n.SAMPLE_ALPHA_TO_COVERAGE):Ot(n.SAMPLE_ALPHA_TO_COVERAGE)}function $e(R){L!==R&&(R?n.frontFace(n.CW):n.frontFace(n.CCW),L=R)}function de(R){R!==Kc?(mt(n.CULL_FACE),R!==k&&(R===sl?n.cullFace(n.BACK):R===jc?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ot(n.CULL_FACE),k=R}function Pn(R){R!==X&&(V&&n.lineWidth(R),X=R)}function Re(R,J,q){R?(mt(n.POLYGON_OFFSET_FILL),(C!==J||z!==q)&&(C=J,z=q,a.getReversed()&&(J=-J,q=-q),n.polygonOffset(J,q))):Ot(n.POLYGON_OFFSET_FILL)}function an(R){R?mt(n.SCISSOR_TEST):Ot(n.SCISSOR_TEST)}function on(R){R===void 0&&(R=n.TEXTURE0+W-1),K!==R&&(n.activeTexture(R),K=R)}function ln(R,J,q){q===void 0&&(K===null?q=n.TEXTURE0+W-1:q=K);let lt=tt[q];lt===void 0&&(lt={type:void 0,texture:void 0},tt[q]=lt),(lt.type!==R||lt.texture!==J)&&(K!==q&&(n.activeTexture(q),K=q),n.bindTexture(R,J||Ct[R]),lt.type=R,lt.texture=J)}function D(){let R=tt[K];R!==void 0&&R.type!==void 0&&(n.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function cn(){try{n.compressedTexImage2D(...arguments)}catch(R){Ft("WebGLState:",R)}}function ue(){try{n.compressedTexImage3D(...arguments)}catch(R){Ft("WebGLState:",R)}}function fe(){try{n.texSubImage2D(...arguments)}catch(R){Ft("WebGLState:",R)}}function pt(){try{n.texSubImage3D(...arguments)}catch(R){Ft("WebGLState:",R)}}function Se(){try{n.compressedTexSubImage2D(...arguments)}catch(R){Ft("WebGLState:",R)}}function Nt(){try{n.compressedTexSubImage3D(...arguments)}catch(R){Ft("WebGLState:",R)}}function zt(){try{n.texStorage2D(...arguments)}catch(R){Ft("WebGLState:",R)}}function w(){try{n.texStorage3D(...arguments)}catch(R){Ft("WebGLState:",R)}}function _(){try{n.texImage2D(...arguments)}catch(R){Ft("WebGLState:",R)}}function O(){try{n.texImage3D(...arguments)}catch(R){Ft("WebGLState:",R)}}function nt(R){return f[R]!==void 0?f[R]:n.getParameter(R)}function j(R,J){f[R]!==J&&(n.pixelStorei(R,J),f[R]=J)}function rt(R){$.equals(R)===!1&&(n.scissor(R.x,R.y,R.z,R.w),$.copy(R))}function ut(R){dt.equals(R)===!1&&(n.viewport(R.x,R.y,R.z,R.w),dt.copy(R))}function Z(R,J){let q=o.get(J);q===void 0&&(q=new WeakMap,o.set(J,q));let lt=q.get(R);lt===void 0&&(lt=n.getUniformBlockIndex(J,R.name),n.uniformBlockBinding(J,lt,lt),q.set(R,lt))}function Y(R,J,q){let st=o.get(J).get(R);c[st]!==q&&(n.bindBufferBase(n.UNIFORM_BUFFER,st,q),c[st]=q)}function ot(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},K=null,tt={},u={},c={},m=new WeakMap,g=[],M=null,d=!1,p=null,y=null,T=null,b=null,A=null,E=null,x=null,S=new Wt(0,0,0),U=0,P=!1,L=null,k=null,X=null,C=null,z=null,$.set(0,0,n.canvas.width,n.canvas.height),dt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:mt,disable:Ot,bindFramebuffer:ge,drawBuffers:Pt,useProgram:Kt,setBlending:De,setMaterial:be,setFlipSided:$e,setCullFace:de,setLineWidth:Pn,setPolygonOffset:Re,setScissorTest:an,activeTexture:on,bindTexture:ln,unbindTexture:D,compressedTexImage2D:cn,compressedTexImage3D:ue,texImage2D:_,texImage3D:O,pixelStorei:j,getParameter:nt,updateUBOMapping:Z,uniformBlockBinding:Y,texStorage2D:zt,texStorage3D:w,texSubImage2D:fe,texSubImage3D:pt,compressedTexSubImage2D:Se,compressedTexSubImage3D:Nt,scissor:rt,viewport:ut,reset:ot}}function Zg(n,t,e,i,s,r,a){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),o=new jt,h=new WeakMap,f=new Set,u,m=new WeakMap,g=new Set,M=new FinalizationRegistry(w=>g.delete(w)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(w,_){return d?new OffscreenCanvas(w,_):Ns("canvas")}function y(w,_,O){let nt=1,j=zt(w);if((j.width>O||j.height>O)&&(nt=O/Math.max(j.width,j.height)),nt<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let rt=Math.floor(nt*j.width),ut=Math.floor(nt*j.height);u===void 0&&(u=p(rt,ut));let Z=_?p(rt,ut):u;return Z.width=rt,Z.height=ut,Z.getContext("2d").drawImage(w,0,0,rt,ut),Ut("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+rt+"x"+ut+")."),Z}else return"data"in w&&Ut("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),w;return w}function T(w){return w.generateMipmaps}function b(w){n.generateMipmap(w)}function A(w){return w.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?n.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(w,_,O,nt,j,rt=!1){if(w!==null){if(n[w]!==void 0)return n[w];Ut("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let ut;nt&&(ut=t.get("EXT_texture_norm16"),ut||Ut("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=_;if(_===n.RED&&(O===n.FLOAT&&(Z=n.R32F),O===n.HALF_FLOAT&&(Z=n.R16F),O===n.UNSIGNED_BYTE&&(Z=n.R8),O===n.UNSIGNED_SHORT&&ut&&(Z=ut.R16_EXT),O===n.SHORT&&ut&&(Z=ut.R16_SNORM_EXT)),_===n.RED_INTEGER&&(O===n.UNSIGNED_BYTE&&(Z=n.R8UI),O===n.UNSIGNED_SHORT&&(Z=n.R16UI),O===n.UNSIGNED_INT&&(Z=n.R32UI),O===n.BYTE&&(Z=n.R8I),O===n.SHORT&&(Z=n.R16I),O===n.INT&&(Z=n.R32I)),_===n.RG&&(O===n.FLOAT&&(Z=n.RG32F),O===n.HALF_FLOAT&&(Z=n.RG16F),O===n.UNSIGNED_BYTE&&(Z=n.RG8),O===n.UNSIGNED_SHORT&&ut&&(Z=ut.RG16_EXT),O===n.SHORT&&ut&&(Z=ut.RG16_SNORM_EXT)),_===n.RG_INTEGER&&(O===n.UNSIGNED_BYTE&&(Z=n.RG8UI),O===n.UNSIGNED_SHORT&&(Z=n.RG16UI),O===n.UNSIGNED_INT&&(Z=n.RG32UI),O===n.BYTE&&(Z=n.RG8I),O===n.SHORT&&(Z=n.RG16I),O===n.INT&&(Z=n.RG32I)),_===n.RGB_INTEGER&&(O===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),O===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),O===n.UNSIGNED_INT&&(Z=n.RGB32UI),O===n.BYTE&&(Z=n.RGB8I),O===n.SHORT&&(Z=n.RGB16I),O===n.INT&&(Z=n.RGB32I)),_===n.RGBA_INTEGER&&(O===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),O===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),O===n.UNSIGNED_INT&&(Z=n.RGBA32UI),O===n.BYTE&&(Z=n.RGBA8I),O===n.SHORT&&(Z=n.RGBA16I),O===n.INT&&(Z=n.RGBA32I)),_===n.RGB&&(O===n.UNSIGNED_SHORT&&ut&&(Z=ut.RGB16_EXT),O===n.SHORT&&ut&&(Z=ut.RGB16_SNORM_EXT),O===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),O===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),_===n.RGBA){let Y=rt?Ls:Yt.getTransfer(j);O===n.FLOAT&&(Z=n.RGBA32F),O===n.HALF_FLOAT&&(Z=n.RGBA16F),O===n.UNSIGNED_BYTE&&(Z=Y===ie?n.SRGB8_ALPHA8:n.RGBA8),O===n.UNSIGNED_SHORT&&ut&&(Z=ut.RGBA16_EXT),O===n.SHORT&&ut&&(Z=ut.RGBA16_SNORM_EXT),O===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),O===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function x(w,_){let O;return w?_===null||_===Tn||_===Pi?O=n.DEPTH24_STENCIL8:_===An?O=n.DEPTH32F_STENCIL8:_===ds&&(O=n.DEPTH24_STENCIL8,Ut("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Tn||_===Pi?O=n.DEPTH_COMPONENT24:_===An?O=n.DEPTH_COMPONENT32F:_===ds&&(O=n.DEPTH_COMPONENT16),O}function S(w,_){return T(w)===!0||w.isFramebufferTexture&&w.minFilter!==Le&&w.minFilter!==Xe?Math.log2(Math.max(_.width,_.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?_.mipmaps.length:1}function U(w){let _=new WeakRef(w);i.get(w).__ref=_,g.add(_),M.register(w,_,_)}function P(w){let _=i.get(w).__ref;_!==void 0&&(g.delete(_),M.unregister(_))}function L(w){X(w.target)}function k(w){C(w.target)}function X(w){w.removeEventListener("dispose",L),P(w),W(w),w.isVideoTexture&&h.delete(w),w.isHTMLTexture&&f.delete(w)}function C(w){w.removeEventListener("dispose",k),P(w),et(w)}function z(){for(let w of g){let _=w.deref();_!==void 0&&(_.isRenderTarget===!0?C(_):X(_))}g.clear(),f.clear()}function W(w){let _=i.get(w);if(_.__webglInit===void 0)return;let O=w.source,nt=m.get(O);if(nt){let j=nt[_.__cacheKey];j.usedTimes--,j.usedTimes===0&&V(w),Object.keys(nt).length===0&&m.delete(O)}i.remove(w)}function V(w){let _=i.get(w);n.deleteTexture(_.__webglTexture);let O=w.source,nt=m.get(O);delete nt[_.__cacheKey],a.memory.textures--}function et(w){let _=i.get(w);_.__depthDisposeCallback&&_.__depthDisposeCallback();let O=w.depthTexture;if(O&&O.renderTarget===w&&X(O),w.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(_.__webglFramebuffer[j]))for(let rt=0;rt<_.__webglFramebuffer[j].length;rt++)n.deleteFramebuffer(_.__webglFramebuffer[j][rt]);else n.deleteFramebuffer(_.__webglFramebuffer[j]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[j])}else{if(Array.isArray(_.__webglFramebuffer))for(let j=0;j<_.__webglFramebuffer.length;j++)n.deleteFramebuffer(_.__webglFramebuffer[j]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let j=0;j<_.__webglColorRenderbuffer.length;j++)_.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[j]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let nt=w.textures;for(let j=0,rt=nt.length;j<rt;j++){let ut=i.get(nt[j]);ut.__webglTexture&&(n.deleteTexture(ut.__webglTexture),a.memory.textures--),i.remove(nt[j])}i.remove(w)}let N=0;function K(){N=0}function tt(){return N}function vt(w){N=w}function Dt(){let w=N;return w>=s.maxTextures&&Ut("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),N+=1,w}function $(w){let _=[];return _.push(w.wrapS),_.push(w.wrapT),_.push(w.wrapR||0),_.push(w.magFilter),_.push(w.minFilter),_.push(w.anisotropy),_.push(w.internalFormat),_.push(w.format),_.push(w.type),_.push(w.generateMipmaps),_.push(w.mipmapsAutoUpdate),_.push(w.premultiplyAlpha),_.push(w.flipY),_.push(w.unpackAlignment),_.push(w.colorSpace),_.join()}function dt(w,_){let O=i.get(w);if(w.isVideoTexture&&Se(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&O.__version!==w.version){let nt=w.image;if(nt===null)Ut("WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)Ut("WebGLRenderer: Texture marked for update but image is incomplete");else{be(O,w,_);return}}else w.isExternalTexture&&(O.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,O.__webglTexture,n.TEXTURE0+_)}function yt(w,_){let O=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&O.__version!==w.version){be(O,w,_);return}else w.isExternalTexture&&(O.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,O.__webglTexture,n.TEXTURE0+_)}function Ct(w,_){let O=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&O.__version!==w.version){be(O,w,_);return}e.bindTexture(n.TEXTURE_3D,O.__webglTexture,n.TEXTURE0+_)}function mt(w,_){let O=i.get(w);if(w.version>0&&O.__version!==w.version){$e(O,w,_);return}e.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+_)}let Ot={[$r]:n.REPEAT,[Nn]:n.CLAMP_TO_EDGE,[Yr]:n.MIRRORED_REPEAT},ge={[Le]:n.NEAREST,[Mh]:n.NEAREST_MIPMAP_NEAREST,[$s]:n.NEAREST_MIPMAP_LINEAR,[Xe]:n.LINEAR,[ba]:n.LINEAR_MIPMAP_NEAREST,[Qn]:n.LINEAR_MIPMAP_LINEAR},Pt={[Th]:n.NEVER,[Cl]:n.ALWAYS,[Ah]:n.LESS,[El]:n.LEQUAL,[Eh]:n.EQUAL,[Rl]:n.GEQUAL,[Rh]:n.GREATER,[Ch]:n.NOTEQUAL};function Kt(w,_){if(_.type===An&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===Xe||_.magFilter===ba||_.magFilter===$s||_.magFilter===Qn||_.minFilter===Xe||_.minFilter===ba||_.minFilter===$s||_.minFilter===Qn)&&Ut("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(w,n.TEXTURE_WRAP_S,Ot[_.wrapS]),n.texParameteri(w,n.TEXTURE_WRAP_T,Ot[_.wrapT]),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,Ot[_.wrapR]),n.texParameteri(w,n.TEXTURE_MAG_FILTER,ge[_.magFilter]),n.texParameteri(w,n.TEXTURE_MIN_FILTER,ge[_.minFilter]),_.compareFunction&&(n.texParameteri(w,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(w,n.TEXTURE_COMPARE_FUNC,Pt[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Le||_.minFilter!==$s&&_.minFilter!==Qn||_.type===An&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){let O=t.get("EXT_texture_filter_anisotropic");n.texParameterf(w,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function ne(w,_){let O=!1;w.__webglInit===void 0&&(w.__webglInit=!0,_.addEventListener("dispose",L),U(_));let nt=_.source,j=m.get(nt);j===void 0&&(j={},m.set(nt,j));let rt=$(_);if(rt!==w.__cacheKey){j[rt]===void 0&&(j[rt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,O=!0),j[rt].usedTimes++;let ut=j[w.__cacheKey];ut!==void 0&&(j[w.__cacheKey].usedTimes--,ut.usedTimes===0&&V(_)),w.__cacheKey=rt,w.__webglTexture=j[rt].texture}return O}function qt(w,_,O){return Math.floor(Math.floor(w/O)/_)}function De(w,_,O,nt){let rt=w.updateRanges;if(rt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,_.width,_.height,O,nt,_.data);else{rt.sort((R,J)=>R.start-J.start);let ut=0;for(let R=1;R<rt.length;R++){let J=rt[ut],q=rt[R],lt=J.start+J.count,st=qt(q.start,_.width,4),at=qt(J.start,_.width,4);q.start<=lt+1&&st===at&&qt(q.start+q.count-1,_.width,4)===st?J.count=Math.max(J.count,q.start+q.count-J.start):(++ut,rt[ut]=q)}rt.length=ut+1;let Z=e.getParameter(n.UNPACK_ROW_LENGTH),Y=e.getParameter(n.UNPACK_SKIP_PIXELS),ot=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,_.width);for(let R=0,J=rt.length;R<J;R++){let q=rt[R],lt=Math.floor(q.start/4),st=Math.ceil(q.count/4),at=lt%_.width,Et=Math.floor(lt/_.width),Vt=st,it=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,at),e.pixelStorei(n.UNPACK_SKIP_ROWS,Et),e.texSubImage2D(n.TEXTURE_2D,0,at,Et,Vt,it,O,nt,_.data)}w.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,Z),e.pixelStorei(n.UNPACK_SKIP_PIXELS,Y),e.pixelStorei(n.UNPACK_SKIP_ROWS,ot)}}function be(w,_,O){let nt=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(nt=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(nt=n.TEXTURE_3D);let j=ne(w,_),rt=_.source;e.bindTexture(nt,w.__webglTexture,n.TEXTURE0+O);let ut=i.get(rt);if(rt.version!==ut.__version||j===!0){if(e.activeTexture(n.TEXTURE0+O),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let it=Yt.getPrimaries(Yt.workingColorSpace),It=_.colorSpace===Kn?null:Yt.getPrimaries(_.colorSpace),Ht=_.colorSpace===Kn||it===It?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ht)}e.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment);let Y=y(_.image,!1,s.maxTextureSize);Y=Nt(_,Y);let ot=r.convert(_.format,_.colorSpace),R=r.convert(_.type),J=E(_.internalFormat,ot,R,_.normalized,_.colorSpace,_.isVideoTexture);Kt(nt,_);let q,lt=_.mipmaps,st=_.isVideoTexture!==!0,at=ut.__version===void 0||j===!0,Et=rt.dataReady,Vt=S(_,Y);if(_.isDepthTexture)J=x(_.format===Jn,_.type),at&&(st?e.texStorage2D(n.TEXTURE_2D,1,J,Y.width,Y.height):e.texImage2D(n.TEXTURE_2D,0,J,Y.width,Y.height,0,ot,R,null));else if(_.isDataTexture)if(lt.length>0){st&&at&&e.texStorage2D(n.TEXTURE_2D,Vt,J,lt[0].width,lt[0].height);for(let it=0,It=lt.length;it<It;it++)q=lt[it],st?Et&&e.texSubImage2D(n.TEXTURE_2D,it,0,0,q.width,q.height,ot,R,q.data):e.texImage2D(n.TEXTURE_2D,it,J,q.width,q.height,0,ot,R,q.data);_.generateMipmaps=!1}else st?(at&&e.texStorage2D(n.TEXTURE_2D,Vt,J,Y.width,Y.height),Et&&De(_,Y,ot,R)):e.texImage2D(n.TEXTURE_2D,0,J,Y.width,Y.height,0,ot,R,Y.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){st&&at&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Vt,J,lt[0].width,lt[0].height,Y.depth);for(let it=0,It=lt.length;it<It;it++)if(q=lt[it],_.format!==Rn)if(ot!==null)if(st){if(Et)if(_.layerUpdates.size>0){let Ht=Fl(q.width,q.height,_.format,_.type);for(let gt of _.layerUpdates){let re=q.data.subarray(gt*Ht/q.data.BYTES_PER_ELEMENT,(gt+1)*Ht/q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,it,0,0,gt,q.width,q.height,1,ot,re)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,it,0,0,0,q.width,q.height,Y.depth,ot,q.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,it,J,q.width,q.height,Y.depth,0,q.data,0,0);else Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else st?Et&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,it,0,0,0,q.width,q.height,Y.depth,ot,R,q.data):e.texImage3D(n.TEXTURE_2D_ARRAY,it,J,q.width,q.height,Y.depth,0,ot,R,q.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{st&&at&&e.texStorage2D(n.TEXTURE_2D,Vt,J,lt[0].width,lt[0].height);for(let it=0,It=lt.length;it<It;it++)q=lt[it],_.format!==Rn?ot!==null?st?Et&&e.compressedTexSubImage2D(n.TEXTURE_2D,it,0,0,q.width,q.height,ot,q.data):e.compressedTexImage2D(n.TEXTURE_2D,it,J,q.width,q.height,0,q.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?Et&&e.texSubImage2D(n.TEXTURE_2D,it,0,0,q.width,q.height,ot,R,q.data):e.texImage2D(n.TEXTURE_2D,it,J,q.width,q.height,0,ot,R,q.data)}else if(_.isDataArrayTexture)if(st){if(at&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Vt,J,Y.width,Y.height,Y.depth),Et)if(_.layerUpdates.size>0){let it=Fl(Y.width,Y.height,_.format,_.type);for(let It of _.layerUpdates){let Ht=Y.data.subarray(It*it/Y.data.BYTES_PER_ELEMENT,(It+1)*it/Y.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,It,Y.width,Y.height,1,ot,R,Ht)}_.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,ot,R,Y.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,J,Y.width,Y.height,Y.depth,0,ot,R,Y.data);else if(_.isData3DTexture)st?(at&&e.texStorage3D(n.TEXTURE_3D,Vt,J,Y.width,Y.height,Y.depth),Et&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,ot,R,Y.data)):e.texImage3D(n.TEXTURE_3D,0,J,Y.width,Y.height,Y.depth,0,ot,R,Y.data);else if(_.isFramebufferTexture){if(at)if(st)e.texStorage2D(n.TEXTURE_2D,Vt,J,Y.width,Y.height);else{let it=Y.width,It=Y.height;for(let Ht=0;Ht<Vt;Ht++)e.texImage2D(n.TEXTURE_2D,Ht,J,it,It,0,ot,R,null),it>>=1,It>>=1}}else if(_.isHTMLTexture){if("texElementImage2D"in n){let it=n.canvas;if(it.hasAttribute("layoutsubtree")||it.setAttribute("layoutsubtree","true"),Y.parentNode!==it){it.appendChild(Y),f.add(_),it.onpaint=It=>{let Ht=It.changedElements;for(let gt of f)Ht.includes(gt.image)&&(gt.needsUpdate=!0)},it.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,Y);else{let Ht=n.RGBA,gt=n.RGBA,re=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ht,gt,re,Y)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(lt.length>0){if(st&&at){let it=zt(lt[0]);e.texStorage2D(n.TEXTURE_2D,Vt,J,it.width,it.height)}for(let it=0,It=lt.length;it<It;it++)q=lt[it],st?Et&&e.texSubImage2D(n.TEXTURE_2D,it,0,0,ot,R,q):e.texImage2D(n.TEXTURE_2D,it,J,ot,R,q);_.generateMipmaps=!1}else if(st){if(at){let it=zt(Y);e.texStorage2D(n.TEXTURE_2D,Vt,J,it.width,it.height)}Et&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ot,R,Y)}else e.texImage2D(n.TEXTURE_2D,0,J,ot,R,Y);T(_)&&_.mipmapsAutoUpdate===!0&&b(nt),ut.__version=rt.version,_.onUpdate&&_.onUpdate(_)}w.__version=_.version}function $e(w,_,O){if(_.image.length!==6)return;let nt=ne(w,_),j=_.source;e.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+O);let rt=i.get(j);if(j.version!==rt.__version||nt===!0){e.activeTexture(n.TEXTURE0+O);let ut=Yt.getPrimaries(Yt.workingColorSpace),Z=_.colorSpace===Kn?null:Yt.getPrimaries(_.colorSpace),Y=_.colorSpace===Kn||ut===Z?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let ot=_.isCompressedTexture||_.image[0].isCompressedTexture,R=_.image[0]&&_.image[0].isDataTexture,J=[];for(let gt=0;gt<6;gt++)!ot&&!R?J[gt]=y(_.image[gt],!0,s.maxCubemapSize):J[gt]=R?_.image[gt].image:_.image[gt],J[gt]=Nt(_,J[gt]);let q=J[0],lt=r.convert(_.format,_.colorSpace),st=r.convert(_.type),at=E(_.internalFormat,lt,st,_.normalized,_.colorSpace),Et=_.isVideoTexture!==!0,Vt=rt.__version===void 0||nt===!0,it=j.dataReady,It=S(_,q);Kt(n.TEXTURE_CUBE_MAP,_);let Ht;if(_.isDepthTexture){if(at=x(_.format===Jn,_.type),Vt)if(Et)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,at,q.width,q.height);else for(let gt=0;gt<6;gt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,at,q.width,q.height,0,lt,st,null)}else if(ot){Et&&Vt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,It,at,q.width,q.height);for(let gt=0;gt<6;gt++){Ht=J[gt].mipmaps;for(let re=0;re<Ht.length;re++){let Ce=Ht[re];_.format!==Rn?lt!==null?Et?it&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,re,0,0,Ce.width,Ce.height,lt,Ce.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,re,at,Ce.width,Ce.height,0,Ce.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Et?it&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,re,0,0,Ce.width,Ce.height,lt,st,Ce.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,re,at,Ce.width,Ce.height,0,lt,st,Ce.data)}}}else{if(Ht=_.mipmaps,Et&&Vt){Ht.length>0&&It++;let gt=zt(J[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,It,at,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(R){Et?it&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,J[gt].width,J[gt].height,lt,st,J[gt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,at,J[gt].width,J[gt].height,0,lt,st,J[gt].data);for(let re=0;re<Ht.length;re++){let ni=Ht[re].image[gt].image;Et?it&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,re+1,0,0,ni.width,ni.height,lt,st,ni.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,re+1,at,ni.width,ni.height,0,lt,st,ni.data)}}else{Et?it&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,lt,st,J[gt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,at,lt,st,J[gt]);for(let re=0;re<Ht.length;re++){let Ce=Ht[re];Et?it&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,re+1,0,0,lt,st,Ce.image[gt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,re+1,at,lt,st,Ce.image[gt])}}}T(_)&&_.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),rt.__version=j.version,_.onUpdate&&_.onUpdate(_)}w.__version=_.version}function de(w,_,O,nt,j,rt){let ut=r.convert(O.format,O.colorSpace),Z=r.convert(O.type),Y=E(O.internalFormat,ut,Z,O.normalized,O.colorSpace),ot=i.get(_),R=i.get(O);if(R.__renderTarget=_,!ot.__hasExternalTextures){let J=Math.max(1,_.width>>rt),q=Math.max(1,_.height>>rt);j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?e.texImage3D(j,rt,Y,J,q,_.depth,0,ut,Z,null):e.texImage2D(j,rt,Y,J,q,0,ut,Z,null)}e.bindFramebuffer(n.FRAMEBUFFER,w),pt(_)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,nt,j,R.__webglTexture,0,fe(_)):(j===n.TEXTURE_2D||j>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,nt,j,R.__webglTexture,rt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Pn(w,_,O){if(n.bindRenderbuffer(n.RENDERBUFFER,w),_.depthBuffer){let nt=_.depthTexture,j=nt&&nt.isDepthTexture?nt.type:null,rt=x(_.stencilBuffer,j),ut=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;pt(_)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,fe(_),rt,_.width,_.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,fe(_),rt,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,rt,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ut,n.RENDERBUFFER,w)}else{let nt=_.textures;for(let j=0;j<nt.length;j++){let rt=nt[j],ut=r.convert(rt.format,rt.colorSpace),Z=r.convert(rt.type),Y=E(rt.internalFormat,ut,Z,rt.normalized,rt.colorSpace);pt(_)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,fe(_),Y,_.width,_.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,fe(_),Y,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,Y,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Re(w,_,O){let nt=_.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,w),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=i.get(_.depthTexture);j.__renderTarget=_;let rt=nt?_.depthTexture.image[0]:_.depthTexture.image;(!j.__webglTexture||rt.width!==_.width||rt.height!==_.height)&&(rt.width=_.width,rt.height=_.height,_.depthTexture.needsUpdate=!0),nt?mt(_.depthTexture,0):dt(_.depthTexture,0);let ut=j.__webglTexture,Z=fe(_),Y=nt?n.TEXTURE_CUBE_MAP_POSITIVE_X+O:n.TEXTURE_2D,ot=_.depthTexture.format===Jn?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(_.depthTexture.format===$n)pt(_)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ot,Y,ut,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,ot,Y,ut,0);else if(_.depthTexture.format===Jn)pt(_)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ot,Y,ut,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,ot,Y,ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function an(w){let _=i.get(w),O=w.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==w.depthTexture){let nt=w.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),nt){let j=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,nt.removeEventListener("dispose",j)};nt.addEventListener("dispose",j),_.__depthDisposeCallback=j}_.__boundDepthTexture=nt}if(w.depthTexture&&!_.__autoAllocateDepthBuffer)if(O)for(let nt=0;nt<6;nt++)Re(_.__webglFramebuffer[nt],w,nt);else w.texture.mipmaps.length>0?Re(_.__webglFramebuffer[0],w,0):Re(_.__webglFramebuffer,w,0);else if(O){_.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[nt]),_.__webglDepthbuffer[nt]===void 0)_.__webglDepthbuffer[nt]=n.createRenderbuffer(),Pn(_.__webglDepthbuffer[nt],w,!1);else{let j=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,rt=_.__webglDepthbuffer[nt];n.bindRenderbuffer(n.RENDERBUFFER,rt),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,rt)}}else if(w.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),Pn(_.__webglDepthbuffer,w,!1);else{let j=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,rt=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,rt),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,rt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function on(w,_,O){let nt=i.get(w);_!==void 0&&de(nt.__webglFramebuffer,w,w.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),O!==void 0&&an(w)}function ln(w){let _=w.texture,O=i.get(w),nt=i.get(_);w.addEventListener("dispose",k),U(w);let j=w.textures,rt=w.isWebGLCubeRenderTarget===!0,ut=j.length>1;if(ut||(nt.__webglTexture===void 0&&(nt.__webglTexture=n.createTexture()),nt.__version=_.version,a.memory.textures++),rt){O.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(_.mipmaps.length>0){O.__webglFramebuffer[Z]=[];for(let Y=0;Y<_.mipmaps.length;Y++)O.__webglFramebuffer[Z][Y]=n.createFramebuffer()}else O.__webglFramebuffer[Z]=n.createFramebuffer()}else{if(_.mipmaps.length>0){O.__webglFramebuffer=[];for(let Z=0;Z<_.mipmaps.length;Z++)O.__webglFramebuffer[Z]=n.createFramebuffer()}else O.__webglFramebuffer=n.createFramebuffer();if(ut)for(let Z=0,Y=j.length;Z<Y;Z++){let ot=i.get(j[Z]);ot.__webglTexture===void 0&&(ot.__webglTexture=n.createTexture(),a.memory.textures++)}if(w.samples>0&&pt(w)===!1){O.__webglMultisampledFramebuffer=n.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let Z=0;Z<j.length;Z++){let Y=j[Z];O.__webglColorRenderbuffer[Z]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,O.__webglColorRenderbuffer[Z]);let ot=r.convert(Y.format,Y.colorSpace),R=r.convert(Y.type),J=E(Y.internalFormat,ot,R,Y.normalized,Y.colorSpace,w.isXRRenderTarget===!0),q=fe(w);n.renderbufferStorageMultisample(n.RENDERBUFFER,q,J,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Z,n.RENDERBUFFER,O.__webglColorRenderbuffer[Z])}n.bindRenderbuffer(n.RENDERBUFFER,null),w.depthBuffer&&(O.__webglDepthRenderbuffer=n.createRenderbuffer(),Pn(O.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(rt){e.bindTexture(n.TEXTURE_CUBE_MAP,nt.__webglTexture),Kt(n.TEXTURE_CUBE_MAP,_);for(let Z=0;Z<6;Z++)if(_.mipmaps.length>0)for(let Y=0;Y<_.mipmaps.length;Y++)de(O.__webglFramebuffer[Z][Y],w,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Y);else de(O.__webglFramebuffer[Z],w,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);T(_)?b(n.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),e.unbindTexture()}else if(ut){for(let Z=0,Y=j.length;Z<Y;Z++){let ot=j[Z],R=i.get(ot),J=n.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(J=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(J,R.__webglTexture),Kt(J,ot),de(O.__webglFramebuffer,w,ot,n.COLOR_ATTACHMENT0+Z,J,0),T(ot)&&b(J)}e.unbindTexture()}else{let Z=n.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(Z=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Z,nt.__webglTexture),Kt(Z,_),_.mipmaps.length>0)for(let Y=0;Y<_.mipmaps.length;Y++)de(O.__webglFramebuffer[Y],w,_,n.COLOR_ATTACHMENT0,Z,Y);else de(O.__webglFramebuffer,w,_,n.COLOR_ATTACHMENT0,Z,0);T(_)?b(Z):_.mipmaps.length>0&&n.texParameteri(Z,n.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),e.unbindTexture()}w.depthBuffer&&an(w)}function D(w){let _=w.textures;for(let O=0,nt=_.length;O<nt;O++){let j=_[O];if(T(j)&&j.mipmapsAutoUpdate===!0){let rt=A(w),ut=i.get(j).__webglTexture;e.bindTexture(rt,ut),b(rt),e.unbindTexture()}}}let cn=[];function ue(w){if(w.samples>0){if(pt(w)===!1){let _=w.textures,O=w.width,nt=w.height,j=n.COLOR_BUFFER_BIT,rt=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ut=i.get(w),Z=_.length>1;if(Z)for(let ot=0;ot<_.length;ot++)e.bindFramebuffer(n.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ot,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,ut.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ot,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ut.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let ot=0;ot<_.length;ot++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(j|=n.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(j|=n.STENCIL_BUFFER_BIT)),Z){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ut.__webglColorRenderbuffer[ot]);let R=i.get(_[ot]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,R,0)}n.blitFramebuffer(0,0,O,nt,0,0,O,nt,j,n.NEAREST),c===!0&&(cn.length=0,cn.push(n.COLOR_ATTACHMENT0+ot),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&cn.push(rt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,cn))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Z)for(let ot=0;ot<_.length;ot++){e.bindFramebuffer(n.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ot,n.RENDERBUFFER,ut.__webglColorRenderbuffer[ot]);let R=i.get(_[ot]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,ut.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ot,n.TEXTURE_2D,R,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&c){let _=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function fe(w){return Math.min(s.maxSamples,w.samples)}function pt(w){let _=i.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Se(w){let _=a.render.frame;h.get(w)!==_&&(h.set(w,_),w.update())}function Nt(w,_){let O=w.colorSpace,nt=w.format,j=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||O!==Ps&&O!==Kn&&(Yt.getTransfer(O)===ie?(nt!==Rn||j!==en)&&Ut("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ft("WebGLTextures: Unsupported texture color space:",O)),_}function zt(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(o.width=w.naturalWidth||w.width,o.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(o.width=w.displayWidth,o.height=w.displayHeight):(o.width=w.width,o.height=w.height),o}this.allocateTextureUnit=Dt,this.resetTextureUnits=K,this.getTextureUnits=tt,this.setTextureUnits=vt,this.setTexture2D=dt,this.setTexture2DArray=yt,this.setTexture3D=Ct,this.setTextureCube=mt,this.rebindTextures=on,this.setupRenderTarget=ln,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=an,this.setupFrameBufferTexture=de,this.useMultisampledRTT=pt,this.dispose=z}function $g(n,t){function e(i,s=Kn){let r,a=Yt.getTransfer(s);if(i===en)return n.UNSIGNED_BYTE;if(i===wa)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ta)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ml)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===bl)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===vl)return n.BYTE;if(i===yl)return n.SHORT;if(i===ds)return n.UNSIGNED_SHORT;if(i===Sa)return n.INT;if(i===Tn)return n.UNSIGNED_INT;if(i===An)return n.FLOAT;if(i===En)return n.HALF_FLOAT;if(i===Sl)return n.ALPHA;if(i===wl)return n.RGB;if(i===Rn)return n.RGBA;if(i===$n)return n.DEPTH_COMPONENT;if(i===Jn)return n.DEPTH_STENCIL;if(i===Tl)return n.RED;if(i===Aa)return n.RED_INTEGER;if(i===mi)return n.RG;if(i===Ea)return n.RG_INTEGER;if(i===Ra)return n.RGBA_INTEGER;if(i===Ys||i===Qs||i===Js||i===Ks)if(a===ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ys)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Qs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Js)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ks)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ys)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Qs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Js)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ks)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ca||i===Ia||i===Pa||i===La)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ca)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ia)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Pa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===La)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Da||i===Na||i===Ua||i===Fa||i===Oa||i===js||i===Ba)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Da||i===Na)return a===ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ua)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Fa)return r.COMPRESSED_R11_EAC;if(i===Oa)return r.COMPRESSED_SIGNED_R11_EAC;if(i===js)return r.COMPRESSED_RG11_EAC;if(i===Ba)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===za||i===ka||i===Ha||i===Va||i===Ga||i===Wa||i===Xa||i===qa||i===Za||i===$a||i===Ya||i===Qa||i===Ja||i===Ka)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===za)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ka)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ha)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Va)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ga)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Wa)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Xa)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===qa)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Za)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===$a)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ya)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Qa)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ja)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ka)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ja||i===to||i===eo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ja)return a===ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===to)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===eo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===no||i===io||i===tr||i===so)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===no)return r.COMPRESSED_RED_RGTC1_EXT;if(i===io)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===tr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===so)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Pi?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Yg=`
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

}`,Ql=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Gs(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new gn({vertexShader:Yg,fragmentShader:Qg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ye(new Ws(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Jl=class extends Fn{constructor(t,e){super();let i=this,s=null,r=1,a=null,l="local-floor",c=1,o=null,h=null,f=null,u=null,m=null,g=null,M=typeof XRWebGLBinding<"u",d=new Ql,p={},y=e.getContextAttributes(),T=null,b=null,A=[],E=[],x=new jt,S=null,U=null,P=new Ke;P.viewport=new he;let L=new Ke;L.viewport=new he;let k=[P,L],X=new _a,C=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let dt=A[$];return dt===void 0&&(dt=new rs,A[$]=dt),dt.getTargetRaySpace()},this.getControllerGrip=function($){let dt=A[$];return dt===void 0&&(dt=new rs,A[$]=dt),dt.getGripSpace()},this.getHand=function($){let dt=A[$];return dt===void 0&&(dt=new rs,A[$]=dt),dt.getHandSpace()};function W($){let dt=E.indexOf($.inputSource);if(dt===-1)return;let yt=A[dt];yt!==void 0&&(yt.update($.inputSource,$.frame,o||a),yt.dispatchEvent({type:$.type,data:$.inputSource}))}function V(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",et);for(let $=0;$<A.length;$++){let dt=E[$];dt!==null&&(E[$]=null,A[$].disconnect(dt))}C=null,z=null,d.reset();for(let $ in p)delete p[$];if(t.setRenderTarget(T),m=null,u=null,f=null,s=null,b=null,Dt.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(x.width,x.height,!1),U!==null){let $=U.camera;$.fov=U.fov,$.zoom=U.zoom,$.updateProjectionMatrix(),U=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&Ut("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){l=$,i.isPresenting===!0&&Ut("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return o||a},this.setReferenceSpace=function($){o=$},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return f===null&&M&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",V),s.addEventListener("inputsourceschange",et),y.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(x),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,Ct=null,mt=null;y.depth&&(mt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=y.stencil?Jn:$n,Ct=y.stencil?Pi:Tn);let Ot={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Ot),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new je(u.textureWidth,u.textureHeight,{format:Rn,type:en,depthTexture:new Yn(u.textureWidth,u.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let yt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,yt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),b=new je(m.framebufferWidth,m.framebufferHeight,{format:Rn,type:en,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),o=null,a=await s.requestReferenceSpace(l),Dt.setContext(s),Dt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function et($){for(let dt=0;dt<$.removed.length;dt++){let yt=$.removed[dt],Ct=E.indexOf(yt);Ct>=0&&(E[Ct]=null,A[Ct].disconnect(yt))}for(let dt=0;dt<$.added.length;dt++){let yt=$.added[dt],Ct=E.indexOf(yt);if(Ct===-1){for(let Ot=0;Ot<A.length;Ot++)if(Ot>=E.length){E.push(yt),Ct=Ot;break}else if(E[Ot]===null){E[Ot]=yt,Ct=Ot;break}if(Ct===-1)break}let mt=A[Ct];mt&&mt.connect(yt)}}function N($,dt){dt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(dt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let dt=$.near,yt=$.far;d.texture!==null&&(d.depthNear>0&&(dt=d.depthNear),d.depthFar>0&&(yt=d.depthFar)),X.near=L.near=P.near=dt,X.far=L.far=P.far=yt,(C!==X.near||z!==X.far)&&(s.updateRenderState({depthNear:X.near,depthFar:X.far}),C=X.near,z=X.far),X.layers.mask=$.layers.mask|6,P.layers.mask=X.layers.mask&-5,L.layers.mask=X.layers.mask&-3;let Ct=$.parent,mt=X.cameras;N(X,Ct);for(let Ot=0;Ot<mt.length;Ot++)N(mt[Ot],Ct);X.projectionMatrix.copy(P.projectionMatrix),X.projectionMatrixInverse.copy(P.projectionMatrixInverse),U===null&&$.isPerspectiveCamera&&(U={camera:$,fov:$.fov,zoom:$.zoom}),K($,X,Ct)};function K($,dt,yt){yt===null?$.matrix.copy(dt.matrixWorld):($.matrix.copy(yt.matrixWorld),$.matrix.invert(),$.matrix.multiply(dt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(dt.projectionMatrix),$.projectionMatrixInverse.copy(dt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Jr*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(u===null&&m===null))return c},this.setFoveation=function($){c=$,u!==null&&(u.fixedFoveation=$),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=$)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(X)},this.getCameraTexture=function($){return p[$]};let tt=null;function vt($,dt){if(h=dt.getViewerPose(o||a),g=dt,h!==null){let yt=h.views;m!==null&&(t.setRenderTargetFramebuffer(b,m.framebuffer),t.setRenderTarget(b));let Ct=!1;yt.length!==X.cameras.length&&(X.cameras.length=0,Ct=!0);for(let Pt=0;Pt<yt.length;Pt++){let Kt=yt[Pt],ne=null;if(m!==null)ne=m.getViewport(Kt);else{let De=f.getViewSubImage(u,Kt);ne=De.viewport,Pt===0&&(t.setRenderTargetTextures(b,De.colorTexture,De.depthStencilTexture),t.setRenderTarget(b))}let qt=k[Pt];qt===void 0&&(qt=new Ke,qt.layers.enable(Pt),qt.viewport=new he,k[Pt]=qt),qt.matrix.fromArray(Kt.transform.matrix),qt.matrix.decompose(qt.position,qt.quaternion,qt.scale),qt.projectionMatrix.fromArray(Kt.projectionMatrix),qt.projectionMatrixInverse.copy(qt.projectionMatrix).invert(),qt.viewport.set(ne.x,ne.y,ne.width,ne.height),Pt===0&&(X.matrix.copy(qt.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),Ct===!0&&X.cameras.push(qt)}let mt=s.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){f=i.getBinding();let Pt=f.getDepthInformation(yt[0]);Pt&&Pt.isValid&&Pt.texture&&d.init(Pt,s.renderState)}if(mt&&mt.includes("camera-access")&&M){t.state.unbindTexture(),f=i.getBinding();for(let Pt=0;Pt<yt.length;Pt++){let Kt=yt[Pt].camera;if(Kt){let ne=p[Kt];ne||(ne=new Gs,p[Kt]=ne);let qt=f.getCameraImage(Kt);ne.sourceTexture=qt}}}}for(let yt=0;yt<A.length;yt++){let Ct=E[yt],mt=A[yt];Ct!==null&&mt!==void 0&&mt.update(Ct,dt,o||a)}tt&&tt($,dt),dt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:dt}),g=null}let Dt=new ou;Dt.setAnimationLoop(vt),this.setAnimationLoop=function($){tt=$},this.dispose=function(){}}},Jg=new xe,xu=new Bt;xu.set(-1,0,0,0,1,0,0,0,1);function Kg(n,t){function e(d,p){d.matrixAutoUpdate===!0&&d.updateMatrix(),p.value.copy(d.matrix)}function i(d,p){p.color.getRGB(d.fogColor.value,Dl(n)),p.isFog?(d.fogNear.value=p.near,d.fogFar.value=p.far):p.isFogExp2&&(d.fogDensity.value=p.density)}function s(d,p,y,T,b){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(d,p):p.isMeshLambertMaterial?(r(d,p),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(d,p),f(d,p)):p.isMeshPhongMaterial?(r(d,p),h(d,p),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(d,p),u(d,p),p.isMeshPhysicalMaterial&&m(d,p,b)):p.isMeshMatcapMaterial?(r(d,p),g(d,p)):p.isMeshDepthMaterial?r(d,p):p.isMeshDistanceMaterial?(r(d,p),M(d,p)):p.isMeshNormalMaterial?r(d,p):p.isLineBasicMaterial?(a(d,p),p.isLineDashedMaterial&&l(d,p)):p.isPointsMaterial?c(d,p,y,T):p.isSpriteMaterial?o(d,p):p.isShadowMaterial?(d.color.value.copy(p.color),d.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(d,p){d.opacity.value=p.opacity,p.color&&d.diffuse.value.copy(p.color),p.emissive&&d.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(d.map.value=p.map,e(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,e(p.alphaMap,d.alphaMapTransform)),p.bumpMap&&(d.bumpMap.value=p.bumpMap,e(p.bumpMap,d.bumpMapTransform),d.bumpScale.value=p.bumpScale,p.side===qe&&(d.bumpScale.value*=-1)),p.normalMap&&(d.normalMap.value=p.normalMap,e(p.normalMap,d.normalMapTransform),d.normalScale.value.copy(p.normalScale),p.side===qe&&d.normalScale.value.negate()),p.displacementMap&&(d.displacementMap.value=p.displacementMap,e(p.displacementMap,d.displacementMapTransform),d.displacementScale.value=p.displacementScale,d.displacementBias.value=p.displacementBias),p.emissiveMap&&(d.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,d.emissiveMapTransform)),p.specularMap&&(d.specularMap.value=p.specularMap,e(p.specularMap,d.specularMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest);let y=t.get(p),T=y.envMap,b=y.envMapRotation;T&&(d.envMap.value=T,d.envMapRotation.value.setFromMatrix4(Jg.makeRotationFromEuler(b)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(xu),d.reflectivity.value=p.reflectivity,d.ior.value=p.ior,d.refractionRatio.value=p.refractionRatio),p.lightMap&&(d.lightMap.value=p.lightMap,d.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,d.lightMapTransform)),p.aoMap&&(d.aoMap.value=p.aoMap,d.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,d.aoMapTransform))}function a(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,p.map&&(d.map.value=p.map,e(p.map,d.mapTransform))}function l(d,p){d.dashSize.value=p.dashSize,d.totalSize.value=p.dashSize+p.gapSize,d.scale.value=p.scale}function c(d,p,y,T){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.size.value=p.size*y,d.scale.value=T*.5,p.map&&(d.map.value=p.map,e(p.map,d.uvTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,e(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function o(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.rotation.value=p.rotation,p.map&&(d.map.value=p.map,e(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,e(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function h(d,p){d.specular.value.copy(p.specular),d.shininess.value=Math.max(p.shininess,1e-4)}function f(d,p){p.gradientMap&&(d.gradientMap.value=p.gradientMap)}function u(d,p){d.metalness.value=p.metalness,p.metalnessMap&&(d.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,d.metalnessMapTransform)),d.roughness.value=p.roughness,p.roughnessMap&&(d.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,d.roughnessMapTransform)),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)}function m(d,p,y){d.ior.value=p.ior,p.diffuseRoughness>0&&(d.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),p.sheen>0&&(d.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),d.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(d.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,d.sheenColorMapTransform)),p.sheenRoughnessMap&&(d.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,d.sheenRoughnessMapTransform))),p.clearcoat>0&&(d.clearcoat.value=p.clearcoat,d.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(d.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,d.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(d.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===qe&&d.clearcoatNormalScale.value.negate())),p.dispersion>0&&(d.dispersion.value=p.dispersion),p.retroreflectivity>0&&(d.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(d.iridescence.value=p.iridescence,d.iridescenceIOR.value=p.iridescenceIOR,d.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(d.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,d.iridescenceMapTransform)),p.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),p.transmission>0&&(d.transmission.value=p.transmission,d.transmissionSamplerMap.value=y.texture,d.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(d.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,d.transmissionMapTransform)),d.thickness.value=p.thickness,p.thicknessMap&&(d.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=p.attenuationDistance,d.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(d.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(d.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=p.specularIntensity,d.specularColor.value.copy(p.specularColor),p.specularColorMap&&(d.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,d.specularColorMapTransform)),p.specularIntensityMap&&(d.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,p){p.matcap&&(d.matcap.value=p.matcap)}function M(d,p){let y=t.get(p).light;d.referencePosition.value.setFromMatrixPosition(y.matrixWorld),d.nearDistance.value=y.shadow.camera.near,d.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function jg(n,t,e,i){let s={},r={};function a(y,T){let b=T.program;i.uniformBlockBinding(y,b,s[y.id])}function l(y,T){let b=s[y.id];b===void 0&&(g(y),b=c(y),s[y.id]=b,y.addEventListener("dispose",d));let A=T.program;i.updateUBOMapping(y,A);let E=t.render.frame;r[y.id]!==E&&(o(y),r[y.id]=E)}function c(y){let T=n.createBuffer(),b=y.__size,A=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,b,A),n.bindBuffer(n.UNIFORM_BUFFER,null),T}function o(y){let T=s[y.id],b=y.uniforms,A=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let E=0,x=b.length;E<x;E++){let S=b[E];if(Array.isArray(S))for(let U=0,P=S.length;U<P;U++)h(S[U],E,U,A);else h(S,E,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(y,T,b,A){if(u(y,T,b,A)===!0){let E=y.__offset,x=y.value;if(Array.isArray(x)){let S=0;for(let U=0;U<x.length;U++){let P=x[U],L=M(P,!0);f(P,y.__data,S),S+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,y.__data)}}function f(y,T,b){typeof y=="number"||typeof y=="boolean"?T[b]=y:y.isMatrix3?(T[b]=y.elements[0],T[b+1]=y.elements[1],T[b+2]=y.elements[2],T[b+3]=0,T[b+4]=y.elements[3],T[b+5]=y.elements[4],T[b+6]=y.elements[5],T[b+7]=0,T[b+8]=y.elements[6],T[b+9]=y.elements[7],T[b+10]=y.elements[8],T[b+11]=0):ArrayBuffer.isView(y)?T.set(y.subarray(0,T.length-b),b):y.toArray(T,b)}function u(y,T,b,A){let E=y.value,x=T+"_"+b;if(Array.isArray(E)){A[x]===void 0&&(A[x]=[]);let S=A[x],U=!1;for(let P=0;P<E.length;P++)m(E[P],S,P)===!0&&(U=!0);return U}return m(E,A,x)}function m(y,T,b){if(T[b]===void 0)return typeof y=="number"||typeof y=="boolean"?T[b]=y:ArrayBuffer.isView(y)?T[b]=y.slice():T[b]=y.clone(),!0;{let A=T[b];if(typeof y=="number"||typeof y=="boolean"){if(A!==y)return T[b]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(A.equals(y)===!1)return A.copy(y),!0}}return!1}function g(y){let T=y.uniforms,b=0,A=16;for(let x=0,S=T.length;x<S;x++){let U=Array.isArray(T[x])?T[x]:[T[x]];for(let P=0,L=U.length;P<L;P++){let k=U[P],X=Array.isArray(k.value)?k.value:[k.value],C=Array.isArray(T[x])||Array.isArray(k.value),z=b;for(let V=0,et=X.length;V<et;V++){let N=X[V],K=M(N,C),tt=b%A,vt=tt%K.boundary,Dt=tt+vt;b+=vt,Dt!==0&&A-Dt<K.storage&&(b+=A-Dt),V===0&&(z=b),b+=K.storage}let W=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new W((b-z)/Float32Array.BYTES_PER_ELEMENT),k.__offset=z}}let E=b%A;return E>0&&(b+=A-E),y.__size=b,y.__cache={},this}function M(y,T){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=16,b.storage=48):y.isMatrix4?(b.boundary=16,b.storage=64):y.isTexture?Ut("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(b.boundary=16,b.storage=y.byteLength):Ut("WebGLRenderer: Unsupported uniform value type.",y),T===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function d(y){let T=y.target;T.removeEventListener("dispose",d),n.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function p(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:l,dispose:p}}var tx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Bn=null;function ex(){return Bn===null&&(Bn=new ia(tx,16,16,mi,En),Bn.name="DFG_LUT",Bn.minFilter=Xe,Bn.magFilter=Xe,Bn.wrapS=Nn,Bn.wrapT=Nn,Bn.generateMipmaps=!1,Bn.needsUpdate=!0),Bn}var lo=class{constructor(t={}){let{canvas:e=Ph(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:o=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:m=en}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let M=m,d=new Set([Ra,Ea,Aa]),p=new Set([en,Tn,ds,Pi,wa,Ta]),y=new Uint32Array(4),T=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},A=null,E=null,x=[],S=[],U=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=On,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,L=!1,k=null,X=null,C=null,z=null;this._outputColorSpace=Ue;let W=0,V=0,et=null,N=-1,K=null,tt=new he,vt=new he,Dt=null,$=new Wt(0),dt=0,yt=e.width,Ct=e.height,mt=1,Ot=null,ge=null,Pt=new he(0,0,yt,Ct),Kt=new he(0,0,yt,Ct),ne=!1,qt=new Ei,De=new sa,be=!1,$e=!1,de=new xe,Pn=new H,Re=new he,an={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},on=!1;function ln(){return et===null?mt:1}let D=i;function cn(v,I){return e.getContext(v,I)}let ue,fe,pt,Se,Nt,zt,w,_,O,nt,j,rt,ut,Z,Y,ot,R,J,q,lt,st,at,Et;try{let v={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:o,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",It,!1),e.addEventListener("webglcontextrestored",Ht,!1),e.addEventListener("webglcontextcreationerror",gt,!1),D===null){let I="webgl2";if(D=cn(I,v),D===null)throw cn(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Vt()}catch(v){throw e.removeEventListener("webglcontextlost",It,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),Ft("WebGLRenderer: "+v.message),v}function Vt(){ue=new f0(D),ue.init(),st=new $g(D,ue),fe=new e0(D,ue,t,st),pt=new qg(D,ue),fe.reversedDepthBuffer&&u&&pt.buffers.depth.setReversed(!0),X=D.createFramebuffer(),C=D.createFramebuffer(),z=D.createFramebuffer(),Se=new m0(D),Nt=new Lg,zt=new Zg(D,ue,pt,Nt,fe,st,Se),w=new u0(P),_=new xd(D),at=new jm(D,_),O=new d0(D,_,Se,at),nt=new x0(D,O,_,at,Se),J=new g0(D,fe,zt),Y=new n0(Nt),j=new Pg(P,w,ue,fe,at,Y),rt=new Kg(P,Nt),ut=new Ng,Z=new kg(ue),R=new Km(P,w,pt,nt,g,c),ot=new Xg(P,nt,fe),Et=new jg(D,Se,fe,pt),q=new t0(D,ue,Se),lt=new p0(D,ue,Se),Se.programs=j.programs,P.capabilities=fe,P.extensions=ue,P.properties=Nt,P.renderLists=ut,P.shadowMap=ot,P.state=pt,P.info=Se}M!==en&&(U=new v0(M,e.width,e.height,l,s,r));let it=new Jl(P,D);this.xr=it,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let v=ue.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=ue.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return mt},this.setPixelRatio=function(v){v!==void 0&&(mt=v,this.setSize(yt,Ct,!1))},this.getSize=function(v){return v.set(yt,Ct)},this.setSize=function(v,I,G=!0){if(it.isPresenting){Ut("WebGLRenderer: Can't change size while VR device is presenting.");return}yt=v,Ct=I,e.width=Math.floor(v*mt),e.height=Math.floor(I*mt),G===!0&&(e.style.width=v+"px",e.style.height=I+"px"),U!==null&&U.setSize(e.width,e.height),this.setViewport(0,0,v,I)},this.getDrawingBufferSize=function(v){return v.set(yt*mt,Ct*mt).floor()},this.setDrawingBufferSize=function(v,I,G){yt=v,Ct=I,mt=G,e.width=Math.floor(v*G),e.height=Math.floor(I*G),this.setViewport(0,0,v,I)},this.setEffects=function(v){if(M===en){Ft("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let I=0;I<v.length;I++)if(v[I].isOutputPass===!0){Ut("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(tt)},this.getViewport=function(v){return v.copy(Pt)},this.setViewport=function(v,I,G,F){v.isVector4?Pt.set(v.x,v.y,v.z,v.w):Pt.set(v,I,G,F),pt.viewport(tt.copy(Pt).multiplyScalar(ln()).round())},this.getScissor=function(v){return v.copy(Kt)},this.setScissor=function(v,I,G,F){v.isVector4?Kt.set(v.x,v.y,v.z,v.w):Kt.set(v,I,G,F),pt.scissor(vt.copy(Kt).multiplyScalar(ln()).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(v){pt.setScissorTest(ne=v)},this.setOpaqueSort=function(v){Ot=v},this.setTransparentSort=function(v){ge=v},this.getClearColor=function(v){return v.copy(R.getClearColor())},this.setClearColor=function(){R.setClearColor(...arguments)},this.getClearAlpha=function(){return R.getClearAlpha()},this.setClearAlpha=function(){R.setClearAlpha(...arguments)},this.clear=function(v=!0,I=!0,G=!0){let F=0;if(v){let B=!1;if(et!==null){let ft=et.texture.format;B=d.has(ft)}if(B){let ft=et.texture.type,Mt=p.has(ft),ht=R.getClearColor(),_t=R.getClearAlpha(),Tt=ht.r,kt=ht.g,Zt=ht.b;Mt?(y[0]=Tt,y[1]=kt,y[2]=Zt,y[3]=_t,D.clearBufferuiv(D.COLOR,0,y)):(T[0]=Tt,T[1]=kt,T[2]=Zt,T[3]=_t,D.clearBufferiv(D.COLOR,0,T))}else F|=D.COLOR_BUFFER_BIT}I&&(F|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),G&&(F|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F!==0&&D.clear(F)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),k=v},this.dispose=function(){e.removeEventListener("webglcontextlost",It,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),R.dispose(),ut.dispose(),Z.dispose(),zt.dispose(),Nt.dispose(),w.dispose(),nt.dispose(),O.dispose(),at.dispose(),Et.dispose(),j.dispose(),it.dispose(),it.removeEventListener("sessionstart",Mc),it.removeEventListener("sessionend",bc),vi.stop()};function It(v){v.preventDefault(),Pl("WebGLRenderer: Context Lost."),L=!0}function Ht(){Pl("WebGLRenderer: Context Restored."),L=!1;let v=Se.autoReset,I=ot.enabled,G=ot.autoUpdate,F=ot.needsUpdate,B=ot.type;Vt(),Se.autoReset=v,ot.enabled=I,ot.autoUpdate=G,ot.needsUpdate=F,ot.type=B}function gt(v){Ft("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function re(v){let I=v.target;I.removeEventListener("dispose",re),Ce(I)}function Ce(v){ni(v),Nt.remove(v)}function ni(v){let I=Nt.get(v).programs;I!==void 0&&(I.forEach(function(G){j.releaseProgram(G)}),v.isShaderMaterial&&j.releaseShaderCache(v))}this.renderBufferDirect=function(v,I,G,F,B,ft){I===null&&(I=an);let Mt=B.isMesh&&B.matrixWorld.determinantAffine()<0,ht=Rf(v,I,G,F,B);pt.setMaterial(F,Mt);let _t=G.index,Tt=1;if(F.wireframe===!0){if(_t=O.getWireframeAttribute(G),_t===void 0)return;Tt=2}let kt=G.drawRange,Zt=G.attributes.position,St=kt.start*Tt,$t=(kt.start+kt.count)*Tt;ft!==null&&(St=Math.max(St,ft.start*Tt),$t=Math.min($t,(ft.start+ft.count)*Tt)),_t!==null?(St=Math.max(St,0),$t=Math.min($t,_t.count)):Zt!=null&&(St=Math.max(St,0),$t=Math.min($t,Zt.count));let _e=$t-St;if(_e<0||_e===1/0)return;at.setup(B,F,ht,G,_t);let le,oe=q;if(_t!==null&&(le=_.get(_t),oe=lt,oe.setIndex(le)),B.isMesh)F.wireframe===!0?(pt.setLineWidth(F.wireframeLinewidth*ln()),oe.setMode(D.LINES)):oe.setMode(D.TRIANGLES);else if(B.isLine){let ze=F.linewidth;ze===void 0&&(ze=1),pt.setLineWidth(ze*ln()),B.isLineSegments?oe.setMode(D.LINES):B.isLineLoop?oe.setMode(D.LINE_LOOP):oe.setMode(D.LINE_STRIP)}else B.isPoints?oe.setMode(D.POINTS):B.isSprite&&oe.setMode(D.TRIANGLES);if(B.isBatchedMesh)if(ue.get("WEBGL_multi_draw"))oe.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let ze=B._multiDrawStarts,wt=B._multiDrawCounts,We=B._multiDrawCount,te=_t?_.get(_t).bytesPerElement:1,yi=Nt.get(F).currentProgram.getUniforms();for(let ke=0;ke<We;ke++)yi.setValue(D,"_gl_DrawID",ke),oe.render(ze[ke]/te,wt[ke])}else if(B.isInstancedMesh)oe.renderInstances(St,_e,B.count);else if(G.isInstancedBufferGeometry){let ze=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,wt=Math.min(G.instanceCount,ze);oe.renderInstances(St,_e,wt)}else oe.render(St,_e)};function yc(v,I,G,F){k!==null&&v.isNodeMaterial&&k.setObject(F,v),be===!0&&Y.setState(v,G,!1),v.transparent===!0&&v.side===xn&&v.forceSinglePass===!1?(v.side=qe,v.needsUpdate=!0,ws(v,I,F),v.side=pi,v.needsUpdate=!0,ws(v,I,F),v.side=xn):ws(v,I,F)}this.compile=function(v,I,G=null){G===null&&(G=v),k!==null&&k.renderStart(v,I,G),E=Z.get(G),E.init(I),S.push(E),G.traverseVisible(function(B){B.isLight&&B.layers.test(I.layers)&&(E.pushLight(B),B.castShadow&&E.pushShadow(B))}),v!==G&&v.traverseVisible(function(B){B.isLight&&B.layers.test(I.layers)&&(E.pushLight(B),B.castShadow&&E.pushShadow(B))}),E.setupLights(),k!==null&&k.updateLights(E.state.lightsArray),$e=this.localClippingEnabled,be=Y.init(this.clippingPlanes,$e),be===!0&&Y.setGlobalState(this.clippingPlanes,I),k!==null&&ot.render(E.state.shadowsArray,G,I);let F=new Set;return v.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let ft=B.material;if(ft)if(Array.isArray(ft))for(let Mt=0;Mt<ft.length;Mt++){let ht=ft[Mt];yc(ht,G,I,B),F.add(ht)}else yc(ft,G,I,B),F.add(ft)}),E=S.pop(),k!==null&&k.renderEnd(),F},this.compileAsync=function(v,I,G=null){let F=this.compile(v,I,G);return new Promise(B=>{function ft(){if(F.forEach(function(Mt){let _t=Nt.get(Mt).currentProgram;(_t===void 0||_t.isReady())&&F.delete(Mt)}),F.size===0){B(v);return}setTimeout(ft,10)}ue.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let Co=null;function Af(v){Co&&Co(v)}function Mc(){vi.stop()}function bc(){vi.start()}let vi=new ou;vi.setAnimationLoop(Af),typeof self<"u"&&vi.setContext(self),this.setAnimationLoop=function(v){Co=v,it.setAnimationLoop(v),v===null?vi.stop():vi.start()},it.addEventListener("sessionstart",Mc),it.addEventListener("sessionend",bc),this.render=function(v,I){if(I!==void 0&&I.isCamera!==!0){Ft("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;k!==null&&k.renderStart(v,I);let G=it.enabled===!0&&it.isPresenting===!0,F=U!==null&&(et===null||G)&&U.begin(P,et);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(I),I=it.getCamera()),v.isScene===!0&&v.onBeforeRender(P,v,I,et),E=Z.get(v,S.length),E.init(I),E.state.textureUnits=zt.getTextureUnits(),S.push(E),de.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?De.setFromArrayCamera(I):qt.setFromProjectionMatrix(de,un,I.reversedDepth),$e=this.localClippingEnabled,be=Y.init(this.clippingPlanes,$e),A=ut.get(v,x.length),A.init(),x.push(A),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let Mt=P.xr.getDepthSensingMesh();Mt!==null&&Io(Mt,I,-1/0,P.sortObjects)}Io(v,I,0,P.sortObjects),A.finish(),k!==null&&k.updateLights(E.state.lightsArray),P.sortObjects===!0&&A.sort(Ot,ge),on=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,on&&R.addToRenderList(A,v),this.info.autoReset===!0&&this.info.reset(),be===!0&&Y.beginShadows();let B=E.state.shadowsArray;if(ot.render(B,v,I),be===!0&&Y.endShadows(),(F&&U.hasRenderPass())===!1){let Mt=A.opaque,ht=A.transmissive;if(E.setupLights(),I.isArrayCamera){let _t=I.cameras;if(ht.length>0)for(let Tt=0,kt=_t.length;Tt<kt;Tt++){let Zt=_t[Tt];wc(Mt,ht,v,Zt)}on&&R.render(v);for(let Tt=0,kt=_t.length;Tt<kt;Tt++){let Zt=_t[Tt];Sc(A,v,Zt,Zt.viewport)}}else ht.length>0&&wc(Mt,ht,v,I),on&&R.render(v),Sc(A,v,I)}et!==null&&V===0&&(zt.updateMultisampleRenderTarget(et),zt.updateRenderTargetMipmap(et)),F&&U.end(P),v.isScene===!0&&v.onAfterRender(P,v,I),at.resetDefaultState(),N=-1,K=null,S.pop(),S.length>0?(E=S[S.length-1],zt.setTextureUnits(E.state.textureUnits),be===!0&&Y.setGlobalState(P.clippingPlanes,E.state.camera)):E=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,k!==null&&k.renderEnd()};function Io(v,I,G,F){if(v.visible===!1)return;if(v.layers.test(I.layers)){if(v.isGroup)G=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(I);else if(v.isLight)E.pushLight(v),v.castShadow&&E.pushShadow(v);else if(v.isSprite){let Mt=I.isArrayCamera?De:qt;if(!v.frustumCulled||v.intersectsFrustum(Mt)){F&&Re.setFromMatrixPosition(v.matrixWorld).applyMatrix4(de);let ht=nt.update(v),_t=v.material;_t.visible&&A.push(v,ht,_t,G,Re.z,null,I)}}else if(v.isMesh||v.isLine||v.isPoints){let Mt=I.isArrayCamera?De:qt;if(!v.frustumCulled||v.intersectsFrustum(Mt)){let ht=nt.update(v),_t=v.material;if(F&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),Re.copy(v.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),Re.copy(ht.boundingSphere.center)),Re.applyMatrix4(v.matrixWorld).applyMatrix4(de)),Array.isArray(_t)){let Tt=ht.groups;for(let kt=0,Zt=Tt.length;kt<Zt;kt++){let St=Tt[kt],$t=_t[St.materialIndex];$t&&$t.visible&&A.push(v,ht,$t,G,Re.z,St,I)}}else _t.visible&&A.push(v,ht,_t,G,Re.z,null,I)}}}let ft=v.children;for(let Mt=0,ht=ft.length;Mt<ht;Mt++)Io(ft[Mt],I,G,F)}function Sc(v,I,G,F){let{opaque:B,transmissive:ft,transparent:Mt}=v;E.setupLightsView(G),be===!0&&Y.setGlobalState(P.clippingPlanes,G),F&&pt.viewport(tt.copy(F)),B.length>0&&xr(B,I,G),ft.length>0&&xr(ft,I,G),Mt.length>0&&xr(Mt,I,G),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function wc(v,I,G,F){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[F.id]===void 0){let St=ue.has("EXT_color_buffer_half_float")||ue.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[F.id]=new je(1,1,{generateMipmaps:!0,type:St?En:en,minFilter:Qn,samples:Math.max(4,fe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Yt.workingColorSpace})}let ft=E.state.transmissionRenderTarget[F.id],Mt=F.viewport||tt;ft.setSize(Mt.z*P.transmissionResolutionScale,Mt.w*P.transmissionResolutionScale);let ht=P.getRenderTarget(),_t=P.getActiveCubeFace(),Tt=P.getActiveMipmapLevel();P.setRenderTarget(ft),P.getClearColor($),dt=P.getClearAlpha(),dt<1&&P.setClearColor(16777215,.5),P.clear(),on&&R.render(G);let kt=P.toneMapping;P.toneMapping=On;let Zt=F.viewport;if(F.viewport!==void 0&&(F.viewport=void 0),E.setupLightsView(F),be===!0&&Y.setGlobalState(P.clippingPlanes,F),xr(v,G,F),zt.updateMultisampleRenderTarget(ft),zt.updateRenderTargetMipmap(ft),ue.has("WEBGL_multisampled_render_to_texture")===!1){let St=!1;for(let $t=0,_e=I.length;$t<_e;$t++){let le=I[$t],{object:oe,geometry:ze,material:wt,group:We}=le;if(wt.side===xn&&oe.layers.test(F.layers)){let te=wt.side;wt.side=qe,wt.needsUpdate=!0,Tc(oe,G,F,ze,wt,We),wt.side=te,wt.needsUpdate=!0,St=!0}}St===!0&&(zt.updateMultisampleRenderTarget(ft),zt.updateRenderTargetMipmap(ft))}P.setRenderTarget(ht,_t,Tt),P.setClearColor($,dt),Zt!==void 0&&(F.viewport=Zt),P.toneMapping=kt}function xr(v,I,G){let F=I.isScene===!0?I.overrideMaterial:null;for(let B=0,ft=v.length;B<ft;B++){let Mt=v[B],{object:ht,geometry:_t,group:Tt}=Mt,kt=Mt.material;kt.allowOverride===!0&&F!==null&&(kt=F),ht.layers.test(G.layers)&&Tc(ht,I,G,_t,kt,Tt)}}function Tc(v,I,G,F,B,ft){k!==null&&B.isNodeMaterial&&k.setObject(v,B),v.onBeforeRender(P,I,G,F,B,ft),v.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),B.onBeforeRender(P,I,G,F,v,ft),B.transparent===!0&&B.side===xn&&B.forceSinglePass===!1?(B.side=qe,B.needsUpdate=!0,P.renderBufferDirect(G,I,F,B,v,ft),B.side=pi,B.needsUpdate=!0,P.renderBufferDirect(G,I,F,B,v,ft),B.side=xn):P.renderBufferDirect(G,I,F,B,v,ft),v.onAfterRender(P,I,G,F,B,ft)}function Ac(v){let I=0;for(let G of v)G.texture!==null&&I++;return I}function ws(v,I,G){I.isScene!==!0&&(I=an);let F=Nt.get(v),B=E.state.lights,ft=E.state.shadowsArray,Mt=B.state.version,ht=j.getParameters(v,B.state,ft,I,G,E.state.lightProbeGridArray),_t=j.getProgramCacheKey(ht),Tt=F.programs;F.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?I.environment:null,F.fog=I.fog;let kt=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;F.envMap=w.get(v.envMap||F.environment,kt),F.envMapRotation=F.environment!==null&&v.envMap===null?I.environmentRotation:v.envMapRotation,Tt===void 0&&(v.addEventListener("dispose",re),Tt=new Map,F.programs=Tt,F.programVariants=new Map);let Zt=Tt.get(_t);if(Zt!==void 0){if(F.currentProgram===Zt&&F.lightsStateVersion===Mt)return Rc(v,ht),Zt}else ht.uniforms=j.getUniforms(v),k!==null&&v.isNodeMaterial&&k.build(v,G,ht),v.onBeforeCompile(ht,P),Zt=j.acquireProgram(ht,_t),Tt.set(_t,Zt),F.uniforms=ht.uniforms;let St=F.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(St.clippingPlanes=Y.uniform),Rc(v,ht),F.needsLights=If(v),F.lightsStateVersion=Mt,F.needsLights&&(St.ambientLightColor.value=B.state.ambient,St.lightProbe.value=B.state.probe,St.sunLights.value=B.state.sun,St.sunLightShadows.value=B.state.sunShadow,St.directionalLights.value=B.state.directional,St.directionalLightShadows.value=B.state.directionalShadow,St.spotLights.value=B.state.spot,St.spotLightShadows.value=B.state.spotShadow,St.rectAreaLights.value=B.state.rectArea,St.ltc_1.value=B.state.rectAreaLTC1,St.ltc_2.value=B.state.rectAreaLTC2,St.pointLights.value=B.state.point,St.pointLightShadows.value=B.state.pointShadow,St.hemisphereLights.value=B.state.hemi,St.sunShadowMatrix.value=B.state.sunShadowMatrix,St.sunShadowCascade.value=B.state.sunShadowCascade,St.directionalShadowMatrix.value=B.state.directionalShadowMatrix,St.spotLightMatrix.value=B.state.spotLightMatrix,St.spotLightMap.value=B.state.spotLightMap,St.pointShadowMatrix.value=B.state.pointShadowMatrix),F.numLightProbeGrids=Ac(E.state.lightProbeGridArray),F.currentProgram=Zt,F.uniformsList=null,Zt}function Ef(v,I,G,F,B){let ft=Nt.get(v),Mt=ft.currentProgram.id+","+F+","+B,ht=ft.programVariants.get(Mt);return ht===void 0?(ht=ws(v,I,G),ft.programVariants.set(Mt,ht)):(ft.currentProgram=ht,ft.uniformsList=null,ft.outputColorSpace=F,ft.toneMapping=B),ht}function Ec(v){if(v.uniformsList===null){let I=v.currentProgram.getUniforms();v.uniformsList=ps.seqWithValue(I.seq,v.uniforms)}return v.uniformsList}function Rc(v,I){let G=Nt.get(v);G.outputColorSpace=I.outputColorSpace,G.batching=I.batching,G.batchingColor=I.batchingColor,G.instancing=I.instancing,G.instancingColor=I.instancingColor,G.instancingMorph=I.instancingMorph,G.skinning=I.skinning,G.morphTargets=I.morphTargets,G.morphNormals=I.morphNormals,G.morphColors=I.morphColors,G.morphTargetsCount=I.morphTargetsCount,G.numClippingPlanes=I.numClippingPlanes,G.numIntersection=I.numClipIntersection,G.vertexAlphas=I.vertexAlphas,G.vertexTangents=I.vertexTangents,G.toneMapping=I.toneMapping}function Rf(v,I,G,F,B){I.isScene!==!0&&(I=an),zt.resetTextureUnits();let ft=I.fog,Mt=F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial?I.environment:null,ht=et===null?P.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:Yt.workingColorSpace,_t=F.isMeshStandardMaterial||F.isMeshLambertMaterial&&!F.envMap||F.isMeshPhongMaterial&&!F.envMap,Tt=w.get(F.envMap||Mt,_t),kt=F.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Zt=!!G.attributes.tangent&&(!!F.normalMap||F.anisotropy>0),St=!!G.morphAttributes.position,$t=!!G.morphAttributes.normal,_e=!!G.morphAttributes.color,le=On;F.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(le=P.toneMapping);let oe=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ze=oe!==void 0?oe.length:0,wt=Nt.get(F),We=E.state.lights;if(be===!0&&($e===!0||v!==K)){let pe=v===K&&F.id===N;Y.setState(F,v,pe)}let te=!1,yi=!1;F.version===wt.__version?wt.needsLights&&wt.lightsStateVersion!==We.state.version||B.isBatchedMesh&&wt.batching===!1||!B.isBatchedMesh&&wt.batching===!0||B.isBatchedMesh&&wt.batchingColor===!0&&B._colorsTexture===null||B.isBatchedMesh&&wt.batchingColor===!1&&B._colorsTexture!==null||B.isInstancedMesh&&wt.instancing===!1||!B.isInstancedMesh&&wt.instancing===!0||B.isSkinnedMesh&&wt.skinning===!1||!B.isSkinnedMesh&&wt.skinning===!0||B.isInstancedMesh&&wt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&wt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&wt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&wt.instancingMorph===!1&&B.morphTexture!==null||wt.envMap!==Tt||F.fog===!0&&wt.fog!==ft||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==Y.numPlanes||wt.numIntersection!==Y.numIntersection)||wt.vertexAlphas!==kt||wt.vertexTangents!==Zt||wt.morphTargets!==St||wt.morphNormals!==$t||wt.morphColors!==_e||wt.morphTargetsCount!==ze||wt.numLightProbeGrids!==Ac(E.state.lightProbeGridArray)?te=!0:(wt.outputColorSpace!==ht||wt.toneMapping!==le)&&(yi=!0):(te=!0,wt.__version=F.version);let ke=wt.currentProgram;(te===!0||yi===!0)&&(ke=yi===!0?Ef(F,I,B,ht,le):ws(F,I,B),k&&F.isNodeMaterial&&k.onUpdateProgram(F,ke,wt));let _r=!1,ii=!1,Mi=!1,Jt=ke.getUniforms(),Ne=wt.uniforms;if(pt.useProgram(ke.program)&&(_r=!0,ii=!0,Mi=!0),F.id!==N&&(N=F.id,ii=!0),_r||K!==v){pt.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),Jt.setValue(D,"projectionMatrix",v.projectionMatrix),Jt.setValue(D,"viewMatrix",v.matrixWorldInverse);let Ie=Jt.map.cameraPosition;Ie!==void 0&&Ie.setValue(D,Pn.setFromMatrixPosition(v.matrixWorld)),fe.logarithmicDepthBuffer&&Jt.setValue(D,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(F.isMeshPhongMaterial||F.isMeshToonMaterial||F.isMeshLambertMaterial||F.isMeshBasicMaterial||F.isMeshStandardMaterial||F.isShaderMaterial)&&Jt.setValue(D,"isOrthographic",v.isOrthographicCamera===!0),K!==v&&(K=v,ii=!0,Mi=!0)}if(wt.needsLights&&(We.state.sunShadowMap.length>0&&Jt.setValue(D,"sunShadowMap",We.state.sunShadowMap,zt),We.state.directionalShadowMap.length>0&&Jt.setValue(D,"directionalShadowMap",We.state.directionalShadowMap,zt),We.state.spotShadowMap.length>0&&Jt.setValue(D,"spotShadowMap",We.state.spotShadowMap,zt),We.state.pointShadowMap.length>0&&Jt.setValue(D,"pointShadowMap",We.state.pointShadowMap,zt)),B.isSkinnedMesh){Jt.setOptional(D,B,"bindMatrix"),Jt.setOptional(D,B,"bindMatrixInverse");let pe=B.skeleton;pe&&(pe.boneTexture===null&&pe.computeBoneTexture(),Jt.setValue(D,"boneTexture",pe.boneTexture,zt))}B.isBatchedMesh&&(Jt.setOptional(D,B,"batchingTexture"),Jt.setValue(D,"batchingTexture",B._matricesTexture,zt),Jt.setOptional(D,B,"batchingIdTexture"),Jt.setValue(D,"batchingIdTexture",B._indirectTexture,zt),Jt.setOptional(D,B,"batchingColorTexture"),B._colorsTexture!==null&&Jt.setValue(D,"batchingColorTexture",B._colorsTexture,zt));let yn=G.morphAttributes;if((yn.position!==void 0||yn.normal!==void 0||yn.color!==void 0)&&J.update(B,G,ke),(ii||wt.receiveShadow!==B.receiveShadow)&&(wt.receiveShadow=B.receiveShadow,Jt.setValue(D,"receiveShadow",B.receiveShadow)),(F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial)&&F.envMap===null&&I.environment!==null&&(Ne.envMapIntensity.value=I.environmentIntensity),Ne.dfgLUT!==void 0&&(Ne.dfgLUT.value=ex()),ii){if(Jt.setValue(D,"toneMappingExposure",P.toneMappingExposure),wt.needsLights&&Cf(Ne,Mi),ft&&F.fog===!0&&rt.refreshFogUniforms(Ne,ft),rt.refreshMaterialUniforms(Ne,F,mt,Ct,E.state.transmissionRenderTarget[v.id]),wt.needsLights&&wt.numLightProbeGrids>0){let pe=b,Ie=0;for(let Hn of E.state.lightProbeGridArray)Hn.texture!==null&&(pe.textures[Ie]=Hn.texture,pe.min[Ie]=Hn.boundingBox.min,pe.max[Ie]=Hn.boundingBox.max,pe.resolution[Ie]=Hn.resolution,Ie++);for(let Hn in pe)pe[Hn].length=Ie;Ne.probesSH.value=pe.textures,Ne.probesMin.value=pe.min,Ne.probesMax.value=pe.max,Ne.probesResolution.value=pe.resolution}ps.upload(D,Ec(wt),Ne,zt)}if(F.isShaderMaterial&&F.uniformsNeedUpdate===!0&&(ps.upload(D,Ec(wt),Ne,zt),F.uniformsNeedUpdate=!1),F.isSpriteMaterial&&Jt.setValue(D,"center",B.center),Jt.setValue(D,"modelViewMatrix",B.modelViewMatrix),Jt.setValue(D,"normalMatrix",B.normalMatrix),Jt.setValue(D,"modelMatrix",B.matrixWorld),F.uniformsGroups!==void 0){let pe=F.uniformsGroups;for(let Ie=0,Hn=pe.length;Ie<Hn;Ie++){let Ic=pe[Ie];Et.update(Ic,ke),Et.bind(Ic,ke)}}return ke}function Cf(v,I){v.ambientLightColor.needsUpdate=I,v.lightProbe.needsUpdate=I,v.sunLights.needsUpdate=I,v.sunLightShadows.needsUpdate=I,v.directionalLights.needsUpdate=I,v.directionalLightShadows.needsUpdate=I,v.pointLights.needsUpdate=I,v.pointLightShadows.needsUpdate=I,v.spotLights.needsUpdate=I,v.spotLightShadows.needsUpdate=I,v.rectAreaLights.needsUpdate=I,v.hemisphereLights.needsUpdate=I}function If(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return et},this.setRenderTargetTextures=function(v,I,G){let F=Nt.get(v);F.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,F.__autoAllocateDepthBuffer===!1&&(F.__useRenderToTexture=!1),Nt.get(v.texture).__webglTexture=I,Nt.get(v.depthTexture).__webglTexture=F.__autoAllocateDepthBuffer?void 0:G,F.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,I){let G=Nt.get(v);G.__webglFramebuffer=I,G.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(v,I=0,G=0){et=v,W=I,V=G;let F=null,B=!1,ft=!1;if(v){let ht=Nt.get(v);if(ht.__useDefaultFramebuffer!==void 0){pt.bindFramebuffer(D.FRAMEBUFFER,ht.__webglFramebuffer),tt.copy(v.viewport),vt.copy(v.scissor),Dt=v.scissorTest,pt.viewport(tt),pt.scissor(vt),pt.setScissorTest(Dt),N=-1;return}else if(ht.__webglFramebuffer===void 0)zt.setupRenderTarget(v);else if(ht.__hasExternalTextures)zt.rebindTextures(v,Nt.get(v.texture).__webglTexture,Nt.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let kt=v.depthTexture;if(ht.__boundDepthTexture!==kt){if(kt!==null&&Nt.has(kt)&&(v.width!==kt.image.width||v.height!==kt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");zt.setupDepthRenderbuffer(v)}}let _t=v.texture;(_t.isData3DTexture||_t.isDataArrayTexture||_t.isCompressedArrayTexture)&&(ft=!0);let Tt=Nt.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Tt[I])?F=Tt[I][G]:F=Tt[I],B=!0):v.samples>0&&zt.useMultisampledRTT(v)===!1?F=Nt.get(v).__webglMultisampledFramebuffer:Array.isArray(Tt)?F=Tt[G]:F=Tt,tt.copy(v.viewport),vt.copy(v.scissor),Dt=v.scissorTest}else tt.copy(Pt).multiplyScalar(mt).floor(),vt.copy(Kt).multiplyScalar(mt).floor(),Dt=ne;if(G!==0&&(F=X),pt.bindFramebuffer(D.FRAMEBUFFER,F)&&pt.drawBuffers(v,F),pt.viewport(tt),pt.scissor(vt),pt.setScissorTest(Dt),B){let ht=Nt.get(v.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+I,ht.__webglTexture,G)}else if(ft){let ht=I;for(let _t=0;_t<v.textures.length;_t++){let Tt=Nt.get(v.textures[_t]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+_t,Tt.__webglTexture,G,ht)}}else if(v!==null&&G!==0){let ht=Nt.get(v.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ht.__webglTexture,G)}N=-1};function Cc(v){let I=Nt.get(v);return(I.__readFormat!==v.format||I.__readType!==v.type)&&(I.__readFormat=v.format,I.__readType=v.type,I.__formatReadable=fe.textureFormatReadable(v.format),I.__typeReadable=fe.textureTypeReadable(v.type)),I}this.readRenderTargetPixels=function(v,I,G,F,B,ft,Mt,ht=0){if(!(v&&v.isWebGLRenderTarget)){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=Nt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Mt!==void 0&&(_t=_t[Mt],Array.isArray(_t)&&(_t=_t[0])),_t){pt.bindFramebuffer(D.FRAMEBUFFER,_t);try{let Tt=v.textures[ht],kt=Tt.format,Zt=Tt.type;v.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+ht);let St=Cc(Tt);if(St.__formatReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(St.__typeReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=v.width-F&&G>=0&&G<=v.height-B&&D.readPixels(I,G,F,B,st.convert(kt),st.convert(Zt),ft)}finally{let Tt=et!==null?Nt.get(et).__webglFramebuffer:null;pt.bindFramebuffer(D.FRAMEBUFFER,Tt)}}},this.readRenderTargetPixelsAsync=async function(v,I,G,F,B,ft,Mt,ht=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=Nt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Mt!==void 0&&(_t=_t[Mt],Array.isArray(_t)&&(_t=_t[0])),_t)if(I>=0&&I<=v.width-F&&G>=0&&G<=v.height-B){pt.bindFramebuffer(D.FRAMEBUFFER,_t);let Tt=v.textures[ht],kt=Tt.format,Zt=Tt.type;v.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+ht);let St=Cc(Tt);if(St.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(St.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let $t=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,$t),D.bufferData(D.PIXEL_PACK_BUFFER,ft.byteLength,D.STREAM_READ),D.readPixels(I,G,F,B,st.convert(kt),st.convert(Zt),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null);let _e=et!==null?Nt.get(et).__webglFramebuffer:null;pt.bindFramebuffer(D.FRAMEBUFFER,_e);let le=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Dh(D,le,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,$t),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ft),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer($t),D.deleteSync(le),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,I=null,G=0){let F=Math.pow(2,-G),B=Math.floor(v.image.width*F),ft=Math.floor(v.image.height*F),Mt=I!==null?I.x:0,ht=I!==null?I.y:0;zt.setTexture2D(v,0),D.copyTexSubImage2D(D.TEXTURE_2D,G,0,0,Mt,ht,B,ft),pt.unbindTexture()},this.copyTextureToTexture=function(v,I,G=null,F=null,B=0,ft=0){let Mt,ht,_t,Tt,kt,Zt,St,$t,_e,le=v.isCompressedTexture?v.mipmaps[ft]:v.image;if(G!==null)Mt=G.max.x-G.min.x,ht=G.max.y-G.min.y,_t=G.isBox3?G.max.z-G.min.z:1,Tt=G.min.x,kt=G.min.y,Zt=G.isBox3?G.min.z:0;else{let Jt=Math.pow(2,-B);Mt=Math.floor(le.width*Jt),ht=Math.floor(le.height*Jt),v.isDataArrayTexture?_t=le.depth:v.isData3DTexture?_t=Math.floor(le.depth*Jt):_t=1,Tt=0,kt=0,Zt=0}F!==null?(St=F.x,$t=F.y,_e=F.z):(St=0,$t=0,_e=0);let oe=st.convert(I.format),ze=st.convert(I.type),wt;I.isData3DTexture?(zt.setTexture3D(I,0),wt=D.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(zt.setTexture2DArray(I,0),wt=D.TEXTURE_2D_ARRAY):(zt.setTexture2D(I,0),wt=D.TEXTURE_2D),pt.activeTexture(D.TEXTURE0),pt.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,I.flipY),pt.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),pt.pixelStorei(D.UNPACK_ALIGNMENT,I.unpackAlignment);let We=pt.getParameter(D.UNPACK_ROW_LENGTH),te=pt.getParameter(D.UNPACK_IMAGE_HEIGHT),yi=pt.getParameter(D.UNPACK_SKIP_PIXELS),ke=pt.getParameter(D.UNPACK_SKIP_ROWS),_r=pt.getParameter(D.UNPACK_SKIP_IMAGES);pt.pixelStorei(D.UNPACK_ROW_LENGTH,le.width),pt.pixelStorei(D.UNPACK_IMAGE_HEIGHT,le.height),pt.pixelStorei(D.UNPACK_SKIP_PIXELS,Tt),pt.pixelStorei(D.UNPACK_SKIP_ROWS,kt),pt.pixelStorei(D.UNPACK_SKIP_IMAGES,Zt);let ii=v.isDataArrayTexture||v.isData3DTexture,Mi=I.isDataArrayTexture||I.isData3DTexture;if(v.isDepthTexture){let Jt=Nt.get(v),Ne=Nt.get(I),yn=Nt.get(Jt.__renderTarget),pe=Nt.get(Ne.__renderTarget);pt.bindFramebuffer(D.READ_FRAMEBUFFER,yn.__webglFramebuffer),pt.bindFramebuffer(D.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let Ie=0;Ie<_t;Ie++)ii&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Nt.get(v).__webglTexture,B,Zt+Ie),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Nt.get(I).__webglTexture,ft,_e+Ie)),D.blitFramebuffer(Tt,kt,Tt+Mt,kt+ht,St,$t,St+Mt,$t+ht,D.DEPTH_BUFFER_BIT,D.NEAREST);pt.bindFramebuffer(D.READ_FRAMEBUFFER,null),pt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(B!==0||v.isRenderTargetTexture||Nt.has(v)){let Jt=Nt.get(v),Ne=Nt.get(I);pt.bindFramebuffer(D.READ_FRAMEBUFFER,C),pt.bindFramebuffer(D.DRAW_FRAMEBUFFER,z);for(let yn=0;yn<_t;yn++)ii?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Jt.__webglTexture,B,Zt+yn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Jt.__webglTexture,B),Mi?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ne.__webglTexture,ft,_e+yn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ne.__webglTexture,ft),B!==0?D.blitFramebuffer(Tt,kt,Tt+Mt,kt+ht,St,$t,St+Mt,$t+ht,D.COLOR_BUFFER_BIT,D.NEAREST):Mi?D.copyTexSubImage3D(wt,ft,St,$t,_e+yn,Tt,kt,Mt,ht):D.copyTexSubImage2D(wt,ft,St,$t,Tt,kt,Mt,ht);pt.bindFramebuffer(D.READ_FRAMEBUFFER,null),pt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Mi?v.isDataTexture||v.isData3DTexture?D.texSubImage3D(wt,ft,St,$t,_e,Mt,ht,_t,oe,ze,le.data):I.isCompressedArrayTexture?D.compressedTexSubImage3D(wt,ft,St,$t,_e,Mt,ht,_t,oe,le.data):D.texSubImage3D(wt,ft,St,$t,_e,Mt,ht,_t,oe,ze,le):v.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ft,St,$t,Mt,ht,oe,ze,le.data):v.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ft,St,$t,le.width,le.height,oe,le.data):D.texSubImage2D(D.TEXTURE_2D,ft,St,$t,Mt,ht,oe,ze,le);pt.pixelStorei(D.UNPACK_ROW_LENGTH,We),pt.pixelStorei(D.UNPACK_IMAGE_HEIGHT,te),pt.pixelStorei(D.UNPACK_SKIP_PIXELS,yi),pt.pixelStorei(D.UNPACK_SKIP_ROWS,ke),pt.pixelStorei(D.UNPACK_SKIP_IMAGES,_r),ft===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&D.generateMipmap(wt),pt.unbindTexture()},this.initRenderTarget=function(v){Nt.get(v).__webglFramebuffer===void 0&&zt.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?zt.setTextureCube(v,0):v.isData3DTexture?zt.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?zt.setTexture2DArray(v,0):zt.setTexture2D(v,0),pt.unbindTexture()},this.resetState=function(){W=0,V=0,et=null,pt.reset(),at.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Yt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Yt._getUnpackColorSpace()}};/*!
fflate - fast JavaScript compression/decompression
<https://101arrowz.github.io/fflate>
Licensed under MIT. https://github.com/101arrowz/fflate/blob/master/LICENSE
version 0.8.3
*/var nn=Uint8Array,gs=Uint16Array,ix=Int32Array,_u=new nn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),vu=new nn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),sx=new nn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),yu=function(n,t){for(var e=new gs(31),i=0;i<31;++i)e[i]=t+=1<<n[i-1];for(var s=new ix(e[30]),i=1;i<30;++i)for(var r=e[i];r<e[i+1];++r)s[r]=r-e[i]<<5|i;return{b:e,r:s}},Mu=yu(_u,2),bu=Mu.b,rx=Mu.r;bu[28]=258,rx[258]=28;var Su=yu(vu,0),ax=Su.b,iM=Su.r,tc=new gs(32768);for(ee=0;ee<32768;++ee)jn=(ee&43690)>>1|(ee&21845)<<1,jn=(jn&52428)>>2|(jn&13107)<<2,jn=(jn&61680)>>4|(jn&3855)<<4,tc[ee]=((jn&65280)>>8|(jn&255)<<8)>>1;var jn,ee,ar=(function(n,t,e){for(var i=n.length,s=0,r=new gs(t);s<i;++s)n[s]&&++r[n[s]-1];var a=new gs(t);for(s=1;s<t;++s)a[s]=a[s-1]+r[s-1]<<1;var l;if(e){l=new gs(1<<t);var c=15-t;for(s=0;s<i;++s)if(n[s])for(var o=s<<4|n[s],h=t-n[s],f=a[n[s]-1]++<<h,u=f|(1<<h)-1;f<=u;++f)l[tc[f]>>c]=o}else for(l=new gs(i),s=0;s<i;++s)n[s]&&(l[s]=tc[a[n[s]-1]++]>>15-n[s]);return l}),or=new nn(288);for(ee=0;ee<144;++ee)or[ee]=8;var ee;for(ee=144;ee<256;++ee)or[ee]=9;var ee;for(ee=256;ee<280;++ee)or[ee]=7;var ee;for(ee=280;ee<288;++ee)or[ee]=8;var ee,wu=new nn(32);for(ee=0;ee<32;++ee)wu[ee]=5;var ee;var ox=ar(or,9,1);var lx=ar(wu,5,1),Kl=function(n){for(var t=n[0],e=1;e<n.length;++e)n[e]>t&&(t=n[e]);return t},Cn=function(n,t,e){var i=t/8|0;return(n[i]|n[i+1]<<8)>>(t&7)&e},jl=function(n,t){var e=t/8|0;return(n[e]|n[e+1]<<8|n[e+2]<<16)>>(t&7)},cx=function(n){return(n+7)/8|0},hx=function(n,t,e){return(t==null||t<0)&&(t=0),(e==null||e>n.length)&&(e=n.length),new nn(n.subarray(t,e))};var ux=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],In=function(n,t,e){var i=new Error(t||ux[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,In),!e)throw i;return i},fx=function(n,t,e,i){var s=n.length,r=i?i.length:0;if(!s||t.f&&!t.l)return e||new nn(0);var a=!e,l=a||t.i!=2,c=t.i;a&&(e=new nn(s*3));var o=function(Pt){var Kt=e.length;if(Pt>Kt){var ne=new nn(Math.max(Kt*2,Pt));ne.set(e),e=ne}},h=t.f||0,f=t.p||0,u=t.b||0,m=t.l,g=t.d,M=t.m,d=t.n,p=s*8;do{if(!m){h=Cn(n,f,1);var y=Cn(n,f+1,3);if(f+=3,y)if(y==1)m=ox,g=lx,M=9,d=5;else if(y==2){var E=Cn(n,f,31)+257,x=Cn(n,f+10,15)+4,S=E+Cn(n,f+5,31)+1;f+=14;for(var U=new nn(S),P=new nn(19),L=0;L<x;++L)P[sx[L]]=Cn(n,f+L*3,7);f+=x*3;for(var k=Kl(P),X=(1<<k)-1,C=ar(P,k,1),L=0;L<S;){var z=C[Cn(n,f,X)];f+=z&15;var T=z>>4;if(T<16)U[L++]=T;else{var W=0,V=0;for(T==16?(V=3+Cn(n,f,3),f+=2,W=U[L-1]):T==17?(V=3+Cn(n,f,7),f+=3):T==18&&(V=11+Cn(n,f,127),f+=7);V--;)U[L++]=W}}var et=U.subarray(0,E),N=U.subarray(E);M=Kl(et),d=Kl(N),m=ar(et,M,1),g=ar(N,d,1)}else In(1);else{var T=cx(f)+4,b=n[T-4]|n[T-3]<<8,A=T+b;if(A>s){c&&In(0);break}l&&o(u+b),e.set(n.subarray(T,A),u),t.b=u+=b,t.p=f=A*8,t.f=h;continue}if(f>p){c&&In(0);break}}l&&o(u+131072);for(var K=(1<<M)-1,tt=(1<<d)-1,vt=f;;vt=f){var W=m[jl(n,f)&K],Dt=W>>4;if(f+=W&15,f>p){c&&In(0);break}if(W||In(2),Dt<256)e[u++]=Dt;else if(Dt==256){vt=f,m=null;break}else{var $=Dt-254;if(Dt>264){var L=Dt-257,dt=_u[L];$=Cn(n,f,(1<<dt)-1)+bu[L],f+=dt}var yt=g[jl(n,f)&tt],Ct=yt>>4;yt||In(3),f+=yt&15;var N=ax[Ct];if(Ct>3){var dt=vu[Ct];N+=jl(n,f)&(1<<dt)-1,f+=dt}if(f>p){c&&In(0);break}l&&o(u+131072);var mt=u+$;if(u<N){var Ot=r-N,ge=Math.min(N,mt);for(Ot+u<0&&In(3);u<ge;++u)e[u]=i[Ot+u]}for(;u<mt;++u)e[u]=e[u-N]}}t.l=m,t.p=vt,t.b=u,t.f=h,m&&(h=1,t.m=M,t.d=g,t.n=d)}while(!h);return u!=e.length&&a?hx(e,0,u):e.subarray(0,u)};var dx=new nn(0);var px=function(n){(n[0]!=31||n[1]!=139||n[2]!=8)&&In(6,"invalid gzip data");var t=n[3],e=10;t&4&&(e+=(n[10]|n[11]<<8)+2);for(var i=(t>>3&1)+(t>>4&1);i>0;i-=!n[e++]);return e+(t&2)},mx=function(n){var t=n.length;return(n[t-4]|n[t-3]<<8|n[t-2]<<16|n[t-1]<<24)>>>0};function Tu(n,t){var e=px(n);return e+8>n.length&&In(6,"invalid gzip data"),fx(n.subarray(e,-8),{i:2},t&&t.out||new nn(mx(n)),t&&t.dictionary)}var gx=typeof TextDecoder<"u"&&new TextDecoder,xx=0;try{gx.decode(dx,{stream:!0}),xx=1}catch{}var uo=["utility","tech","radio","utility","work","officer","work","winter","tech","work","utility","officer","sailor","work","tech","officer","winter","winter","winter","work","winter","winter","royal","winter","work","work","work","officer","tech","tech","royal","tech","winter","work","winter","winter","winter","work","royal","royal","winter","winter","work","work","winter","winter","royal","officer","winter","royal","radio","work","winter","work","royal","royal","winter","officer","utility","officer","winter","winter","officer","royal","tech","tech","officer","tech","tech","work","tech","royal","winter","royal","royal","royal","officer","winter","royal","royal"],Au={0:{coat:15693876,accent:16762417,glove:5321774,boot:8540478,pants:5715762,scarf:16761902},1:{coat:4542853,accent:3470335,glove:3684177,boot:3752023,pants:4015987,scarf:6520244},2:{coat:7360591,accent:15548997,glove:6243655,boot:6046019,pants:5783360,scarf:13969976},3:{coat:16645108,accent:15692429,glove:16774642,boot:5543309,pants:4493698,scarf:7984573},4:{coat:14251316,accent:16364332,glove:5456450,boot:5849155,pants:3880787,scarf:5585201},5:{coat:5977725,glove:4535112,boot:5190218,pants:3351611,scarf:9524385},6:{coat:8819517,glove:6506037,boot:7555385,pants:6841136},7:{coat:5405888,glove:14544895,boot:4084350,pants:3562637,accent:7793151},8:{coat:3685751,accent:16758066,glove:7358008,boot:3880785,pants:4209752},9:{coat:5529656,accent:15971409,glove:5257265,boot:6635570,pants:6111281},10:{coat:16765883,accent:16753553,glove:7424065,boot:9130312,pants:13987440},11:{coat:2444116,glove:4468269,boot:5191990,pants:3158334},13:{coat:15627041,glove:6635830,boot:4797240,pants:3946053},14:{coat:2656667,glove:3425115,boot:3621984,pants:2834512,accent:5963773},15:{coat:4535907,glove:16774902,boot:3943491,pants:3353414},22:{glove:16775930,boot:15985914,pants:16775420},46:{glove:8738360,boot:16775162,pants:16775930},57:{glove:16775409,boot:2634066,pants:2896983},58:{glove:16775165,boot:16761057,pants:16765931},62:{glove:16775407,boot:3679280,pants:2300972},64:{boot:16774363,pants:16378074,glove:5323324,accent:2612403},68:{boot:15920870,pants:16776438,glove:6309441},71:{glove:16775679,boot:15724031,pants:15394044}};var _x={utility:[1.132,1.095,1.266,.68,-.045],tech:[1.148,1.093,1.251,.71,-.042],work:[1.146,1.077,1.229,.702,-.036],radio:[1.139,1.081,1.217,.693,-.04],winter:[1.12,1.08,1.192,.747,-.037],royal:[1.091,1.052,1.158,.809,-.029],officer:[1.109,1.073,1.191,.766,-.043]},vx={0:[1.177,1.08,1.277,.645,-.05],1:[1.191,1.087,1.291,.671,-.052],2:[1.119,1.063,1.212,.717,-.048],5:[1.111,1.081,1.174,.764,-.049]};function Eu(n,t){if(n===12||t.hem)return null;let[e,i,s,r,a]=vx[n]||_x[uo[n]];t.body.scale.set(e,i,e),t.neck.scale.set(s/e,s/i,s/e);for(let c of["L","R"])t["thigh"+c].scale.y=r,t["knee"+c].scale.y=1.063,t["boot"+c].scale.y=.918/r/1.063;let l=.295*r+.345*r*1.063+.315*.918;return{neck:a,drop:(.955-l)*i}}var ti=[["744137","d48023","f6b02f","503344","bob","goggles flower"],["a5bada","188fa9","356ba4","92f0fa","tuft","glasses"],["c73a43","bc3449","e6503b","ffdc70","tail","radio bow"],["91dbc4","2da681","faf7ef","fe6e9a","buns","nurse"],["623932","cd7a1b","f47e2d","505373","tuft","beanie goggles"],["633478","894ecb","493161","ffd570","braids","cap"],["ffca7e","b8671e","ffedbc","7b9d4d","braids","chef flower"],["d9dafe","50b1df","81c3e4","f9ffff","twin","phones goggles"],["ffca47","345beb","2555a4","ffce48","tuft","goggles"],["477356","b06b28","498456","ffcf69","bob","cap"],["f77da4","e94c66","db506b","ffe7bc","tail","goggles phones"],["24366a","dd9926","20326b","fdcf63","tuft","cap"],["494878","518fcf","3958ac","fff7e2","bob","sailor flower"],["e97e41","c07725","f57628","344466","bob","beanie beard"],["fc6468","279699","188f9a","ff8575","buns","goggles flower"],["c1b1ed","865cd6","4a406e","ffeab0","tuft","star glasses"],["ff9dbb","da4562","e96780","ffffff","twin","beanie ears"],["e1effa","3765aa","74a6c5","fff4ea","tuft","beard"],["8b3e6e","aa53b5","5a3877","f3cdff","bob","phones aerial"],["f58442","c68123","215392","ffc54d","tuft","goggles"],["82addf","29959e","437775","ffdf65","bob","beanie flower"],["432832","a84548","b5604b","ffb34e","tuft","glasses deep"],["ffedca","d48523","f1f0eb","8bc2ef","braids","crown"],["28274e","50c8ef","283458","7befec","tail","beanie star"],["e73d48","d63449","a54237","ffd358","braids","goggles deep"],["36314c","c05d2e","f67a2e","6b3141","tuft","beanie lamp"],["a3ddb3","3fa78b","479086","f8bb66","bob","visor"],["eeeeef","8061be","283650","ffb849","tuft","cap glasses beard"],["e7c9f8","ae6ce5","a378ca","f7e972","bob","ears phones glasses"],["895043","52ab45","d0d635","324834","tuft","beanie phones lamp"],["fa7938","cc3532","ce4538","ffd552","tail","crown flower"],["55345e","ffc041","70376a","ffb94b","braids","beard deep"],["96c963","78a534","72ac46","fff193","braids","straw flower"],["225640","9b581f","4a7056","f9ce70","bob","straw glasses goggles"],["84413d","be3e48","df4049","fff8db","bob","hood flower"],["613731","c77d1d","547143","f2bd61","tuft","straw deep"],["ffedcc","e8ae31","ffc737","ffffea","twin","straw aerial flower"],["6197df","355ab8","216689","8ae7ae","tuft","goggles"],["ee89bb","b658a5","9f5fc7","f7d8f4","braids","flower bow"],["caf2d7","58ae5a","608f57","f8e796","long","antler flower"],["ff9764","ca4328","e66545","ffe3a1","bob","beanie goggles"],["335688","2580ce","214d86","fff8d9","tuft","sailor"],["393041","e4a835","edb638","373450","tail","phones bow"],["a85e3f","259668","338687","ffd055","bob","cap beard"],["edd6f7","8763c8","987ac4","fff5fb","buns","chef glasses"],["ebecfd","54a8e8","2e6aba","ff9f3a","tuft","phones deep"],["ffe7b0","db912a","fffabe","ecae4a","long","crown star"],["302d52","8b74e6","3a305a","b195ee","bob","star"],["d26372","d23d68","94b740","fae6ae","braids","hood ears flower"],["312b41","66acf4","e9e5d7","2764ba","tuft","hood deep"],["d8433c","dc9624","884537","fbd369","tail","straw star"],["da612d","80af55","b99757","eee2b8","tuft","straw goggles"],["f4ede9","1aa6ac","398c9c","ffcb77","bob","glasses star"],["ebebef","8d653d","ab5246","eec164","bob","goggles beard deep"],["482135","bd3771","a02553","ffbf4a","long","crown deep"],["d1e1ea","caa538","256572","f5ba42","bob","hood star"],["f0dfeb","c6404c","922949","354068","tail","flower"],["51d4cf","209988","67c3c4","fff2bf","tuft","cap"],["ff96bd","c455b9","ff78a2","fff6e6","buns","phones star"],["42336e","575bc3","3d468b","f7bf52","bob","straw deep"],["ff8e2d","de6321","f46249","ffeec4","tuft","hood aerial"],["692756","b044ba","954aa2","ffe082","bob","tophat"],["eeece1","a76436","373c55","ffe487","tuft","glasses beard"],["203264","5692ef","232b62","bab8ff","long","flower star"],["73dec9","32bcaf","e6f4f1","40b8ab","braids","ears phones"],["e4eeff","e28d23","f3793f","313452","tuft","goggles deep"],["8f3469","a75ac9","763283","f3b4ff","tail","glasses star"],["bd4931","a54d25","f9bd47","456483","tuft","phones"],["ffc9b1","eb9733","a695d0","ffe5a0","bob","aerial phones"],["f5f2eb","398388","eef8f7","47ac8a","tuft","goggles glasses beard"],["367bcb","3869c2","305c99","ffdd64","tuft","star goggles"],["f7e5fd","b07ade","f1e8ff","b7aaff","twin","halo wing"],["573039","ac3828","b73532","ffd175","buns","glasses flower"],["196264","398040","469064","e6c46c","tail","star"],["6e313c","c04377","e7648c","ffcb7c","braids","flower"],["ddd1e0","493f53","226659","f5c377","tail","beard"],["f47e32","e29a1b","f5622e","ffcf41","tuft","hood ears goggles"],["5c2e3b","ba5730","cb3830","fff2c8","twin","lion"],["d4e1f4","395180","203b65","edd285","long","star"],["522734","e7a144","c93435","ffcb48","buns","crown flower"]].map(([n,t,e,i,s,r])=>({hair:parseInt(n,16),iris:parseInt(t,16),coat:parseInt(e,16),accent:parseInt(i,16),style:s,flags:r.split(" ")}));function Cu(n,t){let e=n===void 0,i=n??12,s=document.createElement("canvas");s.width=s.height=e?768:1024;let r=s.getContext("2d"),a=ti[i].flags.includes("deep"),l=[24,45,59].includes(i)?"#f1ad89":a?"#bf7354":"#ffdfcf";if(r.fillStyle=l,r.fillRect(0,0,s.width,s.height),r.save(),r.scale(3.84,3.84),bx(r,i,t,a),r.restore(),!e){for(let o=0;o<2;o++)r.save(),r.translate(768,256*o),r.scale(2.56,2.56),r.translate(0,42),Di(r,55,33,32,18,a?"#e95343":"#ff7b79"),ae(r,o?"M16 18 Q40 -23 65 6 Q72 9 78 3 Q76 15 65 13 Q39 -10 16 18":"M16 3 Q43 27 67 3 Q72 5 77 1 Q76 8 69 10 Q39 32 16 3","#372032"),(i===25||i===53)&&Pu(r,i),o?ae(r,"M60 6 Q67 3 70 -4 Q72 3 66 9","#30192c"):ae(r,"M59 9 Q71 14 75 18 L61 15","#35203a"),r.restore();for(let o=0;o<4;o++)r.save(),r.translate(o*256,768),r.scale(2.56,2.56),r.translate(50,6),Iu(r,["open","o","quiet","grin"][o]),r.restore()}let c=new Hs(s);return c.colorSpace=Ue,c}function Iu(n,t){let e="#943443";t==="reed"?(se(n,0,43,6.3,3.8,"#884349"),se(n,.1,42.6,3.9,1.8,"#4e2632"),se(n,-1,46.1,1.77,.74,"#ffb195")):t==="laugh"?(ae(n,"M-19 36 C-19 29 -7 31 0 31 C9 31 20 29 19 36 C17 48 10 55 0 56 C-10 55 -17 49 -19 36",gi(n.createLinearGradient(0,31,0,56),"#712136","#e56366")),ae(n,"M-13 48 Q0 39 13 48 Q0 61 -13 48","#ff9a89"),ae(n,"M-16 33 Q0 30 16 33 Q16 37 13 38 Q-1 39 -14 38 Q-16 37 -16 33","#fff9ed")):t==="cat"?ae(n,"M-17 39 Q-9 50 -1 41 Q0 39 1 41 Q10 50 17 39 Q16 53 0 43 Q-14 53 -17 39",e):t==="grin"?(ae(n,"M-19 39 Q-2 35 18 38 C16 59 -14 59 -19 39",e),ae(n,"M-17 40 Q-2 38 16 39 Q0 63 -17 40","#fffaf0")):t==="open"?(ae(n,"M-15 37 C-16 33 10 32 15 36 C17 53 4 60 -4 57 Q-16 51 -15 37",gi(n.createLinearGradient(0,35,0,57),"#7b263d","#d6525c","#f98580")),ae(n,"M-11 49 Q-2 41 11 48 Q1 65 -11 49","#ff9795"),ae(n,"M-11 35 Q-6 40 -1 35","#fff7e8")):t==="o"?(se(n,0,44,6.6,8.1,e),se(n,0,48,4.6,3.1,"#ff8e85")):t==="quiet"?ae(n,"M-6 45 Q0 42 6 45 Q0 44 -6 46","#994737"):(ae(n,"M-14 43 Q-4 51 13 43 C13 49 -7 52 -14 43","#aa4742"),ae(n,"M-11 46 Q-1 51 10 46 Q2 53 -11 46","#f48873"),se(n,-1.5,50,5.25,1.86,"#fff1dd9f"))}function yx(n){return[2,11,73].includes(n)?"cat":n===59||n===73?"reed":[13,17,25,43,49,53,67,69,75].includes(n)?"laugh":n===9?"open":[8,19,31,51,76].includes(n)?"grin":[0,1,3,4,6,7,10,13,14,15,16,17,18,20,21,22,23,24,26,28,29,30,32,33,34,35,36,37,38,40,41,42,44,45,46,47,48,49,50,52,53,54,56,57,58,60,61,63,64,65,66,68,70,71,72,74,77,78,79].includes(n)?"open":"smile"}function se(n,t,e,i,s,r,a=0){n.fillStyle=r,n.beginPath(),n.ellipse(t,e,i,s,a,0,Math.PI*2),n.fill()}function gi(n,...t){for(let e=0;e<t.length;e++)n.addColorStop(e/(t.length-1),t[e]);return n}function ae(n,t,e){n.fillStyle=e,n.fill(new Path2D(t))}function Di(n,t,e,i,s,r){n.save(),n.translate(t,e),n.scale(i,s),n.fillStyle=gi(n.createRadialGradient(0,0,0,0,0,1),r+"8e",r+"56",r+"00"),n.fillRect(-1,-1,2,2),n.restore()}function Mx(n,t,e){let s=new Wt(ti[e].iris).getHSL({},Ue).h,r=s>.47&&s<.67?-.052:s>.8||s<.19?.057:.029,a=(c,o,h)=>"#"+new Wt().setHSL(s+c*r,h,o,Ue).getHexString(),l=e===12?["#191631","#313576","#3745a1","#416ed0","#73dafa"]:["#211728",a(-.48,.265,.56),a(-.22,.359,.78),a(.2,.508,.9),a(.9,.722,.97)];n.save(),n.translate(41.55,9.3),n.scale(t,1),se(n,0,0,17.65,20.75,gi(n.createLinearGradient(0,-17,0,19),"#251736",l[1],l[2],l[3])),se(n,0,.8,16.42,19.4,gi(n.createLinearGradient(0,-15,0,20),...l)),se(n,0,.6,6.6,8.46,gi(n.createLinearGradient(0,-9,0,8),"#211326",l[1],l[2])),ae(n,"M-16 1 C-13 -22 13 -25 16 1 Q8 -11 -16 1","#16143396"),n.save(),n.beginPath(),n.ellipse(0,.8,16.3,19.31,0,0,Math.PI*2),n.clip();for(let c=-6;c<=6;c++)n.save(),n.rotate(.22*c),ae(n,"M-1 19 L-.6 "+(10+Math.sin(c*4)*1.8)+" L2 20 Z",c%2?l[4]+"6a":a(.55,.92,.89)+"4b"),n.restore();Di(n,.5,14.5,15.3,9.5,l[4]),se(n,.2,15.8,10.6,6.7,a(.92,.77,.94)),se(n,-.4,17.6,7.2,5.7,a(1,.88,.97)),n.restore(),Di(n,-4.5,-8.7,8.6,7.7,"#a1bbfa");for(let c=0;c<10;c++){let o=-1.18+c*.24,h=11.7+Math.cos(c*3)*1.38;se(n,Math.sin(o)*h,Math.cos(o)*h,.32+c%3*.166,.52+.8*(c%2),l[4]+"a6",-o)}se(n,-4.75,-9.38,4.36,4.38,"#eff4ff"),se(n,-5.54,-10.6,2.68,2.24,"#ffffff"),se(n,1.44,-9.7,1.49,1.53,"#fffbea"),se(n,9.58,-5.25,2.34,2.4,"#bacbff94"),se(n,-11.3,1.3,2.1,2.67,"#7dd8ff43",-.27),se(n,-13,-1.09,1.24,1.16,"#ecfaff"),se(n,-10.5,11.4,1.93,1.97,"#fffbf1"),se(n,10.8,6.2,1.64,1.57,"#fff"),se(n,8.35,4.5,.74,.79,"#fff"),se(n,3.2,14.4,2.62,1.47,"#fff5eac7",-.33),ae(n,"M8 9 Q11 8.7 11 5.9 Q11 8.6 14 9 Q11 9 11 12 Q11 9 8 9","#fffef7"),n.restore()}function Pu(n,t){let e=t===25?1:.74;for(let i=0;i<20;i++){let s=51+e*(15*Math.sin(i*6.74)+5*Math.cos(i*1.631)),r=31+e*(9*Math.cos(i*4.58)-.532*(s-51));r<54&&se(n,s,r,e*(1+i%4*.48),e*(1+i%7*.27),i%3?"#73412d9e":"#352632cd",i*3.85)}}function Ru(n,t,e,i,s){n.save(),n.scale(t,1),Di(n,55,33,32,18,s?"#ed5f45":"#ff7b79"),Di(n,52,9,34,22,"#dd5546"),Di(n,40,-9,35,18,"#da8b83");for(let o=0;o<4;o++)se(n,50+o*4.12,34.5+Math.cos(o*1.2),.81,4.22,"#e76c6955",-.4);let r=ti[e].flags.includes("beard")||[1,4,8,17,19,21,25,29,31,35,41,43,45,49,53,65,67,70].includes(e);if(e===2||e===35||e===51)for(let[o,h]of[[12,25],[21,32],[18,19],[26,26]])se(n,o,h,.94,.86,"#9e5144");r&&(n.save(),n.translate(0,9),n.rotate(-.128),ae(n,"M21 -43 Q34 -62 58 -44 Q40 -48 22 -37Z","#"+new Wt(i?.hair??ti[e].hair).lerp(new Wt(2627125),.47).getHexString()),n.restore()),r||ae(n,"M24 -45 C30 -55 47 -54 57 -45 Q47 -50 28 -44 Q21 -42 24 -45",gi(n.createLinearGradient(0,-55,0,-43),"#2e1f43","#725590","#442e58")),n.translate(42,8);let l=r?-.095:(e%7-3)*.016;n.rotate(l),n.scale(r?.981:1,r?.912:e===12?1:1+(e%5-2)*.031),n.translate(-42,-8),ae(n,"M20 -14 Q32 -33 57 -22 Q35 -30 20 -14","#b7756b");let c="M19 7 C20 -15 54 -21 66 1 Q70 22 51 27 Q21 34 19 7Z";ae(n,c,gi(n.createLinearGradient(0,-12,0,24),"#887082","#e4ced7","#f8e8ea","#fffdfa")),n.save(),n.clip(new Path2D(c)),Mx(n,t,e),n.restore(),ae(n,"M16 4 Q20 -14 41 -16 Q56 -18 65 -9 Q67 -7 73 -9 Q72 -4 69 -3 Q66 -1 76 3 C67 7 70 15 59 23 C67 6 58 -9 47 -10 C34 -15 22 -6 16 4","#29162d"),ae(n,"M19 -5 C29 -17 46 -19 60 -12 Q50 -24 53 -22 Q61 -18 64 -11 Q60 -12 70 -18 Q69 -14 65 -10 L64 -8 C50 -13 41 -19 19 -5","#41243a"),ae(n,"M22 -7 Q35 -20 54 -13 Q34 -17 22 -7","#846175"),ae(n,"M58 24 L65 19 Q63 22 58 24","#954752"),n.restore()}function bx(n,t,e,i){if(n.save(),n.translate(100,100),t===4){ae(n,"M35 41 Q39 34 55 32 L50 38 L66 32 L60 37 Q66 37 49 43 L51 45 L43 46 L44 43 L35 46","#6e462eab");for(let s=-4;s<=4;s++)se(n,7.23*s,61-Math.abs(s),.85,2.63,"#6444309d",s*.057)}if((t===25||t===53)&&(n.save(),n.scale(-1,1),Pu(n,t),n.restore()),t===31&&ae(n,"M-64 36 L-31 46 L-58 24 L-48 53 L-45 20 L-54 42Z","#edba5f"),t===79){for(let s of[-1,1])se(n,s*7.1,-41,1.74,4.9,"#ba1a35",s*.855),se(n,s*12,-36,1.51,2.01,"#d05134");ae(n,"M0 -53 Q-7 -44 0 -37 Q7 -44 0 -53 M0 -36 Q-5 -29 0 -26 Q5 -29 0 -36","#c11828"),se(n,-1,-45,1.14,1.16,"#fff4de")}Ru(n,1,t,e,i),Ru(n,-1,t,e,i),Di(n,0,24,7,5,i?"#d86053":"#ff9782"),se(n,-.77,21.41,.99,1.04,"#fff7ed"),Iu(n,yx(t)),n.restore()}var Sx=`
attribute vec2 finish;
varying vec3 pigment, oriented, eye;
varying vec2 skin, fabric;
void main(){
  vec4 mv=modelViewMatrix*vec4(position,1.);
  eye=-mv.xyz;
  oriented=normalize(normalMatrix*normal);
  pigment=mix(color*.07739938,pow(color*.9478673+.0521327,vec3(2.4)),step(.04045,color));
  skin=position.xy*1.5+.5;
  if(position.z<.001)skin.x=.001;
  fabric=finish;
  gl_Position=projectionMatrix*mv;
}`,wx=`
varying vec3 pigment, oriented, eye;
varying vec2 skin, fabric;
#ifdef FACE
  uniform sampler2D printMap;
  uniform vec4 expression;
  vec3 portrait(vec2 coord){
    vec2 p=(vec2(coord.x,1.-coord.y)-.5)*200.;
    vec3 result=texture2D(printMap,vec2(coord.x*.75,.25+coord.y*.75)).rgb;
    float eyeSide=mix(expression.x,expression.y,step(0.,p.x));
    if(eyeSide>.5){
      vec2 eye=vec2(abs(p.x),p.y+42.);
      vec2 uv=vec2(.75,1.-.25*(eyeSide-1.))+vec2(.25,-.25)*clamp(eye/100.,.01,.99);
      vec3 ink=texture2D(printMap,uv).rgb;
      float mask=smoothstep(6.,14.,eye.x)*(1.-smoothstep(78.,97.,eye.x))*
         smoothstep(-30.,-23.,p.y)*(1.-smoothstep(29.,41.,p.y));
      result=mix(result,ink,mask);
    }
    if(expression.z>.5){
      vec2 mouth=(p-vec2(0.,44.))*vec2(1.,1./max(.7,expression.w));
      vec2 uv=vec2(.25*(expression.z-1.),.25)+vec2(.25,-.25)*clamp((mouth+50.)/100.,.01,.99);
      vec3 ink=texture2D(printMap,uv).rgb;
      result=mix(result,ink,(1.-smoothstep(21.,30.,abs(mouth.x)))*(1.-smoothstep(14.,18.,abs(mouth.y))));
    }
    return result;
  }
#endif
const vec3 key=vec3(-.474,.594,.65);
float positive(float x){return max(0.,x);}
float panel(float delta,float w){return 1.-smoothstep(.35*w,w,abs(delta));}

vec3 gilt(vec3 r, vec3 tint, float nl, float rim){
  float stripe=r.y-.22*r.x;
  vec3 bright=vec3(1.,.86,.4);
  vec3 metal=tint*(.38+.19*nl)*vec3(1.,.648,.282);
  metal*=1.-.57*panel(r.x-.35,.23)*smoothstep(-.2,.56,r.z);
  metal+=vec3(.85,.52,.126)*panel(r.x+.22,.31)*smoothstep(-.7,.52,r.z);
  metal+=vec3(1.16,.97,.68)*panel(r.x-.75,.12)*smoothstep(.0,.29,r.z);
  metal+=vec3(.34,.264,.078)*smoothstep(-.14,.7,stripe);
  metal*=1.-.51*panel(stripe+.10,.15);
  metal+=bright*panel(stripe+.35,.09)*.64;
  metal+=bright*panel(stripe-.43,.083)*.53;
  metal+=bright*panel(r.x+.62,.144)*smoothstep(-.56,.07,r.z)*1.36;
  metal+=vec3(1.,.83,.52)*rim*.48;
  return metal;
}

void main(){
  vec3 n=normalize(oriented);
  if(!gl_FrontFacing)n=-n;
  vec3 v=normalize(eye);
  vec3 r=reflect(-v,n);
  float nv=clamp(dot(n,v),0.,1.);
  float keyLight=dot(n,key);
  float cheek=mix(.02,1.,smoothstep(-.82,.97,keyLight));
  float fill=positive(dot(n,vec3(.741,.11,.66)));
  float side=positive(dot(n,vec3(.78,.49,-.38)));
  float back=positive(dot(n,vec3(-.72,.48,-.49)));
  float rim=(1.-nv)*(1.-nv);
  float spec=clamp(dot(n,normalize(v+key)),0.,1.);
  int type=int(fabric.x+.5);
  float occlusion=max(.13,fabric.y/255.);
  vec3 base=pigment;
  vec3 warmth=vec3(1.,.951,.925);
  vec3 cool=vec3(.69,.74,1.);
  vec3 diffuse=vec3(.365,.318,.432)+.804*cheek*warmth+.228*fill*cool;
  float sheen=.027;
  float exponent=38.;
  float edge=.078;
  if(type==2||type==8){ // brushed leather, enamel
    sheen=.223;
    exponent=54.;
    edge=.129;
  }else if(type==1){
    sheen=.064;
    edge=.121;
  }else if(type==5||type==11){
    sheen=.72;
    exponent=103.;
  }else if(type==7){
    sheen=.141;
    exponent=41.;
    edge=.153;
  }
  float shine=pow(spec,exponent);
  vec3 c=base*diffuse;
  if(type==9||type==4){
    #ifdef FACE
      if(type==9)base=portrait(skin);
    #endif
    float soft=clamp(.693+keyLight*.394+.064*fill,0.,1.07);
    vec3 light=mix(vec3(.77,.445,.491),vec3(1.018,.99,1.),soft);
    c=base*light*mix(vec3(.66,.54,.61),vec3(1.),occlusion);
    c+=warmth*shine*.012+vec3(.059,.023,.02)*rim;
  }else{
    float bounce=side*side+back*back;
    c+=warmth*shine*sheen;
    c+=(.45*rim+bounce)*cool*edge;
    if(type==7) {
      c*=vec3(.786,.811,.914);
      // Long softbox across the bevel of each curl, plus a cool rear fill.
      vec3 axis=normalize(vec3(-.242,.42,.88));
      float streak=panel(dot(n,axis)-.81,.076)*smoothstep(.35,1.,n.z)*smoothstep(-.16,.34,n.y);
      c+=vec3(.076,.059,.095)*streak;
      c+=pow(spec,9.)*vec3(.026,.018,.039);
      c+=pow(positive(dot(n,vec3(.561,.257,.786))),38.)*vec3(.042,.035,.067);
    }
    if(type==0){
      // Pastel bounce on ivory. Preserve a cooler edge at the backlit hem.
      c*=mix(vec3(.862,.857,.893),vec3(1.042,.993,.965),cheek);
    }
    if(type==6) {
      vec3 gold=gilt(r,base,cheek,rim);
      float silver=smoothstep(-.12,.04,base.b-base.r);
      c=mix(gold,vec3(.78,.88,1.)*(dot(gold,vec3(.511,.36,.129))+.11),silver);
    }
    if(type==12)c=base*(1.27+.247*fill)+vec3(.2,.31,.34)*pow(spec,62.)+.136*rim;
    c*=mix(vec3(.145,.102,.188),vec3(1.),occlusion);
  }
  gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
}`;function lr(n,t){return new gn({name:n?"Crew · portrait":"Crew · studio",vertexColors:!0,side:xn,defines:n?{FACE:1}:{},uniforms:n?{printMap:{value:n},expression:{value:t}}:{},vertexShader:Sx,fragmentShader:wx})}var Lu=["mechanic","pilot","comet","peony","fleece","waves","bonnet","waves","breeze","wild","pigtails","wild","sailor","rustic","peony","breeze","bonnet","weathered","bob","breeze","bonnet","ringlets","coronet","wild","comet","wild","bonnet","weathered","bob","rustic","court","twists","bonnet","wild","bonnet","ringlets","waves","breeze","court","breeze","bonnet","wild","comet","rustic","waves","pilot","cascade","pilot","bonnet","fleece","bonnet","rustic","waves","elder","court","bonnet","waves","breeze","pigtails","rustic","rustic","blunt","elder","court","bob","wild","bob","rustic","bonnet","elder","breeze","coronet","peony","breeze","camellia","elder","rustic","bonnet","heron","court"];var Du=["courier","relay","radio","medic","mechanic","marshal","apron","frost","relay","explorer","radio","scout","sailor","explorer","relay","marshal","frost","frost","frost","explorer","frost","explorer","regalia","frost","forgeApron","mechanic","mechanic","marshal","scholar","explorer","silkDress","relay","apron","explorer","apron","explorer","apron","scholar","silkDress","silkDress","frost","frost","explorer","mechanic","silkDress","frost","silkDress","scout","frost","scout","scout","explorer","scout","scout","silkDress","scout","gown","marshal","gown","marshal","gown","gown","marshal","gown","medic","courier","scholar","relay","relay","scholar","relay","regalia","festival","hanfu","silkDress","ceremony","festival","festival","ceremony","ceremony"];var Nu={1:[-.144,-.011,0,.144,-.011,0,0,.091,-.166],3:[-.182,-.013,0,.182,-.013,0],4:[-.104,-.092,.031,.077,.046,.026],5:[-.114,-.066,0,.114,-.066,0,0,-.017,.021],6:[-.137,-.054,.017,.137,-.054,.017,0,.007,.02],7:[-.128,-.053,0,.128,-.053,0],8:[-.129,-.076,0,.129,-.076,0],9:[-.178,-.013,0,.178,-.013,0],10:[-.151,-.063,0,.151,-.063,0],11:[-.095,-.078,-.045,.107,-.026,.123,0,.022,.043],13:[-.157,0,0,.157,0,0],14:[-.126,-.055,.014,.126,-.055,.014,0,.078,.034],15:[-.139,-.046,0,.139,-.046,0],16:[null,null,null,0,-.056,0,.246,.053,-.042],17:[null,null,null,0,.18,0,.302,-.088,-.016],18:[-.067,-.094,0,.066,-.094,0,0,-.011,0],19:[0,.144,0,null,null,null,-.251,-.037,-.038],20:[-.118,-.022,0,.1,-.065,.048,.025,.083,.044],21:[-.149,-.095,0,.01,.024,0,.137,.071,.018],22:[-.17,-.012,0,.17,-.012,0],23:[-.137,-.102,0,.137,-.102,0],24:[0,0,0,null,null,null,-.263,-.044,-.036],25:[0,.106,0,.466,.144,0,-.287,-.062,-.032],26:[-.021,0,0,null,null,null,-.136,-.041,-.029]};var Uu={27:[null,null,null,-.058,-.174,.006,.303,.113,-.033],28:[-.159,-.063,.024,.159,-.063,.024],29:[-.18,-.019,.027,.18,-.019,.027],30:[null,null,null,0,-.14,.014,.333,.156,-.044],31:[-.134,-.072,.025,.134,-.072,.025],32:[-.247,.019,.003,.16,-.069,.014],33:[-.195,-.037,-.088,.195,-.037,-.088,0,.005,.023],34:[null,null,null,.044,-.094,.052,.212,.097,.04],35:[-.206,-.088,.021,.206,-.088,.021,0,.042,.023],36:[-.154,-.047,.022,.154,-.047,.022],37:[-.135,-.096,.017,.137,-.078,.019,.125,.059,.026],38:[null,null,null,.022,-.112,.004,.219,.124,.034],39:[-.166,-.046,.026,.166,-.046,.026,0,.042,.05],40:[-.131,.028,.004,.143,-.014,.009,0,.03,.01],41:[null,null,null,-.082,-.054,.013,.281,.142,-.02],42:[-.329,-.115,0,.329,.115,0,0,0,-.101],43:[null,null,null,-.019,-.127,-.023,.287,.126,-.047],44:[-.147,-.048,.017,.147,-.048,.017],45:[-.18,-.074,.018,.18,-.074,.018],46:[null,null,null,0,-.14,.014,.341,.148,-.036],47:[-.087,-.129,.015,.054,-.14,.014,.139,.131,.025],48:[-.144,-.084,.01,.144,-.084,.01],49:[-.169,-.076,.019,.207,.025,-.018],50:[null,null,null,.014,-.139,-.015,.23,.122,-.039],51:[-.15,-.015,.01,.123,-.025,.015],52:[-.144,-.104,.017,.144,-.104,.017,0,.021,0]};var Fu={53:[-.164,-.035,.01,.164,-.035,.01],54:[-.127,-.048,0,.127,-.048,0],55:[-.129,-.061,.038,.129,-.061,.038],56:[-.111,-.066,.068,.086,.109,.007,0,-.023,.012],57:[-.186,.073,.041,.186,.073,.041,0,-.115,.05],58:[null,null,null,0,-.06,0,.275,.123,-.02],59:[-.099,-.062,.013,.069,.044,.007,0,.021,-.041],60:[-.189,-.063,.004,.189,-.063,.004,.056,-.032,0],61:[-.15,-.055,0,.15,-.055,0,0,-.034,.01],62:[null,null,null,0,-.056,0,.388,.173,-.032],63:[null,null,null,.052,-.094,0,.342,.161,-.013],64:[-.132,-.06,0,.132,-.06,0],65:[.023,.058,.018,null,null,null,-.365,-.153,-.056],66:[-.106,-.066,.008,.106,-.066,.008],67:[-.167,-.022,.007,.167,-.022,.007],68:[-.109,-.08,0,.109,-.08,0],69:[-.147,-.036,0,.147,-.036,0],70:[-.071,.13,0,null,null,null,-.265,-.207,-.069],71:[-.105,-.057,.013,.105,-.057,.013],72:[-.156,-.063,.01,.156,-.063,.01],73:[-.108,-.021,.002,.107,.023,.002,.033,.211,-.067],74:[null,null,null,-.137,.048,0,.494,-.045,.002],75:[-.157,-.026,.008,.157,-.026,.008],76:[-.14,-.032,0,.14,-.032,0],77:null,78:[-.093,-.103,0,.104,-.095,0,-.178,.137,.011],79:[-.107,-.078,.009,.107,-.078,.009,.183,.112,-.003]};var Ou=["goggles daisy","specs","radio","nurse heart","wool hatgoggles","marshal plaits","chef wheat plaits","kitty winterphones mask","sunglasses","mail","goggles phones","beret","","watch ring","mask hibiscus","star","bear","polar","winterphones","mask","","round","","wool","sunglasses","miner","weld","marshal round","cat phones round","miner phones","tiara hoops","sunglasses","sunhat","forest round","ladybug","forest acorn","sunhat","sunglasses","wisteria","antler","wool hatgoggles","cloudcap","checker phones","cap","round","headset","circlet wings","feather star","cactus","","ranger","hatgoggles","veil round","goggles","dancer hoops","","rose","","phones","jazz","jester","party","round","moon","","goggles","specs","","","round goggles","sunglasses star","halo wings","peony round coral","reed","peony plaits coral","immortal beard","","lion plaits","heron","phoenix"];var Bu=["","hair","coat","accent","skin","boot","glove","pants","scarf","hat","badge","optic","beard","metal","prop","lining"];function ec(n){return n===12?["sailor"]:["face","cut-"+Lu[n],"gear-"+uo[n],"dress-"+Du[n],"sig-"+n,...Ou[n].split(" ").filter(Boolean).map(t=>"trim-"+t)]}var xs={...Nu,...Uu,...Fu,0:[-.183,-.025,0,.183,-.025,0,0,-.005,-.01],2:[-.15,-.055,0,.065,-.142,0,.038,.055,.001]},nc={0:"drone",2:"rocket"};for(let[n,t]of Object.entries(xs))t&&![0,1,2].includes(Number(n))&&(nc[n]="item"+n);var zu={read:"book",fix:"hammer",eat:"spoon",serve:"tray"};function ku(n,t){return t==="hello"?nc[n]:zu[t]}var EM=[...new Set(Array.from({length:80},(n,t)=>ec(t)).flat()),...[...Object.values(zu),...Object.values(nc)].map(n=>"prop-"+n)];var Tx={0:{badge:16760099,optic:16753938,hair:7749678},1:{optic:1361619,hair:10332876,scarf:5345966},2:{accent:14558007,hair:13444663},3:{badge:16737926,hat:16776699},4:{hat:14182183,optic:16751388,hair:6831408,beard:7159863},5:{hat:5450351},6:{hat:16770750,badge:16777215,accent:7442765,scarf:16772044},7:{hat:11652847,optic:1285359,hair:13163256,scarf:15594748},8:{optic:3760291},9:{hat:3688755},10:{optic:15493006,scarf:16762579,coat:16373465},11:{hat:3549234,accent:15839556,coat:3089971,scarf:1397860,pants:3617859},13:{hat:4730674,coat:15760178,scarf:5520952,boot:5322291,pants:13328174},14:{badge:15876679,optic:2150644,coat:1280924},15:{pants:16248808,scarf:12152776},16:{hat:16768985,coat:13383997,scarf:13574979,glove:12661328,accent:16764270,pants:6891063,boot:6765369},17:{hat:2176870,coat:2572668,scarf:8612693,glove:3682108,accent:4287405,beard:15986409,pants:2439258,hair:16053233},18:{coat:9524143,glove:5453141,accent:12945389,scarf:7687288,pants:6042456,boot:7687778},19:{coat:2642071,optic:1277157,scarf:15725561,accent:16752942,pants:3553106,glove:4471637},20:{hat:3168076,badge:15268863,glove:3167812,scarf:3365447,coat:2512454,boot:5847092,pants:16768710,accent:15249211},21:{optic:13710129,coat:16759593,scarf:6440262,accent:16776437,glove:4403267,pants:5518396},22:{hat:16775391,hair:16772299,coat:4800394,glove:16052991,scarf:16776441,accent:16764500,boot:6513283},23:{hat:2368343,glove:3222865,accent:5427676,coat:3289183,boot:4011089,scarf:3815044},24:{hair:14821700,optic:7419247,glove:4533561,scarf:4925491,coat:15030310,pants:15620903,accent:4334394,boot:6501164},25:{hat:15695907,coat:16771265,glove:4076869,scarf:14772254,accent:15444820,pants:2765641,boot:5323067},26:{hat:4801364,coat:11855304,scarf:16053737,glove:6831412,pants:4357993,boot:4666694},27:{hat:1520239,coat:2111093,scarf:12264257,optic:16758575,glove:5257308,pants:4735076,hair:16052215,beard:16183550},28:{coat:16249599,glove:6308951,scarf:10635726,accent:11503359,optic:4798807,pants:4271703,boot:5783899},29:{hat:12966955,coat:11914293,glove:5060935,scarf:4339269,pants:5257302,accent:15593182},30:{badge:14489719,coat:11210805,scarf:6624045,hair:15230497,glove:4206916,accent:15841838,boot:4139062,lining:16235572,pants:3350070},31:{coat:6826369,hair:5844081,glove:4272200,pants:5384546,optic:8871093,accent:14389228,boot:5256284,beard:4268092},32:{hat:15380827,badge:16773327,coat:15592130,glove:7097665,scarf:3040826,accent:16763971,pants:5073208,boot:6371382},33:{hat:9000755,optic:11428900,coat:11962960,glove:4601666,scarf:2640183,accent:14855016,pants:3429170},34:{hat:14166584,coat:13706294,glove:4203572,badge:16776694,scarf:10294830,accent:16769986,pants:4332071,boot:5976128},35:{hat:7950390,coat:4808999,glove:4797245,scarf:6714673,accent:13674585,boot:5650485,pants:4535106},36:{hat:16768900,coat:16764229,scarf:16759862,accent:16760889,pants:7878437,glove:15178789,boot:6238258},37:{optic:4693960,coat:16120063,accent:6327498,scarf:2647189,glove:3815516,pants:2371145},38:{badge:13078516,coat:9258920,scarf:15192048,lining:16761298,glove:7094618,accent:10778087,boot:5650261,pants:16775926},39:{badge:16055501,coat:1462322,scarf:16774089,lining:5869643,glove:5326137,accent:14593620,boot:4401451,pants:4532265},40:{hat:9195568,coat:6720989,glove:7422015,optic:6704301,scarf:12331318,pants:5467588,accent:16761141,boot:5583163},41:{hat:16317695,hair:2831708,coat:2440572,scarf:2442893,glove:4406102,accent:16695380,pants:3552594,boot:5255995},42:{glove:4142403,coat:16765216,scarf:3617093,accent:2892341,pants:4469829,hair:2958906,boot:4798267},43:{hat:1139051,coat:16773590,glove:5845814,scarf:1461329,pants:1663849,accent:16760911,beard:9521449,boot:7359026},44:{coat:11499978,hat:16183807,scarf:16775660,optic:11828012,glove:16248038,accent:13209336,pants:4335169},45:{coat:2524343,glove:3814478,scarf:1459318,pants:3424620,boot:6505535},46:{coat:16774621,hat:16774374,scarf:4734604,glove:8671299,hair:16768140,accent:16762432,boot:16773333,pants:2830661,lining:16565065,badge:2844376},47:{coat:2695489,hair:2302271,glove:3550032,scarf:3617125,accent:13611091,boot:4534859,pants:3090259},48:{hat:10667340,coat:7180599,glove:5781043,scarf:12989273,pants:5321518,accent:16503115,boot:8534070},49:{hat:16378846,coat:15982271,glove:5651769,hair:3680564,beard:3680051,scarf:2374293,pants:4731968,accent:15380025,boot:6307882},50:{hat:6304562,coat:7484973,glove:5780544,scarf:14590780,pants:5776945,accent:15973459,boot:5645617},51:{hat:16110997,coat:15386515,glove:5517368,scarf:3163700,pants:14199413,accent:6373159,boot:6505783,optic:3752796},52:{optic:14985020,hair:15650778,coat:2258819,glove:4207177,scarf:3698034,pants:16774881,boot:4732221,accent:16768391},53:{hair:14866898,beard:16248812,optic:12537624,coat:11825217,glove:7356731,accent:16759089,scarf:11482937,pants:14658427,boot:6569007},54:{hair:4727093,hat:11149888,coat:10294586,glove:15043673,accent:15181874,scarf:16309934,lining:6889544,badge:15602771,pants:6431809,boot:6764082},55:{hat:1397862,coat:1517122,glove:3287872,scarf:1987166,accent:16762184,boot:5521723,pants:2044742},56:{badge:10684721,hair:15525097,coat:7868463,scarf:3215144,pants:6232624,glove:3547705,accent:16435843,boot:6890546},57:{coat:14915110,hair:6732986,hat:3091552,scarf:2506090,accent:2238039,pants:2829127},58:{hair:16746685,coat:15234477,glove:16772084,scarf:16774893,accent:12286444,boot:16760780,pants:7809373},59:{hat:2697305,hair:3484762,coat:3028585,pants:3419227,glove:3811396,boot:4208711,scarf:8824793},60:{hat:12129610,coat:10427453,glove:16776175,scarf:16774374,accent:15578675,pants:2893137,boot:5645872},61:{hat:5775710,coat:5906011,scarf:14858457,glove:4007490,badge:14518763,accent:16499033,pants:4596808,boot:5776964},62:{optic:14916150,coat:3155505,pants:3155512,glove:16775659,boot:3679275,scarf:16051426,accent:16570492},63:{coat:2498648,scarf:7431080,hair:3156055,accent:11191551,glove:3285072,boot:5255774,badge:14665462},64:{coat:16773084,hat:15661304,hair:7589052,glove:5784393,badge:1690549},65:{optic:16758055,coat:16742456,hair:16379901,glove:3747127,scarf:3025728,boot:4797755,pants:3551810,accent:16760394},66:{optic:15447620,coat:9527991,boot:6504333,scarf:15455999,hair:9844836,glove:4667220,accent:12823537,badge:6744319},67:{coat:16561207,accent:3094090,pants:3157059,glove:4077892,hair:12601133,boot:4208453},68:{hat:16641759,coat:16773597,hair:16757389,accent:16552240,scarf:5718384},69:{optic:16760144,scarf:1454661,coat:15988479,boot:4535096,glove:3289926,pants:2699847,accent:6070487,beard:16248574},70:{optic:5270738,hair:2307956,boot:2503766,coat:2381987,glove:3157307,scarf:3754358},71:{accent:16696414,lining:10124526,boot:16775675,glove:16776190,coat:16708339,scarf:14208762,hair:15263483},72:{badge:13312314,optic:16169525,coat:11344679,scarf:16762729,boot:5450295,glove:11213869,accent:16760629,hair:4334383},73:{coat:1533270,hair:1589830,glove:16769743,scarf:16772525,boot:4469047,pants:1199943},74:{badge:16225453,glove:16769485,scarf:16772592,accent:10690897,pants:16771805,boot:6238264},75:{hair:15524337,beard:16050931,coat:3953043,glove:16768714,accent:15587231,scarf:16710127},76:{hat:13705271,coat:2705023,pants:2111846,boot:2697540,glove:3681600},77:{hat:14497333,glove:16773861,coat:14695217,scarf:16766790},78:{coat:16380895,hair:14999532,glove:16768715,scarf:1516868,pants:3616833},79:{badge:14036811,glove:16769492,coat:12591926,scarf:8394806,boot:4465460,accent:16170320,hair:4334389,lining:16768146}};function Hu(n){let t=ti[n],e={coat:t.coat,accent:t.accent,hair:t.hair,boot:5322565,glove:5980241,scarf:t.accent,hat:t.coat,badge:t.accent,pants:3354696,optic:4796487,beard:t.hair,lining:16246219,...Au[n],...Tx[n]},i=t.flags.includes("deep");return e.skin=[24,45,59].includes(n)?15180156:i?12416599:16767946,e}function Vu(n,t){return Bu.map((e,i)=>{if(!i||t===12)return null;let s=n[e]??16777215,r=e==="hair"?5718136:e==="skin"?16767946:16777215;if(s===r)return null;let a=[];for(let l of[16,8,0]){let c=r>>l&255,o=s>>l&255,h=new Uint8ClampedArray(256);for(let f=0;f<256;f++)if(e==="hair"){let u=Math.pow(f/c,.84);h[f]=f>c?o+(f-c)*(.43+(255-o)*.0024):Math.pow(u,1.14)*o}else h[f]=f*o/c;a.push(h)}return a})}function Ax(n){let t=new DataView(n.buffer,n.byteOffset,n.byteLength),e=4+t.getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(n.subarray(4,e)));if(i.version!==2)throw Error("Unknown passenger model");function s(a){let l=new Uint16Array(a),c=0;for(let o=0;o<a;o++,e+=2)l[o]=c=c+t.getUint16(e,!0)&65535;return l}let r=i.nodes.map(([a,l,c,o,h,f])=>{let u={name:a,parent:i.nodes[l]?.[0],matrix:c};if(!o)return u;let m=new Float32Array(o*3),g=new Int16Array(3);for(let T=0;T<m.length;T++,e+=2)g[T%3]+=t.getInt16(e,!0),m[T]=g[T%3]/8192;let M=new Int8Array(n.buffer,n.byteOffset+e,o*3).slice();e+=M.length;let d=n.slice(e,e+o*3);e+=d.length;let p=n.slice(e,e+o),y=n.slice(e+o,e+2*o);return e+=o*2,{...u,near:s(h),far:s(f),positions:m,normals:M,pigment:d,surface:p,shade:y}});if(e!==n.length)throw Error("Incomplete passenger data");return r}var _s,Gu=12*1024*1024,fo=0,xi=new Map;function Ex(n){_s=JSON.parse(n),xi.clear(),fo=0}function Wu(n){let t=xi.get(n);if(t)return xi.delete(n),xi.set(n,t),t.part;if(!_s){let a=document.getElementById("rail-figure");Ex(a.textContent),a.textContent=""}if(!_s[n])throw Error("Missing passenger component "+n);let e=_s[n];if(typeof e=="string"){if(Uint8Array.fromBase64)e=Uint8Array.fromBase64(e);else{let a=atob(e);e=new Uint8Array(a.length);for(let l=0;l<a.length;l++)e[l]=a.charCodeAt(l)}_s[n]=e}let i=Tu(e),s=n.startsWith("contact/")?i:Ax(i),r=s===i?i.byteLength:s.reduce((a,l)=>{for(let c of Object.values(l))ArrayBuffer.isView(c)&&(a+=c.byteLength);return a},0);if(r<=Gu){for(;fo+r>Gu;){let a=xi.keys().next().value;fo-=xi.get(a).bytes,xi.delete(a)}fo+=r,xi.set(n,{part:s,bytes:r})}return s}function Rx(n,t){let e=0,i=0,s=0;for(let g of n)e+=g.surface.length,i+=g.near.length,s+=g.far.length||g.near.length;let r=new Float32Array(e*3),a=new Int8Array(e*3),l=new Uint8Array(e*3),c=new Uint8Array(e*2),o=e>65535?new Uint32Array(i+s):new Uint16Array(i+s),h=0,f=0,u=i;for(let g of n){r.set(g.positions,h*3),a.set(g.normals,h*3);for(let d=0;d<g.surface.length;d++){let p=d+h,y=g.surface[d];c[p*2]=y&15,c[p*2+1]=g.shade[d];let T=t[y>>4];for(let b=0;b<3;b++){let A=g.pigment[d*3+b];l[p*3+b]=T?T[b][A]:A}}for(let d=0;d<g.near.length;d++)o[f++]=h+g.near[d];let M=g.far.length?g.far:g.near;for(let d=0;d<M.length;d++)o[u++]=h+M[d];h+=g.surface.length}let m=new mn;return m.setIndex(new ye(o,1)),m.setAttribute("position",new ye(r,3)),m.setAttribute("normal",new ye(a,3,!0)),m.setAttribute("color",new ye(l,3,!0)),m.setAttribute("finish",new ye(c,2)),m.setDrawRange(0,i),{g:m,near:i,far:s}}function ic(n,t,e){let i=new Un,s=Hu(t),r=Vu(s,t),a=typeof document>"u"?new Fe:Cu(t,s),l=new he(0,0,0,0),c=lr(),o=lr(a,l),h=Object.create(null),f=new Map,u=[],m=ec(t),g=ku(t,e);g&&m.push("prop-"+g);for(let M of m)for(let d of Wu(M)){let p=h[d.name];p||(p=new Un,p.name=d.name,p.matrix.fromArray(d.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),h[d.name]=p,(d.parent?h[d.parent]:i).add(p)),d.near&&(f.has(p)||f.set(p,[]),f.get(p).push(d))}for(let[M,d]of f){let p=Rx(d,r);if(M===h.head&&_s["contact/"+t]){let T=Wu("contact/"+t),b=p.g.attributes.finish.array;if(T.length*2!==b.length)throw Error("Outdated headwear bake "+t);for(let A=0;A<T.length;A++)b[2*A+1]=Math.max(31,b[2*A+1]-4*T[A])}u.push(p);let y=new Ye(p.g,M===h.head?o:c);y.castShadow=!0,M.add(y)}return[74,75,78,79].includes(t)&&h.head.scale.setScalar(1.093),(g==="hammer"||g==="spoon")&&h.handR.add(h.prop),n.add(i),{root:i,id:t,action:e,prop:g,fit:Eu(t,h),body:h.body,scene:h.neck,atlas:a,joints:h,expression:l,home:0,baseY:0,turn:0,hello:0,detailed:!0,detail(M){if(this.detailed!==M){this.detailed=M;for(let{g:d,near:p,far:y}of u)d.setDrawRange(M?0:p,M?p:y)}},dispose(){i.removeFromParent();for(let{g:M}of u)M.dispose();a.dispose(),c.dispose(),o.dispose()}}}var Cx=n=>Math.min(1,Math.max(0,n)),Ix=new dn,cr=(n,t,e,i=new Me)=>i.setFromEuler(Ix.set(n,t,e,"ZXY")),_i=(n,t,e)=>cr(-Math.atan2(e,Math.hypot(n,t)),0,Math.atan2(n,-t)),Px=[{id:"L",upper:[_i(-.145,-.156,-.018),_i(-.226,.199,.107)],lower:[_i(-.126,-.135,-.017),_i(-.043,.264,.113)]},{id:"R",upper:[_i(.145,-.156,-.018),_i(.131,-.155,.11)],lower:[_i(.126,-.135,-.017),_i(.106,.09,.17)]}],Lx=cr(.06,1.43,-.69),Dx=cr(.27,0,-3.48),sc=new Me,po=new Me,Nx=new Me;function Xu(n,t=1,e){let i=Cx(t),s=a=>e?e[a]:n.getObjectByName(a),r=(a,l)=>a+(l-a)*i;for(let a of Px){let l=a.id,c=l==="L",o=s("arm"+l),h=s("elbow"+l),f=s("hand"+l),u=o.quaternion.slerpQuaternions(a.upper[0],a.upper[1],i);sc.slerpQuaternions(a.lower[0],a.lower[1],i),c?po.slerpQuaternions(Lx,Dx,i):cr(r(-.32,-.63),0,r(.61,.38),po);let m=r(1,c?1.494:1.08),g=r(1,c?1.58:1.183),M=r(1,c?1.085:1.06);c?o.position.set(r(-.255,-.296),r(1.392,1.471),.117*i):o.position.set(.255,1.392,0),s("sleeve"+l).scale.set(M,m,M),h.position.y=-.214*m,h.quaternion.copy(u).invert().multiply(sc),s("fore"+l).scale.set(M,g,M);let d=s("cuff"+l);if(d.scale.setScalar(M),d.position.y=(M-g)*.184,f.position.y=-.184*g,f.quaternion.copy(sc).invert().multiply(po),f.scale.setScalar(r(1,c?1.25:1.17)),c){s("gripL").rotation.x=i*(s("gripR")?.205:1.07);let p=s("capeL");if(p){let y=1-(1-i)**5,T=Math.sin(Math.PI*i**.62),b=16*i*(1-i)**6;p.rotation.set(.07*y-.61*T,-.27*y-.38*T,-.233*y-.22*T,"YZX"),p.position.set(-.255+.016*y+.057*b,1.392+.011*y+.051*T+.06*b,-.126*y-.085*T)}}else{let p=s("bell");p&&(p.scale.setScalar(1/f.scale.x),p.quaternion.copy(po).invert().multiply(cr(r(-.09,-.245),0,r(.08,.155),Nx)))}}s("thighL").rotation.set(-.37*i,0,.32*i),s("thighL").position.y=.9551+.018*Math.sin(Math.PI*Math.min(i*1.6,1)),s("kneeL").rotation.set(.88*i,-.06*i,-.675*i),s("bootL").rotation.set(-.172*i,.26*i,.105*i),s("thighR").rotation.z=-.072*i,s("kneeR").rotation.z=.024*i,s("bootR").rotation.z=.048*i,s("thighR").position.y=.9555}var Ux={skip:[.232,.085,-.31,.25,.931,-.455,-.242,.18,-.1,.048],march:[.302,.032,-.34,-.07,.17,.031,.145,-.17,.02,.042],atEase:[.187,-.039,-.16,-.18,.24,.033,-.057,-.22,.02,-.061],offer:[.237,-.087,-.22,.09,.4,-.136,-.122,-.07,-.03,.042],pivot:[.314,.078,-.073,.13,.42,-.32,-.205,.23,.08,-.081],guard:[.102,-.024,-.09,-.127,.14,.034,-.047,-.24,0,.003],dancing:[.271,.107,-.46,.152,1.18,-.51,-.191,.15,.14,.053],formal:[.124,.034,-.11,.021,.13,-.037,-.012,-.14,0,.011]},Fx=[1,-8,-3,4,-5,8,-4,-1,2,-2,7,-5,0,-3,1,-8,-7,6,4,-2,1,-4,5,2,-3,6,-6,-8,4,3,-7,-3,4,-5,7,-4,1,-2,5,4,-1,2,3,-8,4,-1,5,-5,7,-2,3,-4,-5,6,7,-2,5,-8,-7,4,-7,4,-8,5,1,-3,-4,2,-4,8,-2,5,4,-5,1,-8,2,-7,-5,5],Ox=Object.values(Ux),mo=Fx.map(n=>{if(!n)return null;let t=Math.sign(n),[e,i,s,r,a,l,c,o,h,f]=Ox[Math.abs(n)-1];return{mirror:t,yaw:e*t,tilt:i*t,thigh:s,splay:r,knee:a,fold:l,ankle:c,pivot:o,roll:h*t,slide:f*t}});function qu(n,t,e){let{mirror:i,thigh:s,splay:r,knee:a,fold:l,ankle:c,pivot:o}=t;for(let h of[-1,1]){let f=h===-1?"L":"R",u=h===-i,m=i*e;n["thigh"+f].rotation.set(u?s*e:.067*e,0,u?r*m:-.071*m),n["knee"+f].rotation.set(u?a*e:0,0,u?l*m:.012*m),n["boot"+f].rotation.set(u?c*e:-.067*e,u?o*m:.146*m,u?-(r+l)*m:.059*m)}}var rc=new H,ac=new H,Bx=new H,hr=new H,vs=new H,ys=new H,kn=new H,go=new H,ur=new Me,fr=new Me,xo=new dn,Zu=(n,t)=>t.setFromEuler(xo.set(-Math.atan2(n.z,Math.hypot(n.x,n.y)),0,Math.atan2(n.x,-n.y),"ZXY"));function Oe(n,t,e,i,s,r=-1,a=.17,l=-.78,c=-.744){let o=t<0?"L":"R",h=n["arm"+o],f=n["elbow"+o],u=n["hand"+o];h.position.set(.255*t,1.392,0),ur.setFromEuler(xo.set(r,l*t,a*t,"ZXY"));let m=n["grip"+o];m&&(m.rotation.x=c),m||t<0?hr.set(-t*.014,-.088,.075):hr.set(-.06,-.053,.062),rc.copy(h.position),ac.copy(hr).applyQuaternion(ur).negate().add(Bx.set(e,i,s)),vs.subVectors(ac,rc);let g=vs.length();vs.normalize();let M=Math.max(1,g/.38),d=.214*M,p=.184*M,y=(d*d-p*p+g*g)/(2*Math.max(g,.001));ys.set(t*.59,-1,-.36),ys.addScaledVector(vs,-ys.dot(vs)).normalize(),ys.multiplyScalar(Math.sqrt(Math.max(0,d*d-y*y))).addScaledVector(vs,y),Zu(ys,h.quaternion),Zu(ac.sub(rc).sub(ys),fr),f.quaternion.copy(h.quaternion).invert().multiply(fr),u.quaternion.copy(fr).invert().multiply(ur);let T=1+Math.min(.13,(M-1)*.4);n["sleeve"+o].scale.set(T,M,T),f.position.y=-d,n["fore"+o].scale.set(T,M,T),n["cuff"+o].position.y=(T-M)*.184,n["cuff"+o].scale.setScalar(T),u.position.y=-p,u.scale.setScalar(1)}function $u(n,t,e,i,s,r,a){Oe(n,-1,t,e,i),Oe(n,1,s,r,a)}var zx={6:1.21,7:1.19,8:1.21,9:1.11,10:1.24,11:1.187,13:1.19,14:1.38,15:1.15,16:1.29,17:1.12,18:1.3,19:1.41,20:1.42,21:1.383,22:1.32,23:1.23,24:1.59,25:1.28,26:1.44,27:1.24,28:1.23,29:1.27,30:1.42,31:1.25,32:1.13,33:1.094,34:1.28,35:1.104,36:1.204,37:1.189,38:1.338,39:1.26,40:1.48,41:1.39,42:1.27,43:1.25,44:1.31,45:1.17,46:1.48,47:1.49,48:1.24,49:1.28,50:1.38,51:1.29,52:1.31,53:1.32,54:1.25,55:1.29,56:1.33,57:1.29,58:1.45,59:1.34,60:1.2,61:1.411,62:1.27,63:1.438,64:1.64,65:1.43,66:1.25,67:1.33,68:1.57,69:1.38,70:1.53,71:1.26,72:1.46,73:1.42,74:1.05,75:1.12,76:1.48,78:1.19,79:1.039};function Yu(n,t,e,i,s,r){let{joints:a,action:l,prop:c,id:o}=n,h=a.prop,f=1.195+t*.009;if(l==="hello"){if(o===12)return;let u=xs[o];if(!u){for(let z of[-1,1])Oe(a,z,z*.23,f+.205,.316,-1.797,.096,-1.234,-1.04);return}let[m,g,M,d,p,y,T=0,b=0,A=0]=u,E=mo[o],x=m===null||d===null,S=[1,5,6,16,17,18,29,32,35,37,42,49,55,57,60,68,72,74,75].includes(o),U=x||o===1||o===42?0:E.slide,P=T+U,L=1.2+b+r*(.081+e*.032)+(o===1?0:t*.009),k=.433+A;if(h){if(h.scale.setScalar(zx[o]||1),h.rotation.z=S?0:E.roll+.017*t,(o===59||o===73)&&(a.head.updateMatrix(),a.neck.updateMatrix(),go.set(0,-44/300,79.5/300).applyMatrix4(a.head.matrix).applyMatrix4(a.neck.matrix),o===59?(h.rotation.z=.03+.053*e,kn.set(-20,82.8,-25)):(h.rotation.z=.114+.036*t,kn.set(-12.72,-2.68,-8.3)),kn.multiplyScalar(h.scale.x/300).applyQuaternion(h.quaternion),P=go.x-kn.x,L=go.y-kn.y-.14*r,k=go.z-kn.z+.055*r),o===62){let z=.5+.5*Math.sin(n.batonPhase),W=z*z*z;P+=.063*Math.cos(.5*n.batonPhase),L+=.104-.126*W,h.rotation.z=.12-.62*W+.174*Math.sin(.5*n.batonPhase)}h.position.set(P,L,k)}let X=o===30||o===46||o===47||o===60||o===66||o===68||o===71,C=(z,W,V,et)=>{if(W===null&&o===62)return Oe(a,z,-.561,1.289+.086*Math.sin(n.batonPhase*.5),.316,-1.91,-.079,-.296,.049);if(W===null&&(o===58||o===63))return Oe(a,z,z*.531,1.289+t*.061,.348,-1.548,.46,-.236,-.194);if(W===null&&(o===19||o===65))return Oe(a,z,.418,1.506,.271,-2.663,.24,-1.08,-1.087);if(W===null)return Oe(a,z,z*.357,1.02,.026,-.159,.234,-1.193,-.48);if(h&&(kn.set(W,V,et).multiply(h.scale).applyQuaternion(h.quaternion),W=kn.x,V=kn.y,et=kn.z),X)return Oe(a,z,P+W,L+V,k+et,-1.49,-.19,-.52,-.145);if(m===null||d===null)return Oe(a,z,P+W,L+V,k+et,-1.134,.022,-1.08,-.97);Oe(a,z,P+W,L+V,k+et)};C(-1,m,g,M),C(1,d,p,y)}else if(c==="book")h.position.set(0,f+.003,.458),h.rotation.x=.36+.036*t,$u(a,-.251,f-.036,.372,.251,f-.036,.372);else if(c==="tray")h.position.set(0,f-.03,.435),$u(a,-.266,f-.063,.416,.266,f-.063,.416);else if(c==="hammer"){Oe(a,-1,-.232,1.083,.404,-1.63,.11,-.98,-.19);let u=.5+.5*e;Oe(a,1,.352,1.403-u*.31,.317+u*.142,-1.2,.032,-.92,-1.01),h.position.copy(hr),h.quaternion.copy(ur).invert().multiply(fr.setFromEuler(xo.set(.11+u*1.657,-.17,-.124,"YXZ")))}else if(c==="spoon")Oe(a,-1,-.235,1.063,.372,-1.119,.021,-.493,-.4),Oe(a,1,.275-i*.11,1.113+i*.28,.38+i*.073,-1.36,-.06,-1.23,-1.09),h.position.copy(hr),h.quaternion.copy(ur).invert().multiply(fr.setFromEuler(xo.set(1.81-i*2.039,-.15,.26+i*.24,"XYZ")));else if(l==="nap")Oe(a,-1,-.08,1.19,.284,-1.33,-.44,-1.08,-.22),Oe(a,1,.055,1.255,.328,-1.37,-.41,-1.11,-.32);else for(let u of[-1,1])Oe(a,u,u*.375,1.018+.062*Math.abs(s),.053+s*u*.24,-.311,.232,-1.116,-.46)}var kx=["armL","sleeveL","elbowL","foreL","cuffL","handL","gripL"].map(n=>({name:n,mirror:n.slice(0,-1)+"R",p:new H,q:new Me,s:new H}));function Qu(n,t,e,i){for(let{name:s,mirror:r,p:a,q:l,s:c}of kx){let o=n[i&&!t?r:s];t?(a.copy(o.position),l.copy(o.quaternion),c.copy(o.scale),i&&(a.x*=-1,l.y*=-1,l.z*=-1)):(o.position.lerp(a,e),o.quaternion.slerp(l,e),o.scale.lerp(c,e))}}function Hx(n,t,e){let i=[n.ball1,n.ball2,n.ball3];for(let s=0;s<3;s++){let r=(t/1.242+s/3+.08333333333333333)%1,a=r<.5,l=r*2%1,c=(a?1:-1)*(l*2-1),o=4*l*(1-l),h=i[s];h.position.set(.189*c,.027+o*(.298-.047*e),.012+(a?1:-1)*.082*o),h.rotation.y=2*Math.PI*r}}function Vx(n,t,e,i,s){let{emotion:r,id:a,action:l}=n,c=l==="nap"&&!t,o=!e&&!t&&Math.abs(i%(3.41+a%5*.171)-1.9)<.056,h=t&&r==="surprise",f=t&&!h&&(e||n.hello>.21&&n.hello<1.352),u=f&&r==="wave",m=c||o?1:f?2:0;if(!t&&l==="hello"&&[19,25,43,51,53,54,57,58,62,67,69,75,76].includes(a)){n.expression.set(a===58?2:[19,51,54,57,76].includes(a)?m:2,a===58?m:2,a===62?1:0,1);return}let g=c?3:h?2:f?r==="joy"?1:4:l==="eat"&&s>.45?2:0;n.expression.set(u&&a%2?0:m,u&&!(a%2)?0:m,g,h?1.135:c?.78:1)}function oc(n,t,e,i,s=0,r=0){let{root:a,body:l,action:c,joints:o,id:h}=n;n.hello=Math.max(0,n.hello-e);let f=i?0:t+1.345*h,u=Math.sin(f*2.4),m=Math.sin(f*5.2),g=Math.sin(f*1.307),M=Math.max(0,Math.sin(f*2.6)),d=n.hello>0,p=d?i?1:Math.max(0,Math.min(1,(1.6-n.hello)*5,n.hello*5)):0,y=p*p*(3-2*p),T=c==="hello"&&h===12?1:y,b=c==="hello"?mo[h]:null,A=c==="read"||c==="eat",E=c==="nap"?1-y:0,x=!i&&c==="walk";x&&!d&&(n.walkPhase=(n.walkPhase||0)+e*1.215);let S=n.walkPhase||0,U=x?Math.cos(S):0,P=x&&!d?Math.sin(S*4)*Math.abs(U):0,L=!i&&d&&n.emotion==="joy"?.092*y*Math.abs(Math.sin(n.hello*7.7)):0,k=.007*u;o.thighR.rotation.set(0,0,0),o.kneeR.rotation.set(0,0,0),o.bootR.rotation.set(0,0,0),Xu(l,T,o),b&&qu(o,b,1-y*.2);let X=c==="hello"&&xs[h]?.[3]===null,C=c==="hello"&&xs[h],z=C&&h!==1&&C[0]!==null&&C[3]!==null;Vx(n,d,i,f,M),a.position.y=n.baseY+(x?.042*Math.abs(P):0),l.position.set(c==="fix"&&!n.baseY?-.17:0,k+L,0);let W=b?b.yaw*(1-.56*y):0;l.rotation.y=(n.turn+1.07*U)*(1-y)+W,c==="walk"&&(a.position.x=n.home+(x?.53*Math.sin(S):0)),c==="nap"&&(a.rotation.set(-.31*E,0,1.369*E),a.position.x=n.home+1.061*E,a.position.y+=.37*E),A&&(l.position.y-=c==="read"?.405:.456,c==="read"&&(l.position.z=n.baseY>.45?.671:.283));for(let N of[-1,1]){let K=N>0?"R":"L",tt=o["thigh"+K],vt=o["knee"+K];A?(tt.rotation.set(-1.48,0,N*.08),vt.rotation.set(1.504+g*.141*N,0,0),o["boot"+K].rotation.set(.085,N*.103,0),tt.position.y=.944):(tt.rotation.x-=N*P*.49,vt.rotation.x+=Math.max(0,N*P)*.334),tt.position.y-=k}n.fit&&(l.position.y-=n.fit.drop*(A?.61:1));let V=c==="fix"?.206+.085*m:c==="read"?.24:c==="eat"?.175-.122*M:0,et=b?(h===79?.148:b.tilt)*(1-.75*y):h===12?0:(h*17%9-4)*.016;if(o.neck.rotation.set(-.035+.019*u+V*(1-y)+.128*E,-.858*W+.12*T+.047*g+s*y-.37*U*(1-y),.139*T+.021*u+et+.098*E,"YXZ"),o.neck.position.y=1.555+.006*u+(n.fit?.neck??(o.hem?-.018:0)),d&&(o.neck.rotation.z+=(n.emotion==="joy"?-.112:.065)*y),o.neck.rotation.x+=r,h===62&&(n.batonPhase=i?-.45:f*2*Math.PI*92/60),y>0&&!z&&Qu(o,!0,y,X),Yu(n,u,m,M,P,z?y:0),y>0&&!z&&Qu(o,!1,y,X),d){let N=X?"R":"L";z||(o["arm"+N].rotation.z+=.105*y*m,o["hand"+N].rotation.z+=.19*y*Math.sin(f*12))}for(let N of["L","R"]){let K=o["drop"+N];K&&(K.rotation.z=-o.neck.rotation.z*.86+.076*Math.sin(f*3.6)+.041*m*y,K.rotation.x=.046*Math.sin(f*3.5)*(N==="L"?1:-1))}if(o.hem&&(o.hem.scale.y=A?.326:1,o.hem.rotation.set(A?-.54:.03*P,.033*u,P*.058)),o.braidL&&(o.braidL.rotation.z=.027*u),o.braidR&&(o.braidR.rotation.z=.034*Math.sin(f*2)),o.signalL&&(o.signalL.rotation.z=1.78-.089*u-1.27*y,o.signalR.rotation.z=-.25+.044*m-.338*y),o.anemometer&&o.anemometer.rotation.set(0,-.29-4.65*f-y*2,-.204,"ZYX"),o.flyer&&(o.flyer.position.y=.33+.031*m+.047*y,o.flyer.rotation.z=.103+.11*u,o.rotor1.rotation.y=o.rotor4.rotation.y=f*21.98,o.rotor2.rotation.y=o.rotor3.rotation.y=-f*21.98),o.trainTail&&(o.trainTail.rotation.y=-.14+.186*u+.23*y),o.petHead&&o.petHead.rotation.set(.049*m,-.21*u,-.111+.086*g+.273*y),o.projection){o.projection.position.y=.114+.019*m+.089*y;let N=.35+.23*Math.sin(f*8.63)+.196*y;o.wingL.rotation.y=-N,o.wingR.rotation.y=N}if(o.planet&&(o.planet.rotation.y=.036+.619*f),o.prism&&(o.prism.position.y=.096+.028*u+.056*y,o.prism.rotation.y=.69+.76*f),o.lift){o.lift.rotation.z=-.138+.052*u-.235*y;let N=.086-.114*m+.318*y;o.talonL.rotation.z=-N,o.talonR.rotation.z=N}if(o.bladeL&&(o.bladeL.rotation.z=-.047-.037*u-.32*y,o.bladeR.rotation.z=-o.bladeL.rotation.z),o.wheel&&(o.wheel.rotation.z=-.196-2.36*f-y),o.rabbit){let N=i?0:Math.max(0,Math.cos(f*1.28))**5;o.rabbit.position.y=.011*m-.126*N+.022*y,o.rabbit.rotation.z=.095*u,o.rabbit.scale.setScalar(1-.558*N)}if(o.malletL){let N=Math.sin(f*9.55);o.malletL.rotation.z=.16+.48*N,o.malletR.rotation.z=-.16+.48*N}o.ball1&&Hx(o,f,y),o.satchel&&(o.satchel.rotation.x=.03*u),o.bell&&(o.bell.rotation.z+=.065*u,o.bell.visible=c==="hello")}var _o={lite:{id:"lite",level:0,dpr:1.1,pixels:54e4,yard:1130,stand:1030,shadow:0},sharp:{id:"sharp",level:1,dpr:2,pixels:254e4,yard:1820,stand:1520,shadow:1024},ultra:{id:"ultra",level:2,dpr:2,pixels:285e4,yard:2020,stand:1792,shadow:1536},cinema:{id:"cinema",level:3,dpr:2.5,pixels:336e4,yard:2400,stand:2120,shadow:2048}};function vo(n,t=!1){return t?_o.lite:Object.hasOwn(_o,n)?_o[n]:_o.sharp}function Ju(n){let t=n.getExtension("WEBGL_debug_renderer_info");return!!t&&/swiftshader|llvmpipe|software/i.test(n.getParameter(t.UNMASKED_RENDERER_WEBGL))}var Gx="goyyui.rail.graphics",Wx={lite:{label:"流畅",help:"减少阴影和粒子，优先保持流畅",path:"M4 8h9a3 3 0 1 0-3-3M2 12h17a2 2 0 1 0-2-2M5 16h8a3 3 0 1 1-3 3"},sharp:{label:"高清",help:"细化车身材质，自动调节分辨率",path:"M3 4h18v16H3zM3 17l6-7 5 6 3-3 4 5M17 8a1 1 0 1 1-2 0 1 1 0 1 1 2 0"},ultra:{label:"极致",help:"增强光照与辉光，突出明暗层次",path:"M10 4Q11 12 18 13Q11 14 10 22Q9 14 2 13Q9 12 10 4ZM18 2v7M14.5 5.5h7"},cinema:{label:"电影",help:"精细阴影、光束与车站倒影",path:"M3 4h18v16H3zM7 4v16M17 4v16M3 9h4M3 15h4M17 9h4M17 15h4M7 12h10"}},rb=Object.entries(Wx).map(([n,t])=>[n,t.label]),Ku;function ju(){if(Ku)return Ku;let n;try{n=localStorage.getItem(Gx)}catch{}return vo(n).id}function tf(n,t){let e=new Map,i,s=!1,r=o=>({x:o.clientX,y:o.clientY}),a=()=>{let[o,h]=e.values();return Math.max(1,Math.hypot(o.x-h.x,o.y-h.y))},l=()=>{let o=e.values().next().value;i=o&&{...o,yaw:n.angle,zoom:n.zoom,offset:n.offset,pinch:e.size>1?a():0}};t.addEventListener("pointerdown",o=>{!n.exhibit||o.button!==0||e.size===2||(e.size||(s=!1),e.set(o.pointerId,r(o)),e.size>1&&(s=!0),t.setPointerCapture(o.pointerId),l())}),t.addEventListener("pointermove",o=>{if(!e.has(o.pointerId))return;if(e.set(o.pointerId,r(o)),i.pinch){n.setScale(i.zoom*a()/i.pinch);return}let h=o.clientX-i.x,f=o.clientY-i.y;if(!s&&Math.hypot(h,f)<5)return;s=!0;let u=Math.max(1,t.clientHeight);n.angle=i.yaw+h*2*Math.PI/Math.min(t.clientWidth,u*1.47),n.zoom>1&&(n.offset=i.offset+f*(n.camera.top-n.camera.bottom)/u),n.compose()});let c=o=>{e.delete(o.pointerId)&&(o.type==="pointercancel"&&(s=!0),l())};for(let o of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(o,c);return t.addEventListener("click",o=>{!s||!o.detail||!n.exhibit||(s=!1,o.preventDefault(),o.stopPropagation())}),t.addEventListener("wheel",o=>{!n.exhibit||o.ctrlKey||o.metaKey||!o.deltaY||(o.preventDefault(),n.setScale(n.zoom*(o.deltaY<0?1.113:.899)))},{passive:!1}),()=>{e.clear(),i=void 0,s=!1}}function ef(){let n=[],t=[],e=[],i=[];function o(g,M,d,p,y,T=255){n.push(Math.sin(d)*g,M,Math.cos(d)*g),t.push(p>>16,p>>8&255,p&255),e.push(y,T)}let h=120;function f(g,M,...d){let p=n.length/3;for(let[y,T,b]of d)for(let A=0;A<h;A++)o(T,y,A*2*Math.PI/h,g,M,b);for(let y=0;y<d.length-1;y++)for(let T=0;T<h;T++){let b=p+y*h+T,A=p+y*h+(T+1)%h;i.push(b,A,b+h,A,A+h,b+h)}}f(5844011,2,[-.188,.02],[-.188,.706],[-.175,.759],[-.153,.773],[-.109,.752]),f(16760910,6,[-.155,.761],[-.147,.775],[-.136,.775],[-.131,.768]),f(9845288,8,[-.132,.769],[-.123,.764],[-.115,.743],[-.069,.743],[-.06,.764]),f(16760910,6,[-.061,.757],[-.053,.766],[-.034,.766],[-.029,.758],[-.021,.726]),f(16373912,5,[-.027,.755],[-.017,.734],[-.013,.707]),f(3025219,1,[-.013,.709],[-.009,.68],[-.009,.538],[-.008,.495,203],[-.008,.373,140],[-.008,.18,62],[-.008,.001,49]);for(let g of[.53,.672])f(16760910,6,[-.008,g+.005],[-.006,g],[-.008,g-.005]);for(let g=0;g<60;g++){let M=g*Math.PI/30,d=n.length/3,p=g%5===0?.056:.023;o(.602-p,-.006,M,16772027,5),o(.602,-.006,M-p*.387,16772027,5),o(.602+p,-.006,M,16760910,5),o(.602,-.006,M+p*.387,16772027,5),i.push(d,d+1,d+2,d,d+2,d+3);let y=d+4;o(.744,-.092+p*.321,M,16760910,6),o(.744,-.092,M-.027,16760910,6),o(.744,-.092-p*.321,M,16760910,6),o(.744,-.092,M+.027,16760910,6),i.push(y,y+1,y+2,y,y+2,y+3)}let u=new mn;u.setIndex(i),u.setAttribute("position",new ye(new Float32Array(n),3)),u.setAttribute("color",new ye(new Uint8Array(t),3,!0)),u.setAttribute("finish",new ye(new Uint8Array(e),2)),u.computeVertexNormals();let m=new Ye(u,lr());return m.name="Commemorative display stand",m}var nf=typeof window<"u"&&window.RailDevice;function yo(n,t){if(nf)return nf.saveFile(n,t);let e=document.createElement("a");e.href=t,e.download=n,e.click()}function Xx(n,t=!1){return n===70||n===64||t&&n===78?1.33:ti[n]?.style==="tail"?1.28:n===68||t&&n===12?1.22:1.15}var Mo=class{constructor(t){Ln(this,"stage",new Os);Ln(this,"camera",new ls(-1.5,1.5,1.5,-1.5,.1,18));Ln(this,"time",0);Ln(this,"bank",0);Ln(this,"yaw",0);Ln(this,"paired",!1);Ln(this,"angle",0);Ln(this,"offset",0);Ln(this,"zoom",1);this.renderer=new lo({antialias:!0,alpha:!0,powerPreference:"low-power"}),this.still=t||Ju(this.renderer.getContext());let e=this.renderer.domElement;this.renderer.setClearColor(0,0),e.setAttribute("aria-hidden","true"),this.camera.position.set(0,2.52,8),this.camera.lookAt(0,1.22,0),this.cancelTurn=tf(this,e),e.addEventListener("pointermove",i=>{this.exhibit||this.still||i.pointerType==="touch"||(this.aim=(i.offsetX/(e.clientWidth||1)-.5)*.8)}),e.addEventListener("pointerleave",()=>{this.aim=0}),e.addEventListener("webglcontextlost",()=>e.parentElement?.classList.remove("painted")),e.addEventListener("webglcontextrestored",()=>{e.parentElement?.classList.add("painted"),this.draw(0)})}attach(t,e,i,s=!1){this.cancelTurn(),(this.exhibit!==s||this.actor?.id!==e)&&(this.angle=this.offset=0,this.zoom=1),s||(this.paired=!1),this.exhibit=s,s&&!this.plinth&&(this.plinth=ef(),this.stage.add(this.plinth)),this.plinth&&(this.plinth.visible=s),this.grade=vo(ju(),i),this.eco=!this.grade.level;let r=this.actor?.id!==e?this.actor:null;(!this.actor||r)&&(this.actor=ic(this.stage,e,"hello"),r?.root.removeFromParent());try{this.aim=this.yaw=0,this.actor.detail(!this.eco),t.appendChild(this.renderer.domElement),this.syncCompare(),t.classList.toggle("painted",!this.renderer.getContext().isContextLost())}finally{r?.dispose()}}syncCompare(){if(this.exhibit){let t=this.renderer.domElement;t.closest(".cmExhibit")?.classList.toggle("paired",this.paired),t.closest("#fModal")?.querySelector(".cmCompare")?.setAttribute("aria-pressed",String(this.paired))}this.resize()}resize(){let t=this.renderer.domElement.parentElement;if(!t||!t.clientWidth||!t.clientHeight)return;let{clientWidth:e,clientHeight:i}=t;this.aspect=e/i;let s=this.grade.level;this.renderer.setPixelRatio(Math.min(this.eco?1:Math.max([1,1.25,1.5,2][s],devicePixelRatio||1),(this.exhibit?[821,1536,1860,2180]:[500,780,960,1152])[s]/Math.max(e,i))),this.renderer.setSize(e,i,!1),this.compose()}setScale(t){this.zoom=Math.min(2.45,Math.max(1,t)),this.zoom===1&&(this.offset=0),this.compose()}adjust(t){if(this.exhibit){if(t==="compare")return this.paired=!this.paired,this.syncCompare();if(t==="reset")this.angle=this.offset=0,this.zoom=1;else{if(t==="in"||t==="out")return this.setScale(this.zoom+(t==="in"?.35:-.35));(t==="left"||t==="right")&&(this.angle+=(t==="left"?-1:1)*Math.PI/6)}this.compose()}}compose(){if(!this.actor||!this.aspect)return;let t=this.aspect,e=Xx(this.actor.id,this.exhibit),i=Math.max(this.exhibit?1.7:1.63,e/t)/(this.exhibit?this.zoom:1),s=-1.24-i*.18;if(this.exhibit){let r=Math.min(.71,(this.zoom-1)*.78);this.offset=Math.max(-r-.94*(this.zoom-1),Math.min(.88*(this.zoom-1)-r,this.offset)),s=r+this.offset-i;let a=this.renderer.domElement.closest(".cmExhibit");a&&(a.querySelector("output").textContent=Math.round(this.zoom*100)+"%",a.querySelector('[data-id="out"]').disabled=this.zoom<=1,a.querySelector('[data-id="in"]').disabled=this.zoom>=2.45)}Object.assign(this.camera,{top:s+i*2,bottom:s,left:-t*i,right:t*i}),this.camera.updateProjectionMatrix(),this.draw(0)}photograph(t){if(!this.actor||!this.exhibit||this.renderer.getContext().isContextLost())return!1;try{this.plinth.visible=!1,this.draw(0);let e=this.renderer.domElement.toDataURL("image/png");return!e.startsWith("data:image/png;base64,")||e.length>8*1024*1024?!1:(yo("末日列车-"+t+"-"+Date.now()+".png",e),!0)}finally{this.plinth.visible=!0,this.draw(0)}}greet(t="wave"){this.actor&&(this.actor.hello=1.59,this.actor.emotion=t,this.draw(0))}draw(t){if(!(!this.actor||!this.renderer.domElement.isConnected)){if(t&&this.still){if(!this.actor.hello)return;if(this.actor.hello>t){this.actor.hello-=t;return}}this.bank+=t,!(t&&this.bank<1/(this.eco?15:30)-1e-4)&&(t=this.bank,this.time+=t,this.bank=0,this.yaw=this.still?0:this.yaw+(this.aim-this.yaw)*Math.min(1,t*7),this.actor.turn=this.yaw,this.actor.root.rotation.y=this.exhibit?this.angle:0,this.plinth&&(this.plinth.rotation.y=this.angle),oc(this.actor,this.time,t,this.still,0,-.097),this.renderer.render(this.stage,this.camera))}}clear(){this.actor&&(this.actor.dispose(),this.actor=null)}destroy(){this.clear(),this.cancelTurn(),this.plinth?.geometry.dispose(),this.plinth?.material.dispose(),this.renderer.dispose(),this.renderer.forceContextLoss(),this.renderer.domElement.remove()}};var Ms={engine:{name:"星火机车",icon:"train",paint:16743481,start:"burst",role:"列车长",trait:"全列增伤",text:"牵引全列。每级强化所有炮塔。"},guard:{name:"铁壁战车",icon:"shield",paint:15304512,start:"rocket",role:"装甲师",trait:"坚固装甲",text:"额外提供车体耐久，适合硬扛首领。"},cargo:{name:"拾荒货仓",icon:"chest",paint:6214050,start:"frost",role:"回收员",trait:"巡航增收",text:"回收轨道边的零件，增加每分钟收益。"},forge:{name:"流火工坊",icon:"gear",paint:16737124,start:"ember",role:"机修师",trait:"途中修复",text:"在战斗中持续焊补列车装甲。"},frost:{name:"雪线冷舱",icon:"ice",paint:6744575,start:"frost",role:"制冷师",trait:"碎冰追击",text:"全列对减速的目标造成额外伤害。"},volt:{name:"雷鸣电站",icon:"power",paint:11702527,start:"arc",role:"电气师",trait:"超频供电",text:"加速全列炮塔装填，缩短主炮冷却。"},sky:{name:"游隼天台",icon:"wing",paint:16757975,start:"flak",role:"领航员",trait:"空中校准",text:"为全列标记飞翼和首领的弱点。"},silo:{name:"导弹发射车",icon:"rocket",paint:16738625,start:"rocket",affinity:"guard",role:"弹道手",trait:"齐射覆盖",text:"独立导弹井向重甲集群发射多管火箭。不会解锁炮塔图纸。"},carrier:{name:"无人机航母车",icon:"drone",paint:5494209,start:"flak",affinity:"sky",role:"无人机技师",trait:"蜂群出击",text:"机库持续派出拦截机，对空优先。无需占用炮位。"},aegis:{name:"能量护盾车",icon:"shield",paint:5552383,start:"arc",affinity:"frost",role:"护盾师",trait:"相邻防护",text:"为自己和前后各一节车厢提供护盾。并轨时脱离打击后充能。"},medic:{name:"战地维修车",icon:"gear",paint:6020498,start:"burst",affinity:"forge",role:"抢修员",trait:"巡回焊补",text:"持续修复受损列车。并轨时优先修复最危急的未失能车厢。"},reactor:{name:"核心反应车",icon:"power",paint:8837887,start:"plasma",affinity:"volt",role:"核芯工程师",trait:"能量增幅",text:"提高全车炮塔伤害，缩短主炮充能时间。"},biolab:{name:"生物实验车",icon:"herb",paint:12840532,start:"acid",affinity:"frost",role:"研究员",trait:"弱点研究",text:"提高对变异敌人与机械虫的伤害，包括巡航中的首领。"},radar:{name:"雷达侦察车",icon:"search",paint:16363100,start:"orbit",affinity:"sky",role:"侦察员",trait:"先敌发现",text:"提前锁定目标，追猎预警更早。能发现并轨敌车的隐藏合金。"},hauler:{name:"装甲运输车",icon:"chest",paint:15781223,start:"gauss",affinity:"cargo",role:"押运员",trait:"扩容货柜",text:"提高胜利铆币与巡航每分钟收益，离线同样生效。"}};Object.assign(Ms,{maglev:{name:"磁轨炮车",icon:"shot",paint:6458111,start:"rail",affinity:"guard",role:"磁轨手",trait:"重甲狙击",text:"装备磁轨与电磁炮，集中打击重甲目标。"},sprayer:{name:"喷射战车",icon:"flame",paint:16349247,start:"frost",affinity:"frost",role:"喷射手",trait:"区域压制",text:"喷射寒流、烈焰或毒雾，压制密集目标。"},arcCar:{name:"能量战车",icon:"power",paint:7817958,start:"arc",affinity:"volt",role:"储能师",trait:"电能控场",text:"搭载电弧、等离子或黑洞武器。"},zenith:{name:"天基引导车",icon:"orbit",paint:2673613,start:"orbit",affinity:"sky",role:"引导员",trait:"天基打击",text:"利用卫星轨道炮打击远处目标。"}});var Mb=Object.keys(Ms),bo={burst:{name:"蜂群机炮",icon:"cannon",paint:16760661,hit:9,cd:.33,aim:"close",text:"速射近敌，补刀效率高。"},frost:{name:"极寒喷射",icon:"ice",paint:7269119,hit:13,cd:.84,aim:"close",text:"冻结一小片区域，减速 48% 持续 2 秒。"},rocket:{name:"流星火箭",icon:"rocket",paint:16741972,hit:31,cd:1.55,aim:"strong",text:"爆炸波及周围 3.8 米，擅长清理虫群。"},arc:{name:"雷暴线圈",icon:"power",paint:11900927,hit:21,cd:1.1,aim:"close",text:"电弧在附近最多 4 个目标间跳跃。"},rail:{name:"破晓磁轨",icon:"shot",paint:7404744,hit:55,cd:1.89,aim:"strong",text:"射穿甲壳，重甲和首领受伤提高 70%。"},flak:{name:"猎空双联",icon:"wing",paint:16566503,hit:14,cd:.55,aim:"air",text:"对空主击 200%、追击 130%。对地主击 74%、追击 32%。"},ember:{name:"熔岩喷火",icon:"flame",paint:16733250,hit:7,cd:.42,aim:"close",text:"点燃附近虫群，持续灼烧 2.4 秒。"},laser:{name:"日冕激光",icon:"sun",paint:16772750,hit:10,cd:.52,aim:"strong",text:"持续锁定同一目标，伤害最多提升 150%。"},void:{name:"黑洞发生器",icon:"orbit",paint:11700991,hit:32,cd:2.25,aim:"close",affinity:"frost",text:"引力井聚拢小型敌人，压制范围内目标 1.8 秒。"},orbit:{name:"卫星轨道炮",icon:"sun",paint:16768368,hit:64,cd:2.65,aim:"strong",affinity:"laser",text:"标记落点后从上空轰击，覆盖半径 5.2 米。"},swarm:{name:"无人机蜂群",icon:"drone",paint:7405530,hit:13,cd:.81,aim:"air",affinity:"flak",text:"追击至多 3 个目标，对空伤害提升 65%。落单敌人承受合击。"},barrage:{name:"多管火箭巢",icon:"rocket",paint:16745811,hit:34,cd:1.65,aim:"strong",affinity:"rocket",text:"扇形火箭齐射，破片覆盖半径 5.4 米。"},plasma:{name:"等离子重炮",icon:"power",paint:5434879,hit:42,cd:1.52,aim:"strong",affinity:"arc",text:"电浆球击穿护盾，对重甲与首领增伤 36%。"},saw:{name:"锯刃发射器",icon:"gear",paint:16766609,hit:23,cd:.96,aim:"close",affinity:"burst",text:"旋刃弹向邻近目标，最多弹跳 2 次。对孤立目标返程追击。"},acid:{name:"腐蚀毒雾炮",icon:"herb",paint:12056152,hit:12,cd:.89,aim:"close",affinity:"ember",text:"喷洒腐蚀云，范围内敌人持续受伤且承伤提升 18%。"},gauss:{name:"超大型电磁主炮",icon:"shot",paint:8432383,hit:87,cd:3.04,aim:"strong",affinity:"rail",text:"高能贯穿弹，对重甲与首领增伤 60%，额外贯穿相邻车厢。"}},bb=Object.keys(bo);var bs=["R","SR","SSR"],Ni=["锈湾前哨","雷鸣海峡","极光雪岭","赤焰熔炉","荆棘花谷","长风高架","琥珀沙海","午夜剧院","曙光工坊","灯火长街"];function sf(n){return"#"+n.toString(16).padStart(6,"0")}var rf=[["同舟共济","damage","全列伤害",4],["逆风飞行","antiAir","对飞翼伤害",14],["冰下回声","shatter","对减速目标伤害",12],["千锤百炼","armor","列车耐久",8],["开花结果","rate","巡航收益",10],["风车之歌","haste","装填速度",5],["沙海探灯","heavy","对重甲伤害",12],["终幕齐奏","pulse","主炮威力",18],["零点校准","elite","对首领伤害",12],["万家灯火","prize","战斗铆币",10]].map(([n,t,e,i],s)=>({name:n,key:t,stat:e,buff:i,line:Ni[s]})),Ss=n=>String(n+1).padStart(2,"0"),af=n=>Math.floor(n/8),lc=(n,t=1)=>12+n.rank*6+Math.round(Math.sqrt(Math.max(0,t-1))*6),cc=30,Sb=bs.map((n,t)=>`${n} ${100+lc({rank:t})}%`).join("、")+`，专长匹配再加 ${cc} 个百分点。`;var qx=[["乔禾","回收员","R","cargo","burst","寻宝小蜂","小蜂，去把那枚会发光的螺丝捡回来！"],["程野","装甲师","SR","guard","arc","脉冲屏障","这扇窗还是留着吧，大家都想看日出。"],["白榆","火箭手","SSR","guard","rocket","星火齐射","三、二、一！给大块头送颗小星星！"],["薄荷","随车医生","R","forge","frost","清凉贴","袖子挽起来，我给你的伤口贴颗爱心。"],["陆铆","轮轴钳工","R","forge","burst","扭矩校正","第三对车轮又在唱歌，准是轴承松了。"],["星澜","夜班列车长","SSR","engine","laser","星灯领航","末班车不开空座，我等到最后一盏灯熄灭。"],["夏麦","面包师","R","cargo","ember","余温烘焙","给早班师傅留的那一炉，刚好出锅。"],["凛冬","制冷师","SR","frost","frost","零度结晶","听，冰花爬上车窗的声音。"],["祁曜","高压电工","SSR","volt","arc","奔雷线圈","别碰我的头发，今天电压有点高。"],["南风","邮差","R","cargo","flak","顺风快递","信封上的车站不见了，我就把信送到车上。"],["绯羽","试飞员","SR","sky","flak","折翼回旋","我的小鸟一圈就能绕过整座海峡。"],["墨弦","观测手","SR","sky","rail","金羽测距","风往东偏了半格，准星再挪一点。"],["汐月","报时水手","R","engine","burst","雾中鸣钟","钟声能穿过大雾，带掉队的人回家。"],["罗湛","救生队长","R","guard","rocket","抛圈救生","接住绳子！咱们船上一个人也不能少。"],["珊瑚","潜水员","R","frost","arc","深潜打捞","它有八只手，能帮我多拿七样工具。"],["沈潮","天文领航员","SSR","sky","laser","六分星盘","把天上的星连起来，就是今晚的航线。"],["桃雪","破冰手","R","frost","rail","粉雪破障","我给冰镐织了条围巾，它也会怕冷嘛。"],["顾北","雪岭向导","SR","engine","frost","冰灯探路","小伙子，雪原上别追自己的影子。"],["苏频","卫星通信员","SR","volt","flak","天线阵列","收到一声喷嚏！北站还有人在值班。"],["岩锋","攀登队长","R","guard","burst","崖壁锚定","绳结我打了两遍，放心往上爬。"],["海盐","野生动物救护员","R","forge","frost","暖巢守护","嘘，小海豹刚在我外套里睡着。"],["莫森","气象员","R","sky","rocket","风向修正","东风三级，今天可以把被子晾在车尾。"],["银霜","雪崩卫士","SSR","guard","frost","雪线金盾","盾牌向前，身后的人跟紧我。"],["夜极","极光采集员","SSR","volt","laser","极夜折光","我装了一瓶凌晨三点的天空，送给你。"],["红砾","锻造师","SR","forge","ember","百炼重锤","还差一锤，这块钢就能撑起半座桥。"],["阿炭","司炉工","R","engine","ember","旺炉添煤","这块像小狗的煤，我想留下来。"],["青焊","焊接师","R","forge","arc","火花补缀","看焊花要戴面罩，我给你留了一副。"],["钟阀","锅炉监理","R","volt","rail","稳压回路","表针走到绿格，再拉第二根操纵杆。"],["锡铃","机械兽驯养员","SR","cargo","laser","灵猫拾零","别把螺母捡光了，给小猫留几颗玩。"],["石磊","履带车司机","R","guard","rail","重载铲运","路堵了？给我留个掉头的地方！"],["丹翎","熔炉引火使","SSR","engine","ember","凤凰点火","让这只小凤凰陪你走过最长的隧道。"],["赫岩","炉芯守卫","SSR","volt","rocket","紫焰增压","炉芯的心跳和列车的节拍对上了。"],["芽芽","温室园丁","R","cargo","frost","滴灌花园","种子发芽那天，我们正好经过荒漠。"],["闻叶","生态记录员","R","sky","laser","叶脉标图","这一页留给窗外第一朵野花。"],["栗朵","菌菇猎人","SR","forge","ember","菌丝修补","这朵红蘑菇只管拍照，千万别煮汤。"],["森巡","护林员","R","guard","flak","雀群预警","鸟巢挪到行李架上，等过桥就放回去。"],["蜜柚","蜂场管理员","R","cargo","rocket","蜂蜜封存","给早班的茶加两勺蜂蜜，晚班的加三勺。"],["蓝苔","植物化验师","SR","frost","arc","冷萃试剂","一滴就够了，整瓶下去会长满车顶！"],["藤萝","花谷信使","SSR","sky","burst","落英追风","折扇一开，风会记得每一朵花的方向。"],["鹿鸣","种子库守护人","SSR","forge","laser","长青之种","这颗种子里，睡着一整片森林。"],["柑橘","气球驾驶员","R","sky","flak","浮空吊篮","我在云上系了根绳子，顺着它就能上来。"],["纪航","纸翼设计师","R","engine","rail","纸翼滑翔","用一张旧车票，我能折出三种滑翔机。"],["岑旗","道岔信号员","SR","guard","burst","双色旗语","绿旗直行，红旗停车。两面一起摇是想你啦。"],["胡旋","风机技师","R","volt","arc","叶轮发电","风车还在转，就有足够的电泡一壶茶。"],["云婆婆","牧云人","R","frost","laser","云絮保温","一只羊，两只羊……别真睡着了呀。"],["时巡","航拍员","SR","sky","rocket","空瞳锁定","镜头拉近一点，右侧桥墩后有动静。"],["金翎","驯鹰师","SSR","sky","flak","白隼俯冲","它先去探路，等我们到山顶再会合。"],["夜鸦","暗航队长","SSR","engine","rail","黑羽穿云","当最后一根羽毛落下，我们就出发。"],["刺梨","旱地园艺师","R","cargo","burst","沙地蓄水","谁说沙子养不活花？看这朵小黄的。"],["穆泉","水源向导","R","frost","frost","绿洲清泉","骆驼知道路，跟着它走，省下半壶水。"],["绛星","巡路警长","SR","guard","rail","荒漠警戒","别慌，警徽在，铁轨就归我管。"],["陶屿","遗址勘探员","R","cargo","rocket","化石挖掘","这片不下雨的沙海，从前可是真正的海啊。"],["琉砂","矿物学家","SR","volt","laser","晶棱折射","转个角度，你会看见七种不同的蓝。"],["荀叔","旧电台修理工","R","forge","arc","长波搜台","再拍两下，老伙计就能唱歌了。"],["烛舞","驿站舞者","SSR","engine","ember","千灯旋舞","灯在掌心绕一圈，照亮你回家的路。"],["沙漏","流沙守时人","SSR","guard","laser","金砂逆转","沙子每落下一粒，我就记起一位故人。"],["蔷音","首席小提琴","SR","guard","rail","颤弦穿甲","请把车轮的咔哒声留给我当节拍器。"],["咚咚","行进鼓手","R","engine","burst","进击鼓点","踩着鼓点加把劲，隧道尽头就是家！"],["桃汽","巡演主唱","SSR","volt","arc","星光安可","你是第一排的观众，今天想听哪首歌？"],["洛蓝","爵士乐手","R","frost","laser","蓝调长音","我把这段独奏留给了窗外的月亮。"],["圆仔","抛球艺人","R","cargo","rocket","彩球连环","三个太简单了，再给我两个扳手试试！"],["帽帽","舞台魔术师","SR","cargo","frost","口袋白兔","今天从帽子里掏出来的，是谁的工作证呀？"],["庄伯","乐团指挥","R","forge","ember","返场号令","全体，休止一拍。现在听听引擎的低音。"],["泠弦","月幕歌剧演员","SSR","sky","flak","月下咏叹","把面具摘下来的时候，天就快亮了。"],["糖芯","机器宠物医生","R","forge","arc","猫爪检修","小猫没坏，它只是在模仿列车打呼噜。"],["阿驰","速递骑手","R","cargo","flak","滑板闪送","别关门！还有一份迟到的生日礼物。"],["紫苏","投影设计师","SR","volt","laser","蝶光幻影","我把故乡的蝴蝶写进了这块玻璃。"],["铁豆","外骨骼技师","R","guard","rocket","机械臂架","别担心它的力气，我能用它夹起一颗米。"],["杏宇","近地勘察员","SR","sky","rail","行星环带","站在轨道上回望，灯火连成一条金线。"],["贺博士","芯片研究员","R","volt","frost","低温运算","这枚芯片拿手的那道题，我还没想明白。"],["陆青","喷翼驾驶员","SSR","sky","burst","蓝焰掠空","给我十秒，我能在云层里画出我们的车徽。"],["零曦","仿生调度员","SSR","engine","arc","初光共振","我学会做梦了。梦里每一站都有人上车。"],["团团","早市厨师","R","cargo","ember","蒸汽笼屉","这是给夜班的，趁热吃，别让汤汁跑掉。"],["竹川","竹笛艺人","R","frost","flak","竹林清风","山那边的车站，会用同一首小调回答我。"],["锦鲤","花灯匠","SR","volt","rocket","鱼灯跃浪","这盏鱼灯游得慢，刚好带小朋友回家。"],["茗翁","茶馆掌柜","R","engine","frost","回甘慢行","车开得再快，茶也得等第二泡。"],["焰宝","烟花师","R","forge","ember","万花齐放","最后一响要留着，等大家都到齐。"],["满穗","舞狮队长","SR","guard","burst","醒狮踏阵","看好啦，下一步要从车头跳到车尾！"],["玄羽","棋局策士","SSR","guard","laser","百步落子","留下这枚棋子，等对面先露出破绽。"],["朝歌","迎春掌灯人","SSR","forge","rail","丹凤来仪","从这里到曙光城，沿途的灯我都点亮了。"]],Ze=qx.map(([n,t,e,i,s,r,a],l)=>({id:l,name:n,job:t,grade:e,car:i,gun:s,talent:r,quote:a,line:Ni[Math.floor(l/8)],rank:bs.indexOf(e)})),Ab=bs.map(n=>Ze.filter(t=>t.grade===n));var Zx=["rust","lake","forge","marsh","wind","hive","city"];var Rb=Zx.length*5;var of=n=>["fly","rime","swift","drone","wingbeast"].includes(n.kind)||n.kind==="queen"&&!n.warden&&(n.region==="lake"||n.region==="wind"),lf=n=>["brute","moss","drone","ironhide"].includes(n.kind);var $x=[["heavy","攻击重甲或首领",(n,t)=>lf(t)||t.kind==="queen"||t.kind==="titan"],["swarm","场上至少 3 个敌人",n=>n.enemies.reduce((t,e)=>t+ +(e.hp>0),0)>=3],["air","攻击飞翼",(n,t)=>of(t)],["critical","列车耐久不高于 70%",n=>n.hp<=n.kit.hp*.7],["first","开战后的前 8 秒",n=>n.time<=8],["late","开战 12 秒后",n=>n.time>=12],["lock","攻击集火或蓄力目标",(n,t)=>n.focus===t.id||t.mark],["fresh","攻击生命不低于 80% 的敌人",(n,t)=>t.hp>=t.max*.8],["close","攻击距轨道 5 米内的敌人",(n,t)=>Math.abs(t.z)<=5],["finish","攻击生命不高于 45% 的敌人",(n,t)=>t.hp<=t.max*.45]],Yx=[["power","本轮炮击伤害 +65%"],["push","击退 1.6 米并打断蓄力"],["ice","让目标减速 2 秒"],["fire","额外灼烧 2 秒，共 100% 炮击伤害"],["spot","目标受到的伤害 +18%，持续 3 秒"],["echo","追击另一敌人，造成 80% 炮击伤害。仅剩单体时追加 40%"],["shield","获得 2% 耐久的护盾，可叠至 12%"],["rush","本炮本次装填时间缩短 45%"]],Qx=[[2,29,16,24,19,56,67,50],[77,60,37,76,33,8,1,57],[46,10,73,70,45,18,40,9],[31,13,3,34,53,64,20,26],[71,43,17,72,11,12,35,65],[55,58,75,6,5,62,39,25],[78,42,69,79,15,52,27,4],[51,21,7,30,0,66,44,38],[14,61,49,54,36,74,22,41],[47,59,32,23,68,63,48,28]],Jx=4,So=[2,4,7,11,16],Kx=n=>So.filter(t=>n>=t).length,hc=n=>(Jx*10-2*Kx(n))/10,uc=Qx.flatMap((n,t)=>n.map((e,i)=>{let[s,r,a]=$x[t],[l,c]=Yx[i];return{id:e,trigger:s,effect:l,when:r,what:c,ready:a,detail:r+"，"+c+"。"}})).sort((n,t)=>n.id-t.id);var fc={gold:["fffad2","ffda72","f49a39","b45229"],copper:["ffdc9b","ee8956","c1513e","733547"],ivory:["fffef1","f7e9c4","d8b684","936346"],lacquer:["fff5ba","ffad58","eb6324","932409"],carbon:["958281","614f56","382d32","281d28"],red:["ffba8c","fa6654","d83646","78273f"],lilac:["f9ddff","da9fff","9362db","594691"],blue:["ecffff","70deff","4185d2","344488"],green:["fbffb8","b4de69","84ae45","516523"],steel:["feffff","bcd8e1","779aaf","395575"]},At="#391d24",Lt="#fff4b8",me="#fcffff",Be="#fff3ce",jx=n=>fc[n]?"url(#rail-"+n+") #"+fc[n][1]:n,hf=(n,t,e)=>`fill="${jx(n)}" stroke="${t}" stroke-width="${e}"`,Q=(n,t="gold",e=At,i=1.35)=>`<path d="${n}" ${hf(t,e,i)}/>`,Xt=(n,t=Lt)=>Q(n,t,"none",0),ct=(n,t=me,e=1.45)=>Q(n,"none",t,e),bt=(n,t,e,i=Lt,s="none",r=1.3)=>`<circle cx="${n}" cy="${t}" r="${e}" ${hf(i,s,r)}/>`,Fi=(n,t)=>`<g transform="${n}">${t}</g>`,Ae=n=>n+Fi("translate(32 0) scale(-1 1)",n),_n=(n,t)=>Fi("rotate("+n+" 16 16)",t),Rt=(n,t,e=4,i=me)=>Fi(`translate(${n} ${t}) scale(${e/4})`,Xt("M0-4Q.6-.6 4 0Q.6.6 0 4Q-.6.6-4 0Q-.6-.6 0-4",i)),dr=(n,t,e)=>bt(n,t,e,"gold",At)+bt(n,t,e*.56,"carbon",Lt,.85)+bt(n-.25*e,t-.24*e,e*.21,me),Ui=(n,t,e,i="lacquer")=>Fi(`translate(${n} ${t}) scale(${e/5})`,Q("M0-6 5 0 0 6-5 0Z",i,Lt,1)+Xt("M0-5 0 0-4 0Z",me)+Xt("M0 5 0 0 4 0Z","#1839688c")),cf="M16 1 20.5 10.4 31 12 23.2 19.7 25.2 30 16 25 6.6 30 8.8 19.7 1 12 11.5 10.4Z",t1=Ae(bt(9,24,3.8,"carbon",At)+bt(9,24,1.9,"gold")),wo="M2 7H30V12Q25 16 30 20V25H2V20Q7 16 2 12Z",e1=Ae(Q("M15 16Q9 9 1 8L4 15 9 17 5 17 9 22 15 24Z","gold")+ct("M4 11L11 15",Lt)),vn={car:t1+Q("M2 21V10Q2 6 6 6H26Q30 6 30 10V21L27 24H5Z","lacquer")+Q("M1 10Q1 5 6 4H26Q30 5 31 10Z","ivory")+Q("M5 11H11V17H5ZM14 11H20V17H14ZM23 11H27V21H23Z","gold",At,1)+Xt("M6 12H10L6 16ZM15 12H19L15 16Z",me)+ct("M3 19H20",Lt,1.6)+ct("M4 22H20","#164867")+Rt(26,6),train:ct("M10 23 5 30M22 23 27 30M9 28H23","#ffcb6a",2.5)+Q("M5 22V9Q5 3 16 3T27 9V22L24 26H8Z","lacquer")+Q("M7 9H25L26 16H6Z","carbon")+ct("M16 10V16",Be)+Xt("M8 10H14L8 15ZM18 10H24L18 13Z",Be)+Q("M5 18 16 21 27 18V23L24 26H8L5 23Z","copper")+Ae(bt(9,21,2.2,Lt,At,1))+ct("M13 6H19",Lt,2.2)+Rt(22,7,3),cap:Q("M5 16Q-3 10 6 7L16 3 27 7Q35 10 27 16L26 22H6Z","lacquer")+Q("M4 16Q16 12 28 16L27 22H5Z","carbon")+Q("M5 21Q16 17 27 21Q26 28 16 28T5 21Z","carbon","#ffc574")+ct("M6 18Q16 14 26 18",Lt,1.8)+Xt("M7 9 16 5 24 8 14 7Z",me)+Ae(Xt("M16 14 7 10 9 14 16 17Z"))+dr(16,13,4.1)+Rt(15,12,2.7)+ct("M11 25Q14 26 17 26","#79bfc4"),ticket:_n(10,Q(wo,"red"))+_n(-18,Q(wo,"gold")+ct("M4 9H27",Lt)+ct("M21 9V12M21 15V17M21 20V23","#853829",1.7)+Xt("M13 9 15 14 20 16 15 18 13 23 11 18 6 16 11 14Z","#974133")+Rt(13,16,3))+Rt(26,5),shop:Q("M5 12H27V28H5Z","ivory")+Q("M8 19H14V28H8ZM17 19H24V25H17Z","lacquer")+Q("M1 13 5 4H27L31 13Q31 18 25 16Q22 19 19 16Q16 19 13 16Q10 19 7 16Q1 18 1 13Z","red")+Ae(Xt("M10 5H14L13 15Q10 18 7 15Z","ivory"))+ct("M6 5H26",Lt,1.8)+ct("M3 28H29","#fcaf5e",2.3)+Rt(23,20,3),trophy:Ae(Q("M9 7H2Q2 18 12 19L11 15Q6 14 6 10H9Z","gold"))+Q("M8 4H24Q24 18 18 20L19 24H23L25 28H7L9 24H13L14 20Q8 18 8 4Z","gold")+ct("M7 4H25",Lt,2.6)+ct("M11 7Q11 13 14 16",me,1.5)+Ui(17,12,4,"red")+ct("M11 25H21",Lt)+Rt(23,4),beast:Ae(Q("M14 15Q2 13 2 2L9 8 14 5Z","copper")+Xt("M3 4 8 9 6 10Z"))+Q("M4 12 10 13 16 4 22 13 28 12 26 21 16 30 6 21Z","red")+Q("M5 13 16 17 27 13 24 21 16 26 8 21Z","carbon")+Ae(Xt("M7 15 14 18 13 21 9 20Z",Lt)+Xt("M6 20 13 24 11 28Z","ivory"))+Ui(16,12,3.9,"gold")+Rt(12,18,2),chart:Q("M2 8 11 4 21 7 29 4 30 25 21 29 11 25 2 29Z","ivory")+Xt("M11 5 20 8 21 28 11 24Z","lacquer")+ct("M4 21 8 15 14 19 25 11","#ad4837",2)+bt(6,22,2.4,"red",At,1)+bt(24,11,6.9,"gold",At)+bt(24,11,5.1,"carbon",Lt,.9)+Xt("M27 6 26 12 21 16 22 10Z",me)+Xt("M27 6 26 12 22 10Z","#ff6b4d")+Rt(14,6),turret:Q("M9 16 25 3 30 9 15 20Z","steel")+Q("M21 5 26 1 31 8 26 12Z","copper")+ct("M13 14 22 7",me,1.8)+Q("M3 24V18Q9 6 18 15L22 24Z","lacquer")+Q("M4 22H22L26 28H1Z","carbon")+ct("M5 25H21",Lt,1.7)+dr(11,17,4.6)+Rt(24,4),formation:Q("M3 5H17V15H3ZM15 18H29V28H15Z","lacquer")+ct("M6 8H14M18 21H26",me,2.1)+ct("M20 9H26V14M12 23H6V18","#ffd67b",2.8)+bt(6,15,2,"gold",At,1)+bt(14,15,2,"gold",At,1)+bt(18,28,2,"gold",At,1)+bt(26,28,2,"gold",At,1),depart:Q("M3 6 17 16 3 26 6 16Z","ivory")+Q("M12 2 31 16 12 30 17 16Z","lacquer")+Xt("M14 5 28 16H19Z",me)+Xt("M14 27 28 16H19Z","#165374")+Rt(9,15,3.2),gear:_n(-6,Q("M3 8 9 11 12 8 8 3Q18 2 17 12L29 23Q31 29 24 30L12 17Q2 18 3 8Z","steel")+Q("M14 17 17 14 28 24Q29 28 25 28Z","lacquer")+ct("M15 15 24 24",Be)+bt(26,26,1.5,At))+Q("M3 24 11 16 16 21 8 29Q1 31 3 24Z","copper")+ct("M12 21 6 27",Lt)+Q("M16 11 22 5 27 3 29 5 27 10 24 10 19 15Z","gold")+Rt(12,5,3),settings:Q("M13 2H19L20 6 22 7 26 5 29 10 26 14V18L29 22 26 27 22 25 20 26 19 30H13L12 26 10 25 6 27 3 22 6 18V14L3 10 6 5 10 7 12 6Z","gold")+bt(16,16,9,"carbon",Lt)+bt(16,16,5.6,"lacquer",At)+ct("M12 15Q13 11 17 12",me)+Rt(23,7),tune:ct("M3 7H29M3 16H29M3 25H29","#fff1c8",2.6)+bt(10,7,4.5,"lacquer",At)+bt(22,16,4.5,"gold",At)+bt(10,25,4.5,"lacquer",At)+ct("M9 5H11M21 14H23M9 23H11"),sound:Q("M2 11H9L17 4V28L9 21H2Z","gold")+Xt("M3 12H9V20H3Z","lacquer")+ct("M11 12 15 8V15",me,1.8)+ct("M21 10Q27 16 21 22M25 6Q35 16 25 26",Be,2.55),mute:Q("M2 11H8L16 4V28L8 21H2Z","steel")+Xt("M3 12H8V20H3Z","carbon")+ct("M20 11 29 21M20 21 29 11","#ff9687",3.3),note:Q("M9 7 27 3V22Q26 28 19 27C11 24 17 17 23 18V11L13 14V25Q11 31 5 30C-2 27 3 20 9 21Z","lacquer")+Xt("M10 8 26 5V9L10 12Z","gold")+ct("M10 8 25 5",Lt)+ct("M5 25 8 24M19 22 22 21",me,2)+Rt(5,12,3),photo:Q("M2 11Q2 8 5 8H10L13 5H20L23 8H28Q30 8 30 11V24Q30 27 27 27H5Q2 27 2 24Z","carbon")+Q("M3 9H29V14H3Z","ivory",At,.65)+ct("M4 6H8","#ffb557",2.8)+dr(16,18,8.5)+bt(16,18,5.7,"lacquer",At,1.5)+Rt(14,16,3.3)+bt(25,11,1.4,"red"),save:Q("M5 3H22L28 9V29H4V4Z","lacquer")+Q("M10 4H21V13H10Z","carbon")+ct("M18 6V10",Lt,2.7)+Q("M8 17H24V29H8Z","ivory")+ct("M11 20H21M11 24H18","#8f5044",1.7)+Rt(26,11,3),help:bt(16,16,13,"gold",At)+bt(16,16,10.6,"carbon",Lt,.9)+ct("M11 12C11 5 23 7 21 13Q21 15 18 16Q16 17 16 19",Lt,3.25)+bt(16,23,1.85,me)+Rt(25,6),pause:Q("M6 5H13V27H6ZM19 5H26V27H19Z","gold")+ct("M8 7H11M21 7H24"),play:Q("M6 4Q6 1 9 3L28 14Q31 16 28 18L9 29Q6 31 6 28Z","lacquer")+Xt("M9 6 24 15 9 12Z",me),journal:Q("M6 6Q6 3 9 3H26V29H8Q5 28 5 26Z","copper")+Q("M6 25H25V28H7Z","ivory")+ct("M10 5V22","#f6ad6d",1.8)+Q("M18 3H23V15L20 12 18 15Z","lacquer")+ct("M14 18H21M14 21H18",Lt),award:Q("M11 15 5 30 12 27 16 30 20 27 27 30 21 15Z","red")+bt(16,13,10.7,"gold",At)+bt(16,13,7.8,"copper",Lt,1)+Fi("translate(7 4) scale(.56)",Xt(cf,Lt))+Rt(22,5),coins:bt(16,17,13.5,"copper",At)+bt(16,14,12.5,"gold","#ffec96",.95)+bt(16,14,9,"copper",Lt,1.6)+Q("M15 6 23 14 16 22 9 14Z","gold","#984322",.8)+Xt("M15 7 15 14 10 14Z",me)+Rt(7,6,4.6)+Rt(24,22,2.6),stars:Q("M2 12 9 4H23L30 12 16 30Z","blue",At)+Xt("M3 12 9 5H23L29 12Z","lacquer")+Xt("M10 5H22L16 12Z",me)+Xt("M3 12H11L16 28Z",Be)+Xt("M29 12H21L16 28Z","#345190")+Xt("M11 12 16 6 21 12 16 27Z","blue")+ct("M4 12H28",Be,1.15)+Rt(25,6,4.5),tickets:_n(-17,Q(wo,"lilac",At)+ct("M5 9H27M5 23H27","#ffe6ff",1.3)+ct("M22 10V13M22 16V18M22 21V22","#593788",2)+Ui(13,16,5.8,"gold"))+Rt(7,9),medals:Q("M5 2H27L21 14H11Z","lacquer")+Ae(ct("M9 4 13 13",Lt,2))+Q("M16 10 27 16 25 25 16 31 7 25 5 16Z","gold")+Ui(16,20,7)+Rt(23,15,3),vouchers:_n(-15,Q(wo,"lacquer")+ct("M4 10H28M4 22H28",Be))+dr(16,16,7)+Rt(16,16),route:ct("M7 25 25 16 8 7","#fdeabb",3)+bt(7,25,4.6,"lacquer",At)+bt(25,16,4,"gold",At)+bt(8,7,5,"red",At)+bt(8,7,2,Lt),flag:Q("M6 25V3H9V28H6Z","gold")+Q("M9 5Q14 1 20 5Q25 7 29 4V18Q26 21 20 19Q13 16 9 20Z","red")+Xt("M10 6Q15 3 19 6L16 16Q13 16 10 17Z","#ffb460")+Rt(14,10,3.5),switch:Xt("M2 8H21V3L30 10 21 16V12H2Z","gold")+Xt("M30 20H11V16L2 22 11 29V24H30Z","lacquer"),star:Q(cf,"gold")+Xt("M16 4V17L4 13 12 12Z",Lt)+Xt("M16 17 22 26 16 23 9 27Z","#cc7430")+Rt(15,11,3.3),cup:Q("M20 12H26Q34 12 28 21L22 23V19Q30 18 25 15H20Z","gold")+Q("M4 11H23V18Q23 26 14 26T4 18Z","lacquer")+ct("M4 12H23",Lt,2)+ct("M3 27H26","#ffcb77",2.4)+ct("M10 8Q7 5 10 2M17 8Q14 5 17 2",me,1.8)+Rt(9,17,3),wing:e1+Ui(16,18,5),heart:Q("M16 29Q-4 15 4 6Q10 1 16 8Q22 1 28 6Q36 15 16 29Z","red")+Xt("M6 16Q17 20 26 12Q25 18 16 26Z","#ad273d8e")+ct("M6 12Q6 7 10 7",Lt,2)+Rt(20,12,3),user:Q("M4 27Q4 17 16 16Q28 17 28 27L16 30Z","lacquer")+Q("M10 18 16 25 22 18","gold")+bt(16,10,7.7,"ivory",At)+ct("M12 10Q12 6 17 6"),people:Ae(Q("M1 23Q2 15 8 15Q16 15 16 23L8 25Z","lacquer")+bt(7,10,5,"ivory",At))+Q("M6 28Q7 19 16 19Q25 19 26 28L16 30Z","gold")+bt(16,14,6.4,"gold",At)+Rt(14,12,2.8),home:Q("M6 13V28H26V13Z","ivory")+Q("M11 28V17H21V28Z","lacquer")+bt(18,23,1.1,Lt)+Q("M2 13 16 2 30 13 27 17 16 9 5 17Z","copper")+ct("M6 12 16 5 22 9",Lt),shield:Q("M16 2Q9 6 3 6Q3 25 16 31Q29 25 29 6Q23 6 16 2Z","gold")+Q("M16 6 7 9Q7 21 16 27Q25 21 25 9Z","lacquer")+Xt("M16 7 8 10Q9 19 16 25Z","#b2fffe74")+Rt(16,15,6,Lt),pilot:ct("M16 9V5",Be,2)+bt(16,4,2.7,"gold",At)+Ae(Q("M1 15H6V23H1Z","gold"))+Q("M4 15Q4 8 16 8Q28 8 28 15V22Q28 28 16 28Q4 28 4 22Z","ivory")+Q("M7 18Q7 14 11 14H21Q25 14 25 18Q25 24 21 24H11Q7 24 7 18Z","carbon")+Ae(ct("M12 18V20",Be,2.5))+Rt(25,9,3.5),chest:Q("M2 13Q2 6 7 6H25Q30 6 30 13V27H2Z","copper")+Q("M2 15H30V19H2Z")+Ae(Q("M6 6H9V27H6Z","gold",At,1))+Q("M12 14H20V21L16 23 12 21Z","gold")+bt(16,18,1.6,At)+Rt(24,7,5),gift:Ae(Q("M16 11Q2 11 7 4Q12 0 16 11Z","gold")+ct("M10 6L14 9",Lt,1))+Q("M5 13H27V29H5Z","lacquer")+Q("M3 10H29V16H3Z","red")+Q("M13 10H19V29H13Z")+ct("M7 18V26",Be)+Rt(25,11,4),metal:Q("M1 20 10 13H25L31 23 22 29H6Z","steel")+Q("M2 21H17L22 29H6Z","carbon",At,.9)+Q("M5 11 14 4H23L28 13 19 20H9Z","steel")+Q("M5 11H16L19 20H9Z","carbon",At,.9)+ct("M16 11 23 5M6 11H16",me)+Rt(14,9),shot:_n(36,Q("M10 17Q10 5 16 1Q22 5 22 17Z","copper")+Q("M9 14H23V26H9ZM8 26H24V30H8Z")+ct("M13 17V23M14 8V11",Lt,2))+Rt(25,7,4),pulse:bt(16,16,13,"carbon",At)+ct("M8 7Q15 1 24 7M8 25Q16 31 24 25",Lt,2)+ct("M2 16H9L13 9 18 23 22 16H30",Be,3),speed:["steel","lacquer","gold"].map((n,t)=>Fi("translate("+8*t+" 0)",Q("M1 6H8L15 16 8 26H1L8 16Z",n))).join(""),power:Q("M18 1 4 19H14L11 31 28 11H18L23 1Z")+Xt("M19 3 8 17H16L18 14H14Z",Lt)+Rt(23,11,4),timer:Q("M12 2H20V8H12ZM22 9L26 5 29 8 25 12Z")+bt(16,18,12.5,"gold",At)+bt(16,18,9.5,"carbon",At)+Xt("M16 18V10A8 8 0 0 1 24 18Z","lacquer")+ct("M16 11V18L21 20",Lt,2)+bt(16,18,2,"ivory")+Rt(8,10),radio:Ae(ct("M6 5Q-2 15 6 24M10 9Q5 15 10 20",Be,2.6))+Q("M10 30 16 14 22 30Z")+bt(16,14,5.7,"red",At)+Rt(15,13,3),drum:Q("M4 10V23Q16 32 28 23V10Z","red")+ct("M5 13 10 24 16 16 22 24 27 13",Lt,1.6)+Q("M4 10C4 3 28 3 28 10S4 17 4 10Z","ivory")+ct("M2 2L14 10M30 2L21 9","#a65937",2.4)+bt(14,10,2.4,"gold",At)+bt(21,9,2.4,"gold",At),flower:Array.from({length:6},(n,t)=>_n(60*t,Q("M16 16Q6 5 16 1Q26 5 16 16Z","lilac",At,.95))).join("")+bt(16,16,5,"gold",At)+Rt(15,15,3),rocket:_n(36,Q("M11 13 5 20V27L16 22 27 27V20L21 13Z","red")+Q("M13 21 16 31 19 21Z")+Q("M11 23Q7 9 16 1Q25 9 21 23Z","ivory")+bt(16,13,3.5,"lacquer",At)+Rt(15,12,2.3)),drone:Ae(Q("M6 9V15L14 17 11 21 3 17V9Z","copper")+ct("M1 8H11",Be,2.5)+bt(6,8,2,"gold",At))+Q("M9 12H23L25 20 20 25H12L7 20Z","steel")+dr(16,20,5)+Rt(22,11),herb:Q("M6 24Q-1 6 18 6Q25 6 29 2Q29 31 6 24Z","green")+ct("M2 30 10 20 22 12M11 19 12 13M16 16 22 17",Lt,1.8)+Rt(22,7),flame:Q("M15 1Q14 8 9 11Q0 18 7 26Q14 34 24 27Q31 20 23 8L21 14Q21 5 15 1Z","red")+Q("M16 12Q16 15 11 20Q7 28 16 29Q28 26 16 12Z","gold","#ff9940",.8)+Rt(16,23,4,Lt),ice:Array.from({length:6},(n,t)=>_n(60*t,ct("M16 16V2M11 5 16 9 21 5","#8ee7ff",2.25))).join("")+Ui(16,16,5,"blue"),lamp:Q("M11 9Q11 1 16 1Q21 1 21 9","none",Lt,2)+Q("M9 10H23V25H9Z")+Q("M5 11 12 5H20L27 11ZM6 29 9 24H23L26 29Z","lacquer")+ct("M10 12V23M22 12V23",At,2)+Rt(16,18,5.5),wave:Q("M2 24C10 21 9 5 20 5Q27 4 30 14Q21 9 20 18Q20 23 30 24Q25 32 16 27Q10 31 2 24Z","blue")+ct("M8 21C16 17 11 9 23 7",Be,2.5)+Rt(9,11),moon:Q("M20 3A13 13 0 1 0 29 21Q12 23 20 3Z")+ct("M6 17Q6 9 13 7",Lt,2)+Rt(24,11,5)+Rt(17,27,2.8),sun:Array.from({length:8},(n,t)=>_n(45*t,Q("M13 6 16 1 19 6Z"))).join("")+bt(16,16,9,"gold",At)+ct("M11 16Q11 11 16 11",Lt,2.2),paw:Ae(bt(4.7,14,3.5,"ivory",At)+bt(11.4,7.2,4.2,"gold",At))+Q("M6 25Q7 21 11 17Q16 10 21 17Q31 27 23 29Q16 27 9 29Q5 29 6 25Z","gold")+Rt(14,20,3),cloud:Q("M8 26Q-4 25 3 15L8 13Q13 1 22 9L24 13Q32 12 30 21Q29 26 23 26Z","steel")+ct("M10 14Q16 4 21 13",me,2)+Rt(8,19),rain:Q("M7 19Q-3 18 4 10L8 9Q14-2 22 6L24 9Q31 9 30 15Q29 19 23 19Z","steel")+ct("M10 10Q16 3 21 10",me,2)+ct("M9 22 6 27M17 22 13 30M25 22 22 27","#7de8ff",2.5),sand:ct("M2 11H21Q27 11 25 6Q24 3 20 5M7 17H25Q31 17 29 13M2 23H17Q22 23 21 27Q20 30 16 28","#ffca72",2.8)+bt(11,5,2,Lt)+bt(3,17,1.3,Lt)+Rt(27,24,3),hex:Q("M16 1 29 9V23L16 31 3 23V9Z","lilac")+Q("M16 6 25 11V21L16 26 7 21V11Z","carbon")+Ui(16,16,6,"lilac")+Rt(6,10),bell:bt(16,27,4,"copper",At)+bt(16,5,3,"gold",At)+Q("M4 25V22Q8 20 8 12Q9 5 16 5Q23 5 24 12Q24 20 28 22V25Z")+ct("M11 16Q11 10 15 9M7 22H25",Lt,2)+Rt(23,8),cable:_n(28,Q("M9 13V3H13V13ZM19 13V3H23V13Z","steel")+Q("M6 11H26V16Q24 24 16 24Q8 24 6 16Z","copper")+ct("M9 14H23",Lt,2)+ct("M16 24V27Q16 31 12 31",Be,3)+bt(16,18,2.5,"gold")),search:Q("M16 20 20 16 31 26 26 31Z","copper")+bt(13,13,11.5,"gold",At)+bt(13,13,8.5,"lacquer",At)+ct("M8 13Q8 8 14 8",me,2)+Rt(17,17,3),pad:Q("M2 24 5 10Q7 5 13 8H19Q25 5 27 10L30 24Q28 30 20 22H12Q4 30 2 24Z","lacquer")+ct("M7 16H15M11 12V20",At,3)+bt(21,17,2.4,"gold",At,1)+bt(24,13,2.4,"red",At,1)+Rt(9,9,3),lock:Q("M8 16V11C8 0 24 0 24 11V16H20V11C20 5 12 5 12 11V16Z","steel")+Q("M5 13H27V29H5Z")+bt(16,20,3,At)+ct("M16 20V25",At,3)+Rt(8,14),orbit:bt(16,16,10.6,"lilac",At)+_n(-34,ct("M6 11C-6 13 0 23 16 22S37 12 26 11",Lt,2.45))+Rt(11,13)+bt(25,5,2,"gold")},uf=Q("M3 19H8V23H24V19H29V28H3Z","lacquer")+ct("M6 25H24",Be,1),ff=Q("M13 3H19V13H26L16 23 6 13H13Z","gold")+ct("M15 5V14H11",Lt);vn.exportFile=uf+ff;vn.importFile=uf+Fi("translate(0 25) scale(1 -1)",ff);vn.clock=vn.timer;vn.cannon=vn.turret;vn.full=Ae(ct("M3 12V4H11M3 20V28H11",Lt,3));vn.restore=Ae(ct("M3 12H11V4M3 20H11V28",Be,3));var dc=!1;function n1(){let n=document.createElementNS("http://www.w3.org/2000/svg","svg");n.setAttribute("width",0),n.setAttribute("height",0),n.setAttribute("aria-hidden","true"),n.style.cssText="position:absolute;top:0;left:0;pointer-events:none";let t=Object.entries(fc).map(([i,s])=>`<linearGradient id="rail-${i}" x2="24%" y2="96%">${s.map((r,a)=>`<stop offset="${[0,.35,.68,1][a]}" stop-color="#${r}"${i==="lacquer"?` style="stop-color:var(--paint-${["milk","hot","light","dark"][a]})"`:""}/>`).join("")}</linearGradient>`).join(""),e=Object.entries(vn).map(([i,s])=>`<g id="rail-ink-${i}">${s}</g>`).join("");n.innerHTML="<defs>"+t+e+"</defs>",document.body.append(n),dc=!0}function pc(n,t,e){if(!Object.hasOwn(vn,n)||!vn[n])return"";!dc&&typeof document<"u"&&document.body&&n1();let i=dc?`<use href="#rail-ink-${n}"/>`:vn[n],s=e?`role="img" aria-label="${e}"`:'aria-hidden="true"';return`<svg class="enamel" width="${t}" height="${t}" ${s} viewBox="0 0 32 32" stroke-linecap="round" stroke-linejoin="round">${i}</svg>`}var df={plus:"M4 12h16M12 4v16",minus:"M4 12h16",close:"M6 6l12 12m0-12L6 18",check:"M4 12l5 5L20 6",arrow:"M3 12h17m-6-6 6 6-6 6",back:"M21 12H4m6-6-6 6 6 6",reset:"M4 5v6h6M4 11a8 8 0 1 1 2 7"};function Ee(n,t=20,e){return Object.hasOwn(df,n)?`<svg width="${t}" height="${t}" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${df[n]}"/></svg>`:pc(n,t,e)||pc("star",t,e)}function pf(n){let t=n<12?Math.floor(n/3):n<16?4:5+Math.floor((n-16)/8),e=t<4?3:4,i=t>4?2:1,s=n%e,r=i===1?0:+(n%8>=4);return{sheet:t,nx:e,ny:i,x:s,y:r}}function Oi(n,t=""){let{sheet:e,nx:i,ny:s,x:r,y:a}=pf(n);return`<span class="fArt ${t}" aria-hidden="true"><i class="fPrint ${e?"":"radioFace"}" data-sheet="${e}" style="background-size:${i*100}% ${s*100}%;background-position:${r*100/(i-1)}% ${a*100}%"></i></span>`}function mf(n,t="",e="person",i="",s=0){let r=s?"本车最高岗位效能 "+s+"%":"";return`<button type="button" class="fTile ${i}" data-f="${e}" data-id="${n.id}" data-rank="${n.rank}" aria-label="${n.name} · ${n.grade} · ${n.job} ${t}${r?" · "+r:""}">
  ${Oi(n.id)}<i class="fTag">${n.grade}</i>${s?`<b class="cpScore" title="${r}">${s}%</b>`:""}<span class="fLegend">${t?`<small>${t}</small>`:""}<strong>${n.name}</strong><span>${n.job}</span></span></button>`}function Bi(n,t,e,i=!1){return`<button class="fCircle" data-f="${n}" title="${e}" aria-label="${e}" ${i?"disabled":""}>${Ee(t)}</button>`}function i1(n,t=!1,e=0,i=0){let s=So.find(r=>r>e);return`<div class="fSpec fAbility ${t?"known":""}">
 <b>${Ee(t?"star":"journal",17)} ${n.talent}<small>${t?"已觉醒":"首次外勤后觉醒"} · ${Number((hc(e)-i).toFixed(1))} 秒冷却</small></b>
 <span>${uc[n.id].detail}</span>
 ${e?`<div class="fBond"><span>${So.map(r=>`<i class="${e>=r?"lit":""}"></i>`).join("")}</span>${s?"默契 "+s+" 时冷却降至 "+Number((hc(s)-i).toFixed(1))+" 秒":"默契已达最高减冷却效果"}</div>`:""}</div>`}function gf(n,t=0,e=null,i=!1,s={}){let r=rf[af(n.id)],a=lc(n,t)+(s.base||0);return`<div class="fRecord" data-rank="${n.rank}">
 <button class="fPaper" data-f="zoom" aria-label="放大或缩小${n.name}的立绘，左右键切换乘客" aria-pressed="false">${Oi(n.id)}<i>NO. ${Ss(n.id)}<span> · ${n.name}</span></i><b>${Ee("search",15)}</b></button>
 <div class="fBio"><div class="fByline"><span class="fTag">${n.grade}</span>${n.line} · ${n.job}</div>
 <h2>${n.name}${t?`<small>默契 ${t}</small>`:""}</h2>
 <p class="fQuote">「${n.quote}」</p>
 <div class="fSpec">
 <b>${Ee("gear",17)} 岗位专长</b>
 ${s.rating||""}
 <span>任意岗位效能 +${a}% · 以下专长再 +${cc+(s.special||0)}%</span>
 <div class="fCert">${[Ms[n.car],bo[n.gun]].map(l=>`<span style="color:${sf(l.paint)}">${Ee(l.icon,16)}${l.name}</span>`).join("")}</div>
 </div>
 ${i1(n,i,t,s.quick)}
 <div class="fSpec"><b>${Ee("people",17)} ${r.name}${e==null?"":`<small>同乡在岗 ${e} / 8</small>`}</b>
 <span>每 2 位同乡在岗，全列${r.stat.replace("全列","")} +${r.buff}%。</span></div></div></div>`}function xf(n,t){let{rank:e,line:i,q:s}=t;return(!e||e===n.grade)&&(!i||i===n.line)&&(!s||[n.name,n.job,n.line,n.talent,uc[n.id].detail,Ms[n.car].name,Ms[n.car].role,bo[n.gun].name,Ss(n.id)].some(r=>r.includes(s.trim())))}function pr(n,t,e=""){return`<option value="">${t}</option>`+n.map(i=>`<option${e===i?" selected":""}>${i}</option>`).join("")}function _f(n={},t=""){return`<div class="fFilters"><label class="fSearch">${Ee("search",17)}<input type="search" aria-label="搜索乘客" maxlength="24" autocomplete="off" placeholder="姓名、职业、车厢或炮塔"></label>
 <select aria-label="按地区" data-by="line">${pr(Ni,"全部地区",n.line)}</select>
 <select aria-label="按稀有度" data-by="rank">${pr(bs,"稀有度",n.rank)}</select>${t}</div>`}function vf(n,t,e){let i=t.findIndex(s=>s.id===n);return i===-1||!t.length?Ze[(n+e+Ze.length)%Ze.length].id:t[(i+e+t.length)%t.length].id}function mc(n,t){n.classList.toggle("fExpanded",t),n.querySelector(".fPaper")?.setAttribute("aria-pressed",String(t)),n.scrollTop=0}function yf(n,t){let e=new Image,{nx:i,ny:s,x:r,y:a}=pf(n),l=getComputedStyle(t.querySelector(".fPaper .fPrint")).backgroundImage;e.onload=()=>{let c=document.createElement("canvas"),o=e.width/i,h=e.height/s,f=Math.ceil(r*o)+2,u=Math.ceil(a*h)+2;c.width=Math.floor((r+1)*o)-f-2,c.height=Math.floor((a+1)*h)-u-2,c.getContext("2d").drawImage(e,-f,-u),yo(`末日列车-${Ss(n)}-${Ze[n].name}.png`,c.toDataURL())},e.src=l.replace(/^url\(["']?|["']?\)$/g,"")}function Mf(){return'<button type="button" data-f="cmTurn" data-id="compare" class="cmCompare" aria-pressed="false" title="立绘对照（C）">'+Ee("journal",17)+"立绘对照</button>"}function bf(n,t,e){let i=(s,r,a)=>e("Turn",Ee(a,19),s,"",!1,'aria-label="'+r+'" title="'+r+'"');return["手办展台",`<section class="cmExhibit">
    <div class="cmExhibitName"><small>第 ${String(t.id+1).padStart(2,"0")} 号 · ${t.job}</small><b>${t.name}</b></div>
    <div class="cmReference" role="img" aria-label="${t.name}的原立绘">${Oi(t.id)}</div>
    <button type="button" class="cmActor" data-f="cmGreet" aria-label="向${t.name}打招呼" aria-describedby="cmTurnHelp">${Oi(t.id)}<span class="cmSparks" aria-hidden="true"></span></button>
    <div class="cmChat" aria-live="polite">${n.speech||""}</div>
    ${e("Step",Ee("back",21),-1,"cmPrev",!1,'aria-label="上一位乘客"')}${e("Step",Ee("arrow",21),1,"cmNext",!1,'aria-label="下一位乘客"')}
    <div class="cmExhibitFoot">
      <small id="cmTurnHelp">拖动转身 · 双指或滚轮缩放 · 轻触打招呼</small>
      <div role="group" aria-label="展台视角">
        ${i("out","缩小","minus")}<output aria-label="放大比例">100%</output>${i("in","放大","plus")}
        ${i("reset","回正","reset")}
        ${e("Snapshot",Ee("photo",19)+" 存透明图","","",!1,'aria-label="保存手办透明图"')}
      </div>
    </div>
  </section>`]}function Sf(n,t){let e=matchMedia("(prefers-reduced-motion: reduce)").matches,i,s,r=0,a=0,l=0,c=(g,M,d="",p="",y=!1,T="")=>`<button type="button" class="cmBtn ${p}" data-f="cm${g}" data-id="${d}" ${T}>${M}</button>`,o=()=>n.open&&n.classList.contains("atlasDisplay");function h(g){o()&&(a&&i.draw(Math.min(.1,(g-a)/1e3)),a=g,r=requestAnimationFrame(h))}let f=()=>{cancelAnimationFrame(r),r=a=0,n.classList.remove("atlasDisplay"),i&&(i.paired=!1),i?.clear()};n.addEventListener("close",()=>{n.open||(f(),i?.destroy(),i=null)}),n.addEventListener("cancel",g=>{o()&&(g.preventDefault(),t())}),window.addEventListener("resize",()=>{o()&&i?.resize()});function u(g){s=g,l=0,n.classList.remove("fExpanded"),n.classList.add("atlasDisplay");let[M,d]=bf({},g,c);n.innerHTML=`<div class="fDialogTop">${Bi("albumBack","back","返回档案")}<strong>${M}</strong>${Mf()}${Bi("close","close","关闭")}</div>${d}`;try{i??(i=new Mo(e)),i.attach(n.querySelector(".cmActor"),g.id,!1,!0),n.querySelector("[data-f=albumBack]").focus({preventScroll:!0}),r||(r=requestAnimationFrame(h))}catch{i?.destroy(),i=null,t(),n.querySelector("[data-f=model]").replaceWith("请使用支持 WebGL 2 的浏览器查看手办")}}function m(g,M){if(!o())return;let d=n.querySelector(".cmChat");if(g==="cmTurn"&&i.adjust(M),g==="cmGreet"&&(d.textContent=s.quote,i.greet(["wave","joy","surprise"][l++%3])),g==="cmSnapshot"){try{if(i.photograph(s.name))return}catch{}d.textContent="图片未生成，请稍后重试"}}return{active:o,show:u,interact:m,exit:f}}var s1=[["乔禾",2,0,"萤石小扳手","小蜂，归队！","失物箱里的太阳","小蜂从水沟里捡回半枚校徽，背面写着「要回家」。校车早停运了，咱们去哪儿还呢？","让小蜂沿旧路去找","我往它肚子里多塞了一节电池。你在窗边等等我，好吗？","它飞了三趟，领回来一位退休校工。他带来了另半枚太阳，还认得我！","在车尾挂失物牌","我来画个太阳，你扶稳凳子。失主一抬头就能认出来。","失物牌上多了二十个小太阳。你看，整车的孩子都在帮忙找人。"],["程野",5,1,"月牙护目镜","合金天幕","装甲上的圆孔","防弹板还差一块。一旦焊死这个小圆孔，卧铺那边就再也看不见日出了。","试试两层舷窗玻璃","那我给它做个翻盖。真打起来，由我来关窗。","今天日出时，玻璃上贴了一排小鼻印。我决定再给下铺开一扇。","装个会转弯的镜筒","像潜望镜那样？镜子交给你擦，我去翻废料堆。","镜筒能转了。你是第一个预约看日出的人，明早别赖床。"],["白榆",2,0,"纸星点火器","一百颗流星","一发没响的礼炮","生日会上礼炮哑了火。里面是大家写的愿望，拆开的话，我肯定会忍不住偷看。","一起蒙眼折纸星","行，我把第一颗折得丑一点，方便你认。","那颗歪歪扭扭的星挂在驾驶台，穿过隧道还会泛红光。我的愿望已经实现啦。","请许愿的人重新装填","我去借扩音器。有人想改主意，现在还来得及！","最后一个来的是爷爷。他把「回到从前」改成了「再过一次生日」。"],["薄荷",4,2,"绿叶听诊器","春风巡诊","第零号床","夜里总有人悄悄把热水放在诊室。今天杯底多了张病历，病人一栏写着我的名字。","给医生也排个休息班","你负责叫醒我。只许睡一刻钟，真的。","我居然一觉睡到了终点。诊室门口挂着你画的月亮，大家说那是我的下班铃。","一起去感谢送水人","嘘，先假装我趴着睡着了。脚步声来了。","送水的竟是我治好的第一位病人。他说接下来一周，轮到他来查房。"],["陆铆",2,5,"老式双头锤","满轮出力","三短一长","第三对轮子又唱歌了。我查了三遍轴承，一点毛病也没有。你听，三短一长。","敲敲车壁回应它","咚咚咚，铛！等一下，真有回音！","隔壁车的鼓手来认错了。我们约好以后只在白天合奏。","把节奏记在检修单上","三短一长……这不是老师傅教我背的紧固顺序吗？","检修单贴上了工坊墙。新学徒一边拧螺丝一边哼，我差点听成师傅回来了。"],["星澜",5,4,"长明检票灯","万家灯火","末班的空座","今晚有张车票没人来检。末班的汽笛已经响过两遍，我还能再等一会儿吗？","把我的灯也借给你","一盏照月台，一盏照台阶。你别走远。","两盏灯照出了雪地上的小脚印。那位迟来的乘客抱着猫，谢了我们整整一路。","循票上的地址去接","带上备用钥匙。沿路我来给你讲售票员的故事。","那间屋子已经空了，门缝里留着一封信。她坐上了早班救援车，平安。"],["夏麦",0,2,"麦穗量勺","趁热出炉","酵母也要坐车","最后一罐老面不冒泡了。奶奶说酵母怕冷，可餐车的炉火不能再添煤了。","给罐子织件小外套","留个洞让我看它冒泡！这可是全车最矮的乘客。","小外套撑开啦。第一块热面包切给你，第二块留给织错针的我。","借用引擎余温","把罐子抱好，别让乘务长误以为我们要往锅炉里倒面。","出炉的面包有股淡淡的烟熏味。司机说这是他的口味，抢走了两大块。"],["凛冬",1,3,"冰晶刻刀","无声霜线","窗上的花期","这朵六瓣冰花和故乡的一模一样。再过一个隧道，它就要化了。","在雾面上描下花纹","把手指借我。沿着这条岔线，慢一点。","下一站有个小姑娘补了两片叶。等再起雾，整扇车窗开成了花田。","收下第一滴融水","我去拿一只透明的小瓶，瓶塞上刻你的名字。","我们把它浇进了宿舍的花盆。今天冒出了第一片真叶子。"],["祁曜",2,4,"绝缘黄铜梳","雷云接线","头顶的天气","一靠近蓄电箱，我的头发就竖起来。孩子们拿我当预报员，排队问今晚有没有雷。","给头发做个刻度尺","最高那格一定要写「快收被子」！","今天刚到第三格就有人来收衣服。大家给我发了工资，两只绝缘手套。","替小观众做个感应器","找几片铝箔和空瓶子。先说好，别再薅我的头发了。","他们把瓶子摆在窗前，叫它小祁曜。现在我终于可以把头发梳平了。"],["南风",3,5,"风纹邮戳","八方急递","收件人叫明天","一封没贴邮票的信，收件人写着「明天的我」。信箱却挂在一座昨天拆掉的车站。","投进明早的餐盘","用蓝绳系好，有人在等一封叫自己起床的信呢。","早班厨师终于笑了。她昨天写给自己的话是「别烤焦第三炉」。","先替它补一枚邮戳","就盖今天的日期。寄件人也许想记住这一天。","失主把空信封还给我了。她请我再盖一天，说要攒满一整年。"],["绯羽",2,7,"白隼尾翼","俯冲回旋","飞不过的纸飞机","我能把侦察机飞过海峡，纸飞机却一出手就栽进汤里。要再给我一次机会吗？","压低左翼试试","压半个指甲宽？收到，试飞员申请起飞！","它飞到了第六节车厢。机翼上带回一句话，「汤很好喝」。","从通风口顺风起飞","你来倒数。风扇转到第三圈时我就松手。","风把纸飞机绕回来，正中我的帽檐。我宣布这项技术叫自动返航。"],["墨弦",3,6,"折光尺","千里金线","瞄准镜里的鸟巢","废墟的信号灯上有团东西。按规定我该报障碍，可它隔一会儿就会动一下。","换上观察镜","三只小脑袋！先把警报撤掉，别吓着它们。","母鸟每天沿着铁轨找食。我把它的航线画在了安全区里。","等一阵风","你来计时，我盯紧那根最细的树枝。","风掀开了枯草，下面是一顶缝着鸟巢的旧帽子。失主笑着谢了你。"],["汐月",5,7,"裂纹黄铜钟","海潮回响","迟来的第十三声","报时钟每天深夜会多响一下。以前那是港口有人平安返航的信号，现在海都看不见了。","约好一起守到午夜","我给你倒杯姜茶。响的时候，记得朝窗外看看。","钟声落下，另一列车在山谷里闪了两下灯。陆地也有自己的港湾。","问老水手这声钟给谁","他睡前总要摸一摸钟绳。我陪你去敲门。","原来他在替外出的救援队报平安。今天他教我打了那个水手结。"],["罗湛",1,1,"双环救援扣","不落一人","一根多出来的绳","清点物资时多了根绳，上面每隔一掌就打一个结。谁会在救援绳上打这么多结？","让队员闭眼试着握住","黑暗里也能摸到距离。有人把自己走过的路留给了我们。","隧道停电那晚，大家数着绳结走回车上。最后一个结，刚好是门把手。","数数一共有几个结","二十七个。和上次落水获救的人数一样。","每位获救者都来认了自己的结。队里决定把它挂在门边，提醒我们再出发。"],["珊瑚",4,0,"章鱼多用钳","八腕打捞","第八只手","小章鱼今天只肯递给我七样工具。剩下一只手攥得紧紧的，偷偷往你那边瞄。","摊开手等它","别动，它选中了你！咦，一颗蓝色纽扣？","我在海图上找到了同样的蓝。那颗纽扣已经缝在你的救生背心上了。","拿贝壳和它交换","它挑了最小的一枚。猜猜那只手里是什么？","一颗珍珠滚到了桌子中央。我们给它换了八个带小窗的漂亮罐子。"],["沈潮",3,6,"逆光六分仪","经纬星图","消失的北方","指南针转个不停，云层又遮住了星星。学徒们在等我指路，我想先听听你的意见。","去找水面上的倒影","也许云的另一边，水面比天更清楚。","桥下的一线星光指向北。学徒把今天的课起名叫「低头看天」。","问问附近的守桥人","走吧，地上的老航标也值得信赖。","他指着山脊上一排白桦笑了。这一次，我用树给星图标了方向。"],["桃雪",1,7,"绒球冰镐","桃花雪崩","冰镐的小围巾","围巾织长了，拖在雪地上像一条红尾巴。冰镐说它想找个伙伴分一半。","给车头小灯也围上","给它留出眼睛呀，夜路还要靠它呢。","昨天刮大风，小灯的围巾一直在向我招手。我们隔着整列车打了个招呼。","做成两只护腕","一只给你，一只给我。下次一起敲开河面的第一层冰。","护腕上沾的小冰碴都融了，可红绒球还是蓬蓬的。我把它们晒在窗边了。"],["顾北",0,1,"桦木寻路杖","雪岭归途","背着影子走","雪原上那道脚印和我的靴底一模一样。小伙子，咱们怕是绕回来了。","看树皮上的刻痕","一道、两道，第三道新鲜。老伙计还在给我们留记号。","下山时他就在站台等着，手里的刻刀还是我送的那把。","听听风里有没有汽笛","把耳朵贴近雪面。你听，那一声短的！","沿着声音找到了车尾。原来我也有被人领回去的一天，挺好。"],["苏频",3,4,"雪线耳机","全频呼叫","喷嚏密码","北站信号断了十二天，刚才传来一声喷嚏。是人在叫我们，还是收音机又咳嗽了？","回一句多穿点","收到。咳，我也得让自己的声音听起来暖一点。","那边回了一句「你也一样」。十二天了，这四个字我听了三十遍。","发去三声短音","三短代表收到。现在把旋钮调到最小，耐心听。","北站回了三短一长。他们修好了天线，还特地给我们点了一支歌。"],["岩锋",1,1,"双保险岩钉","山岳之锚","最后一段绳梯","峭壁上有架旧绳梯，最下面一截被割断了。要让后面的人也能爬上来，得想个办法。","垂下我们的副绳","你看着锚点。我下去打结，回来再教你一次。","副绳上多了一只红手套。后来的人用它包住了磨手的岩角。","从车上运来短梯","折叠起来扛，迎风的那头交给我。","短梯上刻了每一位攀登者的名字。最底下两个位置留给了咱俩。"],["海盐",4,2,"软绒急救袋","暖巢之歌","海豹的枕头","它偏要枕着我这条袖子睡。星火号快到放归点了，我却有点舍不得叫醒它。","把袖口缝成枕头","给我剪刀吧。反正另一边袖子上也全是牙印。","它把枕头拖进了岩洞。现在退潮时，我偶尔还能看见那一抹青绿色。","陪它听最后一次汽笛","那就把窗户开一条缝。记住这个声音呀，小家伙。","今天汽笛一响，岸上齐刷刷冒出三颗圆脑袋。它居然带了朋友来。"],["莫森",3,5,"折页风标","顺风列阵","晴雨两份表","仪表说会下雨，我的膝盖说是大晴天。可是全车的床单已经泡进了肥皂水里。","给床单搭活动篷","我来算绳子的长度。别笑，天气员也得有两手准备。","雨只下了一分钟，篷子下却开成了茶会。看来明天还得搭一次。","提前穿过雨带","我去驾驶室申请早发五分钟。记得帮我看着滚筒！","床单晒得像云一样白。最后一张收回来时，背后刚好升起一道彩虹。"],["银霜",5,1,"白羽盾徽","群山静默","雪墙后的花","第一道防雪墙裂开了。一朵小黄花从缝里冒出来，要是重新砌墙，它就看不见太阳了。","给它留个小天窗","开在背风面。墙要挡住雪，也得放得进光。","小花结籽了。我把一半收进盾徽，另一半给了守墙的新兵。","移栽到车上","请你护住花，我来挖根。连根下的冻土也一起带走。","它在新花盆里又开了一朵。我让大家猜，哪一朵来自雪山？"],["夜极",5,3,"极光棱镜","长夜折光","凌晨三点的颜色","瓶里那缕极光就要散了。我可以把它留在一张相纸上，也可以让它照亮一小会儿。","冲一张照片","靠过来一点，这么漂亮的光总得有个人站在里面。","相片洗好了。我最喜欢的是你眼睛里那一小条绿。","照亮大家的被窝","轻一点开门。我们把北方的夜色倒进屋里。","早上有三个人说做了同一个梦。他们梦见列车开进了星海。"],["红砾",0,7,"燕尾锻锤","百炼震地","桥上的最后一锤","老桥还差一颗铆钉。我带了两种钢料，一块来自家里的炉子，一块是星火号换下的车轴。","用家乡的那块","好。我小时候天天过这座桥，也该还它一点东西。","通车那天，桥头的婆婆敲了敲护栏，说这声响还是老炉子的味道。","让车轴换个岗位","旧轴跑得够远了。今天起，轮到它送别人过去。","它现在留在桥中央。每次路过，咱们的车轮都要跟它碰一下拳。"],["阿炭",0,0,"小黑犬煤铲","炉膛咆哮","煤堆里的尾巴","我留下那块像小狗的煤，早上发现它身边多了一根骨头。你觉得是谁送的？","在它旁边放个食盆","那我在盆底垫张纸，看看明天有什么脚印。","纸上印了两只小手。两个小乘客来问，能不能把煤狗带去遛一圈。","给它挂个领养牌","名字就叫小黑吧。谁来领它，都得保证不拿它烧火。","小黑现在守着值班室。送骨头的司机还给它做了辆小推车。"],["青焊",4,2,"并蒂焊镜","流火缝合","裂缝的形状","这只铁饭盒裂了道口，主人说是他女儿用过的，想修得和原来一样。我怕留下一道疤。","沿着裂缝焊一朵花","面罩放下来。第一片花瓣，你来定方向。","他今天又来了，带着另一只饭盒。想给自己也添一朵同样的花。","从里侧垫块薄板","这样外面的彩漆就能留下。你帮我扶一扶边缘。","他把饭盒转来转去，指着一道褪了色的笔画说，那是女儿学写的第一个字。"],["钟阀",3,1,"绿格压力表","双阀护航","表盘外的刻度","新人拿铅笔在压力表边画了个笑脸，恰好在绿格中央。我该按章擦掉吗？","移到阀门旁边","仪表得干净。给他留个小角落吧，我来画边框。","如今每个安全阀旁边都有一张不同的脸。大家叫它钟师傅的表情表。","做一张图解贴在墙上","绿格画笑脸，红格画我。等等，我有那么凶吗？","这一班新人全都一次过关。倒是我，笑起来已经有点像那张画了。"],["锡铃",2,5,"铜铃猫项圈","灵猫快送","夜半的螺母声","我的机械猫钻进车底了。它叼走了三个螺母，可我明明只给它装过两个储物格。","摇一摇零件罐","听，左边也有一只在叫！别吓着它们。","它带回来一只缺腿的小铁猫。第三颗螺母刚好能接住新腿。","跟着尾灯的反光","我数一二三，你把手电转向右边。找到了！","它藏了一窝小陀螺。我们把最大的那只放在餐桌上，它会自己去拨。"],["石磊",0,7,"履带扳柄","开山辟路","石头会走路","隧道前有块大石头。每次我把它推到路边，第二天它又回到路中间。","找找坡上的滚痕","这里有一串脚印。石头长了四条腿？","是只背着泥壳的大龟！我把它送到池塘边，给它颁了张慢车驾驶证。","在石头上画个记号","就画个轮子。等明早看看它开到了哪儿。","今天来的没有轮子。坡上还排着一整队，我得先给它们筑个停车场。"],["丹翎",5,0,"赤羽火种匣","凤凰振翅","凤凰怕黑","进隧道前，小凤凰把头埋到了我肩上。明明是它负责引火，这会儿却怕得发抖。","让它躲在提灯里","我把罩子擦亮一点。这样连火光也有了自己的屋顶。","它现在自己钻进提灯，催我出发。你看，灯顶还露着两根小尾羽。","唱一首短一点的歌","唱完一遍就数一盏壁灯。来，你先起头。","第二遍副歌还没唱完，它就抢了主旋律。出洞后整节车的人都在学它。"],["赫岩",1,4,"紫火共鸣环","炉心共振","第三种心跳","我能听见炉芯和车轮的两种节拍。昨夜多了一种，比它们都要轻，一直跟着我。","把手放在共鸣环上","别说话，慢慢呼吸。嗯，它也跟着慢下来了。","原来是我自己的心跳。这么多年，第一次听清自己还在怕些什么。","请值班员停一下风扇","叶片停了。你看那条风道，有块布在动。","一只刚破壳的小鸟在风道里睡觉。它每次醒来，炉芯都像在轻轻回话。"],["芽芽",4,2,"双口浇水壶","新叶苏醒","一粒种子两片叶","一颗种子长出了两棵苗，挤在同一个杯子里。我该把它们分开吗？","一人养一棵","你的杯子靠左。每天碰一下杯口，算它们打过招呼。","你那棵先开了花！我这棵也长歪了，非要把叶子伸过来看看。","给它们找个大花箱","得找个经得起急刹车的。那只旧工具箱怎么样？","它们把根编成了网。昨天过断桥，别的花都倒了，只有这两棵稳稳当当。"],["闻叶",3,6,"叶脉拓印夹","林间标绘","第七十三页","本子只剩一页，今天却发现了两种没见过的野花。一种长在铁轨边，一种开在车顶。","画下它们的相遇","我把纸横过来。你去看看花瓣上是不是同一只蜂。","两种花的花粉都在小蜂腿上。看来我应该把这一页交给它署名。","把空白票根缝进来","给我那张打过两个孔的。正好能穿针。","这本记录册又厚了一倍。每一页背面，都是有人去过的地方。"],["栗朵",0,1,"蘑菇防雨罩","菌丝连盾","红伞的照片","昨天给红蘑菇拍的照片，今天洗出来，伞底下居然藏了一扇小门。","带放大镜回去看看","可别踩到草丛。咱们说不定是人家的第一批访客。","门是一截卷起的树皮，里面住着瓢虫一家。我给每一位都拍了照。","拍一张同样角度的夜景","那我带上小灯。今晚的汤还是喝南瓜的吧。","小门在夜里发蓝光。原来它是那条林间小路最矮的路灯。"],["森巡",4,5,"橡果哨","飞鸟传令","离站的鸟巢","桥过完了，鸟巢却没人肯搬回树上。小家伙们给自己选了行李架。","搭一间能拆下的小屋","底板多钻几个小孔。到了林子里，屋子就能挂回树上。","小屋搬回去了，今天窗边多了一颗橡果。它们还记得我们的车次。","等雏鸟学会飞","我来值早班，你看傍晚。第一只飞起来的时候叫我。","最后一只离巢时绕着车顶飞了两圈。我想，那是它在记路。"],["蜜柚",0,2,"六角蜜罐","金色午茶","第三勺的秘密","有人把晚班茶里的第三勺蜂蜜又舀了回去。明明他说过，夜里最需要一点甜。","陪他值一次夜班","我带两只杯子。今晚谁都不许躲着喝凉水。","他把第三勺攒给了刚上车的新乘客。我给茶罐添了个小小的迎新格。","把第三勺做成糖块","裹一层糯米纸，塞进制服口袋。想吃的时候再拆。","糖块被一张张分到站务员手里。下一站，他们给了我们一篮野柚子。"],["蓝苔",4,3,"冷萃滴管","苔原静滞","屋顶的绿毯","滴管漏了一滴，车顶已经铺满青苔。坏消息是得清扫，好消息是今天车里凉快多了。","留一小块当隔热层","在散热口旁边画白线。绿毯的领地到这里为止。","午后温度降了两格。现在每到夏天，大家就来申请一块小绿毯。","给温室搬过去","用木铲，别伤了根。我们给小苗做个软床。","种下去的第一株树苗活了。你来摸摸它身边那层潮湿的小被子。"],["藤萝",1,5,"花瓣折扇","花信疾风","风的落款","花谷送来的包裹里只有一把空扇。寄件人说，开扇时就能读到他的信。","迎着山风打开","把扇柄握紧。风里的花瓣好像都在往这边赶。","扇面上粘成了一条紫藤小径。沿着花开得最密的那段，真的能回谷里。","靠近厨房的蒸汽","别烫着手。咦，扇骨旁边冒出了几个浅浅的字。","信里写着一碗花粥的做法。寄件人想念家里的味道，今晚我来煮。"],["鹿鸣",5,1,"橡木种匣","年轮壁垒","种子库的访客","一只小鹿在库门口站了半天。它总盯着我怀里这只种匣，仿佛认识里面的树。","跟它去看看","我把匣子背好。别踩断地上的树枝，它在等咱们。","它带我找到了一棵幸存的母树。种子库的家谱，又能往前写一代了。","在站前种下一颗","这颗就交给你。埋好之后，给它留块写名字的小牌子。","树苗旁边多了两排蹄印。每天傍晚，都有一大一小两位来巡查。"],["柑橘",1,5,"橘色风囊","乘云直上","云端晾衣绳","吊篮上缠着一条长长的晾衣绳，另一头藏在云里。今天驾驶记录可真难写。","把绳子往回收","换你扶篮子。说不定咱们钓到了满天的云。","除了三件衬衫，还有一面写着「欢迎回来」的旗子。山顶哨站知道我们要来了。","循着绳子飞上去","快戴上手套，云层上面很冷。准备好了吗？","穿过云顶，第一眼看见的是另一只气球。那位迷路的驾驶员分了我们两个橘子。"],["纪航",3,6,"折翼规","千鹤列队","最后一张旧车票","我手里的票是旧线停运前最后一张。折成飞机就不能复原了，可它一直想再走一趟。","照着拓一份来折","你按住票角，我拿铅笔轻轻擦。连检票孔都留着。","拓印的飞机飞过了旧站台。真票夹在本子里，一路上都在看窗外。","给它一次真正的飞行","我把出发站折在左翼，到达站折在右边。放手吧！","远处有人接住了飞机。今天它又寄了回来，多盖了一枚新线开通章。"],["岑旗",1,5,"双面信号扣","一路绿灯","没有颜色的旗","夜雾太重，红旗和绿旗看起来都是黑色。最近一班货车还停在道岔另一头。","借站里的信号灯","两盏都带上。照站里的夜间规程来，我来复核道岔。","雾散了，货车司机拿着一袋红苹果和一袋青苹果来道谢。","用电台联络调度","你念车次，我抄指令。等两边都确认了再走。","司机认出了我的声音。他说我小时候学旗语，连睡着了都在挥手。"],["胡旋",0,4,"黄铜叶轮","风车满转","一杯茶的风","茶壶刚开口唱歌，风就停了。我答应给夜班每人泡一杯，得另外借点劲。","把叶轮接上脚踏车","我来踩，你管续水。要是我停下来，就是在等第一杯。","夜班的人轮流来踩车。茶喝完了，他们还想比谁能多亮一盏灯。","去找通风口的余风","小叶轮带上。那道风每天白白吹走，怪可惜的。","新涡轮转得欢，连我头顶的小风扇都分到了电。欠你的茶能一直热着了。"],["云婆婆",1,2,"云絮纺锤","白云软枕","数到第九十九只","孩子们都睡了，故事里的第一百只羊却没赶上车。我得想个办法，明晚把它接回来。","让它乘着云来","一团云絮，两根短角。来，帮婆婆把眼睛缝上。","小羊落在了上铺。孩子们给它留了个位置，今晚的故事可以从一百往回数。","请它当下一站的站长","给它缝顶大帽子吧，耳朵要从两边露出来。","今早有张羊蹄票塞在门缝里。看来新站长已经上任了。"],["时巡",3,6,"空瞳取景框","天穹聚焦","桥墩后的影子","同一根桥墩我拍了六次，每次影子旁边都多出一个白点。你能帮我认一认吗？","把六张照片连起来","我按时间排好，你快速翻。它们在往高处爬！","白点是一群山羊。它们找到了一条近路，我们也跟着省了两天工夫。","天亮后再飞一次","清晨的光从桥下照进来。相机交给你，我来控高度。","晨光照出了六顶白帽子。修桥队的合影里，我终于也有了一个位置。"],["金翎",4,0,"隼羽护腕","穿云猎袭","山巅的约定","白隼每次先到山顶，今天却落在半山一棵枯松上，怎么吹哨也不肯走。","去树下找它","跟紧我。它只是告诉咱们，今天约好的地方变了。","树下有只翅膀受伤的小鹰。今晚两位旅客都得在车上吃饭了。","在下面搭个歇脚架","把护腕绑上去，它认得这个颜色。咱们也歇会儿吧。","白隼落下来，把一截掉在半路的登山绳放进我手里。它是在等我们发现危险。"],["夜鸦",5,3,"夜幕飞羽","月蚀封航","未落的最后一羽","我让队员等最后一根羽毛落地再出发。可它被一股气流托着，在半空转了好几圈。","记下气流的方向","西侧有条暗流。把航线往东移半格，我去通知侧翼。","那晚我们全队平安穿过风口。羽毛已经嵌进我的罗盘，指着东。","让大家再等一会儿","也好。有的人鞋带还没系好，我就当没看见。","迟到的队员替我接住了羽毛。他说这辈子都不会忘记有人等他。"],["刺梨",4,2,"陶土蓄水珠","荒沙开花","黄花与半杯水","沙里的小黄花结了籽。剩下的半杯水够它再开一次，也够新种子醒来。","等它开完这一朵","好花值得慢慢看。你坐下吧，我把遮阳布搭起来。","花开那天引来一只蜂，后来整片沙坡都冒出了小黄点。","把水留给新苗","那就在它身边挖道小沟。母株能替小家伙们遮点太阳。","第一片小叶冒头了，背面有根细刺。和它妈妈一样，个子小，脾气大。"],["穆泉",0,2,"绿洲水囊","清泉回流","骆驼的岔路","它今天不肯走去老井的路。缰绳一松，就要往那片连草都没有的白沙里钻。","跟着它的脚印","走在它的影子里，能少晒一点。你闻到青草味了吗？","白沙后面藏着一湾浅水。我把这个地方标成了「骆驼先到」。","先看看老井怎么了","你替它守着水囊，我到井边看一眼就回来。","风把井架吹歪了，老伙计早就听见木头在响。今天轮到我给它道谢。"],["绛星",3,6,"沙鹰警徽","红线追缉","脚印只进不出","物资车门前有串小脚印，进去后就没出来。车里却一件东西也没少。","清点多出来的东西","好眼力。第六排多了只布袋，闻起来是烤胡饼。","袋里有张字条。上一站的孩子听说警长还没吃早饭，悄悄把他的那份送来了。","对一对值班鞋底","先看我的。哦，原来有人踩着我的脚印回去了。","学徒正拿着小鞋刷等我。他第一次巡逻，一步都想走得跟我一样。"],["陶屿",2,7,"贝壳小铲","古海翻涌","没有浪的海","这片沙丘下面压着完整的贝壳床。露出一点就够展览，可大家都想听听海的声音。","在原地搭座小展台","窗户朝西开。傍晚光线斜的时候，沙纹最像波浪。","风钻进贝壳，展台真的响了。老人们搬了小板凳来听潮。","把沙纹拓回列车","纸垫在这里。咱们带走一片海，连一粒沙都不用装。","拓片铺满了餐桌。现在吃饭的人能指着自己那一角说，我住在海边。"],["琉砂",5,4,"蓝晶偏光片","七色折返","第八种蓝","这块矿石明明只有七种蓝，可一到你手里，我就能数出第八种。再让我看看吧。","把窗帘拉上","少了天光，颜色果然不一样。等我把台灯也关掉。","最后那一抹蓝来自你袖口的信号灯。我给它起名叫「同行蓝」。","交换一下观察位置","你坐我的椅子，我站到窗边。现在从这个角度看呢？","第八种颜色落在我手里了。原来不同的人站在这里，都会多看见一点。"],["荀叔",2,4,"长波调谐笔","回声满载","收音机里的饭点","这台老电台修好了，只肯播一道红烧鱼的做法。调到哪个台，都是小火慢炖。","把这道菜做完","得嘞。你拿锅，我按它说的一个字一个字记。","揭盖那一刻，广播终于换成了开饭铃。看来老伙计是真饿了。","翻翻背面的录音带","哟，这盘带子还是我年轻时录的。让我听完这一段。","后半面是老伴喊我回家吃饭。那道菜我学了二十年，还少放一颗糖。"],["烛舞",1,5,"旋光手环","驿路流萤","掌心的一盏灯","今晚要在风口迎接归队的人。我的灯每转到第三圈就会熄灭，他们会看得见吗？","背对风跳第一段","我把转身改成低头，裙摆就能护住火苗。你来数拍。","第一位归来的人学着我鞠了一躬。他说那盏灯一直亮在他眼里。","让观众也点一盏","把火种传下去。今晚，站在最后一排的人也是领舞。","后来我转过身，才发现整条路都有灯。原来风口也能这么暖。"],["沙漏",5,3,"倒流沙瓶","流沙静界","一粒不肯落的沙","瓶里最后一粒沙粘在了玻璃上。我还没来得及念完今天最后一个名字。","慢慢念完吧","那就请你替我拿着瓶子。这个名字要从很久以前说起。","等我讲完，沙粒自己落了下来。你肯记住他，他就又多了一位朋友。","把沙漏倒过来","从结尾往前数？听起来像让一列旧车沿原路开回来。","这次我第一个念了他的名字。往后每一趟，他都能坐上头班车。"],["蔷音",4,6,"蔷薇弓弦","穿甲独奏","谱子上的车轮印","新曲最后一小节怎么都写不满。车轮经过接缝时，刚好敲在那个空拍上。","让车轮独奏一拍","那我在这里放下琴弓。你来当第一个听见它的人。","音乐会那晚，大家屏住呼吸等那一声。车轮拿到了全场最响的掌声。","把空拍交给乘客","请把票根举起来。拍两下手掌，再轻轻碰一下窗沿。","车厢里响起一整场细雨。我收到了八十种节拍，够再写一支曲子。"],["咚咚",0,7,"星钉鼓槌","列阵重拍","最轻的鼓手","新来的鼓手敲得太轻，我让他站到第一排，他却把鼓藏在了身后。","大家一起轻一点","那就从指尖开始。你听，他的拍子原来这么稳。","散场后他来找我，说下一次想领奏。我的大鼓终于能歇口气啦。","陪他去隧道练一遍","要是回声把我吓一跳，你可别笑。三、二、一！","他的鼓声在洞里跑了好远。回来以后，他一路都走在队伍最前头。"],["桃汽",1,5,"安可话筒","满场星光","第一排的空椅子","每场演出我都给一个人留座。今天他终于来了，却躲在音箱后面不肯出来。","把话筒递给他","他只会唱副歌，前半段你要帮我把节奏稳住哦。","他把最后一句唱给了台下的妈妈。以后第一排得再多留一张椅子啦。","去他身边唱","那今晚的舞台就挪到音箱后面。劳驾，帮我拉长点线！","唱完他把那张旧门票交给了我。票背写着「下次要坐第一排」。"],["洛蓝",5,3,"蓝调簧片","月落长音","月亮点的曲子","我每晚对着月亮吹萨克斯，偏偏今天是新月。连唯一的听众都请假了。","把窗玻璃当作镜子","镜子里有两个人。看来我的小剧场今晚满座了。","擦窗的师傅说，那天玻璃一直在颤。我吹出了这些年最温柔的一段低音。","给月亮留张唱片","把唱针落下吧。开头这段留一点风声，像它来时那样。","月牙回来的那天，我放了唱片。天上的听众听着听着，弯得像在笑。"],["圆仔",2,0,"彩绘平衡球","五色连珠","接不住的第五个球","每次抛到第五个球，它就飞出我的手心，直奔观众席。要不要删掉这个节目？","请台下的人接球","好！你坐第三排正中间，等我朝你眨眼。","球传了一整圈才回到台上。第五个球现在有了四十双手接着。","给它系根彩带","抛高一点，让彩带在灯下画个圈。我试试！","它这回稳稳落进了帽子。台下说看见了一条会拐弯的彩虹。"],["帽帽",4,1,"绒面礼帽","白兔替身","消失的工作证","你猜今天礼帽吐出了什么？一张旧工作证，照片上的人居然抱着我的白兔。","去问问兔子认不认识","它把爪子按在照片上了。好吧，本场魔术临时改成寻人。","照片上的人是前任团长。他一吹口哨，白兔立刻从我袖子里钻了出来。","看看帽子里还有什么","你来拉这根缎带。慢一点，好像还有个夹层。","找到一张两人票。原来兔子早就安排好，要带你来坐我的贵宾席。"],["庄伯",3,5,"白木指挥棒","全团返场","十二秒的休止符","乐谱里写了十二秒的静默。孩子们说太长了，连引擎都快要忍不住唱出来。","请引擎加入乐团","那我得先去和司机商量一下。低音声部可不能抢拍。","引擎第一次按时入拍。演出结束，司机穿着工装上台谢幕了。","听一听静默里的声音","一、二、三……别急。有人在翻书，有人在倒水。","我把这段取名叫「在家」。每场演出的十二秒，听起来都不一样。"],["泠弦",5,3,"弯月面具","夜阑咏叹","谢幕以后的我","面具的系带断了。今晚的最后一场，我还要演那个从不露面的月亮吗？","戴着一弯新月上场","把断的半边留下。剩下的半张脸，就让我自己来演。","谢幕时小朋友说，新月终于学会笑了。我把那半条系带缝进了戏服。","直接唱给他们听","那你要坐在我看得见的地方。唱到最难的那一段，我会看你。","今天报幕员第一次念了我的本名。原来不戴面具，也有人记得这把声音。"],["糖芯",2,2,"猫爪测温笔","呼噜检修","呼噜也会传染","一只机械猫开始模仿引擎打呼噜，第二天，全车的宠物都跟着学会了。","录给司机听","我给每只猫编个声部。你替我拿好话筒。","司机一听就指出有只猫跑调了。顺着声音，竟然查出了一个松动的小齿轮。","给它们开个睡前班","第一课，怎么把音量调到枕头刚好能听见。","抱怨太吵的乘客昨晚睡得最香。他今天专门来预约一只会打呼噜的猫。"],["阿驰",0,5,"追风滑轮","全速送达","过期的生日","这份礼物在转运站压了三年。今天总算追上了收件人，可蛋糕上写的岁数已经不对了。","再添三根蜡烛","我去找餐车借。多出来的三年，我们一起替他补上。","他分了三块蛋糕，一块给从前，一块给今天，最大那块给一直在路上的人。","让他再过一次那年生日","那我就敲三年前的那扇门。请问，有位今天过生日的乘客在吗？","他笑着说自己已经等得够高，能亲手够到行李架上的礼物了。"],["紫苏",4,3,"蝶翼幻灯片","蝶群迷阵","投影里的一扇窗","这群蝴蝶总在同一片玻璃前打转。我把故乡的花都画进去了，还缺了什么呢？","给它们画扇开着的窗","窗外就接车厢的实景。试试让它们飞进今天。","第一只落在了你的袖扣上。我悄悄把这个画面存进了新一版投影。","加一阵山谷的风","风得有方向。来，借你的围巾看一眼。","花瓣一动，蝴蝶全都飞散了。它们绕了个大圈，又回到了我们身边。"],["铁豆",2,1,"豆粒微操夹","双臂铁壁","第一千颗米","测试要求机械臂夹起一千颗米。前九百九十九颗都好了，最后一颗滚到了桌子底下。","铺张黑纸再找","关节再低一点。看见了，白色那点还会动？","原来有只蚂蚁也在搬它。我给它放了行，报告上多记了一次紧急避让。","把夹子换成小勺","有时候手也可以换个形状。帮我按住这两颗螺钉。","新夹头把地上的米轻轻托起来了。今天我第一次用它给别人盛粥。"],["杏宇",5,0,"环轨信标","陨星列阵","金线的尽头","俯拍照片上，铁路像一根金线。最远的一段突然暗了，你愿意陪我去找找原因吗？","带上备用灯","你背灯，我带电池。说不定咱们也能当一晚点灯人。","那边的站台灯已经旧得发黑。换上新灯后，照片上的金线多了一个漂亮的结。","再从低处看一次","把高度降到云底。我看到有人举起了手，往左一点。","他们为了看星星关了灯。等我降落，地上的人把手电筒举成了星座。"],["贺博士",3,4,"陶瓷运算板","毫秒演算","没有答案的题","芯片把「回家最短路径」算了一整夜，吐出来的答案却是一张餐车座位表。","按座位表去坐坐","也好，把我的白大褂拿开。留个位置给你。","一顿饭吃完，我明白它为什么不用轨道图了。下次我要给这道题加一双筷子。","看看它读了哪些资料","输入记录第一条是晚餐铃。再往下，是大家的笑声。","我给芯片腾出了一块新内存，专门存那些算不出里程的东西。"],["陆青",2,0,"蓝焰航迹笔","苍穹签名","天上少了一笔","车徽画到最后一笔，云散了。地面的小观众们还在等，我的燃料只够再飞一小圈。","把缺口留给太阳","往右两度。等它从山尖露头，我们就能收笔。","日出把车徽染成了金色。小观众们坚持给太阳也颁一枚飞行章。","请地上的人一起补完","收到，我来画那个圈。你们把红围巾举高！","从空中看，一条红线正好穿过车徽。地勤把你们全部写进了机组名单。"],["零曦",5,4,"初光记忆片","黎明同调","梦的停靠站","昨晚我梦见一个时刻表里没有的车站。那里的人都叫得出我的名字。我应该保存它吗？","把它写进行车日志","记录格式是……好吧，第一页只写「我做了一个好梦」。","读到那页的人在下面签了名。原来梦里的声音，真的都在车上。","今晚再去看一眼","如果还能遇见他们，我会问问那一站叫什么。晚安。","这次我看清站牌了。上面是你教我写的两个字，「到家」。"],["团团",0,2,"云汽小蒸笼","热汤续航","笼屉里剩下的一个","早市打烊了，还剩最后一只汤包。那位每天来买它的夜班师傅今天没露面。","送去交班室","端稳些，汤都在里面呢。我来给你开门。","师傅忙着教徒弟，把早饭忘了。明天早点来，咱们一起包两只。","把小摊再开一会儿","炉子还有热气，我给你沏杯茶。有人来了记得叫我。","他赶来了，手里捧着修好的店招。原来这些天，他一直在替我补那颗灯泡。"],["竹川",4,3,"青竹回音管","山岚轻奏","隔山的下半句","山那边每天都会接上我的小调，今天却吹错了一个音。要我也跟着改吗？","顺着那个新音吹下去","那我就把尾音往上挑。你来听听像不像在问好。","回声多出一段从没听过的旋律。对面的乐手说，那是他女儿刚学会的第一句。","慢一点，再吹一遍","好，我把每个音都吹得长些。短短的这一句也值得等。","第二遍就对上了。后来才知道他在换笛膜，手忙脚乱地怕我走远。"],["锦鲤",3,1,"绢面游鱼灯","灯河护航","慢吞吞的鱼","这盏鱼灯游得最慢，别的灯都到月台了，它还在最后一节车窗旁边摇尾巴。","给它配一位小向导","我把提杆缩短一截。谁愿意陪这条鱼慢慢走？","那位走路最慢的小朋友举了手。今晚他一步也没落下，还当了领队。","等一等最后一班车","我让它在门口转两个圈。你去找条绳子，别让鱼游丢啦。","末班车司机一眼就认出了鱼灯。他说顺着那条尾巴，一路就找到了家。"],["茗翁",0,3,"双层紫砂盏","回甘留时","第二泡","头一泡刚倒完，客人就匆匆去换乘了。第二泡的好滋味，该留给谁？","送到隔壁站台","老朽走不快，你替我把盖子扣紧。记得告诉他，茶还烫。","客人回赠了一把家乡的新茶。下次我们慢慢喝，等到第三泡。","和我一人一半","好，先闻闻杯盖。车轮这么吵，茶香却一点都不急。","你那只杯子我收在了右手边。以后听见你脚步声，我就开始温盏。"],["焰宝",2,0,"纸花礼炮","群星绽放","最后一响留给谁","烟花只剩一束了。前门的乘客已经到齐，后门还有人在搬行李，我要不要点亮它？","去帮忙搬行李","我扛那只红箱子！大家抬完，再一起数到三。","最后那个人在第三声倒数时笑了。他说从来没人为他留过整片夜空。","在车窗上放一场小烟花","纸花、亮片、手电筒，全齐！先给后门来一场彩排。","纸花落在行李上，等大家到齐，窗外那束真烟花正好接上了最后一种颜色。"],["满穗",1,7,"醒狮绣球","狮跃长桥","狮尾的脚步","新来的搭档总慢我半步。他说套着狮尾，连自己脚尖都看不清。今晚就要上台了。","交换位置排练","换我来跟着他。你帮我扶一下狮头上的穗子。","我终于知道后面有多暗。现在每次起跳前，我都会先用脚跟告诉他。","系一串小铃铛","左右脚用不同的铃。我一抬脚，他就知道该往哪边迈。","铃声成了整段狮舞的节拍。今天观众居然给狮尾送了花。"],["玄羽",3,6,"乌木长考棋","百步封线","不肯落下的棋","这盘残局搁了十年。再下一子就能赢，可坐在对面的那个人已经不会回来了。","我来接他的棋","请坐。茶在你左边，这局不计时。","你那一步走得真出乎意料。十年来，我第一次舍不得离开棋盘去睡觉。","把棋局刻在桌上","留一枚活动的棋子。以后路过的人，都能试试自己的走法。","桌边多了一本薄册子。第一页就有三种解法，其中一种画了个笑脸。"],["朝歌",4,4,"迎春长灯","丹凤朝阳","留给自己的灯","从这里到曙光城的灯都亮了。我手里还剩最后一盏，一路走过来却找不到地方挂它。","挂在你的床头","那我回到卧铺时，也会有盏灯先跟我说晚安了。","昨晚下班最晚，走廊尽头只有一盏灯。我在门口站了很久，舍不得进去。","挂在我们吃饭的地方","餐桌正中央还有个小钩子。你扶着我，好吗？","今晚我们在灯下给每个人添了一双筷子。你也赶紧来，汤还热着呢。"]],zi=s1.map(([n,t,e,i,s,r,a,l,c,o,h,f,u],m)=>({id:m,name:n,likes:t,style:e,item:i,call:s,title:r,text:{opening:a,a:l,left:c,tomorrowA:o,b:h,right:f,tomorrowB:u}}));var r1=[3,3.5,4,4.5,5,6,7,8,9,10,11,12,13,14,16,18,20,22,24,26,28,30,32,34,40,44,48,52,56],To=[0,0];for(let n of r1)To.push(To.at(-1)+n*60);var a1=To.length-1;var wf=[["蜂蜜面包","bread","#ffbb63"],["羊毛围巾","scarf","#fe859e"],["发条小鸟","bird","#75dcd5"],["旅行手账","book","#8cbcff"],["一盆雏菊","daisy","#a9e790"],["星砂瓶","jar","#c9a8ff"]],e2=To[a1],n2=Object.freeze({xp:0,tier:0,affection:0,gift:-1,story:0,worn:!1});var s2=[[.83],[.75],[.66,.89,1.12,1.35,1.58],[.7,2.8],[.98],Array.from({length:10},(n,t)=>.64+.16*t),[.81],[.85,1.24,1.63]];var Ao=[["蜂群齐射","锁定前三个目标，各受 90% 火力伤害","#ffc763"],["守护屏障","增加 9% 耐久的护盾，最多叠至 12%","#81ceff"],["巡回检修","在役车厢各恢复 14% 耐久，解除冻结","#82e69c"],["寒流","全场减速 6 秒，各受 35% 火力伤害","#80f5fe"],["连锁雷鸣","雷电连跳至多六个目标，各受 55% 火力伤害","#cbabff"],["超频","全车炮塔装填速度提高 38%，持续 5 秒","#ff926b"],["破绽","单体受 135% 火力伤害，之后 8 秒易伤 18%","#ff8aa4"],["震荡","全场推迟攻击 2 秒，各受 42% 火力伤害","#f9dc89"]],o1=["主效果增强 20%","追加 3% 护盾","追加 4% 维修","首个目标减速 4 秒","首个目标灼烧 2 秒","本轮装填提前 0.4 秒","首个目标易伤 4 秒","首个目标延迟攻击 1.5 秒","追击残血目标两次","追加 2% 护盾和 2% 维修","乘客天赋冷却缩短 2 秒","追加一枚穿甲弹"],l1=[[2,14,30,46,25,60,0,68,76,70],[19,67,13,17,27,34,39,22,61,74,1],[3,20,72,49,26,6,36,44,48,32,64],[7,37,75,55,47,63,23,59,66,73],[8,5,71,52,79,31,53,43,18,69],[4,35,38,28,54,65,58,40,9,21,62,42],[45,41,33,78,50,11,15,56],[77,29,51,16,24,10,57,12]],c1=n=>l1[zi[n].style].indexOf(n);function gc(n){let[,t]=Ao[zi[n].style];return t+"。"+o1[c1(n)]+"。"}var Hi=n=>document.querySelector(n),sn=Hi("dialog"),ei=Sf(sn,()=>gr(ki)),ki=0,mr=Ze,rn={},h1=[47,79,64,5,8];Hi("#lineup").innerHTML=h1.map((n,t)=>`<button aria-label="${Ze[n].name}" data-f="person" data-id="${n}" style="--i:${t-2}">${Oi(n)}</button>`).join("");var Eo=wf.map(([n])=>n),xc=Ao.map(([n])=>n);function vc(){Hi("#select").innerHTML=_f(rn,`<select aria-label="按喜爱礼物" data-by="gift">${pr(Eo,"喜爱礼物",rn.gift)}</select>
    <select aria-label="按支援类型" data-by="style">${pr(xc,"支援类型",rn.style)}</select>
    <button class="fBtn fSmall" data-f="reset">${Ee("reset",16)} 重置</button>`),Hi("#select input").placeholder="姓名、装备、故事或支援"}function u1(n){let t=zi[n.id];if(rn.gift&&Eo[t.likes]!==rn.gift||rn.style&&xc[t.style]!==rn.style)return!1;let e=rn.q?.trim(),i=e&&[t.title,t.call,t.item,Eo[t.likes],xc[t.style],gc(n.id)].some(s=>s.includes(e));return xf(n,i?{...rn,q:""}:rn)}function f1(n){let t=zi[n],[e]=Ao[t.style];return`<div class="fSpec crewEntry">
   <b>${Ee("gift",17)} ${Eo[t.likes]}<small>最爱 · 好感 +8</small></b>
   <span>《${t.title}》 · ${t.item}</span>
   <b>${Ee("star",17)} ${t.call}<small>${e}</small></b>
   <span>${gc(n)}</span>
  </div>`}function Ro(){mr=Ze.filter(u1),Hi("#total").textContent=mr.length+" 位",Hi("#pages").innerHTML=Ni.map((n,t)=>{let e=mr.filter(i=>i.line===n);return e.length?`<section><h2><i>${Ss(t)}</i>${n}<span></span><small>${e.length} 位</small></h2><div class="fGrid">${e.map(i=>mf(i)).join("")}</div></section>`:""}).join("")||'<p class="fNothing">没找到符合条件的乘客。<button data-f="reset" class="fBtn">显示全部</button></p>'}function gr(n){ei.exit(),ki=n,sn.innerHTML=`<div class="fDialogTop"><strong>乘务档案</strong><button class="fBtn fModel" data-f="model">手办展台</button>${Bi("close","close","关闭")}</div>${gf(Ze[n])}
 <div class="fActions">${Bi("prev","back","上一位")}
 <button class="fBtn fGold" data-f="export">${Ee("exportFile",18)} 保存立绘</button>${Bi("next","arrow","下一位")}</div>`,sn.querySelector(".fQuote").insertAdjacentHTML("afterend",f1(n)),mc(sn,sn.open&&sn.classList.contains("fExpanded")),sn.open||sn.showModal()}function _c(n){let t=vf(ki,mr,n);ei.active()?(ki=t,ei.show(Ze[t])):gr(t)}document.addEventListener("click",n=>{let t=n.target.closest("[data-f]");if(!t)return;let{f:e,id:i}=t.dataset;if(e==="model")return ei.show(Ze[ki]);if(e==="albumBack")return gr(ki);if(e==="cmStep")return _c(+i);if(e.startsWith("cm"))return ei.interact(e,i);e==="person"&&gr(+i),e==="zoom"&&mc(sn,!sn.classList.contains("fExpanded")),(e==="prev"||e==="next")&&_c(e==="prev"?-1:1),e==="close"&&sn.close(),e==="export"&&yf(ki,sn),e==="reset"&&(rn={},vc(),Ro(),scrollTo(0,0)),e==="up"&&scrollTo({top:0,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})});Hi("#select").addEventListener("input",n=>{n.target.matches("input,select")&&(rn[n.target.dataset.by||"q"]=n.target.value,Ro())});document.addEventListener("keydown",n=>{if(sn.open&&(n.code==="ArrowRight"||n.code==="ArrowLeft"))n.preventDefault(),_c(n.code==="ArrowLeft"?-1:1);else if(ei.active()&&!n.ctrlKey&&!n.metaKey&&!n.altKey){let t={KeyC:"compare",KeyA:"left",KeyD:"right",KeyR:"reset",Equal:"in",Minus:"out",NumpadAdd:"in",NumpadSubtract:"out"};Object.hasOwn(t,n.code)&&(n.preventDefault(),ei.interact("cmTurn",t[n.code]))}});vc();Ro();function Tf(){let n=/^#(figure|compare)-(\d{1,2})$/.exec(location.hash);if(!n)return;let t=Ze[Number(n[2])-1];t&&(mr.includes(t)||(rn={},vc(),Ro()),gr(t.id),ei.show(t),n[1]==="compare"&&ei.interact("cmTurn","compare"))}window.addEventListener("hashchange",Tf);Tf();})();

    