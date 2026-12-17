(()=>{var Cc=0,Nl=1,Ic=2;var Oi=1,Pc=2,ys=3,Dn=0,Mt=1,St=2,Bi=0,Ms=1,Ul=2,Fl=3,Ol=4,Lc=5;var zi=100,Dc=101,Nc=102,Uc=103,Fc=104,Oc=200,Bc=201,zc=202,Gc=203,Bl=204,zl=205,kc=206,Vc=207,Hc=208,Wc=209,Xc=210,qc=211,Yc=212,Zc=213,Jc=214,da=0,fa=1,pa=2,ls=3,ma=4,ga=5,_a=6,xa=7,Gl=0,$c=1,Kc=2,Nn=0,kl=1,Vl=2,Hl=3,_r=4,Wl=5,Xl=6,ql=7;var Yl=300,Gi=301,Ss=302,Za=303,Ja=304,cs=1e3,An=1001,va=1002,Pt=1003,Qc=1004;var xr=1005;var Xt=1006,$a=1007;var Zn=1008;var Yt=1009,Zl=1010,Jl=1011,bs=1012,Ka=1013,Sn=1014,un=1015,bn=1016,Qa=1017,ja=1018,ki=1020,$l=35902,Kl=35899,Ql=1021,jl=1022,Tn=1023,qn=1026,Jn=1027,eo=1028,to=1029,Mi=1030,no=1031;var io=1033,vr=33776,yr=33777,Mr=33778,Sr=33779,so=35840,ro=35841,ao=35842,oo=35843,lo=36196,co=37492,ho=37496,uo=37488,fo=37489,br=37490,po=37491,mo=37808,go=37809,_o=37810,xo=37811,vo=37812,yo=37813,Mo=37814,So=37815,bo=37816,To=37817,wo=37818,Ao=37819,Eo=37820,Ro=37821,Co=36492,Io=36494,Po=36495,Lo=36283,Do=36284,Tr=36285,No=36286;var Ws=2300,ya=2301,ha=2302,Tl=2303,wl=2400,Al=2401,El=2402;var jc=3200;var Uo=0,eh=1,$n="",Ht="srgb",Xs="srgb-linear",qs="linear",lt="srgb";var ua=7680;var th=519,nh=512,ih=513,sh=514,e1=515,rh=516,ah=517,t1=518,n1=519,oh=35044,Fo=35048;var i1="300 es",an=2e3,hs=2001;function Su(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function bu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ys(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function lh(){let i=Ys("canvas");return i.style.display="block",i}var Q1={},us=null;function s1(...i){let e="THREE."+i.shift();us?us("log",e,...i):console.log(e,...i)}function ch(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Be(...i){i=ch(i);let e="THREE."+i.shift();if(us)us("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ze(...i){i=ch(i);let e="THREE."+i.shift();if(us)us("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Li(...i){let e=i.join(" ");e in Q1||(Q1[e]=!0,Be(...i))}function hh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var uh={[da]:da,[pa]:_a,[ma]:ma,[ls]:ga,[fa]:fa,[_a]:pa,[xa]:xa,[ga]:ls},Rn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Bt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var jo=Math.PI/180,Ma=180/Math.PI;function Ts(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Bt[i&255]+Bt[i>>8&255]+Bt[i>>16&255]+Bt[i>>24&255]+"-"+Bt[e&255]+Bt[e>>8&255]+"-"+Bt[e>>16&15|64]+Bt[e>>24&255]+"-"+Bt[t&63|128]+Bt[t>>8&255]+"-"+Bt[t>>16&255]+Bt[t>>24&255]+Bt[n&255]+Bt[n>>8&255]+Bt[n>>16&255]+Bt[n>>24&255]).toLowerCase()}function $e(i,e,t){return Math.max(e,Math.min(t,i))}function Tu(i,e){return(i%e+e)%e}function el(i,e,t){return(1-t)*i+t*e}function dh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function r1(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function wu(i,e){if(e.constructor===Float32Array)return i;let t=r1(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Au(i,e){if(e.constructor===Float32Array)return i;let t=r1(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var ie=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],p=n[s+3],d=r[a+0],u=r[a+1],g=r[a+2],v=r[a+3];if(p!==v||l!==d||c!==u||h!==g){let m=l*d+c*u+h*g+p*v;m<0&&(d=-d,u=-u,g=-g,v=-v,m=-m);let f=1-o;if(m<.9995){let y=Math.acos(m),T=Math.sin(y);f=Math.sin(f*y)/T,o=Math.sin(o*y)/T,l=l*f+d*o,c=c*f+u*o,h=h*f+g*o,p=p*f+v*o}else{l=l*f+d*o,c=c*f+u*o,h=h*f+g*o,p=p*f+v*o;let y=1/Math.sqrt(l*l+c*c+h*h+p*p);l*=y,c*=y,h*=y,p*=y}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=p}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],p=r[a],d=r[a+1],u=r[a+2],g=r[a+3];return e[t]=o*g+h*p+l*u-c*d,e[t+1]=l*g+h*d+c*p-o*u,e[t+2]=c*g+h*u+o*d-l*p,e[t+3]=h*g-o*p-l*d-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),p=o(r/2),d=l(n/2),u=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*p+c*u*g,this._y=c*u*p-d*h*g,this._z=c*h*g+d*u*p,this._w=c*h*p-d*u*g;break;case"YXZ":this._x=d*h*p+c*u*g,this._y=c*u*p-d*h*g,this._z=c*h*g-d*u*p,this._w=c*h*p+d*u*g;break;case"ZXY":this._x=d*h*p-c*u*g,this._y=c*u*p+d*h*g,this._z=c*h*g+d*u*p,this._w=c*h*p-d*u*g;break;case"ZYX":this._x=d*h*p-c*u*g,this._y=c*u*p+d*h*g,this._z=c*h*g-d*u*p,this._w=c*h*p+d*u*g;break;case"YZX":this._x=d*h*p+c*u*g,this._y=c*u*p+d*h*g,this._z=c*h*g-d*u*p,this._w=c*h*p-d*u*g;break;case"XZY":this._x=d*h*p-c*u*g,this._y=c*u*p-d*h*g,this._z=c*h*g+d*u*p,this._w=c*h*p+d*u*g;break;default:Be("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],p=t[10],d=n+o+p;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(a-s)*u}else if(n>o&&n>p){let u=2*Math.sqrt(1+n-o-p);this._w=(h-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+c)/u}else if(o>p){let u=2*Math.sqrt(1+o-n-p);this._w=(r-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+p-n-o);this._w=(a-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($e(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(j1.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(j1.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),p=2*(r*n-a*t);return this.x=t+l*c+a*p-o*h,this.y=n+l*h+o*c-r*p,this.z=s+l*p+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return tl.copy(this).projectOnVector(e),this.sub(tl)}reflect(e){return this.sub(tl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},tl=new D,j1=new Qt,ke=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],p=n[7],d=n[2],u=n[5],g=n[8],v=s[0],m=s[3],f=s[6],y=s[1],T=s[4],x=s[7],w=s[2],A=s[5],_=s[8];return r[0]=a*v+o*y+l*w,r[3]=a*m+o*T+l*A,r[6]=a*f+o*x+l*_,r[1]=c*v+h*y+p*w,r[4]=c*m+h*T+p*A,r[7]=c*f+h*x+p*_,r[2]=d*v+u*y+g*w,r[5]=d*m+u*T+g*A,r[8]=d*f+u*x+g*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],p=h*a-o*c,d=o*l-h*r,u=c*r-a*l,g=t*p+n*d+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=p*v,e[1]=(s*c-h*n)*v,e[2]=(o*n-s*a)*v,e[3]=d*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=u*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Li("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(nl.makeScale(e,t)),this}rotate(e){return Li("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(nl.makeRotation(-e)),this}translate(e,t){return Li("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(nl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},nl=new ke,ec=new ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),tc=new ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Eu(){let i={enabled:!0,workingColorSpace:Xs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===lt&&(s.r=Xn(s.r),s.g=Xn(s.g),s.b=Xn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===lt&&(s.r=os(s.r),s.g=os(s.g),s.b=os(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===$n?qs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Xs]:{primaries:e,whitePoint:n,transfer:qs,toXYZ:ec,fromXYZ:tc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ht},outputColorSpaceConfig:{drawingBufferColorSpace:Ht}},[Ht]:{primaries:e,whitePoint:n,transfer:lt,toXYZ:ec,fromXYZ:tc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ht}}}),i}var it=Eu();function Xn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function os(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Yi,Sa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Yi===void 0&&(Yi=Ys("canvas")),Yi.width=e.width,Yi.height=e.height;let s=Yi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Yi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ys("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Xn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Xn(t[n]/255)*255):t[n]=Xn(t[n]);return{data:t,width:e.width,height:e.height}}else return Be("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ru=0,ds=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ru++}),this.uuid=Ts(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(il(s[a].image)):r.push(il(s[a]))}else r=il(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function il(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Sa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Be("Texture: Unable to serialize Texture."),{})}var Cu=0,sl=new D,qt=class i extends Rn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=An,s=An,r=Xt,a=Zn,o=Tn,l=Yt,c=i.DEFAULT_ANISOTROPY,h=$n){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cu++}),this.uuid=Ts(),this.name="",this.source=new ds(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ke,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(sl).x}get height(){return this.source.getSize(sl).y}get depth(){return this.source.getSize(sl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Be(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Be(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Yl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case cs:e.x=e.x-Math.floor(e.x);break;case An:e.x=e.x<0?0:1;break;case va:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case cs:e.y=e.y-Math.floor(e.y);break;case An:e.y=e.y<0?0:1;break;case va:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};qt.DEFAULT_IMAGE=null;qt.DEFAULT_MAPPING=Yl;qt.DEFAULT_ANISOTROPY=1;var gt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],p=l[8],d=l[1],u=l[5],g=l[9],v=l[2],m=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(p-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(p+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+u+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,x=(u+1)/2,w=(f+1)/2,A=(h+d)/4,_=(p+v)/4,S=(g+m)/4;return T>x&&T>w?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=A/n,r=_/n):x>w?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=A/s,r=S/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=_/r,s=S/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(p-v)*(p-v)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(p-v)/y,this.z=(d-h)/y,this.w=Math.acos((c+u+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this.w=$e(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this.w=$e(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ba=class extends Rn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new qt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Xt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ds(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},jt=class extends ba{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Zs=class extends qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ta=class extends qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ht=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,h,p,d,u,g,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,p,d,u,g,v,m)}set(e,t,n,s,r,a,o,l,c,h,p,d,u,g,v,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=p,f[14]=d,f[3]=u,f[7]=g,f[11]=v,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Zi.setFromMatrixColumn(e,0).length(),r=1/Zi.setFromMatrixColumn(e,1).length(),a=1/Zi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){let d=a*h,u=a*p,g=o*h,v=o*p;t[0]=l*h,t[4]=-l*p,t[8]=c,t[1]=u+g*c,t[5]=d-v*c,t[9]=-o*l,t[2]=v-d*c,t[6]=g+u*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,u=l*p,g=c*h,v=c*p;t[0]=d+v*o,t[4]=g*o-u,t[8]=a*c,t[1]=a*p,t[5]=a*h,t[9]=-o,t[2]=u*o-g,t[6]=v+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,u=l*p,g=c*h,v=c*p;t[0]=d-v*o,t[4]=-a*p,t[8]=g+u*o,t[1]=u+g*o,t[5]=a*h,t[9]=v-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,u=a*p,g=o*h,v=o*p;t[0]=l*h,t[4]=g*c-u,t[8]=d*c+v,t[1]=l*p,t[5]=v*c+d,t[9]=u*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,u=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=v-d*p,t[8]=g*p+u,t[1]=p,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=u*p+g,t[10]=d-v*p}else if(e.order==="XZY"){let d=a*l,u=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=-p,t[8]=c*h,t[1]=d*p+v,t[5]=a*h,t[9]=u*p-g,t[2]=g*p-u,t[6]=o*h,t[10]=v*p+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Iu,e,Pu)}lookAt(e,t,n){let s=this.elements;return $t.subVectors(e,t),$t.lengthSq()===0&&($t.z=1),$t.normalize(),ri.crossVectors(n,$t),ri.lengthSq()===0&&(Math.abs(n.z)===1?$t.x+=1e-4:$t.z+=1e-4,$t.normalize(),ri.crossVectors(n,$t)),ri.normalize(),kr.crossVectors($t,ri),s[0]=ri.x,s[4]=kr.x,s[8]=$t.x,s[1]=ri.y,s[5]=kr.y,s[9]=$t.y,s[2]=ri.z,s[6]=kr.z,s[10]=$t.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],p=n[5],d=n[9],u=n[13],g=n[2],v=n[6],m=n[10],f=n[14],y=n[3],T=n[7],x=n[11],w=n[15],A=s[0],_=s[4],S=s[8],I=s[12],C=s[1],L=s[5],O=s[9],H=s[13],E=s[2],F=s[6],z=s[10],B=s[14],ee=s[3],G=s[7],Z=s[11],Q=s[15];return r[0]=a*A+o*C+l*E+c*ee,r[4]=a*_+o*L+l*F+c*G,r[8]=a*S+o*O+l*z+c*Z,r[12]=a*I+o*H+l*B+c*Q,r[1]=h*A+p*C+d*E+u*ee,r[5]=h*_+p*L+d*F+u*G,r[9]=h*S+p*O+d*z+u*Z,r[13]=h*I+p*H+d*B+u*Q,r[2]=g*A+v*C+m*E+f*ee,r[6]=g*_+v*L+m*F+f*G,r[10]=g*S+v*O+m*z+f*Z,r[14]=g*I+v*H+m*B+f*Q,r[3]=y*A+T*C+x*E+w*ee,r[7]=y*_+T*L+x*F+w*G,r[11]=y*S+T*O+x*z+w*Z,r[15]=y*I+T*H+x*B+w*Q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],p=e[6],d=e[10],u=e[14],g=e[3],v=e[7],m=e[11],f=e[15],y=l*u-c*d,T=o*u-c*p,x=o*d-l*p,w=a*u-c*h,A=a*d-l*h,_=a*p-o*h;return t*(v*y-m*T+f*x)-n*(g*y-m*w+f*A)+s*(g*T-v*w+f*_)-r*(g*x-v*A+m*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],p=e[9],d=e[10],u=e[11],g=e[12],v=e[13],m=e[14],f=e[15],y=t*o-n*a,T=t*l-s*a,x=t*c-r*a,w=n*l-s*o,A=n*c-r*o,_=s*c-r*l,S=h*v-p*g,I=h*m-d*g,C=h*f-u*g,L=p*m-d*v,O=p*f-u*v,H=d*f-u*m,E=y*H-T*O+x*L+w*C-A*I+_*S;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/E;return e[0]=(o*H-l*O+c*L)*F,e[1]=(s*O-n*H-r*L)*F,e[2]=(v*_-m*A+f*w)*F,e[3]=(d*A-p*_-u*w)*F,e[4]=(l*C-a*H-c*I)*F,e[5]=(t*H-s*C+r*I)*F,e[6]=(m*x-g*_-f*T)*F,e[7]=(h*_-d*x+u*T)*F,e[8]=(a*O-o*C+c*S)*F,e[9]=(n*C-t*O-r*S)*F,e[10]=(g*A-v*x+f*y)*F,e[11]=(p*x-h*A-u*y)*F,e[12]=(o*I-a*L-l*S)*F,e[13]=(t*L-n*I+s*S)*F,e[14]=(v*T-g*w-m*y)*F,e[15]=(h*w-p*T+d*y)*F,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,p=o+o,d=r*c,u=r*h,g=r*p,v=a*h,m=a*p,f=o*p,y=l*c,T=l*h,x=l*p,w=n.x,A=n.y,_=n.z;return s[0]=(1-(v+f))*w,s[1]=(u+x)*w,s[2]=(g-T)*w,s[3]=0,s[4]=(u-x)*A,s[5]=(1-(d+f))*A,s[6]=(m+y)*A,s[7]=0,s[8]=(g+T)*_,s[9]=(m-y)*_,s[10]=(1-(d+v))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Zi.set(s[0],s[1],s[2]).length(),o=Zi.set(s[4],s[5],s[6]).length(),l=Zi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),gn.copy(this);let c=1/a,h=1/o,p=1/l;return gn.elements[0]*=c,gn.elements[1]*=c,gn.elements[2]*=c,gn.elements[4]*=h,gn.elements[5]*=h,gn.elements[6]*=h,gn.elements[8]*=p,gn.elements[9]*=p,gn.elements[10]*=p,t.setFromRotationMatrix(gn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=an,l=!1){let c=this.elements,h=2*r/(t-e),p=2*r/(n-s),d=(t+e)/(t-e),u=(n+s)/(n-s),g,v;if(l)g=r/(a-r),v=a*r/(a-r);else if(o===an)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===hs)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=p,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=an,l=!1){let c=this.elements,h=2/(t-e),p=2/(n-s),d=-(t+e)/(t-e),u=-(n+s)/(n-s),g,v;if(l)g=1/(a-r),v=a/(a-r);else if(o===an)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===hs)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=p,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Zi=new D,gn=new ht,Iu=new D(0,0,0),Pu=new D(1,1,1),ri=new D,kr=new D,$t=new D,nc=new ht,ic=new Qt,yn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],p=s[2],d=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin($e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin($e(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$e(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin($e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-$e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:Be("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return nc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(nc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ic.setFromEuler(this),this.setFromQuaternion(ic,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yn.DEFAULT_ORDER="XYZ";var Js=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Lu=0,sc=new D,Ji=new Qt,Gn=new ht,Vr=new D,Us=new D,Du=new D,Nu=new Qt,rc=new D(1,0,0),ac=new D(0,1,0),oc=new D(0,0,1),lc={type:"added"},Uu={type:"removed"},$i={type:"childadded",child:null},rl={type:"childremoved",child:null},Nt=class i extends Rn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Lu++}),this.uuid=Ts(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new yn,n=new Qt,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ht},normalMatrix:{value:new ke}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Js,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ji.setFromAxisAngle(e,t),this.quaternion.multiply(Ji),this}rotateOnWorldAxis(e,t){return Ji.setFromAxisAngle(e,t),this.quaternion.premultiply(Ji),this}rotateX(e){return this.rotateOnAxis(rc,e)}rotateY(e){return this.rotateOnAxis(ac,e)}rotateZ(e){return this.rotateOnAxis(oc,e)}translateOnAxis(e,t){return sc.copy(e).applyQuaternion(this.quaternion),this.position.add(sc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(rc,e)}translateY(e){return this.translateOnAxis(ac,e)}translateZ(e){return this.translateOnAxis(oc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Gn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Vr.copy(e):Vr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gn.lookAt(Us,Vr,this.up):Gn.lookAt(Vr,Us,this.up),this.quaternion.setFromRotationMatrix(Gn),s&&(Gn.extractRotation(s.matrixWorld),Ji.setFromRotationMatrix(Gn),this.quaternion.premultiply(Ji.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(lc),$i.child=e,this.dispatchEvent($i),$i.child=null):ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Uu),rl.child=e,this.dispatchEvent(rl),rl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Gn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Gn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Gn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(lc),$i.child=e,this.dispatchEvent($i),$i.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,e,Du),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,Nu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let p=l[c];r(e.shapes,p)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),p=a(e.shapes),d=a(e.skeletons),u=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),p.length>0&&(n.shapes=p),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Nt.DEFAULT_UP=new D(0,1,0);Nt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Nt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var rt=class extends Nt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Fu={type:"move"},fs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new rt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new rt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new rt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),f=this._getHandJoint(c,v);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],d=h.position.distanceTo(p.position),u=.02,g=.005;c.inputState.pinching&&d>u+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=u-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Fu)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new rt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},fh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ai={h:0,s:0,l:0},Hr={h:0,s:0,l:0};function al(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var He=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=it.workingColorSpace){return this.r=e,this.g=t,this.b=n,it.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=it.workingColorSpace){if(e=Tu(e,1),t=$e(t,0,1),n=$e(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=al(a,r,e+1/3),this.g=al(a,r,e),this.b=al(a,r,e-1/3)}return it.colorSpaceToWorking(this,s),this}setStyle(e,t=Ht){function n(r){r!==void 0&&parseFloat(r)<1&&Be("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Be("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Be("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ht){let n=fh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Be("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xn(e.r),this.g=Xn(e.g),this.b=Xn(e.b),this}copyLinearToSRGB(e){return this.r=os(e.r),this.g=os(e.g),this.b=os(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ht){return it.workingToColorSpace(zt.copy(this),e),Math.round($e(zt.r*255,0,255))*65536+Math.round($e(zt.g*255,0,255))*256+Math.round($e(zt.b*255,0,255))}getHexString(e=Ht){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(zt.copy(this),t);let n=zt.r,s=zt.g,r=zt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let p=a-o;switch(c=h<=.5?p/(a+o):p/(2-a-o),a){case n:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-n)/p+2;break;case r:l=(n-s)/p+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(zt.copy(this),t),e.r=zt.r,e.g=zt.g,e.b=zt.b,e}getStyle(e=Ht){it.workingToColorSpace(zt.copy(this),e);let t=zt.r,n=zt.g,s=zt.b;return e!==Ht?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ai),this.setHSL(ai.h+e,ai.s+t,ai.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ai),e.getHSL(Hr);let n=el(ai.h,Hr.h,t),s=el(ai.s,Hr.s,t),r=el(ai.l,Hr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},zt=new He;He.NAMES=fh;var Di=class extends Nt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yn,this.environmentIntensity=1,this.environmentRotation=new yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},_n=new D,kn=new D,ol=new D,Vn=new D,Ki=new D,Qi=new D,cc=new D,ll=new D,cl=new D,hl=new D,ul=new gt,dl=new gt,fl=new gt,hi=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),_n.subVectors(e,t),s.cross(_n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){_n.subVectors(s,t),kn.subVectors(n,t),ol.subVectors(e,t);let a=_n.dot(_n),o=_n.dot(kn),l=_n.dot(ol),c=kn.dot(kn),h=kn.dot(ol),p=a*c-o*o;if(p===0)return r.set(0,0,0),null;let d=1/p,u=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-u-g,g,u)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Vn)===null?!1:Vn.x>=0&&Vn.y>=0&&Vn.x+Vn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Vn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Vn.x),l.addScaledVector(a,Vn.y),l.addScaledVector(o,Vn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return ul.setScalar(0),dl.setScalar(0),fl.setScalar(0),ul.fromBufferAttribute(e,t),dl.fromBufferAttribute(e,n),fl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ul,r.x),a.addScaledVector(dl,r.y),a.addScaledVector(fl,r.z),a}static isFrontFacing(e,t,n,s){return _n.subVectors(n,t),kn.subVectors(e,t),_n.cross(kn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _n.subVectors(this.c,this.b),kn.subVectors(this.a,this.b),_n.cross(kn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Ki.subVectors(s,n),Qi.subVectors(r,n),ll.subVectors(e,n);let l=Ki.dot(ll),c=Qi.dot(ll);if(l<=0&&c<=0)return t.copy(n);cl.subVectors(e,s);let h=Ki.dot(cl),p=Qi.dot(cl);if(h>=0&&p<=h)return t.copy(s);let d=l*p-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(Ki,a);hl.subVectors(e,r);let u=Ki.dot(hl),g=Qi.dot(hl);if(g>=0&&u<=g)return t.copy(r);let v=u*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Qi,o);let m=h*g-u*p;if(m<=0&&p-h>=0&&u-g>=0)return cc.subVectors(r,s),o=(p-h)/(p-h+(u-g)),t.copy(s).addScaledVector(cc,o);let f=1/(m+v+d);return a=v*f,o=d*f,t.copy(n).addScaledVector(Ki,a).addScaledVector(Qi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Cn=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(xn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(xn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=xn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,xn):xn.fromBufferAttribute(r,a),xn.applyMatrix4(e.matrixWorld),this.expandByPoint(xn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Wr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Wr.copy(n.boundingBox)),Wr.applyMatrix4(e.matrixWorld),this.union(Wr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,xn),xn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Fs),Xr.subVectors(this.max,Fs),ji.subVectors(e.a,Fs),es.subVectors(e.b,Fs),ts.subVectors(e.c,Fs),oi.subVectors(es,ji),li.subVectors(ts,es),Ri.subVectors(ji,ts);let t=[0,-oi.z,oi.y,0,-li.z,li.y,0,-Ri.z,Ri.y,oi.z,0,-oi.x,li.z,0,-li.x,Ri.z,0,-Ri.x,-oi.y,oi.x,0,-li.y,li.x,0,-Ri.y,Ri.x,0];return!pl(t,ji,es,ts,Xr)||(t=[1,0,0,0,1,0,0,0,1],!pl(t,ji,es,ts,Xr))?!1:(qr.crossVectors(oi,li),t=[qr.x,qr.y,qr.z],pl(t,ji,es,ts,Xr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Hn=[new D,new D,new D,new D,new D,new D,new D,new D],xn=new D,Wr=new Cn,ji=new D,es=new D,ts=new D,oi=new D,li=new D,Ri=new D,Fs=new D,Xr=new D,qr=new D,Ci=new D;function pl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ci.fromArray(i,r);let o=s.x*Math.abs(Ci.x)+s.y*Math.abs(Ci.y)+s.z*Math.abs(Ci.z),l=e.dot(Ci),c=t.dot(Ci),h=n.dot(Ci);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var wt=new D,Yr=new ie,Ou=0,Dt=class extends Rn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ou++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=oh,this.updateRanges=[],this.gpuType=un,this.version=0,this._normalizationScale=e!==void 0?r1(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Yr.fromBufferAttribute(this,t),Yr.applyMatrix3(e),this.setXY(t,Yr.x,Yr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix3(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix4(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyNormalMatrix(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.transformDirection(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):wu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Au(e,this.array)}};var $s=class extends Dt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ks=class extends Dt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Xe=class extends Dt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Bu=new Cn,Os=new D,ml=new D,ui=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Bu.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Os.subVectors(e,this.center);let t=Os.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Os,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ml.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Os.copy(e.center).add(ml)),this.expandByPoint(Os.copy(e.center).sub(ml))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},zu=0,rn=new ht,gl=new Nt,ns=new D,Kt=new Cn,Bs=new Cn,It=new D,_t=class i extends Rn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zu++}),this.uuid=Ts(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Su(e)?Ks:$s)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ke().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return rn.makeRotationFromQuaternion(e),this.applyMatrix4(rn),this}rotateX(e){return rn.makeRotationX(e),this.applyMatrix4(rn),this}rotateY(e){return rn.makeRotationY(e),this.applyMatrix4(rn),this}rotateZ(e){return rn.makeRotationZ(e),this.applyMatrix4(rn),this}translate(e,t,n){return rn.makeTranslation(e,t,n),this.applyMatrix4(rn),this}scale(e,t,n){return rn.makeScale(e,t,n),this.applyMatrix4(rn),this}lookAt(e){return gl.lookAt(e),gl.updateMatrix(),this.applyMatrix4(gl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ns).negate(),this.translate(ns.x,ns.y,ns.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Xe(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Be("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Kt.setFromBufferAttribute(r),this.morphTargetsRelative?(It.addVectors(this.boundingBox.min,Kt.min),this.boundingBox.expandByPoint(It),It.addVectors(this.boundingBox.max,Kt.max),this.boundingBox.expandByPoint(It)):(this.boundingBox.expandByPoint(Kt.min),this.boundingBox.expandByPoint(Kt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ui);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(Kt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Bs.setFromBufferAttribute(o),this.morphTargetsRelative?(It.addVectors(Kt.min,Bs.min),Kt.expandByPoint(It),It.addVectors(Kt.max,Bs.max),Kt.expandByPoint(It)):(Kt.expandByPoint(Bs.min),Kt.expandByPoint(Bs.max))}Kt.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)It.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(It));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)It.fromBufferAttribute(o,c),l&&(ns.fromBufferAttribute(e,c),It.add(ns)),s=Math.max(s,n.distanceToSquared(It))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Dt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new D,l[I]=new D;let h=new D,p=new D,d=new D,u=new ie,g=new ie,v=new ie,m=new D,f=new D;function y(I,C,L){c[I]=c[C]=c[L]=1,h.fromBufferAttribute(n,I),p.fromBufferAttribute(n,C),d.fromBufferAttribute(n,L),u.fromBufferAttribute(r,I),g.fromBufferAttribute(r,C),v.fromBufferAttribute(r,L),p.sub(h),d.sub(h),g.sub(u),v.sub(u);let O=1/(g.x*v.y-v.x*g.y);isFinite(O)&&(m.copy(p).multiplyScalar(v.y).addScaledVector(d,-g.y).multiplyScalar(O),f.copy(d).multiplyScalar(g.x).addScaledVector(p,-v.x).multiplyScalar(O),o[I].add(m),o[C].add(m),o[L].add(m),l[I].add(f),l[C].add(f),l[L].add(f))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let I=0,C=T.length;I<C;++I){let L=T[I],O=L.start,H=L.count;for(let E=O,F=O+H;E<F;E+=3)y(e.getX(E+0),e.getX(E+1),e.getX(E+2))}let x=new D,w=new D,A=new D,_=new D;function S(I){A.fromBufferAttribute(s,I),_.copy(A);let C=o[I];x.copy(C),x.sub(A.multiplyScalar(A.dot(C))).normalize(),w.crossVectors(_,C);let O=w.dot(l[I])<0?-1:1;a.setXYZW(I,x.x,x.y,x.z,O)}for(let I=0,C=n.count;I<C;++I)c[I]&&S(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Dt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,p=new D;if(e)for(let d=0,u=e.count;d<u;d+=3){let g=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,u=t.count;d<u;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)It.fromBufferAttribute(e,t),It.normalize(),e.setXYZ(t,It.x,It.y,It.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,p=o.normalized,d=new c.constructor(l.length*h),u=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?u=l[v]*o.data.stride+o.offset:u=l[v]*h;for(let f=0;f<h;f++)d[g++]=c[u++]}return new Dt(d,h,p)}if(this.index===null)return Be("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,p=c.length;h<p;h++){let d=c[h],u=e(d,n);l.push(u)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let p=0,d=c.length;p<d;p++){let u=c[p];h.push(u.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],p=r[c];for(let d=0,u=p.length;d<u;d++)h.push(p[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var _l=new D,Gu=new D,ku=new ke,vn=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=_l.subVectors(n,t).cross(Gu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(_l),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ku.getNormalMatrix(e),s=this.coplanarPoint(_l).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Vu=0,di=class extends Rn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vu++}),this.uuid=Ts(),this.name="",this.type="Material",this.blending=Ms,this.side=Dn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bl,this.blendDst=zl,this.blendEquation=zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=ls,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=th,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ua,this.stencilZFail=ua,this.stencilZPass=ua,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Be(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Be(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new He().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new vn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ie().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ie().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Wn=new D,xl=new D,Zr=new D,Jr=new D,wa=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Wn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Wn.copy(this.origin).addScaledVector(this.direction,t),Wn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){xl.copy(e).add(t).multiplyScalar(.5),Zr.copy(t).sub(e).normalize(),Jr.copy(this.origin).sub(xl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Zr),o=Jr.dot(this.direction),l=-Jr.dot(Zr),c=Jr.lengthSq(),h=Math.abs(1-a*a),p,d,u,g;if(h>0)if(p=a*l-o,d=a*o-l,g=r*h,p>=0)if(d>=-g)if(d<=g){let v=1/h;p*=v,d*=v,u=p*(p+a*d+2*o)+d*(a*p+d+2*l)+c}else d=r,p=Math.max(0,-(a*d+o)),u=-p*p+d*(d+2*l)+c;else d=-r,p=Math.max(0,-(a*d+o)),u=-p*p+d*(d+2*l)+c;else d<=-g?(p=Math.max(0,-(-a*r+o)),d=p>0?-r:Math.min(Math.max(-r,-l),r),u=-p*p+d*(d+2*l)+c):d<=g?(p=0,d=Math.min(Math.max(-r,-l),r),u=d*(d+2*l)+c):(p=Math.max(0,-(a*r+o)),d=p>0?r:Math.min(Math.max(-r,-l),r),u=-p*p+d*(d+2*l)+c);else d=a>0?-r:r,p=Math.max(0,-(a*d+o)),u=-p*p+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(xl).addScaledVector(Zr,d),u}intersectSphere(e,t){if(e.radius<0)return null;Wn.subVectors(e.center,this.origin);let n=Wn.dot(this.direction),s=Wn.dot(Wn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(e.min.z-d.z)*p,l=(e.max.z-d.z)*p):(o=(e.max.z-d.z)*p,l=(e.min.z-d.z)*p),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Wn)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,p=e.x-a.x,d=e.y-a.y,u=e.z-a.z,g=t.x-a.x,v=t.y-a.y,m=t.z-a.z,f=n.x-a.x,y=n.y-a.y,T=n.z-a.z,x=Math.abs(l),w=Math.abs(c),A=Math.abs(h),_,S,I,C,L,O,H,E,F,z,B,ee;if(x>=w&&x>=A?(I=l,O=p,F=g,ee=f,l>=0?(_=c,S=h,C=d,L=u,H=v,E=m,z=y,B=T):(_=h,S=c,C=u,L=d,H=m,E=v,z=T,B=y)):w>=A?(I=c,O=d,F=v,ee=y,c>=0?(_=h,S=l,C=u,L=p,H=m,E=g,z=T,B=f):(_=l,S=h,C=p,L=u,H=g,E=m,z=f,B=T)):(I=h,O=u,F=m,ee=T,h>=0?(_=l,S=c,C=p,L=d,H=g,E=v,z=f,B=y):(_=c,S=l,C=d,L=p,H=v,E=g,z=y,B=f)),I===0)return null;let G=_/I,Z=S/I,Q=1/I,xe=C-G*O,Te=L-Z*O,q=H-G*F,_e=E-Z*F,we=z-G*ee,Ne=B-Z*ee,ve=we*_e-Ne*q,Ue=xe*Ne-Te*we,pt=q*Te-_e*xe;if(s){if(ve<0||Ue<0||pt<0)return null}else if((ve<0||Ue<0||pt<0)&&(ve>0||Ue>0||pt>0))return null;let Oe=ve+Ue+pt;if(Oe===0)return null;let Je=Q*(ve*O+Ue*F+pt*ee);return(Oe>0?Je<0:Je>0)?null:this.at(Je/Oe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ps=class extends di{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=Gl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},hc=new ht,Ii=new wa,$r=new ui,uc=new D,Kr=new D,Qr=new D,jr=new D,vl=new D,ea=new D,dc=new D,ta=new D,Ie=class extends Nt{constructor(e=new _t,t=new ps){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){ea.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],p=r[l];h!==0&&(vl.fromBufferAttribute(p,e),a?ea.addScaledVector(vl,h):ea.addScaledVector(vl.sub(t),h))}t.add(ea)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$r.copy(n.boundingSphere),$r.applyMatrix4(r),Ii.copy(e.ray).recast(e.near),!($r.containsPoint(Ii.origin)===!1&&(Ii.intersectSphere($r,uc)===null||Ii.origin.distanceToSquared(uc)>(e.far-e.near)**2))&&(hc.copy(r).invert(),Ii.copy(e.ray).applyMatrix4(hc),!(n.boundingBox!==null&&Ii.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ii)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,d=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let m=d[g],f=a[m.materialIndex],y=Math.max(m.start,u.start),T=Math.min(o.count,Math.min(m.start+m.count,u.start+u.count));for(let x=y,w=T;x<w;x+=3){let A=o.getX(x),_=o.getX(x+1),S=o.getX(x+2);s=na(this,f,e,n,c,h,p,A,_,S),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,u.start),v=Math.min(o.count,u.start+u.count);for(let m=g,f=v;m<f;m+=3){let y=o.getX(m),T=o.getX(m+1),x=o.getX(m+2);s=na(this,a,e,n,c,h,p,y,T,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let m=d[g],f=a[m.materialIndex],y=Math.max(m.start,u.start),T=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let x=y,w=T;x<w;x+=3){let A=x,_=x+1,S=x+2;s=na(this,f,e,n,c,h,p,A,_,S),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,u.start),v=Math.min(l.count,u.start+u.count);for(let m=g,f=v;m<f;m+=3){let y=m,T=m+1,x=m+2;s=na(this,a,e,n,c,h,p,y,T,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Hu(i,e,t,n,s,r,a,o){let l;if(e.side===Mt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Dn,o),l===null)return null;ta.copy(o),ta.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ta);return c<t.near||c>t.far?null:{distance:c,point:ta.clone(),object:i}}function na(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Kr),i.getVertexPosition(l,Qr),i.getVertexPosition(c,jr);let h=Hu(i,e,t,n,Kr,Qr,jr,dc);if(h){let p=new D;hi.getBarycoord(dc,Kr,Qr,jr,p),s&&(h.uv=hi.getInterpolatedAttribute(s,o,l,c,p,new ie)),r&&(h.uv1=hi.getInterpolatedAttribute(r,o,l,c,p,new ie)),a&&(h.normal=hi.getInterpolatedAttribute(a,o,l,c,p,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new D,materialIndex:0};hi.getNormal(Kr,Qr,jr,d.normal),h.face=d,h.barycoord=p}return h}var Qs=class extends qt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Pt,h=Pt,p,d){super(null,a,o,l,c,h,s,r,p,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ms=class extends Dt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},is=new ht,fc=new ht,ia=[],pc=new Cn,Wu=new ht,zs=new Ie,Gs=new ui,js=class extends Ie{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ms(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Wu)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Cn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,is),pc.copy(e.boundingBox).applyMatrix4(is),this.boundingBox.union(pc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ui),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,is),Gs.copy(e.boundingSphere).applyMatrix4(is),this.boundingSphere.union(Gs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(zs.geometry=this.geometry,zs.material=this.material,zs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gs.copy(this.boundingSphere),Gs.applyMatrix4(n),e.ray.intersectsSphere(Gs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,is),fc.multiplyMatrices(n,is),zs.matrixWorld=fc,zs.raycast(e,ia);for(let a=0,o=ia.length;a<o;a++){let l=ia[a];l.instanceId=r,l.object=this,t.push(l)}ia.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ms(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Qs(new Float32Array(s*this.count),s,this.count,eo,un));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Pi=new ui,Xu=new ie(.5,.5),sa=new D,fi=class{constructor(e=new vn,t=new vn,n=new vn,s=new vn,r=new vn,a=new vn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=an,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],p=r[5],d=r[6],u=r[7],g=r[8],v=r[9],m=r[10],f=r[11],y=r[12],T=r[13],x=r[14],w=r[15];if(s[0].setComponents(c-a,u-h,f-g,w-y).normalize(),s[1].setComponents(c+a,u+h,f+g,w+y).normalize(),s[2].setComponents(c+o,u+p,f+v,w+T).normalize(),s[3].setComponents(c-o,u-p,f-v,w-T).normalize(),n)s[4].setComponents(l,d,m,x).normalize(),s[5].setComponents(c-l,u-d,f-m,w-x).normalize();else if(s[4].setComponents(c-l,u-d,f-m,w-x).normalize(),t===an)s[5].setComponents(c+l,u+d,f+m,w+x).normalize();else if(t===hs)s[5].setComponents(l,d,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Pi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Pi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Pi)}intersectsSprite(e){Pi.center.set(0,0,0);let t=Xu.distanceTo(e.center);return Pi.radius=.7071067811865476+t,Pi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Pi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(sa.x=s.normal.x>0?e.max.x:e.min.x,sa.y=s.normal.y>0?e.max.y:e.min.y,sa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(sa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},mc=new ht,Aa=class i{constructor(){this.coordinateSystem=an,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];mc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new fi),n[s].setFromProjectionMatrix(mc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new fi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var er=class extends qt{constructor(e=[],t=Gi,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ni=class extends qt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Yn=class extends qt{constructor(e,t,n=Sn,s,r,a,o=Pt,l=Pt,c,h=qn,p=1){if(h!==qn&&h!==Jn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:p};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ds(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},tr=class extends Yn{constructor(e,t=Sn,n=Gi,s,r,a=Pt,o=Pt,l,c=qn){let h={width:e,height:e,depth:1},p=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},nr=class extends qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},en=class i extends _t{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],p=[],d=0,u=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Xe(c,3)),this.setAttribute("normal",new Xe(h,3)),this.setAttribute("uv",new Xe(p,2));function g(v,m,f,y,T,x,w,A,_,S,I){let C=x/_,L=w/S,O=x/2,H=w/2,E=A/2,F=_+1,z=S+1,B=0,ee=0,G=new D;for(let Z=0;Z<z;Z++){let Q=Z*L-H;for(let xe=0;xe<F;xe++){let Te=xe*C-O;G[v]=Te*y,G[m]=Q*T,G[f]=E,c.push(G.x,G.y,G.z),G[v]=0,G[m]=0,G[f]=A>0?1:-1,h.push(G.x,G.y,G.z),p.push(xe/_),p.push(1-Z/S),B+=1}}for(let Z=0;Z<S;Z++)for(let Q=0;Q<_;Q++){let xe=d+Q+F*Z,Te=d+Q+F*(Z+1),q=d+(Q+1)+F*(Z+1),_e=d+(Q+1)+F*Z;l.push(xe,Te,_e),l.push(Te,q,_e),ee+=6}o.addGroup(u,ee,I),u+=ee,d+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var In=class i extends _t{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new D,h=new ie;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let p=0,d=3;p<=t;p++,d+=3){let u=n+p/t*s;c.x=e*Math.cos(u),c.y=e*Math.sin(u),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let p=1;p<=t;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new Xe(a,3)),this.setAttribute("normal",new Xe(o,3)),this.setAttribute("uv",new Xe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Mn=class i extends _t{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],p=[],d=[],u=[],g=0,v=[],m=n/2,f=0;y(),a===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new Xe(p,3)),this.setAttribute("normal",new Xe(d,3)),this.setAttribute("uv",new Xe(u,2));function y(){let x=new D,w=new D,A=0,_=(t-e)/n;for(let S=0;S<=r;S++){let I=[],C=S/r,L=C*(t-e)+e;for(let O=0;O<=s;O++){let H=O/s,E=H*l+o,F=Math.sin(E),z=Math.cos(E);w.x=L*F,w.y=-C*n+m,w.z=L*z,p.push(w.x,w.y,w.z),x.set(F,_,z).normalize(),d.push(x.x,x.y,x.z),u.push(H,1-C),I.push(g++)}v.push(I)}for(let S=0;S<s;S++)for(let I=0;I<r;I++){let C=v[I][S],L=v[I+1][S],O=v[I+1][S+1],H=v[I][S+1];(e>0||I!==0)&&(h.push(C,L,H),A+=3),(t>0||I!==r-1)&&(h.push(L,O,H),A+=3)}c.addGroup(f,A,0),f+=A}function T(x){let w=g,A=new ie,_=new D,S=0,I=x===!0?e:t,C=x===!0?1:-1;for(let O=1;O<=s;O++)p.push(0,m*C,0),d.push(0,C,0),u.push(.5,.5),g++;let L=g;for(let O=0;O<=s;O++){let E=O/s*l+o,F=Math.cos(E),z=Math.sin(E);_.x=I*z,_.y=m*C,_.z=I*F,p.push(_.x,_.y,_.z),d.push(0,C,0),A.x=F*.5+.5,A.y=z*.5*C+.5,u.push(A.x,A.y),g++}for(let O=0;O<s;O++){let H=w+O,E=L+O;x===!0?h.push(E,E+1,H):h.push(E+1,E,H),S+=3}c.addGroup(f,S,x===!0?1:2),f+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var tn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Be("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,u=(a-h)/d;return(s+u)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ie:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new D,s=[],r=[],a=[],o=new D,l=new ht;for(let u=0;u<=e;u++){let g=u/e;s[u]=this.getTangentAt(g,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),p=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),p<=c&&(c=p,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=e;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos($e(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,g))}a[u].crossVectors(s[u],r[u])}if(t===!0){let u=Math.acos($e(r[0].dot(r[e]),-1,1));u/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(u=-u);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],u*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},gs=class extends tn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ie){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),p=Math.sin(this.aRotation),d=l-this.aX,u=c-this.aY;l=d*h-u*p+this.aX,c=d*p+u*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ea=class extends gs{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function a1(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,p){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+p)+(l-o)/p;d*=h,u*=h,s(a,o,d,u)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var gc=new D,_c=new D,yl=new a1,Ml=new a1,Sl=new a1,pi=class extends tn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new D){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(_c.subVectors(s[0],s[1]).add(s[0]),c=_c);let p=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(gc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=gc),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(p),u),v=Math.pow(p.distanceToSquared(d),u),m=Math.pow(d.distanceToSquared(h),u);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),yl.initNonuniformCatmullRom(c.x,p.x,d.x,h.x,g,v,m),Ml.initNonuniformCatmullRom(c.y,p.y,d.y,h.y,g,v,m),Sl.initNonuniformCatmullRom(c.z,p.z,d.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(yl.initCatmullRom(c.x,p.x,d.x,h.x,this.tension),Ml.initCatmullRom(c.y,p.y,d.y,h.y,this.tension),Sl.initCatmullRom(c.z,p.z,d.z,h.z,this.tension));return n.set(yl.calc(l),Ml.calc(l),Sl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function xc(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function qu(i,e){let t=1-i;return t*t*e}function Yu(i,e){return 2*(1-i)*i*e}function Zu(i,e){return i*i*e}function Vs(i,e,t,n){return qu(i,e)+Yu(i,t)+Zu(i,n)}function Ju(i,e){let t=1-i;return t*t*t*e}function $u(i,e){let t=1-i;return 3*t*t*i*e}function Ku(i,e){return 3*(1-i)*i*i*e}function Qu(i,e){return i*i*i*e}function Hs(i,e,t,n,s){return Ju(i,e)+$u(i,t)+Ku(i,n)+Qu(i,s)}var ir=class extends tn{constructor(e=new ie,t=new ie,n=new ie,s=new ie){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ie){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Hs(e,s.x,r.x,a.x,o.x),Hs(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ra=class extends tn{constructor(e=new D,t=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Hs(e,s.x,r.x,a.x,o.x),Hs(e,s.y,r.y,a.y,o.y),Hs(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},sr=class extends tn{constructor(e=new ie,t=new ie){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ie){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ie){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ca=class extends tn{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},rr=class extends tn{constructor(e=new ie,t=new ie,n=new ie){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ie){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Vs(e,s.x,r.x,a.x),Vs(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ar=class extends tn{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Vs(e,s.x,r.x,a.x),Vs(e,s.y,r.y,a.y),Vs(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},or=class extends tn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ie){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],p=s[a>s.length-3?s.length-1:a+2];return n.set(xc(o,l.x,c.x,h.x,p.x),xc(o,l.y,c.y,h.y,p.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ie().fromArray(s))}return this}},Ia=Object.freeze({__proto__:null,ArcCurve:Ea,CatmullRomCurve3:pi,CubicBezierCurve:ir,CubicBezierCurve3:Ra,EllipseCurve:gs,LineCurve:sr,LineCurve3:Ca,QuadraticBezierCurve:rr,QuadraticBezierCurve3:ar,SplineCurve:or}),Pa=class extends tn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ia[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Ia[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},mi=class extends Pa{constructor(e){super(),this.type="Path",this.currentPoint=new ie,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new sr(this.currentPoint.clone(),new ie(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new rr(this.currentPoint.clone(),new ie(e,t),new ie(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new ir(this.currentPoint.clone(),new ie(e,t),new ie(n,s),new ie(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new or(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new gs(e,t,n,s,r,a,o,l);if(this.curves.length>0){let p=c.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},on=class extends mi{constructor(e){super(e),this.uuid=Ts(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new mi().fromJSON(s))}return this}};function ju(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=ph(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=s0(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,p=l;for(let d=t;d<s;d+=t){let u=i[d],g=i[d+1];u<o&&(o=u),g<l&&(l=g),u>h&&(h=u),g>p&&(p=g)}c=Math.max(h-o,p-l),c=c!==0?32767/c:0}return lr(r,a,t,o,l,c,0),a}function ph(i,e,t,n,s){let r;if(s===m0(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=vc(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=vc(a/n|0,i[a],i[a+1],r);return r&&_s(r,r.next)&&(hr(r),r=r.next),r}function Ui(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(_s(t,t.next)||vt(t.prev,t,t.next)===0)){if(hr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function lr(i,e,t,n,s,r,a){if(!i)return;!a&&r&&c0(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?t0(i,n,s,r):e0(i)){e.push(l.i,i.i,c.i),hr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=n0(Ui(i),e),lr(i,e,t,n,s,r,2)):a===2&&i0(i,e,t,n,s,r):lr(Ui(i),e,t,n,s,r,1);break}}}function e0(i){let e=i.prev,t=i,n=i.next;if(vt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),p=Math.min(o,l,c),d=Math.max(s,r,a),u=Math.max(o,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=p&&g.y<=u&&ks(s,o,r,l,a,c,g.x,g.y)&&vt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function t0(i,e,t,n){let s=i.prev,r=i,a=i.next;if(vt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,p=r.y,d=a.y,u=Math.min(o,l,c),g=Math.min(h,p,d),v=Math.max(o,l,c),m=Math.max(h,p,d),f=Rl(u,g,e,t,n),y=Rl(v,m,e,t,n),T=i.prevZ,x=i.nextZ;for(;T&&T.z>=f&&x&&x.z<=y;){if(T.x>=u&&T.x<=v&&T.y>=g&&T.y<=m&&T!==s&&T!==a&&ks(o,h,l,p,c,d,T.x,T.y)&&vt(T.prev,T,T.next)>=0||(T=T.prevZ,x.x>=u&&x.x<=v&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&ks(o,h,l,p,c,d,x.x,x.y)&&vt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;T&&T.z>=f;){if(T.x>=u&&T.x<=v&&T.y>=g&&T.y<=m&&T!==s&&T!==a&&ks(o,h,l,p,c,d,T.x,T.y)&&vt(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;x&&x.z<=y;){if(x.x>=u&&x.x<=v&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&ks(o,h,l,p,c,d,x.x,x.y)&&vt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function n0(i,e){let t=i;do{let n=t.prev,s=t.next.next;!_s(n,s)&&gh(n,t,t.next,s)&&cr(n,s)&&cr(s,n)&&(e.push(n.i,t.i,s.i),hr(t),hr(t.next),t=i=s),t=t.next}while(t!==i);return Ui(t)}function i0(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&d0(a,o)){let l=_h(a,o);a=Ui(a,a.next),l=Ui(l,l.next),lr(a,e,t,n,s,r,0),lr(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function s0(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=ph(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(u0(c))}s.sort(r0);for(let r=0;r<s.length;r++)t=a0(s[r],t);return t}function r0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function a0(i,e){let t=o0(i,e);if(!t)return e;let n=_h(t,i);return Ui(n,n.next),Ui(t,t.next)}function o0(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(_s(i,t))return t;do{if(_s(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let p=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(p<=n&&p>r&&(r=p,a=t.x<t.next.x?t:t.next,p===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&mh(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let p=Math.abs(s-t.y)/(n-t.x);cr(t,i)&&(p<h||p===h&&(t.x>a.x||t.x===a.x&&l0(a,t)))&&(a=t,h=p)}t=t.next}while(t!==o);return a}function l0(i,e){return vt(i.prev,i,e.prev)<0&&vt(e.next,i,i.next)<0}function c0(i,e,t,n){let s=i;do s.z===0&&(s.z=Rl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,h0(s)}function h0(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Rl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function u0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function mh(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function ks(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&mh(i,e,t,n,s,r,a,o)}function d0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!f0(i,e)&&(cr(i,e)&&cr(e,i)&&p0(i,e)&&(vt(i.prev,i,e.prev)||vt(i,e.prev,e))||_s(i,e)&&vt(i.prev,i,i.next)>0&&vt(e.prev,e,e.next)>0)}function vt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function _s(i,e){return i.x===e.x&&i.y===e.y}function gh(i,e,t,n){let s=aa(vt(i,e,t)),r=aa(vt(i,e,n)),a=aa(vt(t,n,i)),o=aa(vt(t,n,e));return!!(s!==r&&a!==o||s===0&&ra(i,t,e)||r===0&&ra(i,n,e)||a===0&&ra(t,i,n)||o===0&&ra(t,e,n))}function ra(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function aa(i){return i>0?1:i<0?-1:0}function f0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&gh(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function cr(i,e){return vt(i.prev,i,i.next)<0?vt(i,e,i.next)>=0&&vt(i,i.prev,e)>=0:vt(i,e,i.prev)<0||vt(i,i.next,e)<0}function p0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function _h(i,e){let t=Cl(i.i,i.x,i.y),n=Cl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function vc(i,e,t,n){let s=Cl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function hr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Cl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function m0(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Il=class{static triangulate(e,t,n=2){return ju(e,t,n)}},En=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];yc(e),Mc(n,e);let a=e.length;t.forEach(yc);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Mc(n,t[l]);let o=Il.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function yc(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Mc(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var gi=class i extends _t{constructor(e=new on([new ie(.5,.5),new ie(-.5,.5),new ie(-.5,-.5),new ie(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Xe(s,3)),this.setAttribute("uv",new Xe(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,p=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,u=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:u-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,f=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:g0,T,x=!1,w,A,_,S;if(f){T=f.getSpacedPoints(h),x=!0,d=!1;let te=f.isCatmullRomCurve3?f.closed:!1;w=f.computeFrenetFrames(h,te),A=new D,_=new D,S=new D}d||(m=0,u=0,g=0,v=0);let I=o.extractPoints(c),C=I.shape,L=I.holes;if(!En.isClockWise(C)){C=C.reverse();for(let te=0,ce=L.length;te<ce;te++){let ae=L[te];En.isClockWise(ae)&&(L[te]=ae.reverse())}}function H(te){let ae=10000000000000001e-36,be=te[0];for(let ge=1;ge<=te.length;ge++){let We=ge%te.length,Pe=te[We],je=Pe.x-be.x,et=Pe.y-be.y,at=je*je+et*et,U=Math.max(Math.abs(Pe.x),Math.abs(Pe.y),Math.abs(be.x),Math.abs(be.y)),bt=ae*U*U;if(at<=bt){te.splice(We,1),ge--;continue}be=Pe}}H(C),L.forEach(H);let E=L.length,F=C;for(let te=0;te<E;te++){let ce=L[te];C=C.concat(ce)}function z(te,ce,ae){return ce||ze("ExtrudeGeometry: vec does not exist"),te.clone().addScaledVector(ce,ae)}let B=C.length;function ee(te,ce,ae){let be,ge,We,Pe=te.x-ce.x,je=te.y-ce.y,et=ae.x-te.x,at=ae.y-te.y,U=Pe*Pe+je*je,bt=Pe*at-je*et;if(Math.abs(bt)>Number.EPSILON){let Ke=Math.sqrt(U),ut=Math.sqrt(et*et+at*at),fe=ce.x-je/Ke,yt=ce.y+Pe/Ke,Fe=ae.x-at/ut,Ge=ae.y+et/ut,R=((Fe-fe)*at-(Ge-yt)*et)/(Pe*at-je*et);be=fe+Pe*R-te.x,ge=yt+je*R-te.y;let M=be*be+ge*ge;if(M<=2)return new ie(be,ge);We=Math.sqrt(M/2)}else{let Ke=!1;Pe>Number.EPSILON?et>Number.EPSILON&&(Ke=!0):Pe<-Number.EPSILON?et<-Number.EPSILON&&(Ke=!0):Math.sign(je)===Math.sign(at)&&(Ke=!0),Ke?(be=-je,ge=Pe,We=Math.sqrt(U)):(be=Pe,ge=je,We=Math.sqrt(U/2))}return new ie(be/We,ge/We)}let G=[];for(let te=0,ce=F.length,ae=ce-1,be=te+1;te<ce;te++,ae++,be++)ae===ce&&(ae=0),be===ce&&(be=0),G[te]=ee(F[te],F[ae],F[be]);let Z=[],Q,xe=G.concat();for(let te=0,ce=E;te<ce;te++){let ae=L[te];Q=[];for(let be=0,ge=ae.length,We=ge-1,Pe=be+1;be<ge;be++,We++,Pe++)We===ge&&(We=0),Pe===ge&&(Pe=0),Q[be]=ee(ae[be],ae[We],ae[Pe]);Z.push(Q),xe=xe.concat(Q)}let Te;if(m===0)Te=En.triangulateShape(F,L);else{let te=[],ce=[];for(let ae=0;ae<m;ae++){let be=ae/m,ge=u*Math.cos(be*Math.PI/2),We=g*Math.sin(be*Math.PI/2)+v;for(let Pe=0,je=F.length;Pe<je;Pe++){let et=z(F[Pe],G[Pe],We);Ue(et.x,et.y,-ge),be===0&&te.push(et)}for(let Pe=0,je=E;Pe<je;Pe++){let et=L[Pe];Q=Z[Pe];let at=[];for(let U=0,bt=et.length;U<bt;U++){let Ke=z(et[U],Q[U],We);Ue(Ke.x,Ke.y,-ge),be===0&&at.push(Ke)}be===0&&ce.push(at)}}Te=En.triangulateShape(te,ce)}let q=Te.length,_e=g+v;for(let te=0;te<B;te++){let ce=d?z(C[te],xe[te],_e):C[te];x?(_.copy(w.normals[0]).multiplyScalar(ce.x),A.copy(w.binormals[0]).multiplyScalar(ce.y),S.copy(T[0]).add(_).add(A),Ue(S.x,S.y,S.z)):Ue(ce.x,ce.y,0)}for(let te=1;te<=h;te++)for(let ce=0;ce<B;ce++){let ae=d?z(C[ce],xe[ce],_e):C[ce];x?(_.copy(w.normals[te]).multiplyScalar(ae.x),A.copy(w.binormals[te]).multiplyScalar(ae.y),S.copy(T[te]).add(_).add(A),Ue(S.x,S.y,S.z)):Ue(ae.x,ae.y,p/h*te)}for(let te=m-1;te>=0;te--){let ce=te/m,ae=u*Math.cos(ce*Math.PI/2),be=g*Math.sin(ce*Math.PI/2)+v;for(let ge=0,We=F.length;ge<We;ge++){let Pe=z(F[ge],G[ge],be);Ue(Pe.x,Pe.y,p+ae)}for(let ge=0,We=L.length;ge<We;ge++){let Pe=L[ge];Q=Z[ge];for(let je=0,et=Pe.length;je<et;je++){let at=z(Pe[je],Q[je],be);x?Ue(at.x,at.y+T[h-1].y,T[h-1].x+ae):Ue(at.x,at.y,p+ae)}}}we(),Ne();function we(){let te=s.length/3;if(d){let ce=0,ae=B*ce;for(let be=0;be<q;be++){let ge=Te[be];pt(ge[2]+ae,ge[1]+ae,ge[0]+ae)}ce=h+m*2,ae=B*ce;for(let be=0;be<q;be++){let ge=Te[be];pt(ge[0]+ae,ge[1]+ae,ge[2]+ae)}}else{for(let ce=0;ce<q;ce++){let ae=Te[ce];pt(ae[2],ae[1],ae[0])}for(let ce=0;ce<q;ce++){let ae=Te[ce];pt(ae[0]+B*h,ae[1]+B*h,ae[2]+B*h)}}n.addGroup(te,s.length/3-te,0)}function Ne(){let te=s.length/3,ce=0;ve(F,ce),ce+=F.length;for(let ae=0,be=L.length;ae<be;ae++){let ge=L[ae];ve(ge,ce),ce+=ge.length}n.addGroup(te,s.length/3-te,1)}function ve(te,ce){let ae=te.length;for(;--ae>=0;){let be=ae,ge=ae-1;ge<0&&(ge=te.length-1);for(let We=0,Pe=h+m*2;We<Pe;We++){let je=B*We,et=B*(We+1),at=ce+be+je,U=ce+ge+je,bt=ce+ge+et,Ke=ce+be+et;Oe(at,U,bt,Ke)}}}function Ue(te,ce,ae){l.push(te),l.push(ce),l.push(ae)}function pt(te,ce,ae){Je(te),Je(ce),Je(ae);let be=s.length/3,ge=y.generateTopUV(n,s,be-3,be-2,be-1);Qe(ge[0]),Qe(ge[1]),Qe(ge[2])}function Oe(te,ce,ae,be){Je(te),Je(ce),Je(be),Je(ce),Je(ae),Je(be);let ge=s.length/3,We=y.generateSideWallUV(n,s,ge-6,ge-3,ge-2,ge-1);Qe(We[0]),Qe(We[1]),Qe(We[3]),Qe(We[1]),Qe(We[2]),Qe(We[3])}function Je(te){s.push(l[te*3+0]),s.push(l[te*3+1]),s.push(l[te*3+2])}function Qe(te){r.push(te.x),r.push(te.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return _0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ia[s.type]().fromJSON(s)),new i(n,e.options)}},g0={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new ie(r,a),new ie(o,l),new ie(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],p=e[n*3+2],d=e[s*3],u=e[s*3+1],g=e[s*3+2],v=e[r*3],m=e[r*3+1],f=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ie(a,1-l),new ie(c,1-p),new ie(d,1-g),new ie(v,1-f)]:[new ie(o,1-l),new ie(h,1-p),new ie(u,1-g),new ie(m,1-f)]}};function _0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var _i=class i extends _t{constructor(e=[new ie(0,-.5),new ie(.5,0),new ie(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=$e(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,p=new D,d=new ie,u=new D,g=new D,v=new D,m=0,f=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,f=e[y+1].y-e[y].y,u.x=f*1,u.y=-m,u.z=f*0,v.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:m=e[y+1].x-e[y].x,f=e[y+1].y-e[y].y,u.x=f*1,u.y=-m,u.z=f*0,g.copy(u),u.x+=v.x,u.y+=v.y,u.z+=v.z,u.normalize(),l.push(u.x,u.y,u.z),v.copy(g)}for(let y=0;y<=t;y++){let T=n+y*h*s,x=Math.sin(T),w=Math.cos(T);for(let A=0;A<=e.length-1;A++){p.x=e[A].x*x,p.y=e[A].y,p.z=e[A].x*w,a.push(p.x,p.y,p.z),d.x=y/t,d.y=A/(e.length-1),o.push(d.x,d.y);let _=l[3*A+0]*x,S=l[3*A+1],I=l[3*A+0]*w;c.push(_,S,I)}}for(let y=0;y<t;y++)for(let T=0;T<e.length-1;T++){let x=T+y*e.length,w=x,A=x+e.length,_=x+e.length+1,S=x+1;r.push(w,A,S),r.push(_,S,A)}this.setIndex(r),this.setAttribute("position",new Xe(a,3)),this.setAttribute("uv",new Xe(o,2)),this.setAttribute("normal",new Xe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Pn=class i extends _t{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,p=e/o,d=t/l,u=[],g=[],v=[],m=[];for(let f=0;f<h;f++){let y=f*d-a;for(let T=0;T<c;T++){let x=T*p-r;g.push(x,-y,0),v.push(0,0,1),m.push(T/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let y=0;y<o;y++){let T=y+c*f,x=y+c*(f+1),w=y+1+c*(f+1),A=y+1+c*f;u.push(T,x,A),u.push(x,w,A)}this.setIndex(u),this.setAttribute("position",new Xe(g,3)),this.setAttribute("normal",new Xe(v,3)),this.setAttribute("uv",new Xe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},xs=class i extends _t{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],p=e,d=(t-e)/s,u=new D,g=new ie;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){let f=r+m/n*a;u.x=p*Math.cos(f),u.y=p*Math.sin(f),l.push(u.x,u.y,u.z),c.push(0,0,1),g.x=(u.x/t+1)/2,g.y=(u.y/t+1)/2,h.push(g.x,g.y)}p+=d}for(let v=0;v<s;v++){let m=v*(n+1);for(let f=0;f<n;f++){let y=f+m,T=y,x=y+n+1,w=y+n+2,A=y+1;o.push(T,x,A),o.push(x,w,A)}}this.setIndex(o),this.setAttribute("position",new Xe(l,3)),this.setAttribute("normal",new Xe(c,3)),this.setAttribute("uv",new Xe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},ur=class i extends _t{constructor(e=new on([new ie(0,.5),new ie(-.5,-.5),new ie(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Xe(s,3)),this.setAttribute("normal",new Xe(r,3)),this.setAttribute("uv",new Xe(a,2));function c(h){let p=s.length/3,d=h.extractPoints(t),u=d.shape,g=d.holes;En.isClockWise(u)===!1&&(u=u.reverse());for(let m=0,f=g.length;m<f;m++){let y=g[m];En.isClockWise(y)===!0&&(g[m]=y.reverse())}let v=En.triangulateShape(u,g);for(let m=0,f=g.length;m<f;m++){let y=g[m];u=u.concat(y)}for(let m=0,f=u.length;m<f;m++){let y=u[m];s.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let m=0,f=v.length;m<f;m++){let y=v[m],T=y[0]+p,x=y[1]+p,w=y[2]+p;n.push(T,x,w),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return x0(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function x0(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var dr=class i extends _t{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],p=new D,d=new D,u=[],g=[],v=[],m=[];for(let f=0;f<=n;f++){let y=[],T=f/n,x=a+T*o,w=e*Math.cos(x),A=Math.sqrt(e*e-w*w),_=0;f===0&&a===0?_=.5/t:f===n&&l===Math.PI&&(_=-.5/t);for(let S=0;S<=t;S++){let I=S/t,C=s+I*r;p.x=-A*Math.cos(C),p.y=w,p.z=A*Math.sin(C),g.push(p.x,p.y,p.z),d.copy(p).normalize(),v.push(d.x,d.y,d.z),m.push(I+_,1-T),y.push(c++)}h.push(y)}for(let f=0;f<n;f++)for(let y=0;y<t;y++){let T=h[f][y+1],x=h[f][y],w=h[f+1][y],A=h[f+1][y+1];(f!==0||a>0)&&u.push(T,x,A),(f!==n-1||l<Math.PI)&&u.push(x,w,A)}this.setIndex(u),this.setAttribute("position",new Xe(g,3)),this.setAttribute("normal",new Xe(v,3)),this.setAttribute("uv",new Xe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var fr=class i extends _t{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],p=[],d=new D,u=new D,g=new D;for(let v=0;v<=n;v++){let m=a+v/n*o;for(let f=0;f<=s;f++){let y=f/s*r;u.x=(e+t*Math.cos(m))*Math.cos(y),u.y=(e+t*Math.cos(m))*Math.sin(y),u.z=t*Math.sin(m),c.push(u.x,u.y,u.z),d.x=e*Math.cos(y),d.y=e*Math.sin(y),g.subVectors(u,d).normalize(),h.push(g.x,g.y,g.z),p.push(f/s),p.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=s;m++){let f=(s+1)*v+m-1,y=(s+1)*(v-1)+m-1,T=(s+1)*(v-1)+m,x=(s+1)*v+m;l.push(f,y,x),l.push(y,T,x)}this.setIndex(l),this.setAttribute("position",new Xe(c,3)),this.setAttribute("normal",new Xe(h,3)),this.setAttribute("uv",new Xe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Fi=class i extends _t{constructor(e=new ar(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new D,l=new D,c=new ie,h=new D,p=[],d=[],u=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new Xe(p,3)),this.setAttribute("normal",new Xe(d,3)),this.setAttribute("uv",new Xe(u,2));function v(){for(let T=0;T<t;T++)m(T);m(r===!1?t:0),y(),f()}function m(T){h=e.getPointAt(T/t,h);let x=a.normals[T],w=a.binormals[T];for(let A=0;A<=s;A++){let _=A/s*Math.PI*2,S=Math.sin(_),I=-Math.cos(_);l.x=I*x.x+S*w.x,l.y=I*x.y+S*w.y,l.z=I*x.z+S*w.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,p.push(o.x,o.y,o.z)}}function f(){for(let T=1;T<=t;T++)for(let x=1;x<=s;x++){let w=(s+1)*(T-1)+(x-1),A=(s+1)*T+(x-1),_=(s+1)*T+x,S=(s+1)*(T-1)+x;g.push(w,A,S),g.push(A,_,S)}}function y(){for(let T=0;T<=t;T++)for(let x=0;x<=s;x++)c.x=T/t,c.y=x/s,u.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Ia[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Vi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Sc(s))s.isRenderTargetTexture?(Be("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Sc(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Gt(i){let e={};for(let t=0;t<i.length;t++){let n=Vi(i[t]);for(let s in n)e[s]=n[s]}return e}function Sc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function v0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function o1(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}var xh={clone:Vi,merge:Gt},y0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,M0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ln=class extends di{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=y0,this.fragmentShader=M0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Vi(e.uniforms),this.uniformsGroups=v0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new He().setHex(s.value);break;case"v2":this.uniforms[n].value=new ie().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new gt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ke().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ht().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},La=class extends ln{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},cn=class extends di{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new He(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uo,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},hn=class extends cn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ie(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return $e(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new He(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new He(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new He(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Li('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Li('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Da=class extends di{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Na=class extends di{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ss(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function oa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var xi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ua=class extends xi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wl,endingEnd:wl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Al:r=e,o=2*t-n;break;case El:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Al:a=e,l=2*n-t;break;case El:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,p=this._offsetNext,d=this._weightPrev,u=this._weightNext,g=(n-t)/(s-t),v=g*g,m=v*g,f=-d*m+2*d*v-d*g,y=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*g+1,T=(-1-u)*m+(1.5+u)*v+.5*g,x=u*m-u*v;for(let w=0;w!==o;++w)r[w]=f*a[h+w]+y*a[c+w]+T*a[l+w]+x*a[p+w];return r}},Fa=class extends xi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),p=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*p+a[l+d]*h;return r}},Oa=class extends xi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ba=class extends xi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,p=this.outTangents;if(!h||!p){let g=(n-t)/(s-t),v=1-g;for(let m=0;m!==o;++m)r[m]=a[c+m]*v+a[l+m]*g;return r}let d=o*2,u=e-1;for(let g=0;g!==o;++g){let v=a[c+g],m=a[l+g],f=u*d+g*2,y=p[f],T=p[f+1],x=e*d+g*2,w=h[x],A=h[x+1],_=b0(n,t,y,w,s);r[g]=vh(_,v,T,A,m)}return r}};function vh(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function S0(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function b0(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=vh(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=S0(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var nn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ss(t,this.TimeBufferType),this.values=ss(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ss(e.times,Array),values:ss(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),oa(e.settings)&&(n.settings={inTangents:ss(e.settings.inTangents,Array),outTangents:ss(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Oa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Fa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ua(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ba(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ws:t=this.InterpolantFactoryMethodDiscrete;break;case ya:t=this.InterpolantFactoryMethodLinear;break;case ha:t=this.InterpolantFactoryMethodSmooth;break;case Tl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Be("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ws;case this.InterpolantFactoryMethodLinear:return ya;case this.InterpolantFactoryMethodSmooth:return ha;case this.InterpolantFactoryMethodBezier:return Tl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;oa(this.settings)&&(bc(this.settings.inTangents,e),bc(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;oa(this.settings)&&(Tc(this.settings.inTangents,e),Tc(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ze("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ze("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){ze("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&bu(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ze("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ha,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let p=o*n,d=p-n,u=p+n;for(let g=0;g!==n;++g){let v=t[p+g];if(v!==t[d+g]||v!==t[u+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let p=o*n,d=a*n;for(let u=0;u!==n;++u)t[d+u]=t[p+u]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,oa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function bc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Tc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}nn.prototype.ValueTypeName="";nn.prototype.TimeBufferType=Float32Array;nn.prototype.ValueBufferType=Float32Array;nn.prototype.DefaultInterpolation=ya;var vi=class extends nn{constructor(e,t,n){super(e,t,n)}};vi.prototype.ValueTypeName="bool";vi.prototype.ValueBufferType=Array;vi.prototype.DefaultInterpolation=Ws;vi.prototype.InterpolantFactoryMethodLinear=void 0;vi.prototype.InterpolantFactoryMethodSmooth=void 0;var za=class extends nn{constructor(e,t,n,s){super(e,t,n,s)}};za.prototype.ValueTypeName="color";var Ga=class extends nn{constructor(e,t,n,s){super(e,t,n,s)}};Ga.prototype.ValueTypeName="number";var ka=class extends xi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Qt.slerpFlat(r,0,a,c-o,a,c,l);return r}},pr=class extends nn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ka(this.times,this.values,this.getValueSize(),e)}};pr.prototype.ValueTypeName="quaternion";pr.prototype.InterpolantFactoryMethodSmooth=void 0;var yi=class extends nn{constructor(e,t,n){super(e,t,n)}};yi.prototype.ValueTypeName="string";yi.prototype.ValueBufferType=Array;yi.prototype.DefaultInterpolation=Ws;yi.prototype.InterpolantFactoryMethodLinear=void 0;yi.prototype.InterpolantFactoryMethodSmooth=void 0;var Va=class extends nn{constructor(e,t,n,s){super(e,t,n,s)}};Va.prototype.ValueTypeName="vector";var Ha=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,p){return c.push(h,p),this},this.removeHandler=function(h){let p=c.indexOf(h);return p!==-1&&c.splice(p,2),this},this.getHandler=function(h){for(let p=0,d=c.length;p<d;p+=2){let u=c[p],g=c[p+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},yh=new Ha,Wa=class{constructor(e){this.manager=e!==void 0?e:yh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Wa.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xa=class extends Nt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new He(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var bl=new ht,wc=new D,Ac=new D,qa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ie(512,512),this.mapType=Yt,this.map=null,this.mapPass=null,this.matrix=new ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fi,this._frameExtents=new ie(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;wc.setFromMatrixPosition(e.matrixWorld),t.position.copy(wc),Ac.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ac),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){bl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(bl,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===hs||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(bl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},la=new D,ca=new Qt,wn=new D,mr=class extends Nt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=an,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(la,ca,wn),wn.x===1&&wn.y===1&&wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(la,ca,wn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(la,ca,wn),wn.x===1&&wn.y===1&&wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(la,ca,wn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ci=new D,Ec=new ie,Rc=new ie,Wt=class extends mr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ma*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(jo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ma*2*Math.atan(Math.tan(jo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ci.x,ci.y).multiplyScalar(-e/ci.z),ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ci.x,ci.y).multiplyScalar(-e/ci.z)}getViewSize(e,t){return this.getViewBounds(e,Ec,Rc),t.subVectors(Rc,Ec)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(jo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var gr=class extends mr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Pl=class extends qa{constructor(){super(new gr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ln=class extends Xa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.target=new Nt,this.shadow=new Pl}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var rs=-90,as=1,vs=class extends Nt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Wt(rs,as,e,t);s.layers=this.layers,this.add(s);let r=new Wt(rs,as,e,t);r.layers=this.layers,this.add(r);let a=new Wt(rs,as,e,t);a.layers=this.layers,this.add(a);let o=new Wt(rs,as,e,t);o.layers=this.layers,this.add(o);let l=new Wt(rs,as,e,t);l.layers=this.layers,this.add(l);let c=new Wt(rs,as,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===an)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===hs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,p=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(p,d,u),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ya=class extends Wt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var l1="\\[\\]\\.:\\/",T0=new RegExp("["+l1+"]","g"),c1="[^"+l1+"]",w0="[^"+l1.replace("\\.","")+"]",A0=/((?:WC+[\/:])*)/.source.replace("WC",c1),E0=/(WCOD+)?/.source.replace("WCOD",w0),R0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",c1),C0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",c1),I0=new RegExp("^"+A0+E0+R0+C0+"$"),P0=["material","materials","bones","map"],Ll=class{constructor(e,t,n){let s=n||mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},mt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(T0,"")}static parseTrackName(e){let t=I0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);P0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Be("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;ze("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};mt.Composite=Ll;mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};mt.prototype.GetterByBindingType=[mt.prototype._getValue_direct,mt.prototype._getValue_array,mt.prototype._getValue_arrayElement,mt.prototype._getValue_toArray];mt.prototype.SetterByBindingTypeAndVersioning=[[mt.prototype._setValue_direct,mt.prototype._setValue_direct_setNeedsUpdate,mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_array,mt.prototype._setValue_array_setNeedsUpdate,mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_arrayElement,mt.prototype._setValue_arrayElement_setNeedsUpdate,mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_fromArray,mt.prototype._setValue_fromArray_setNeedsUpdate,mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var J3=new Float32Array(1);var Dl=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function h1(i,e,t,n){let s=L0(n);switch(t){case Ql:return i*e;case eo:return i*e/s.components*s.byteLength;case to:return i*e/s.components*s.byteLength;case Mi:return i*e*2/s.components*s.byteLength;case no:return i*e*2/s.components*s.byteLength;case jl:return i*e*3/s.components*s.byteLength;case Tn:return i*e*4/s.components*s.byteLength;case io:return i*e*4/s.components*s.byteLength;case vr:case yr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Mr:case Sr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ro:case oo:return Math.max(i,16)*Math.max(e,8)/4;case so:case ao:return Math.max(i,8)*Math.max(e,8)/2;case lo:case co:case uo:case fo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ho:case br:case po:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case mo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case go:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case _o:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case xo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case vo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case yo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Mo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case So:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case bo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case To:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case wo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ao:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Eo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ro:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Co:case Io:case Po:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Lo:case Do:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Tr:case No:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function L0(i){switch(i){case Yt:case Zl:return{byteLength:1,components:1};case bs:case Jl:case bn:return{byteLength:2,components:1};case Qa:case ja:return{byteLength:2,components:4};case Sn:case Ka:case un:return{byteLength:4,components:1};case $l:case Kl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Be("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Vh(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function G0(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,p=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:p}}function n(o,l,c){let h=l.array,p=l.updateRanges;if(i.bindBuffer(c,o),p.length===0)i.bufferSubData(c,0,h);else{p.sort((u,g)=>u.start-g.start);let d=0;for(let u=1;u<p.length;u++){let g=p[d],v=p[u];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,p[d]=v)}p.length=d+1;for(let u=0,g=p.length;u<g;u++){let v=p[u];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var k0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,V0=`#ifdef USE_ALPHAHASH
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
#endif`,H0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,W0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,X0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,q0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Y0=`#ifdef USE_AOMAP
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
#endif`,Z0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,J0=`#ifdef USE_BATCHING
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
#endif`,$0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,K0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Q0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,j0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ed=`#ifdef USE_IRIDESCENCE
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
#endif`,nd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,id=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ad=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,od=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ld=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,cd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,hd=`#define PI 3.141592653589793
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
} // validated`,ud=`vec3 transformedNormal = objectNormal;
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
#endif`,vd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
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
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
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
#endif`,wd=`#ifdef USE_FOG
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
#endif`,Ed=`#ifdef USE_GRADIENTMAP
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
}`,Rd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cd=`LambertMaterial material;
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
#include <lightprobes_pars_fragment>`,Ld=`#ifdef USE_ENVMAP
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
#endif`,Dd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Nd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ud=`BlinnPhongMaterial material;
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
#endif`,Bd=`uniform sampler2D dfgLUT;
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
#endif`,Gd=`#if defined( RE_IndirectDiffuse )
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
#endif`,kd=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vd=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Hd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Yd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$d=`#if defined( USE_POINTS_UV )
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
#endif`,Kd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ef=`#if defined( USE_MORPHCOLORS )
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
#endif`,tf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nf=`#ifdef USE_MORPHTARGETS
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
#endif`,sf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,af=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,of=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,hf=`#ifdef USE_NORMALMAP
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
#endif`,uf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,df=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ff=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,pf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,mf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_f=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Mf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Sf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Af=`float getShadowMask() {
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
}`,Ef=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rf=`#ifdef USE_SKINNING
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
#endif`,If=`#ifdef USE_SKINNING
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
#endif`,Pf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Df=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Nf=`#ifndef saturate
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Ff=`#ifdef USE_TRANSMISSION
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
#endif`,Of=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,kf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vf=`uniform sampler2D t2D;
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
}`,Wf=`uniform float backgroundBlurriness;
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
}`,Xf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yf=`#include <common>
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
}`,Zf=`#if DEPTH_PACKING == 3200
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
}`,Jf=`#define DISTANCE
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
}`,$f=`#define DISTANCE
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
}`,Kf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Qf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jf=`uniform float scale;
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
}`,e2=`uniform vec3 diffuse;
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
}`,t2=`#include <common>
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
}`,n2=`uniform vec3 diffuse;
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
}`,i2=`#define LAMBERT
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
}`,s2=`#define LAMBERT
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
}`,r2=`#define MATCAP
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
}`,a2=`#define MATCAP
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
}`,o2=`#define NORMAL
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
}`,l2=`#define NORMAL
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
}`,c2=`#define PHONG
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
}`,h2=`#define PHONG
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
}`,u2=`#define STANDARD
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
}`,d2=`#define STANDARD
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
}`,f2=`#define TOON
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
}`,p2=`#define TOON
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
}`,m2=`uniform float size;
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
}`,g2=`uniform vec3 diffuse;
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
}`,_2=`#include <common>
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
}`,x2=`uniform vec3 color;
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
}`,v2=`uniform float rotation;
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
}`,y2=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:k0,alphahash_pars_fragment:V0,alphamap_fragment:H0,alphamap_pars_fragment:W0,alphatest_fragment:X0,alphatest_pars_fragment:q0,aomap_fragment:Y0,aomap_pars_fragment:Z0,batching_pars_vertex:J0,batching_vertex:$0,begin_vertex:K0,beginnormal_vertex:Q0,bsdfs:j0,iridescence_fragment:ed,bumpmap_pars_fragment:td,clipping_planes_fragment:nd,clipping_planes_pars_fragment:id,clipping_planes_pars_vertex:sd,clipping_planes_vertex:rd,color_fragment:ad,color_pars_fragment:od,color_pars_vertex:ld,color_vertex:cd,common:hd,defaultnormal_vertex:ud,displacementmap_pars_vertex:dd,displacementmap_vertex:fd,emissivemap_fragment:pd,emissivemap_pars_fragment:md,colorspace_fragment:gd,colorspace_pars_fragment:_d,envmap_fragment:xd,envmap_common_pars_fragment:vd,envmap_pars_fragment:yd,envmap_pars_vertex:Md,envmap_physical_pars_fragment:Ld,envmap_vertex:Sd,fog_vertex:bd,fog_pars_vertex:Td,fog_fragment:wd,fog_pars_fragment:Ad,gradientmap_pars_fragment:Ed,lightmap_pars_fragment:Rd,lights_lambert_fragment:Cd,lights_lambert_pars_fragment:Id,lights_pars_begin:Pd,lights_toon_fragment:Dd,lights_toon_pars_fragment:Nd,lights_phong_fragment:Ud,lights_phong_pars_fragment:Fd,lights_physical_fragment:Od,lights_physical_pars_fragment:Bd,lights_fragment_begin:zd,lights_fragment_maps:Gd,lights_fragment_end:kd,lightprobes_pars_fragment:Vd,logdepthbuf_fragment:Hd,logdepthbuf_pars_fragment:Wd,logdepthbuf_pars_vertex:Xd,logdepthbuf_vertex:qd,map_fragment:Yd,map_pars_fragment:Zd,map_particle_fragment:Jd,map_particle_pars_fragment:$d,metalnessmap_fragment:Kd,metalnessmap_pars_fragment:Qd,morphinstance_vertex:jd,morphcolor_vertex:ef,morphnormal_vertex:tf,morphtarget_pars_vertex:nf,morphtarget_vertex:sf,normal_fragment_begin:rf,normal_fragment_maps:af,normal_pars_fragment:of,normal_pars_vertex:lf,normal_vertex:cf,normalmap_pars_fragment:hf,clearcoat_normal_fragment_begin:uf,clearcoat_normal_fragment_maps:df,clearcoat_pars_fragment:ff,iridescence_pars_fragment:pf,opaque_fragment:mf,packing:gf,premultiplied_alpha_fragment:_f,project_vertex:xf,dithering_fragment:vf,dithering_pars_fragment:yf,roughnessmap_fragment:Mf,roughnessmap_pars_fragment:Sf,shadowmap_pars_fragment:bf,shadowmap_pars_vertex:Tf,shadowmap_vertex:wf,shadowmask_pars_fragment:Af,skinbase_vertex:Ef,skinning_pars_vertex:Rf,skinning_vertex:Cf,skinnormal_vertex:If,specularmap_fragment:Pf,specularmap_pars_fragment:Lf,tonemapping_fragment:Df,tonemapping_pars_fragment:Nf,transmission_fragment:Uf,transmission_pars_fragment:Ff,uv_pars_fragment:Of,uv_pars_vertex:Bf,uv_vertex:zf,worldpos_vertex:Gf,background_vert:kf,background_frag:Vf,backgroundCube_vert:Hf,backgroundCube_frag:Wf,cube_vert:Xf,cube_frag:qf,depth_vert:Yf,depth_frag:Zf,distance_vert:Jf,distance_frag:$f,equirect_vert:Kf,equirect_frag:Qf,linedashed_vert:jf,linedashed_frag:e2,meshbasic_vert:t2,meshbasic_frag:n2,meshlambert_vert:i2,meshlambert_frag:s2,meshmatcap_vert:r2,meshmatcap_frag:a2,meshnormal_vert:o2,meshnormal_frag:l2,meshphong_vert:c2,meshphong_frag:h2,meshphysical_vert:u2,meshphysical_frag:d2,meshtoon_vert:f2,meshtoon_frag:p2,points_vert:m2,points_frag:g2,shadow_vert:_2,shadow_frag:x2,sprite_vert:v2,sprite_frag:y2},Me={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ke}},envmap:{envMap:{value:null},envMapRotation:{value:new ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ke},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0},uvTransform:{value:new ke}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}}},Fn={basic:{uniforms:Gt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:Gt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new He(0)},envMapIntensity:{value:1}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:Gt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:Gt([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:Gt([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new He(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:Gt([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:Gt([Me.points,Me.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:Gt([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:Gt([Me.common,Me.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:Gt([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:Gt([Me.sprite,Me.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ke}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distance:{uniforms:Gt([Me.common,Me.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distance_vert,fragmentShader:Ze.distance_frag},shadow:{uniforms:Gt([Me.lights,Me.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};Fn.physical={uniforms:Gt([Fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ke},clearcoatNormalScale:{value:new ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ke},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ke},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ke},transmissionSamplerSize:{value:new ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ke},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ke},anisotropyVector:{value:new ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ke}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};var Oo={r:0,b:0,g:0},M2=new ht,Hh=new ke;Hh.set(-1,0,0,0,1,0,0,0,1);function S2(i,e,t,n,s,r){let a=new He(0),o=s===!0?0:1,l,c,h=null,p=0,d=null;function u(y){let T=y.isScene===!0?y.background:null;if(T&&T.isTexture){let x=y.backgroundBlurriness>0;T=e.get(T,x)}return T}function g(y){let T=!1,x=u(y);x===null?m(a,o):x&&x.isColor&&(m(x,1),T=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(y,T){let x=u(T);x&&x.isCubeTexture?(c===void 0&&(c=new Ie(new en(1,1,1),new ln({name:"BackgroundCubeMaterial",uniforms:Vi(Fn.backgroundCube.uniforms),vertexShader:Fn.backgroundCube.vertexShader,fragmentShader:Fn.backgroundCube.fragmentShader,side:Mt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,A,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(M2.makeRotationFromEuler(T.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Hh),c.material.toneMapped=it.getTransfer(x.colorSpace)!==lt,(h!==x||p!==x.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,p=x.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Ie(new Pn(2,2),new ln({name:"BackgroundMaterial",uniforms:Vi(Fn.background.uniforms),vertexShader:Fn.background.vertexShader,fragmentShader:Fn.background.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=it.getTransfer(x.colorSpace)!==lt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||p!==x.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,p=x.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,T){y.getRGB(Oo,o1(i)),t.buffers.color.setClear(Oo.r,Oo.g,Oo.b,T,r)}function f(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,T=1){a.set(y),o=T,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,m(a,o)},render:g,addToRenderList:v,dispose:f}}function b2(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(L,O,H,E,F){let z=!1,B=p(L,E,H,O);r!==B&&(r=B,c(r.object)),z=u(L,E,H,F),z&&g(L,E,H,F),F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,x(L,O,H,E),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function p(L,O,H,E){let F=E.wireframe===!0,z=n[O.id];z===void 0&&(z={},n[O.id]=z);let B=L.isInstancedMesh===!0?L.id:0,ee=z[B];ee===void 0&&(ee={},z[B]=ee);let G=ee[H.id];G===void 0&&(G={},ee[H.id]=G);let Z=G[F];return Z===void 0&&(Z=d(l()),G[F]=Z),Z}function d(L){let O=[],H=[],E=[];for(let F=0;F<t;F++)O[F]=0,H[F]=0,E[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:H,attributeDivisors:E,object:L,attributes:{},index:null}}function u(L,O,H,E){let F=r.attributes,z=O.attributes,B=0,ee=H.getAttributes();for(let G in ee)if(ee[G].location>=0){let Q=F[G],xe=z[G];if(xe===void 0&&(G==="instanceMatrix"&&L.instanceMatrix&&(xe=L.instanceMatrix),G==="instanceColor"&&L.instanceColor&&(xe=L.instanceColor)),Q===void 0||Q.attribute!==xe||xe&&Q.data!==xe.data)return!0;B++}return r.attributesNum!==B||r.index!==E}function g(L,O,H,E){let F={},z=O.attributes,B=0,ee=H.getAttributes();for(let G in ee)if(ee[G].location>=0){let Q=z[G];Q===void 0&&(G==="instanceMatrix"&&L.instanceMatrix&&(Q=L.instanceMatrix),G==="instanceColor"&&L.instanceColor&&(Q=L.instanceColor));let xe={};xe.attribute=Q,Q&&Q.data&&(xe.data=Q.data),F[G]=xe,B++}r.attributes=F,r.attributesNum=B,r.index=E}function v(){let L=r.newAttributes;for(let O=0,H=L.length;O<H;O++)L[O]=0}function m(L){f(L,0)}function f(L,O){let H=r.newAttributes,E=r.enabledAttributes,F=r.attributeDivisors;H[L]=1,E[L]===0&&(i.enableVertexAttribArray(L),E[L]=1),F[L]!==O&&(i.vertexAttribDivisor(L,O),F[L]=O)}function y(){let L=r.newAttributes,O=r.enabledAttributes;for(let H=0,E=O.length;H<E;H++)O[H]!==L[H]&&(i.disableVertexAttribArray(H),O[H]=0)}function T(L,O,H,E,F,z,B){B===!0?i.vertexAttribIPointer(L,O,H,F,z):i.vertexAttribPointer(L,O,H,E,F,z)}function x(L,O,H,E){v();let F=E.attributes,z=H.getAttributes(),B=O.defaultAttributeValues;for(let ee in z){let G=z[ee];if(G.location>=0){let Z=F[ee];if(Z===void 0&&(ee==="instanceMatrix"&&L.instanceMatrix&&(Z=L.instanceMatrix),ee==="instanceColor"&&L.instanceColor&&(Z=L.instanceColor)),Z!==void 0){let Q=Z.normalized,xe=Z.itemSize,Te=e.get(Z);if(Te===void 0)continue;let q=Te.buffer,_e=Te.type,we=Te.bytesPerElement,Ne=_e===i.INT||_e===i.UNSIGNED_INT||Z.gpuType===Ka;if(Z.isInterleavedBufferAttribute){let ve=Z.data,Ue=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,pt=Z.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let Oe=0;Oe<G.locationSize;Oe++)f(G.location+Oe,ve.meshPerAttribute);L.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let Oe=0;Oe<G.locationSize;Oe++)m(G.location+Oe);i.bindBuffer(i.ARRAY_BUFFER,q);for(let Oe=0;Oe<G.locationSize;Oe++)T(G.location+Oe,xe/G.locationSize,_e,Q,Ue*we,(pt+xe/G.locationSize*Oe)*we,Ne)}else{if(Z.isInstancedBufferAttribute){for(let ve=0;ve<G.locationSize;ve++)f(G.location+ve,Z.meshPerAttribute);L.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let ve=0;ve<G.locationSize;ve++)m(G.location+ve);i.bindBuffer(i.ARRAY_BUFFER,q);for(let ve=0;ve<G.locationSize;ve++)T(G.location+ve,xe/G.locationSize,_e,Q,xe*we,xe/G.locationSize*ve*we,Ne)}}else if(B!==void 0){let Q=B[ee];if(Q!==void 0)switch(Q.length){case 2:i.vertexAttrib2fv(G.location,Q);break;case 3:i.vertexAttrib3fv(G.location,Q);break;case 4:i.vertexAttrib4fv(G.location,Q);break;default:i.vertexAttrib1fv(G.location,Q)}}}}y()}function w(){I();for(let L in n){let O=n[L];for(let H in O){let E=O[H];for(let F in E){let z=E[F];for(let B in z)h(z[B].object),delete z[B];delete E[F]}}delete n[L]}}function A(L){if(n[L.id]===void 0)return;let O=n[L.id];for(let H in O){let E=O[H];for(let F in E){let z=E[F];for(let B in z)h(z[B].object),delete z[B];delete E[F]}}delete n[L.id]}function _(L){for(let O in n){let H=n[O];for(let E in H){let F=H[E];if(F[L.id]===void 0)continue;let z=F[L.id];for(let B in z)h(z[B].object),delete z[B];delete F[L.id]}}}function S(L){for(let O in n){let H=n[O],E=L.isInstancedMesh===!0?L.id:0,F=H[E];if(F!==void 0){for(let z in F){let B=F[z];for(let ee in B)h(B[ee].object),delete B[ee];delete F[z]}delete H[E],Object.keys(H).length===0&&delete n[O]}}}function I(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:C,dispose:w,releaseStatesOfGeometry:A,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function T2(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let u=0;u<h;u++)d+=c[u];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function w2(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==Tn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let S=_===bn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Yt&&_!==un&&!S&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Be("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&Be("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&Be("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:p,maxTextures:u,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:y,maxVaryings:T,maxFragmentUniforms:x,maxSamples:w,samples:A}}function A2(i){let e=this,t=null,n=0,s=!1,r=!1,a=new vn,o=new ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,d){let u=p.length!==0||d||n!==0||s;return s=d,n=p.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,d){t=h(p,d,0)},this.setState=function(p,d,u){let g=p.clippingPlanes,v=p.clipIntersection,m=p.clipShadows,f=i.get(p);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,T=y*4,x=f.clippingState||null;l.value=x,x=h(g,d,T,u);for(let w=0;w!==T;++w)x[w]=t[w];f.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(p,d,u,g){let v=p!==null?p.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let f=u+v*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<f)&&(m=new Float32Array(f));for(let T=0,x=u;T!==v;++T,x+=4)a.copy(p[T]).applyMatrix4(y,o),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}var Er=class extends jt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new er(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new en(5,5,5),r=new ln({name:"CubemapFromEquirect",uniforms:Vi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Mt,blending:Bi});r.uniforms.tEquirect.value=t;let a=new Ie(s,r),o=t.minFilter;return t.minFilter===Zn&&(t.minFilter=Xt),new vs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Mh=256,E2=3,R2=20,Wh=256,Xh=16,C2=3,I2=new D,P2=new He,As=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new vs(1,10,null),this._boxMesh=new Ie(new en(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=I2}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,d=l.autoClearColor,u=l.autoClearDepth,g=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(P2));let m=new vs(n,s,h);return m.position.copy(o),m.update(l,e),l.autoClear=p,l.autoClearColor=d,l.autoClearDepth=u,l.autoClearStencil=g,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Th(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Mh,dh(e))}_fromTexture(e,t){e.mapping===Gi||e.mapping===Ss?this._setSize(e.image.length===0?Mh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Sh(e,!1,!1),n=Math.log2(e)-E2;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Sh(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Gi||e.mapping===Ss?(this._cubemapMaterial===null&&(this._cubemapMaterial=Th()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=bh()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=L2(),this._integrationMaterial=D2());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Xh);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-C2)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Wh*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=N2());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Sh(i,e,t){return new Er(i,{minFilter:Zn,generateMipmaps:e,type:bn,colorSpace:Xs,depthBuffer:t})}function Rr(i,e,t){return new ln({name:i,uniforms:e,vertexShader:Ze.cube_vert,fragmentShader:t,side:Mt,blending:Bi,depthTest:!1,depthWrite:!1})}function L2(){return Rr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Wh}u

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
	`)}function D2(){return Rr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Xh}},`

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
	`)}function N2(){return Rr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${R2}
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
	`)}function bh(){return Rr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Th(){return Rr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function U2(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,u=!1){return d==null?null:u?a(d):r(d)}function r(d){if(d&&d.isTexture){let u=d.mapping;if(u===Za||u===Ja)if(e.has(d)){let g=e.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let v=new Er(g.height);return v.fromEquirectangularTexture(i,d),e.set(d,v),d.addEventListener("dispose",c),o(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let u=d.mapping,g=u===Za||u===Ja,v=u===Gi||u===Ss;if(g||v){let m=t.get(d),f=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==f)return n===null&&(n=new As(i)),m=g?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let y=d.image;return g&&y&&y.height>0||v&&y&&l(y)?(n===null&&(n=new As(i)),m=g?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,u){return u===Za?d.mapping=Gi:u===Ja&&(d.mapping=Ss),d}function l(d){let u=0,g=6;for(let v=0;v<g;v++)d[v]!==void 0&&u++;return u===g}function c(d){let u=d.target;u.removeEventListener("dispose",c);let g=e.get(u);g!==void 0&&(e.delete(u),g.dispose())}function h(d){let u=d.target;u.removeEventListener("dispose",h);let g=t.get(u);g!==void 0&&(t.delete(u),g.dispose())}function p(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function F2(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Li("WebGLRenderer: "+n+" extension not supported."),s}}}function O2(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let v=r.get(g);v&&(e.remove(v),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function h(g){let v=g.attributes;for(let m in v)e.update(v[m],i.ARRAY_BUFFER)}function p(g){let v=g.index,m=g.attributes.position,f=0;if(m===void 0)return;let y=v!==null?v.array.length:m.array.length/3-1,T=m.count>=65535?Ks:$s,x=new T(Math.ceil(y/3)*6,1),w=x.array;if(v!==null){let _=v.array;f=v.version;for(let S=0,I=0;S<y;S+=3){let C=_[S+0],L=_[S+1],O=_[S+2];w[I++]=C,w[I++]=L,w[I++]=L,w[I++]=O,w[I++]=O,w[I++]=C}}else{f=m.version;for(let _=0,S=0;_<y;_+=3){let I=_+0,C=_+1,L=_+2;w[S++]=I,w[S++]=C,w[S++]=C,w[S++]=L,w[S++]=L,w[S++]=I}}x.version=f;let A=r.get(g);A&&e.remove(A),r.set(g,x)}function d(g){let v=r.get(g);if(v){let m=g.index;m!==null&&v.version<m.version&&p(g)}else p(g);return r.get(g)}function u(){for(let g in s){let v=s[g].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:d,dispose:u}}function B2(i,e,t){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,d){i.drawElements(n,d,r,p*a),t.update(d,n,1)}function c(p,d,u){u!==0&&(i.drawElementsInstanced(n,d,r,p*a,u),t.update(d,n,u))}function h(p,d,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,p,0,u);let v=0;for(let m=0;m<u;m++)v+=d[m];t.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function z2(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:ze("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function G2(i,e,t){let n=new WeakMap,s=new gt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==p){let I=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let u=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],T=0;u===!0&&(T=1),g===!0&&(T=2),v===!0&&(T=3);let x=o.attributes.position.count*T,w=1;x>e.maxTextureSize&&(w=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let A=new Float32Array(x*w*4*p),_=new Zs(A,x,w,p);_.type=un,_.needsUpdate=!0;let S=T*4;for(let C=0;C<p;C++){let L=m[C],O=f[C],H=y[C],E=x*w*4*C;for(let F=0;F<L.count;F++){let z=F*S;u===!0&&(s.fromBufferAttribute(L,F),A[E+z+0]=s.x,A[E+z+1]=s.y,A[E+z+2]=s.z,A[E+z+3]=0),g===!0&&(s.fromBufferAttribute(O,F),A[E+z+4]=s.x,A[E+z+5]=s.y,A[E+z+6]=s.z,A[E+z+7]=0),v===!0&&(s.fromBufferAttribute(H,F),A[E+z+8]=s.x,A[E+z+9]=s.y,A[E+z+10]=s.z,A[E+z+11]=H.itemSize===4?s.w:1)}}d={count:p,texture:_,size:new ie(x,w)},n.set(o,d),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let u=0;for(let v=0;v<c.length;v++)u+=c[v];let g=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function k2(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,p=c.geometry,d=e.get(c,p);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var V2={[kl]:"LINEAR_TONE_MAPPING",[Vl]:"REINHARD_TONE_MAPPING",[Hl]:"CINEON_TONE_MAPPING",[_r]:"ACES_FILMIC_TONE_MAPPING",[Xl]:"AGX_TONE_MAPPING",[ql]:"NEUTRAL_TONE_MAPPING",[Wl]:"CUSTOM_TONE_MAPPING"};function H2(i,e,t,n,s,r){let a=new jt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new _t;h.setAttribute("position",new Xe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Xe([0,2,0,0,2,0],2));let p=new La({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ie(h,p),u=new gr(-1,1,1,-1,0,1),g=null,v=null,m=!1,f,y=null,T=[],x=!1;this.setSize=function(w,A){a.setSize(w,A),o!==null&&o.setSize(w,A),l!==null&&l.setSize(w,A);for(let _=0;_<T.length;_++){let S=T[_];S.setSize&&S.setSize(w,A)}},this.setEffects=function(w){T=w,x=T.length>0&&T[0].isRenderPass===!0;let A=a.width,_=a.height;T.length>0&&o===null&&(o=new jt(A,_,{type:bn,depthBuffer:!1,stencilBuffer:!1}),l=new jt(A,_,{type:bn,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&T.some(I=>I.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new Yn(A,_),r===!0&&(c.format=Jn,c.type=ki)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let I=0;I<T.length;I++){let C=T[I];C.setSize&&C.setSize(A,_),S&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(w,A){if(m||w.toneMapping===Nn&&T.length===0)return!1;if(y=A,A!==null){let _=A.width,S=A.height;(a.width!==_||a.height!==S)&&this.setSize(_,S)}return x===!1&&w.setRenderTarget(a),f=w.toneMapping,w.toneMapping=Nn,!0},this.hasRenderPass=function(){return x},this.end=function(w,A){w.toneMapping=f,m=!0;let _=a,S=o;for(let I=0;I<T.length;I++){let C=T[I];C.enabled!==!1&&(C.render(w,S,_,A),C.needsSwap!==!1&&(_=S,S=S===o?l:o))}if(g!==w.outputColorSpace||v!==w.toneMapping){g=w.outputColorSpace,v=w.toneMapping,p.defines={},it.getTransfer(g)===lt&&(p.defines.SRGB_TRANSFER="");let I=V2[v];I&&(p.defines[I]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=_.texture,w.setRenderTarget(y),w.render(d,u),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),p.dispose()}}var qh=new qt,Yh=new Yn(1,1),Zh=new tr(1),Jh=new Zs,$h=new Ta,Kh=new er,wh=[],Ah=[],Eh=new Float32Array(16),Rh=new Float32Array(9),Ch=new Float32Array(4);function Es(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=wh[s];if(r===void 0&&(r=new Float32Array(s),wh[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function At(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Et(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Go(i,e){let t=Ah[e];t===void 0&&(t=new Int32Array(e),Ah[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function W2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function X2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;i.uniform2fv(this.addr,e),Et(t,e)}}function q2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(At(t,e))return;i.uniform3fv(this.addr,e),Et(t,e)}}function Y2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;i.uniform4fv(this.addr,e),Et(t,e)}}function Z2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(At(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Et(t,e)}else{if(At(t,n))return;Ch.set(n),i.uniformMatrix2fv(this.addr,!1,Ch),Et(t,n)}}function J2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(At(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Et(t,e)}else{if(At(t,n))return;Rh.set(n),i.uniformMatrix3fv(this.addr,!1,Rh),Et(t,n)}}function $2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(At(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Et(t,e)}else{if(At(t,n))return;Eh.set(n),i.uniformMatrix4fv(this.addr,!1,Eh),Et(t,n)}}function K2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Q2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;i.uniform2iv(this.addr,e),Et(t,e)}}function j2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(At(t,e))return;i.uniform3iv(this.addr,e),Et(t,e)}}function ep(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;i.uniform4iv(this.addr,e),Et(t,e)}}function tp(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function np(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;i.uniform2uiv(this.addr,e),Et(t,e)}}function ip(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(At(t,e))return;i.uniform3uiv(this.addr,e),Et(t,e)}}function sp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;i.uniform4uiv(this.addr,e),Et(t,e)}}function ko(i){return i.version===0&&(i.compareFunction=n1,i.needsUpdate=!0),i}function rp(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ko(Yh):r=qh,t.setTexture2D(e||r,s)}function ap(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||$h,s)}function op(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ko(Zh):r=Kh,t.setTextureCube(e||r,s)}function lp(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Jh,s)}function cp(i){switch(i){case 5126:return W2;case 35664:return X2;case 35665:return q2;case 35666:return Y2;case 35674:return Z2;case 35675:return J2;case 35676:return $2;case 5124:case 35670:return K2;case 35667:case 35671:return Q2;case 35668:case 35672:return j2;case 35669:case 35673:return ep;case 5125:return tp;case 36294:return np;case 36295:return ip;case 36296:return sp;case 35678:case 36198:case 36298:case 36306:case 35682:return rp;case 35679:case 36299:case 36307:return ap;case 35680:case 36300:case 36308:case 36293:return op;case 36289:case 36303:case 36311:case 36292:return lp}}function hp(i,e){i.uniform1fv(this.addr,e)}function up(i,e){let t=Es(e,this.size,2);i.uniform2fv(this.addr,t)}function dp(i,e){let t=Es(e,this.size,3);i.uniform3fv(this.addr,t)}function fp(i,e){let t=Es(e,this.size,4);i.uniform4fv(this.addr,t)}function pp(i,e){let t=Es(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function mp(i,e){let t=Es(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function gp(i,e){let t=Es(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function _p(i,e){i.uniform1iv(this.addr,e)}function xp(i,e){i.uniform2iv(this.addr,e)}function vp(i,e){i.uniform3iv(this.addr,e)}function yp(i,e){i.uniform4iv(this.addr,e)}function Mp(i,e){i.uniform1uiv(this.addr,e)}function Sp(i,e){i.uniform2uiv(this.addr,e)}function bp(i,e){i.uniform3uiv(this.addr,e)}function Tp(i,e){i.uniform4uiv(this.addr,e)}function wp(i,e,t){let n=this.cache,s=e.length,r=Go(t,s);At(n,r)||(i.uniform1iv(this.addr,r),Et(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=ko(Yh):a=qh;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Ap(i,e,t){let n=this.cache,s=e.length,r=Go(t,s);At(n,r)||(i.uniform1iv(this.addr,r),Et(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||$h,r[a])}function Ep(i,e,t){let n=this.cache,s=e.length,r=Go(t,s);At(n,r)||(i.uniform1iv(this.addr,r),Et(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=ko(Zh):a=Kh;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Rp(i,e,t){let n=this.cache,s=e.length,r=Go(t,s);At(n,r)||(i.uniform1iv(this.addr,r),Et(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Jh,r[a])}function Cp(i){switch(i){case 5126:return hp;case 35664:return up;case 35665:return dp;case 35666:return fp;case 35674:return pp;case 35675:return mp;case 35676:return gp;case 5124:case 35670:return _p;case 35667:case 35671:return xp;case 35668:case 35672:return vp;case 35669:case 35673:return yp;case 5125:return Mp;case 36294:return Sp;case 36295:return bp;case 36296:return Tp;case 35678:case 36198:case 36298:case 36306:case 35682:return wp;case 35679:case 36299:case 36307:return Ap;case 35680:case 36300:case 36308:case 36293:return Ep;case 36289:case 36303:case 36311:case 36292:return Rp}}var f1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=cp(t.type)}},p1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Cp(t.type)}},m1=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},u1=/(\w+)(\])?(\[|\.)?/g;function Ih(i,e){i.seq.push(e),i.map[e.id]=e}function Ip(i,e,t){let n=i.name,s=n.length;for(u1.lastIndex=0;;){let r=u1.exec(n),a=u1.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Ih(t,c===void 0?new f1(o,i,e):new p1(o,i,e));break}else{let p=t.map[o];p===void 0&&(p=new m1(o),Ih(t,p)),t=p}}}var ws=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Ip(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Ph(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Pp=37297,Lp=0;function Dp(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Lh=new ke;function Np(i){it._getMatrix(Lh,it.workingColorSpace,i);let e=`mat3( ${Lh.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(i)){case qs:return[e,"LinearTransferOETF"];case lt:return[e,"sRGBTransferOETF"];default:return Be("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Dh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Dp(i.getShaderSource(e),o)}else return r}function Up(i,e){let t=Np(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Fp={[kl]:"Linear",[Vl]:"Reinhard",[Hl]:"Cineon",[_r]:"ACESFilmic",[Xl]:"AgX",[ql]:"Neutral",[Wl]:"Custom"};function Op(i,e){let t=Fp[e];return t===void 0?(Be("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Bo=new D;function Bp(){it.getLuminanceCoefficients(Bo);let i=Bo.x.toFixed(4),e=Bo.y.toFixed(4),t=Bo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zp(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ar).join(`
`)}function Gp(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function kp(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ar(i){return i!==""}function Nh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Uh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Vp=/^[ \t]*#include +<([\w\d./]+)>/gm;function g1(i){return i.replace(Vp,Hp)}function Hp(i,e){let t=Ze[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return g1(t)}var Wp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fh(i){return i.replace(Wp,Xp)}function Xp(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Oh(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var qp={[Oi]:"SHADOWMAP_TYPE_PCF",[ys]:"SHADOWMAP_TYPE_VSM"};function Yp(i){return qp[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Zp={[Ss]:"ENVMAP_MODE_REFRACTION"};function Jp(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Zp[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var $p={[Gl]:"ENVMAP_BLENDING_MULTIPLY",[$c]:"ENVMAP_BLENDING_MIX",[Kc]:"ENVMAP_BLENDING_ADD"};function Kp(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":$p[i.combine]||"ENVMAP_BLENDING_NONE"}function Qp(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Yp(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Jp(t),p=Kp(t),d=zp(t),u=Gp(r),g=s.createProgram(),v,m,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(Ar).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(Ar).join(`
`),m.length>0&&(m+=`
`)):(v=[Oh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ar).join(`
`),m=[Oh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Nn?"#define TONE_MAPPING":"",t.toneMapping!==Nn?Ze.tonemapping_pars_fragment:"",t.toneMapping!==Nn?Op("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,Up("linearToOutputTexel",t.outputColorSpace),Bp(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ar).join(`
`)),a=g1(a),a=Nh(a,t),a=Uh(a,t),o=g1(o),o=Nh(o,t),o=Uh(o,t),a=Fh(a),o=Fh(o),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===i1?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===i1?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=f+v+a,T=f+m+o,x=Ph(s,s.VERTEX_SHADER,y),w=Ph(s,s.FRAGMENT_SHADER,T);s.attachShader(g,x),s.attachShader(g,w),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function A(C){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(g)||"",O=s.getShaderInfoLog(x)||"",H=s.getShaderInfoLog(w)||"",E=L.trim(),F=O.trim(),z=H.trim(),B=!0,ee=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,x,w);else{let G=Dh(s,x,"vertex"),Z=Dh(s,w,"fragment");ze("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+E+`
`+G+`
`+Z)}else E!==""?Be("WebGLProgram: Program Info Log:",E):(F===""||z==="")&&(ee=!1);ee&&(C.diagnostics={runnable:B,programLog:E,vertexShader:{log:F,prefix:v},fragmentShader:{log:z,prefix:m}})}s.deleteShader(x),s.deleteShader(w),_=new ws(s,g),S=kp(s,g)}let _;this.getUniforms=function(){return _===void 0&&A(this),_};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(g,Pp)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Lp++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=x,this.fragmentShader=w,this}var jp=0,_1=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new x1(e),t.set(e,n)),n}},x1=class{constructor(e){this.id=jp++,this.code=e,this.usedTimes=0}};function e3(i){return i===Mi||i===br||i===Tr}function t3(i,e,t,n,s,r){let a=new Js,o=new _1,l=new Set,c=[],h=new Map,p=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,S,I,C,L,O){let H=C.fog,E=L.geometry,F=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,z=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,B=e.get(_.envMap||F,z),ee=d[_.type],G=n.precision;_.precision!==null&&(G=n.getMaxPrecision(_.precision),G!==_.precision&&Be("WebGLProgram.getParameters:",_.precision,"not supported, using",G,"instead."));let Z=E.morphAttributes.position||E.morphAttributes.normal||E.morphAttributes.color,Q=Z!==void 0?Z.length:0,xe=0;E.morphAttributes.position!==void 0&&(xe=1),E.morphAttributes.normal!==void 0&&(xe=2),E.morphAttributes.color!==void 0&&(xe=3);let Te,q,_e,we;if(ee){let ye=Fn[ee];Te=ye.vertexShader,q=ye.fragmentShader}else{Te=_.vertexShader,q=_.fragmentShader;let ye=o.getVertexShaderStage(_),ct=o.getFragmentShaderStage(_);o.update(_,ye,ct),_e=ye.id,we=ct.id}let Ne=i.getRenderTarget(),ve=i.state.buffers.depth.getReversed(),Ue=L.isInstancedMesh===!0,pt=L.isBatchedMesh===!0,Oe=!!_.map,Je=!!_.matcap,Qe=!!B,te=Qe&&B.isPMREMTexture===!0,ce=!!_.aoMap,ae=!!_.lightMap,be=!!_.bumpMap&&_.wireframe===!1,ge=!!_.normalMap,We=!!_.displacementMap,Pe=!!_.emissiveMap,je=!!_.metalnessMap,et=!!_.roughnessMap,at=_.anisotropy>0,U=_.clearcoat>0,bt=_.diffuseRoughness>0,Ke=_.dispersion>0,ut=_.retroreflectivity>0,fe=_.iridescence>0,yt=_.sheen>0,Fe=_.transmission>0,Ge=at&&!!_.anisotropyMap,R=U&&!!_.clearcoatMap,M=U&&!!_.clearcoatNormalMap,V=U&&!!_.clearcoatRoughnessMap,ne=bt&&!!_.diffuseRoughnessMap,j=fe&&!!_.iridescenceMap,oe=fe&&!!_.iridescenceThicknessMap,pe=yt&&!!_.sheenColorMap,J=yt&&!!_.sheenRoughnessMap,$=!!_.specularMap,he=!!_.specularColorMap,P=!!_.specularIntensityMap,K=Fe&&!!_.transmissionMap,Y=Fe&&!!_.thicknessMap,ue=!!_.gradientMap,re=!!_.alphaMap,le=_.alphaTest>0,Le=!!_.alphaHash,Ye=!!_.extensions,se=Nn;_.toneMapped&&(Ne===null||Ne.isXRRenderTarget===!0)&&(se=i.toneMapping);let De=te?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,qe={shaderID:ee,shaderType:_.type,shaderName:_.name,vertexShader:Te,fragmentShader:q,defines:_.defines,customVertexShaderID:_e,customFragmentShaderID:we,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:G,batching:pt,batchingColor:pt&&L._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&L.instanceColor!==null,instancingMorph:Ue&&L.morphTexture!==null,outputColorSpace:Ne===null?i.outputColorSpace:Ne.isXRRenderTarget===!0?Ne.texture.colorSpace:it.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Oe,matcap:Je,envMap:Qe,envMapMode:Qe&&B.mapping,envMapPMREM:te,envMapMaxLod:te?De.length-1:null,envMapSize:te?De[0].width:null,aoMap:ce,lightMap:ae,bumpMap:be,normalMap:ge,displacementMap:We,emissiveMap:Pe,normalMapObjectSpace:ge&&_.normalMapType===eh,normalMapTangentSpace:ge&&_.normalMapType===Uo,packedNormalMap:ge&&_.normalMapType===Uo&&e3(_.normalMap.format),metalnessMap:je,roughnessMap:et,anisotropy:at,anisotropyMap:Ge,clearcoat:U,clearcoatMap:R,clearcoatNormalMap:M,clearcoatRoughnessMap:V,diffuseRoughness:bt,diffuseRoughnessMap:ne,dispersion:Ke,retroreflection:ut,iridescence:fe,iridescenceMap:j,iridescenceThicknessMap:oe,sheen:yt,sheenColorMap:pe,sheenRoughnessMap:J,specularMap:$,specularColorMap:he,specularIntensityMap:P,transmission:Fe,transmissionMap:K,thicknessMap:Y,gradientMap:ue,opaque:_.transparent===!1&&_.blending===Ms&&_.alphaToCoverage===!1,alphaMap:re,alphaTest:le,alphaHash:Le,combine:_.combine,mapUv:Oe&&u(_.map.channel),aoMapUv:ce&&u(_.aoMap.channel),lightMapUv:ae&&u(_.lightMap.channel),bumpMapUv:be&&u(_.bumpMap.channel),normalMapUv:ge&&u(_.normalMap.channel),displacementMapUv:We&&u(_.displacementMap.channel),emissiveMapUv:Pe&&u(_.emissiveMap.channel),metalnessMapUv:je&&u(_.metalnessMap.channel),roughnessMapUv:et&&u(_.roughnessMap.channel),anisotropyMapUv:Ge&&u(_.anisotropyMap.channel),clearcoatMapUv:R&&u(_.clearcoatMap.channel),clearcoatNormalMapUv:M&&u(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&u(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ne&&u(_.diffuseRoughnessMap.channel),iridescenceMapUv:j&&u(_.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&u(_.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&u(_.sheenColorMap.channel),sheenRoughnessMapUv:J&&u(_.sheenRoughnessMap.channel),specularMapUv:$&&u(_.specularMap.channel),specularColorMapUv:he&&u(_.specularColorMap.channel),specularIntensityMapUv:P&&u(_.specularIntensityMap.channel),transmissionMapUv:K&&u(_.transmissionMap.channel),thicknessMapUv:Y&&u(_.thicknessMap.channel),alphaMapUv:re&&u(_.alphaMap.channel),vertexTangents:!!E.attributes.tangent&&(ge||at),vertexNormals:!!E.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!E.attributes.color&&E.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!E.attributes.uv&&(Oe||re),fog:!!H,useFog:_.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||E.attributes.normal===void 0&&ge===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:ve,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:E.attributes.position!==void 0,morphTargets:E.morphAttributes.position!==void 0,morphNormals:E.morphAttributes.normal!==void 0,morphColors:E.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:xe,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:O.filter(ye=>ye.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:se,decodeVideoTexture:Oe&&_.map.isVideoTexture===!0&&it.getTransfer(_.map.colorSpace)===lt,decodeVideoTextureEmissive:Pe&&_.emissiveMap.isVideoTexture===!0&&it.getTransfer(_.emissiveMap.colorSpace)===lt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===St,flipSided:_.side===Mt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ye&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ye&&_.extensions.multiDraw===!0||pt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return qe.vertexUv1s=l.has(1),qe.vertexUv2s=l.has(2),qe.vertexUv3s=l.has(3),l.clear(),qe}function v(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let I in _.defines)S.push(I),S.push(_.defines[I]);return _.isRawShaderMaterial===!1&&(m(S,_),f(S,_),S.push(i.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function m(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function f(_,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function y(_){let S=d[_.type],I;if(S){let C=Fn[S];I=xh.clone(C.uniforms)}else I=_.uniforms;return I}function T(_,S){let I=h.get(S);return I!==void 0?++I.usedTimes:(I=new Qp(i,S,_,s),c.push(I),h.set(S,I)),I}function x(_){if(--_.usedTimes===0){let S=c.indexOf(_);c[S]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function w(_){o.remove(_)}function A(){o.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:y,acquireProgram:T,releaseProgram:x,releaseShaderCache:w,programs:c,dispose:A}}function n3(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function i3(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Bh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function zh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let u=0;return d.isInstancedMesh&&(u+=2),d.isSkinnedMesh&&(u+=1),u}function o(d,u,g,v,m,f){let y=i[e];return y===void 0?(y={id:d.id,object:d,geometry:u,material:g,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:m,group:f},i[e]=y):(y.id=d.id,y.object=d,y.geometry=u,y.material=g,y.materialVariant=a(d),y.groupOrder=v,y.renderOrder=d.renderOrder,y.z=m,y.group=f),e++,y}function l(d,u,g,v,m,f,y){y.reversedDepth===!0&&(m=-m);let T=o(d,u,g,v,m,f);g.transmission>0?n.push(T):g.transparent===!0?s.push(T):t.push(T)}function c(d,u,g,v,m,f){let y=o(d,u,g,v,m,f);g.transmission>0?n.unshift(y):g.transparent===!0?s.unshift(y):t.unshift(y)}function h(d,u){t.length>1&&t.sort(d||i3),n.length>1&&n.sort(u||Bh),s.length>1&&s.sort(u||Bh)}function p(){for(let d=e,u=i.length;d<u;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:p,sort:h}}function s3(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new zh,i.set(n,[a])):s>=r.length?(a=new zh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function r3(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new He};break;case"SpotLight":t={position:new D,direction:new D,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function a3(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var o3=0;function l3(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function c3(i){let e=new r3,t=a3(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);let s=new D,r=new ht,a=new ht;function o(c){let h=0,p=0,d=0;for(let O=0;O<9;O++)n.probe[O].set(0,0,0);let u=0,g=0,v=0,m=0,f=0,y=0,T=0,x=0,w=0,A=0,_=0,S=0,I=0,C=0;c.sort(l3);for(let O=0,H=c.length;O<H;O++){let E=c[O],F=E.color,z=E.intensity,B=E.distance,ee=null;if(E.shadow&&E.shadow.map&&(E.shadow.map.texture.format===Mi?ee=E.shadow.map.texture:ee=E.shadow.map.depthTexture||E.shadow.map.texture),E.isAmbientLight)h+=F.r*z,p+=F.g*z,d+=F.b*z;else if(E.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(E.sh.coefficients[G],z);C++}else if(E.isSunLight){let G=e.get(E);if(G.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let Z=E.shadow,Q=t.get(E);Q.shadowIntensity=Z.intensity,Q.shadowBias=Z.bias,Q.shadowNormalBias=Z.normalBias,Q.shadowRadius=Z.radius,Q.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),n.sunShadow[g]=Q,n.sunShadowMap[g]=ee;let xe=Z.getViewportCount();for(let Te=0;Te<xe;Te++)n.sunShadowMatrix[v+Te]=Z.getMatrix(Te),n.sunShadowCascade[v+Te]=Z._cascadeData[Te];v+=xe,g++}n.sun[u]=G,u++}else if(E.isDirectionalLight){let G=e.get(E);if(G.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let Z=E.shadow,Q=t.get(E);Q.shadowIntensity=Z.intensity,Q.shadowBias=Z.bias,Q.shadowNormalBias=Z.normalBias,Q.shadowRadius=Z.radius,Q.shadowMapSize=Z.mapSize,n.directionalShadow[m]=Q,n.directionalShadowMap[m]=ee,n.directionalShadowMatrix[m]=E.shadow.matrix,w++}n.directional[m]=G,m++}else if(E.isSpotLight){let G=e.get(E);G.position.setFromMatrixPosition(E.matrixWorld),G.color.copy(F).multiplyScalar(z),G.distance=B,G.coneCos=Math.cos(E.angle),G.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),G.decay=E.decay,n.spot[y]=G;let Z=E.shadow;if(E.map&&(n.spotLightMap[S]=E.map,S++,Z.updateMatrices(E),E.castShadow&&I++),n.spotLightMatrix[y]=Z.matrix,E.castShadow){let Q=t.get(E);Q.shadowIntensity=Z.intensity,Q.shadowBias=Z.bias,Q.shadowNormalBias=Z.normalBias,Q.shadowRadius=Z.radius,Q.shadowMapSize=Z.mapSize,n.spotShadow[y]=Q,n.spotShadowMap[y]=ee,_++}y++}else if(E.isRectAreaLight){let G=e.get(E);G.color.copy(F).multiplyScalar(z),G.halfWidth.set(E.width*.5,0,0),G.halfHeight.set(0,E.height*.5,0),n.rectArea[T]=G,T++}else if(E.isPointLight){let G=e.get(E);if(G.color.copy(E.color).multiplyScalar(E.intensity),G.distance=E.distance,G.decay=E.decay,E.castShadow){let Z=E.shadow,Q=t.get(E);Q.shadowIntensity=Z.intensity,Q.shadowBias=Z.bias,Q.shadowNormalBias=Z.normalBias,Q.shadowRadius=Z.radius,Q.shadowMapSize=Z.mapSize,Q.shadowCameraNear=Z.camera.near,Q.shadowCameraFar=Z.camera.far,n.pointShadow[f]=Q,n.pointShadowMap[f]=ee,n.pointShadowMatrix[f]=E.shadow.matrix,A++}n.point[f]=G,f++}else if(E.isHemisphereLight){let G=e.get(E);G.skyColor.copy(E.color).multiplyScalar(z),G.groundColor.copy(E.groundColor).multiplyScalar(z),n.hemi[x]=G,x++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Me.LTC_FLOAT_1,n.rectAreaLTC2=Me.LTC_FLOAT_2):(n.rectAreaLTC1=Me.LTC_HALF_1,n.rectAreaLTC2=Me.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=p,n.ambient[2]=d;let L=n.hash;(L.sunLength!==u||L.directionalLength!==m||L.pointLength!==f||L.spotLength!==y||L.rectAreaLength!==T||L.hemiLength!==x||L.numSunShadows!==g||L.numDirectionalShadows!==w||L.numPointShadows!==A||L.numSpotShadows!==_||L.numSpotMaps!==S||L.numLightProbes!==C)&&(n.sun.length=u,n.directional.length=m,n.spot.length=y,n.rectArea.length=T,n.point.length=f,n.hemi.length=x,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+S-I,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=C,L.sunLength=u,L.directionalLength=m,L.pointLength=f,L.spotLength=y,L.rectAreaLength=T,L.hemiLength=x,L.numSunShadows=g,L.numDirectionalShadows=w,L.numPointShadows=A,L.numSpotShadows=_,L.numSpotMaps=S,L.numLightProbes=C,n.version=o3++)}function l(c,h){let p=0,d=0,u=0,g=0,v=0,m=0,f=h.matrixWorldInverse;for(let y=0,T=c.length;y<T;y++){let x=c[y];if(x.isSunLight){let w=n.sun[p];w.direction.setFromMatrixPosition(x.matrixWorld),w.direction.transformDirection(f),p++}else if(x.isDirectionalLight){let w=n.directional[d];w.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(f),d++}else if(x.isSpotLight){let w=n.spot[g];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(f),w.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(f),g++}else if(x.isRectAreaLight){let w=n.rectArea[v];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(f),a.identity(),r.copy(x.matrixWorld),r.premultiply(f),a.extractRotation(r),w.halfWidth.set(x.width*.5,0,0),w.halfHeight.set(0,x.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),v++}else if(x.isPointLight){let w=n.point[u];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(f),u++}else if(x.isHemisphereLight){let w=n.hemi[m];w.direction.setFromMatrixPosition(x.matrixWorld),w.direction.transformDirection(f),m++}}}return{setup:o,setupView:l,state:n}}function Gh(i){let e=new c3(i),t=[],n=[],s=[];function r(p){h.camera=p,t.length=0,n.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):t.push(p)}function o(p){n.push(p)}function l(){e.setup(t),s.sort((p,d)=>p.priority-d.priority||p.id-d.id)}function c(p){e.setupView(t,p)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function h3(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Gh(i),e.set(s,[o])):r>=a.length?(o=new Gh(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var u3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,d3=`uniform sampler2D shadow_pass;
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
}`,f3=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],p3=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],kh=new ht,wr=new D,d1=new D;function m3(i,e,t){let n=new fi,s=new ie,r=new ie,a=new gt,o=new Da,l=new Na,c={},h=t.maxTextureSize,p={[Dn]:Mt,[Mt]:Dn,[St]:St},d=new ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ie},radius:{value:4}},vertexShader:u3,fragmentShader:d3}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let g=new _t;g.setAttribute("position",new Dt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ie(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Oi;let f=this.type;this.render=function(A,_,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;this.type===Pc&&(Be("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Oi);let I=i.getRenderTarget(),C=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Bi),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let H=f!==this.type;H&&_.traverse(function(E){E.material&&(Array.isArray(E.material)?E.material.forEach(F=>F.needsUpdate=!0):E.material.needsUpdate=!0)});for(let E=0,F=A.length;E<F;E++){let z=A[E],B=z.shadow;if(B===void 0){Be("WebGLShadowMap:",z,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let ee=B.getFrameExtents();s.multiply(ee),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ee.x),s.x=r.x*ee.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ee.y),s.y=r.y*ee.y,B.mapSize.y=r.y));let G=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=G,B.map===null||H===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===ys){if(z.isPointLight){Be("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new jt(s.x,s.y,{format:Mi,type:bn,minFilter:Xt,magFilter:Xt,generateMipmaps:!1}),B.map.texture.name=z.name+".shadowMap",B.map.depthTexture=new Yn(s.x,s.y,un),B.map.depthTexture.name=z.name+".shadowMapDepth",B.map.depthTexture.format=qn,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Pt,B.map.depthTexture.magFilter=Pt}else z.isPointLight?(B.map=new Er(s.x),B.map.depthTexture=new tr(s.x,Sn)):(B.map=new jt(s.x,s.y),B.map.depthTexture=new Yn(s.x,s.y,Sn)),B.map.depthTexture.name=z.name+".shadowMap",B.map.depthTexture.format=qn,this.type===Oi?(B.map.depthTexture.compareFunction=G?t1:e1,B.map.depthTexture.minFilter=Xt,B.map.depthTexture.magFilter=Xt):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Pt,B.map.depthTexture.magFilter=Pt);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let Z=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();z.isPointLight!==!0&&B.updateMatrices(z,S);let Q=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:S.layers;for(let xe=0;xe<Z;xe++){let Te=B.getCamera(xe);if(z.isPointLight){let q=B.camera,_e=B.matrix,we=z.distance||q.far;we!==q.far&&(q.far=we,q.updateProjectionMatrix()),wr.setFromMatrixPosition(z.matrixWorld),q.position.copy(wr),d1.copy(q.position),d1.add(f3[xe]),q.up.copy(p3[xe]),q.lookAt(d1),q.updateMatrixWorld(),_e.makeTranslation(-wr.x,-wr.y,-wr.z),kh.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),B._frustum.setFromProjectionMatrix(kh,q.coordinateSystem,q.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,xe),i.clear();else{xe===0&&(i.setRenderTarget(B.map),i.clear());let q=B.getViewport(xe);a.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),O.viewport(a)}n=B.getFrustum(xe),x(_,S,Te,z,Q,this.type)}B.isPointLightShadow!==!0&&this.type===ys&&y(B,S),B.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(I,C,L)};function y(A,_){let S=e.update(v);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,u.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),A.mapPass===null?A.mapPass=new jt(s.x,s.y,{format:Mi,type:bn}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),d.uniforms.shadow_pass.value=A.map.depthTexture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(_,null,S,d,v,null),u.uniforms.shadow_pass.value=A.mapPass.texture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(_,null,S,u,v,null)}function T(A,_,S,I){let C=null,L=S.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(L!==void 0)C=L;else if(C=S.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let O=C.uuid,H=_.uuid,E=c[O];E===void 0&&(E={},c[O]=E);let F=E[H];F===void 0&&(F=C.clone(),E[H]=F,_.addEventListener("dispose",w)),C=F}if(C.visible=_.visible,C.wireframe=_.wireframe,I===ys?C.side=_.shadowSide!==null?_.shadowSide:_.side:C.side=_.shadowSide!==null?_.shadowSide:p[_.side],C.alphaMap=_.alphaMap,C.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,C.map=_.map,C.clipShadows=_.clipShadows,C.clippingPlanes=_.clippingPlanes,C.clipIntersection=_.clipIntersection,C.displacementMap=_.displacementMap,C.displacementScale=_.displacementScale,C.displacementBias=_.displacementBias,C.wireframeLinewidth=_.wireframeLinewidth,C.linewidth=_.linewidth,S.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let O=i.properties.get(C);O.light=S}return C}function x(A,_,S,I,C,L){if(A.visible===!1)return;if(A.layers.test(C)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&L===ys)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,A.matrixWorld);let E=e.update(A),F=A.material;if(Array.isArray(F)){let z=E.groups;for(let B=0,ee=z.length;B<ee;B++){let G=z[B],Z=F[G.materialIndex];if(Z&&Z.visible){let Q=T(A,Z,I,L);A.onBeforeShadow(i,A,_,S,E,Q,G),i.renderBufferDirect(S,null,E,Q,A,G),A.onAfterShadow(i,A,_,S,E,Q,G)}}}else if(F.visible){let z=T(A,F,I,L);A.onBeforeShadow(i,A,_,S,E,z,null),i.renderBufferDirect(S,null,E,z,A,null),A.onAfterShadow(i,A,_,S,E,z,null)}}let H=A.children;for(let E=0,F=H.length;E<F;E++)x(H[E],_,S,I,C,L)}function w(A){A.target.removeEventListener("dispose",w);for(let S in c){let I=c[S],C=A.target.uuid;C in I&&(I[C].dispose(),delete I[C])}}}function g3(i,e){function t(){let P=!1,K=new gt,Y=null,ue=new gt(0,0,0,0);return{setMask:function(re){Y!==re&&!P&&(i.colorMask(re,re,re,re),Y=re)},setLocked:function(re){P=re},setClear:function(re,le,Le,Ye,se){se===!0&&(re*=Ye,le*=Ye,Le*=Ye),K.set(re,le,Le,Ye),ue.equals(K)===!1&&(i.clearColor(re,le,Le,Ye),ue.copy(K))},reset:function(){P=!1,Y=null,ue.set(-1,0,0,0)}}}function n(){let P=!1,K=!1,Y=null,ue=null,re=null;return{setReversed:function(le){if(K!==le){let Le=e.get("EXT_clip_control");le?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),K=le;let Ye=re;re=null,this.setClear(Ye)}},getReversed:function(){return K},setTest:function(le){le?ve(i.DEPTH_TEST):Ue(i.DEPTH_TEST)},setMask:function(le){Y!==le&&!P&&(i.depthMask(le),Y=le)},setFunc:function(le){if(K&&(le=uh[le]),ue!==le){switch(le){case da:i.depthFunc(i.NEVER);break;case fa:i.depthFunc(i.ALWAYS);break;case pa:i.depthFunc(i.LESS);break;case ls:i.depthFunc(i.LEQUAL);break;case ma:i.depthFunc(i.EQUAL);break;case ga:i.depthFunc(i.GEQUAL);break;case _a:i.depthFunc(i.GREATER);break;case xa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ue=le}},setLocked:function(le){P=le},setClear:function(le){re!==le&&(re=le,K&&(le=1-le),i.clearDepth(le))},reset:function(){P=!1,Y=null,ue=null,re=null,K=!1}}}function s(){let P=!1,K=null,Y=null,ue=null,re=null,le=null,Le=null,Ye=null,se=null;return{setTest:function(De){P||(De?ve(i.STENCIL_TEST):Ue(i.STENCIL_TEST))},setMask:function(De){K!==De&&!P&&(i.stencilMask(De),K=De)},setFunc:function(De,qe,ye){(Y!==De||ue!==qe||re!==ye)&&(i.stencilFunc(De,qe,ye),Y=De,ue=qe,re=ye)},setOp:function(De,qe,ye){(le!==De||Le!==qe||Ye!==ye)&&(i.stencilOp(De,qe,ye),le=De,Le=qe,Ye=ye)},setLocked:function(De){P=De},setClear:function(De){se!==De&&(i.clearStencil(De),se=De)},reset:function(){P=!1,K=null,Y=null,ue=null,re=null,le=null,Le=null,Ye=null,se=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},p={},d={},u=new WeakMap,g=[],v=null,m=!1,f=null,y=null,T=null,x=null,w=null,A=null,_=null,S=new He(0,0,0),I=0,C=!1,L=null,O=null,H=null,E=null,F=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,ee=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(G)[1]),B=ee>=1):G.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),B=ee>=2);let Z=null,Q={},xe=i.getParameter(i.SCISSOR_BOX),Te=i.getParameter(i.VIEWPORT),q=new gt().fromArray(xe),_e=new gt().fromArray(Te);function we(P,K,Y,ue){let re=new Uint8Array(4),le=i.createTexture();i.bindTexture(P,le),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Le=0;Le<Y;Le++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(K,0,i.RGBA,1,1,ue,0,i.RGBA,i.UNSIGNED_BYTE,re):i.texImage2D(K+Le,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,re);return le}let Ne={};Ne[i.TEXTURE_2D]=we(i.TEXTURE_2D,i.TEXTURE_2D,1),Ne[i.TEXTURE_CUBE_MAP]=we(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ne[i.TEXTURE_2D_ARRAY]=we(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ne[i.TEXTURE_3D]=we(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ve(i.DEPTH_TEST),a.setFunc(ls),be(!1),ge(Nl),ve(i.CULL_FACE),ce(Bi);function ve(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function Ue(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function pt(P,K){return d[P]!==K?(i.bindFramebuffer(P,K),d[P]=K,P===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=K),P===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=K),!0):!1}function Oe(P,K){let Y=g,ue=!1;if(P){Y=u.get(K),Y===void 0&&(Y=[],u.set(K,Y));let re=P.textures;if(Y.length!==re.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let le=0,Le=re.length;le<Le;le++)Y[le]=i.COLOR_ATTACHMENT0+le;Y.length=re.length,ue=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,ue=!0);ue&&i.drawBuffers(Y)}function Je(P){return v!==P?(i.useProgram(P),v=P,!0):!1}let Qe={[zi]:i.FUNC_ADD,[Dc]:i.FUNC_SUBTRACT,[Nc]:i.FUNC_REVERSE_SUBTRACT};Qe[Uc]=i.MIN,Qe[Fc]=i.MAX;let te={[Oc]:i.ZERO,[Bc]:i.ONE,[zc]:i.SRC_COLOR,[Bl]:i.SRC_ALPHA,[Xc]:i.SRC_ALPHA_SATURATE,[Hc]:i.DST_COLOR,[kc]:i.DST_ALPHA,[Gc]:i.ONE_MINUS_SRC_COLOR,[zl]:i.ONE_MINUS_SRC_ALPHA,[Wc]:i.ONE_MINUS_DST_COLOR,[Vc]:i.ONE_MINUS_DST_ALPHA,[qc]:i.CONSTANT_COLOR,[Yc]:i.ONE_MINUS_CONSTANT_COLOR,[Zc]:i.CONSTANT_ALPHA,[Jc]:i.ONE_MINUS_CONSTANT_ALPHA};function ce(P,K,Y,ue,re,le,Le,Ye,se,De){if(P===Bi){m===!0&&(Ue(i.BLEND),m=!1);return}if(m===!1&&(ve(i.BLEND),m=!0),P!==Lc){if(P!==f||De!==C){if((y!==zi||w!==zi)&&(i.blendEquation(i.FUNC_ADD),y=zi,w=zi),De)switch(P){case Ms:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ul:i.blendFunc(i.ONE,i.ONE);break;case Fl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ol:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ze("WebGLState: Invalid blending: ",P);break}else switch(P){case Ms:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ul:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Fl:ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ol:ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ze("WebGLState: Invalid blending: ",P);break}T=null,x=null,A=null,_=null,S.set(0,0,0),I=0,f=P,C=De}return}re=re||K,le=le||Y,Le=Le||ue,(K!==y||re!==w)&&(i.blendEquationSeparate(Qe[K],Qe[re]),y=K,w=re),(Y!==T||ue!==x||le!==A||Le!==_)&&(i.blendFuncSeparate(te[Y],te[ue],te[le],te[Le]),T=Y,x=ue,A=le,_=Le),(Ye.equals(S)===!1||se!==I)&&(i.blendColor(Ye.r,Ye.g,Ye.b,se),S.copy(Ye),I=se),f=P,C=!1}function ae(P,K){P.side===St?Ue(i.CULL_FACE):ve(i.CULL_FACE);let Y=P.side===Mt;K&&(Y=!Y),be(Y),P.blending===Ms&&P.transparent===!1?ce(Bi):ce(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let ue=P.stencilWrite;o.setTest(ue),ue&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Pe(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?ve(i.SAMPLE_ALPHA_TO_COVERAGE):Ue(i.SAMPLE_ALPHA_TO_COVERAGE)}function be(P){L!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),L=P)}function ge(P){P!==Cc?(ve(i.CULL_FACE),P!==O&&(P===Nl?i.cullFace(i.BACK):P===Ic?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ue(i.CULL_FACE),O=P}function We(P){P!==H&&(B&&i.lineWidth(P),H=P)}function Pe(P,K,Y){P?(ve(i.POLYGON_OFFSET_FILL),(E!==K||F!==Y)&&(E=K,F=Y,a.getReversed()&&(K=-K,Y=-Y),i.polygonOffset(K,Y))):Ue(i.POLYGON_OFFSET_FILL)}function je(P){P?ve(i.SCISSOR_TEST):Ue(i.SCISSOR_TEST)}function et(P){P===void 0&&(P=i.TEXTURE0+z-1),Z!==P&&(i.activeTexture(P),Z=P)}function at(P,K,Y){Y===void 0&&(Z===null?Y=i.TEXTURE0+z-1:Y=Z);let ue=Q[Y];ue===void 0&&(ue={type:void 0,texture:void 0},Q[Y]=ue),(ue.type!==P||ue.texture!==K)&&(Z!==Y&&(i.activeTexture(Y),Z=Y),i.bindTexture(P,K||Ne[P]),ue.type=P,ue.texture=K)}function U(){let P=Q[Z];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function bt(){try{i.compressedTexImage2D(...arguments)}catch(P){ze("WebGLState:",P)}}function Ke(){try{i.compressedTexImage3D(...arguments)}catch(P){ze("WebGLState:",P)}}function ut(){try{i.texSubImage2D(...arguments)}catch(P){ze("WebGLState:",P)}}function fe(){try{i.texSubImage3D(...arguments)}catch(P){ze("WebGLState:",P)}}function yt(){try{i.compressedTexSubImage2D(...arguments)}catch(P){ze("WebGLState:",P)}}function Fe(){try{i.compressedTexSubImage3D(...arguments)}catch(P){ze("WebGLState:",P)}}function Ge(){try{i.texStorage2D(...arguments)}catch(P){ze("WebGLState:",P)}}function R(){try{i.texStorage3D(...arguments)}catch(P){ze("WebGLState:",P)}}function M(){try{i.texImage2D(...arguments)}catch(P){ze("WebGLState:",P)}}function V(){try{i.texImage3D(...arguments)}catch(P){ze("WebGLState:",P)}}function ne(P){return p[P]!==void 0?p[P]:i.getParameter(P)}function j(P,K){p[P]!==K&&(i.pixelStorei(P,K),p[P]=K)}function oe(P){q.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),q.copy(P))}function pe(P){_e.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),_e.copy(P))}function J(P,K){let Y=c.get(K);Y===void 0&&(Y=new WeakMap,c.set(K,Y));let ue=Y.get(P);ue===void 0&&(ue=i.getUniformBlockIndex(K,P.name),i.uniformBlockBinding(K,ue,ue),Y.set(P,ue))}function $(P,K,Y){let re=c.get(K).get(P);l[re]!==Y&&(i.bindBufferBase(i.UNIFORM_BUFFER,re,Y),l[re]=Y)}function he(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},p={},Z=null,Q={},d={},l={},u=new WeakMap,g=[],v=null,m=!1,f=null,y=null,T=null,x=null,w=null,A=null,_=null,S=new He(0,0,0),I=0,C=!1,L=null,O=null,H=null,E=null,F=null,q.set(0,0,i.canvas.width,i.canvas.height),_e.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ve,disable:Ue,bindFramebuffer:pt,drawBuffers:Oe,useProgram:Je,setBlending:ce,setMaterial:ae,setFlipSided:be,setCullFace:ge,setLineWidth:We,setPolygonOffset:Pe,setScissorTest:je,activeTexture:et,bindTexture:at,unbindTexture:U,compressedTexImage2D:bt,compressedTexImage3D:Ke,texImage2D:M,texImage3D:V,pixelStorei:j,getParameter:ne,updateUBOMapping:J,uniformBlockBinding:$,texStorage2D:Ge,texStorage3D:R,texSubImage2D:ut,texSubImage3D:fe,compressedTexSubImage2D:yt,compressedTexSubImage3D:Fe,scissor:oe,viewport:pe,reset:he}}function _3(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ie,h=new WeakMap,p=new Set,d,u=new WeakMap,g=new Set,v=new FinalizationRegistry(R=>g.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(R,M){return m?new OffscreenCanvas(R,M):Ys("canvas")}function y(R,M,V){let ne=1,j=Ge(R);if((j.width>V||j.height>V)&&(ne=V/Math.max(j.width,j.height)),ne<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let oe=Math.floor(ne*j.width),pe=Math.floor(ne*j.height);d===void 0&&(d=f(oe,pe));let J=M?f(oe,pe):d;return J.width=oe,J.height=pe,J.getContext("2d").drawImage(R,0,0,oe,pe),Be("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+oe+"x"+pe+")."),J}else return"data"in R&&Be("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),R;return R}function T(R){return R.generateMipmaps}function x(R){i.generateMipmap(R)}function w(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(R,M,V,ne,j,oe=!1){if(R!==null){if(i[R]!==void 0)return i[R];Be("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let pe;ne&&(pe=e.get("EXT_texture_norm16"),pe||Be("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=M;if(M===i.RED&&(V===i.FLOAT&&(J=i.R32F),V===i.HALF_FLOAT&&(J=i.R16F),V===i.UNSIGNED_BYTE&&(J=i.R8),V===i.UNSIGNED_SHORT&&pe&&(J=pe.R16_EXT),V===i.SHORT&&pe&&(J=pe.R16_SNORM_EXT)),M===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.R8UI),V===i.UNSIGNED_SHORT&&(J=i.R16UI),V===i.UNSIGNED_INT&&(J=i.R32UI),V===i.BYTE&&(J=i.R8I),V===i.SHORT&&(J=i.R16I),V===i.INT&&(J=i.R32I)),M===i.RG&&(V===i.FLOAT&&(J=i.RG32F),V===i.HALF_FLOAT&&(J=i.RG16F),V===i.UNSIGNED_BYTE&&(J=i.RG8),V===i.UNSIGNED_SHORT&&pe&&(J=pe.RG16_EXT),V===i.SHORT&&pe&&(J=pe.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RG8UI),V===i.UNSIGNED_SHORT&&(J=i.RG16UI),V===i.UNSIGNED_INT&&(J=i.RG32UI),V===i.BYTE&&(J=i.RG8I),V===i.SHORT&&(J=i.RG16I),V===i.INT&&(J=i.RG32I)),M===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RGB8UI),V===i.UNSIGNED_SHORT&&(J=i.RGB16UI),V===i.UNSIGNED_INT&&(J=i.RGB32UI),V===i.BYTE&&(J=i.RGB8I),V===i.SHORT&&(J=i.RGB16I),V===i.INT&&(J=i.RGB32I)),M===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),V===i.UNSIGNED_INT&&(J=i.RGBA32UI),V===i.BYTE&&(J=i.RGBA8I),V===i.SHORT&&(J=i.RGBA16I),V===i.INT&&(J=i.RGBA32I)),M===i.RGB&&(V===i.UNSIGNED_SHORT&&pe&&(J=pe.RGB16_EXT),V===i.SHORT&&pe&&(J=pe.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),M===i.RGBA){let $=oe?qs:it.getTransfer(j);V===i.FLOAT&&(J=i.RGBA32F),V===i.HALF_FLOAT&&(J=i.RGBA16F),V===i.UNSIGNED_BYTE&&(J=$===lt?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&pe&&(J=pe.RGBA16_EXT),V===i.SHORT&&pe&&(J=pe.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function _(R,M){let V;return R?M===null||M===Sn||M===ki?V=i.DEPTH24_STENCIL8:M===un?V=i.DEPTH32F_STENCIL8:M===bs&&(V=i.DEPTH24_STENCIL8,Be("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Sn||M===ki?V=i.DEPTH_COMPONENT24:M===un?V=i.DEPTH_COMPONENT32F:M===bs&&(V=i.DEPTH_COMPONENT16),V}function S(R,M){return T(R)===!0||R.isFramebufferTexture&&R.minFilter!==Pt&&R.minFilter!==Xt?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function I(R){let M=new WeakRef(R);n.get(R).__ref=M,g.add(M),v.register(R,M,M)}function C(R){let M=n.get(R).__ref;M!==void 0&&(g.delete(M),v.unregister(M))}function L(R){H(R.target)}function O(R){E(R.target)}function H(R){R.removeEventListener("dispose",L),C(R),z(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&p.delete(R)}function E(R){R.removeEventListener("dispose",O),C(R),ee(R)}function F(){for(let R of g){let M=R.deref();M!==void 0&&(M.isRenderTarget===!0?E(M):H(M))}g.clear(),p.clear()}function z(R){let M=n.get(R);if(M.__webglInit===void 0)return;let V=R.source,ne=u.get(V);if(ne){let j=ne[M.__cacheKey];j.usedTimes--,j.usedTimes===0&&B(R),Object.keys(ne).length===0&&u.delete(V)}n.remove(R)}function B(R){let M=n.get(R);i.deleteTexture(M.__webglTexture);let V=R.source,ne=u.get(V);delete ne[M.__cacheKey],a.memory.textures--}function ee(R){let M=n.get(R);M.__depthDisposeCallback&&M.__depthDisposeCallback();let V=R.depthTexture;if(V&&V.renderTarget===R&&H(V),R.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(M.__webglFramebuffer[j]))for(let oe=0;oe<M.__webglFramebuffer[j].length;oe++)i.deleteFramebuffer(M.__webglFramebuffer[j][oe]);else i.deleteFramebuffer(M.__webglFramebuffer[j]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[j])}else{if(Array.isArray(M.__webglFramebuffer))for(let j=0;j<M.__webglFramebuffer.length;j++)i.deleteFramebuffer(M.__webglFramebuffer[j]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let j=0;j<M.__webglColorRenderbuffer.length;j++)M.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[j]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let ne=R.textures;for(let j=0,oe=ne.length;j<oe;j++){let pe=n.get(ne[j]);pe.__webglTexture&&(i.deleteTexture(pe.__webglTexture),a.memory.textures--),n.remove(ne[j])}n.remove(R)}let G=0;function Z(){G=0}function Q(){return G}function xe(R){G=R}function Te(){let R=G;return R>=s.maxTextures&&Be("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,R}function q(R){let M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.mipmapsAutoUpdate),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function _e(R,M){let V=n.get(R);if(R.isVideoTexture&&yt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&V.__version!==R.version){let ne=R.image;if(ne===null)Be("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)Be("WebGLRenderer: Texture marked for update but image is incomplete");else{ae(V,R,M);return}}else R.isExternalTexture&&(V.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+M)}function we(R,M){let V=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){ae(V,R,M);return}else R.isExternalTexture&&(V.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+M)}function Ne(R,M){let V=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){ae(V,R,M);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+M)}function ve(R,M){let V=n.get(R);if(R.version>0&&V.__version!==R.version){be(V,R,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+M)}let Ue={[cs]:i.REPEAT,[An]:i.CLAMP_TO_EDGE,[va]:i.MIRRORED_REPEAT},pt={[Pt]:i.NEAREST,[Qc]:i.NEAREST_MIPMAP_NEAREST,[xr]:i.NEAREST_MIPMAP_LINEAR,[Xt]:i.LINEAR,[$a]:i.LINEAR_MIPMAP_NEAREST,[Zn]:i.LINEAR_MIPMAP_LINEAR},Oe={[nh]:i.NEVER,[n1]:i.ALWAYS,[ih]:i.LESS,[e1]:i.LEQUAL,[sh]:i.EQUAL,[t1]:i.GEQUAL,[rh]:i.GREATER,[ah]:i.NOTEQUAL};function Je(R,M){if(M.type===un&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Xt||M.magFilter===$a||M.magFilter===xr||M.magFilter===Zn||M.minFilter===Xt||M.minFilter===$a||M.minFilter===xr||M.minFilter===Zn)&&Be("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,Ue[M.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Ue[M.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Ue[M.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,pt[M.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,pt[M.minFilter]),M.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Oe[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Pt||M.minFilter!==xr&&M.minFilter!==Zn||M.type===un&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Qe(R,M){let V=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",L),I(M));let ne=M.source,j=u.get(ne);j===void 0&&(j={},u.set(ne,j));let oe=q(M);if(oe!==R.__cacheKey){j[oe]===void 0&&(j[oe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),j[oe].usedTimes++;let pe=j[R.__cacheKey];pe!==void 0&&(j[R.__cacheKey].usedTimes--,pe.usedTimes===0&&B(M)),R.__cacheKey=oe,R.__webglTexture=j[oe].texture}return V}function te(R,M,V){return Math.floor(Math.floor(R/V)/M)}function ce(R,M,V,ne){let oe=R.updateRanges;if(oe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,V,ne,M.data);else{oe.sort((P,K)=>P.start-K.start);let pe=0;for(let P=1;P<oe.length;P++){let K=oe[pe],Y=oe[P],ue=K.start+K.count,re=te(Y.start,M.width,4),le=te(K.start,M.width,4);Y.start<=ue+1&&re===le&&te(Y.start+Y.count-1,M.width,4)===re?K.count=Math.max(K.count,Y.start+Y.count-K.start):(++pe,oe[pe]=Y)}oe.length=pe+1;let J=t.getParameter(i.UNPACK_ROW_LENGTH),$=t.getParameter(i.UNPACK_SKIP_PIXELS),he=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let P=0,K=oe.length;P<K;P++){let Y=oe[P],ue=Math.floor(Y.start/4),re=Math.ceil(Y.count/4),le=ue%M.width,Le=Math.floor(ue/M.width),Ye=re,se=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,le),t.pixelStorei(i.UNPACK_SKIP_ROWS,Le),t.texSubImage2D(i.TEXTURE_2D,0,le,Le,Ye,se,V,ne,M.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,J),t.pixelStorei(i.UNPACK_SKIP_PIXELS,$),t.pixelStorei(i.UNPACK_SKIP_ROWS,he)}}function ae(R,M,V){let ne=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ne=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ne=i.TEXTURE_3D);let j=Qe(R,M),oe=M.source;t.bindTexture(ne,R.__webglTexture,i.TEXTURE0+V);let pe=n.get(oe);if(oe.version!==pe.__version||j===!0){if(t.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let se=it.getPrimaries(it.workingColorSpace),De=M.colorSpace===$n?null:it.getPrimaries(M.colorSpace),qe=M.colorSpace===$n||se===De?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe)}t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let $=y(M.image,!1,s.maxTextureSize);$=Fe(M,$);let he=r.convert(M.format,M.colorSpace),P=r.convert(M.type),K=A(M.internalFormat,he,P,M.normalized,M.colorSpace,M.isVideoTexture);Je(ne,M);let Y,ue=M.mipmaps,re=M.isVideoTexture!==!0,le=pe.__version===void 0||j===!0,Le=oe.dataReady,Ye=S(M,$);if(M.isDepthTexture)K=_(M.format===Jn,M.type),le&&(re?t.texStorage2D(i.TEXTURE_2D,1,K,$.width,$.height):t.texImage2D(i.TEXTURE_2D,0,K,$.width,$.height,0,he,P,null));else if(M.isDataTexture)if(ue.length>0){re&&le&&t.texStorage2D(i.TEXTURE_2D,Ye,K,ue[0].width,ue[0].height);for(let se=0,De=ue.length;se<De;se++)Y=ue[se],re?Le&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,Y.width,Y.height,he,P,Y.data):t.texImage2D(i.TEXTURE_2D,se,K,Y.width,Y.height,0,he,P,Y.data);M.generateMipmaps=!1}else re?(le&&t.texStorage2D(i.TEXTURE_2D,Ye,K,$.width,$.height),Le&&ce(M,$,he,P)):t.texImage2D(i.TEXTURE_2D,0,K,$.width,$.height,0,he,P,$.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){re&&le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ye,K,ue[0].width,ue[0].height,$.depth);for(let se=0,De=ue.length;se<De;se++)if(Y=ue[se],M.format!==Tn)if(he!==null)if(re){if(Le)if(M.layerUpdates.size>0){let qe=h1(Y.width,Y.height,M.format,M.type);for(let ye of M.layerUpdates){let ct=Y.data.subarray(ye*qe/Y.data.BYTES_PER_ELEMENT,(ye+1)*qe/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,ye,Y.width,Y.height,1,he,ct)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,Y.width,Y.height,$.depth,he,Y.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,se,K,Y.width,Y.height,$.depth,0,Y.data,0,0);else Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?Le&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,Y.width,Y.height,$.depth,he,P,Y.data):t.texImage3D(i.TEXTURE_2D_ARRAY,se,K,Y.width,Y.height,$.depth,0,he,P,Y.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{re&&le&&t.texStorage2D(i.TEXTURE_2D,Ye,K,ue[0].width,ue[0].height);for(let se=0,De=ue.length;se<De;se++)Y=ue[se],M.format!==Tn?he!==null?re?Le&&t.compressedTexSubImage2D(i.TEXTURE_2D,se,0,0,Y.width,Y.height,he,Y.data):t.compressedTexImage2D(i.TEXTURE_2D,se,K,Y.width,Y.height,0,Y.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?Le&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,Y.width,Y.height,he,P,Y.data):t.texImage2D(i.TEXTURE_2D,se,K,Y.width,Y.height,0,he,P,Y.data)}else if(M.isDataArrayTexture)if(re){if(le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ye,K,$.width,$.height,$.depth),Le)if(M.layerUpdates.size>0){let se=h1($.width,$.height,M.format,M.type);for(let De of M.layerUpdates){let qe=$.data.subarray(De*se/$.data.BYTES_PER_ELEMENT,(De+1)*se/$.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,De,$.width,$.height,1,he,P,qe)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,he,P,$.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,K,$.width,$.height,$.depth,0,he,P,$.data);else if(M.isData3DTexture)re?(le&&t.texStorage3D(i.TEXTURE_3D,Ye,K,$.width,$.height,$.depth),Le&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,he,P,$.data)):t.texImage3D(i.TEXTURE_3D,0,K,$.width,$.height,$.depth,0,he,P,$.data);else if(M.isFramebufferTexture){if(le)if(re)t.texStorage2D(i.TEXTURE_2D,Ye,K,$.width,$.height);else{let se=$.width,De=$.height;for(let qe=0;qe<Ye;qe++)t.texImage2D(i.TEXTURE_2D,qe,K,se,De,0,he,P,null),se>>=1,De>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in i){let se=i.canvas;if(se.hasAttribute("layoutsubtree")||se.setAttribute("layoutsubtree","true"),$.parentNode!==se){se.appendChild($),p.add(M),se.onpaint=De=>{let qe=De.changedElements;for(let ye of p)qe.includes(ye.image)&&(ye.needsUpdate=!0)},se.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,$);else{let qe=i.RGBA,ye=i.RGBA,ct=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,qe,ye,ct,$)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ue.length>0){if(re&&le){let se=Ge(ue[0]);t.texStorage2D(i.TEXTURE_2D,Ye,K,se.width,se.height)}for(let se=0,De=ue.length;se<De;se++)Y=ue[se],re?Le&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,he,P,Y):t.texImage2D(i.TEXTURE_2D,se,K,he,P,Y);M.generateMipmaps=!1}else if(re){if(le){let se=Ge($);t.texStorage2D(i.TEXTURE_2D,Ye,K,se.width,se.height)}Le&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,he,P,$)}else t.texImage2D(i.TEXTURE_2D,0,K,he,P,$);T(M)&&M.mipmapsAutoUpdate===!0&&x(ne),pe.__version=oe.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function be(R,M,V){if(M.image.length!==6)return;let ne=Qe(R,M),j=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+V);let oe=n.get(j);if(j.version!==oe.__version||ne===!0){t.activeTexture(i.TEXTURE0+V);let pe=it.getPrimaries(it.workingColorSpace),J=M.colorSpace===$n?null:it.getPrimaries(M.colorSpace),$=M.colorSpace===$n||pe===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let he=M.isCompressedTexture||M.image[0].isCompressedTexture,P=M.image[0]&&M.image[0].isDataTexture,K=[];for(let ye=0;ye<6;ye++)!he&&!P?K[ye]=y(M.image[ye],!0,s.maxCubemapSize):K[ye]=P?M.image[ye].image:M.image[ye],K[ye]=Fe(M,K[ye]);let Y=K[0],ue=r.convert(M.format,M.colorSpace),re=r.convert(M.type),le=A(M.internalFormat,ue,re,M.normalized,M.colorSpace),Le=M.isVideoTexture!==!0,Ye=oe.__version===void 0||ne===!0,se=j.dataReady,De=S(M,Y);Je(i.TEXTURE_CUBE_MAP,M);let qe;if(M.isDepthTexture){if(le=_(M.format===Jn,M.type),Ye)if(Le)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,le,Y.width,Y.height);else for(let ye=0;ye<6;ye++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,le,Y.width,Y.height,0,ue,re,null)}else if(he){Le&&Ye&&t.texStorage2D(i.TEXTURE_CUBE_MAP,De,le,Y.width,Y.height);for(let ye=0;ye<6;ye++){qe=K[ye].mipmaps;for(let ct=0;ct<qe.length;ct++){let Rt=qe[ct];M.format!==Tn?ue!==null?Le?se&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,ct,0,0,Rt.width,Rt.height,ue,Rt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,ct,le,Rt.width,Rt.height,0,Rt.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Le?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,ct,0,0,Rt.width,Rt.height,ue,re,Rt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,ct,le,Rt.width,Rt.height,0,ue,re,Rt.data)}}}else{if(qe=M.mipmaps,Le&&Ye){qe.length>0&&De++;let ye=Ge(K[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,De,le,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(P){Le?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,K[ye].width,K[ye].height,ue,re,K[ye].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,le,K[ye].width,K[ye].height,0,ue,re,K[ye].data);for(let ct=0;ct<qe.length;ct++){let ii=qe[ct].image[ye].image;Le?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,ct+1,0,0,ii.width,ii.height,ue,re,ii.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,ct+1,le,ii.width,ii.height,0,ue,re,ii.data)}}else{Le?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,ue,re,K[ye]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,le,ue,re,K[ye]);for(let ct=0;ct<qe.length;ct++){let Rt=qe[ct];Le?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,ct+1,0,0,ue,re,Rt.image[ye]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,ct+1,le,ue,re,Rt.image[ye])}}}T(M)&&M.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),oe.__version=j.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function ge(R,M,V,ne,j,oe){let pe=r.convert(V.format,V.colorSpace),J=r.convert(V.type),$=A(V.internalFormat,pe,J,V.normalized,V.colorSpace),he=n.get(M),P=n.get(V);if(P.__renderTarget=M,!he.__hasExternalTextures){let K=Math.max(1,M.width>>oe),Y=Math.max(1,M.height>>oe);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?t.texImage3D(j,oe,$,K,Y,M.depth,0,pe,J,null):t.texImage2D(j,oe,$,K,Y,0,pe,J,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),fe(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ne,j,P.__webglTexture,0,ut(M)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ne,j,P.__webglTexture,oe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function We(R,M,V){if(i.bindRenderbuffer(i.RENDERBUFFER,R),M.depthBuffer){let ne=M.depthTexture,j=ne&&ne.isDepthTexture?ne.type:null,oe=_(M.stencilBuffer,j),pe=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;fe(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut(M),oe,M.width,M.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut(M),oe,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,oe,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,R)}else{let ne=M.textures;for(let j=0;j<ne.length;j++){let oe=ne[j],pe=r.convert(oe.format,oe.colorSpace),J=r.convert(oe.type),$=A(oe.internalFormat,pe,J,oe.normalized,oe.colorSpace);fe(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut(M),$,M.width,M.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut(M),$,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,$,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Pe(R,M,V){let ne=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(M.depthTexture);j.__renderTarget=M;let oe=ne?M.depthTexture.image[0]:M.depthTexture.image;(!j.__webglTexture||oe.width!==M.width||oe.height!==M.height)&&(oe.width=M.width,oe.height=M.height,M.depthTexture.needsUpdate=!0),ne?ve(M.depthTexture,0):_e(M.depthTexture,0);let pe=j.__webglTexture,J=ut(M),$=ne?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,he=M.depthTexture.format===Jn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===qn)fe(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,$,pe,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,he,$,pe,0);else if(M.depthTexture.format===Jn)fe(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,$,pe,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,he,$,pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function je(R){let M=n.get(R),V=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){let ne=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ne){let j=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ne.removeEventListener("dispose",j)};ne.addEventListener("dispose",j),M.__depthDisposeCallback=j}M.__boundDepthTexture=ne}if(R.depthTexture&&!M.__autoAllocateDepthBuffer)if(V)for(let ne=0;ne<6;ne++)Pe(M.__webglFramebuffer[ne],R,ne);else R.texture.mipmaps.length>0?Pe(M.__webglFramebuffer[0],R,0):Pe(M.__webglFramebuffer,R,0);else if(V){M.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[ne]),M.__webglDepthbuffer[ne]===void 0)M.__webglDepthbuffer[ne]=i.createRenderbuffer(),We(M.__webglDepthbuffer[ne],R,!1);else{let j=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=M.__webglDepthbuffer[ne];i.bindRenderbuffer(i.RENDERBUFFER,oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,oe)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),We(M.__webglDepthbuffer,R,!1);else{let j=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,oe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function et(R,M,V){let ne=n.get(R);M!==void 0&&ge(ne.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&je(R)}function at(R){let M=R.texture,V=n.get(R),ne=n.get(M);R.addEventListener("dispose",O),I(R);let j=R.textures,oe=R.isWebGLCubeRenderTarget===!0,pe=j.length>1;if(pe||(ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture()),ne.__version=M.version,a.memory.textures++),oe){V.__webglFramebuffer=[];for(let J=0;J<6;J++)if(M.mipmaps.length>0){V.__webglFramebuffer[J]=[];for(let $=0;$<M.mipmaps.length;$++)V.__webglFramebuffer[J][$]=i.createFramebuffer()}else V.__webglFramebuffer[J]=i.createFramebuffer()}else{if(M.mipmaps.length>0){V.__webglFramebuffer=[];for(let J=0;J<M.mipmaps.length;J++)V.__webglFramebuffer[J]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(pe)for(let J=0,$=j.length;J<$;J++){let he=n.get(j[J]);he.__webglTexture===void 0&&(he.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&fe(R)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let J=0;J<j.length;J++){let $=j[J];V.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[J]);let he=r.convert($.format,$.colorSpace),P=r.convert($.type),K=A($.internalFormat,he,P,$.normalized,$.colorSpace,R.isXRRenderTarget===!0),Y=ut(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,K,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,V.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),We(V.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(oe){t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture),Je(i.TEXTURE_CUBE_MAP,M);for(let J=0;J<6;J++)if(M.mipmaps.length>0)for(let $=0;$<M.mipmaps.length;$++)ge(V.__webglFramebuffer[J][$],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,$);else ge(V.__webglFramebuffer[J],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);T(M)?x(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(pe){for(let J=0,$=j.length;J<$;J++){let he=j[J],P=n.get(he),K=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(K=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(K,P.__webglTexture),Je(K,he),ge(V.__webglFramebuffer,R,he,i.COLOR_ATTACHMENT0+J,K,0),T(he)&&x(K)}t.unbindTexture()}else{let J=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(J=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(J,ne.__webglTexture),Je(J,M),M.mipmaps.length>0)for(let $=0;$<M.mipmaps.length;$++)ge(V.__webglFramebuffer[$],R,M,i.COLOR_ATTACHMENT0,J,$);else ge(V.__webglFramebuffer,R,M,i.COLOR_ATTACHMENT0,J,0);T(M)?x(J):M.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&je(R)}function U(R){let M=R.textures;for(let V=0,ne=M.length;V<ne;V++){let j=M[V];if(T(j)&&j.mipmapsAutoUpdate===!0){let oe=w(R),pe=n.get(j).__webglTexture;t.bindTexture(oe,pe),x(oe),t.unbindTexture()}}}let bt=[];function Ke(R){if(R.samples>0){if(fe(R)===!1){let M=R.textures,V=R.width,ne=R.height,j=i.COLOR_BUFFER_BIT,oe=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=n.get(R),J=M.length>1;if(J)for(let he=0;he<M.length;he++)t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let he=0;he<M.length;he++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,pe.__webglColorRenderbuffer[he]);let P=n.get(M[he]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,P,0)}i.blitFramebuffer(0,0,V,ne,0,0,V,ne,j,i.NEAREST),l===!0&&(bt.length=0,bt.push(i.COLOR_ATTACHMENT0+he),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&bt.push(oe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,bt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let he=0;he<M.length;he++){t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,pe.__webglColorRenderbuffer[he]);let P=n.get(M[he]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,P,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let M=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function ut(R){return Math.min(s.maxSamples,R.samples)}function fe(R){let M=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function yt(R){let M=a.render.frame;h.get(R)!==M&&(h.set(R,M),R.update())}function Fe(R,M){let V=R.colorSpace,ne=R.format,j=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||V!==Xs&&V!==$n&&(it.getTransfer(V)===lt?(ne!==Tn||j!==Yt)&&Be("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ze("WebGLTextures: Unsupported texture color space:",V)),M}function Ge(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Te,this.resetTextureUnits=Z,this.getTextureUnits=Q,this.setTextureUnits=xe,this.setTexture2D=_e,this.setTexture2DArray=we,this.setTexture3D=Ne,this.setTextureCube=ve,this.rebindTextures=et,this.setupRenderTarget=at,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=Ke,this.setupDepthRenderbuffer=je,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=fe,this.dispose=F}function x3(i,e){function t(n,s=$n){let r,a=it.getTransfer(s);if(n===Yt)return i.UNSIGNED_BYTE;if(n===Qa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ja)return i.UNSIGNED_SHORT_5_5_5_1;if(n===$l)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Kl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Zl)return i.BYTE;if(n===Jl)return i.SHORT;if(n===bs)return i.UNSIGNED_SHORT;if(n===Ka)return i.INT;if(n===Sn)return i.UNSIGNED_INT;if(n===un)return i.FLOAT;if(n===bn)return i.HALF_FLOAT;if(n===Ql)return i.ALPHA;if(n===jl)return i.RGB;if(n===Tn)return i.RGBA;if(n===qn)return i.DEPTH_COMPONENT;if(n===Jn)return i.DEPTH_STENCIL;if(n===eo)return i.RED;if(n===to)return i.RED_INTEGER;if(n===Mi)return i.RG;if(n===no)return i.RG_INTEGER;if(n===io)return i.RGBA_INTEGER;if(n===vr||n===yr||n===Mr||n===Sr)if(a===lt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===vr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===vr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===yr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Mr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Sr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===so||n===ro||n===ao||n===oo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===so)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ro)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ao)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===oo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===lo||n===co||n===ho||n===uo||n===fo||n===br||n===po)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===lo||n===co)return a===lt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ho)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===uo)return r.COMPRESSED_R11_EAC;if(n===fo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===br)return r.COMPRESSED_RG11_EAC;if(n===po)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===mo||n===go||n===_o||n===xo||n===vo||n===yo||n===Mo||n===So||n===bo||n===To||n===wo||n===Ao||n===Eo||n===Ro)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===mo)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===go)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===_o)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===xo)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===vo)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===yo)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Mo)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===So)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===bo)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===To)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===wo)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ao)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Eo)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ro)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Co||n===Io||n===Po)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Co)return a===lt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Io)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Po)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Lo||n===Do||n===Tr||n===No)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Lo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Do)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Tr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===No)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ki?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var v3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,y3=`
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

}`,v1=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new nr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ln({vertexShader:v3,fragmentShader:y3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ie(new Pn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},y1=class extends Rn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,p=null,d=null,u=null,g=null,v=typeof XRWebGLBinding<"u",m=new v1,f={},y=t.getContextAttributes(),T=null,x=null,w=[],A=[],_=new ie,S=null,I=null,C=new Wt;C.viewport=new gt;let L=new Wt;L.viewport=new gt;let O=[C,L],H=new Ya,E=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let _e=w[q];return _e===void 0&&(_e=new fs,w[q]=_e),_e.getTargetRaySpace()},this.getControllerGrip=function(q){let _e=w[q];return _e===void 0&&(_e=new fs,w[q]=_e),_e.getGripSpace()},this.getHand=function(q){let _e=w[q];return _e===void 0&&(_e=new fs,w[q]=_e),_e.getHandSpace()};function z(q){let _e=A.indexOf(q.inputSource);if(_e===-1)return;let we=w[_e];we!==void 0&&(we.update(q.inputSource,q.frame,c||a),we.dispatchEvent({type:q.type,data:q.inputSource}))}function B(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",ee);for(let q=0;q<w.length;q++){let _e=A[q];_e!==null&&(A[q]=null,w[q].disconnect(_e))}E=null,F=null,m.reset();for(let q in f)delete f[q];if(e.setRenderTarget(T),u=null,d=null,p=null,s=null,x=null,Te.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(_.width,_.height,!1),I!==null){let q=I.camera;q.fov=I.fov,q.zoom=I.zoom,q.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&Be("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&Be("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return p===null&&v&&(p=new XRWebGLBinding(s,t)),p},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",B),s.addEventListener("inputsourceschange",ee),y.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(_),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let we=null,Ne=null,ve=null;y.depth&&(ve=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,we=y.stencil?Jn:qn,Ne=y.stencil?ki:Sn);let Ue={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};p=this.getBinding(),d=p.createProjectionLayer(Ue),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new jt(d.textureWidth,d.textureHeight,{format:Tn,type:Yt,depthTexture:new Yn(d.textureWidth,d.textureHeight,Ne,void 0,void 0,void 0,void 0,void 0,void 0,we),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let we={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,t,we),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),x=new jt(u.framebufferWidth,u.framebufferHeight,{format:Tn,type:Yt,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Te.setContext(s),Te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ee(q){for(let _e=0;_e<q.removed.length;_e++){let we=q.removed[_e],Ne=A.indexOf(we);Ne>=0&&(A[Ne]=null,w[Ne].disconnect(we))}for(let _e=0;_e<q.added.length;_e++){let we=q.added[_e],Ne=A.indexOf(we);if(Ne===-1){for(let Ue=0;Ue<w.length;Ue++)if(Ue>=A.length){A.push(we),Ne=Ue;break}else if(A[Ue]===null){A[Ue]=we,Ne=Ue;break}if(Ne===-1)break}let ve=w[Ne];ve&&ve.connect(we)}}function G(q,_e){_e===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(_e.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let _e=q.near,we=q.far;m.texture!==null&&(m.depthNear>0&&(_e=m.depthNear),m.depthFar>0&&(we=m.depthFar)),H.near=L.near=C.near=_e,H.far=L.far=C.far=we,(E!==H.near||F!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),E=H.near,F=H.far),H.layers.mask=q.layers.mask|6,C.layers.mask=H.layers.mask&-5,L.layers.mask=H.layers.mask&-3;let Ne=q.parent,ve=H.cameras;G(H,Ne);for(let Ue=0;Ue<ve.length;Ue++)G(ve[Ue],Ne);H.projectionMatrix.copy(C.projectionMatrix),H.projectionMatrixInverse.copy(C.projectionMatrixInverse),I===null&&q.isPerspectiveCamera&&(I={camera:q,fov:q.fov,zoom:q.zoom}),Z(q,H,Ne)};function Z(q,_e,we){we===null?q.matrix.copy(_e.matrixWorld):(q.matrix.copy(we.matrixWorld),q.matrix.invert(),q.matrix.multiply(_e.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(_e.projectionMatrix),q.projectionMatrixInverse.copy(_e.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Ma*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(H)},this.getCameraTexture=function(q){return f[q]};let Q=null;function xe(q,_e){if(h=_e.getViewerPose(c||a),g=_e,h!==null){let we=h.views;u!==null&&(e.setRenderTargetFramebuffer(x,u.framebuffer),e.setRenderTarget(x));let Ne=!1;we.length!==H.cameras.length&&(H.cameras.length=0,Ne=!0);for(let Oe=0;Oe<we.length;Oe++){let Je=we[Oe],Qe=null;if(u!==null)Qe=u.getViewport(Je);else{let ce=p.getViewSubImage(d,Je);Qe=ce.viewport,Oe===0&&(e.setRenderTargetTextures(x,ce.colorTexture,ce.depthStencilTexture),e.setRenderTarget(x))}let te=O[Oe];te===void 0&&(te=new Wt,te.layers.enable(Oe),te.viewport=new gt,O[Oe]=te),te.matrix.fromArray(Je.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(Je.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(Qe.x,Qe.y,Qe.width,Qe.height),Oe===0&&(H.matrix.copy(te.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),Ne===!0&&H.cameras.push(te)}let ve=s.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){p=n.getBinding();let Oe=p.getDepthInformation(we[0]);Oe&&Oe.isValid&&Oe.texture&&m.init(Oe,s.renderState)}if(ve&&ve.includes("camera-access")&&v){e.state.unbindTexture(),p=n.getBinding();for(let Oe=0;Oe<we.length;Oe++){let Je=we[Oe].camera;if(Je){let Qe=f[Je];Qe||(Qe=new nr,f[Je]=Qe);let te=p.getCameraImage(Je);Qe.sourceTexture=te}}}}for(let we=0;we<w.length;we++){let Ne=A[we],ve=w[we];Ne!==null&&ve!==void 0&&ve.update(Ne,_e,c||a)}Q&&Q(q,_e),_e.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:_e}),g=null}let Te=new Vh;Te.setAnimationLoop(xe),this.setAnimationLoop=function(q){Q=q},this.dispose=function(){}}},M3=new ht,Qh=new ke;Qh.set(-1,0,0,0,1,0,0,0,1);function S3(i,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,o1(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,y,T,x){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(m,f):f.isMeshLambertMaterial?(r(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(m,f),p(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&u(m,f,x)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),v(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,y,T):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Mt&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Mt&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let y=e.get(f),T=y.envMap,x=y.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(M3.makeRotationFromEuler(x)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Qh),m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,y,T){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*y,m.scale.value=T*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function p(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function u(m,f,y){m.ior.value=f.ior,f.diffuseRoughness>0&&(m.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Mt&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.retroreflectivity>0&&(m.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function v(m,f){let y=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function b3(i,e,t,n){let s={},r={};function a(y,T){let x=T.program;n.uniformBlockBinding(y,x,s[y.id])}function o(y,T){let x=s[y.id];x===void 0&&(g(y),x=l(y),s[y.id]=x,y.addEventListener("dispose",m));let w=T.program;n.updateUBOMapping(y,w);let A=e.render.frame;r[y.id]!==A&&(c(y),r[y.id]=A)}function l(y){let T=i.createBuffer(),x=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,x,w),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(y){let T=s[y.id],x=y.uniforms,w=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let A=0,_=x.length;A<_;A++){let S=x[A];if(Array.isArray(S))for(let I=0,C=S.length;I<C;I++)h(S[I],A,I,w);else h(S,A,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,T,x,w){if(d(y,T,x,w)===!0){let A=y.__offset,_=y.value;if(Array.isArray(_)){let S=0;for(let I=0;I<_.length;I++){let C=_[I],L=v(C,!0);p(C,y.__data,S),S+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else p(_,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,y.__data)}}function p(y,T,x){typeof y=="number"||typeof y=="boolean"?T[x]=y:y.isMatrix3?(T[x]=y.elements[0],T[x+1]=y.elements[1],T[x+2]=y.elements[2],T[x+3]=0,T[x+4]=y.elements[3],T[x+5]=y.elements[4],T[x+6]=y.elements[5],T[x+7]=0,T[x+8]=y.elements[6],T[x+9]=y.elements[7],T[x+10]=y.elements[8],T[x+11]=0):ArrayBuffer.isView(y)?T.set(y.subarray(0,T.length-x),x):y.toArray(T,x)}function d(y,T,x,w){let A=y.value,_=T+"_"+x;if(Array.isArray(A)){w[_]===void 0&&(w[_]=[]);let S=w[_],I=!1;for(let C=0;C<A.length;C++)u(A[C],S,C)===!0&&(I=!0);return I}return u(A,w,_)}function u(y,T,x){if(T[x]===void 0)return typeof y=="number"||typeof y=="boolean"?T[x]=y:ArrayBuffer.isView(y)?T[x]=y.slice():T[x]=y.clone(),!0;{let w=T[x];if(typeof y=="number"||typeof y=="boolean"){if(w!==y)return T[x]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(w.equals(y)===!1)return w.copy(y),!0}}return!1}function g(y){let T=y.uniforms,x=0,w=16;for(let _=0,S=T.length;_<S;_++){let I=Array.isArray(T[_])?T[_]:[T[_]];for(let C=0,L=I.length;C<L;C++){let O=I[C],H=Array.isArray(O.value)?O.value:[O.value],E=Array.isArray(T[_])||Array.isArray(O.value),F=x;for(let B=0,ee=H.length;B<ee;B++){let G=H[B],Z=v(G,E),Q=x%w,xe=Q%Z.boundary,Te=Q+xe;x+=xe,Te!==0&&w-Te<Z.storage&&(x+=w-Te),B===0&&(F=x),x+=Z.storage}let z=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new z((x-F)/Float32Array.BYTES_PER_ELEMENT),O.__offset=F}}let A=x%w;return A>0&&(x+=w-A),y.__size=x,y.__cache={},this}function v(y,T){let x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=16,x.storage=48):y.isMatrix4?(x.boundary=16,x.storage=64):y.isTexture?Be("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(x.boundary=16,x.storage=y.byteLength):Be("WebGLRenderer: Unsupported uniform value type.",y),T===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function m(y){let T=y.target;T.removeEventListener("dispose",m),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function f(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:f}}var T3=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Un=null;function w3(){return Un===null&&(Un=new Qs(T3,16,16,Mi,bn),Un.name="DFG_LUT",Un.minFilter=Xt,Un.magFilter=Xt,Un.wrapS=An,Un.wrapT=An,Un.generateMipmaps=!1,Un.needsUpdate=!0),Un}var zo=class{constructor(e={}){let{canvas:t=lh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:d=!1,outputBufferType:u=Yt}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let v=u,m=new Set([io,no,to]),f=new Set([Yt,Sn,bs,ki,Qa,ja]),y=new Uint32Array(4),T=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},w=null,A=null,_=[],S=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Nn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,L=!1,O=null,H=null,E=null,F=null;this._outputColorSpace=Ht;let z=0,B=0,ee=null,G=-1,Z=null,Q=new gt,xe=new gt,Te=null,q=new He(0),_e=0,we=t.width,Ne=t.height,ve=1,Ue=null,pt=null,Oe=new gt(0,0,we,Ne),Je=new gt(0,0,we,Ne),Qe=!1,te=new fi,ce=new Aa,ae=!1,be=!1,ge=new ht,We=new D,Pe=new gt,je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},et=!1;function at(){return ee===null?ve:1}let U=n;function bt(b,N){return t.getContext(b,N)}let Ke,ut,fe,yt,Fe,Ge,R,M,V,ne,j,oe,pe,J,$,he,P,K,Y,ue,re,le,Le;try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",De,!1),t.addEventListener("webglcontextrestored",qe,!1),t.addEventListener("webglcontextcreationerror",ye,!1),U===null){let N="webgl2";if(U=bt(N,b),U===null)throw bt(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ye()}catch(b){throw t.removeEventListener("webglcontextlost",De,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),ze("WebGLRenderer: "+b.message),b}function Ye(){Ke=new F2(U),Ke.init(),re=new x3(U,Ke),ut=new w2(U,Ke,e,re),fe=new g3(U,Ke),ut.reversedDepthBuffer&&d&&fe.buffers.depth.setReversed(!0),H=U.createFramebuffer(),E=U.createFramebuffer(),F=U.createFramebuffer(),yt=new z2(U),Fe=new n3,Ge=new _3(U,Ke,fe,Fe,ut,re,yt),R=new U2(C),M=new G0(U),le=new b2(U,M),V=new O2(U,M,yt,le),ne=new k2(U,V,M,le,yt),K=new G2(U,ut,Ge),$=new A2(Fe),j=new t3(C,R,Ke,ut,le,$),oe=new S3(C,Fe),pe=new s3,J=new h3(Ke),P=new S2(C,R,fe,ne,g,l),he=new m3(C,ne,ut),Le=new b3(U,yt,ut,fe),Y=new T2(U,Ke,yt),ue=new B2(U,Ke,yt),yt.programs=j.programs,C.capabilities=ut,C.extensions=Ke,C.properties=Fe,C.renderLists=pe,C.shadowMap=he,C.state=fe,C.info=yt}v!==Yt&&(I=new H2(v,t.width,t.height,o,s,r));let se=new y1(C,U);this.xr=se,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let b=Ke.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Ke.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(b){b!==void 0&&(ve=b,this.setSize(we,Ne,!1))},this.getSize=function(b){return b.set(we,Ne)},this.setSize=function(b,N,X=!0){if(se.isPresenting){Be("WebGLRenderer: Can't change size while VR device is presenting.");return}we=b,Ne=N,t.width=Math.floor(b*ve),t.height=Math.floor(N*ve),X===!0&&(t.style.width=b+"px",t.style.height=N+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,b,N)},this.getDrawingBufferSize=function(b){return b.set(we*ve,Ne*ve).floor()},this.setDrawingBufferSize=function(b,N,X){we=b,Ne=N,ve=X,t.width=Math.floor(b*X),t.height=Math.floor(N*X),this.setViewport(0,0,b,N)},this.setEffects=function(b){if(v===Yt){ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let N=0;N<b.length;N++)if(b[N].isOutputPass===!0){Be("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(Q)},this.getViewport=function(b){return b.copy(Oe)},this.setViewport=function(b,N,X,k){b.isVector4?Oe.set(b.x,b.y,b.z,b.w):Oe.set(b,N,X,k),fe.viewport(Q.copy(Oe).multiplyScalar(at()).round())},this.getScissor=function(b){return b.copy(Je)},this.setScissor=function(b,N,X,k){b.isVector4?Je.set(b.x,b.y,b.z,b.w):Je.set(b,N,X,k),fe.scissor(xe.copy(Je).multiplyScalar(at()).round())},this.getScissorTest=function(){return Qe},this.setScissorTest=function(b){fe.setScissorTest(Qe=b)},this.setOpaqueSort=function(b){Ue=b},this.setTransparentSort=function(b){pt=b},this.getClearColor=function(b){return b.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(b=!0,N=!0,X=!0){let k=0;if(b){let W=!1;if(ee!==null){let me=ee.texture.format;W=m.has(me)}if(W){let me=ee.texture.type,Ae=f.has(me),de=P.getClearColor(),Se=P.getClearAlpha(),Ce=de.r,Ve=de.g,tt=de.b;Ae?(y[0]=Ce,y[1]=Ve,y[2]=tt,y[3]=Se,U.clearBufferuiv(U.COLOR,0,y)):(T[0]=Ce,T[1]=Ve,T[2]=tt,T[3]=Se,U.clearBufferiv(U.COLOR,0,T))}else k|=U.COLOR_BUFFER_BIT}N&&(k|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(k|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&U.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),O=b},this.dispose=function(){t.removeEventListener("webglcontextlost",De,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),P.dispose(),pe.dispose(),J.dispose(),Ge.dispose(),Fe.dispose(),R.dispose(),ne.dispose(),V.dispose(),le.dispose(),Le.dispose(),j.dispose(),se.dispose(),se.removeEventListener("sessionstart",V1),se.removeEventListener("sessionend",H1),wi.stop()};function De(b){b.preventDefault(),s1("WebGLRenderer: Context Lost."),L=!0}function qe(){s1("WebGLRenderer: Context Restored."),L=!1;let b=yt.autoReset,N=he.enabled,X=he.autoUpdate,k=he.needsUpdate,W=he.type;Ye(),yt.autoReset=b,he.enabled=N,he.autoUpdate=X,he.needsUpdate=k,he.type=W}function ye(b){ze("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function ct(b){let N=b.target;N.removeEventListener("dispose",ct),Rt(N)}function Rt(b){ii(b),Fe.remove(b)}function ii(b){let N=Fe.get(b).programs;N!==void 0&&(N.forEach(function(X){j.releaseProgram(X)}),b.isShaderMaterial&&j.releaseShaderCache(b))}this.renderBufferDirect=function(b,N,X,k,W,me){N===null&&(N=je);let Ae=W.isMesh&&W.matrixWorld.determinantAffine()<0,de=vu(b,N,X,k,W);fe.setMaterial(k,Ae);let Se=X.index,Ce=1;if(k.wireframe===!0){if(Se=V.getWireframeAttribute(X),Se===void 0)return;Ce=2}let Ve=X.drawRange,tt=X.attributes.position,Ee=Ve.start*Ce,nt=(Ve.start+Ve.count)*Ce;me!==null&&(Ee=Math.max(Ee,me.start*Ce),nt=Math.min(nt,(me.start+me.count)*Ce)),Se!==null?(Ee=Math.max(Ee,0),nt=Math.min(nt,Se.count)):tt!=null&&(Ee=Math.max(Ee,0),nt=Math.min(nt,tt.count));let Tt=nt-Ee;if(Tt<0||Tt===1/0)return;le.setup(W,k,de,X,Se);let ft,dt=Y;if(Se!==null&&(ft=M.get(Se),dt=ue,dt.setIndex(ft)),W.isMesh)k.wireframe===!0?(fe.setLineWidth(k.wireframeLinewidth*at()),dt.setMode(U.LINES)):dt.setMode(U.TRIANGLES);else if(W.isLine){let Ft=k.linewidth;Ft===void 0&&(Ft=1),fe.setLineWidth(Ft*at()),W.isLineSegments?dt.setMode(U.LINES):W.isLineLoop?dt.setMode(U.LINE_LOOP):dt.setMode(U.LINE_STRIP)}else W.isPoints?dt.setMode(U.POINTS):W.isSprite&&dt.setMode(U.TRIANGLES);if(W.isBatchedMesh)if(Ke.get("WEBGL_multi_draw"))dt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Ft=W._multiDrawStarts,Re=W._multiDrawCounts,Vt=W._multiDrawCount,ot=Se?M.get(Se).bytesPerElement:1,Ai=Fe.get(k).currentProgram.getUniforms();for(let Ot=0;Ot<Vt;Ot++)Ai.setValue(U,"_gl_DrawID",Ot),dt.render(Ft[Ot]/ot,Re[Ot])}else if(W.isInstancedMesh)dt.renderInstances(Ee,Tt,W.count);else if(X.isInstancedBufferGeometry){let Ft=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Re=Math.min(X.instanceCount,Ft);dt.renderInstances(Ee,Tt,Re)}else dt.render(Ee,Tt)};function k1(b,N,X,k){O!==null&&b.isNodeMaterial&&O.setObject(k,b),ae===!0&&$.setState(b,X,!1),b.transparent===!0&&b.side===St&&b.forceSinglePass===!1?(b.side=Mt,b.needsUpdate=!0,Ns(b,N,k),b.side=Dn,b.needsUpdate=!0,Ns(b,N,k),b.side=St):Ns(b,N,k)}this.compile=function(b,N,X=null){X===null&&(X=b),O!==null&&O.renderStart(b,N,X),A=J.get(X),A.init(N),S.push(A),X.traverseVisible(function(W){W.isLight&&W.layers.test(N.layers)&&(A.pushLight(W),W.castShadow&&A.pushShadow(W))}),b!==X&&b.traverseVisible(function(W){W.isLight&&W.layers.test(N.layers)&&(A.pushLight(W),W.castShadow&&A.pushShadow(W))}),A.setupLights(),O!==null&&O.updateLights(A.state.lightsArray),be=this.localClippingEnabled,ae=$.init(this.clippingPlanes,be),ae===!0&&$.setGlobalState(this.clippingPlanes,N),O!==null&&he.render(A.state.shadowsArray,X,N);let k=new Set;return b.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let me=W.material;if(me)if(Array.isArray(me))for(let Ae=0;Ae<me.length;Ae++){let de=me[Ae];k1(de,X,N,W),k.add(de)}else k1(me,X,N,W),k.add(me)}),A=S.pop(),O!==null&&O.renderEnd(),k},this.compileAsync=function(b,N,X=null){let k=this.compile(b,N,X);return new Promise(W=>{function me(){if(k.forEach(function(Ae){let Se=Fe.get(Ae).currentProgram;(Se===void 0||Se.isReady())&&k.delete(Ae)}),k.size===0){W(b);return}setTimeout(me,10)}Ke.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let Ko=null;function _u(b){Ko&&Ko(b)}function V1(){wi.stop()}function H1(){wi.start()}let wi=new Vh;wi.setAnimationLoop(_u),typeof self<"u"&&wi.setContext(self),this.setAnimationLoop=function(b){Ko=b,se.setAnimationLoop(b),b===null?wi.stop():wi.start()},se.addEventListener("sessionstart",V1),se.addEventListener("sessionend",H1),this.render=function(b,N){if(N!==void 0&&N.isCamera!==!0){ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;O!==null&&O.renderStart(b,N);let X=se.enabled===!0&&se.isPresenting===!0,k=I!==null&&(ee===null||X)&&I.begin(C,ee);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(N),N=se.getCamera()),b.isScene===!0&&b.onBeforeRender(C,b,N,ee),A=J.get(b,S.length),A.init(N),A.state.textureUnits=Ge.getTextureUnits(),S.push(A),ge.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?ce.setFromArrayCamera(N):te.setFromProjectionMatrix(ge,an,N.reversedDepth),be=this.localClippingEnabled,ae=$.init(this.clippingPlanes,be),w=pe.get(b,_.length),w.init(),_.push(w),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){let Ae=C.xr.getDepthSensingMesh();Ae!==null&&Qo(Ae,N,-1/0,C.sortObjects)}Qo(b,N,0,C.sortObjects),w.finish(),O!==null&&O.updateLights(A.state.lightsArray),C.sortObjects===!0&&w.sort(Ue,pt),et=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,et&&P.addToRenderList(w,b),this.info.autoReset===!0&&this.info.reset(),ae===!0&&$.beginShadows();let W=A.state.shadowsArray;if(he.render(W,b,N),ae===!0&&$.endShadows(),(k&&I.hasRenderPass())===!1){let Ae=w.opaque,de=w.transmissive;if(A.setupLights(),N.isArrayCamera){let Se=N.cameras;if(de.length>0)for(let Ce=0,Ve=Se.length;Ce<Ve;Ce++){let tt=Se[Ce];X1(Ae,de,b,tt)}et&&P.render(b);for(let Ce=0,Ve=Se.length;Ce<Ve;Ce++){let tt=Se[Ce];W1(w,b,tt,tt.viewport)}}else de.length>0&&X1(Ae,de,b,N),et&&P.render(b),W1(w,b,N)}ee!==null&&B===0&&(Ge.updateMultisampleRenderTarget(ee),Ge.updateRenderTargetMipmap(ee)),k&&I.end(C),b.isScene===!0&&b.onAfterRender(C,b,N),le.resetDefaultState(),G=-1,Z=null,S.pop(),S.length>0?(A=S[S.length-1],Ge.setTextureUnits(A.state.textureUnits),ae===!0&&$.setGlobalState(C.clippingPlanes,A.state.camera)):A=null,_.pop(),_.length>0?w=_[_.length-1]:w=null,O!==null&&O.renderEnd()};function Qo(b,N,X,k){if(b.visible===!1)return;if(b.layers.test(N.layers)){if(b.isGroup)X=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(N);else if(b.isLight)A.pushLight(b),b.castShadow&&A.pushShadow(b);else if(b.isSprite){let Ae=N.isArrayCamera?ce:te;if(!b.frustumCulled||b.intersectsFrustum(Ae)){k&&Pe.setFromMatrixPosition(b.matrixWorld).applyMatrix4(ge);let de=ne.update(b),Se=b.material;Se.visible&&w.push(b,de,Se,X,Pe.z,null,N)}}else if(b.isMesh||b.isLine||b.isPoints){let Ae=N.isArrayCamera?ce:te;if(!b.frustumCulled||b.intersectsFrustum(Ae)){let de=ne.update(b),Se=b.material;if(k&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Pe.copy(b.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),Pe.copy(de.boundingSphere.center)),Pe.applyMatrix4(b.matrixWorld).applyMatrix4(ge)),Array.isArray(Se)){let Ce=de.groups;for(let Ve=0,tt=Ce.length;Ve<tt;Ve++){let Ee=Ce[Ve],nt=Se[Ee.materialIndex];nt&&nt.visible&&w.push(b,de,nt,X,Pe.z,Ee,N)}}else Se.visible&&w.push(b,de,Se,X,Pe.z,null,N)}}}let me=b.children;for(let Ae=0,de=me.length;Ae<de;Ae++)Qo(me[Ae],N,X,k)}function W1(b,N,X,k){let{opaque:W,transmissive:me,transparent:Ae}=b;A.setupLightsView(X),ae===!0&&$.setGlobalState(C.clippingPlanes,X),k&&fe.viewport(Q.copy(k)),W.length>0&&zr(W,N,X),me.length>0&&zr(me,N,X),Ae.length>0&&zr(Ae,N,X),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function X1(b,N,X,k){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[k.id]===void 0){let Ee=Ke.has("EXT_color_buffer_half_float")||Ke.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[k.id]=new jt(1,1,{generateMipmaps:!0,type:Ee?bn:Yt,minFilter:Zn,samples:Math.max(4,ut.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:it.workingColorSpace})}let me=A.state.transmissionRenderTarget[k.id],Ae=k.viewport||Q;me.setSize(Ae.z*C.transmissionResolutionScale,Ae.w*C.transmissionResolutionScale);let de=C.getRenderTarget(),Se=C.getActiveCubeFace(),Ce=C.getActiveMipmapLevel();C.setRenderTarget(me),C.getClearColor(q),_e=C.getClearAlpha(),_e<1&&C.setClearColor(16777215,.5),C.clear(),et&&P.render(X);let Ve=C.toneMapping;C.toneMapping=Nn;let tt=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),A.setupLightsView(k),ae===!0&&$.setGlobalState(C.clippingPlanes,k),zr(b,X,k),Ge.updateMultisampleRenderTarget(me),Ge.updateRenderTargetMipmap(me),Ke.has("WEBGL_multisampled_render_to_texture")===!1){let Ee=!1;for(let nt=0,Tt=N.length;nt<Tt;nt++){let ft=N[nt],{object:dt,geometry:Ft,material:Re,group:Vt}=ft;if(Re.side===St&&dt.layers.test(k.layers)){let ot=Re.side;Re.side=Mt,Re.needsUpdate=!0,q1(dt,X,k,Ft,Re,Vt),Re.side=ot,Re.needsUpdate=!0,Ee=!0}}Ee===!0&&(Ge.updateMultisampleRenderTarget(me),Ge.updateRenderTargetMipmap(me))}C.setRenderTarget(de,Se,Ce),C.setClearColor(q,_e),tt!==void 0&&(k.viewport=tt),C.toneMapping=Ve}function zr(b,N,X){let k=N.isScene===!0?N.overrideMaterial:null;for(let W=0,me=b.length;W<me;W++){let Ae=b[W],{object:de,geometry:Se,group:Ce}=Ae,Ve=Ae.material;Ve.allowOverride===!0&&k!==null&&(Ve=k),de.layers.test(X.layers)&&q1(de,N,X,Se,Ve,Ce)}}function q1(b,N,X,k,W,me){O!==null&&W.isNodeMaterial&&O.setObject(b,W),b.onBeforeRender(C,N,X,k,W,me),b.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),W.onBeforeRender(C,N,X,k,b,me),W.transparent===!0&&W.side===St&&W.forceSinglePass===!1?(W.side=Mt,W.needsUpdate=!0,C.renderBufferDirect(X,N,k,W,b,me),W.side=Dn,W.needsUpdate=!0,C.renderBufferDirect(X,N,k,W,b,me),W.side=St):C.renderBufferDirect(X,N,k,W,b,me),b.onAfterRender(C,N,X,k,W,me)}function Y1(b){let N=0;for(let X of b)X.texture!==null&&N++;return N}function Ns(b,N,X){N.isScene!==!0&&(N=je);let k=Fe.get(b),W=A.state.lights,me=A.state.shadowsArray,Ae=W.state.version,de=j.getParameters(b,W.state,me,N,X,A.state.lightProbeGridArray),Se=j.getProgramCacheKey(de),Ce=k.programs;k.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?N.environment:null,k.fog=N.fog;let Ve=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;k.envMap=R.get(b.envMap||k.environment,Ve),k.envMapRotation=k.environment!==null&&b.envMap===null?N.environmentRotation:b.envMapRotation,Ce===void 0&&(b.addEventListener("dispose",ct),Ce=new Map,k.programs=Ce,k.programVariants=new Map);let tt=Ce.get(Se);if(tt!==void 0){if(k.currentProgram===tt&&k.lightsStateVersion===Ae)return J1(b,de),tt}else de.uniforms=j.getUniforms(b),O!==null&&b.isNodeMaterial&&O.build(b,X,de),b.onBeforeCompile(de,C),tt=j.acquireProgram(de,Se),Ce.set(Se,tt),k.uniforms=de.uniforms;let Ee=k.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ee.clippingPlanes=$.uniform),J1(b,de),k.needsLights=Mu(b),k.lightsStateVersion=Ae,k.needsLights&&(Ee.ambientLightColor.value=W.state.ambient,Ee.lightProbe.value=W.state.probe,Ee.sunLights.value=W.state.sun,Ee.sunLightShadows.value=W.state.sunShadow,Ee.directionalLights.value=W.state.directional,Ee.directionalLightShadows.value=W.state.directionalShadow,Ee.spotLights.value=W.state.spot,Ee.spotLightShadows.value=W.state.spotShadow,Ee.rectAreaLights.value=W.state.rectArea,Ee.ltc_1.value=W.state.rectAreaLTC1,Ee.ltc_2.value=W.state.rectAreaLTC2,Ee.pointLights.value=W.state.point,Ee.pointLightShadows.value=W.state.pointShadow,Ee.hemisphereLights.value=W.state.hemi,Ee.sunShadowMatrix.value=W.state.sunShadowMatrix,Ee.sunShadowCascade.value=W.state.sunShadowCascade,Ee.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ee.spotLightMatrix.value=W.state.spotLightMatrix,Ee.spotLightMap.value=W.state.spotLightMap,Ee.pointShadowMatrix.value=W.state.pointShadowMatrix),k.numLightProbeGrids=Y1(A.state.lightProbeGridArray),k.currentProgram=tt,k.uniformsList=null,tt}function xu(b,N,X,k,W){let me=Fe.get(b),Ae=me.currentProgram.id+","+k+","+W,de=me.programVariants.get(Ae);return de===void 0?(de=Ns(b,N,X),me.programVariants.set(Ae,de)):(me.currentProgram=de,me.uniformsList=null,me.outputColorSpace=k,me.toneMapping=W),de}function Z1(b){if(b.uniformsList===null){let N=b.currentProgram.getUniforms();b.uniformsList=ws.seqWithValue(N.seq,b.uniforms)}return b.uniformsList}function J1(b,N){let X=Fe.get(b);X.outputColorSpace=N.outputColorSpace,X.batching=N.batching,X.batchingColor=N.batchingColor,X.instancing=N.instancing,X.instancingColor=N.instancingColor,X.instancingMorph=N.instancingMorph,X.skinning=N.skinning,X.morphTargets=N.morphTargets,X.morphNormals=N.morphNormals,X.morphColors=N.morphColors,X.morphTargetsCount=N.morphTargetsCount,X.numClippingPlanes=N.numClippingPlanes,X.numIntersection=N.numClipIntersection,X.vertexAlphas=N.vertexAlphas,X.vertexTangents=N.vertexTangents,X.toneMapping=N.toneMapping}function vu(b,N,X,k,W){N.isScene!==!0&&(N=je),Ge.resetTextureUnits();let me=N.fog,Ae=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?N.environment:null,de=ee===null?C.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:it.workingColorSpace,Se=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,Ce=R.get(k.envMap||Ae,Se),Ve=k.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,tt=!!X.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Ee=!!X.morphAttributes.position,nt=!!X.morphAttributes.normal,Tt=!!X.morphAttributes.color,ft=Nn;k.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(ft=C.toneMapping);let dt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Ft=dt!==void 0?dt.length:0,Re=Fe.get(k),Vt=A.state.lights;if(ae===!0&&(be===!0||b!==Z)){let xt=b===Z&&k.id===G;$.setState(k,b,xt)}let ot=!1,Ai=!1;k.version===Re.__version?Re.needsLights&&Re.lightsStateVersion!==Vt.state.version||W.isBatchedMesh&&Re.batching===!1||!W.isBatchedMesh&&Re.batching===!0||W.isBatchedMesh&&Re.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Re.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Re.instancing===!1||!W.isInstancedMesh&&Re.instancing===!0||W.isSkinnedMesh&&Re.skinning===!1||!W.isSkinnedMesh&&Re.skinning===!0||W.isInstancedMesh&&Re.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Re.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Re.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Re.instancingMorph===!1&&W.morphTexture!==null||Re.envMap!==Ce||k.fog===!0&&Re.fog!==me||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==$.numPlanes||Re.numIntersection!==$.numIntersection)||Re.vertexAlphas!==Ve||Re.vertexTangents!==tt||Re.morphTargets!==Ee||Re.morphNormals!==nt||Re.morphColors!==Tt||Re.morphTargetsCount!==Ft||Re.numLightProbeGrids!==Y1(A.state.lightProbeGridArray)?ot=!0:(Re.outputColorSpace!==de||Re.toneMapping!==ft)&&(Ai=!0):(ot=!0,Re.__version=k.version);let Ot=Re.currentProgram;(ot===!0||Ai===!0)&&(Ot=Ai===!0?xu(k,N,W,de,ft):Ns(k,N,W),O&&k.isNodeMaterial&&O.onUpdateProgram(k,Ot,Re));let Gr=!1,si=!1,Ei=!1,st=Ot.getUniforms(),Lt=Re.uniforms;if(fe.useProgram(Ot.program)&&(Gr=!0,si=!0,Ei=!0),k.id!==G&&(G=k.id,si=!0),Gr||Z!==b){fe.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),st.setValue(U,"projectionMatrix",b.projectionMatrix),st.setValue(U,"viewMatrix",b.matrixWorldInverse);let Ct=st.map.cameraPosition;Ct!==void 0&&Ct.setValue(U,We.setFromMatrixPosition(b.matrixWorld)),ut.logarithmicDepthBuffer&&st.setValue(U,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&st.setValue(U,"isOrthographic",b.isOrthographicCamera===!0),Z!==b&&(Z=b,si=!0,Ei=!0)}if(Re.needsLights&&(Vt.state.sunShadowMap.length>0&&st.setValue(U,"sunShadowMap",Vt.state.sunShadowMap,Ge),Vt.state.directionalShadowMap.length>0&&st.setValue(U,"directionalShadowMap",Vt.state.directionalShadowMap,Ge),Vt.state.spotShadowMap.length>0&&st.setValue(U,"spotShadowMap",Vt.state.spotShadowMap,Ge),Vt.state.pointShadowMap.length>0&&st.setValue(U,"pointShadowMap",Vt.state.pointShadowMap,Ge)),W.isSkinnedMesh){st.setOptional(U,W,"bindMatrix"),st.setOptional(U,W,"bindMatrixInverse");let xt=W.skeleton;xt&&(xt.boneTexture===null&&xt.computeBoneTexture(),st.setValue(U,"boneTexture",xt.boneTexture,Ge))}W.isBatchedMesh&&(st.setOptional(U,W,"batchingTexture"),st.setValue(U,"batchingTexture",W._matricesTexture,Ge),st.setOptional(U,W,"batchingIdTexture"),st.setValue(U,"batchingIdTexture",W._indirectTexture,Ge),st.setOptional(U,W,"batchingColorTexture"),W._colorsTexture!==null&&st.setValue(U,"batchingColorTexture",W._colorsTexture,Ge));let mn=X.morphAttributes;if((mn.position!==void 0||mn.normal!==void 0||mn.color!==void 0)&&K.update(W,X,Ot),(si||Re.receiveShadow!==W.receiveShadow)&&(Re.receiveShadow=W.receiveShadow,st.setValue(U,"receiveShadow",W.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&N.environment!==null&&(Lt.envMapIntensity.value=N.environmentIntensity),Lt.dfgLUT!==void 0&&(Lt.dfgLUT.value=w3()),si){if(st.setValue(U,"toneMappingExposure",C.toneMappingExposure),Re.needsLights&&yu(Lt,Ei),me&&k.fog===!0&&oe.refreshFogUniforms(Lt,me),oe.refreshMaterialUniforms(Lt,k,ve,Ne,A.state.transmissionRenderTarget[b.id]),Re.needsLights&&Re.numLightProbeGrids>0){let xt=x,Ct=0;for(let zn of A.state.lightProbeGridArray)zn.texture!==null&&(xt.textures[Ct]=zn.texture,xt.min[Ct]=zn.boundingBox.min,xt.max[Ct]=zn.boundingBox.max,xt.resolution[Ct]=zn.resolution,Ct++);for(let zn in xt)xt[zn].length=Ct;Lt.probesSH.value=xt.textures,Lt.probesMin.value=xt.min,Lt.probesMax.value=xt.max,Lt.probesResolution.value=xt.resolution}ws.upload(U,Z1(Re),Lt,Ge)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(ws.upload(U,Z1(Re),Lt,Ge),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&st.setValue(U,"center",W.center),st.setValue(U,"modelViewMatrix",W.modelViewMatrix),st.setValue(U,"normalMatrix",W.normalMatrix),st.setValue(U,"modelMatrix",W.matrixWorld),k.uniformsGroups!==void 0){let xt=k.uniformsGroups;for(let Ct=0,zn=xt.length;Ct<zn;Ct++){let K1=xt[Ct];Le.update(K1,Ot),Le.bind(K1,Ot)}}return Ot}function yu(b,N){b.ambientLightColor.needsUpdate=N,b.lightProbe.needsUpdate=N,b.sunLights.needsUpdate=N,b.sunLightShadows.needsUpdate=N,b.directionalLights.needsUpdate=N,b.directionalLightShadows.needsUpdate=N,b.pointLights.needsUpdate=N,b.pointLightShadows.needsUpdate=N,b.spotLights.needsUpdate=N,b.spotLightShadows.needsUpdate=N,b.rectAreaLights.needsUpdate=N,b.hemisphereLights.needsUpdate=N}function Mu(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return ee},this.setRenderTargetTextures=function(b,N,X){let k=Fe.get(b);k.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),Fe.get(b.texture).__webglTexture=N,Fe.get(b.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:X,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,N){let X=Fe.get(b);X.__webglFramebuffer=N,X.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(b,N=0,X=0){ee=b,z=N,B=X;let k=null,W=!1,me=!1;if(b){let de=Fe.get(b);if(de.__useDefaultFramebuffer!==void 0){fe.bindFramebuffer(U.FRAMEBUFFER,de.__webglFramebuffer),Q.copy(b.viewport),xe.copy(b.scissor),Te=b.scissorTest,fe.viewport(Q),fe.scissor(xe),fe.setScissorTest(Te),G=-1;return}else if(de.__webglFramebuffer===void 0)Ge.setupRenderTarget(b);else if(de.__hasExternalTextures)Ge.rebindTextures(b,Fe.get(b.texture).__webglTexture,Fe.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Ve=b.depthTexture;if(de.__boundDepthTexture!==Ve){if(Ve!==null&&Fe.has(Ve)&&(b.width!==Ve.image.width||b.height!==Ve.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(b)}}let Se=b.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(me=!0);let Ce=Fe.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ce[N])?k=Ce[N][X]:k=Ce[N],W=!0):b.samples>0&&Ge.useMultisampledRTT(b)===!1?k=Fe.get(b).__webglMultisampledFramebuffer:Array.isArray(Ce)?k=Ce[X]:k=Ce,Q.copy(b.viewport),xe.copy(b.scissor),Te=b.scissorTest}else Q.copy(Oe).multiplyScalar(ve).floor(),xe.copy(Je).multiplyScalar(ve).floor(),Te=Qe;if(X!==0&&(k=H),fe.bindFramebuffer(U.FRAMEBUFFER,k)&&fe.drawBuffers(b,k),fe.viewport(Q),fe.scissor(xe),fe.setScissorTest(Te),W){let de=Fe.get(b.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+N,de.__webglTexture,X)}else if(me){let de=N;for(let Se=0;Se<b.textures.length;Se++){let Ce=Fe.get(b.textures[Se]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Se,Ce.__webglTexture,X,de)}}else if(b!==null&&X!==0){let de=Fe.get(b.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,de.__webglTexture,X)}G=-1};function $1(b){let N=Fe.get(b);return(N.__readFormat!==b.format||N.__readType!==b.type)&&(N.__readFormat=b.format,N.__readType=b.type,N.__formatReadable=ut.textureFormatReadable(b.format),N.__typeReadable=ut.textureTypeReadable(b.type)),N}this.readRenderTargetPixels=function(b,N,X,k,W,me,Ae,de=0){if(!(b&&b.isWebGLRenderTarget)){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=Fe.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ae!==void 0&&(Se=Se[Ae],Array.isArray(Se)&&(Se=Se[0])),Se){fe.bindFramebuffer(U.FRAMEBUFFER,Se);try{let Ce=b.textures[de],Ve=Ce.format,tt=Ce.type;b.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+de);let Ee=$1(Ce);if(Ee.__formatReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ee.__typeReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=b.width-k&&X>=0&&X<=b.height-W&&U.readPixels(N,X,k,W,re.convert(Ve),re.convert(tt),me)}finally{let Ce=ee!==null?Fe.get(ee).__webglFramebuffer:null;fe.bindFramebuffer(U.FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(b,N,X,k,W,me,Ae,de=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=Fe.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ae!==void 0&&(Se=Se[Ae],Array.isArray(Se)&&(Se=Se[0])),Se)if(N>=0&&N<=b.width-k&&X>=0&&X<=b.height-W){fe.bindFramebuffer(U.FRAMEBUFFER,Se);let Ce=b.textures[de],Ve=Ce.format,tt=Ce.type;b.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+de);let Ee=$1(Ce);if(Ee.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ee.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let nt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,nt),U.bufferData(U.PIXEL_PACK_BUFFER,me.byteLength,U.STREAM_READ),U.readPixels(N,X,k,W,re.convert(Ve),re.convert(tt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let Tt=ee!==null?Fe.get(ee).__webglFramebuffer:null;fe.bindFramebuffer(U.FRAMEBUFFER,Tt);let ft=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await hh(U,ft,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,nt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,me),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(nt),U.deleteSync(ft),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,N=null,X=0){let k=Math.pow(2,-X),W=Math.floor(b.image.width*k),me=Math.floor(b.image.height*k),Ae=N!==null?N.x:0,de=N!==null?N.y:0;Ge.setTexture2D(b,0),U.copyTexSubImage2D(U.TEXTURE_2D,X,0,0,Ae,de,W,me),fe.unbindTexture()},this.copyTextureToTexture=function(b,N,X=null,k=null,W=0,me=0){let Ae,de,Se,Ce,Ve,tt,Ee,nt,Tt,ft=b.isCompressedTexture?b.mipmaps[me]:b.image;if(X!==null)Ae=X.max.x-X.min.x,de=X.max.y-X.min.y,Se=X.isBox3?X.max.z-X.min.z:1,Ce=X.min.x,Ve=X.min.y,tt=X.isBox3?X.min.z:0;else{let st=Math.pow(2,-W);Ae=Math.floor(ft.width*st),de=Math.floor(ft.height*st),b.isDataArrayTexture?Se=ft.depth:b.isData3DTexture?Se=Math.floor(ft.depth*st):Se=1,Ce=0,Ve=0,tt=0}k!==null?(Ee=k.x,nt=k.y,Tt=k.z):(Ee=0,nt=0,Tt=0);let dt=re.convert(N.format),Ft=re.convert(N.type),Re;N.isData3DTexture?(Ge.setTexture3D(N,0),Re=U.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Ge.setTexture2DArray(N,0),Re=U.TEXTURE_2D_ARRAY):(Ge.setTexture2D(N,0),Re=U.TEXTURE_2D),fe.activeTexture(U.TEXTURE0),fe.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,N.flipY),fe.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),fe.pixelStorei(U.UNPACK_ALIGNMENT,N.unpackAlignment);let Vt=fe.getParameter(U.UNPACK_ROW_LENGTH),ot=fe.getParameter(U.UNPACK_IMAGE_HEIGHT),Ai=fe.getParameter(U.UNPACK_SKIP_PIXELS),Ot=fe.getParameter(U.UNPACK_SKIP_ROWS),Gr=fe.getParameter(U.UNPACK_SKIP_IMAGES);fe.pixelStorei(U.UNPACK_ROW_LENGTH,ft.width),fe.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ft.height),fe.pixelStorei(U.UNPACK_SKIP_PIXELS,Ce),fe.pixelStorei(U.UNPACK_SKIP_ROWS,Ve),fe.pixelStorei(U.UNPACK_SKIP_IMAGES,tt);let si=b.isDataArrayTexture||b.isData3DTexture,Ei=N.isDataArrayTexture||N.isData3DTexture;if(b.isDepthTexture){let st=Fe.get(b),Lt=Fe.get(N),mn=Fe.get(st.__renderTarget),xt=Fe.get(Lt.__renderTarget);fe.bindFramebuffer(U.READ_FRAMEBUFFER,mn.__webglFramebuffer),fe.bindFramebuffer(U.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let Ct=0;Ct<Se;Ct++)si&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Fe.get(b).__webglTexture,W,tt+Ct),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Fe.get(N).__webglTexture,me,Tt+Ct)),U.blitFramebuffer(Ce,Ve,Ce+Ae,Ve+de,Ee,nt,Ee+Ae,nt+de,U.DEPTH_BUFFER_BIT,U.NEAREST);fe.bindFramebuffer(U.READ_FRAMEBUFFER,null),fe.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(W!==0||b.isRenderTargetTexture||Fe.has(b)){let st=Fe.get(b),Lt=Fe.get(N);fe.bindFramebuffer(U.READ_FRAMEBUFFER,E),fe.bindFramebuffer(U.DRAW_FRAMEBUFFER,F);for(let mn=0;mn<Se;mn++)si?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,st.__webglTexture,W,tt+mn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,st.__webglTexture,W),Ei?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Lt.__webglTexture,me,Tt+mn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Lt.__webglTexture,me),W!==0?U.blitFramebuffer(Ce,Ve,Ce+Ae,Ve+de,Ee,nt,Ee+Ae,nt+de,U.COLOR_BUFFER_BIT,U.NEAREST):Ei?U.copyTexSubImage3D(Re,me,Ee,nt,Tt+mn,Ce,Ve,Ae,de):U.copyTexSubImage2D(Re,me,Ee,nt,Ce,Ve,Ae,de);fe.bindFramebuffer(U.READ_FRAMEBUFFER,null),fe.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Ei?b.isDataTexture||b.isData3DTexture?U.texSubImage3D(Re,me,Ee,nt,Tt,Ae,de,Se,dt,Ft,ft.data):N.isCompressedArrayTexture?U.compressedTexSubImage3D(Re,me,Ee,nt,Tt,Ae,de,Se,dt,ft.data):U.texSubImage3D(Re,me,Ee,nt,Tt,Ae,de,Se,dt,Ft,ft):b.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,me,Ee,nt,Ae,de,dt,Ft,ft.data):b.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,me,Ee,nt,ft.width,ft.height,dt,ft.data):U.texSubImage2D(U.TEXTURE_2D,me,Ee,nt,Ae,de,dt,Ft,ft);fe.pixelStorei(U.UNPACK_ROW_LENGTH,Vt),fe.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ot),fe.pixelStorei(U.UNPACK_SKIP_PIXELS,Ai),fe.pixelStorei(U.UNPACK_SKIP_ROWS,Ot),fe.pixelStorei(U.UNPACK_SKIP_IMAGES,Gr),me===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&U.generateMipmap(Re),fe.unbindTexture()},this.initRenderTarget=function(b){Fe.get(b).__webglFramebuffer===void 0&&Ge.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Ge.setTextureCube(b,0):b.isData3DTexture?Ge.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Ge.setTexture2DArray(b,0):Ge.setTexture2D(b,0),fe.unbindTexture()},this.resetState=function(){z=0,B=0,ee=null,fe.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return an}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}};function Vo(i,e=Math.PI/3){let t=i.index?i.toNonIndexed():i,n=t.attributes.position,s=n.count,r;if(n.isBufferAttribute===!0&&n.itemSize===3&&n.normalized===!1)r=n.array;else{r=new Float64Array(s*3);for(let x=0;x<s;x++)r[3*x+0]=n.getX(x),r[3*x+1]=n.getY(x),r[3*x+2]=n.getZ(x)}let a=Math.cos(e),o=(1+1e-10)*100,l=s/3,c=new Float64Array(l*3);for(let x=0;x<l;x++){let w=9*x,A=r[w+0],_=r[w+1],S=r[w+2],I=r[w+3],C=r[w+4],L=r[w+5],O=r[w+6],H=r[w+7],E=r[w+8],F=O-I,z=H-C,B=E-L,ee=A-I,G=_-C,Z=S-L,Q=z*Z-B*G,xe=B*ee-F*Z,Te=F*G-z*ee,q=1/(Math.sqrt(Q*Q+xe*xe+Te*Te)||1);c[3*x+0]=Q*q,c[3*x+1]=xe*q,c[3*x+2]=Te*q}let h=new Int32Array(s),p=new Float64Array(s*3),d=1;for(;d<s*2;)d<<=1;let u=d-1,g=new Int32Array(d),v=0;for(let x=0;x<s;x++){let w=3*x,A=Math.trunc(r[w+0]*o),_=Math.trunc(r[w+1]*o),S=Math.trunc(r[w+2]*o),I=(Math.imul(A,73856093)^Math.imul(_,19349663)^Math.imul(S,83492791))&u;for(;;){let C=g[I];if(C===0){let O=3*v;p[O+0]=A,p[O+1]=_,p[O+2]=S,g[I]=v+1,h[x]=v++;break}let L=3*(C-1);if(p[L+0]===A&&p[L+1]===_&&p[L+2]===S){h[x]=C-1;break}I=I+1&u}}let m=new Int32Array(v+1);for(let x=0;x<s;x++)m[h[x]+1]++;for(let x=0;x<v;x++)m[x+1]+=m[x];let f=new Int32Array(s),y=m.slice(0,v);for(let x=0;x<l;x++){let w=3*x;f[y[h[w+0]]++]=x,f[y[h[w+1]]++]=x,f[y[h[w+2]]++]=x}let T=new Float32Array(s*3);for(let x=0;x<l;x++){let w=3*x,A=c[w+0],_=c[w+1],S=c[w+2];for(let I=0;I<3;I++){let C=w+I,L=h[C],O=0,H=0,E=0;for(let z=m[L],B=m[L+1];z<B;z++){let ee=3*f[z],G=c[ee+0],Z=c[ee+1],Q=c[ee+2];A*G+_*Z+S*Q>a&&(O+=G,H+=Z,E+=Q)}let F=1/(Math.sqrt(O*O+H*H+E*E)||1);T[3*C+0]=O*F,T[3*C+1]=H*F,T[3*C+2]=E*F}}return t.setAttribute("normal",new Dt(T,3,!1)),t}var A3="varying vec3 vO;varying vec3 vON;",E3=`varying vec3 vO;varying vec3 vON;uniform vec3 uDir;uniform int uMode;uniform float uPas;uniform float uAmp;uniform float uTache;uniform float uEch;uniform float uBal;
float h1(float n){return fract(sin(n*91.345)*47453.5453);}
float n1(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h1(i),h1(i+1.),f);}
float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}`;function Rs(i,{mode:e=0,dir:t=[1,0,0],pas:n=.25,amp:s=.12,tache:r=.1,ech:a={value:1},bal:o={value:1e6}}={}){return i.onBeforeCompile=l=>{Object.assign(l.uniforms,{uDir:{value:new D(...t)},uMode:{value:e},uPas:{value:n},uAmp:{value:s},uTache:{value:r},uEch:a,uBal:o}),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
`+A3).replace("#include <begin_vertex>",`#include <begin_vertex>
vO=position;vON=normal;`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
`+E3+`
uniform mat3 normalMatrix;uniform mat4 modelViewMatrix;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
    if(uMode==2&&vO.x+vO.y>uBal)discard;
    {vec3 N=normalize(vON);vec3 ax=normalize(uDir);vec3 g;float c;
     if(uMode==0){vec3 p=vO-ax*dot(vO,ax);float r=length(p);vec3 rad=r>1e-4?p/r:vec3(0);float nx=dot(N,ax);vec3 gen=normalize(ax*dot(N,rad)-rad*nx+1e-5);g=gen;c=dot(vO,ax)*(1.-smoothstep(.6,.95,abs(nx)))+r*smoothstep(.6,.95,abs(nx))+dot(vO,ax)*.0;}
     else if(uMode==1){g=normalize(cross(ax,N)+1e-5);c=dot(vO,cross(abs(N.z)>.7?vec3(0,0,1):(abs(N.y)>.7?vec3(0,1,0):vec3(1,0,0)),ax));}
     else {bool cap=abs(N.z)>.7;g=cap?normalize(vec3(1,1,0)):vec3(0,0,1);c=cap?dot(vO,g):vO.z*uEch;}
     float w=fwidth(c)/uPas;float v=1.-smoothstep(.25,.6,w);
     float f=c/uPas;float s1=uMode==2?cos(6.2832*f):(n1(f*2.)-.5)*1.4+(n1(f*.37)-.5)*.9*(1.);
     float lo=(n1(c*.9+3.)-.5)*.35;
     vec3 o=N+g*uAmp*(s1*v+lo);
     normal=normalize(normalMatrix*o)*faceDirection;
     #ifdef USE_ANISOTROPY
     vec3 tt=normalize(normalMatrix*g);tt=normalize(tt-normal*dot(tt,normal));tbn=mat3(tt,cross(normal,tt),normal);
     #endif
     float t=n3(vO*.045+7.)*.55+n3(vO*.13)*.3+n3(vO*1.7)*.15;roughnessFactor=clamp(roughnessFactor*(1.+(t-.5)*uTache*2.)+(1.-v)*uAmp*.5+abs(s1)*v*uAmp*.25,.05,1.);}`).replace("#include <roughnessmap_fragment>","#include <roughnessmap_fragment>")},i.customProgramCacheKey=()=>"fini",i}var Ir=(i={})=>Rs(new hn({color:13883097,metalness:1,roughness:.24,anisotropy:.72,side:St}),{pas:.5,amp:.07,tache:.1,...i}),M1=()=>Rs(new hn({color:11844287,metalness:1,roughness:.5,side:St}),{mode:1,pas:.8,amp:.1,tache:.2}),Kn=(i={},e={})=>Rs(new hn({color:12170413,metalness:1,roughness:.3,anisotropy:.75,...e}),{pas:.5,amp:.07,tache:.12,...i}),S1=(i={},e={})=>Rs(new hn({color:11118499,metalness:1,roughness:.36,anisotropy:.5,...e}),{mode:1,dir:[0,0,1],pas:.5,amp:.07,tache:.2,...i}),Pr=()=>Rs(new hn({color:5593180,metalness:.85,roughness:.42}),{mode:1,dir:[0,1,0],pas:.6,amp:.04,tache:.25}),b1=(i,e={})=>Rs(new hn({color:i,metalness:0,roughness:.38,clearcoat:.35,clearcoatRoughness:.32}),{mode:2,pas:.9,amp:.2,tache:.05,...e});function jh(i,e=!1){let t=new Di,n=new en,s=(l,c,h,p,d,u,g,v)=>{let m=new Ie(n,new ps({color:new He(l).multiplyScalar(c)}));m.position.set(h,p,d),m.scale.set(u,g,v),m.lookAt(0,0,0),t.add(m)},r=new Ie(new dr(40,32,24),new ln({side:Mt,vertexShader:"varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 p;void main(){float h=p.y;vec3 c=mix(vec3(${e?".10,.10,.105":".055,.055,.06"}),vec3(${e?".42,.44,.47":".20,.215,.23"}),smoothstep(-.5,.7,h));c*=.75+.35*sin(p.x*5.+1.3)*sin(p.z*4.);gl_FragColor=vec4(c,1.);}`}));t.add(r),s("#fff6ea",13,-4,15,6,11,1.5,.2),s("#f2f6ff",11,5,15,-3,12,1.2,.2),s("#eaf2ff",5,-17,4,7,.2,11,5),s("#fff",3.2,15,3,10,.2,9,4),s("#ffe9cf",1.6,6,-7,14,12,1.6,.2),s("#fff",4.5,2,7,17,7,2.2,.2),s("#050505",1,0,1,18,9,3,.2),s("#080808",1,-12,-2,12,3,8,.2),s("#0a0a0a",1,11,9,9,2,9,.2);let a=new As(i),o=a.fromScene(t,.012).texture;return a.dispose(),o}var bi=57.9,jn=68,Dr=70.65,Hi=19,E1=89.65,R3=30,sn=180,C3=1.75,On=2*Math.PI,I3=25.4,Cs=4;var Nr=0,Lr=-1,qo=32,tu=i=>28-(28-I3)*Math.min(1,Math.max(0,i)/(2*On)),P3=i=>(i-=Math.floor(i),Math.abs(i*2-1)),A1=i=>(i%On+On)%On,nu=(i,e)=>{let t=Math.PI/3;return Math.min(28,e/Math.cos(A1(i)%t-t/2))},L3=i=>{if(Lr<0)return 28;let e=A1(Nr-i),t=e+On*Math.floor((Lr-e)/On+1e-9),n=t<0?28:nu(i,tu(t)),s=A1(i-Nr+Lr+Math.PI)-Math.PI,r=qo*Math.sin(s);return Math.abs(s)<.5&&Math.abs(r)<Cs&&(n=Math.min(n,qo*Math.cos(s)-Math.sqrt(Cs*Cs-r*r))),n},Yo=(i,e)=>Math.min(24.25+(i-bi)/.17,24.25+(jn-i)/.17,L3(e)),D3=(i,e)=>{let t=0;for(let n=-40;n<=40;n++){let s=i+n*.008,r=nu(s,e),a=r*Math.sin(s-i);Math.abs(a)<Cs&&(t=Math.max(t,r*Math.cos(s-i)+Math.sqrt(Cs*Cs-a*a)))}return t},N3=[[-1.5,6],[15.9,6],[15.9,12.3],[57.57,12.3],[57.57,24.25],[bi,24.25]],R1=[[118.5,0],[E1,0]];for(let i=1;i<=40;i++){let e=i/40*Math.PI/2;R1.push([Dr+Hi*Math.cos(e),Hi*Math.sin(e)])}R1.push([jn,Hi],[jn,24.25],[jn-.64,28],[bi,28]);var U3=(i,e)=>{let t=0;for(let n=1;n<i.length;n++)t+=Math.hypot(i[n][0]-i[n-1][0],i[n][1]-i[n-1][1]);t*=e;for(let n=1;n<i.length;n++){let s=Math.hypot(i[n][0]-i[n-1][0],i[n][1]-i[n-1][1]);if(t<=s){let r=s?t/s:1;return[i[n-1][0]+(i[n][0]-i[n-1][0])*r,i[n-1][1]+(i[n][1]-i[n-1][1])*r]}t-=s}return i[i.length-1]},Zt=[],Bn=[],dn=(i,e,t,n,s,r)=>{for(let a=0;a<n;a++)i.push({x0:e+(t-e)*a/n,x1:e+(t-e)*(a+1)/n,f:s,s:r})},Zo=(i,e,t,n)=>i.push({x0:e,x1:e,a:t,b:n});Zo(Zt,0,()=>0,()=>4.5);dn(Zt,0,1.5,1,i=>4.5+i);dn(Zt,1.5,12.4,50,(i,e)=>6-1.05*P3(i/C3-e/On)*Math.min(1,(i-1.5)/1.2,(12.4-i)/.8+.001));dn(Zt,12.4,15.9,6,i=>6-1.5*Math.sin((i-12.4)/3.5*Math.PI/2)**.5);Zo(Zt,15.9,()=>4.5,()=>11.7);dn(Zt,15.9,16.9,1,i=>11.7+(i-15.9)*.6);dn(Zt,16.9,56.4,1,()=>12.3);dn(Zt,56.4,57.57,5,i=>12.3+1.2*(1-Math.sqrt(Math.max(0,1-((i-56.4)/1.17)**2))));Zo(Zt,57.57,()=>13.5,()=>24.25);dn(Zt,57.57,bi,1,()=>24.25);dn(Bn,bi,bi+.64,16,Yo);dn(Bn,bi+.64,jn-.64,1,Yo);dn(Bn,jn-.64,jn,16,Yo);Zo(Bn,jn,()=>24.25,()=>Hi);dn(Bn,jn,Dr,1,()=>Hi);dn(Bn,Dr,E1,26,i=>Math.sqrt(Math.max(0,Hi*Hi-(i-Dr)**2)),1);var eu=(i,e)=>{if(i<=0||i>=E1)return 0;for(let t of i<bi?Zt:Bn)if(t.f&&i>=t.x0&&i<=t.x1)return t.f(i,e);return 0},C1=Zt.length+Bn.length+4,iu=C1*2*(sn+1),Wo=new Float32Array(iu*3),Xo=new Float32Array(iu*3),su=new Uint32Array(C1*sn*6),ru=[],au=[];for(let i=0;i<=sn;i++)ru.push(Math.cos(On*i/sn)),au.push(Math.sin(On*i/sn));for(let i=0,e=0;i<C1;i++)for(let t=0;t<sn;t++){let n=i*2*(sn+1)+t,s=n+sn+1;su.set([n,n+1,s,n+1,s+1,s],e),e+=6}var Is=new _t;Is.setAttribute("position",new Dt(Wo,3).setUsage(Fo));Is.setAttribute("normal",new Dt(Xo,3).setUsage(Fo));Is.setIndex(new Dt(su,1));var w1=[];function Qn(i,e,t,n,s,r,a){if(a!==void 0){if(w1[i]===a)return;w1[i]=a}else w1[i]=null;let o=i*2*(sn+1)*3,l=(sn+1)*3,c=t-e,h=.001;for(let p=0;p<=sn;p++,o+=3){let d=On*p/sn,u=n(d),g=s(d),v=ru[p],m=au[p];for(let f=0;f<2;f++){let y=o+f*l,T=f?g:u,x=f?t:e,w=f?s:n,A,_,S;r?(A=x-Dr,_=T+1e-6,S=0):(A=-(g-u)*(T||1),_=c*(T||1),S=-c*(w(d+h)-w(d-h))/(2*h));let I=Math.hypot(A,_,S)||1;A/=I,_/=I,S/=I,Wo[y]=x-45,Wo[y+1]=T*v,Wo[y+2]=T*m,Xo[y]=A,Xo[y+1]=_*v-S*m,Xo[y+2]=_*m+S*v}}}var Si=()=>0,Ho=()=>R3;function F3(i,e){let t=0,n=(s,r)=>{for(let a of s){let o=r?Math.max(a.x0,e):Math.min(a.x0,i),l=r?Math.max(a.x1,e):Math.min(a.x1,i);a.f?l-o<1e-6?Qn(t++,0,0,Si,Si,0,"z"):Qn(t++,o,l,c=>a.f(o,c),c=>a.f(l,c),a.s,o+"_"+l+(a.f===Yo?"_"+Nr+"_"+Lr+"_"+qo:"")):(r?a.x0>=e:a.x0<=i)?Qn(t++,a.x0,a.x0,a.a,a.b,0,"f"):Qn(t++,0,0,Si,Si,0,"z")}};if(n(Zt,0),n(Bn,1),e-i<.05)for(let s=0;s<4;s++)Qn(t++,0,0,Si,Si,0,"z");else Qn(t++,i,i,s=>eu(i-.01,s),Ho),Qn(t++,i,e,Ho,Ho),Qn(t++,e,e,Ho,s=>eu(e+.01,s)),Qn(t++,0,0,Si,Si,0,"z");Is.attributes.position.needsUpdate=Is.attributes.normal.needsUpdate=!0}var Ur=Is;var I1=(Zt.length+Bn.length)*sn*6,P1=N3,L1=R1,Fr=U3,D1=F3,N1=D3,U1=tu,ou=i=>{Nr=i},F1=(i,e)=>{Lr=i,qo=e},O1=()=>Nr;var Ti=matchMedia("(prefers-reduced-motion:reduce)").matches,Ps=()=>window.__poster;function Wi(i,{fov:e=24,dist:t=350,yaw:n=-.6,pitch:s=.25,clair:r=!1,expo:a=1,ratio:o=1.2,tour:l=.18,ombre:c}={}){let h;try{h=new zo({antialias:!0,alpha:!0,preserveDrawingBuffer:!!Ps()})}catch{return}h.setPixelRatio(Ps()?2:Math.min(devicePixelRatio,1.75)),h.toneMapping=_r,h.toneMappingExposure=a;let p=new Di,d=new Wt(e,1,10,2e3);p.environment=jh(h,r);let u=new rt;p.add(u);let g={R:h,scene:p,cam:d,g:u,yaw:n,pitch:s,dist:t,ratio:o,tour:l,pris:!1,touche:!1,avant(){},zoom:1},v=0,m=20,f=0,y=!0,T=0,x=null,w,A=()=>{let I=i.clientWidth,C=i.clientHeight;I&&(h.setSize(I,C,!1),d.aspect=I/C,d.updateProjectionMatrix(),g.dessine&&g.dessine(0))};i.append(h.domElement),A(),new ResizeObserver(A).observe(i),new IntersectionObserver(I=>{y=I[I.length-1].isIntersecting}).observe(i);let _=h.domElement;_.addEventListener("pointerdown",I=>{if(g.fige)return;x=I.clientX,w=I.clientY,g.pris=g.touche=!0,_.setPointerCapture(I.pointerId)}),_.addEventListener("pointermove",I=>{x!==null&&(f=(I.clientX-x)*.007,g.yaw+=f,(g.libre||I.pointerType==="mouse")&&(g.pitch=Math.max(g.libre?-1.57:-1.3,Math.min(g.libre?1.57:1.3,g.pitch+(I.clientY-w)*.006))),x=I.clientX,w=I.clientY)});for(let I of["pointerup","pointercancel"])_.addEventListener(I,()=>{x=null,g.pris=!1});g.dessine=I=>{g.avant(I),g.fige&&(x=null,f=0),x===null&&(g.yaw+=f,f*=.93,!g.touche&&!Ti&&(g.yaw+=g.tour*I)),d.position.set(0,0,g.dist*Math.max(1,g.ratio/d.aspect)/g.zoom),u.rotation.set(g.pitch,g.yaw,0),h.render(p,d)};let S=I=>{if(requestAnimationFrame(S),!y)return;let C=I-T,L=Math.min(.1,C/1e3||0);T=I,C<250&&v++>15&&(m+=(C-m)*.08,v>45&&m>38&&h.getPixelRatio()>.75&&(h.setPixelRatio(Math.max(.75,h.getPixelRatio()*.8)),A(),v=0,m=20)),g.dessine(L)};return requestAnimationFrame(S),g}Ur.addGroup(0,I1,0);Ur.addGroup(I1,1e9,1);var ei=Math.PI*2,Ut=75,kt=(i,e,t)=>Math.min(1,Math.max(0,(i-e)/(t-e))),fn=i=>i*i*(3-2*i),Or=(i,e,t=.8,n=2)=>new gi(i,{depth:e-2*t,bevelEnabled:!0,bevelSize:t,bevelThickness:t,bevelOffset:-t,bevelSegments:n,curveSegments:40}).translate(0,0,t),cu=i=>i.rotateY(Math.PI/2);function z1(i,e,t,n){let s=new rt,r=new on().absarc(0,0,i,0,ei),a=new mi;for(let l=0;l<6;l++){let c=l*Math.PI/3;a[l?"lineTo":"moveTo"](i*.52*Math.cos(c),i*.52*Math.sin(c))}a.closePath(),r.holes.push(a),s.add(new Ie(cu(Or(r,e,.5)),t));let o=new Ie(new In(i*.6,6).rotateY(-Math.PI/2),n);return o.position.x=e*.75,s.add(o),s}function O3(i,e=9){let t=document.createElement("canvas");t.width=t.height=128;let n=t.getContext("2d");n.font="600 92px Arial",n.textAlign="center",n.textBaseline="middle",n.fillStyle="rgba(20,20,20,.75)",n.fillText(i,64,68);let s=new Ni(t);return s.anisotropy=4,new Ie(new Pn(e,e).rotateY(-Math.PI/2),new cn({map:s,transparent:!0,roughness:.8,metalness:.2,polygonOffset:!0,polygonOffsetFactor:-2}))}function B3(){let i=new rt,e=Kn({pas:.7,amp:.06,tache:.16},{color:10855069,roughness:.33}),t=new cn({color:526602,metalness:.4,roughness:.7}),n=Pr(),s=105,r=[[0,21],[0,s-4],[3,s],[40,s],[43,s-3],[43,0]].map(([h,p])=>new ie(p,h)),a=new Ie(new _i(r,160).rotateZ(-Math.PI/2),e);a.material.side=St,a.position.x=Ut,i.add(a);let o=new Ie(new Mn(21,21,40,64,1,!0).rotateZ(Math.PI/2),new cn({color:789774,metalness:.6,roughness:.6,side:Mt}));o.position.x=Ut+20,i.add(o);let l=new Ie(new In(22,48).rotateY(-Math.PI/2),t);l.position.x=Ut+39,i.add(l);let c=new Ie(new xs(20,30,64).rotateY(-Math.PI/2),Pr());c.position.x=Ut-.15,i.add(c);for(let h=0;h<3;h++){let p=h*ei/3,d=new rt;d.rotation.x=p;let u=new Ie(new en(.4,66,21),t);u.position.set(Ut-.1,62,0),d.add(u);for(let[g,v,m]of[[56,-.6,6.4],[84,.5,6.4]]){let f=z1(m,3,n,t),y=new rt;y.rotation.x=v,f.position.set(Ut-1.2,g,0),y.add(f);let T=new Ie(new xs(m,m+1.1,40).rotateY(-Math.PI/2),t);T.position.set(Ut-.12,g,0),y.add(T),d.add(y)}for(let[g,v]of[[48,.62],[84,-.36],[92,.16]]){let m=new rt;m.rotation.x=v;let f=new Ie(new In(2.3,24).rotateY(-Math.PI/2),t);f.position.set(Ut-.14,g,0),m.add(f),d.add(m)}i.add(d)}return i}function B1(i,e,t,n,s){let r=new on,a=Math.asin(Math.min(1,s/i)),o=i*Math.cos(a);r.moveTo(-s,o);let l=16;for(let c=1;c<=l;c++){let h=-a+2*a*c/l;r.lineTo(i*Math.sin(h),i*Math.cos(h))}r.lineTo(t,o+(t-s)*.62),r.lineTo(t,e-3),r.lineTo(t-3,e),r.lineTo(-t+3,e),r.lineTo(-t,e-3),r.lineTo(-t,o+(t-s)*.62),r.closePath();for(let[c,h]of n)r.holes.push(new mi().absarc(0,c,h,0,ei,!0));return r}function lu(i,e){let t=new rt,n=e?Ir({mode:1,dir:[0,0,1],pas:.8,amp:.08,tache:.2}):S1(),s=new cn({color:460808,metalness:.5,roughness:.65}),r=Pr();n.side=Dn;for(let a=0;a<3;a++){let o=new rt;o.rotation.x=a*ei/3;let l=(c,h,p)=>{let d=new Ie(cu(Or(c,p,.7)),n);d.position.x=h,o.add(d)};if(e){l(B1(i,88,15,[[40,6.4],[68,6.4]],6),Ut-40,40);for(let c of[40,68]){let h=z1(5.4,6,r,s);h.position.set(Ut-24,c,0),o.add(h);let p=new Ie(new Mn(6.2,6.2,26,32,1,!0).rotateZ(Math.PI/2),Ir({pas:.8}));p.material.side=Mt,p.position.set(Ut-27,c,0),o.add(p)}}else{l(B1(i,60,13,[],8.5),Ut-40,18),l(B1(i,94,15,[[76,5.6]],8.5),Ut-22,22);let c=z1(5,6,r,s);c.position.set(Ut-16,76,0),o.add(c);let h=new Ie(new Mn(5.6,5.6,20,32,1,!0).rotateZ(Math.PI/2),s.clone());h.material.side=Mt,h.position.set(Ut-11,76,0),o.add(h);for(let d=0;d<4;d++){let u=new Ie(new en(17,1.1,1.2),s);u.position.set(Ut-31,35+d*4,-12.9),o.add(u);let g=u.clone();g.position.z=12.9,o.add(g)}let p=O3(String(a+1),8);p.position.set(Ut-40.1,42,0),o.add(p)}t.add(o)}return t}function z3(){let i=new rt,e=Pr(),t=S1({pas:.3,amp:.03,tache:.05},{color:14727258,roughness:.28,anisotropy:.2}),n=c=>{let h=new on;return c.forEach((p,d)=>d?h.lineTo(...p):h.moveTo(...p)),h.closePath(),h},s=new Ie(Or(n([[0,.1],[1.2,11.6],[-9.6,15],[-11,3.6]]),3.6,.35,3),t);s.position.z=-3.6,i.add(s);let r=new Ie(new Mn(1.9,1.9,.5,24).rotateX(Math.PI/2),e);r.position.set(-4.9,7.6,.05),i.add(r);let a=new Ie(new In(.95,6),new cn({color:131586,roughness:.9}));a.position.set(-4.9,7.6,.32),i.add(a);let o=new Ie(Or(n([[-1,4.2],[.2,12.4],[1.5,17],[1.5,70],[-18.5,70],[-18.5,24],[-11.4,15],[-11.6,6.2]]),14,.9),e);o.position.z=-18,i.add(o);let l=new Ie(Or(n([[1.5,18.5],[1.5,70],[-18.5,70],[-18.5,24],[-13,18.5]]),6,.9),e);return l.position.z=-5,i.add(l),i}function G3(){let i=new rt,e=3,t=4,n=24,s=72,r=90,a=[],o=[],l=v=>{let m=(v/ei*e%1+1)%1;return m<.16?t:m<.5?t-(m-.16)/.34*1.75:t-1.75+Math.pow((m-.5)/.5,2.4)*1.75};for(let v=0;v<=r;v++)for(let m=0;m<=s;m++){let f=m/s*ei,y=v/r*n,T=y>n-4?fn((y-n+4)/4):0,x=l(f)*(1-T)+t*T,w=f+y/n*ei*.62;a.push(-y,x*Math.cos(w),x*Math.sin(w))}for(let v=0;v<r;v++)for(let m=0;m<s;m++){let f=v*(s+1)+m,y=f+s+1;o.push(f,f+1,y,f+1,y+1,y)}let c=a.length/3;a.push(-.35,0,0);for(let v=0;v<s;v++)o.push(c,v+1,v);let h=new _t;h.setAttribute("position",new Xe(a,3)),h.setIndex(o),h.computeVertexNormals();let p=Kn({pas:.3,amp:.03,tache:.05},{color:10132120,roughness:.22,anisotropy:.3,side:St});i.add(new Ie(h,p));let d=new Ie(new Mn(t,t,14,40).rotateZ(Math.PI/2),p);d.position.x=-n-6.9,i.add(d);let u=[[0,4.2],[0,11],[2,13.4],[11,14],[12,14],[12.1,13],[13.5,13],[13.6,17.5],[14.6,18.5],[40,18.5],[41,17.5],[41,0]].map(([v,m])=>new ie(m,v)),g=new Ie(new _i(u,72).rotateZ(Math.PI/2),Kn({pas:.5,amp:.05,tache:.2},{color:4869199,roughness:.34,side:St}));return g.position.x=-n-11,i.add(g),i}var Jo=160;function tourelle(){let g=new rt,R=96,L=44,sh=new on;for(let k=0;k<12;k++){let a=(k+.5)*ei/12;sh[k?"lineTo":"moveTo"](R/Math.cos(ei/24)*Math.sin(a),R/Math.cos(ei/24)*Math.cos(a))}sh.closePath();let m=Kn({dir:[1,0,0],pas:.8,amp:.05,tache:.12},{color:9079949,roughness:.36}),b=Pr(),n=new cn({color:460808,metalness:.5,roughness:.65});g.add(new Ie(cu(Or(sh,L,1.6)),m));let c=new Ie(new Mn(40,40,8,64).rotateZ(Math.PI/2),b);c.position.x=L+3;g.add(c);for(let k=0;k<12;k++){let q=new rt;q.rotation.x=k*ei/12;let p=new Ie(new en(L-10,1.2,30),b);p.position.set(L/2,R+.2,0);q.add(p);for(let z of[-10,10])for(let x of[L/2-11,L/2+11]){let v=new Ie(new Mn(2.6,2.6,1.6,20),n);v.position.set(x,R+1,z);q.add(v)}let t=new Ie(new In(8,32).rotateY(Math.PI/2),n);t.position.set(L+.1,R-19,0);q.add(t);let w=new Ie(new xs(8,9.4,32).rotateY(Math.PI/2),b);w.position.set(L+.15,R-19,0);q.add(w);g.add(q)}return g}function machine(){let g=new rt,X=Ut+64,W=900,H=620,tx=pu(1800,1240,c=>{let d=c.createLinearGradient(0,0,0,1240);d.addColorStop(0,"#d5d9da");d.addColorStop(1,"#9fa6a8");c.fillStyle=d;c.fillRect(0,0,1800,1240);c.fillStyle="#6d7476";for(let x of[470,1330])c.fillRect(x,0,4,1240);c.fillRect(0,150,1800,4);c.fillStyle="#fff8";for(let x of[474,1334])c.fillRect(x,0,2,1240);c.fillRect(0,154,1800,2);for(let x of[440,504,1300,1364])for(let y=60;y<1240;y+=170){c.fillStyle="#7d8587";c.beginPath();c.arc(x,y,9,0,7);c.fill();c.fillStyle="#3a3f41";c.beginPath();c.arc(x,y,4.5,0,7);c.fill()}}),al=pu(512,512,c=>{let d=c.createRadialGradient(256,256,90,256,256,250);d.addColorStop(0,"#fff");d.addColorStop(.55,"#bbb");d.addColorStop(1,"#000");c.fillStyle=d;c.fillRect(0,0,512,512)});tx.colorSpace=Ht;let w=new Ie(new Pn(W,H).rotateY(-Math.PI/2),new cn({map:tx,alphaMap:al,transparent:!0,depthWrite:!1,roughness:.7,metalness:.05,color:13948116}));w.position.x=X;w.renderOrder=-2;g.add(w);let n=new Ie(new _i([[0,70],[22,70],[22,122],[0,128]].map(([h,p])=>new ie(p,h)),96).rotateZ(-Math.PI/2),Kn({pas:.8,amp:.05,tache:.1},{color:5791328,roughness:.42,side:St}));n.position.x=X-21;g.add(n);let M=[[w.material,1],[n.material,1]];return g.fondu=o=>{g.visible=o>0;for(let[m,k]of M)m.opacity=k*o;let t=o<1;n.material.transparent!==t&&(n.material.transparent=t,n.material.needsUpdate=!0)},g}function k3(){let i=new pi(Array.from({length:8},(o,l)=>new D(Math.cos(l*.8)*(.5+l*.13),Math.sin(l*.8)*(.5+l*.13),l*.34-1.2))),e=new Fi(i,14,.26,4);e.scale(1,1,1.5);let t=new js(e,new hn({color:14935785,metalness:1,roughness:.22,side:St}),Jo);t.frustumCulled=!1,t.count=Jo;let n=Array.from({length:Jo},()=>({t:9,p:new D,v:new D,r:new yn,w:new D,s:1})),s=new Nt,r=0,a=0;return t.jet=(o,l,c,h,p)=>{for(a+=c*o;a>1;){a--;let d=n[r=(r+1)%Jo];d.t=0,d.p.copy(l),d.v.set(h.x+(Math.random()-.5)*60,h.y+(Math.random()-.3)*70,h.z+(Math.random()-.4)*70),d.w.set(Math.random()*14,Math.random()*14,Math.random()*14),d.s=(p?.55:.8)*(.5+Math.random()*.9)}n.forEach((d,u)=>{d.t+=o,d.t>1.3?s.scale.setScalar(0):(d.v.y-=330*o,d.p.addScaledVector(d.v,o),d.r.x+=d.w.x*o,d.r.y+=d.w.y*o,d.r.z+=d.w.z*o,s.position.copy(d.p),s.rotation.copy(d.r),s.scale.setScalar(d.s*Math.min(1,(1.3-d.t)*5))),s.updateMatrix(),t.setMatrixAt(u,s.matrix)}),t.instanceMatrix.needsUpdate=!0},t.vide=()=>n.forEach(o=>o.t=9),t}function curs(c,pause,va,suite){c.addEventListener("pointerdown",pause);c.addEventListener("input",()=>{pause();va(c.value/1e3)});for(let t of["change","pointerup","pointercancel"])c.addEventListener(t,()=>{Ti||suite()})}function hu(i,e){let t=Wi(i,{dist:500,yaw:.72,pitch:.24,expo:1.25,ratio:1.3,tour:0});if(!t)return!1;t.libre=!0;let n=new Ln(16774374,1.1);n.position.set(40,120,120),t.scene.add(n);let s=new rt;t.g.add(s);let r=new rt,a=new rt,o=new rt;s.add(r),r.add(o);let l=[Ir({pas:.55,amp:.075,tache:.08}),M1()];Object.assign(l[1],{polygonOffset:!0,polygonOffsetFactor:2,polygonOffsetUnits:8}),o.add(new Ie(Ur,l));let c=B3(),h=lu(30,!1),p=lu(12.4,!0);a.add(c,h,p),s.add(a);let d=z3(),u=G3(),tu=tourelle(),tv=tourelle(),bi=new rt,mac=machine();bi.rotation.x=-0.85;bi.add(d);tv.position.set(-120,77*Math.cos(-1.15),77*Math.sin(-1.15));tv.rotation.x=-1.15;let ut=new rt;ut.add(u,tv);tu.position.set(-66,58+96,-8);d.add(tu);s.add(bi,ut,mac);let g=k3();s.add(g);let v=new D,m=new D,f=Ti||Ps()?1:0,y=f<1,T=-1,x=0,w=!1,A=S=>{let I=1.1111111111111112;return S<.1?I*S*S/.2:S>.9?1-I*(1-S)**2/.2:I*(S-.05)},_=()=>{if(f===T)return;T=f;let S=kt(f,.585,.955),[I,C]=Fr(P1,kt(f,.03,.27)),[L,O]=Fr(L1,kt(f,.36,.52)),H=S>0&&S<1,E=ei*3*A(S);H&&!w&&ou(E-o.rotation.x),w=H,H&&(o.rotation.x=E-O1()),F1(S>0?E:-1,H?N1(O1()-E,U1(E)):1e3),D1(I,L);let F=fn(kt(f,.298,.338)),z=fn(kt(f,.962,1)),B=fn(kt(f,.285,.3))*(1-fn(kt(f,.336,.352)));r.rotation.y=Math.PI*F,r.position.set(41*F*(1-z)-70*B,0,0),mac.fondu(1-kt(z,0,.45)),a.position.x=170*z,a.visible=z<.995,h.visible=f<.318,p.visible=!h.visible;let ee=kt(f,.27,.285)*(1-kt(f,.345,.358));for(let xe of[h,p])xe.children.forEach(Te=>{let q=Te.rotation.x;Te.position.set(0,Math.cos(q)*5*ee,Math.sin(q)*5*ee)});let G=f<.3,Z=f<.56;d.visible=Z&&f>.002,G?d.position.set(I-45,C+75*(1-fn(kt(f,.003,.03)))+75*fn(kt(f,.27,.295)),0):d.position.set(-(L-45)+41,O+75*(1-fn(kt(f,.342,.36)))+75*fn(kt(f,.52,.545)),0),ut.visible=u.visible=f>.545&&f<.985;let Q=60*(1-fn(kt(f,.55,.58)))+60*fn(kt(f,.957,.982));ut.position.set(-(57.9-46)+41+0,(S>0?N1(-o.rotation.x,U1(E)):32)+Q,0),e.etape.textContent=f<.03?"Tour Haas ST-15Y : brut \xD860 \xD7 120 mm":f<.285?"Phase 20 : profil, gorge et filetage M12":f<.355?"Retournement et reprise en mors doux":f<.545?"Phase 30 : profil c\xF4t\xE9 d\xF4me":f<.83?"Phase 30 : \xE9bauche de l'hexagone":f<.965?"Phase 30 : finition de l'hexagone":"Pi\xE8ce finie : tournez-la",e.curseur.value=Math.round(f*1e3)};return t.avant=S=>{y&&(f=Math.min(1,f+S/11),f>=1&&(y=!1)),_();let k=f<.965;if(k!==t.fige){t.fige=k;let q=t.R.domElement.style;q.cursor=k?"default":"",q.touchAction=k?"auto":""}if(k&&(t.touche=t.pris=!1),!t.touche){let q=1-Math.exp(-S*9),j=Math.PI*2;t.yaw-=Math.round((t.yaw-.72)/j)*j,t.yaw+=(.72-t.yaw)*q,t.pitch+=(.24-t.pitch)*q}let I=f>.028&&f<.27,C=f>.36&&f<.52,L=f>.585&&f<.955,O=f<.285||f>.355&&f<.56,H=Ti||L?0:O&&f<.97?y?11:.5:f>=.965?.3:0;L&&(x=0),x+=(H-x)*Math.min(1,S*4),o.rotation.x+=x*S,a.rotation.x=Math.cos(r.rotation.y)*o.rotation.x,Ti||(u.rotation.x+=(L||u.visible?26:0)*S,y&&(I||C)?(v.copy(d.position).applyAxisAngle(new D(1,0,0),bi.rotation.x),m.set(-35,55,75),g.jet(S,v,42,m)):y&&L?(v.set(ut.position.x-6,ut.position.y-4,0),m.set(-50,40,60),g.jet(S,v,60,m,!0)):g.jet(S,v,0,m));let E=fn(kt(f,.965,1));t.zoom=1+1.02*E,s.position.x=-2- -2*E,t.g.position.x=(1-E)*-4},e.etape.style.gridColumn="1/-1",e.bouton.style.gridArea="2/2",e.curseur.style.gridArea="2/1",curs(e.curseur,()=>{y=!1},S=>{f=S},()=>{y=f<1}),e.bouton.addEventListener("click",()=>{f=0,y=!0,o.rotation.x=0}),window.__t=(S,I)=>{y=!!I,f=S},window.__v=t,!0}function uu(i){let e=Wi(i,{dist:215,yaw:-.7,pitch:.3,expo:1.4,ratio:1.25,tour:.25});if(!e)return!1;F1(ei*3,1e3),D1(Fr(P1,1)[0],Fr(L1,1)[0]);let t=new Ln(16774374,1);return t.position.set(40,120,120),e.scene.add(t),e.g.add(new Ie(Ur,[Ir({pas:.55,amp:.075,tache:.08}),M1()])),window.__v=e,!0}var G1={v:[-1149,-964,30,-1126,-945,0,-1149,-964,690,-1126,-945,720,-1229,-860,30,-1265,-806,30,-1240,-790,0,-1190,-913,30,-1166,-895,0,-1204,-843,0,-1229,-860,690,-1265,-806,690,-1240,-790,720,-1190,-913,690,-1166,-895,720,-1204,-843,720,-964,-1149,30,-945,-1126,0,-964,-1149,690,-945,-1126,720,-860,-1229,30,-913,-1190,30,-895,-1166,0,-806,-1265,30,-797,-1229,0,-785,-1243,0,-779,-1248,1,-790,-1240,0,-758,-1263,3,-757,-1226,32,-843,-1204,0,-823,-1184,0,-811,-1207,0,-831,-1160,0,-836,-1134,0,-800,-1151,32,-805,-1130,32,-793,-1172,32,-784,-1192,32,-772,-1210,32,-860,-1229,690,-913,-1190,690,-895,-1166,720,-806,-1265,690,-790,-1240,720,-757,-1226,720,-843,-1204,720,-800,-1151,720,-805,-1130,720,-793,-1172,720,-784,-1192,720,-772,-1210,720,-1061,-1061,30,-1039,-1039,0,-1106,-1013,30,-1084,-993,0,-1013,-1106,30,-993,-1084,0,-1061,-1061,690,-1039,-1039,720,-1106,-1013,690,-1084,-993,720,-1013,-1106,690,-993,-1084,720,-992,-761,720,-958,-803,720,-838,-1109,0,-836,-1083,0,-806,-1109,32,-805,-1087,32,-831,-1057,0,-823,-1033,0,-800,-1066,32,-793,-1045,32,-811,-1010,0,-797,-988,0,-784,-1026,32,-772,-1007,32,-757,-991,32,-780,-969,0,-760,-952,0,-806,-1109,720,-805,-1087,720,-800,-1066,720,-793,-1045,720,-803,-958,720,-784,-1026,720,-772,-1007,720,-761,-992,720,-759,-993,720,-757,-991,723,-922,-844,720,-844,-922,720,-884,-884,720,-1331,-693,30,-1359,-634,30,-1386,-574,30,-1332,-621,0,-1358,-563,0,-1331,-693,690,-1359,-634,690,-1386,-574,690,-1332,-621,720,-1358,-563,720,-1410,-513,30,-1431,-451,30,-1449,-388,30,-1420,-380,0,-1381,-503,0,-1402,-442,0,-1410,-513,690,-1431,-451,690,-1449,-388,690,-1420,-380,720,-1381,-503,720,-1402,-442,720,-1299,-750,30,-1273,-735,0,-1304,-679,0,-1299,-750,690,-1273,-735,720,-1304,-679,720,-1133,-528,720,-1155,-478,720,-1175,-428,720,-1192,-376,720,-1464,-325,30,-1435,-318,0,-1477,-260,30,-1487,-196,30,-1457,-192,0,-1448,-255,0,-1331,-191,0,-1464,-325,690,-1435,-318,720,-1477,-260,690,-1487,-196,690,-1457,-192,720,-1448,-255,720,-1494,-131,30,-1464,-128,0,-1437,-120,0,-1451,-99,0,-1420,-140,0,-1412,-101,32,-1499,-65,30,-1463,-76,0,-1469,-64,0,-1469,-58,0,-1470,-51,1,-1473,-25,3,-1433,-64,32,-1424,-83,32,-1440,-43,32,-1445,-22,32,-1400,-157,0,-1379,-171,0,-1363,-144,32,-1397,-117,32,-1381,-132,32,-1356,-183,0,-1344,-153,32,-1323,-160,32,-1494,-131,690,-1464,-128,720,-1412,-101,720,-1499,-65,690,-1469,-64,720,-1433,-64,720,-1424,-83,720,-1440,-43,720,-1445,-22,720,-1363,-144,720,-1397,-117,720,-1381,-132,720,-1344,-153,720,-1323,-160,720,-1306,-196,0,-1280,-198,0,-1254,-196,0,-1229,-191,0,-1220,-271,720,-1231,-217,720,-1207,-324,720,-1302,-165,32,-1280,-166,32,-1258,-165,32,-1237,-160,32,-1204,-183,0,-1216,-153,32,-1197,-144,32,-1181,-171,0,-1179,-132,32,-1160,-157,0,-1163,-117,32,-1140,-140,0,-1148,-101,32,-1136,-83,32,-1127,-64,32,-1302,-165,720,-1280,-166,720,-1258,-165,720,-1239,-163,720,-1240,-161,720,-1237,-160,723,-1216,-153,749,-1197,-144,774,-1179,-132,797,-1163,-117,819,-1148,-100,839,-1148,-101,838,-1136,-83,855,-1127,-64,868,-1054,-672,720,-1083,-625,720,-1109,-577,720,-1024,-717,720,-943,-440,0,-961,-398,0,-942,-390,20,-942,-390,340,-852,-597,0,-797,-668,0,-767,-703,0,-752,-689,20,-752,-689,340,-825,-633,0,-809,-621,20,-836,-585,20,-781,-656,20,-809,-621,340,-836,-585,340,-781,-656,340,-901,-520,0,-922,-480,0,-905,-471,20,-877,-559,0,-860,-548,20,-883,-510,20,-905,-471,340,-860,-548,340,-883,-510,340,-924,-431,20,-924,-431,340,-992,-313,0,-977,-356,0,-958,-349,20,-973,-307,20,-958,-349,340,-973,-307,340,-1005,-269,0,-985,-264,20,-1015,-225,0,-996,-221,20,-985,-264,340,-996,-221,340,-1123,-120,0,-1109,-99,0,-1097,-76,0,-1089,-51,0,-1120,-43,32,-1115,-22,32,-1084,-26,0,-1036,-91,0,-1039,-45,0,-1024,-181,0,-1005,-177,20,-1031,-136,0,-1011,-133,20,-1005,-177,340,-1011,-133,340,-1016,-89,20,-1019,-44,20,-1016,-89,340,-1019,-44,340,-1122,-49,875,-1120,-43,878,-1115,-22,883,-753,-238,1280,-763,-204,1280,-753,-202,1280,-771,-171,1280,-762,-169,1280,-778,-137,1280,-783,-103,1280,-768,-135,1280,-773,-102,1280,-787,-69,1280,-777,-68,1280,-789,-34,1280,-779,-34,1280,-693,-1331,30,-634,-1359,30,-621,-1332,0,-574,-1386,30,-563,-1358,0,-693,-1331,690,-634,-1359,690,-621,-1332,720,-574,-1386,690,-563,-1358,720,-750,-1299,30,-737,-1276,4,-714,-1288,3,-741,-1240,32,-723,-1252,32,-704,-1262,32,-684,-1301,0,-691,-1299,1,-683,-1269,32,-679,-1304,0,-666,-1305,0,-662,-1273,32,-640,-1306,0,-640,-1275,32,-614,-1305,0,-618,-1273,32,-589,-1300,0,-597,-1269,32,-564,-1291,0,-576,-1262,32,-750,-1299,690,-735,-1273,720,-741,-1240,720,-723,-1252,720,-704,-1262,720,-683,-1269,720,-679,-1304,720,-662,-1273,720,-640,-1275,720,-618,-1273,720,-597,-1269,720,-576,-1262,720,-513,-1410,30,-503,-1381,0,-451,-1431,30,-388,-1449,30,-380,-1420,0,-442,-1402,0,-513,-1410,690,-503,-1381,720,-451,-1431,690,-388,-1449,690,-380,-1420,720,-442,-1402,720,-541,-1280,0,-557,-1252,32,-520,-1265,0,-539,-1240,32,-523,-1226,32,-500,-1248,0,-483,-1229,0,-508,-1210,32,-496,-1192,32,-487,-1172,32,-480,-1151,32,-475,-1130,32,-469,-1207,0,-457,-1184,0,-449,-1160,0,-444,-1134,0,-557,-1252,720,-539,-1240,720,-523,-1226,720,-508,-1210,720,-496,-1192,720,-487,-1172,720,-480,-1154,720,-478,-1155,720,-480,-1151,723,-475,-1130,749,-428,-1175,720,-376,-1192,720,-741,-977,32,-723,-965,32,-704,-955,32,-683,-948,32,-662,-944,32,-640,-943,32,-618,-944,32,-597,-948,32,-576,-955,32,-741,-977,749,-723,-965,774,-704,-955,797,-739,-937,0,-716,-926,0,-691,-917,0,-666,-912,0,-703,-767,0,-689,-752,20,-668,-797,0,-689,-752,340,-640,-911,0,-614,-912,0,-589,-917,0,-564,-926,0,-597,-852,0,-633,-825,0,-621,-809,20,-656,-781,20,-585,-836,20,-621,-809,340,-656,-781,340,-585,-836,340,-474,-1109,32,-475,-1087,32,-480,-1066,32,-487,-1045,32,-523,-991,32,-557,-965,32,-539,-977,32,-520,-952,0,-496,-1026,32,-508,-1007,32,-483,-988,0,-500,-969,0,-442,-1109,0,-444,-1083,0,-449,-1057,0,-457,-1033,0,-469,-1010,0,-440,-943,0,-398,-961,0,-390,-942,20,-390,-942,340,-474,-1109,774,-475,-1087,797,-541,-937,0,-520,-901,0,-559,-877,0,-548,-860,20,-480,-922,0,-471,-905,20,-510,-883,20,-548,-860,340,-471,-905,340,-510,-883,340,-431,-924,20,-431,-924,340,-683,-948,819,-661,-944,839,-662,-944,838,-640,-943,855,-618,-944,868,-603,-947,875,-597,-948,878,-576,-955,883,-480,-1066,819,-487,-1044,839,-487,-1045,838,-518,-996,875,-523,-991,878,-557,-965,886,-539,-977,883,-496,-1026,855,-508,-1007,868,-325,-1464,30,-318,-1435,0,-260,-1477,30,-255,-1448,0,-196,-1487,30,-192,-1457,0,-325,-1464,690,-318,-1435,720,-260,-1477,690,-255,-1448,720,-196,-1487,690,-192,-1457,720,-324,-1207,720,-271,-1220,720,-217,-1231,720,-131,-1494,30,-128,-1464,0,-65,-1499,30,-64,-1469,0,-131,-1494,690,-128,-1464,720,-65,-1499,690,-64,-1469,720,-163,-1239,720,-109,-1245,720,-55,-1249,720,-356,-977,0,-349,-958,20,-313,-992,0,-307,-973,20,-349,-958,340,-307,-973,340,-269,-1005,0,-264,-985,20,-225,-1015,0,-221,-996,20,-264,-985,340,-221,-996,340,-181,-1024,0,-177,-1005,20,-136,-1031,0,-133,-1011,20,-177,-1005,340,-133,-1011,340,-91,-1036,0,-45,-1039,0,-89,-1016,20,-44,-1019,20,-89,-1016,340,-44,-1019,340,-238,-753,1280,-204,-763,1280,-202,-753,1280,-171,-771,1280,-169,-762,1280,-137,-778,1280,-135,-768,1280,-103,-783,1280,-102,-773,1280,-69,-787,1280,-68,-777,1280,-34,-789,1280,-34,-779,1280,-735,-735,0,-721,-721,20,-721,-721,340,-666,-424,1280,-684,-395,1280,-658,-419,1280,-675,-390,1280,-627,-481,1280,-619,-475,1280,-582,-534,1280,-575,-527,1280,-605,-508,1280,-598,-501,1280,-647,-453,1280,-639,-447,1280,-534,-582,1280,-527,-575,1280,-481,-627,1280,-475,-619,1280,-508,-605,1280,-501,-598,1280,-424,-666,1280,-419,-658,1280,-395,-684,1280,-390,-675,1280,-453,-647,1280,-447,-639,1280,-559,-559,1280,-552,-552,1280,-716,-334,1280,-707,-330,1280,-730,-302,1280,-721,-298,1280,-701,-365,1280,-692,-360,1280,-742,-270,1280,-733,-267,1280,-744,-235,1280,-334,-716,1280,-330,-707,1280,-365,-701,1280,-360,-692,1280,-302,-730,1280,-298,-721,1280,-270,-742,1280,-267,-733,1280,-235,-744,1280,-753,-202,6360,-762,-169,6360,-768,-135,6360,-773,-102,6360,-777,-68,6360,-779,-34,6360,-202,-753,6360,-169,-762,6360,-135,-768,6360,-102,-773,6360,-68,-777,6360,-34,-779,6360,-658,-419,6360,-675,-390,6360,-619,-475,6360,-575,-527,6360,-598,-501,6360,-567,-476,6400,-639,-447,6360,-624,-398,6400,-587,-450,6400,-606,-424,6400,-527,-575,6360,-475,-619,6360,-501,-598,6360,-476,-567,6400,-419,-658,6360,-390,-675,6360,-447,-639,6360,-450,-587,6400,-424,-606,6400,-398,-624,6400,-552,-552,6360,-523,-523,6400,-546,-500,6400,-500,-546,6400,-707,-330,6360,-721,-298,6360,-692,-360,6360,-656,-342,6400,-684,-283,6400,-671,-313,6400,-733,-267,6360,-744,-235,6360,-706,-223,6400,-715,-192,6400,-695,-253,6400,-641,-370,6400,-722,-160,6400,-729,-128,6400,-734,-97,6400,-737,-64,6400,-739,-32,6400,-330,-707,6360,-360,-692,6360,-342,-656,6400,-298,-721,6360,-313,-671,6400,-283,-684,6400,-370,-641,6400,-267,-733,6360,-235,-744,6360,-253,-695,6400,-223,-706,6400,-192,-715,6400,-160,-722,6400,-128,-729,6400,-97,-734,6400,-64,-737,6400,-32,-739,6400,-1500,0,30,-1474,0,4,-1473,25,3,-1499,65,30,-1470,51,1,-1469,58,0,-1469,64,0,-1463,76,0,-1446,0,32,-1445,22,32,-1440,43,32,-1433,64,32,-1424,83,32,-1494,131,30,-1464,128,0,-1451,99,0,-1437,120,0,-1412,101,32,-1420,140,0,-1397,117,32,-1381,132,32,-1400,157,0,-1363,144,32,-1379,171,0,-1344,153,32,-1356,183,0,-1323,160,32,-1500,0,690,-1470,0,720,-1499,65,690,-1469,64,720,-1446,0,720,-1445,22,720,-1440,43,720,-1433,64,720,-1424,83,720,-1494,131,690,-1464,128,720,-1412,101,720,-1397,117,720,-1381,132,720,-1363,144,720,-1344,153,720,-1323,160,720,-1487,196,30,-1457,192,0,-1477,260,30,-1448,255,0,-1464,325,30,-1435,318,0,-1331,191,0,-1487,196,690,-1457,192,720,-1477,260,690,-1448,255,720,-1464,325,690,-1435,318,720,-1302,165,32,-1280,166,32,-1258,165,32,-1237,160,32,-1127,64,32,-1136,83,32,-1179,132,32,-1216,153,32,-1197,144,32,-1204,183,0,-1181,171,0,-1163,117,32,-1148,101,32,-1140,140,0,-1160,157,0,-1302,165,720,-1280,166,720,-1258,165,720,-1240,161,720,-1239,163,720,-1237,160,723,-1179,132,797,-1216,153,749,-1197,144,774,-1306,196,0,-1280,198,0,-1254,196,0,-1229,191,0,-1231,217,720,-1220,271,720,-1207,324,720,-1127,64,868,-1136,83,855,-1163,117,819,-1148,100,839,-1148,101,838,-1449,388,30,-1420,380,0,-1431,451,30,-1410,513,30,-1402,442,0,-1381,503,0,-1449,388,690,-1420,380,720,-1431,451,690,-1410,513,690,-1402,442,720,-1381,503,720,-1386,574,30,-1359,634,30,-1358,563,0,-1332,621,0,-1331,693,30,-1386,574,690,-1359,634,690,-1358,563,720,-1332,621,720,-1331,693,690,-1192,376,720,-1175,428,720,-1155,478,720,-1133,528,720,-1304,679,0,-1273,735,0,-1304,679,720,-1273,735,720,-1114,0,32,-1115,22,32,-1120,43,32,-1082,0,0,-1084,26,0,-1089,51,0,-1097,76,0,-1040,0,0,-1039,45,0,-1036,91,0,-1109,99,0,-1123,120,0,-1020,0,20,-1019,44,20,-1016,89,20,-1020,0,340,-1019,44,340,-1016,89,340,-1031,136,0,-1011,133,20,-1024,181,0,-1005,177,20,-1011,133,340,-1005,177,340,-1015,225,0,-996,221,20,-1005,269,0,-985,264,20,-996,221,340,-985,264,340,-992,313,0,-973,307,20,-977,356,0,-958,349,20,-973,307,340,-958,349,340,-1114,0,886,-1115,22,883,-1120,43,878,-1122,49,875,-790,0,1280,-780,0,1280,-789,34,1280,-779,34,1280,-787,69,1280,-777,68,1280,-783,103,1280,-778,137,1280,-773,102,1280,-768,135,1280,-771,171,1280,-762,169,1280,-763,204,1280,-753,202,1280,-753,238,1280,-961,398,0,-942,390,20,-943,440,0,-942,390,340,-1109,577,720,-1083,625,720,-1054,672,720,-1024,717,720,-924,431,20,-924,431,340,-922,480,0,-905,471,20,-901,520,0,-883,510,20,-877,559,0,-860,548,20,-905,471,340,-883,510,340,-860,548,340,-852,597,0,-836,585,20,-825,633,0,-809,621,20,-781,656,20,-836,585,340,-809,621,340,-781,656,340,-797,668,0,-767,703,0,-752,689,20,-752,689,340,-1299,750,30,-1240,790,0,-1265,806,30,-1229,860,30,-1204,843,0,-1190,913,30,-1166,895,0,-1299,750,690,-1240,790,720,-1265,806,690,-1229,860,690,-1204,843,720,-1190,913,690,-1166,895,720,-1149,964,30,-1126,945,0,-1149,964,690,-1126,945,720,-992,761,720,-958,803,720,-1106,1013,30,-1084,993,0,-1061,1061,30,-1039,1039,0,-1013,1106,30,-993,1084,0,-1106,1013,690,-1084,993,720,-1061,1061,690,-1039,1039,720,-1013,1106,690,-993,1084,720,-922,844,720,-884,884,720,-844,922,720,-797,988,0,-811,1010,0,-780,969,0,-760,952,0,-784,1026,32,-772,1007,32,-757,991,32,-823,1033,0,-831,1057,0,-800,1066,32,-836,1083,0,-838,1109,0,-805,1087,32,-806,1109,32,-793,1045,32,-803,958,720,-784,1026,720,-772,1007,720,-761,992,720,-759,993,720,-757,991,723,-800,1066,720,-805,1087,720,-806,1109,720,-793,1045,720,-964,1149,30,-945,1126,0,-964,1149,690,-945,1126,720,-895,1166,0,-913,1190,30,-860,1229,30,-836,1134,0,-831,1160,0,-805,1130,32,-800,1151,32,-823,1184,0,-843,1204,0,-811,1207,0,-793,1172,32,-784,1192,32,-772,1210,32,-797,1229,0,-806,1265,30,-790,1240,0,-785,1243,0,-779,1248,1,-757,1226,32,-758,1263,3,-895,1166,720,-913,1190,690,-860,1229,690,-805,1130,720,-800,1151,720,-843,1204,720,-793,1172,720,-784,1192,720,-772,1210,720,-806,1265,690,-790,1240,720,-757,1226,720,-744,235,1280,-742,270,1280,-733,267,1280,-730,302,1280,-721,298,1280,-716,334,1280,-707,330,1280,-692,360,1280,-701,365,1280,-735,735,0,-721,721,20,-721,721,340,-684,395,1280,-675,390,1280,-658,419,1280,-666,424,1280,-647,453,1280,-639,447,1280,-627,481,1280,-619,475,1280,-605,508,1280,-598,501,1280,-575,527,1280,-582,534,1280,-559,559,1280,-552,552,1280,-534,582,1280,-527,575,1280,-508,605,1280,-501,598,1280,-481,627,1280,-475,619,1280,-447,639,1280,-453,647,1280,-424,666,1280,-419,658,1280,-390,675,1280,-395,684,1280,-365,701,1280,-360,692,1280,-330,707,1280,-334,716,1280,-298,721,1280,-302,730,1280,-270,742,1280,-267,733,1280,-235,744,1280,-703,767,0,-689,752,20,-668,797,0,-689,752,340,-739,937,0,-716,926,0,-691,917,0,-666,912,0,-656,781,20,-633,825,0,-621,809,20,-585,836,20,-656,781,340,-621,809,340,-585,836,340,-640,911,0,-614,912,0,-597,852,0,-589,917,0,-564,926,0,-741,977,32,-704,955,32,-723,965,32,-683,948,32,-662,944,32,-640,943,32,-618,944,32,-597,948,32,-576,955,32,-741,977,749,-704,955,797,-723,965,774,-548,860,20,-559,877,0,-541,937,0,-520,901,0,-510,883,20,-471,905,20,-480,922,0,-548,860,340,-510,883,340,-471,905,340,-431,924,20,-431,924,340,-557,965,32,-520,952,0,-539,977,32,-523,991,32,-500,969,0,-508,1007,32,-496,1026,32,-483,988,0,-487,1045,32,-480,1066,32,-475,1087,32,-474,1109,32,-440,943,0,-469,1010,0,-390,942,20,-398,961,0,-390,942,340,-457,1033,0,-449,1057,0,-444,1083,0,-442,1109,0,-475,1087,797,-474,1109,774,-683,948,819,-661,944,839,-662,944,838,-640,943,855,-618,944,868,-603,947,875,-597,948,878,-576,955,883,-557,965,886,-539,977,883,-518,996,875,-523,991,878,-508,1007,868,-496,1026,855,-487,1044,839,-487,1045,838,-480,1066,819,-741,1240,32,-723,1252,32,-704,1262,32,-737,1276,4,-750,1299,30,-714,1288,3,-683,1269,32,-691,1299,1,-684,1301,0,-662,1273,32,-679,1304,0,-666,1305,0,-640,1275,32,-640,1306,0,-618,1273,32,-614,1305,0,-576,1262,32,-597,1269,32,-589,1300,0,-564,1291,0,-741,1240,720,-723,1252,720,-704,1262,720,-750,1299,690,-735,1273,720,-683,1269,720,-662,1273,720,-679,1304,720,-640,1275,720,-618,1273,720,-576,1262,720,-597,1269,720,-693,1331,30,-621,1332,0,-634,1359,30,-563,1358,0,-574,1386,30,-693,1331,690,-621,1332,720,-634,1359,690,-563,1358,720,-574,1386,690,-475,1130,32,-480,1151,32,-496,1192,32,-508,1210,32,-487,1172,32,-557,1252,32,-539,1240,32,-523,1226,32,-520,1265,0,-541,1280,0,-500,1248,0,-483,1229,0,-449,1160,0,-444,1134,0,-457,1184,0,-469,1207,0,-475,1130,749,-480,1154,720,-480,1151,723,-478,1155,720,-496,1192,720,-508,1210,720,-487,1172,720,-557,1252,720,-539,1240,720,-523,1226,720,-428,1175,720,-376,1192,720,-503,1381,0,-513,1410,30,-442,1402,0,-451,1431,30,-380,1420,0,-388,1449,30,-503,1381,720,-513,1410,690,-442,1402,720,-451,1431,690,-388,1449,690,-380,1420,720,-356,977,0,-349,958,20,-307,973,20,-313,992,0,-349,958,340,-307,973,340,-264,985,20,-269,1005,0,-221,996,20,-225,1015,0,-264,985,340,-221,996,340,-177,1005,20,-181,1024,0,-133,1011,20,-136,1031,0,-177,1005,340,-133,1011,340,-89,1016,20,-44,1019,20,-89,1016,340,-44,1019,340,-91,1036,0,-45,1039,0,-238,753,1280,-202,753,1280,-204,763,1280,-169,762,1280,-171,771,1280,-135,768,1280,-137,778,1280,-102,773,1280,-103,783,1280,-68,777,1280,-69,787,1280,-34,779,1280,-34,789,1280,-324,1207,720,-271,1220,720,-217,1231,720,-318,1435,0,-325,1464,30,-255,1448,0,-260,1477,30,-192,1457,0,-196,1487,30,-318,1435,720,-325,1464,690,-255,1448,720,-260,1477,690,-196,1487,690,-192,1457,720,-163,1239,720,-109,1245,720,-55,1249,720,-128,1464,0,-131,1494,30,-64,1469,0,-65,1499,30,-131,1494,690,-128,1464,720,-65,1499,690,-64,1469,720,-780,0,6360,-779,34,6360,-777,68,6360,-773,102,6360,-768,135,6360,-762,169,6360,-753,202,6360,-740,0,6400,-739,32,6400,-737,64,6400,-734,97,6400,-729,128,6400,-722,160,6400,-715,192,6400,-706,223,6400,-744,235,6360,-733,267,6360,-695,253,6400,-721,298,6360,-707,330,6360,-684,283,6400,-671,313,6400,-692,360,6360,-656,342,6400,-641,370,6400,-675,390,6360,-658,419,6360,-624,398,6400,-639,447,6360,-606,424,6400,-587,450,6400,-619,475,6360,-598,501,6360,-567,476,6400,-575,527,6360,-546,500,6400,-552,552,6360,-523,523,6400,-500,546,6400,-527,575,6360,-501,598,6360,-476,567,6400,-475,619,6360,-450,587,6400,-424,606,6400,-447,639,6360,-398,624,6400,-419,658,6360,-390,675,6360,-370,641,6400,-360,692,6360,-342,656,6400,-330,707,6360,-313,671,6400,-283,684,6400,-298,721,6360,-253,695,6400,-267,733,6360,-235,744,6360,-223,706,6400,-192,715,6400,-160,722,6400,-128,729,6400,-97,734,6400,-64,737,6400,-32,739,6400,-202,753,6360,-169,762,6360,-135,768,6360,-102,773,6360,-68,777,6360,-34,779,6360,0,-1500,30,0,-1470,0,65,-1499,30,64,-1469,0,131,-1494,30,128,-1464,0,0,-1500,690,0,-1470,720,65,-1499,690,64,-1469,720,131,-1494,690,128,-1464,720,0,-1250,720,55,-1249,720,109,-1245,720,163,-1239,720,196,-1487,30,192,-1457,0,260,-1477,30,255,-1448,0,325,-1464,30,318,-1435,0,196,-1487,690,192,-1457,720,260,-1477,690,255,-1448,720,325,-1464,690,318,-1435,720,217,-1231,720,271,-1220,720,324,-1207,720,0,-1040,0,45,-1039,0,91,-1036,0,0,-1020,20,44,-1019,20,89,-1016,20,0,-1020,340,44,-1019,340,89,-1016,340,136,-1031,0,133,-1011,20,181,-1024,0,177,-1005,20,133,-1011,340,177,-1005,340,225,-1015,0,221,-996,20,269,-1005,0,264,-985,20,221,-996,340,264,-985,340,313,-992,0,307,-973,20,349,-958,20,356,-977,0,307,-973,340,349,-958,340,0,-790,1280,0,-780,1280,34,-789,1280,34,-779,1280,69,-787,1280,68,-777,1280,103,-783,1280,102,-773,1280,137,-778,1280,135,-768,1280,171,-771,1280,169,-762,1280,204,-763,1280,202,-753,1280,238,-753,1280,388,-1449,30,380,-1420,0,451,-1431,30,442,-1402,0,513,-1410,30,503,-1381,0,388,-1449,690,380,-1420,720,451,-1431,690,442,-1402,720,513,-1410,690,503,-1381,720,469,-1207,0,457,-1184,0,444,-1134,0,449,-1160,0,483,-1229,0,500,-1248,0,541,-1280,0,520,-1265,0,523,-1226,32,539,-1240,32,557,-1252,32,487,-1172,32,508,-1210,32,496,-1192,32,480,-1151,32,475,-1130,32,376,-1192,720,428,-1175,720,523,-1226,720,539,-1240,720,557,-1252,720,487,-1172,720,508,-1210,720,496,-1192,720,478,-1155,720,480,-1151,723,480,-1154,720,475,-1130,749,574,-1386,30,563,-1358,0,634,-1359,30,621,-1332,0,693,-1331,30,574,-1386,690,563,-1358,720,634,-1359,690,621,-1332,720,693,-1331,690,564,-1291,0,589,-1300,0,597,-1269,32,576,-1262,32,614,-1305,0,618,-1273,32,640,-1306,0,640,-1275,32,666,-1305,0,679,-1304,0,662,-1273,32,684,-1301,0,691,-1299,1,683,-1269,32,714,-1288,3,737,-1276,4,704,-1262,32,723,-1252,32,741,-1240,32,597,-1269,720,576,-1262,720,618,-1273,720,640,-1275,720,679,-1304,720,662,-1273,720,683,-1269,720,735,-1273,720,704,-1262,720,723,-1252,720,741,-1240,720,442,-1109,0,444,-1083,0,449,-1057,0,457,-1033,0,398,-961,0,390,-942,20,469,-1010,0,440,-943,0,390,-942,340,474,-1109,32,475,-1087,32,480,-1066,32,487,-1045,32,483,-988,0,496,-1026,32,508,-1007,32,500,-969,0,523,-991,32,539,-977,32,520,-952,0,557,-965,32,474,-1109,774,475,-1087,797,431,-924,20,431,-924,340,480,-922,0,471,-905,20,510,-883,20,520,-901,0,541,-937,0,559,-877,0,548,-860,20,471,-905,340,510,-883,340,548,-860,340,576,-955,32,597,-948,32,618,-944,32,640,-943,32,662,-944,32,683,-948,32,723,-965,32,704,-955,32,741,-977,32,723,-965,774,704,-955,797,741,-977,749,564,-926,0,589,-917,0,597,-852,0,614,-912,0,640,-911,0,585,-836,20,621,-809,20,633,-825,0,656,-781,20,585,-836,340,621,-809,340,656,-781,340,666,-912,0,691,-917,0,716,-926,0,739,-937,0,668,-797,0,689,-752,20,703,-767,0,689,-752,340,480,-1066,819,487,-1044,839,487,-1045,838,496,-1026,855,508,-1007,868,518,-996,875,523,-991,878,539,-977,883,557,-965,886,576,-955,883,597,-948,878,603,-947,875,618,-944,868,640,-943,855,661,-944,839,662,-944,838,683,-948,819,235,-744,1280,267,-733,1280,270,-742,1280,302,-730,1280,298,-721,1280,334,-716,1280,330,-707,1280,360,-692,1280,365,-701,1280,721,-721,20,735,-735,0,721,-721,340,395,-684,1280,390,-675,1280,419,-658,1280,424,-666,1280,453,-647,1280,447,-639,1280,475,-619,1280,481,-627,1280,501,-598,1280,508,-605,1280,527,-575,1280,534,-582,1280,552,-552,1280,559,-559,1280,582,-534,1280,575,-527,1280,598,-501,1280,605,-508,1280,619,-475,1280,627,-481,1280,639,-447,1280,647,-453,1280,666,-424,1280,658,-419,1280,675,-390,1280,684,-395,1280,701,-365,1280,692,-360,1280,707,-330,1280,716,-334,1280,721,-298,1280,730,-302,1280,733,-267,1280,742,-270,1280,744,-235,1280,750,-1299,30,758,-1263,3,757,-1226,32,779,-1248,1,785,-1243,0,790,-1240,0,806,-1265,30,797,-1229,0,772,-1210,32,784,-1192,32,793,-1172,32,811,-1207,0,843,-1204,0,823,-1184,0,800,-1151,32,805,-1130,32,831,-1160,0,836,-1134,0,860,-1229,30,913,-1190,30,895,-1166,0,750,-1299,690,757,-1226,720,790,-1240,720,806,-1265,690,772,-1210,720,784,-1192,720,793,-1172,720,843,-1204,720,800,-1151,720,805,-1130,720,860,-1229,690,913,-1190,690,895,-1166,720,945,-1126,0,964,-1149,30,964,-1149,690,945,-1126,720,793,-1045,32,806,-1109,32,805,-1087,32,838,-1109,0,836,-1083,0,800,-1066,32,831,-1057,0,823,-1033,0,757,-991,32,772,-1007,32,784,-1026,32,760,-952,0,780,-969,0,811,-1010,0,797,-988,0,793,-1045,720,806,-1109,720,805,-1087,720,800,-1066,720,757,-991,723,761,-992,720,759,-993,720,772,-1007,720,784,-1026,720,803,-958,720,844,-922,720,884,-884,720,922,-844,720,993,-1084,0,1013,-1106,30,1039,-1039,0,1061,-1061,30,1084,-993,0,1106,-1013,30,1013,-1106,690,993,-1084,720,1061,-1061,690,1039,-1039,720,1106,-1013,690,1084,-993,720,958,-803,720,992,-761,720,1126,-945,0,1149,-964,30,1149,-964,690,1126,-945,720,1166,-895,0,1190,-913,30,1204,-843,0,1229,-860,30,1265,-806,30,1240,-790,0,1166,-895,720,1190,-913,690,1204,-843,720,1229,-860,690,1265,-806,690,1240,-790,720,752,-689,20,767,-703,0,797,-668,0,752,-689,340,781,-656,20,809,-621,20,825,-633,0,836,-585,20,781,-656,340,809,-621,340,836,-585,340,852,-597,0,860,-548,20,877,-559,0,883,-510,20,901,-520,0,905,-471,20,922,-480,0,860,-548,340,883,-510,340,905,-471,340,924,-431,20,924,-431,340,1024,-717,720,1054,-672,720,1083,-625,720,1109,-577,720,943,-440,0,942,-390,20,961,-398,0,942,-390,340,958,-349,20,977,-356,0,973,-307,20,992,-313,0,958,-349,340,973,-307,340,985,-264,20,1005,-269,0,996,-221,20,1015,-225,0,985,-264,340,996,-221,340,1005,-177,20,1024,-181,0,1011,-133,20,1031,-136,0,1005,-177,340,1011,-133,340,1016,-89,20,1019,-44,20,1016,-89,340,1019,-44,340,1123,-120,0,1109,-99,0,1036,-91,0,1039,-45,0,1097,-76,0,1089,-51,0,1084,-26,0,1120,-43,32,1115,-22,32,753,-238,1280,753,-202,1280,763,-204,1280,762,-169,1280,771,-171,1280,768,-135,1280,773,-102,1280,778,-137,1280,783,-103,1280,777,-68,1280,787,-69,1280,779,-34,1280,789,-34,1280,1122,-49,875,1120,-43,878,1115,-22,883,1273,-735,0,1299,-750,30,1304,-679,0,1299,-750,690,1273,-735,720,1304,-679,720,1133,-528,720,1155,-478,720,1175,-428,720,1192,-376,720,1331,-693,30,1332,-621,0,1358,-563,0,1359,-634,30,1386,-574,30,1331,-693,690,1332,-621,720,1358,-563,720,1359,-634,690,1386,-574,690,1381,-503,0,1402,-442,0,1410,-513,30,1431,-451,30,1420,-380,0,1449,-388,30,1381,-503,720,1402,-442,720,1410,-513,690,1431,-451,690,1449,-388,690,1420,-380,720,1229,-191,0,1254,-196,0,1280,-198,0,1306,-196,0,1207,-324,720,1220,-271,720,1231,-217,720,1160,-157,0,1140,-140,0,1148,-101,32,1163,-117,32,1181,-171,0,1204,-183,0,1197,-144,32,1216,-153,32,1179,-132,32,1136,-83,32,1127,-64,32,1237,-160,32,1258,-165,32,1280,-166,32,1302,-165,32,1216,-153,749,1197,-144,774,1179,-132,797,1237,-160,723,1239,-163,720,1240,-161,720,1258,-165,720,1280,-166,720,1302,-165,720,1331,-191,0,1435,-318,0,1464,-325,30,1448,-255,0,1477,-260,30,1457,-192,0,1487,-196,30,1435,-318,720,1464,-325,690,1448,-255,720,1477,-260,690,1487,-196,690,1457,-192,720,1323,-160,32,1356,-183,0,1344,-153,32,1379,-171,0,1363,-144,32,1400,-157,0,1381,-132,32,1397,-117,32,1420,-140,0,1412,-101,32,1437,-120,0,1451,-99,0,1464,-128,0,1494,-131,30,1424,-83,32,1433,-64,32,1440,-43,32,1445,-22,32,1463,-76,0,1469,-64,0,1469,-58,0,1470,-51,1,1499,-65,30,1473,-25,3,1323,-160,720,1344,-153,720,1363,-144,720,1381,-132,720,1397,-117,720,1412,-101,720,1494,-131,690,1464,-128,720,1424,-83,720,1433,-64,720,1440,-43,720,1445,-22,720,1499,-65,690,1469,-64,720,1148,-100,839,1148,-101,838,1163,-117,819,1136,-83,855,1127,-64,868,0,-780,6360,34,-779,6360,68,-777,6360,102,-773,6360,135,-768,6360,169,-762,6360,202,-753,6360,0,-740,6400,32,-739,6400,64,-737,6400,97,-734,6400,128,-729,6400,160,-722,6400,192,-715,6400,223,-706,6400,235,-744,6360,267,-733,6360,253,-695,6400,298,-721,6360,283,-684,6400,313,-671,6400,330,-707,6360,342,-656,6400,360,-692,6360,370,-641,6400,390,-675,6360,419,-658,6360,398,-624,6400,447,-639,6360,424,-606,6400,450,-587,6400,475,-619,6360,476,-567,6400,501,-598,6360,527,-575,6360,500,-546,6400,523,-523,6400,552,-552,6360,546,-500,6400,575,-527,6360,567,-476,6400,598,-501,6360,619,-475,6360,587,-450,6400,606,-424,6400,639,-447,6360,624,-398,6400,658,-419,6360,675,-390,6360,641,-370,6400,656,-342,6400,692,-360,6360,671,-313,6400,684,-283,6400,707,-330,6360,721,-298,6360,695,-253,6400,733,-267,6360,744,-235,6360,706,-223,6400,715,-192,6400,722,-160,6400,729,-128,6400,734,-97,6400,737,-64,6400,739,-32,6400,753,-202,6360,762,-169,6360,768,-135,6360,773,-102,6360,777,-68,6360,779,-34,6360,0,0,440,235,744,1280,267,733,1280,270,742,1280,298,721,1280,302,730,1280,360,692,1280,365,701,1280,330,707,1280,334,716,1280,744,235,1280,733,267,1280,742,270,1280,692,360,1280,701,365,1280,721,298,1280,730,302,1280,707,330,1280,716,334,1280,721,721,20,735,735,0,721,721,340,552,552,1280,559,559,1280,447,639,1280,453,647,1280,390,675,1280,395,684,1280,419,658,1280,424,666,1280,501,598,1280,508,605,1280,475,619,1280,481,627,1280,527,575,1280,534,582,1280,639,447,1280,647,453,1280,598,501,1280,605,508,1280,575,527,1280,582,534,1280,619,475,1280,627,481,1280,675,390,1280,658,419,1280,684,395,1280,666,424,1280,0,1020,20,44,1019,20,89,1016,20,0,1020,340,44,1019,340,89,1016,340,0,1040,0,45,1039,0,91,1036,0,133,1011,20,136,1031,0,177,1005,20,181,1024,0,133,1011,340,177,1005,340,221,996,20,225,1015,0,264,985,20,269,1005,0,221,996,340,264,985,340,307,973,20,313,992,0,349,958,20,356,977,0,307,973,340,349,958,340,0,780,1280,0,790,1280,34,779,1280,34,789,1280,68,777,1280,69,787,1280,102,773,1280,103,783,1280,135,768,1280,137,778,1280,169,762,1280,171,771,1280,202,753,1280,204,763,1280,238,753,1280,0,1250,720,55,1249,720,109,1245,720,163,1239,720,0,1470,0,0,1500,30,64,1469,0,65,1499,30,128,1464,0,131,1494,30,0,1500,690,0,1470,720,65,1499,690,64,1469,720,131,1494,690,128,1464,720,217,1231,720,271,1220,720,324,1207,720,192,1457,0,196,1487,30,255,1448,0,260,1477,30,318,1435,0,325,1464,30,196,1487,690,192,1457,720,255,1448,720,260,1477,690,318,1435,720,325,1464,690,431,924,20,431,924,340,510,883,20,471,905,20,480,922,0,548,860,20,559,877,0,520,901,0,541,937,0,510,883,340,471,905,340,548,860,340,390,942,20,398,961,0,440,943,0,469,1010,0,390,942,340,457,1033,0,449,1057,0,444,1083,0,442,1109,0,500,969,0,483,988,0,508,1007,32,496,1026,32,520,952,0,539,977,32,557,965,32,523,991,32,487,1045,32,480,1066,32,475,1087,32,474,1109,32,475,1087,797,474,1109,774,585,836,20,656,781,20,621,809,20,633,825,0,585,836,340,656,781,340,621,809,340,597,852,0,564,926,0,589,917,0,614,912,0,640,911,0,668,797,0,689,752,20,703,767,0,689,752,340,666,912,0,691,917,0,716,926,0,739,937,0,576,955,32,597,948,32,618,944,32,640,943,32,662,944,32,683,948,32,704,955,32,723,965,32,741,977,32,704,955,797,723,965,774,741,977,749,508,1007,868,496,1026,855,539,977,883,557,965,886,518,996,875,523,991,878,487,1044,839,487,1045,838,480,1066,819,576,955,883,597,948,878,603,947,875,618,944,868,640,943,855,661,944,839,662,944,838,683,948,819,444,1134,0,449,1160,0,457,1184,0,469,1207,0,475,1130,32,480,1151,32,487,1172,32,496,1192,32,508,1210,32,483,1229,0,500,1248,0,523,1226,32,539,1240,32,520,1265,0,557,1252,32,541,1280,0,376,1192,720,428,1175,720,475,1130,749,480,1151,723,478,1155,720,480,1154,720,487,1172,720,496,1192,720,508,1210,720,523,1226,720,539,1240,720,557,1252,720,442,1402,0,380,1420,0,388,1449,30,451,1431,30,503,1381,0,513,1410,30,442,1402,720,388,1449,690,380,1420,720,451,1431,690,503,1381,720,513,1410,690,576,1262,32,564,1291,0,597,1269,32,589,1300,0,618,1273,32,614,1305,0,640,1275,32,640,1306,0,662,1273,32,666,1305,0,679,1304,0,683,1269,32,691,1299,1,684,1301,0,704,1262,32,723,1252,32,741,1240,32,714,1288,3,737,1276,4,576,1262,720,597,1269,720,618,1273,720,640,1275,720,662,1273,720,679,1304,720,683,1269,720,704,1262,720,723,1252,720,741,1240,720,735,1273,720,563,1358,0,574,1386,30,621,1332,0,634,1359,30,693,1331,30,563,1358,720,574,1386,690,621,1332,720,634,1359,690,693,1331,690,1020,0,20,1019,44,20,1016,89,20,1020,0,340,1019,44,340,1016,89,340,1011,133,20,1031,136,0,1005,177,20,1024,181,0,1011,133,340,1005,177,340,1040,0,0,1039,45,0,1036,91,0,1082,0,0,1084,26,0,1114,0,32,1115,22,32,1120,43,32,1089,51,0,1097,76,0,1109,99,0,1123,120,0,996,221,20,1015,225,0,985,264,20,1005,269,0,996,221,340,985,264,340,973,307,20,958,349,20,977,356,0,992,313,0,973,307,340,958,349,340,780,0,1280,790,0,1280,779,34,1280,789,34,1280,777,68,1280,787,69,1280,773,102,1280,768,135,1280,783,103,1280,778,137,1280,762,169,1280,771,171,1280,753,202,1280,763,204,1280,753,238,1280,1114,0,886,1115,22,883,1120,43,878,1122,49,875,924,431,20,924,431,340,883,510,20,860,548,20,877,559,0,905,471,20,922,480,0,901,520,0,883,510,340,860,548,340,905,471,340,781,656,20,836,585,20,809,621,20,825,633,0,781,656,340,836,585,340,809,621,340,752,689,20,767,703,0,797,668,0,752,689,340,852,597,0,942,390,20,961,398,0,943,440,0,942,390,340,1024,717,720,1109,577,720,1083,625,720,1054,672,720,1127,64,32,1136,83,32,1148,101,32,1140,140,0,1163,117,32,1160,157,0,1179,132,32,1181,171,0,1197,144,32,1216,153,32,1204,183,0,1237,160,32,1258,165,32,1280,166,32,1302,165,32,1179,132,797,1216,153,749,1197,144,774,1237,160,723,1240,161,720,1239,163,720,1258,165,720,1280,166,720,1302,165,720,1229,191,0,1254,196,0,1280,198,0,1306,196,0,1207,324,720,1231,217,720,1220,271,720,1323,160,32,1344,153,32,1356,183,0,1381,132,32,1397,117,32,1363,144,32,1379,171,0,1400,157,0,1446,0,32,1445,22,32,1440,43,32,1424,83,32,1433,64,32,1474,0,4,1473,25,3,1500,0,30,1470,51,1,1469,58,0,1469,64,0,1463,76,0,1499,65,30,1412,101,32,1420,140,0,1451,99,0,1437,120,0,1464,128,0,1494,131,30,1323,160,720,1344,153,720,1381,132,720,1397,117,720,1363,144,720,1446,0,720,1445,22,720,1440,43,720,1424,83,720,1433,64,720,1500,0,690,1470,0,720,1499,65,690,1469,64,720,1412,101,720,1494,131,690,1464,128,720,1331,191,0,1448,255,0,1457,192,0,1487,196,30,1477,260,30,1435,318,0,1464,325,30,1448,255,720,1487,196,690,1457,192,720,1477,260,690,1435,318,720,1464,325,690,1127,64,868,1136,83,855,1148,100,839,1148,101,838,1163,117,819,1192,376,720,1175,428,720,1155,478,720,1133,528,720,1304,679,0,1273,735,0,1304,679,720,1273,735,720,1402,442,0,1381,503,0,1420,380,0,1449,388,30,1431,451,30,1410,513,30,1402,442,720,1381,503,720,1449,388,690,1420,380,720,1431,451,690,1410,513,690,1358,563,0,1332,621,0,1386,574,30,1359,634,30,1331,693,30,1358,563,720,1332,621,720,1386,574,690,1359,634,690,1331,693,690,884,884,720,844,922,720,922,844,720,760,952,0,780,969,0,757,991,32,772,1007,32,784,1026,32,797,988,0,811,1010,0,793,1045,32,800,1066,32,823,1033,0,831,1057,0,805,1087,32,806,1109,32,836,1083,0,838,1109,0,757,991,723,761,992,720,759,993,720,772,1007,720,784,1026,720,803,958,720,793,1045,720,800,1066,720,805,1087,720,806,1109,720,958,803,720,992,761,720,993,1084,0,1013,1106,30,1084,993,0,1106,1013,30,1039,1039,0,1061,1061,30,1013,1106,690,993,1084,720,1106,1013,690,1084,993,720,1061,1061,690,1039,1039,720,772,1210,32,784,1192,32,793,1172,32,805,1130,32,800,1151,32,836,1134,0,831,1160,0,811,1207,0,823,1184,0,843,1204,0,757,1226,32,758,1263,3,790,1240,0,779,1248,1,785,1243,0,750,1299,30,797,1229,0,806,1265,30,895,1166,0,913,1190,30,860,1229,30,772,1210,720,784,1192,720,793,1172,720,805,1130,720,800,1151,720,843,1204,720,757,1226,720,790,1240,720,750,1299,690,806,1265,690,895,1166,720,913,1190,690,860,1229,690,945,1126,0,964,1149,30,964,1149,690,945,1126,720,1204,843,0,1166,895,0,1190,913,30,1240,790,0,1265,806,30,1299,750,30,1229,860,30,1204,843,720,1166,895,720,1190,913,690,1240,790,720,1265,806,690,1299,750,690,1229,860,690,1126,945,0,1149,964,30,1149,964,690,1126,945,720,0,740,6400,32,739,6400,64,737,6400,97,734,6400,128,729,6400,160,722,6400,192,715,6400,223,706,6400,253,695,6400,235,744,6360,267,733,6360,370,641,6400,283,684,6400,313,671,6400,298,721,6360,342,656,6400,360,692,6360,330,707,6360,740,0,6400,739,32,6400,737,64,6400,734,97,6400,729,128,6400,722,160,6400,641,370,6400,695,253,6400,715,192,6400,706,223,6400,744,235,6360,733,267,6360,671,313,6400,684,283,6400,656,342,6400,692,360,6360,721,298,6360,707,330,6360,500,546,6400,546,500,6400,523,523,6400,552,552,6360,398,624,6400,424,606,6400,450,587,6400,447,639,6360,390,675,6360,419,658,6360,476,567,6400,501,598,6360,475,619,6360,527,575,6360,606,424,6400,587,450,6400,624,398,6400,639,447,6360,567,476,6400,598,501,6360,575,527,6360,619,475,6360,675,390,6360,658,419,6360,0,780,6360,34,779,6360,68,777,6360,102,773,6360,135,768,6360,169,762,6360,202,753,6360,780,0,6360,779,34,6360,777,68,6360,773,102,6360,768,135,6360,762,169,6360,753,202,6360],t:[0,1,54,0,2,7,0,60,2,2,3,13,5,116,117,4,5,6,4,6,9,5,117,6,5,11,116,4,10,5,4,9,7,7,9,8,0,7,8,0,8,1,4,7,13,11,119,116,5,10,11,11,12,119,12,120,119,10,15,11,11,15,12,2,13,7,4,13,10,10,14,15,10,13,14,3,14,13,12,15,216,16,17,21,16,18,56,16,41,18,18,19,62,17,22,21,17,67,22,20,21,22,20,22,30,22,33,30,22,34,33,22,66,34,16,21,41,20,40,21,20,30,23,23,30,27,27,32,24,23,27,301,27,28,301,27,25,26,27,26,28,27,24,25,20,23,43,23,301,321,30,31,32,30,33,31,27,30,32,21,40,41,18,41,42,18,42,19,40,46,41,41,46,42,42,46,81,20,43,40,23,321,43,40,44,46,40,43,44,43,321,322,43,322,44,44,322,45,44,45,51,44,49,46,46,49,47,46,47,48,46,48,81,44,50,49,44,51,50,52,53,56,52,58,54,52,54,55,1,55,54,52,55,53,0,54,60,16,56,57,53,57,56,16,57,17,52,56,62,52,62,58,58,59,60,54,58,60,2,60,61,2,61,3,59,61,60,18,62,56,58,62,63,58,63,59,19,63,62,59,93,61,59,63,92,1,8,226,8,9,226,1,223,55,53,55,520,3,65,14,3,61,91,14,64,15,14,65,64,15,64,216,3,91,65,61,93,91,17,70,67,22,67,66,17,71,70,17,74,71,17,75,74,53,520,57,17,57,389,17,79,75,17,391,79,19,85,63,19,42,88,59,92,93,63,85,92,42,81,82,42,82,83,42,83,84,42,84,86,42,86,87,42,87,88,19,88,85,88,87,89,88,89,90,88,90,382,1,222,223,55,223,520,57,520,389,17,389,391,91,93,547,92,535,93,94,97,118,94,99,95,95,96,98,94,95,97,95,98,97,95,100,96,94,119,99,99,121,100,96,100,101,95,99,100,100,102,101,100,121,102,101,102,103,104,110,105,104,105,109,105,107,109,105,106,107,105,111,106,96,104,108,96,108,98,104,109,108,96,101,104,105,110,111,110,114,111,106,111,112,111,115,112,112,115,113,101,110,104,101,103,110,103,114,110,111,114,115,114,124,115,113,115,125,94,118,116,116,118,117,94,116,119,6,117,236,97,217,118,117,118,233,99,119,120,99,120,121,120,214,121,102,122,103,102,121,215,12,213,120,120,213,214,102,215,122,121,214,215,98,108,245,108,109,245,97,98,217,103,123,114,114,123,124,115,124,125,103,122,123,106,127,107,106,126,127,126,131,127,106,112,126,126,133,128,126,128,131,128,130,131,128,129,130,130,160,131,128,135,129,131,132,177,131,160,132,131,177,178,131,178,179,112,133,126,128,133,135,133,134,135,112,113,133,113,134,133,129,135,136,134,138,135,135,138,136,136,138,137,134,181,138,113,183,134,137,138,182,129,139,140,129,140,130,139,147,140,140,147,142,130,140,143,130,155,156,130,143,155,140,141,143,140,142,141,129,136,139,139,163,145,139,145,147,145,149,147,145,150,149,147,146,142,147,148,146,147,149,148,145,637,150,637,638,150,145,166,637,130,156,160,136,163,139,136,137,163,137,164,163,163,164,166,137,172,164,164,165,169,164,174,173,164,173,165,145,163,166,166,664,637,164,167,166,166,167,664,167,665,664,167,171,665,665,171,668,164,169,167,167,169,168,167,168,170,167,170,171,137,175,172,137,176,175,137,199,176,164,172,174,137,200,199,137,201,200,137,202,201,107,250,109,107,127,250,127,131,252,131,179,180,131,180,265,109,250,244,127,252,250,131,265,252,113,125,183,134,183,181,138,181,182,137,182,202,265,180,188,265,188,191,202,203,201,202,204,203,202,205,204,6,236,9,9,236,221,9,221,226,117,233,236,12,216,213,118,217,234,118,234,233,98,218,217,98,245,218,242,217,218,242,218,219,219,218,245,219,246,220,1,226,222,228,236,237,228,221,236,228,237,231,229,224,222,224,223,222,229,225,224,229,232,225,227,226,221,229,222,226,229,226,227,228,227,221,228,230,227,229,227,232,232,227,230,228,231,230,238,233,234,238,234,235,237,236,233,238,237,233,238,240,237,238,235,241,235,239,241,238,241,240,237,240,231,235,234,217,242,235,217,242,239,235,242,219,243,242,243,239,219,220,243,214,524,215,122,215,553,122,549,123,123,551,124,64,65,531,213,216,533,213,523,214,64,527,216,65,91,529,122,553,549,214,523,524,213,533,523,216,527,533,215,524,553,109,244,245,247,244,250,246,245,244,219,245,246,246,247,248,246,244,247,247,251,249,246,248,220,248,247,249,247,250,251,251,250,252,251,252,253,251,253,254,253,252,265,253,265,266,253,266,255,253,255,254,266,269,255,251,254,249,265,191,193,195,267,193,267,195,256,267,256,257,265,193,267,267,257,263,258,263,257,263,258,264,259,264,258,262,264,259,262,763,767,264,262,767,272,264,767,266,265,267,266,267,268,266,268,269,268,267,263,268,263,271,268,271,270,268,270,269,271,273,270,271,263,264,272,271,264,272,273,271,272,767,772,272,772,274,272,274,273,274,772,775,124,555,125,125,278,183,181,183,279,181,281,182,182,283,202,202,284,205,284,206,205,284,207,206,284,208,207,284,210,208,284,209,210,287,211,209,287,212,211,287,275,212,289,276,275,289,277,276,800,796,277,125,555,278,124,551,555,123,549,551,183,278,279,181,279,281,278,557,279,279,557,280,279,280,281,182,281,283,202,283,284,284,287,209,287,289,275,289,800,277,280,282,281,281,282,283,282,285,283,283,285,284,284,285,286,284,286,287,286,288,287,287,288,289,288,290,289,289,290,800,290,801,800,280,567,282,282,568,285,285,569,286,286,570,288,288,571,290,290,572,801,291,310,292,291,296,301,292,310,293,293,310,313,292,293,294,293,313,315,293,295,294,293,317,295,295,317,319,291,292,297,292,294,299,291,297,296,296,298,327,292,299,297,296,297,298,297,299,300,297,300,298,298,300,361,301,28,302,301,302,303,291,301,303,291,303,308,291,308,310,310,308,307,310,307,311,310,311,313,293,315,317,296,321,301,321,327,322,296,327,321,322,327,325,322,323,45,322,324,323,322,325,324,327,326,325,327,328,326,327,329,328,298,329,327,298,330,329,298,331,330,298,332,331,298,361,332,333,334,335,333,335,341,294,295,333,295,334,333,295,347,334,294,333,339,335,338,336,336,338,337,335,336,342,334,338,335,333,341,339,294,339,299,299,340,300,299,339,340,339,344,340,335,342,341,339,341,344,341,343,344,341,342,343,340,344,372,343,469,344,295,319,345,295,345,347,334,347,350,334,350,351,334,351,357,334,357,358,334,358,359,334,485,338,334,359,483,300,362,361,300,363,362,300,364,363,300,365,364,300,340,371,300,366,365,300,368,366,300,371,368,368,367,366,368,369,367,368,370,369,340,372,371,344,469,372,79,391,80,80,391,385,385,391,386,386,398,387,387,398,388,398,386,391,390,389,520,400,389,390,400,391,389,400,390,403,390,392,403,393,397,394,388,398,393,397,393,398,430,395,394,395,430,396,430,394,397,401,431,397,431,430,397,401,404,435,399,398,391,401,398,399,400,402,399,400,399,391,401,397,398,401,399,404,400,403,402,399,402,404,412,432,416,416,432,415,419,423,418,483,359,360,334,483,485,483,360,417,483,417,418,423,419,420,423,420,421,415,422,421,422,415,432,423,421,422,483,418,423,424,423,422,424,484,423,424,425,487,429,428,396,429,396,430,428,429,412,434,429,430,431,434,430,401,435,431,431,437,434,432,412,429,433,429,434,433,432,429,433,434,436,431,435,437,434,437,436,433,438,432,438,422,432,433,439,438,438,424,422,438,425,424,433,436,439,438,439,425,85,88,537,85,539,92,88,382,545,545,382,383,545,383,384,545,384,440,545,440,442,545,442,441,545,441,443,88,545,537,558,450,448,368,562,370,562,426,370,368,371,564,562,427,426,562,448,427,541,443,444,541,444,445,541,445,446,541,446,447,543,447,453,543,453,454,560,454,452,541,545,443,558,449,450,558,455,449,558,456,455,560,451,456,560,452,451,541,447,543,543,454,560,558,560,456,336,337,457,337,458,457,457,458,459,336,457,463,457,459,465,458,460,459,459,460,461,460,462,461,459,461,467,336,463,342,457,465,463,342,464,343,342,463,464,463,466,464,343,464,470,459,467,465,463,465,466,465,468,466,465,467,468,464,466,471,466,468,480,337,338,489,337,489,458,338,485,489,458,491,460,460,495,462,458,489,491,460,491,495,343,470,469,464,471,470,466,480,471,461,462,472,462,473,472,472,473,474,461,472,476,462,501,473,473,501,475,473,475,474,474,475,1290,475,1291,1290,472,474,478,474,1290,1296,475,502,1291,461,476,467,472,478,476,467,477,468,467,476,477,476,479,477,468,477,481,468,481,480,477,482,481,474,1296,478,476,478,479,478,1297,479,478,1296,1297,477,479,482,479,1297,1302,479,1302,482,462,495,497,462,497,501,475,501,502,1291,502,1321,484,483,423,484,486,483,424,487,484,490,489,485,486,485,483,490,485,486,484,488,486,484,487,488,493,486,488,490,492,489,492,491,489,490,494,492,490,486,493,496,495,491,492,496,491,492,499,496,490,493,494,492,494,499,496,498,495,498,497,495,496,500,498,498,503,497,503,501,497,498,505,503,496,499,500,498,500,505,504,502,501,1324,1321,502,503,504,501,503,506,504,504,1324,502,504,1327,1324,503,505,506,504,506,1327,371,372,507,372,469,508,469,470,510,470,471,512,368,564,562,371,507,564,558,448,562,372,508,507,469,510,508,470,512,510,507,509,566,507,508,509,508,511,509,471,480,514,480,481,516,481,482,518,482,1302,1348,481,518,516,482,1348,518,471,514,512,480,516,514,508,510,511,510,513,511,510,512,513,512,515,513,512,514,515,514,517,515,514,516,517,516,519,517,516,518,519,518,1349,519,518,1348,1349,509,573,566,509,511,574,511,513,575,513,515,576,515,517,577,517,519,578,519,1349,1867,521,520,223,224,521,223,390,520,521,224,522,521,390,521,392,521,522,392,224,225,522,231,240,1939,404,1939,435,225,1939,522,392,522,1939,232,230,1939,231,1939,230,232,1939,225,403,1939,402,403,392,1939,404,402,1939,93,535,547,65,529,531,64,531,527,91,547,529,92,539,535,85,537,539,524,526,553,523,525,524,524,525,526,527,531,532,527,528,533,527,532,528,529,530,531,529,547,548,529,548,530,530,532,531,528,534,533,523,533,534,523,534,525,535,536,547,535,540,536,537,538,539,535,539,540,538,540,539,541,542,545,541,544,542,541,543,544,543,561,544,537,545,546,537,546,538,542,546,545,536,548,547,243,1939,239,241,1939,240,241,239,1939,220,248,1939,243,220,1939,248,249,1939,249,254,1939,254,255,1939,255,269,1939,269,270,1939,270,273,1939,274,1939,273,274,775,1939,549,554,550,551,552,555,549,550,551,550,552,551,549,553,554,526,554,553,278,555,556,552,556,555,278,556,557,435,1939,437,436,1939,439,436,437,1939,439,1939,425,425,1939,487,487,1939,488,493,488,1939,493,1939,494,494,1939,499,499,1939,500,500,1939,505,505,1939,506,506,1939,1327,558,559,560,543,560,561,559,561,560,558,563,559,558,562,563,562,565,563,562,564,565,564,566,565,507,566,564,526,580,554,525,579,526,530,582,532,528,532,583,525,534,585,528,581,534,536,589,548,538,590,540,536,540,591,542,544,594,538,546,595,542,593,546,530,548,599,550,603,552,552,604,556,550,554,605,556,609,557,280,557,610,544,561,621,559,620,561,559,563,623,563,565,627,565,566,628,280,610,567,282,567,568,285,568,569,286,569,570,288,570,571,290,571,572,572,1218,801,568,615,569,569,616,570,570,617,571,571,618,572,572,618,619,572,619,1218,619,1225,1218,509,574,573,511,575,574,513,576,575,515,577,576,517,578,577,519,1867,578,574,575,633,575,576,634,576,577,635,577,636,635,577,578,636,578,1874,636,578,1867,1874,526,579,580,528,583,581,530,599,582,532,582,583,525,585,579,534,581,585,536,591,589,540,590,591,542,594,593,544,621,594,538,595,590,546,593,595,548,589,599,552,603,604,554,580,605,550,605,603,556,604,609,557,609,610,561,620,621,559,623,620,563,627,623,565,628,627,566,573,628,581,583,584,582,601,583,583,601,584,584,601,587,579,585,588,581,587,585,585,587,588,579,586,580,580,586,614,579,588,586,586,587,614,606,614,587,581,584,587,586,588,587,589,591,592,589,592,602,590,596,591,591,596,592,593,594,626,590,595,597,595,598,597,590,597,596,598,626,587,622,587,626,593,598,595,593,626,598,622,624,587,624,625,587,582,599,600,582,600,601,589,602,599,599,602,600,592,587,602,600,587,601,600,602,587,592,596,587,596,597,587,597,598,587,604,607,609,603,605,606,580,614,605,605,614,606,603,608,604,604,608,607,603,606,608,611,613,587,611,587,612,607,613,609,609,613,610,610,613,611,567,610,611,567,611,612,612,587,615,615,587,616,616,587,617,617,587,618,606,587,608,607,608,587,607,587,613,567,612,568,568,612,615,569,615,616,570,616,617,618,587,619,619,587,1225,1225,587,1226,1226,587,1227,1227,587,1228,571,617,618,1228,587,1229,1229,587,1230,1230,587,1231,1231,587,1232,594,621,622,594,622,626,620,624,621,621,624,622,620,623,625,620,625,624,625,629,587,629,630,587,630,631,587,631,632,587,632,633,587,623,627,629,627,628,630,627,630,629,623,629,625,628,631,630,573,631,628,633,634,587,634,635,587,635,636,587,636,1874,587,573,574,632,573,632,631,574,633,632,575,634,633,1874,1875,587,1875,1876,587,1876,1877,587,1877,1878,587,1878,1879,587,576,635,634,1879,1880,587,1880,1881,587,1881,1884,587,1884,1886,587,637,639,638,637,640,643,637,643,639,643,641,639,640,651,643,643,642,641,643,644,642,643,652,644,637,664,640,640,666,650,640,650,651,643,651,652,650,681,682,650,682,651,651,653,652,651,655,653,651,682,655,682,658,655,682,660,658,650,673,681,682,662,660,640,664,666,664,665,666,665,667,666,665,668,669,665,670,667,666,667,673,665,669,670,667,670,671,667,671,672,667,672,675,650,666,673,673,688,681,667,674,673,673,674,688,674,689,688,667,675,674,674,675,676,674,676,677,674,678,689,674,677,678,689,678,679,689,679,680,689,680,709,689,709,710,689,710,711,689,711,713,681,684,682,681,683,684,683,686,684,682,684,662,681,688,683,683,685,686,685,731,686,685,730,731,683,690,685,685,692,730,684,687,662,684,718,687,684,719,718,684,720,719,683,688,690,688,689,690,689,691,690,690,691,692,685,690,692,692,736,730,691,693,692,692,693,736,693,737,736,689,713,691,691,722,693,693,723,737,703,721,780,703,780,704,713,711,712,713,712,714,713,714,716,684,721,720,684,686,784,684,780,721,686,731,784,731,734,786,684,784,780,731,786,784,734,790,786,691,713,722,693,722,723,723,724,737,730,734,731,730,732,734,730,736,732,732,733,735,732,738,733,732,735,734,733,744,735,733,742,744,733,739,742,732,736,738,736,737,738,737,740,738,738,740,739,733,738,739,724,740,737,740,752,741,739,747,742,739,740,741,739,741,747,741,749,747,742,745,744,742,743,745,743,756,745,742,747,743,743,748,746,743,746,756,746,751,846,743,747,748,747,749,748,748,749,750,748,750,751,746,748,751,750,758,751,734,735,792,735,744,792,744,745,815,724,752,740,741,752,753,741,753,749,749,754,750,749,753,754,750,754,755,746,757,756,746,846,757,745,756,817,756,757,825,757,847,827,750,755,758,751,853,846,751,758,853,758,759,853,758,819,759,755,819,758,759,819,820,759,820,854,820,821,854,770,769,766,763,764,767,765,768,764,772,767,768,767,764,768,768,765,766,768,766,769,773,768,769,707,778,771,771,778,770,708,778,707,704,780,708,769,770,778,778,708,780,772,768,773,772,773,775,773,769,774,773,774,776,773,776,775,774,777,776,774,769,778,774,778,779,774,779,777,779,778,780,779,780,781,779,781,782,779,782,777,781,783,782,734,792,790,781,780,784,781,784,785,781,785,783,785,784,786,785,786,787,785,787,788,787,791,789,785,788,783,787,789,788,787,786,790,787,790,791,791,790,792,791,793,794,791,792,793,793,792,815,793,816,795,791,794,789,794,793,795,713,716,804,713,806,722,804,716,717,804,717,715,804,727,729,804,715,727,804,729,728,804,728,726,802,798,797,802,799,798,800,797,796,802,725,799,802,726,725,722,807,723,723,810,724,724,812,752,752,814,753,800,802,797,802,804,726,713,804,806,722,806,807,800,801,802,801,803,802,802,803,804,803,805,804,804,805,806,805,808,806,806,808,807,807,808,809,807,809,810,809,811,810,810,811,812,723,807,810,724,810,812,752,812,814,753,814,943,754,943,945,811,813,812,812,813,814,813,942,814,744,815,792,745,817,815,756,825,817,793,815,816,816,815,817,816,818,795,757,827,825,847,850,829,847,829,827,850,834,829,852,836,834,821,822,857,816,817,823,816,823,818,823,817,825,823,825,826,823,826,824,823,824,818,826,831,824,826,825,827,826,827,828,826,828,831,828,827,829,828,829,830,828,830,832,830,835,833,828,832,831,830,833,832,830,829,834,830,834,835,835,839,833,861,842,836,835,834,836,835,837,839,835,836,837,837,836,842,837,838,840,837,842,838,837,840,839,840,838,841,838,842,843,838,843,844,838,844,841,844,843,951,844,845,841,753,943,754,754,945,755,755,947,819,819,950,820,820,954,821,755,945,947,819,947,950,820,950,954,821,954,957,822,957,958,821,957,822,822,958,864,864,960,865,864,958,960,865,962,878,801,1218,803,803,1219,805,805,1220,808,808,1221,809,809,1222,811,811,1223,813,813,1224,942,757,846,847,846,848,847,847,848,850,848,849,850,846,853,848,848,855,849,849,852,850,849,851,852,851,861,852,849,856,851,851,858,860,848,853,855,849,855,856,759,855,853,759,854,855,854,856,855,854,857,856,821,857,854,822,859,857,851,856,858,856,857,858,857,859,858,858,859,862,859,863,862,851,860,861,860,862,866,858,862,860,862,863,872,850,852,834,852,861,836,861,867,843,867,869,843,822,864,859,859,864,863,863,865,873,863,864,865,865,878,873,875,878,879,860,867,861,860,866,867,866,869,867,866,872,868,866,868,869,868,874,870,868,871,869,868,870,871,870,907,871,870,876,906,862,872,866,863,873,872,872,873,874,873,875,874,868,872,874,874,875,876,873,878,875,875,879,877,870,874,876,875,877,876,876,877,908,877,909,908,861,843,842,869,951,843,871,989,951,907,991,989,869,871,951,871,907,989,907,882,881,907,888,882,907,889,888,907,891,889,910,892,891,907,883,991,907,881,883,877,879,880,880,896,909,877,880,909,896,930,909,899,900,898,899,901,900,899,1018,901,896,899,930,930,898,897,899,898,930,930,897,905,930,905,902,930,902,903,930,903,904,878,965,879,879,966,880,870,906,907,906,908,911,876,908,906,908,909,931,906,910,907,906,911,910,907,910,891,910,913,892,910,914,913,910,911,918,911,912,918,910,918,914,911,931,912,918,917,914,918,919,917,918,925,919,912,925,918,925,923,919,912,924,925,925,926,923,924,927,925,925,927,926,924,929,927,924,1077,929,912,932,924,924,939,1077,908,931,911,912,931,932,909,930,931,930,904,935,930,932,931,930,935,932,935,904,933,935,933,934,935,934,936,935,936,937,935,937,940,940,937,938,924,932,939,939,1096,1077,932,935,939,935,940,939,940,938,941,940,941,1093,940,1093,1097,939,940,1096,940,1097,1096,775,776,1939,776,777,1939,777,782,1939,782,783,1939,783,788,1939,788,789,1939,789,794,1939,794,795,1939,795,818,1939,818,824,1939,824,831,1939,831,832,1939,832,833,1939,814,942,943,942,944,943,943,944,945,944,946,945,945,946,947,946,948,947,947,948,950,948,949,950,949,954,950,833,839,1939,844,952,845,844,951,952,952,951,989,952,989,990,952,990,953,845,952,953,990,992,953,839,840,1939,840,841,1939,841,845,1939,845,953,1939,953,992,1939,992,1001,1939,1001,1002,1939,1002,1003,1939,1003,1028,1939,949,955,954,954,955,957,955,956,957,956,958,957,956,959,958,958,959,960,959,961,960,960,961,962,961,963,962,962,963,965,963,964,965,964,966,965,865,960,962,878,962,965,879,965,966,880,966,968,896,968,970,899,970,972,964,967,966,972,975,1058,966,967,968,967,969,968,968,969,970,969,971,970,970,971,972,971,973,972,972,973,975,973,974,975,974,976,975,974,977,976,976,977,979,977,978,979,978,980,979,1028,1029,1939,1029,1030,1939,1030,1032,1939,1032,1049,1939,1049,1159,1939,1159,1160,1939,1160,1165,1939,1165,1166,1939,1166,1171,1939,1171,1172,1939,1172,1175,1939,1175,1176,1939,1176,1990,1939,978,981,980,980,981,983,981,982,983,982,985,983,982,984,985,984,986,985,984,987,986,986,987,1179,987,988,1179,942,1233,944,944,1234,946,946,1236,948,948,1237,949,949,1240,955,955,1243,956,956,1244,959,959,1246,961,961,1249,963,963,1250,964,964,1252,967,967,1254,969,969,1257,971,971,1258,973,973,1260,974,974,1263,977,977,1265,978,978,1266,981,981,1268,982,982,1270,984,984,1273,987,987,1275,988,988,1276,1180,990,989,991,990,991,997,990,997,992,997,1001,992,991,993,994,991,883,884,991,884,993,995,998,994,991,994,998,998,995,996,997,999,1001,997,991,998,997,998,999,999,998,1006,999,1006,1e3,999,1e3,1002,999,1002,1001,1e3,1003,1002,998,996,1004,998,1004,1006,1005,1006,1004,1006,1005,1022,1e3,1006,1022,1e3,1022,1021,1e3,1021,1003,1007,1022,1005,1008,1022,1007,1021,1022,1024,1021,1024,1025,1021,1025,1028,1022,1008,1024,1008,1023,1024,1023,1034,1024,1025,1026,1029,1025,1024,1027,1024,1034,1027,1025,1027,1026,1021,1028,1003,1025,1029,1028,1026,1030,1029,1026,1027,1045,1026,1045,1031,1026,1031,1030,1031,1047,1032,1031,1032,1030,1047,1049,1032,1037,1027,1034,1027,1037,1040,1027,1040,1045,1046,1045,1040,1031,1045,1048,1045,1046,1048,1048,1046,1050,1048,1050,1051,1031,1048,1047,1047,1048,1155,1047,1156,1049,1048,1052,1155,1052,1048,1051,1155,1052,1053,1155,1053,1128,1155,1128,1127,1143,1158,1155,880,968,896,896,970,899,899,972,1018,972,1056,1019,972,1058,1056,972,1020,1018,972,1019,1020,975,1057,1058,975,1059,1057,975,1060,1059,975,976,1061,975,1061,1060,976,1062,1061,976,1063,1062,976,1064,1063,979,1065,1064,979,1067,1065,979,1066,1067,976,979,1064,979,980,1066,980,983,1070,980,1070,1069,983,1071,1070,980,1068,1066,980,1069,1068,983,1072,1071,983,1054,1072,983,1055,1054,983,1131,1055,983,1134,1131,985,1141,1134,1077,1076,929,1077,1078,1076,1077,1083,1078,1077,1105,1083,1083,1080,1078,1083,1081,1080,1083,1084,1081,1083,1086,1084,1077,1096,1105,1106,1091,1088,1097,1093,1094,1097,1094,1095,1097,1095,1098,1096,1097,1110,1097,1098,1100,1097,1100,1110,1100,1098,1099,1100,1099,1101,1100,1101,1102,1100,1102,1111,1111,1102,1104,1111,1104,1103,1111,1103,1138,1083,1105,1106,1105,1110,1107,1083,1106,1086,1105,1107,1106,1106,1088,1086,1106,1108,1091,1106,1107,1108,1108,1092,1091,1107,1109,1108,1107,1112,1109,1096,1110,1105,1100,1112,1110,1107,1110,1112,1109,1112,1114,1100,1111,1112,1111,1114,1112,1111,1113,1114,1111,1138,1113,1108,1124,1092,1108,1123,1124,1143,1127,1129,1143,1129,1130,1143,1126,1125,1143,1125,1123,1143,1130,1126,1143,1155,1127,1143,1145,1158,1145,1147,1158,1134,1133,1131,1134,1137,1132,1134,1132,1133,1113,1140,1136,1113,1136,1135,1113,1138,1139,1113,1139,1140,1113,1137,1134,1113,1135,1137,1134,1141,1149,1113,1134,1149,1141,1142,1151,1108,1143,1123,1108,1109,1143,1109,1144,1143,1143,1144,1145,1109,1114,1144,1144,1150,1146,1144,1146,1145,1145,1146,1147,1146,1148,1147,1146,1152,1148,1114,1150,1144,1113,1150,1114,1113,1149,1150,1146,1150,1152,1149,1152,1150,1141,1151,1149,1149,1151,1152,1142,1154,1151,1148,1152,1153,1151,1153,1152,1151,1154,1153,1047,1155,1156,1156,1155,1158,1156,1157,1159,1156,1158,1157,1157,1161,1160,1157,1158,1162,1049,1156,1159,1157,1160,1159,1157,1162,1161,1161,1162,1164,1161,1164,1163,1161,1163,1165,1163,1164,1168,1163,1168,1167,1163,1167,1166,1160,1161,1165,1163,1166,1165,1167,1171,1166,1167,1168,1170,1167,1170,1169,1167,1169,1171,1169,1170,1177,1169,1177,1173,1169,1173,1172,1169,1172,1171,1173,1175,1172,1173,1177,1178,1173,1178,1174,1173,1174,1175,1174,1993,1987,1174,1987,1176,1174,1176,1175,1176,1987,1990,1174,1178,1993,983,985,1134,985,986,1141,986,1179,1142,1179,1181,1192,1181,1183,1193,988,1181,1179,988,1180,1181,1180,1183,1181,986,1142,1141,1142,1179,1192,1181,1193,1192,1183,1194,1193,1183,1185,1194,1185,1187,1207,1180,1182,1183,1182,1185,1183,1182,1184,1185,1184,1187,1185,1184,1186,1187,1186,1189,1187,1186,1188,1189,1188,1191,1189,1188,1190,1191,1190,2015,1191,1190,2014,2015,1185,1207,1194,1187,1208,1207,1187,1189,1208,1189,1191,1209,1191,2015,2029,1189,1209,1208,1191,2029,1209,1147,1162,1158,1147,1195,1162,1195,1164,1162,1197,1168,1164,1195,1197,1164,1197,1199,1168,1142,1192,1154,1192,1193,1201,1193,1194,1203,1194,1207,1206,1147,1148,1195,1148,1196,1195,1195,1196,1197,1148,1153,1196,1196,1202,1198,1196,1198,1197,1197,1198,1199,1198,1200,1199,1198,1204,1200,1154,1192,1201,1193,1203,1201,1153,1202,1196,1198,1202,1204,1153,1154,1202,1154,1201,1202,1201,1204,1202,1194,1206,1203,1200,1204,1205,1201,1203,1204,1203,1205,1204,1203,1206,1205,1199,1170,1168,1199,1177,1170,1210,1178,1177,2033,1993,1178,1199,1210,1177,1199,1200,1210,1200,1211,1210,1210,1211,1212,1200,1205,1211,1211,1214,1213,1210,1212,1178,1212,2033,1178,1211,1213,1212,1212,1213,2033,1213,2034,2033,1213,1216,2034,1206,1207,1215,1207,1208,1215,1208,1217,1215,1205,1214,1211,1205,1206,1214,1206,1215,1214,1214,1215,1216,1208,1209,1217,1209,2029,2040,1209,2040,1217,1213,1214,1216,1216,2039,2034,1215,1217,1216,1216,1217,2039,1217,2040,2039,1180,1284,1182,1182,1285,1184,1184,1286,1186,1186,1287,1188,1188,1288,1190,1190,1289,2014,803,1218,1219,805,1219,1220,808,1220,1221,809,1221,1222,811,1222,1223,813,1223,1224,1218,1225,1219,1219,1225,1226,1219,1226,1220,1220,1226,1227,1220,1227,1221,1221,1228,1222,1222,1229,1223,942,1224,1233,944,1233,1234,946,1234,1236,948,1236,1237,949,1237,1240,955,1240,1243,956,1243,1244,959,1244,1246,961,1246,1249,963,1249,1250,964,1250,1252,967,1252,1254,969,1254,1257,971,1257,1258,973,1258,1260,974,1260,1263,977,1263,1265,978,1265,1266,981,1266,1268,982,1268,1270,984,1270,1273,987,1273,1275,988,1275,1276,1221,1227,1228,1232,587,1235,1222,1228,1229,1223,1229,1230,1223,1230,1224,1224,1230,1231,1235,587,1238,1238,587,1239,1239,587,1241,1241,587,1242,1242,587,1245,1245,587,1247,1247,587,1248,1248,587,1251,1251,587,1253,1224,1231,1233,1231,1232,1233,1232,1234,1233,1232,1235,1234,1234,1235,1236,1235,1238,1236,1236,1238,1237,1237,1238,1239,1237,1239,1240,1239,1241,1240,1240,1241,1243,1241,1242,1243,1253,587,1255,1255,587,1256,1256,587,1259,1259,587,1261,1261,587,1262,1262,587,1264,1264,587,1267,1267,587,1269,1269,587,1271,1271,587,1272,1242,1244,1243,1242,1245,1244,1244,1245,1246,1245,1247,1246,1246,1247,1249,1247,1248,1249,1248,1250,1249,1248,1251,1250,1250,1251,1252,1251,1253,1252,1252,1253,1254,1253,1255,1254,1254,1255,1257,1255,1256,1257,1256,1258,1257,1256,1259,1258,1258,1259,1260,1259,1261,1260,1260,1261,1263,1261,1262,1263,1262,1265,1263,1262,1264,1265,1264,1266,1265,1264,1267,1266,1272,587,1274,1274,587,1277,1277,587,1278,1278,587,1279,1279,587,1280,1280,587,1281,1281,587,1282,1282,587,1283,1283,587,2531,587,2532,2531,587,2533,2532,587,2534,2533,587,2535,2534,587,2536,2535,587,2538,2537,587,2537,2536,587,2539,2538,587,2543,2539,1266,1267,1268,1267,1269,1268,1268,1269,1270,1269,1271,1270,1270,1271,1273,1271,1272,1273,1272,1275,1273,1272,1274,1275,1274,1276,1275,1274,1277,1276,1276,1277,1284,1277,1278,1284,1278,1285,1284,1278,1279,1285,1279,1280,1286,1280,1281,1287,1281,1282,1288,1180,1276,1284,1182,1284,1285,1184,1285,1286,1186,1286,1287,1188,1287,1288,1190,1288,1289,1289,2591,2014,1279,1286,1285,1280,1287,1286,1281,1288,1287,1282,1289,1288,1282,1283,1289,1283,2591,1289,1283,2531,2591,1290,1291,1292,1291,1293,1292,1292,1293,1294,1290,1292,1298,1291,1321,1293,1293,1322,1295,1293,1295,1294,1294,1295,1306,1295,1307,1306,1292,1294,1300,1294,1306,1312,1295,1323,1307,1290,1298,1296,1292,1300,1298,1296,1299,1297,1296,1298,1299,1298,1301,1299,1297,1299,1303,1297,1303,1302,1299,1304,1303,1294,1312,1300,1298,1300,1301,1300,1313,1301,1300,1312,1313,1299,1301,1304,1301,1305,1304,1301,1313,1305,1293,1321,1322,1295,1322,1323,1307,1323,1330,1306,1307,1308,1307,1309,1308,1308,1309,1310,1306,1308,1314,1309,1311,1310,1310,1311,1363,1311,1364,1363,1308,1310,1316,1310,1363,1369,1306,1314,1312,1312,1315,1313,1312,1314,1315,1314,1317,1315,1313,1315,1318,1308,1316,1314,1310,1369,1316,1314,1316,1317,1316,1370,1317,1316,1369,1370,1315,1317,1319,1317,1370,1320,1307,1330,1309,1309,1336,1311,1309,1330,1332,1309,1332,1336,1311,1336,1364,1364,1338,1366,1364,1336,1338,1366,1338,1342,1305,1313,1318,1315,1319,1318,1317,1320,1319,1320,1370,1391,1325,1322,1321,1324,1325,1321,1324,1328,1325,1325,1326,1322,1326,1323,1322,1325,1329,1326,1324,1327,1328,1325,1328,1329,1326,1331,1323,1331,1330,1323,1326,1334,1331,1331,1333,1330,1333,1332,1330,1331,1335,1333,1326,1329,1334,1331,1334,1335,1333,1337,1332,1337,1336,1332,1333,1340,1337,1337,1339,1336,1339,1338,1336,1339,1343,1338,1337,1341,1339,1333,1335,1340,1337,1340,1341,1339,1341,1346,1343,1342,1338,1343,1344,1342,1339,1346,1343,1344,1345,1342,1344,1448,1345,1343,1347,1344,1343,1346,1347,1344,1347,1451,1302,1303,1350,1303,1304,1352,1302,1350,1348,1303,1352,1350,1304,1354,1352,1304,1305,1354,1305,1318,1356,1305,1356,1354,1318,1358,1356,1348,1351,1349,1348,1350,1351,1350,1353,1351,1350,1352,1353,1352,1355,1353,1352,1354,1355,1354,1357,1355,1354,1356,1357,1356,1359,1357,1356,1358,1359,1358,1361,1359,1318,1319,1358,1319,1320,1360,1320,1391,1362,1391,1392,1529,1319,1360,1358,1320,1362,1360,1362,1391,1529,1392,1530,1529,1399,1532,1530,1358,1360,1361,1360,1527,1361,1360,1362,1527,1363,1364,1365,1364,1366,1365,1365,1366,1367,1363,1365,1371,1365,1367,1373,1366,1368,1367,1367,1368,1403,1368,1404,1403,1368,1382,1404,1367,1403,1408,1363,1371,1369,1369,1372,1370,1369,1371,1372,1370,1372,1391,1371,1374,1372,1372,1374,1392,1365,1373,1371,1371,1373,1374,1367,1408,1373,1373,1409,1374,1373,1408,1409,1366,1342,1368,1368,1345,1378,1389,1376,1378,1390,1378,1377,1389,1378,1390,1368,1375,1379,1368,1380,1382,1368,1379,1380,1368,1376,1375,1368,1378,1376,1383,1382,1380,1387,1380,1379,1383,1380,1387,1404,1382,1381,1404,1381,1413,1385,1413,1381,1383,1384,1382,1384,1381,1382,1384,1385,1381,1383,1393,1384,1384,1394,1385,1388,1379,1375,1386,1375,1376,1388,1375,1386,1388,1387,1379,1389,1386,1376,1388,1386,1396,1388,1398,1387,1383,1387,1397,1389,1401,1386,1389,1390,1402,1372,1392,1391,1383,1397,1393,1384,1393,1394,1385,1394,1395,1374,1409,1399,1374,1399,1392,1409,1398,1396,1399,1409,1396,1409,1394,1393,1409,1395,1394,1409,1397,1398,1409,1393,1397,1387,1398,1397,1388,1396,1398,1389,1400,1401,1386,1401,1396,1389,1402,1400,1399,1401,1400,1399,1396,1401,1399,1400,1402,1403,1404,1405,1404,1413,1414,1404,1406,1405,1404,1414,1406,1406,1417,1419,1405,1406,1407,1406,1419,1422,1403,1405,1410,1406,1422,1407,1405,1407,1412,1403,1410,1408,1405,1412,1410,1409,1411,1395,1408,1411,1409,1408,1410,1411,1410,1436,1411,1407,1595,1412,1410,1412,1436,1385,1416,1413,1416,1414,1413,1406,1414,1417,1415,1417,1414,1415,1414,1416,1418,1419,1417,1415,1418,1417,1418,1420,1419,1420,1421,1419,1420,1423,1421,1415,1432,1418,1385,1395,1416,1415,1416,1433,1418,1434,1420,1420,1435,1423,1422,1419,1421,1422,1421,1424,1423,1425,1421,1423,1426,1425,1424,1421,1425,1422,1424,1425,1422,1425,1427,1426,1427,1425,1426,1429,1427,1407,1422,1574,1422,1427,1574,1429,1428,1427,1574,1427,1428,1574,1428,1575,1429,1430,1428,1430,1575,1428,1430,1431,1575,1423,1437,1426,1426,1438,1429,1407,1574,1595,1429,1440,1430,1430,1441,1431,1431,1442,1576,1415,1433,1432,1416,1395,1433,1418,1432,1434,1420,1434,1435,1423,1435,1437,1411,1433,1395,1411,1432,1433,1411,1434,1432,1411,1436,1434,1436,1435,1434,1426,1437,1438,1429,1438,1440,1430,1440,1441,1431,1441,1442,1436,1437,1435,1436,1438,1437,1412,1439,1436,1436,1439,1438,1412,1595,1439,1439,1440,1438,1439,1441,1440,1439,1442,1441,1368,1342,1345,1345,1377,1378,1345,1443,1377,1345,1444,1443,1452,1377,1443,1390,1377,1452,1453,1443,1444,1452,1443,1453,1453,1444,1454,1444,1447,1445,1454,1444,1445,1455,1445,1446,1447,1444,1345,1448,1447,1345,1448,1466,1447,1344,1451,1448,1445,1447,1446,1446,1447,1449,1450,1449,1447,1466,1450,1447,1449,1450,1456,1468,1456,1450,1454,1445,1455,1455,1446,1457,1390,1452,1464,1452,1453,1465,1453,1454,1510,1454,1455,1512,1455,1457,1513,1457,1446,1449,1457,1449,1458,1458,1449,1456,1458,1456,1460,1468,1459,1456,1460,1456,1459,1459,1468,1462,1460,1459,1461,1461,1459,1462,1461,1462,1463,1463,1462,1472,1463,1472,1478,1478,1472,1490,1457,1458,1514,1458,1460,1515,1460,1461,1517,1461,1463,1518,1390,1464,1402,1452,1465,1464,1453,1510,1465,1454,1512,1510,1455,1513,1512,1457,1514,1513,1458,1515,1514,1460,1516,1515,1460,1517,1516,1461,1518,1517,1448,1467,1466,1466,1469,1450,1469,1468,1450,1466,1475,1469,1448,1451,1467,1466,1467,1475,1469,1470,1468,1471,1462,1468,1470,1471,1468,1469,1476,1470,1471,1472,1462,1471,1490,1472,1473,1490,1471,1470,1474,1471,1474,1473,1471,1470,1477,1474,1469,1475,1476,1470,1476,1477,1474,1477,1499,1478,1490,1479,1463,1478,1519,1478,1479,1520,1479,1480,1522,1480,1481,1523,1481,1482,1525,1483,1503,1485,1485,1504,1484,1484,1504,1505,1484,1505,1486,1486,1505,1623,1482,1483,1526,1483,1485,1488,1485,1484,1487,1484,1486,1489,1478,1520,1519,1479,1522,1520,1480,1523,1522,1481,1525,1524,1481,1524,1523,1463,1519,1518,1482,1526,1525,1483,1488,1526,1485,1487,1488,1484,1489,1487,1486,1631,1489,1479,1490,1491,1490,1473,1491,1479,1491,1480,1480,1491,1493,1491,1473,1493,1474,1495,1473,1495,1492,1473,1492,1493,1473,1474,1499,1495,1480,1493,1481,1481,1493,1494,1493,1492,1494,1481,1494,1482,1482,1494,1502,1497,1494,1492,1497,1502,1494,1495,1496,1492,1495,1500,1496,1496,1497,1492,1496,1498,1497,1498,1506,1497,1496,1501,1498,1495,1499,1500,1496,1500,1501,1482,1502,1483,1483,1502,1503,1497,1503,1502,1506,1504,1497,1503,1497,1504,1485,1503,1504,1506,1623,1505,1506,1624,1623,1506,1505,1504,1498,1507,1506,1507,1508,1506,1498,1509,1507,1498,1501,1509,1392,1399,1530,1399,1402,1532,1532,1402,1464,1532,1464,1465,1532,1465,1510,1532,1510,1512,1511,1512,1513,1532,1512,1511,1535,1511,1513,1535,1513,1514,1535,1514,1515,1532,1511,1535,1535,1515,1539,1539,1519,1542,1539,1515,1516,1539,1516,1517,1539,1517,1518,1539,1518,1519,1542,1519,1520,1542,1520,1521,1543,1521,1522,1542,1521,1543,1521,1520,1522,1543,1523,1524,1543,1524,1525,1546,1487,1489,1546,1488,1487,1543,1522,1523,1546,1525,1526,1546,1526,1488,1546,1489,1632,1548,1632,1636,1550,1636,1637,1349,1351,1868,1351,1353,1869,1353,1355,1870,1355,1357,1871,1357,1359,1872,1359,1361,1873,1327,1939,1328,1328,1939,1329,1329,1939,1334,1334,1939,1335,1335,1939,1340,1340,1939,1341,1341,1939,1346,1346,1939,1347,1347,1939,1451,1451,1939,1467,1467,1939,1475,1475,1939,1476,1476,1939,1477,1362,1528,1527,1362,1529,1528,1528,1529,1531,1529,1530,1531,1530,1533,1531,1530,1532,1533,1532,1534,1533,1532,1535,1534,1534,1535,1540,1477,1939,1499,1499,1939,1500,1500,1939,1501,1501,1939,1509,1509,1939,1538,1538,1939,1673,1673,1939,1678,1678,1939,1679,1679,1939,1680,1507,1536,1508,1536,1537,1508,1536,1670,1537,1507,1538,1536,1536,1673,1670,1507,1509,1538,1536,1538,1673,1680,1939,1688,1543,1525,1546,1535,1539,1540,1539,1541,1540,1539,1542,1541,1541,1542,1544,1542,1543,1544,1543,1545,1544,1543,1546,1545,1545,1546,1547,1546,1548,1547,1547,1548,1549,1548,1550,1549,1549,1550,1551,1550,1552,1551,1551,1552,1554,1546,1632,1548,1548,1636,1550,1550,1637,1552,1552,1638,1553,1553,1639,1556,1556,1652,1558,1552,1553,1554,1553,1555,1554,1553,1556,1555,1555,1556,1557,1556,1558,1557,1557,1558,1559,1558,1560,1559,1559,1560,1562,1560,1561,1562,1561,1563,1562,1561,1564,1563,1563,1564,1566,1688,1939,1689,1689,1939,1690,1690,1939,1692,1692,1939,1700,1700,1939,1705,1705,1939,1706,1706,1939,1711,1711,1939,1712,1712,1939,1717,1717,1939,1718,1718,1939,1721,1721,1939,1722,1722,1939,2227,1564,1565,1566,1565,1567,1566,1565,1568,1567,1567,1568,1569,1568,1570,1569,1569,1570,1571,1570,1572,1571,1571,1572,1573,1572,1732,1573,1361,1527,1882,1527,1528,1883,1528,1531,1885,1531,1533,1888,1533,1534,1890,1534,1540,1892,1540,1541,1893,1541,1544,1895,1544,1545,1898,1545,1547,1900,1547,1549,1901,1549,1551,1904,1551,1554,1906,1554,1555,1908,1555,1557,1909,1557,1559,1912,1559,1562,1914,1562,1563,1915,1563,1566,1918,1566,1567,1921,1567,1569,1922,1569,1571,1924,1571,1573,1925,1574,1575,1580,1431,1577,1575,1431,1576,1577,1580,1575,1577,1579,1577,1578,1579,1580,1577,1576,1581,1577,1576,1582,1581,1581,1578,1577,1579,1578,1581,1579,1592,1580,1579,1581,1585,1579,1586,1592,1574,1580,1598,1576,1596,1582,1580,1592,1605,1582,1585,1581,1582,1583,1585,1579,1585,1586,1583,1587,1585,1583,1584,1587,1584,1590,1587,1586,1585,1587,1586,1587,1590,1584,1588,1590,1588,1589,1591,1588,1591,1590,1582,1599,1583,1583,1600,1584,1584,1601,1588,1588,1603,1589,1586,1590,1594,1586,1593,1592,1586,1594,1593,1594,1590,1591,1594,1591,1615,1594,1616,1608,1593,1594,1609,1594,1608,1609,1592,1593,1606,1574,1598,1595,1576,1442,1596,1580,1605,1598,1439,1595,1597,1595,1598,1597,1439,1597,1442,1597,1596,1442,1597,1599,1596,1597,1598,1602,1598,1605,1602,1582,1596,1599,1583,1599,1600,1584,1600,1601,1588,1601,1603,1589,1603,1604,1597,1600,1599,1597,1602,1600,1602,1601,1600,1602,1603,1601,1602,1604,1603,1602,1628,1604,1592,1606,1605,1593,1610,1606,1602,1605,1607,1605,1606,1607,1602,1607,1628,1606,1611,1607,1608,1641,1609,1593,1609,1610,1609,1646,1610,1606,1610,1611,1589,1613,1615,1613,1614,1616,1589,1615,1591,1613,1616,1615,1614,1617,1618,1617,1612,1619,1617,1619,1618,1614,1618,1616,1622,1612,1627,1589,1604,1613,1613,1628,1614,1614,1629,1617,1617,1630,1612,1620,1624,1621,1622,1625,1612,1622,1621,1626,1621,1624,1626,1620,1486,1623,1620,1623,1624,1612,1625,1619,1622,1626,1625,1608,1626,1624,1608,1624,1506,1620,1631,1486,1620,1621,1634,1622,1635,1621,1594,1615,1616,1608,1616,1618,1608,1618,1619,1608,1619,1625,1608,1625,1626,1608,1508,1640,1640,1508,1642,1612,1630,1627,1622,1627,1635,1613,1604,1628,1614,1628,1629,1617,1629,1630,1607,1629,1628,1607,1630,1629,1607,1627,1630,1607,1635,1627,1607,1632,1634,1607,1634,1635,1607,1636,1632,1620,1633,1631,1620,1634,1633,1621,1635,1634,1632,1631,1633,1632,1489,1631,1632,1633,1634,1607,1611,1636,1611,1647,1637,1611,1637,1636,1637,1647,1638,1608,1506,1508,1642,1508,1537,1644,1537,1671,1654,1671,1672,1608,1640,1641,1640,1643,1641,1640,1642,1643,1609,1641,1646,1642,1645,1643,1641,1643,1648,1642,1644,1645,1644,1655,1645,1644,1654,1655,1643,1645,1650,1641,1648,1646,1610,1647,1611,1610,1646,1647,1646,1649,1647,1638,1647,1649,1639,1649,1651,1643,1650,1648,1646,1648,1649,1645,1656,1650,1648,1651,1649,1648,1650,1651,1650,1657,1651,1642,1537,1644,1644,1671,1654,1654,1676,1658,1658,1676,1660,1638,1649,1639,1639,1651,1652,1652,1657,1653,1651,1657,1652,1653,1657,1664,1653,1664,1693,1552,1637,1638,1553,1638,1639,1654,1659,1655,1645,1655,1656,1655,1665,1656,1650,1656,1657,1654,1658,1659,1658,1661,1659,1658,1660,1661,1655,1659,1665,1659,1661,1667,1660,1662,1661,1660,1663,1662,1662,1663,1749,1663,1748,1749,1661,1662,1668,1662,1749,1751,1659,1667,1665,1656,1664,1657,1656,1665,1664,1664,1665,1666,1665,1667,1666,1664,1666,1693,1666,1669,1694,1661,1668,1667,1662,1751,1668,1666,1667,1669,1667,1668,1669,1668,1752,1669,1668,1751,1752,1670,1671,1537,1670,1674,1671,1674,1672,1671,1670,1678,1674,1670,1673,1678,1674,1675,1672,1675,1676,1672,1675,1677,1676,1674,1679,1675,1677,1681,1676,1675,1680,1677,1674,1678,1679,1675,1679,1680,1654,1672,1676,1677,1682,1681,1682,1683,1681,1677,1680,1688,1682,1684,1683,1684,1685,1683,1677,1688,1682,1682,1689,1684,1684,1686,1685,1686,1687,1685,1684,1690,1686,1682,1688,1689,1684,1689,1690,1686,1691,1687,1691,1697,1687,1686,1692,1691,1691,1698,1697,1691,1700,1698,1686,1690,1692,1691,1692,1700,1660,1676,1681,1663,1681,1683,1748,1683,1685,1660,1681,1663,1666,1694,1693,1698,1699,1697,1698,1701,1699,1698,1700,1705,1750,1685,1687,1759,1687,1697,1760,1697,1699,1760,1699,1702,1556,1639,1652,1558,1653,1560,1558,1652,1653,1560,1653,1693,1561,1693,1694,1560,1693,1561,1561,1694,1564,1564,1695,1565,1565,1696,1568,1568,1754,1570,1564,1694,1695,1565,1695,1696,1568,1696,1754,1570,1754,1755,1572,1755,1756,1701,1702,1699,1701,1703,1702,1698,1705,1701,1703,1704,1702,1703,1707,1704,1701,1706,1703,1707,1708,1704,1701,1705,1706,1703,1706,1711,1703,1711,1707,1707,1709,1708,1709,1710,1708,1707,1712,1709,1709,1713,1710,1713,1714,1710,1709,1717,1713,1707,1711,1712,1709,1712,1717,1769,1702,1704,1713,1715,1714,1715,1716,1714,1713,1718,1715,1715,1719,1716,1719,1725,1716,1715,1721,1719,1713,1717,1718,1715,1718,1721,1719,1720,1725,1719,1722,1720,1720,2224,1726,1720,2227,2224,1719,1721,1722,1720,1722,2227,1716,1787,1714,1725,1724,1716,1714,1787,1791,1787,1716,1788,1716,1724,1723,1716,1723,1788,1720,1726,1725,1726,1727,1725,1726,1728,1727,2236,1729,1726,2224,2236,1726,1728,1726,1729,2236,2239,1729,1724,1725,1727,1570,1755,1572,1572,1756,1732,1732,1757,1734,1734,1784,1736,1736,1785,1739,1573,1732,1733,1732,1734,1733,1733,1734,1735,1739,1786,1740,1740,1806,1742,1742,1865,1744,1744,1747,2261,1734,1736,1735,1735,1736,1737,1736,1739,1737,1737,1739,1738,1738,1739,1740,1738,1740,1741,1740,1742,1741,1741,1742,1743,1742,1744,1743,1743,1744,2260,1744,2261,2260,1732,1756,1757,1734,1757,1784,1736,1784,1785,1739,1785,1786,1742,1862,1865,1742,1863,1862,1744,1865,1866,1744,1866,1745,2261,1747,2275,1744,1745,1746,1744,1746,1747,1742,1804,1864,1742,1864,1863,1742,1803,1804,1742,1802,1803,1740,1786,1806,1742,1806,1802,1663,1683,1748,1748,1685,1750,1750,1687,1759,1748,1758,1749,1748,1750,1758,1669,1695,1694,1669,1752,1695,1695,1752,1696,1696,1753,1754,1749,1763,1751,1696,1752,1753,1751,1753,1752,1751,1763,1753,1753,1764,1754,1759,1697,1760,1760,1702,1768,1768,1702,1769,1769,1704,1772,1754,1764,1755,1755,1765,1756,1755,1764,1765,1756,1765,1774,1756,1774,1757,1757,1775,1784,1750,1761,1758,1749,1758,1763,1750,1759,1761,1759,1762,1761,1759,1760,1762,1758,1761,1766,1761,1762,1767,1758,1766,1763,1753,1763,1764,1761,1767,1766,1763,1766,1764,1764,1766,1765,1765,1766,1767,1760,1770,1762,1760,1768,1770,1762,1770,1776,1768,1769,1771,1768,1771,1770,1770,1771,1777,1769,1773,1771,1769,1772,1773,1771,1773,1778,1762,1776,1767,1765,1767,1774,1767,1776,1774,1774,1776,1775,1757,1774,1775,1775,1779,1784,1770,1777,1776,1771,1778,1777,1775,1776,1777,1775,1777,1779,1777,1778,1779,1772,1704,1708,1812,1708,1710,1814,1710,1714,1772,1708,1812,1814,1714,1780,1812,1710,1814,1814,1780,1781,1779,1785,1784,1785,1818,1786,1786,1820,1806,1714,1791,1792,1714,1792,1780,1806,1807,1805,1806,1805,1802,1806,1808,1807,1814,1781,1782,1814,1782,1783,1814,1783,1811,1814,1811,1825,1772,1813,1773,1772,1812,1813,1812,1815,1813,1773,1813,1819,1813,1815,1821,1814,1825,1816,1812,1814,1815,1814,1817,1815,1814,1816,1817,1815,1817,1822,1779,1818,1785,1786,1818,1820,1806,1820,1823,1773,1819,1778,1813,1821,1819,1778,1818,1779,1778,1819,1818,1818,1819,1820,1815,1822,1821,1819,1821,1820,1820,1821,1823,1821,1822,1823,1816,1825,1827,1816,1827,1829,1816,1829,1832,1816,1832,1836,1836,1832,1834,1836,1834,1835,1816,1836,1837,1816,1837,1817,1836,1835,1843,1836,1846,1837,1817,1837,1854,1843,1835,1842,1843,1842,1844,1843,1844,1845,1836,1843,1846,1843,1845,1847,1843,1847,2356,1843,2356,1846,2356,1847,2354,1837,1846,1860,1846,2356,2378,1806,1823,1808,1823,1809,1808,1823,1810,1809,1823,1848,1810,1823,1849,1848,1823,1850,1849,1855,1851,1850,1817,1854,1822,1837,1860,1854,1823,1855,1850,1855,1852,1851,1855,1853,1852,1855,1861,1853,1822,1855,1823,1822,1854,1855,1854,1861,1855,1846,2378,1860,1861,1856,1853,1861,1857,1856,1861,1858,1857,2379,1859,1858,1854,1860,1861,1861,2379,1858,2379,2373,1859,1860,2379,1861,1860,2378,2379,1573,1733,1933,1733,1735,1934,1735,1737,1935,1737,1738,1936,1738,1741,1937,1741,1743,1938,1743,2260,2598,1349,1868,1867,1351,1869,1868,1353,1870,1869,1355,1871,1870,1357,1872,1871,1359,1873,1872,1361,1882,1873,1867,1875,1874,1867,1868,1875,1868,1876,1875,1868,1869,1876,1869,1870,1877,1870,1871,1878,1871,1872,1879,1527,1883,1882,1528,1885,1883,1531,1888,1885,1533,1890,1888,1534,1892,1890,1540,1893,1892,1541,1895,1893,1544,1898,1895,1545,1900,1898,1547,1901,1900,1549,1904,1901,1551,1906,1904,1554,1908,1906,1555,1909,1908,1557,1912,1909,1559,1914,1912,1562,1915,1914,1563,1918,1915,1566,1921,1918,1567,1922,1921,1569,1924,1922,1571,1925,1924,1573,1933,1925,1869,1877,1876,1886,1887,587,1887,1889,587,1889,1891,587,1891,1894,587,1870,1878,1877,1871,1879,1878,1872,1880,1879,1872,1873,1880,1894,1896,587,1896,1897,587,1897,1899,587,1899,1902,587,1902,1903,587,1903,1905,587,1905,1907,587,1873,1881,1880,1873,1882,1881,1881,1882,1884,1882,1883,1884,1883,1886,1884,1883,1885,1886,1885,1887,1886,1885,1888,1887,1887,1888,1889,1888,1890,1889,1889,1890,1891,1890,1892,1891,1907,1910,587,1910,1911,587,1911,1913,587,1913,1916,587,1916,1917,587,1917,1919,587,1919,1920,587,1920,1923,587,1923,1926,587,1926,1927,587,1927,1928,587,1928,1929,587,1929,1930,587,1930,1931,587,587,2557,2558,1931,1932,587,1932,2549,587,587,2549,2550,587,2550,2551,587,2551,2552,587,2552,2553,587,2553,2554,587,2554,2557,1891,1892,1894,1892,1893,1894,1893,1896,1894,1893,1895,1896,1895,1897,1896,1895,1898,1897,1897,1898,1899,1898,1900,1899,1899,1900,1902,1900,1901,1902,1901,1903,1902,1901,1904,1903,1903,1904,1905,1904,1906,1905,1905,1906,1907,1906,1908,1907,1907,1908,1910,1908,1909,1910,1909,1911,1910,1909,1912,1911,1911,1912,1913,1912,1914,1913,1913,1914,1916,1914,1915,1916,1915,1917,1916,1915,1918,1917,1917,1918,1919,1918,1921,1919,1919,1921,1920,1920,1921,1922,1920,1922,1923,1922,1924,1923,1923,1924,1926,1924,1925,1926,1925,1927,1926,1925,1933,1927,1927,1933,1928,1928,1933,1934,1928,1934,1929,1929,1935,1930,1930,1936,1931,1733,1934,1933,1735,1935,1934,1737,1936,1935,1738,1937,1936,1741,1938,1937,1743,2598,1938,1929,1934,1935,1930,1935,1936,1931,1936,1937,1931,1937,1932,1932,1937,1938,1932,1938,2549,1938,2598,2549,1939,1990,1991,1939,1991,1992,1939,1992,2e3,1939,2e3,2001,1939,2001,2006,1939,2006,2007,1939,2007,2012,1939,2012,2013,1939,2013,2076,1939,2076,2061,1939,2070,2069,1939,2061,2070,1939,2069,2071,1940,1942,2028,1940,1941,1942,1941,1944,1942,1941,1943,1944,1943,1948,1944,1943,1947,1948,1945,1946,1947,1945,1966,1946,1946,1948,1947,1939,2228,2227,1939,2229,2228,1939,2234,2229,1939,2235,2234,1939,2252,2235,1939,2253,2252,1939,2258,2253,1939,2259,2258,1939,2280,2305,1939,2305,2259,1939,2287,2289,1939,2288,2287,1939,2289,2280,1949,2274,1950,1950,1951,1954,1950,2274,1951,1952,1953,1983,1952,1957,1953,1954,1955,1956,1955,1957,1956,1951,1955,1954,1952,1956,1957,1939,2099,2101,1939,2100,2110,1939,2101,2100,1939,2300,2294,1939,2296,2295,1939,2294,2296,1939,2110,1960,1939,1960,2300,1939,2071,2099,1939,2295,2288,1958,2110,2108,1958,2108,1959,1958,2298,2297,1958,1959,2298,1958,2297,1960,1960,2297,2300,1958,1960,2110,1961,1962,1973,1963,1964,1967,1963,1971,1972,1963,1972,1964,1945,1965,1966,1965,1968,1966,1965,1967,1968,1964,1968,1967,1969,1970,1971,1969,1974,1970,1970,1972,1971,1969,1973,1974,1962,1974,1973,1975,1984,1986,1975,1986,1976,1975,1976,1981,1977,1978,1979,1961,1979,1980,1961,1980,1962,1978,1980,1979,1977,1981,1982,1976,1982,1981,1977,1982,1978,1983,1985,1984,1984,1985,1986,1953,1985,1983,1970,2456,1972,1970,1974,2434,1962,1980,2435,1978,1982,2462,1978,2461,1980,1962,2433,1974,1940,2540,1941,1941,2541,1943,1943,2545,1947,1945,1947,2548,1945,2547,1965,1949,2559,2272,1949,1950,2560,1952,2564,1956,1950,1954,2565,1954,1956,2566,1961,2570,1979,1963,1967,2576,1963,2574,1971,1965,2575,1967,1969,2578,1973,1969,1971,2579,1961,1973,2580,1975,1981,2588,1975,2584,1984,1977,2586,1981,1977,1979,2587,1983,1984,2590,1952,1983,2589,1987,1994,1988,1987,1988,1990,1988,1995,1989,1988,1989,1991,1988,1991,1990,1989,1992,1991,1987,1993,1994,1988,1994,1995,1989,1995,1997,1989,1997,1996,1989,1996,1992,1996,1997,1999,1996,1999,1998,1996,1998,2e3,1996,2e3,1992,1998,2001,2e3,1998,2003,2002,1998,1999,2003,1998,2002,2001,2008,2007,2004,2002,2003,2005,2002,2005,2004,2002,2004,2006,2002,2006,2001,2004,2007,2006,2008,2004,2009,2008,2009,2011,2008,2010,2012,2004,2005,2009,2008,2011,2010,2010,2011,2073,2010,2072,2013,2008,2012,2007,2010,2013,2012,2019,2021,2032,2021,2023,2045,2014,2017,2015,2014,2016,2017,2016,2019,2017,2016,2018,2019,2018,2021,2019,2018,2020,2021,2020,2023,2021,2020,2022,2023,2022,2025,2023,2022,2024,2025,2024,2027,2025,2015,2017,2030,2017,2019,2031,2015,2030,2029,2017,2031,2030,2019,2032,2031,2021,2045,2032,2023,2025,2046,2025,2027,2047,2027,2028,2160,1944,1948,2135,1942,2161,2028,1942,1944,2164,2024,2026,2027,2026,2028,2027,1940,2028,2026,2023,2046,2045,2025,2047,2046,2027,2160,2047,2028,2161,2160,2035,1994,1993,2037,1995,1994,2048,1997,1995,2033,2035,1993,2035,2037,1994,2033,2034,2035,2034,2036,2035,2035,2036,2037,2034,2039,2036,2036,2041,2038,2037,2048,1995,2036,2038,2037,2037,2038,2048,2038,2049,2048,2038,2043,2049,2029,2030,2042,2029,2042,2040,2030,2044,2042,2036,2039,2041,2039,2040,2041,2040,2042,2041,2041,2042,2043,2030,2031,2044,2031,2032,2055,2031,2055,2044,2038,2041,2043,2043,2054,2049,2042,2044,2043,2043,2044,2054,2044,2055,2054,2050,1999,1997,2050,2003,1999,2048,2050,1997,2050,2052,2003,2173,2005,2003,2173,2009,2005,2052,2173,2003,2032,2045,2056,2045,2046,2058,2046,2047,2180,2048,2049,2050,2049,2051,2050,2050,2051,2052,2049,2054,2051,2051,2053,2052,2052,2053,2173,2053,2174,2173,2051,2057,2053,2053,2059,2174,2032,2056,2055,2045,2058,2056,2051,2054,2057,2054,2055,2057,2055,2056,2057,2056,2059,2057,2046,2180,2058,2053,2057,2059,2059,2179,2174,2056,2058,2059,2058,2179,2059,2058,2180,2179,2072,2074,2060,2072,2060,2076,2060,2074,2064,2060,2064,2063,2060,2063,2061,2060,2061,2076,2063,2070,2061,2063,2064,2067,2062,2063,2067,2064,2085,2067,2062,2070,2063,2062,2066,2065,2062,2067,2066,2062,2065,2069,2065,2095,2071,2068,2067,2085,2067,2103,2066,2067,2068,2103,2062,2069,2070,2065,2071,2069,2010,2073,2072,2072,2073,2074,2011,2079,2073,2073,2075,2074,2074,2082,2064,2082,2074,2075,2073,2077,2075,2073,2078,2077,2013,2072,2076,2011,2080,2079,2011,2144,2080,2176,2011,2009,2011,2145,2144,2078,2073,2079,2064,2082,2081,2085,2064,2081,2095,2102,2098,2097,2099,2095,2097,2107,2096,2097,2095,2098,2097,2098,2107,2097,2096,2101,2097,2101,2099,2096,2100,2101,2065,2066,2102,2065,2102,2095,2066,2105,2102,2104,2066,2103,2066,2104,2105,2102,2106,2098,2111,2098,2106,2106,2102,2105,2095,2099,2071,2096,2107,2109,2108,2096,2109,2108,2100,2096,2108,2109,1959,2108,2110,2100,2098,2113,2107,2112,2098,2111,2113,2098,2112,2107,2113,2114,2107,2114,2436,2107,2436,2437,1946,2127,1948,1946,1966,2129,1966,1968,2136,1948,2128,2133,1948,2133,2134,1946,2132,2131,1946,2131,2127,1948,2127,2128,1964,2140,1968,1946,2129,2132,1966,2130,2129,1966,2136,2130,1968,2137,2136,1968,2138,2137,1968,2139,2138,1968,2140,2139,1944,2135,2093,1944,2093,2094,1942,2164,2161,1944,2094,2162,1944,2162,2164,1948,2134,2135,1964,1972,2452,1964,2141,2140,1964,2142,2141,1964,2143,2142,1964,2124,2143,1964,2125,2124,1964,2126,2125,1964,2452,2126,1970,2434,2456,1972,2456,2452,2176,2145,2011,2172,2176,2009,2172,2009,2173,2176,2146,2145,2176,2147,2146,2176,2153,2147,2176,2154,2153,2176,2157,2154,2214,2159,2157,2214,2185,2159,2047,2160,2178,2160,2161,2182,2164,2162,2163,2164,2163,2165,2164,2165,2166,2161,2164,2219,2164,2166,2219,2219,2166,2167,2161,2219,2182,2219,2167,2168,2219,2168,2169,2219,2169,2170,2219,2170,2171,2172,2175,2176,2172,2173,2174,2172,2174,2175,2174,2179,2175,2176,2214,2157,2176,2177,2214,2177,2215,2214,2177,2183,2215,2175,2177,2176,2175,2181,2177,2047,2178,2180,2160,2182,2178,2175,2179,2181,2179,2180,2181,2178,2181,2180,2178,2183,2181,2183,2220,2215,2178,2182,2183,2182,2220,2183,2182,2219,2220,2177,2181,2183,2216,2189,2187,2194,2193,2191,2194,2197,2193,2194,2196,2197,2194,2218,2196,2218,2201,2196,2218,2490,2201,2490,2202,2201,2490,2486,2202,2221,2171,2203,2221,2203,2204,2221,2204,2205,2221,2205,2206,2208,2221,2206,2223,2504,2490,2208,2206,2207,2208,2207,2209,2208,2209,2210,2213,2210,2211,2213,2211,2212,2213,2212,2502,2208,2210,2213,2208,2504,2223,2208,2213,2504,2214,2187,2185,2214,2216,2187,2214,2215,2216,2216,2191,2189,2215,2217,2216,2194,2191,2216,2194,2216,2217,2215,2220,2217,2217,2222,2218,2194,2217,2218,2218,2223,2490,2217,2220,2222,2219,2171,2221,2219,2221,2222,2219,2222,2220,2221,2223,2222,2218,2222,2223,2208,2223,2221,2014,2591,2016,2016,2592,2018,2018,2593,2020,2020,2594,2022,2022,2595,2024,2024,2596,2026,1940,2026,2597,2224,2225,2236,2224,2228,2225,2226,2237,2225,2226,2238,2237,2226,2225,2229,2224,2227,2228,2225,2228,2229,2226,2230,2238,2230,2231,2238,2226,2234,2230,2230,2232,2231,2232,2233,2231,2230,2235,2232,2226,2229,2234,2230,2234,2235,2225,2237,2236,2237,2240,2236,2239,2236,2240,2240,2237,2244,2244,2237,2245,2238,2245,2237,2245,2238,2246,2231,2246,2238,2233,2315,2231,2231,2247,2246,2231,2313,2247,2313,2231,2315,2233,2317,2315,2232,2248,2233,2248,2249,2233,2232,2252,2248,2248,2250,2249,2250,2251,2249,2250,2254,2251,2248,2253,2250,2250,2253,2258,2232,2235,2252,2248,2252,2253,2254,2255,2257,2250,2258,2254,2255,2302,2256,2255,2256,2257,2254,2259,2255,2254,2257,2251,2254,2258,2259,2255,2259,2305,2411,2257,2256,2261,2276,2263,2263,2278,2265,2265,2400,2268,2268,2330,2269,2269,2339,2271,2260,2261,2262,2261,2263,2262,2262,2263,2264,2263,2265,2264,2264,2265,2266,2265,2268,2266,2266,2268,2267,2267,2268,2269,2267,2269,2270,2269,2271,2270,2270,2271,2272,2271,2340,2273,2273,2338,2274,1955,2405,1957,1951,2404,1955,1951,2274,2403,2271,2273,2272,1949,2272,2273,1949,2273,2274,2265,2399,2400,2261,2275,2276,2263,2276,2277,2263,2277,2278,2265,2278,2398,2265,2398,2399,2268,2400,2401,2268,2401,2402,2268,2402,2325,2268,2325,2327,2268,2327,2326,2268,2326,2330,2269,2330,2339,2271,2339,2340,2273,2340,2338,2274,2338,2403,1951,2403,2404,2302,2280,2279,2284,2304,2279,2284,2285,2304,2284,2279,2289,2302,2305,2280,2279,2280,2289,2284,2287,2281,2282,2286,2281,2282,2283,2286,2282,2281,2288,2284,2281,2285,2281,2286,2285,2282,2288,2295,2281,2287,2288,2284,2289,2287,2292,2294,2290,2292,2301,2291,2292,2291,2296,2292,2290,2293,2290,2299,2293,2292,2293,2301,2291,2295,2296,2292,2296,2294,2297,2298,2299,2297,2299,2290,2297,2290,2300,2290,2294,2300,2291,2301,2283,2282,2291,2283,2282,2295,2291,2527,2293,2299,2302,2303,2256,2302,2279,2303,2255,2305,2302,2279,2304,2303,2423,2256,2303,2424,2304,2285,2424,2303,2304,2516,2286,2283,2516,2283,2301,2514,2301,2293,2408,2285,2286,2513,2516,2301,2306,2309,2523,1953,2307,1985,1976,2306,1982,1976,1986,2309,1985,2308,1986,1953,1957,2406,1980,2461,2435,1982,2306,2462,1986,2308,2309,1976,2309,2306,1978,2462,2461,1955,2404,2405,1957,2405,2406,1953,2406,2307,1985,2307,2308,2233,2320,2317,2233,2334,2320,2330,2328,2329,2330,2326,2328,2330,2329,2331,2386,2233,2249,2413,2249,2251,2413,2251,2257,2386,2334,2233,2386,2335,2334,2386,2249,2390,2390,2249,2413,2330,2394,2339,2339,2392,2340,2338,2340,2396,2338,2420,2403,2387,2347,2343,2356,2354,2355,2356,2355,2361,2359,2357,2358,2359,2358,2360,2359,2360,2364,2361,2355,2357,2359,2361,2357,2359,2367,2361,2356,2361,2380,2366,2364,2365,2366,2365,2363,2387,2363,2348,2387,2348,2347,2366,2363,2387,2359,2364,2366,2359,2366,2367,2366,2387,2388,2366,2388,2367,2361,2367,2383,2367,2388,2393,2330,2331,2394,2394,2331,2332,2394,2332,2333,2384,2372,2370,2394,2333,2368,2394,2368,2369,2394,2369,2372,2356,2380,2378,2361,2383,2380,2381,2375,2374,2381,2377,2375,2381,2376,2377,2381,2384,2376,2379,2374,2373,2379,2381,2374,2378,2381,2379,2378,2380,2381,2380,2384,2381,2367,2393,2383,2384,2371,2382,2384,2370,2371,2384,2382,2376,2384,2394,2372,2380,2383,2384,2383,2394,2384,2383,2393,2394,2386,2336,2335,2386,2337,2336,2386,2343,2385,2386,2385,2337,2386,2387,2343,2387,2389,2388,2386,2389,2387,2386,2391,2389,2388,2389,2395,2386,2390,2391,2390,2414,2391,2390,2413,2414,2389,2391,2397,2391,2414,2419,2339,2394,2392,2338,2396,2420,2340,2392,2396,2388,2395,2393,2392,2394,2393,2392,2393,2395,2392,2395,2396,2389,2397,2395,2391,2419,2397,2396,2397,2420,2397,2419,2420,2395,2397,2396,2423,2303,2424,2411,2256,2412,2411,2413,2257,2412,2256,2423,2405,2428,2406,2403,2417,2404,2404,2418,2405,2405,2418,2428,2407,2285,2408,2407,2424,2285,2408,2286,2516,2407,2408,2518,2407,2518,2427,2427,2518,2525,2307,2409,2308,2307,2406,2429,2308,2410,2309,2309,2410,2523,2307,2429,2409,2406,2428,2429,2308,2409,2410,2409,2432,2410,2410,2432,2525,2411,2412,2416,2412,2423,2425,2412,2425,2416,2416,2425,2430,2413,2415,2414,2411,2415,2413,2411,2416,2415,2414,2415,2421,2415,2416,2422,2403,2420,2417,2404,2417,2418,2417,2421,2418,2416,2430,2422,2418,2422,2428,2422,2430,2428,2414,2421,2419,2417,2420,2419,2417,2419,2421,2415,2422,2421,2418,2421,2422,2423,2424,2426,2424,2427,2426,2423,2426,2425,2425,2426,2431,2407,2427,2424,2426,2427,2432,2426,2432,2431,2425,2431,2430,2428,2430,2429,2409,2429,2431,2429,2430,2431,2427,2525,2432,2409,2431,2432,2260,2262,2599,2262,2264,2600,2264,2266,2601,2266,2267,2602,2267,2270,2603,2270,2272,2604,2509,2109,2107,2467,1959,2109,2467,2298,1959,2527,2299,2298,2509,2107,2437,2509,2437,2441,2463,2109,2509,2463,2467,2109,2509,2441,2442,2509,2442,2445,2509,2445,2446,2493,2449,2450,2509,2446,2449,2452,2453,2451,2452,2451,2126,2452,2454,2453,2452,2456,2512,2452,2506,2454,2506,2455,2454,2506,2457,2455,2506,2458,2457,2506,2459,2458,2506,2460,2459,2434,2470,2456,2433,2474,2434,2452,2512,2506,2456,2470,2512,2465,2298,2467,2465,2527,2298,2513,2301,2514,2514,2293,2527,2433,2435,2472,2435,2461,2530,2306,2520,2462,2461,2462,2521,2462,2520,2521,2435,2530,2472,2461,2521,2530,2463,2509,2510,2463,2464,2467,2463,2510,2464,2464,2469,2468,2465,2467,2468,2465,2466,2527,2465,2468,2466,2466,2471,2528,2464,2468,2467,2466,2468,2473,2434,2474,2470,2433,2472,2474,2464,2511,2469,2469,2512,2470,2470,2474,2473,2469,2470,2473,2466,2473,2471,2471,2474,2472,2472,2530,2529,2471,2472,2529,2468,2469,2473,2471,2473,2474,1974,2433,2434,1962,2435,2433,2484,2482,2487,2484,2481,2483,2484,2483,2482,2487,2491,2489,2487,2488,2486,2487,2489,2488,2487,2486,2490,2487,2490,2492,2487,2482,2491,2484,2487,2492,2484,2492,2495,2490,2504,2492,2492,2505,2495,2493,2450,2480,2493,2480,2481,2484,2493,2481,2484,2495,2493,2493,2495,2494,2493,2509,2449,2493,2494,2509,2494,2495,2508,2494,2507,2510,2503,2496,2497,2503,2497,2498,2501,2499,2460,2501,2500,2499,2501,2498,2500,2501,2503,2498,2492,2504,2505,2495,2505,2508,2503,2502,2496,2213,2502,2503,2213,2503,2505,2213,2505,2504,2503,2508,2505,2501,2508,2503,2494,2508,2507,2501,2460,2506,2501,2506,2507,2501,2507,2508,2506,2512,2511,2506,2511,2507,2494,2510,2509,2464,2510,2511,2507,2511,2510,2469,2511,2512,2514,2527,2528,2514,2528,2515,2513,2514,2515,2513,2515,2519,2515,2522,2519,2408,2516,2517,2513,2519,2516,2516,2519,2517,2408,2517,2518,2517,2519,2526,2517,2524,2518,2306,2523,2520,2519,2522,2526,2515,2529,2522,2521,2522,2530,2521,2526,2522,2520,2526,2521,2517,2526,2524,2518,2524,2525,2520,2523,2524,2520,2524,2526,2410,2525,2523,2523,2525,2524,2466,2528,2527,2515,2528,2529,2471,2529,2528,2522,2529,2530,1940,2597,2540,1941,2540,2541,1943,2541,2545,1947,2545,2548,1945,2548,2547,1949,2560,2559,1950,2565,2560,1956,2564,2566,1952,2589,2564,1954,2566,2565,1961,2580,2570,1963,2576,2574,1971,2574,2579,1965,2547,2575,1967,2575,2576,1969,2579,2578,1973,2578,2580,1975,2588,2584,1984,2584,2590,1977,2587,2586,1979,2570,2587,1981,2586,2588,1983,2590,2589,587,2585,2568,587,2571,2542,587,2572,2571,587,2544,2543,587,2546,2544,587,2542,2546,587,2567,2577,587,2573,2572,587,2577,2573,587,2569,2567,587,2568,2569,587,2558,2556,587,2556,2562,587,2562,2561,587,2561,2563,587,2563,2555,587,2555,2583,587,2583,2581,587,2582,2585,587,2581,2582,2533,2534,2594,2534,2535,2595,2535,2536,2596,2536,2537,2597,2536,2597,2596,2537,2540,2597,2537,2538,2540,2539,2543,2545,2538,2539,2541,2538,2541,2540,2539,2545,2541,2543,2544,2548,2543,2548,2545,2544,2546,2547,2544,2547,2548,2542,2575,2546,2546,2575,2547,2551,2600,2552,2552,2601,2553,2553,2602,2554,2554,2603,2557,2557,2603,2604,2557,2604,2558,2558,2604,2559,2556,2558,2559,2556,2559,2560,2556,2560,2562,2561,2566,2563,2561,2562,2565,2561,2565,2566,2555,2563,2564,2555,2564,2589,2563,2566,2564,2560,2565,2562,2567,2569,2570,2567,2570,2580,2568,2587,2569,2569,2587,2570,2542,2571,2576,2571,2574,2576,2572,2573,2579,2571,2572,2574,2572,2579,2574,2542,2576,2575,2573,2577,2578,2573,2578,2579,2567,2580,2577,2577,2580,2578,2582,2588,2585,2581,2583,2590,2555,2589,2583,2583,2589,2590,2581,2584,2582,2582,2584,2588,2581,2590,2584,2568,2585,2586,2568,2586,2587,2585,2588,2586,2016,2591,2592,2018,2592,2593,2020,2593,2594,2022,2594,2595,2024,2595,2596,2026,2596,2597,2531,2592,2591,2531,2532,2592,2532,2593,2592,2532,2533,2593,2533,2594,2593,2534,2595,2594,2535,2596,2595,2260,2599,2598,2262,2600,2599,2264,2601,2600,2266,2602,2601,2267,2603,2602,2270,2604,2603,2272,2559,2604,2549,2598,2550,2550,2598,2599,2550,2599,2551,2551,2599,2600,2552,2600,2601,2553,2601,2602,2554,2602,2603,29,45,304,37,35,47,35,36,48,39,38,50,37,49,38,29,39,51,29,51,45,35,48,47,39,50,51,38,49,50,37,47,49,36,68,81,68,69,82,69,72,83,72,73,84,73,76,86,76,77,87,77,78,89,36,81,48,68,82,81,69,83,82,72,84,83,73,86,84,76,87,86,77,89,87,78,90,89,78,382,90,304,323,305,305,324,306,309,326,312,306,325,309,312,328,314,314,329,316,316,330,318,318,331,320,320,332,346,305,323,324,304,45,323,306,324,325,309,325,326,312,326,328,314,328,329,316,329,330,318,330,331,320,331,332,346,332,361,346,361,348,348,362,349,349,363,352,352,364,353,353,365,354,354,366,355,355,369,356,348,361,362,349,362,363,352,363,364,353,364,365,354,365,366,355,366,367,355,367,369,356,369,370,78,373,382,373,374,383,374,375,384,375,376,440,376,377,442,377,378,443,378,379,444,379,380,445,410,453,381,380,381,447,373,383,382,374,384,383,375,440,384,376,442,440,377,443,442,378,444,443,379,445,444,380,446,445,380,447,446,381,453,447,356,370,405,405,426,406,406,427,407,407,448,408,408,450,413,409,452,411,410,411,454,414,413,455,414,456,409,405,370,426,406,426,427,413,449,455,407,427,448,408,448,450,413,450,449,409,456,452,411,452,454,414,455,456,410,454,453,441,442,443,451,452,456,144,165,158,152,151,168,151,153,170,152,169,144,153,154,171,154,645,668,158,173,159,157,159,174,157,172,161,161,175,162,184,162,176,144,169,165,151,170,168,152,168,169,153,171,170,154,668,171,159,173,174,158,165,173,157,174,172,161,172,175,162,175,176,184,199,185,185,200,186,186,201,187,187,204,189,189,205,190,190,206,192,192,207,194,194,208,196,196,210,197,197,211,198,184,176,199,185,199,200,186,200,201,187,201,203,187,203,204,189,204,205,190,205,206,192,206,207,194,207,208,196,208,210,197,210,209,197,209,211,198,211,212,198,212,260,260,276,261,261,277,760,260,212,276,261,276,277,760,277,796,275,276,212,645,646,669,646,647,670,647,648,671,648,649,672,649,654,675,654,656,676,656,657,677,657,659,678,659,661,679,661,663,680,645,669,668,646,670,669,647,671,670,648,672,671,649,675,672,654,676,675,656,677,676,657,678,677,659,679,678,661,680,679,663,709,680,663,694,709,694,695,710,697,712,696,695,696,711,697,701,716,698,725,699,706,699,726,700,715,702,701,702,717,705,727,700,705,706,729,694,710,709,695,711,710,696,712,711,697,714,712,697,716,714,699,725,726,702,715,717,700,727,715,701,717,716,705,729,727,706,726,729,728,729,726,760,796,761,761,797,762,762,799,698,762,798,799,762,797,798,698,799,725,761,796,797,886,885,897,886,898,887,1009,887,901,895,890,902,890,893,903,893,894,904,894,915,933,895,905,885,886,897,898,887,898,900,887,900,901,890,903,902,893,904,903,894,933,904,885,905,897,895,902,905,915,916,934,916,920,936,920,921,937,921,922,938,922,928,941,915,934,933,916,936,934,920,937,936,921,938,937,922,941,938,928,1093,941,1009,1018,1011,1011,1020,1010,1010,1019,1012,1012,1056,1013,1013,1058,1014,1014,1059,1015,1015,1060,1016,1016,1062,1017,1017,1063,1033,1009,901,1018,1011,1018,1020,1010,1020,1019,1012,1019,1056,1013,1056,1058,1014,1058,1057,1014,1057,1059,1015,1059,1060,1016,1060,1062,1017,1062,1063,1033,1063,1064,1033,1064,1035,1035,1065,1036,1036,1066,1038,1038,1068,1039,1042,1072,1043,1039,1069,1041,1041,1071,1042,1043,1054,1044,1044,1055,1115,1036,1065,1067,1036,1067,1066,1038,1066,1068,1039,1068,1069,1035,1064,1065,1041,1069,1071,1042,1071,1072,1043,1072,1054,1044,1054,1055,1115,1055,1131,1061,1062,1060,1070,1071,1069,928,1073,1093,1073,1074,1094,1074,1075,1095,1075,1079,1098,1079,1082,1099,1082,1085,1101,1085,1087,1102,1089,1103,1090,1089,1120,1138,1087,1090,1104,1073,1094,1093,1074,1095,1094,1075,1098,1095,1079,1099,1098,1082,1101,1099,1085,1102,1101,1087,1104,1102,1089,1138,1103,1090,1103,1104,1115,1131,1116,1119,1116,1132,1118,1136,1122,1118,1117,1135,1119,1137,1117,1120,1121,1139,1121,1122,1140,1119,1132,1137,1116,1133,1132,1116,1131,1133,1117,1137,1135,1118,1135,1136,1120,1139,1138,1121,1140,1139,1122,1136,1140,2088,2083,2127,2084,2128,2083,2086,2129,2087,2086,2088,2132,2089,2090,2135,2084,2089,2134,2090,2091,2093,2091,2092,2094,2092,2148,2162,2083,2128,2127,2086,2132,2129,2088,2127,2132,2087,2129,2130,2084,2134,2133,2089,2135,2134,2090,2093,2135,2084,2133,2128,2091,2094,2093,2092,2162,2094,2115,2136,2116,2115,2087,2130,2116,2138,2117,2117,2139,2118,2118,2140,2119,2120,2143,2121,2119,2142,2120,2121,2124,2122,2122,2125,2123,2123,2126,2438,2116,2136,2137,2116,2137,2138,2117,2138,2139,2118,2139,2140,2119,2140,2142,2115,2130,2136,2120,2142,2143,2121,2143,2124,2122,2124,2125,2123,2125,2126,2131,2132,2127,2141,2142,2140,2148,2149,2163,2149,2150,2166,2150,2151,2167,2151,2152,2168,2152,2155,2169,2155,2156,2170,2156,2158,2171,2149,2165,2163,2149,2166,2165,2148,2163,2162,2150,2167,2166,2151,2168,2167,2152,2169,2168,2155,2170,2169,2156,2171,2170,2158,2184,2203,2184,2186,2204,2186,2188,2205,2188,2190,2206,2190,2192,2207,2195,2198,2210,2192,2195,2209,2198,2199,2211,2199,2200,2212,2158,2203,2171,2184,2204,2203,2186,2205,2204,2188,2206,2205,2190,2207,2206,2192,2209,2207,2195,2210,2209,2198,2211,2210,2200,2502,2212,2199,2212,2211,2438,2453,2439,2439,2454,2440,2440,2455,2443,2443,2457,2444,2444,2458,2447,2447,2459,2448,2448,2460,2478,2438,2451,2453,2439,2453,2454,2440,2454,2455,2438,2126,2451,2443,2455,2457,2444,2457,2458,2447,2458,2459,2448,2459,2460,2478,2460,2499,2475,2496,2485,2476,2477,2498,2476,2497,2475,2478,2499,2479,2479,2500,2477,2200,2485,2502,2477,2500,2498,2476,2498,2497,2475,2497,2496,2479,2499,2500,2485,2496,2502,1797,1730,1745,1730,1731,1747,1731,2241,2275,1797,1745,1866,1730,1747,1746,1730,1746,1745,1731,2275,1747,1795,1790,1864,1789,1863,1790,1793,1803,1794,1793,1795,1804,1796,1865,1789,1796,1797,1866,1794,1802,1798,1799,1808,1800,1799,1798,1807,1800,1809,1801,1801,1810,1824,1789,1865,1863,1790,1863,1864,1794,1803,1802,1795,1864,1804,1793,1804,1803,1796,1866,1865,1798,1805,1807,1799,1807,1808,1798,1802,1805,1800,1808,1809,1801,1809,1810,1824,1848,1826,1826,1849,1828,1828,1850,1830,1830,1851,1831,1831,1852,1833,1833,1853,1838,1838,1856,1839,1839,1857,1840,1840,1858,1841,1841,1859,2349,1824,1810,1848,1826,1848,1849,1828,1849,1850,1830,1850,1851,1831,1851,1852,1833,1852,1853,1838,1853,1856,1839,1856,1857,1840,1857,1858,1841,1858,1859,2349,1859,2373,1862,1863,1865,2241,2242,2276,2242,2243,2277,2243,2310,2398,2242,2277,2276,2243,2398,2277,2241,2276,2275,2278,2277,2398,2310,2311,2399,2312,2314,2402,2311,2312,2401,2314,2316,2325,2316,2318,2327,2318,2319,2326,2319,2321,2328,2321,2322,2331,2322,2323,2332,2323,2324,2333,2310,2399,2398,2311,2400,2399,2311,2401,2400,2312,2402,2401,2314,2325,2402,2316,2327,2325,2318,2326,2327,2321,2329,2328,2321,2331,2329,2322,2332,2331,2319,2328,2326,2323,2333,2332,2324,2368,2333,2341,2368,2324,2341,2342,2369,2342,2346,2372,2344,2370,2346,2344,2345,2371,2349,2373,2350,2350,2374,2351,2362,2352,2376,2351,2375,2353,2353,2377,2352,2345,2362,2382,2341,2369,2368,2342,2372,2369,2346,2370,2372,2345,2382,2371,2344,2371,2370,2350,2373,2374,2351,2374,2375,2352,2377,2376,2353,2375,2377,2362,2376,2382,25,24,26,39,26,24,29,28,26,29,304,28,29,26,39,38,24,32,37,32,31,36,33,34,35,31,33,37,31,35,35,33,36,39,24,38,37,38,32,68,34,66,69,66,67,36,34,68,68,66,69,69,67,72,72,67,70,72,70,73,73,70,71,73,71,76,76,71,74,76,74,77,77,74,75,77,75,78,78,75,79,78,79,373,373,79,80,305,303,302,305,306,303,304,302,28,304,305,302,307,308,311,309,311,308,306,308,303,306,309,308,309,312,311,312,313,311,312,314,313,314,315,313,314,316,315,316,317,315,316,318,317,318,319,317,318,320,319,320,345,319,346,347,345,320,346,345,346,348,347,348,350,347,348,349,350,349,352,351,349,351,350,352,357,351,352,353,357,353,358,357,353,354,358,354,355,359,354,359,358,355,360,359,355,356,360,373,80,374,374,80,385,374,385,375,375,385,386,375,386,376,380,395,381,410,381,396,376,386,387,376,387,377,377,387,388,377,388,378,378,388,393,378,393,379,379,393,394,379,394,380,380,394,395,381,395,396,407,408,420,410,396,428,410,428,411,409,411,412,411,428,412,414,409,416,414,415,413,414,416,415,408,413,421,408,421,420,413,415,421,409,412,416,356,405,417,356,417,360,405,406,418,405,418,417,406,407,419,406,419,418,407,420,419,152,141,142,144,143,141,144,158,143,152,144,141,146,148,149,153,146,149,154,149,150,154,150,645,645,150,638,151,142,146,152,142,151,151,146,153,153,149,154,159,156,155,157,160,156,157,156,159,158,155,143,158,159,155,161,132,160,157,161,160,161,162,132,162,177,132,184,177,162,184,178,177,184,185,178,185,179,178,185,186,179,186,180,179,186,187,180,187,188,180,187,189,188,189,191,188,189,190,191,190,193,191,190,192,193,192,195,193,192,194,195,194,256,195,194,196,256,196,257,256,196,197,257,197,258,257,197,198,258,198,259,258,198,260,259,260,261,262,261,760,763,260,262,259,261,763,262,645,638,646,646,638,639,647,639,641,642,644,641,648,641,644,646,639,647,647,641,648,649,644,652,648,644,649,654,652,653,649,652,654,654,653,656,656,653,655,656,655,657,657,655,658,657,658,659,659,658,660,659,660,661,661,660,662,661,662,663,663,662,687,663,687,694,694,687,718,694,718,695,695,718,719,695,719,696,696,719,720,697,696,720,697,720,721,697,721,701,701,703,702,701,721,703,700,702,704,700,704,708,702,703,704,705,700,708,705,707,706,705,708,707,706,771,699,706,707,771,760,761,764,761,762,765,760,764,763,761,765,764,762,698,766,762,766,765,698,699,770,698,770,766,699,771,770,885,881,882,895,882,888,887,884,883,1009,884,887,886,883,881,886,881,885,895,885,882,886,887,883,893,889,891,890,888,889,895,888,890,890,889,893,894,891,892,915,892,913,893,891,894,894,892,915,916,913,914,915,913,916,916,914,920,920,914,917,920,917,921,921,917,919,921,919,922,922,919,923,923,926,927,922,923,928,928,923,927,928,927,1073,1073,927,929,1010,995,994,1012,996,995,1012,1013,996,1013,1004,996,1013,1014,1004,1014,1005,1004,1014,1015,1005,1015,1007,1005,1015,1016,1007,1016,1008,1007,1009,993,884,1009,1011,993,1011,994,993,1011,1010,994,1010,1012,995,1016,1017,1008,1017,1023,1008,1017,1033,1023,1033,1034,1023,1033,1035,1034,1035,1037,1034,1035,1036,1037,1036,1040,1037,1036,1038,1040,1038,1046,1040,1038,1039,1046,1039,1050,1046,1039,1041,1050,1041,1042,1051,1041,1051,1050,1042,1052,1051,1042,1043,1052,1043,1044,1053,1043,1053,1052,1044,1115,1128,1044,1128,1053,1073,929,1074,1074,929,1076,1074,1076,1075,1075,1076,1078,1075,1078,1079,1079,1078,1080,1081,1084,1080,1079,1080,1082,1082,1080,1084,1082,1084,1085,1085,1084,1086,1085,1086,1087,1087,1088,1090,1087,1086,1088,1089,1090,1091,1090,1088,1091,1089,1091,1092,1089,1092,1120,1119,1129,1116,1118,1126,1117,1119,1117,1130,1119,1130,1129,1117,1126,1130,1120,1124,1121,1121,1124,1123,1121,1123,1122,1120,1092,1124,1118,1122,1125,1118,1125,1126,1122,1123,1125,1115,1116,1127,1115,1127,1128,1116,1129,1127,2090,2077,2078,2091,2078,2079,2090,2078,2091,2092,2079,2080,2091,2079,2092,2148,2080,2144,2092,2080,2148,2088,2085,2081,2084,2082,2075,2089,2075,2077,2084,2075,2089,2083,2081,2082,2084,2083,2082,2088,2081,2083,2086,2068,2085,2086,2085,2088,2086,2087,2068,2087,2103,2068,2089,2077,2090,2115,2104,2103,2116,2105,2104,2116,2117,2105,2117,2106,2105,2117,2118,2106,2118,2111,2106,2118,2119,2111,2119,2112,2111,2119,2120,2112,2120,2113,2112,2115,2103,2087,2115,2116,2104,2120,2121,2113,2121,2114,2113,2121,2122,2114,2122,2436,2114,2122,2123,2436,2148,2144,2149,2149,2144,2145,2150,2145,2146,2149,2145,2150,2150,2146,2151,2151,2146,2147,2151,2147,2152,2152,2147,2153,2155,2153,2154,2152,2153,2155,2155,2154,2156,2156,2154,2157,2156,2157,2158,2158,2159,2184,2158,2157,2159,2184,2159,2185,2184,2185,2186,2186,2185,2187,2186,2187,2188,2188,2187,2189,2188,2189,2190,2190,2189,2191,2190,2191,2192,2192,2191,2193,2192,2193,2195,2195,2196,2198,2198,2196,2201,2195,2193,2196,2197,2196,2193,2199,2202,2200,2200,2202,2486,2198,2201,2199,2199,2201,2202,2123,2437,2436,2123,2438,2437,2438,2441,2437,2438,2439,2441,2439,2442,2441,2439,2440,2442,2440,2445,2442,2440,2443,2445,2443,2446,2445,2443,2444,2446,2444,2449,2446,2444,2447,2449,2447,2448,2450,2448,2478,2480,2447,2450,2449,2448,2480,2450,2476,2482,2477,2476,2475,2491,2478,2479,2481,2479,2477,2483,2479,2483,2481,2478,2481,2480,2477,2482,2483,2476,2491,2482,2475,2485,2488,2200,2486,2485,2485,2486,2488,2475,2488,2491,2489,2491,2488,1796,1723,1724,1797,1724,1727,1796,1724,1797,1730,1727,1728,1797,1727,1730,1731,1728,1729,2241,1729,2239,1730,1728,1731,1731,1729,2241,1789,1788,1723,1796,1789,1723,1790,1787,1788,1789,1790,1788,1795,1787,1790,1793,1792,1791,1795,1791,1787,1793,1791,1795,1794,1780,1792,1793,1794,1792,1794,1798,1780,1798,1781,1780,1799,1781,1798,1799,1782,1781,1799,1800,1782,1800,1783,1782,1800,1801,1783,1801,1811,1783,1801,1824,1811,1824,1825,1811,1824,1826,1825,1826,1827,1825,1826,1828,1827,1828,1829,1827,1828,1830,1829,1830,1832,1829,1830,1831,1832,1831,1834,1832,1831,1833,1834,1833,1838,1835,1833,1835,1834,1838,1839,1842,1838,1842,1835,1839,1840,1845,1840,1841,1847,1839,1845,1842,1844,1842,1845,1840,1847,1845,1841,2354,1847,1841,2349,2354,2242,2239,2240,2243,2240,2244,2241,2239,2242,2242,2240,2243,2243,2244,2310,2310,2244,2245,2310,2245,2311,2311,2245,2246,2311,2246,2312,2312,2246,2247,2312,2247,2314,2314,2247,2313,2314,2313,2316,2316,2313,2315,2316,2315,2318,2318,2315,2317,2318,2317,2319,2319,2317,2320,2319,2320,2321,2321,2320,2334,2321,2334,2322,2322,2334,2335,2322,2335,2323,2323,2335,2336,2323,2336,2324,2324,2336,2337,2341,2324,2337,2341,2337,2385,2341,2385,2342,2342,2343,2346,2342,2385,2343,2344,2348,2345,2345,2348,2363,2344,2346,2347,2346,2343,2347,2344,2347,2348,2350,2351,2357,2351,2353,2360,2353,2352,2364,2353,2364,2360,2349,2355,2354,2349,2350,2355,2350,2357,2355,2351,2360,2357,2360,2358,2357,2362,2365,2352,2345,2363,2362,2362,2363,2365,2352,2365,2364]};function du(i){let e=Wi(i,{dist:790,yaw:2.5,pitch:.2,expo:1.75,ratio:1.15,tour:.22});if(!e)return!1;e.libre=!0;let t=new _t;t.setAttribute("position",new Xe(G1.v.map(a=>a/20),3)),t.setIndex(G1.t),t=Vo(t,.45),t.translate(0,0,-160),t.rotateX(-Math.PI/2);let n=new Ie(t,Kn({dir:[0,1,0],pas:.9,amp:.07,tache:.14},{color:13617342,roughness:.34})),s=new rt;s.rotation.z=.75,s.add(n),e.g.add(s);let r=new Ln(16773340,.9);return r.position.set(60,120,90),e.scene.add(r),window.__a=e,!0}var Br=new D;function pn(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Br.copy(e),Br[n]=0,Br.normalize();let c=.5*a/(a+o),h=1-Br.angleTo(i)/l;return Math.sign(Br[t])===1?h*c:o/(a+o)+c+c*(1-h)}var ti=class i extends en{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new D,c=new D,h=new D(e,t,n).divideScalar(2).subScalar(r),p=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,g=p.length/6,v=new D,m=.5/a;for(let f=0,y=0;f<p.length;f+=3,y+=2)switch(l.fromArray(p,f),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),p[f+0]=h.x*Math.sign(l.x)+c.x*r,p[f+1]=h.y*Math.sign(l.y)+c.y*r,p[f+2]=h.z*Math.sign(l.z)+c.z*r,d[f+0]=c.x,d[f+1]=c.y,d[f+2]=c.z,Math.floor(f/g)){case 0:v.set(1,0,0),u[y+0]=pn(v,c,"z","y",r,n),u[y+1]=1-pn(v,c,"y","z",r,t);break;case 1:v.set(-1,0,0),u[y+0]=1-pn(v,c,"z","y",r,n),u[y+1]=1-pn(v,c,"y","z",r,t);break;case 2:v.set(0,1,0),u[y+0]=1-pn(v,c,"x","z",r,e),u[y+1]=pn(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),u[y+0]=1-pn(v,c,"x","z",r,e),u[y+1]=1-pn(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),u[y+0]=1-pn(v,c,"x","y",r,e),u[y+1]=1-pn(v,c,"y","x",r,t);break;case 5:v.set(0,0,-1),u[y+0]=pn(v,c,"x","y",r,e),u[y+1]=1-pn(v,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var fu=[[[190.5,274.7],[116.6,381.3],[186.3,431.9],[181.6,440.8],[177.2,449.9],[172.8,460.1],[169.2,469.6],[165.6,480.1],[162.8,489.8],[160.1,500.6],[158.1,510.4],[156.3,521.4],[155.1,531.4],[154.2,542.5],[68.7,542.5],[62.5,675.5],[150,675.5],[149.9,685.6],[150.3,695.7],[151.1,705.7],[152.3,715.8],[154,725.7],[156.3,736.6],[158.9,746.3],[161.9,756],[165.3,765.5],[169.1,774.8],[173.4,784],[178.5,793.8],[107.1,832.6],[170.3,951],[237.4,912.2],[264.8,944.7],[363.4,854.4],[370.2,860.4],[377.4,865.8],[385,870.6],[394,875.2],[402.3,878.6],[410.9,881.3],[419.8,883.3],[429.7,884.6],[438.7,885],[447.8,884.7],[457.7,883.5],[466.6,881.6],[475.2,879],[483.6,875.6],[492.6,871.1],[500.3,866.4],[507.6,861],[515.1,854.4],[521.3,847.9],[527,840.8],[532.1,833.4],[537,824.6],[540.6,816.3],[543.6,807.8],[545.9,799.1],[547.6,789.2],[548.3,780.2],[548.3,771.1],[547.4,761.1],[545.8,752.2],[543.5,743.5],[540.5,735],[536.3,725.9],[531.8,718],[526.7,710.6],[520.3,702.8],[611.9,613.8],[541.8,546.8],[534.3,551.8],[526.4,556.3],[517.3,560.5],[508.9,563.6],[500.2,566.1],[490.4,568.1],[481.4,569.2],[471.4,569.6],[462.4,569.3],[453.4,568.3],[443.5,566.5],[434.8,564.1],[426.3,561],[417.2,557],[409.2,552.6],[400.8,547.1],[393.7,541.6],[387,535.6],[380.1,528.3],[374.4,521.3],[369.2,513.9],[364.2,505.2],[360.3,497.1],[356.6,487.7],[354.1,479.1],[352.1,470.3],[350.7,460.3],[350.2,451.3],[350.3,442.3],[351.3,432.3],[352.8,423.4],[355.4,413.7],[358.3,405.2],[361.8,396.9],[366.5,388],[371.3,380.4],[377.3,372.3],[285.4,286],[257.5,318.9]],[[293.9,962.2],[332,1000.3],[290.2,1064.6],[389.1,1140],[436.4,1073.7],[445.1,1079],[453.9,1083.9],[463,1088.5],[473.1,1093.1],[482.5,1096.8],[492.1,1100.2],[501.8,1103.2],[512.5,1106],[522.4,1108.1],[532.4,1109.8],[543.5,1111.3],[536.7,1195.1],[664.1,1206],[669.2,1120],[678.3,1120.8],[688.4,1121.2],[698.5,1121],[708.5,1120.4],[718.6,1119.3],[728.5,1117.6],[738.4,1115.4],[748.2,1112.8],[757.7,1109.6],[767.2,1106],[776.4,1101.9],[814.5,1183.7],[926.7,1132.2],[890.6,1045.8],[923.1,1028.7],[641.4,681.4],[558.9,747.6],[563.6,755.3],[567.6,763.4],[571.3,772.7],[573.9,781.4],[575.8,790.2],[577,800.1],[577.3,809.2],[577,818.2],[575.7,828.1],[573.7,836.9],[570.7,846.5],[567.3,854.9],[563.2,862.9],[557.9,871.4],[552.5,878.7],[546.6,885.4],[539.3,892.4],[532.3,898],[523.9,903.6],[516,907.9],[507.8,911.6],[498.3,914.9],[489.6,917.1],[480.7,918.7],[470.7,919.5],[461.6,919.4],[451.7,918.5],[442.8,916.9],[434,914.6],[424.6,911.3],[416.4,907.5],[408.5,903.1],[400.2,897.4],[393.2,891.7],[386,884.8]],[[967.6,161.1],[862.8,96.8],[808.2,185.2],[799.3,180.2],[790.3,175.7],[780,171.1],[770.6,167.4],[760,163.8],[750.2,161],[740.3,158.6],[729.3,156.5],[719.2,155],[708.1,154],[709.1,59],[585.9,57.5],[581.3,148.6],[571.2,148.3],[561,148.4],[550.9,149.1],[539.8,150.5],[529.8,152.2],[519.8,154.5],[509.1,157.6],[499.5,160.9],[490.1,164.7],[479.9,169.4],[436,89.8],[326.9,149],[364,222.5],[322.4,255.8],[406.7,344.7],[400.4,351.2],[394.7,358.2],[389.1,366.6],[384.8,374.5],[381.2,382.8],[378.1,392.4],[376.2,401.2],[374.9,411.2],[374.6,420.2],[375.2,429.3],[376.7,439.2],[378.9,448],[381.9,456.5],[386.1,465.7],[390.6,473.5],[396.4,481.7],[402.3,488.5],[408.8,494.8],[416.7,501.1],[424.2,506.1],[433.1,510.8],[441.5,514.3],[450.1,517],[459.9,519.1],[468.9,520.1],[478,520.4],[488,519.7],[496.9,518.2],[506.6,515.7],[515.1,512.6],[523.3,508.8],[532,503.7],[539.3,498.4],[546.9,491.7],[627.1,574],[942.9,277.6],[917.8,248.9]],[[760.6,537],[648.4,634.5],[795.4,783.8],[801.2,776.9],[806.6,769.7],[812.1,761.3],[816.7,753.5],[821.2,744.5],[824.8,736.2],[827.9,727.7],[830.9,718.1],[833,709.3],[834.8,699.4],[835.9,690.5],[836.4,681.4],[836.5,671.4],[836.1,662.4],[835,652.4],[833.5,643.5],[831.5,634.7],[828.7,625],[825.7,616.5],[821.8,607.2],[817.8,599.1],[813.4,591.2],[808,582.8],[802.7,575.4],[796.3,567.7],[790.2,561],[783.7,554.7],[776.1,548.1],[768.9,542.6]],[[821.8,467.4],[775.9,506.2],[784.4,509.4],[792.6,513.1],[801.5,517.7],[809.3,522.3],[817.6,527.9],[824.7,533.4],[831.6,539.3],[838.8,546.2],[845,552.9],[851.3,560.6],[856.7,567.9],[861.6,575.5],[866.5,584.2],[870.5,592.3],[874.4,601.5],[877.4,610],[880,618.7],[882.3,628.4],[883.8,637.3],[884.9,647.3],[885.4,656.3],[885.3,666.4],[884.8,675.4],[883.7,684.3],[881.9,694.2],[879.8,703],[876.9,712.6],[873.8,721],[870.3,729.3],[865.8,738.3],[861.3,746.1],[855.7,754.5],[850.4,761.7],[844.6,768.7],[837.7,776],[831.2,782.2],[823.5,788.7],[816.3,794.1],[807.9,799.6],[862,839],[869.5,833.9],[876.7,828.4],[883.7,822.7],[890.4,816.6],[896.8,810.3],[903.7,803],[909.5,796.1],[915.1,789],[920.3,781.6],[925.2,774],[929.8,766.2],[934.5,757.4],[938.3,749.2],[941.9,740.9],[945,732.4],[947.8,723.8],[950.4,714.1],[952.4,705.3],[954,696.4],[955.2,687.5],[956.1,678.5],[956.5,669.5],[956.6,659.4],[956.2,650.4],[955.4,641.4],[954.3,632.5],[952.8,623.5],[950.6,613.7],[948.3,605],[945.6,596.4],[942.5,587.9],[939.1,579.5],[935.3,571.3],[930.7,562.4],[926.2,554.6],[921.3,547],[916.2,539.6],[910.7,532.4],[904.2,524.7],[898.1,518.1],[891.7,511.7],[885.1,505.6],[878.1,499.8],[871,494.3],[862.7,488.5],[855.1,483.7],[847.3,479.2],[839.3,475],[831.1,471.2]],[[994,355.9],[900.3,454.2],[906.5,460.7],[912.5,467.4],[918.4,474.3],[924,481.4],[929.4,488.6],[935.2,496.8],[940.2,504.4],[944.9,512],[949.4,519.9],[953.7,527.8],[957.7,535.9],[962,545],[965.5,553.3],[968.8,561.7],[971.8,570.2],[974.6,578.8],[977.2,587.4],[979.7,597.2],[981.7,606],[983.4,614.8],[984.9,623.7],[986.1,632.7],[987.1,641.6],[987.8,651.6],[988.2,660.7],[988.4,669.7],[988.3,678.7],[987.9,687.7],[987.1,697.7],[986.2,706.7],[984.9,715.7],[983.5,724.6],[981.7,733.4],[979.7,742.2],[977.2,752],[974.7,760.6],[971.9,769.2],[968.8,777.7],[965.5,786.1],[962,794.4],[957.8,803.5],[953.8,811.6],[949.5,819.6],[945,827.4],[940.2,835.1],[935.3,842.6],[929.5,850.8],[924.1,858],[918.5,865.1],[912.6,872],[906.6,878.7],[899.7,886],[1021.1,985],[1027.1,978.2],[1032.9,971.3],[1038.6,964.3],[1044.1,957.2],[1049.5,950],[1054.8,942.7],[1060.5,934.4],[1065.4,926.9],[1070.2,919.2],[1074.8,911.5],[1079.3,903.6],[1083.6,895.7],[1088.2,886.8],[1092.2,878.7],[1096,870.6],[1099.7,862.3],[1103.2,854],[1106.5,845.6],[1109.6,837.2],[1112.9,827.7],[1115.7,819.1],[1118.3,810.5],[1120.8,801.8],[1123.1,793.1],[1125.2,784.3],[1127.3,774.5],[1129,765.7],[1130.5,756.8],[1131.9,747.9],[1133.1,738.9],[1134.1,730],[1135,720],[1135.6,711],[1136.1,702],[1136.3,693],[1136.4,684],[1136.3,674.9],[1136.1,665.9],[1135.5,655.9],[1134.9,646.9],[1134,637.9],[1133,629],[1131.8,620],[1130.4,611.1],[1128.7,601.3],[1127,592.4],[1125,583.6],[1122.9,574.8],[1120.6,566.1],[1118.2,557.4],[1115.2,547.9],[1112.4,539.3],[1109.4,530.8],[1106.3,522.3],[1102.9,513.9],[1099.4,505.6],[1095.4,496.5],[1091.5,488.3],[1087.5,480.3],[1083.3,472.3],[1079,464.3],[1074.5,456.5],[1069.9,448.8],[1064.5,440.3],[1059.6,432.8],[1054.4,425.4],[1049.2,418],[1043.8,410.8],[1038.2,403.7],[1031.9,396],[1026,389.1],[1020,382.3],[1013.9,375.7],[1007.7,369.2],[1001.3,362.8]]];var Xi=.34,qi=34,ni=(i,e,t)=>Math.min(1,Math.max(0,(i-e)/(t-e))),Ls=i=>i*i*(3-2*i),$o=[{p:[3,4,5],a:.015,b:.33},{p:[0],a:.375,b:.51},{p:[1],a:.555,b:.68},{p:[2],a:.725,b:.84}],W3=2,Jt=(i,e=.6,t=0,n={})=>new cn({color:i,roughness:e,metalness:t,...n});function pu(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"));let s=new Ni(n);return s.anisotropy=8,s}function X3(i,e){let t=i.map(E=>E[0]),n=i.map(E=>E[1]),s=Math.min(...t),r=Math.max(...t),a=Math.min(...n),o=Math.max(...n),l=(s+r)/2,c=(a+o)/2,h=i.map(([E,F])=>[(E-l)*Xi,(c-F)*Xi]),p=new on(h.map(E=>new ie(...E))),d=e<3?745440:4016732,u={value:1},g={value:1e6},v=new gi(p,{depth:qi-1.2,bevelEnabled:!0,bevelSize:.6,bevelThickness:.6,bevelOffset:-.6,bevelSegments:2});v.translate(0,0,.6),v=Vo(v,.5);let m={pas:1.7,amp:.2,ech:u},f=b1(d,{...m,bal:g}),y=b1(d,m);y.side=St;let T=new Ie(v,[f,y]);T.castShadow=T.receiveShadow=!0;let x=new rt;x.add(T);let w=(r-s)*Xi+4,A=(o-a)*Xi+4,_=1024/Math.max(w,A),S=pu(Math.ceil(w*_),Math.ceil(A*_),E=>{let F=new Path2D;h.forEach(([z,B],ee)=>F[ee?"lineTo":"moveTo"]((z+w/2)*_,(A/2-B)*_)),F.closePath(),E.fillStyle="#000",E.fillRect(0,0,9e3,9e3),E.save(),E.clip(F),E.strokeStyle="#fff",E.lineWidth=1.1*_;for(let z=-600;z<600;z+=11)for(let B of[1,-1])E.beginPath(),E.moveTo(z*_,0),E.lineTo((z+B*A)*_,A*_),E.stroke();E.lineWidth=4.4*_,E.stroke(F),E.restore()}),I=new Ie(new ur(p),Jt(new He(d).multiplyScalar(.45),.75)),C=[],L=new Pn(w,A);I.receiveShadow=!0,x.add(I);for(let E=0;E<11;E++){let F=new Ie(L,Jt(new He(d).multiplyScalar(1-E*.05),.5,0,{alphaMap:S,alphaTest:.45}));F.receiveShadow=!0,C.push(F),x.add(F)}let O=[0];for(let E=0;E<h.length;E++){let F=h[E],z=h[(E+1)%h.length];O.push(O[E]+Math.hypot(z[0]-F[0],z[1]-F[1]))}let H=Math.max(...h.map(E=>Math.abs(E[0]+E[1])));return{P:x,q:h,per:O,W:(r-s)*Xi,fin:new D((l-600)*Xi,(630-c)*Xi,-qi/2),pose:new D,point(E){let F=E*O.at(-1),z=1;for(;O[z]<F;)z++;let B=h[z-1],ee=h[z%h.length],G=(F-O[z-1])/(O[z]-O[z-1]||1);return[B[0]+(ee[0]-B[0])*G,B[1]+(ee[1]-B[1])*G]},haut(E,F){if(x.visible=E>.05,!x.visible)return;let z=Math.max(.02,E/qi),B=F<1&&E>1.4;T.scale.z=z,u.value=z,g.value=B?F>0?-H+2*H*F:-1e6:1e6,I.visible=B,I.position.z=Math.max(.4,E-10),C.forEach((ee,G)=>{ee.position.z=E-.15-G*.9,ee.visible=B&&ee.position.z>.4})},amp:H}}function q3(){let i=new rt,e=pu(1024,1024,l=>{l.fillStyle="#4a4d50",l.fillRect(0,0,1024,1024);let c=l.getImageData(0,0,1024,1024);for(let h=0;h<c.data.length;h+=4){let p=(Math.random()-.5)*26;for(let d=0;d<3;d++)c.data[h+d]+=p}l.putImageData(c,0,0);for(let h=0;h<=25;h++){l.strokeStyle=h%5?"rgba(190,195,200,.16)":"rgba(205,210,215,.4)",l.lineWidth=h%5?1.5:2.2;let p=12+h*40;l.beginPath(),l.moveTo(p,12),l.lineTo(p,1012),l.moveTo(12,p),l.lineTo(1012,p),l.stroke()}});e.colorSpace=Ht;let t=new on,n=6,s=128;t.moveTo(-s+n,-s),t.lineTo(-58,-s),t.lineTo(-48,-s-11),t.lineTo(48,-s-11),t.lineTo(58,-s),t.lineTo(s-n,-s),t.quadraticCurveTo(s,-s,s,-s+n),t.lineTo(s,s-n),t.quadraticCurveTo(s,s,s-n,s),t.lineTo(-s+n,s),t.quadraticCurveTo(-s,s,-s,s-n),t.lineTo(-s,-s+n),t.quadraticCurveTo(-s,-s,-s+n,-s);let r=new Ie(new gi(t,{depth:.9,bevelEnabled:!1}),[Jt(16777215,.82,.1,{map:e}),Jt(9277588,.4,.9)]);e.repeat.set(1/256,1/256),e.offset.set(.5,.5),e.wrapS=e.wrapT=cs,r.position.z=-.9,r.receiveShadow=!0,i.add(r);let a=new Ie(new ti(262,262,7,3,2),Jt(1710877,.55,.3));a.position.z=-4.6,a.receiveShadow=a.castShadow=!0,i.add(a);let o=new Ie(new ti(236,200,9,3,2),Jt(2829616,.5,.6));return o.position.z=-13,i.add(o),i}function Y3(){let i=new rt,e=new rt,t=new rt,n=Jt(1513498,.32,.25),s=Kn({dir:[0,0,1],pas:.5},{roughness:.2}),r=Jt(1908256,.48,.1),a=Jt(9409689,.42,.25),o=(T,x,w,A)=>{let _=new Mn(T,T,x,28);A==="x"&&_.rotateZ(Math.PI/2),A==="z"&&_.rotateX(Math.PI/2);let S=new Ie(_,w);return S.castShadow=!0,S};for(let T of[-11,11]){let x=o(4,322,n,"x");x.position.set(0,38,T),t.add(x)}for(let T of[-166,166]){let x=new Ie(new ti(24,26,44,4,3),r);x.position.set(T,38,0),x.castShadow=!0,t.add(x);let w=o(4,1300,s,"z");w.position.set(T,38,-250),i.add(w)}let l=Kn({dir:[0,1,0],pas:.4},{color:13081162,roughness:.25}),c=new Ie(new _i([[0,0],[.6,0],[2.6,3.2],[2.6,4],[4.2,4],[4.2,7],[2.6,7],[2.6,9]].map(T=>new ie(...T)),32),l);e.add(c);let h=new Ie(new ti(17,9,15,4,2),Jt(2303014,.7));h.position.y=11,e.add(h);let p=o(6,12,Jt(11449014,.35,.9));p.position.y=20,e.add(p);let d=new Ie(new ti(46,46,40,5,5),a);d.position.y=44,d.castShadow=!0,e.add(d);let u=new Ie(new ti(40,12,34,4,3),r);u.position.y=21,u.castShadow=!0,e.add(u);let g=new Ie(new fr(14,1.4,12,48),r);g.position.set(0,46,20.2),e.add(g);let v=new Ie(new In(14,48),Jt(723981,.8));v.position.set(0,46,20.1),e.add(v);let m=new rt;m.position.set(0,46,20.6);for(let T=0;T<7;T++){let x=new Ie(new Pn(4.4,9),Jt(3422010,.5,.1,{side:St})),w=new rt;x.position.y=8.4,x.rotation.y=.6,w.rotation.z=T*Math.PI*2/7,w.add(x),m.add(w)}let f=o(4,1.4,r,"z");m.add(f),e.add(m);let y=new Ie(new Fi(new pi([[0,66,-4],[2,86,-8],[22,112,-30],[60,130,-62],[120,230,-110],[190,420,-170]].map(T=>new D(...T))),80,2,12),Jt(15330800,.25,0,{transparent:!0,opacity:.75}));e.add(y),t.add(e),i.add(t);let M=new Set;i.traverse(T=>T.material&&M.add(T.material));let N=[...M].map(T=>[T,T.opacity,T.transparent]);return{g:i,fondu(T){i.visible=T>0;for(let[x,w,A]of N)x.opacity=w*T,x.transparent!==(A||T<1)&&(x.transparent=A||T<1,x.needsUpdate=!0)},va(T,x){t.position.z=x,e.position.x=T},hel:m}}function mu(i){let e=Wi(i,{fov:26,dist:910,yaw:-.5,pitch:.55,clair:!0,expo:1,ratio:1.02,tour:0});if(!e)return!1;e.libre=!0;let t=fu.map(X3),n=q3(),s=Y3(),r=new Qt().setFromAxisAngle(new D(1,0,0),-Math.PI/2),a=new Qt;n.quaternion.copy(r),e.g.add(n,s.g),t.forEach(x=>e.g.add(x.P));{let x=$o[0].p,w=x.reduce((S,I)=>S+t[I].W,0),A=(236-w)/2,_=-118;for(let S of x)t[S].pose.x=_+t[S].W/2,_+=t[S].W+A}let o=new Ln(16777215,2.3);o.position.set(-190,420,300),e.scene.add(o),o.castShadow=!0,e.R.shadowMap.enabled=!0,e.R.shadowMap.type=Oi,Object.assign(o.shadow.camera,{left:-270,right:270,top:270,bottom:-270,near:50,far:1100}),o.shadow.mapSize.set(2048,2048),o.shadow.bias=-8e-4,o.shadow.normalBias=.5,o.shadow.radius=4;let l=i.closest("figure"),c=document.createElement("div");c.className="imp",c.innerHTML=`<p></p><input type="range" min="0" max="1000" aria-label="Avancement de l'impression"><button type="button">Rejouer l'impression</button>`,i.after(c);let[h,p,d]=c.children;h.style.gridColumn="1/-1";d.style.gridRow="auto";let u=Ti||Ps()?1:0,g=u<1,v=0,m=-1,f=()=>{if(u===m)return;m=u;let x=$o.findIndex(F=>u<F.b+.02);x<0&&(x=3);let w=$o[x],A=qi*ni(u,w.a,w.b-.02),_=ni(u,w.b-.02,w.b),S=8,I=Ls(ni(u,.85,.9)),C=Ls(ni(u,w.b+.002,w.b+.02))*(x<3?1:0)+(x?1-Ls(ni(u,w.a-.024,w.a-.004)):0),L=S-A-34*C-520*I;n.position.y=L,s.g.position.y=S+420*I,n.visible=I<.999,s.fondu(1-ni(u,.842,.86)),$o.forEach((F,z)=>F.p.forEach((B,ee)=>{let G=t[B],Z=z<x||u>=F.b,Q=z===x&&!Z;G.haut(Z?qi:Q?A:0,Z?1:_);let xe=Ls(ni(u,F.b+.003,F.b+.033)),Te=Ls(ni(u,B===2?.862:.892+B*.01,B===2?.91:.935+B*.01));if(G.P.position.set(G.pose.x,L,0),G.P.quaternion.copy(r),Z&&z<3&&(G.P.position.y=L+Math.min(1,xe*3)*45,G.P.position.z=xe*xe*640,xe>=1&&Te<=0&&(G.P.visible=!1)),Te>0){let q=z<3?G.fin.clone().multiplyScalar(3.4).setZ(60):new D(G.pose.x,S-qi,0);G.P.position.lerpVectors(q,G.fin,Te),G.P.position.z+=Math.sin(Te*Math.PI)*70,G.P.quaternion.slerpQuaternions(r,a,Te)}else z===3&&Z&&(G.P.position.y=S-qi)}));let O=0,H=-100,E=w.p;if(u>w.a&&u<w.b-.02){let F=ni(u,w.a,w.b-.02)*(E.length>1?4:W3)*E.length,z=t[E[Math.floor(F)%E.length]],B=z.point(F%1);O=B[0]+z.pose.x,H=-B[1]}else if(_>0&&_<1){let F=Math.sin(_*40)*.42,z=t[E[Math.min(E.length-1,Math.floor(_*E.length))]],B=(-1+2*(_*E.length%1))*z.amp*.5;O=z.pose.x+B+F*z.W,H=-(B-F*z.W)}y=[Math.max(-122,Math.min(122,O)),Math.max(-122,Math.min(122,H))],h.textContent=u<.35?"Pi\xE8ces grises : 18 h 23 et 769 g":u<.85?"Impression des pi\xE8ces bleues":u<.985?"Assemblage des six pi\xE8ces":"Logo termin\xE9 : tournez-le",p.value=Math.round(u*1e3)},y=[0,-100],T=[0,-100];return e.avant=x=>{g&&(u=Math.min(1,u+x/8),u>=1&&(g=!1)),f();let w=1-Math.exp(-x*28);T=T.map((_,S)=>_+(y[S]-_)*w),s.va(...T),s.hel.rotation.z-=x*22;let A=Ls(ni(u,.86,.97));e.zoom=1.04-.2*A;let _=u<.985;if(_!==e.fige){e.fige=_;let S=e.R.domElement.style;S.cursor=_?"default":"",S.touchAction=_?"auto":""}if(_&&(e.touche=e.pris=!1),!e.touche){A>=1&&!Ti&&(v+=x);let S=-.5+.1*A+(A>=1?.38*Math.sin(v*.5):0),I=1-Math.exp(-x*9),C=Math.PI*2;e.yaw-=Math.round((e.yaw-S)/C)*C,e.yaw+=(S-e.yaw)*I,e.pitch+=(.58-.36*A-e.pitch)*I}},curs(p,()=>{g=!1},x=>{u=x},()=>{g=u<1}),d.addEventListener("click",()=>{u=0,v=0,g=!0,e.touche=!1}),i.__t=(x,w)=>{g=!!w,u=x},i.__v=e,!0}var Ds=i=>document.getElementById(i),Z3={logo:mu,arbre:du,appui:uu};Ds("scene")&&hu(Ds("scene"),{curseur:Ds("usinage"),etape:Ds("etape"),bouton:Ds("rejouer")})&&Ds("accueil").classList.add("trois");var gu=new IntersectionObserver(i=>i.forEach(e=>{e.isIntersecting&&(gu.unobserve(e.target),Z3[e.target.dataset.piece](e.target)&&e.target.classList.add("ok"))}),{rootMargin:"500px"});document.querySelectorAll("[data-piece]").forEach(i=>gu.observe(i));})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
