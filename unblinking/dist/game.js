var Ad=0,fh=1,Rd=2;var oa=1,Cd=2,ur=3,yn=0,ni=1,Xe=2,Is=0,dr=1,Oi=2,ph=3,mh=4,Id=5;var Ps=100,Pd=101,Ld=102,Dd=103,Nd=104,kd=200,Ud=201,Fd=202,Od=203,gh=204,xh=205,zd=206,Bd=207,Hd=208,Gd=209,Vd=210,Wd=211,qd=212,Xd=213,Yd=214,fo=0,po=1,mo=2,ir=3,go=4,xo=5,yo=6,vo=7,yh=0,$d=1,Zd=2,vn=0,vh=1,_h=2,bh=3,wh=4,Mh=5,Sh=6,Th=7;var Eh=300,Bn=301,ns=302,la=303,ca=304,nr=1e3,fn=1001,_o=1002,De=1003,jo=1004;var Ah=1005;var ei=1006,Kd=1007;var tn=1008;var Ai=1009,Rh=1010,Ch=1011,fr=1012,tl=1013,en=1014,Ri=1015,nn=1016,el=1017,il=1018,Ls=1020,Ih=35902,Ph=35899,Lh=1021,Dh=1022,sn=1023,mn=1026,_n=1027,nl=1028,sl=1029,ss=1030,rl=1031;var al=1033,ha=33776,ua=33777,da=33778,fa=33779,ol=35840,ll=35841,cl=35842,hl=35843,ul=36196,dl=37492,fl=37496,pl=37488,ml=37489,pa=37490,gl=37491,xl=37808,yl=37809,vl=37810,_l=37811,bl=37812,wl=37813,Ml=37814,Sl=37815,Tl=37816,El=37817,Al=37818,Rl=37819,Cl=37820,Il=37821,Pl=36492,Ll=36494,Dl=36495,Nl=36283,kl=36284,ma=36285,Ul=36286;var Br=2300,bo=2301,ho=2302,ah=2303,oh=2400,lh=2401,ch=2402;var Jd=3200;var Nh=0,Qd=1,Hn="",He="srgb",ws="srgb-linear",Hr="linear",me="srgb";var uo=7680;var jd=519,tf=512,ef=513,nf=514,kh=515,sf=516,rf=517,Uh=518,Fh=519,af=35044,Ds=35048;var Oh="300 es",ki=2e3,Gr=2001;function Qp(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var jp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(jp.Float16Array=Float16Array);function t0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Vr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function of(){let s=Vr("canvas");return s.style.display="block",s}var $u={},sr=null;function zh(...s){let t="THREE."+s.shift();sr?sr("log",t,...s):console.log(t,...s)}function lf(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function kt(...s){s=lf(s);let t="THREE."+s.shift();if(sr)sr("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function zt(...s){s=lf(s);let t="THREE."+s.shift();if(sr)sr("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function pn(...s){let t=s.join(" ");t in $u||($u[t]=!0,kt(...s))}function cf(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var hf={[fo]:fo,[mo]:yo,[go]:go,[ir]:xo,[po]:po,[yo]:mo,[vo]:vo,[xo]:ir},gn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}},ai=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Dc=Math.PI/180,wo=180/Math.PI;function ga(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ai[s&255]+ai[s>>8&255]+ai[s>>16&255]+ai[s>>24&255]+"-"+ai[t&255]+ai[t>>8&255]+"-"+ai[t>>16&15|64]+ai[t>>24&255]+"-"+ai[e&63|128]+ai[e>>8&255]+"-"+ai[e>>16&255]+ai[e>>24&255]+ai[i&255]+ai[i>>8&255]+ai[i>>16&255]+ai[i>>24&255]).toLowerCase()}function te(s,t,e){return Math.max(t,Math.min(e,s))}function e0(s,t){return(s%t+t)%t}function Nc(s,t,e){return(1-e)*s+e*t}function Fl(s){return Math.pow(2,Math.floor(Math.log2(s)))}function Bh(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function i0(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Bh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function n0(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Bh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var _t=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(te(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qt=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],d=r[a+0],f=r[a+1],p=r[a+2],y=r[a+3];if(u!==y||l!==d||c!==f||h!==p){let m=l*d+c*f+h*p+u*y;m<0&&(d=-d,f=-f,p=-p,y=-y,m=-m);let x=1-o;if(m<.9995){let v=Math.acos(m),E=Math.sin(v);x=Math.sin(x*v)/E,o=Math.sin(o*v)/E,l=l*x+d*o,c=c*x+f*o,h=h*x+p*o,u=u*x+y*o}else{l=l*x+d*o,c=c*x+f*o,h=h*x+p*o,u=u*x+y*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,r,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+h*u+l*f-c*d,t[e+1]=l*p+h*d+c*u-o*f,t[e+2]=c*p+h*f+o*d-l*u,t[e+3]=h*p-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),u=o(r/2),d=l(i/2),f=l(n/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:kt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-n)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-n)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(te(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+n*c-r*l,this._y=n*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Zu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Zu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*n-o*i),h=2*(o*e-r*n),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=n+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return kc.copy(this).projectOnVector(t),this.sub(kc)}reflect(t){return this.sub(kc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(te(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},kc=new N,Zu=new Qt,Gt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,n,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c)}set(t,e,i,n,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],p=i[8],y=n[0],m=n[3],x=n[6],v=n[1],E=n[4],_=n[7],M=n[2],w=n[5],g=n[8];return r[0]=a*y+o*v+l*M,r[3]=a*m+o*E+l*w,r[6]=a*x+o*_+l*g,r[1]=c*y+h*v+u*M,r[4]=c*m+h*E+u*w,r[7]=c*x+h*_+u*g,r[2]=d*y+f*v+p*M,r[5]=d*m+f*E+p*w,r[8]=d*x+f*_+p*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+n*r*c-n*a*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,p=e*u+i*d+n*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return t[0]=u*y,t[1]=(n*c-h*i)*y,t[2]=(o*i-n*a)*y,t[3]=d*y,t[4]=(h*e-n*l)*y,t[5]=(n*r-o*e)*y,t[6]=f*y,t[7]=(i*l-c*e)*y,t[8]=(a*e-i*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-n*c,n*l,-n*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return pn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Uc.makeScale(t,e)),this}rotate(t){return pn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Uc.makeRotation(-t)),this}translate(t,e){return pn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Uc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Uc=new Gt,Ku=new Gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ju=new Gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function s0(){let s={enabled:!0,workingColorSpace:ws,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===me&&(n.r=Un(n.r),n.g=Un(n.g),n.b=Un(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===me&&(n.r=er(n.r),n.g=er(n.g),n.b=er(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Hn?Hr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[ws]:{primaries:t,whitePoint:i,transfer:Hr,toXYZ:Ku,fromXYZ:Ju,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:He},outputColorSpaceConfig:{drawingBufferColorSpace:He}},[He]:{primaries:t,whitePoint:i,transfer:me,toXYZ:Ku,fromXYZ:Ju,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:He}}}),s}var ae=s0();function Un(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function er(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Hs,Mo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Hs===void 0&&(Hs=Vr("canvas")),Hs.width=t.width,Hs.height=t.height;let n=Hs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=Hs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Vr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=Un(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Un(e[i]/255)*255):e[i]=Un(e[i]);return{data:e,width:t.width,height:t.height}}else return kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},r0=0,rr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:r0++}),this.uuid=ga(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(Fc(n[a].image)):r.push(Fc(n[a]))}else r=Fc(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function Fc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Mo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(kt("Texture: Unable to serialize Texture."),{})}var a0=0,Oc=new N,pi=class s extends gn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=fn,n=fn,r=ei,a=tn,o=sn,l=Ai,c=s.DEFAULT_ANISOTROPY,h=Hn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:a0++}),this.uuid=ga(),this.name="",this.source=new rr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new _t(0,0),this.repeat=new _t(1,1),this.center=new _t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Oc).x}get height(){return this.source.getSize(Oc).y}get depth(){return this.source.getSize(Oc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){kt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Eh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case nr:t.x=t.x-Math.floor(t.x);break;case fn:t.x=t.x<0?0:1;break;case _o:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case nr:t.y=t.y-Math.floor(t.y);break;case fn:t.y=t.y<0?0:1;break;case _o:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};pi.DEFAULT_IMAGE=null;pi.DEFAULT_MAPPING=Eh;pi.DEFAULT_ANISOTROPY=1;var ve=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=te(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],y=l[2],m=l[6],x=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,_=(f+1)/2,M=(x+1)/2,w=(h+d)/4,g=(u+y)/4,b=(p+m)/4;return E>_&&E>M?E<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(E),n=w/i,r=g/i):_>M?_<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(_),i=w/n,r=b/n):M<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(M),i=g/r,n=b/r),this.set(i,n,r,e),this}let v=Math.sqrt((m-p)*(m-p)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(u-y)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this.w=te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this.w=te(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},So=class extends gn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ei,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ve(0,0,t,e),this.scissorTest=!1,this.viewport=new ve(0,0,t,e),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new pi({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ei,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let n=this._depthTexture;this.textures.length===0&&n!==null&&n.renderTarget===this&&(n.image.width=t,n.image.height=e,n.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new rr(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ti=class extends So{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Wr=class extends pi{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=De,this.minFilter=De,this.wrapR=fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var To=class extends pi{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=De,this.minFilter=De,this.wrapR=fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ie=class s{static{this.prototype.isMatrix4=!0}constructor(t,e,i,n,r,a,o,l,c,h,u,d,f,p,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c,h,u,d,f,p,y,m)}set(t,e,i,n,r,a,o,l,c,h,u,d,f,p,y,m){let x=this.elements;return x[0]=t,x[4]=e,x[8]=i,x[12]=n,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=h,x[10]=u,x[14]=d,x[3]=f,x[7]=p,x[11]=y,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/Gs.setFromMatrixColumn(t,0).length(),r=1/Gs.setFromMatrixColumn(t,1).length(),a=1/Gs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,p=o*h,y=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+p*c,e[5]=d-y*c,e[9]=-o*l,e[2]=y-d*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,p=c*h,y=c*u;e[0]=d+y*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=y+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,p=c*h,y=c*u;e[0]=d-y*o,e[4]=-a*u,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=y-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,p=o*h,y=o*u;e[0]=l*h,e[4]=p*c-f,e[8]=d*c+y,e[1]=l*u,e[5]=y*c+d,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,p=o*l,y=o*c;e[0]=l*h,e[4]=y-d*u,e[8]=p*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+p,e[10]=d-y*u}else if(t.order==="XZY"){let d=a*l,f=a*c,p=o*l,y=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+y,e[5]=a*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=o*h,e[10]=y*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(o0,t,l0)}lookAt(t,e,i){let n=this.elements;return Mi.subVectors(t,e),Mi.lengthSq()===0&&(Mi.z=1),Mi.normalize(),Zn.crossVectors(i,Mi),Zn.lengthSq()===0&&(Math.abs(i.z)===1?Mi.x+=1e-4:Mi.z+=1e-4,Mi.normalize(),Zn.crossVectors(i,Mi)),Zn.normalize(),Na.crossVectors(Mi,Zn),n[0]=Zn.x,n[4]=Na.x,n[8]=Mi.x,n[1]=Zn.y,n[5]=Na.y,n[9]=Mi.y,n[2]=Zn.z,n[6]=Na.z,n[10]=Mi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],p=i[2],y=i[6],m=i[10],x=i[14],v=i[3],E=i[7],_=i[11],M=i[15],w=n[0],g=n[4],b=n[8],C=n[12],R=n[1],P=n[5],U=n[9],D=n[13],F=n[2],W=n[6],$=n[10],V=n[14],j=n[3],X=n[7],tt=n[11],vt=n[15];return r[0]=a*w+o*R+l*F+c*j,r[4]=a*g+o*P+l*W+c*X,r[8]=a*b+o*U+l*$+c*tt,r[12]=a*C+o*D+l*V+c*vt,r[1]=h*w+u*R+d*F+f*j,r[5]=h*g+u*P+d*W+f*X,r[9]=h*b+u*U+d*$+f*tt,r[13]=h*C+u*D+d*V+f*vt,r[2]=p*w+y*R+m*F+x*j,r[6]=p*g+y*P+m*W+x*X,r[10]=p*b+y*U+m*$+x*tt,r[14]=p*C+y*D+m*V+x*vt,r[3]=v*w+E*R+_*F+M*j,r[7]=v*g+E*P+_*W+M*X,r[11]=v*b+E*U+_*$+M*tt,r[15]=v*C+E*D+_*V+M*vt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],y=t[7],m=t[11],x=t[15],v=l*f-c*d,E=o*f-c*u,_=o*d-l*u,M=a*f-c*h,w=a*d-l*h,g=a*u-o*h;return e*(y*v-m*E+x*_)-i*(p*v-m*M+x*w)+n*(p*E-y*M+x*g)-r*(p*_-y*w+m*g)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+n*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],y=t[13],m=t[14],x=t[15],v=e*o-i*a,E=e*l-n*a,_=e*c-r*a,M=i*l-n*o,w=i*c-r*o,g=n*c-r*l,b=h*y-u*p,C=h*m-d*p,R=h*x-f*p,P=u*m-d*y,U=u*x-f*y,D=d*x-f*m,F=v*D-E*U+_*P+M*R-w*C+g*b;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/F;return t[0]=(o*D-l*U+c*P)*W,t[1]=(n*U-i*D-r*P)*W,t[2]=(y*g-m*w+x*M)*W,t[3]=(d*w-u*g-f*M)*W,t[4]=(l*R-a*D-c*C)*W,t[5]=(e*D-n*R+r*C)*W,t[6]=(m*_-p*g-x*E)*W,t[7]=(h*g-d*_+f*E)*W,t[8]=(a*U-o*R+c*b)*W,t[9]=(i*R-e*U-r*b)*W,t[10]=(p*w-y*_+x*v)*W,t[11]=(u*_-h*w-f*v)*W,t[12]=(o*C-a*P-l*b)*W,t[13]=(e*P-i*C+n*b)*W,t[14]=(y*E-p*M-m*v)*W,t[15]=(h*M-u*E+d*v)*W,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,p=r*u,y=a*h,m=a*u,x=o*u,v=l*c,E=l*h,_=l*u,M=i.x,w=i.y,g=i.z;return n[0]=(1-(y+x))*M,n[1]=(f+_)*M,n[2]=(p-E)*M,n[3]=0,n[4]=(f-_)*w,n[5]=(1-(d+x))*w,n[6]=(m+v)*w,n[7]=0,n[8]=(p+E)*g,n[9]=(m-v)*g,n[10]=(1-(d+y))*g,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Gs.set(n[0],n[1],n[2]).length(),o=Gs.set(n[4],n[5],n[6]).length(),l=Gs.set(n[8],n[9],n[10]).length();r<0&&(a=-a),Yi.copy(this);let c=1/a,h=1/o,u=1/l;return Yi.elements[0]*=c,Yi.elements[1]*=c,Yi.elements[2]*=c,Yi.elements[4]*=h,Yi.elements[5]*=h,Yi.elements[6]*=h,Yi.elements[8]*=u,Yi.elements[9]*=u,Yi.elements[10]*=u,e.setFromRotationMatrix(Yi),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,n,r,a,o=ki,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-n),d=(e+t)/(e-t),f=(i+n)/(i-n),p,y;if(l)p=r/(a-r),y=a*r/(a-r);else if(o===ki)p=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Gr)p=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=ki,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-n),d=-(e+t)/(e-t),f=-(i+n)/(i-n),p,y;if(l)p=1/(a-r),y=a/(a-r);else if(o===ki)p=-2/(a-r),y=-(a+r)/(a-r);else if(o===Gr)p=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Gs=new N,Yi=new ie,o0=new N(0,0,0),l0=new N(1,1,1),Zn=new N,Na=new N,Mi=new N,Qu=new ie,ju=new Qt,qe=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],u=n[2],d=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-te(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(te(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-te(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(te(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Qu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Qu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ju.setFromEuler(this),this.setFromQuaternion(ju,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qe.DEFAULT_ORDER="XYZ";var qr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},c0=0,td=new N,Vs=new Qt,Pn=new ie,ka=new N,Pr=new N,h0=new N,u0=new Qt,ed=new N(1,0,0),id=new N(0,1,0),nd=new N(0,0,1),sd={type:"added"},d0={type:"removed"},Ws={type:"childadded",child:null},zc={type:"childremoved",child:null},Bc=!0,Hc=!0,Ui=class s extends gn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:c0++}),this.uuid=ga(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new N,e=new qe,i=new Qt,n=new N(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new ie},normalMatrix:{value:new Gt}}),this.matrix=new ie,this.matrixWorld=new ie,this.matrixAutoUpdate=Bc,this.matrixWorldAutoUpdate=Hc,this.matrixWorldNeedsUpdate=!1,this.layers=new qr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Vs.setFromAxisAngle(t,e),this.quaternion.multiply(Vs),this}rotateOnWorldAxis(t,e){return Vs.setFromAxisAngle(t,e),this.quaternion.premultiply(Vs),this}rotateX(t){return this.rotateOnAxis(ed,t)}rotateY(t){return this.rotateOnAxis(id,t)}rotateZ(t){return this.rotateOnAxis(nd,t)}translateOnAxis(t,e){return td.copy(t).applyQuaternion(this.quaternion),this.position.add(td.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ed,t)}translateY(t){return this.translateOnAxis(id,t)}translateZ(t){return this.translateOnAxis(nd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Pn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ka.copy(t):ka.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pn.lookAt(Pr,ka,this.up):Pn.lookAt(ka,Pr,this.up),this.quaternion.setFromRotationMatrix(Pn),n&&(Pn.extractRotation(n.matrixWorld),Vs.setFromRotationMatrix(Pn),this.quaternion.premultiply(Vs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(sd),Ws.child=t,this.dispatchEvent(Ws),Ws.child=null):zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(d0),zc.child=t,this.dispatchEvent(zc),zc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Pn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Pn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Pn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(sd),Ws.child=t,this.dispatchEvent(Ws),Ws.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,t,h0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,u0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return pn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Bc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){pn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Bc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return pn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Hc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){pn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Hc=t}};Ui.DEFAULT_UP=new N(0,1,0);var ce=class extends Ui{constructor(){super(),this.isGroup=!0,this.type="Group"}},f0={type:"move"},ar=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ce,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ce,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ce,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,i),x=this._getHandJoint(c,y);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(f0)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ce;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},uf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$i={h:0,s:0,l:0},xs={h:0,s:0,l:0};function Gc(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Pt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=He){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=ae.workingColorSpace){return this.r=t,this.g=e,this.b=i,ae.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=ae.workingColorSpace){if(t=e0(t,1),e=te(e,0,1),i=te(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Gc(a,r,t+1/3),this.g=Gc(a,r,t),this.b=Gc(a,r,t-1/3)}return ae.colorSpaceToWorking(this,n),this}setStyle(t,e=He){function i(r){r!==void 0&&parseFloat(r)<1&&kt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:kt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=He){let i=uf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Un(t.r),this.g=Un(t.g),this.b=Un(t.b),this}copyLinearToSRGB(t){return this.r=er(t.r),this.g=er(t.g),this.b=er(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=He){return ae.workingToColorSpace(oi.copy(this),t),Math.round(te(oi.r*255,0,255))*65536+Math.round(te(oi.g*255,0,255))*256+Math.round(te(oi.b*255,0,255))}getHexString(t=He){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.workingToColorSpace(oi.copy(this),e);let i=oi.r,n=oi.g,r=oi.b,a=Math.max(i,n,r),o=Math.min(i,n,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(n-r)/u+(n<r?6:0);break;case n:l=(r-i)/u+2;break;case r:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ae.workingColorSpace){return ae.workingToColorSpace(oi.copy(this),e),t.r=oi.r,t.g=oi.g,t.b=oi.b,t}getStyle(t=He){ae.workingToColorSpace(oi.copy(this),t);let e=oi.r,i=oi.g,n=oi.b;return t!==He?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL($i),this.setHSL($i.h+t,$i.s+e,$i.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL($i),t.getHSL(xs),$i.s===0&&($i.h=xs.h),xs.s===0&&(xs.h=$i.h);let i=Nc($i.h,xs.h,e),n=Nc($i.s,xs.s,e),r=Nc($i.l,xs.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},oi=new Pt;Pt.NAMES=uf;var Xr=class extends Ui{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qe,this.environmentIntensity=1,this.environmentRotation=new qe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Zi=new N,Ln=new N,Vc=new N,Dn=new N,qs=new N,Xs=new N,rd=new N,Wc=new N,qc=new N,Xc=new N,Yc=new ve,$c=new ve,Zc=new ve,Yr=class s{constructor(t=new N,e=new N,i=new N){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Zi.subVectors(t,e),n.cross(Zi);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){Zi.subVectors(n,e),Ln.subVectors(i,e),Vc.subVectors(t,e);let a=Zi.dot(Zi),o=Zi.dot(Ln),l=Zi.dot(Vc),c=Ln.dot(Ln),h=Ln.dot(Vc),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Dn)===null?!1:Dn.x>=0&&Dn.y>=0&&Dn.x+Dn.y<=1}static getInterpolation(t,e,i,n,r,a,o,l){return this.getBarycoord(t,e,i,n,Dn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Dn.x),l.addScaledVector(a,Dn.y),l.addScaledVector(o,Dn.z),l)}static getInterpolatedAttribute(t,e,i,n,r,a){return Yc.setScalar(0),$c.setScalar(0),Zc.setScalar(0),Yc.fromBufferAttribute(t,e),$c.fromBufferAttribute(t,i),Zc.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(Yc,r.x),a.addScaledVector($c,r.y),a.addScaledVector(Zc,r.z),a}static isFrontFacing(t,e,i,n){return Zi.subVectors(i,e),Ln.subVectors(t,e),Zi.cross(Ln).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Zi.subVectors(this.c,this.b),Ln.subVectors(this.a,this.b),Zi.cross(Ln).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,a,o;qs.subVectors(n,i),Xs.subVectors(r,i),Wc.subVectors(t,i);let l=qs.dot(Wc),c=Xs.dot(Wc);if(l<=0&&c<=0)return e.copy(i);qc.subVectors(t,n);let h=qs.dot(qc),u=Xs.dot(qc);if(h>=0&&u<=h)return e.copy(n);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(qs,a);Xc.subVectors(t,r);let f=qs.dot(Xc),p=Xs.dot(Xc);if(p>=0&&f<=p)return e.copy(r);let y=f*c-l*p;if(y<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(i).addScaledVector(Xs,o);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return rd.subVectors(r,n),o=(u-h)/(u-h+(f-p)),e.copy(n).addScaledVector(rd,o);let x=1/(m+y+d);return a=y*x,o=d*x,e.copy(i).addScaledVector(qs,a).addScaledVector(Xs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},xn=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ki.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ki.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ki.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ki):Ki.fromBufferAttribute(r,a),Ki.applyMatrix4(t.matrixWorld),this.expandByPoint(Ki);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ua.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ua.copy(i.boundingBox)),Ua.applyMatrix4(t.matrixWorld),this.union(Ua)}let n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Ki),Ki.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Lr),Fa.subVectors(this.max,Lr),Ys.subVectors(t.a,Lr),$s.subVectors(t.b,Lr),Zs.subVectors(t.c,Lr),!Kc(p0,Ys,$s,Zs,Fa)))return!1;Kn.subVectors($s,Ys),Jn.subVectors(Zs,$s),ys.subVectors(Ys,Zs);let e=[0,-Kn.z,Kn.y,0,-Jn.z,Jn.y,0,-ys.z,ys.y,Kn.z,0,-Kn.x,Jn.z,0,-Jn.x,ys.z,0,-ys.x,-Kn.y,Kn.x,0,-Jn.y,Jn.x,0,-ys.y,ys.x,0];return Kc(e,Ys,$s,Zs,Fa)?(Oa.crossVectors(Kn,Jn),e=[Oa.x,Oa.y,Oa.z],Kc(e,Ys,$s,Zs,Fa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ki).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ki).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Nn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Nn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Nn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Nn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Nn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Nn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Nn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Nn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Nn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Nn=[new N,new N,new N,new N,new N,new N,new N,new N],Ki=new N,Ua=new xn,Ys=new N,$s=new N,Zs=new N,Kn=new N,Jn=new N,ys=new N,Lr=new N,Fa=new N,Oa=new N,vs=new N,p0=[1,0,0,0,1,0,0,0,1];function Kc(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){vs.fromArray(s,r);let o=n.x*Math.abs(vs.x)+n.y*Math.abs(vs.y)+n.z*Math.abs(vs.z),l=t.dot(vs),c=e.dot(vs),h=i.dot(vs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Be=new N,za=new _t,m0=0,Le=class extends gn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:m0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=af,this.updateRanges=[],this.gpuType=Ri,this.version=0,this._normalizationScale=t!==void 0?Bh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)za.fromBufferAttribute(this,e),za.applyMatrix3(t),this.setXY(e,za.x,za.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix3(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):i0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):n0(t,this.array)}};var $r=class extends Le{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Zr=class extends Le{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Vt=class extends Le{constructor(t,e,i){super(new Float32Array(t),e,i)}},g0=new xn,Dr=new N,Jc=new N,vi=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):g0.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Dr.subVectors(t,this.center);let e=Dr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Dr,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Jc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Dr.copy(t.center).add(Jc)),this.expandByPoint(Dr.copy(t.center).sub(Jc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},x0=0,Ni=new ie,Qc=new Ui,Ks=new N,Si=new xn,Nr=new xn,un=new N,Ba=new N,Ha=new N,pe=class s extends gn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:x0++}),this.uuid=ga(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Qp(t)?Zr:$r)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Gt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ni.makeRotationFromQuaternion(t),this.applyMatrix4(Ni),this}rotateX(t){return Ni.makeRotationX(t),this.applyMatrix4(Ni),this}rotateY(t){return Ni.makeRotationY(t),this.applyMatrix4(Ni),this}rotateZ(t){return Ni.makeRotationZ(t),this.applyMatrix4(Ni),this}translate(t,e,i){return Ni.makeTranslation(t,e,i),this.applyMatrix4(Ni),this}scale(t,e,i){return Ni.makeScale(t,e,i),this.applyMatrix4(Ni),this}lookAt(t){return Qc.lookAt(t),Qc.updateMatrix(),this.applyMatrix4(Qc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ks).negate(),this.translate(Ks.x,Ks.y,Ks.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Vt(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];Si.setFromBufferAttribute(r),this.morphTargetsRelative?(Ba.addVectors(this.boundingBox.min,Si.min),Ha.addVectors(this.boundingBox.max,Si.max),this.boundingBox.expandByPoint(Ba),this.boundingBox.expandByPoint(Ha)):(this.boundingBox.expandByPoint(Si.min),this.boundingBox.expandByPoint(Si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let i=this.boundingSphere.center;if(Si.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Nr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ba.addVectors(Si.min,Nr.min),Ha.addVectors(Si.max,Nr.max),Si.expandByPoint(Ba),Si.expandByPoint(Ha)):(Si.expandByPoint(Nr.min),Si.expandByPoint(Nr.max))}Si.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)un.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(un));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)un.fromBufferAttribute(o,c),l&&(Ks.fromBufferAttribute(t,c),un.add(Ks)),n=Math.max(n,i.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Le(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let C=0;C<i.count;C++)o[C]=new N,l[C]=new N;let h=new N,u=new N,d=new N,f=new _t,p=new _t,y=new _t,m=new N,x=new N;function v(C,R,P){c[C]=c[R]=c[P]=1,h.fromBufferAttribute(i,C),u.fromBufferAttribute(i,R),d.fromBufferAttribute(i,P),f.fromBufferAttribute(r,C),p.fromBufferAttribute(r,R),y.fromBufferAttribute(r,P),u.sub(h),d.sub(h),p.sub(f),y.sub(f);let U=1/(p.x*y.y-y.x*p.y);isFinite(U)&&(m.copy(u).multiplyScalar(y.y).addScaledVector(d,-p.y).multiplyScalar(U),x.copy(d).multiplyScalar(p.x).addScaledVector(u,-y.x).multiplyScalar(U),o[C].add(m),o[R].add(m),o[P].add(m),l[C].add(x),l[R].add(x),l[P].add(x))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let C=0,R=E.length;C<R;++C){let P=E[C],U=P.start,D=P.count;for(let F=U,W=Math.min(t.count,U+D);F<W;F+=3)v(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let _=new N,M=new N,w=new N,g=new N;function b(C){w.fromBufferAttribute(n,C),g.copy(w);let R=o[C];_.copy(R),_.sub(w.multiplyScalar(w.dot(R))).normalize(),_.lengthSq()===0&&(Math.abs(g.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(g,_).normalize()),M.crossVectors(g,R);let U=M.dot(l[C])<0?-1:1;a.setXYZW(C,_.x,_.y,_.z,U)}for(let C=0,R=i.count;C<R;++C)c[C]&&b(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Le(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let n=new N,r=new N,a=new N,o=new N,l=new N,c=new N,h=new N,u=new N;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),y=t.getX(d+1),m=t.getX(d+2);n.fromBufferAttribute(e,p),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)n.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)un.fromBufferAttribute(t,e),un.normalize(),t.setXYZ(e,un.x,un.y,un.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let y=0,m=l.length;y<m;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*h;for(let x=0;x<h;x++)d[p++]=c[f++]}return new Le(d,h,u)}if(this.index===null)return kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(n[l]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var jc=new N,y0=new N,v0=new Gt,Ji=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=jc.subVectors(i,e).cross(y0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(jc),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||v0.getNormalMatrix(t),n=this.coplanarPoint(jc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},_0=0,Fn=class extends gn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_0++}),this.uuid=ga(),this.name="",this.type="Material",this.blending=dr,this.side=yn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gh,this.blendDst=xh,this.blendEquation=Ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pt(0,0,0),this.blendAlpha=0,this.depthFunc=ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=uo,this.stencilZFail=uo,this.stencilZPass=uo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){kt(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Pt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Ji().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new _t().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new _t().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var kn=new N,th=new N,Ga=new N,Va=new N,or=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,kn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=kn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(kn.copy(this.origin).addScaledVector(this.direction,e),kn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){th.copy(t).add(e).multiplyScalar(.5),Ga.copy(e).sub(t).normalize(),Va.copy(this.origin).sub(th);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ga),o=Va.dot(this.direction),l=-Va.dot(Ga),c=Va.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let y=1/h;u*=y,d*=y,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(th).addScaledVector(Ga,d),f}intersectSphere(t,e){if(t.radius<0)return null;kn.subVectors(t.center,this.origin);let i=kn.dot(this.direction),n=kn.dot(kn)-i*i,r=t.radius*t.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,n=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,n=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,kn)!==null}intersectTriangle(t,e,i,n,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,p=e.x-a.x,y=e.y-a.y,m=e.z-a.z,x=i.x-a.x,v=i.y-a.y,E=i.z-a.z,_=Math.abs(l),M=Math.abs(c),w=Math.abs(h),g,b,C,R,P,U,D,F,W,$,V,j;if(_>=M&&_>=w?(C=l,U=u,W=p,j=x,l>=0?(g=c,b=h,R=d,P=f,D=y,F=m,$=v,V=E):(g=h,b=c,R=f,P=d,D=m,F=y,$=E,V=v)):M>=w?(C=c,U=d,W=y,j=v,c>=0?(g=h,b=l,R=f,P=u,D=m,F=p,$=E,V=x):(g=l,b=h,R=u,P=f,D=p,F=m,$=x,V=E)):(C=h,U=f,W=m,j=E,h>=0?(g=l,b=c,R=u,P=d,D=p,F=y,$=x,V=v):(g=c,b=l,R=d,P=u,D=y,F=p,$=v,V=x)),C===0)return null;let X=g/C,tt=b/C,vt=1/C,wt=R-X*U,ne=P-tt*U,J=D-X*W,gt=F-tt*W,Tt=$-X*j,Nt=V-tt*j,xt=Tt*gt-Nt*J,$t=wt*Nt-ne*Tt,Oe=J*ne-gt*wt;if(n){if(xt<0||$t<0||Oe<0)return null}else if((xt<0||$t<0||Oe<0)&&(xt>0||$t>0||Oe>0))return null;let Ut=xt+$t+Oe;if(Ut===0)return null;let xe=vt*(xt*U+$t*W+Oe*j);return(Ut>0?xe<0:xe>0)?null:this.at(xe/Ut,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_i=class extends Fn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qe,this.combine=yh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ad=new ie,_s=new or,Wa=new vi,od=new N,qa=new N,Xa=new N,Ya=new N,ld=new N,cd=new N,hd=new N,$a=new _t,Za=new _t,Ka=new _t,eh=new ve,Ja=new ve,ud=new N,Qa=new N,Rt=class extends Ui{constructor(t=new pe,e=new _i){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let n=this.geometry,r=n.attributes[t],a=n.morphAttributes[t],o=n.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Ja.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(eh.fromBufferAttribute(a[c],e),o?Ja.addScaledVector(eh,u):Ja.addScaledVector(eh.sub(i),u))}i.add(Ja)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Wa.copy(i.boundingSphere),Wa.applyMatrix4(r),_s.copy(t.ray).recast(t.near),!(Wa.containsPoint(_s.origin)===!1&&(_s.intersectSphere(Wa,od)===null||_s.origin.distanceToSquared(od)>(t.far-t.near)**2))&&(ad.copy(r).invert(),_s.copy(t.ray).applyMatrix4(ad),!(i.boundingBox!==null&&_s.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,_s)))}_computeIntersections(t,e,i){let n,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,y=d.length;p<y;p++){let m=d[p],x=a[m.materialIndex],v=Math.max(m.start,f.start),E=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let _=v,M=E;_<M;_+=3){let w=o.getX(_),g=o.getX(_+1),b=o.getX(_+2);n=ja(this,x,t,i,c,h,u,w,g,b),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let p=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let m=p,x=y;m<x;m+=3){let v=o.getX(m),E=o.getX(m+1),_=o.getX(m+2);n=ja(this,a,t,i,c,h,u,v,E,_),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,y=d.length;p<y;p++){let m=d[p],x=a[m.materialIndex],v=Math.max(m.start,f.start),E=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=v,M=E;_<M;_+=3){let w=_,g=_+1,b=_+2;n=ja(this,x,t,i,c,h,u,w,g,b),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let p=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let m=p,x=y;m<x;m+=3){let v=m,E=m+1,_=m+2;n=ja(this,a,t,i,c,h,u,v,E,_),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}};function b0(s,t,e,i,n,r,a,o){let l;if(t.side===ni?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,t.side===yn,o),l===null)return null;Qa.copy(o),Qa.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Qa);return c<e.near||c>e.far?null:{distance:c,point:Qa.clone(),object:s}}function ja(s,t,e,i,n,r,a,o,l,c){s.getVertexAttribute("position",o,qa),s.getVertexAttribute("position",l,Xa),s.getVertexAttribute("position",c,Ya);let h=b0(s,t,e,i,qa,Xa,Ya,ud);if(h){let u=new N;Yr.getBarycoord(ud,qa,Xa,Ya,u),n&&(s.getVertexAttribute("uv",o,$a),s.getVertexAttribute("uv",l,Za),s.getVertexAttribute("uv",c,Ka),h.uv=new _t().addScaledVector($a,u.x).addScaledVector(Za,u.y).addScaledVector(Ka,u.z)),r&&(s.getVertexAttribute("uv1",o,$a),s.getVertexAttribute("uv1",l,Za),s.getVertexAttribute("uv1",c,Ka),h.uv1=new _t().addScaledVector($a,u.x).addScaledVector(Za,u.y).addScaledVector(Ka,u.z)),a&&(s.getVertexAttribute("normal",o,ld),s.getVertexAttribute("normal",l,cd),s.getVertexAttribute("normal",c,hd),h.normal=new N().addScaledVector(ld,u.x).addScaledVector(cd,u.y).addScaledVector(hd,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new N,materialIndex:0};Yr.getNormal(qa,Xa,Ya,d.normal),h.face=d,h.barycoord=u}return h}var Ms=class extends pi{constructor(t=null,e=1,i=1,n,r,a,o,l,c=De,h=De,u,d){super(null,a,o,l,c,h,n,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Kr=class extends Le{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Js=new ie,dd=new ie,to=[],fd=new xn,w0=new ie,kr=new Rt,Ur=new vi,Ss=class extends Rt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Kr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,w0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new xn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Js),fd.copy(t.boundingBox).applyMatrix4(Js),this.boundingBox.union(fd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new vi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Js),Ur.copy(t.boundingSphere).applyMatrix4(Js),this.boundingSphere.union(Ur)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(kr.geometry=this.geometry,kr.material=this.material,kr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ur.copy(this.boundingSphere),Ur.applyMatrix4(i),t.ray.intersectsSphere(Ur)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,Js),dd.multiplyMatrices(i,Js),kr.matrixWorld=dd,kr.raycast(t,to);for(let a=0,o=to.length;a<o;a++){let l=to[a];l.instanceId=r,l.object=this,e.push(l)}to.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Kr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ms(new Float32Array(n*this.count),n,this.count,nl,Ri));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=n*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},bs=new vi,M0=new _t(.5,.5),eo=new N,Ts=class{constructor(t=new Ji,e=new Ji,i=new Ji,n=new Ji,r=new Ji,a=new Ji){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ki,i=!1){let n=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],y=r[9],m=r[10],x=r[11],v=r[12],E=r[13],_=r[14],M=r[15];if(n[0].setComponents(c-a,f-h,x-p,M-v).normalize(),n[1].setComponents(c+a,f+h,x+p,M+v).normalize(),n[2].setComponents(c+o,f+u,x+y,M+E).normalize(),n[3].setComponents(c-o,f-u,x-y,M-E).normalize(),i)n[4].setComponents(l,d,m,_).normalize(),n[5].setComponents(c-l,f-d,x-m,M-_).normalize();else if(n[4].setComponents(c-l,f-d,x-m,M-_).normalize(),e===ki)n[5].setComponents(c+l,f+d,x+m,M+_).normalize();else if(e===Gr)n[5].setComponents(l,d,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),bs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),bs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(bs)}intersectsSprite(t){bs.center.set(0,0,0);let e=M0.distanceTo(t.center);return bs.radius=.7071067811865476+e,bs.applyMatrix4(t.matrixWorld),this.intersectsSphere(bs)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(eo.x=n.normal.x>0?t.max.x:t.min.x,eo.y=n.normal.y>0?t.max.y:t.min.y,eo.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(eo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},pd=new ie,Eo=class s{constructor(){this.coordinateSystem=ki,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let r=e[n];pd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new Ts),i[n].setFromProjectionMatrix(pd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new Ts),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new s().copy(this)}};var lr=class extends Fn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Pt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ao=new N,Ro=new N,md=new ie,Fr=new or,io=new vi,ih=new N,gd=new N,Jr=class extends Ui{constructor(t=new pe,e=new lr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let n=1,r=e.count;n<r;n++)Ao.fromBufferAttribute(e,n-1),Ro.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=Ao.distanceTo(Ro);t.setAttribute("lineDistance",new Vt(i,1))}else kt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),io.copy(i.boundingSphere),io.applyMatrix4(n),io.radius+=r,t.ray.intersectsSphere(io)===!1)return;md.copy(n).invert(),Fr.copy(t.ray).applyMatrix4(md);let o=r/n.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let y=f,m=p-1;y<m;y+=c){let x=h.getX(y),v=h.getX(y+1),E=no(this,t,Fr,l,x,v,y);E&&e.push(E)}if(this.isLineLoop){let y=h.getX(p-1),m=h.getX(f),x=no(this,t,Fr,l,y,m,p-1);x&&e.push(x)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let y=f,m=p-1;y<m;y+=c){let x=no(this,t,Fr,l,y,y+1,y);x&&e.push(x)}if(this.isLineLoop){let y=no(this,t,Fr,l,p-1,f,p-1);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function no(s,t,e,i,n,r,a){let o=s.geometry.attributes.position;if(Ao.fromBufferAttribute(o,n),Ro.fromBufferAttribute(o,r),e.distanceSqToSegment(Ao,Ro,ih,gd)>i)return;ih.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(ih);if(!(c<t.near||c>t.far))return{distance:c,point:gd.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var Co=class extends Fn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Pt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},xd=new ie,hh=new or,so=new vi,ro=new N,Es=class extends Ui{constructor(t=new pe,e=new Co){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),so.copy(i.boundingSphere),so.applyMatrix4(n),so.radius+=r,t.ray.intersectsSphere(so)===!1)return;xd.copy(n).invert(),hh.copy(t.ray).applyMatrix4(xd);let o=r/n.getMaxScaleOnAxis(),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=d,y=f;p<y;p++){let m=c.getX(p);ro.fromBufferAttribute(u,m),yd(ro,m,l,n,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=d,y=f;p<y;p++)ro.fromBufferAttribute(u,p),yd(ro,p,l,n,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function yd(s,t,e,i,n,r,a){let o=hh.distanceSqToPoint(s);if(o<e){let l=new N;hh.closestPointToPoint(s,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Qr=class extends pi{constructor(t=[],e=Bn,i,n,r,a,o,l,c,h){super(t,e,i,n,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},jn=class extends pi{constructor(t,e,i,n,r,a,o,l,c){super(t,e,i,n,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var On=class extends pi{constructor(t,e,i=en,n,r,a,o=De,l=De,c,h=mn,u=1){if(h!==mn&&h!==_n)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,n,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new rr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},jr=class extends On{constructor(t,e=en,i=Bn,n,r,a=De,o=De,l,c=mn){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,n,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ta=class extends pi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},zn=class s extends pe{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,n,a,2),p("x","z","y",1,-1,t,i,-e,n,a,3),p("x","y","z",1,-1,t,e,i,n,r,4),p("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new Vt(c,3)),this.setAttribute("normal",new Vt(h,3)),this.setAttribute("uv",new Vt(u,2));function p(y,m,x,v,E,_,M,w,g,b,C){let R=_/g,P=M/b,U=_/2,D=M/2,F=w/2,W=g+1,$=b+1,V=0,j=0,X=new N;for(let tt=0;tt<$;tt++){let vt=tt*P-D;for(let wt=0;wt<W;wt++){let ne=wt*R-U;X[y]=ne*v,X[m]=vt*E,X[x]=F,c.push(X.x,X.y,X.z),X[y]=0,X[m]=0,X[x]=w>0?1:-1,h.push(X.x,X.y,X.z),u.push(wt/g),u.push(1-tt/b),V+=1}}for(let tt=0;tt<b;tt++)for(let vt=0;vt<g;vt++){let wt=d+vt+W*tt,ne=d+vt+W*(tt+1),J=d+(vt+1)+W*(tt+1),gt=d+(vt+1)+W*tt;l.push(wt,ne,gt),l.push(ne,J,gt),j+=6}o.addGroup(f,j,C),f+=j,d+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var As=class s extends pe{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new N,h=new _t;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*n;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Vt(a,3)),this.setAttribute("normal",new Vt(o,3)),this.setAttribute("uv",new Vt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Qi=class s extends pe{constructor(t=1,e=1,i=1,n=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,y=[],m=i/2,x=0;v(),a===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new Vt(u,3)),this.setAttribute("normal",new Vt(d,3)),this.setAttribute("uv",new Vt(f,2));function v(){let _=new N,M=new N,w=0,g=(e-t)/i;for(let b=0;b<=r;b++){let C=[],R=b/r,P=R*(e-t)+t;for(let U=0;U<=n;U++){let D=U/n,F=D*l+o,W=Math.sin(F),$=Math.cos(F);M.x=P*W,M.y=-R*i+m,M.z=P*$,u.push(M.x,M.y,M.z),_.set(W,g,$).normalize(),d.push(_.x,_.y,_.z),f.push(D,1-R),C.push(p++)}y.push(C)}for(let b=0;b<n;b++)for(let C=0;C<r;C++){let R=y[C][b],P=y[C+1][b],U=y[C+1][b+1],D=y[C][b+1];(t>0||C!==0)&&(h.push(R,P,D),w+=3),(e>0||C!==r-1)&&(h.push(P,U,D),w+=3)}c.addGroup(x,w,0),x+=w}function E(_){let M=p,w=new _t,g=new N,b=0,C=_===!0?t:e,R=_===!0?1:-1;for(let U=1;U<=n;U++)u.push(0,m*R,0),d.push(0,R,0),f.push(.5,.5),p++;let P=p;for(let U=0;U<=n;U++){let F=U/n*l+o,W=Math.cos(F),$=Math.sin(F);g.x=C*$,g.y=m*R,g.z=C*W,u.push(g.x,g.y,g.z),d.push(0,R,0),w.x=W*.5+.5,w.y=$*.5*R+.5,f.push(w.x,w.y),p++}for(let U=0;U<n;U++){let D=M+U,F=P+U;_===!0?h.push(F,F+1,D):h.push(F+1,F,D),b+=3}c.addGroup(x,b,_===!0?1:2),x+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Io=class s extends pe{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let r=[],a=[];o(n),c(i),h(),this.setAttribute("position",new Vt(r,3)),this.setAttribute("normal",new Vt(r.slice(),3)),this.setAttribute("uv",new Vt(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let E=new N,_=new N,M=new N;for(let w=0;w<e.length;w+=3)f(e[w+0],E),f(e[w+1],_),f(e[w+2],M),l(E,_,M,v)}function l(v,E,_,M){let w=M+1,g=[];for(let b=0;b<=w;b++){g[b]=[];let C=v.clone().lerp(_,b/w),R=E.clone().lerp(_,b/w),P=w-b;for(let U=0;U<=P;U++)U===0&&b===w?g[b][U]=C:g[b][U]=C.clone().lerp(R,U/P)}for(let b=0;b<w;b++)for(let C=0;C<2*(w-b)-1;C++){let R=Math.floor(C/2);C%2===0?(d(g[b][R+1]),d(g[b+1][R]),d(g[b][R])):(d(g[b][R+1]),d(g[b+1][R+1]),d(g[b+1][R]))}}function c(v){let E=new N;for(let _=0;_<r.length;_+=3)E.x=r[_+0],E.y=r[_+1],E.z=r[_+2],E.normalize().multiplyScalar(v),r[_+0]=E.x,r[_+1]=E.y,r[_+2]=E.z}function h(){let v=new N;for(let E=0;E<r.length;E+=3){v.x=r[E+0],v.y=r[E+1],v.z=r[E+2];let _=m(v)/2/Math.PI+.5,M=x(v)/Math.PI+.5;a.push(_,1-M)}p(),u()}function u(){for(let v=0;v<a.length;v+=6){let E=a[v+0],_=a[v+2],M=a[v+4],w=Math.max(E,_,M),g=Math.min(E,_,M);w>.9&&g<.1&&(E<.2&&(a[v+0]+=1),_<.2&&(a[v+2]+=1),M<.2&&(a[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,E){let _=v*3;E.x=t[_+0],E.y=t[_+1],E.z=t[_+2]}function p(){let v=new N,E=new N,_=new N,M=new N,w=new _t,g=new _t,b=new _t;for(let C=0,R=0;C<r.length;C+=9,R+=6){v.set(r[C+0],r[C+1],r[C+2]),E.set(r[C+3],r[C+4],r[C+5]),_.set(r[C+6],r[C+7],r[C+8]),w.set(a[R+0],a[R+1]),g.set(a[R+2],a[R+3]),b.set(a[R+4],a[R+5]),M.copy(v).add(E).add(_).divideScalar(3);let P=m(M);y(w,R+0,v,P),y(g,R+2,E,P),y(b,R+4,_,P)}}function y(v,E,_,M){M<0&&v.x===1&&(a[E]=v.x-1),_.x===0&&_.z===0&&(a[E]=M/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function x(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}};var Fi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){kt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,n=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(n),e.push(r),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),n=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(n=Math.floor(o+(l-o)/2),c=i[n]-a,c<0)o=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===a)return n/(r-1);let h=i[n],d=i[n+1]-h,f=(a-h)/d;return(n+f)/(r-1)}getTangent(t,e){let n=t-1e-4,r=t+1e-4;n<0&&(n=0),r>1&&(r=1);let a=this.getPoint(n),o=this.getPoint(r),l=e||(a.isVector2?new _t:new N);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new N,n=[],r=[],a=[],o=new N,l=new ie;for(let f=0;f<=t;f++){let p=f/t;n[f]=this.getTangentAt(p,new N)}r[0]=new N,a[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(n[0].x),u=Math.abs(n[0].y),d=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],o),a[0].crossVectors(n[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(n[f-1],n[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(te(n[f-1].dot(n[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(n[f],r[f])}if(e===!0){let f=Math.acos(te(r[0].dot(r[t]),-1,1));f/=t,n[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(n[p],f*p)),a[p].crossVectors(n[p],r[p])}return{tangents:n,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ea=class extends Fi{constructor(t=0,e=0,i=1,n=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new _t){let i=e,n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(a?r=0:r=n),this.aClockwise===!0&&!a&&(r===n?r=-n:r=r-n);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Po=class extends ea{constructor(t,e,i,n,r,a){super(t,e,i,i,n,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Hh(){let s=0,t=0,e=0,i=0;function n(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){n(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,n(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+i*o}}}var vd=new N,_d=new N,nh=new Hh,sh=new Hh,rh=new Hh,cr=class extends Fi{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new N){let i=e,n=this.points,r=n.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=n[(o-1)%r]:(_d.subVectors(n[0],n[1]).add(n[0]),c=_d);let u=n[o%r],d=n[(o+1)%r];if(this.closed||o+2<r?h=n[(o+2)%r]:(vd.subVectors(n[r-1],n[r-2]).add(n[r-1]),h=vd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),y=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);y<1e-4&&(y=1),p<1e-4&&(p=y),m<1e-4&&(m=y),nh.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,y,m),sh.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,y,m),rh.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,y,m)}else this.curveType==="catmullrom"&&(nh.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),sh.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),rh.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(nh.calc(l),sh.calc(l),rh.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new N().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function bd(s,t,e,i,n){let r=(i-t)*.5,a=(n-e)*.5,o=s*s,l=s*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*s+e}function S0(s,t){let e=1-s;return e*e*t}function T0(s,t){return 2*(1-s)*s*t}function E0(s,t){return s*s*t}function Or(s,t,e,i){return S0(s,t)+T0(s,e)+E0(s,i)}function A0(s,t){let e=1-s;return e*e*e*t}function R0(s,t){let e=1-s;return 3*e*e*s*t}function C0(s,t){return 3*(1-s)*s*s*t}function I0(s,t){return s*s*s*t}function zr(s,t,e,i,n){return A0(s,t)+R0(s,e)+C0(s,i)+I0(s,n)}var Lo=class extends Fi{constructor(t=new _t,e=new _t,i=new _t,n=new _t){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new _t){let i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(zr(t,n.x,r.x,a.x,o.x),zr(t,n.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Do=class extends Fi{constructor(t=new N,e=new N,i=new N,n=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new N){let i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(zr(t,n.x,r.x,a.x,o.x),zr(t,n.y,r.y,a.y,o.y),zr(t,n.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},No=class extends Fi{constructor(t=new _t,e=new _t){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new _t){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new _t){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ko=class extends Fi{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Uo=class extends Fi{constructor(t=new _t,e=new _t,i=new _t){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new _t){let i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(Or(t,n.x,r.x,a.x),Or(t,n.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ia=class extends Fi{constructor(t=new N,e=new N,i=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new N){let i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(Or(t,n.x,r.x,a.x),Or(t,n.y,r.y,a.y),Or(t,n.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fo=class extends Fi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new _t){let i=e,n=this.points,r=(n.length-1)*t,a=Math.floor(r),o=r-a,l=n[a===0?a:a-1],c=n[a],h=n[a>n.length-2?n.length-1:a+1],u=n[a>n.length-3?n.length-1:a+2];return i.set(bd(o,l.x,c.x,h.x,u.x),bd(o,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new _t().fromArray(n))}return this}},P0=Object.freeze({__proto__:null,ArcCurve:Po,CatmullRomCurve3:cr,CubicBezierCurve:Lo,CubicBezierCurve3:Do,EllipseCurve:ea,LineCurve:No,LineCurve3:ko,QuadraticBezierCurve:Uo,QuadraticBezierCurve3:ia,SplineCurve:Fo});var Rs=class s extends Io{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},na=class s extends pe{constructor(t=[new _t(0,-.5),new _t(.5,0),new _t(0,.5)],e=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:n},e=Math.floor(e),n=te(n,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new N,d=new _t,f=new N,p=new N,y=new N,m=0,x=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,x=t[v+1].y-t[v].y,f.x=x*1,f.y=-m,f.z=x*0,y.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:m=t[v+1].x-t[v].x,x=t[v+1].y-t[v].y,f.x=x*1,f.y=-m,f.z=x*0,p.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),l.push(f.x,f.y,f.z),y.copy(p)}for(let v=0;v<=e;v++){let E=i+v*h*n,_=Math.sin(E),M=Math.cos(E);for(let w=0;w<=t.length-1;w++){u.x=t[w].x*_,u.y=t[w].y,u.z=t[w].x*M,a.push(u.x,u.y,u.z),d.x=v/e,d.y=w/(t.length-1),o.push(d.x,d.y);let g=l[3*w+0]*_,b=l[3*w+1],C=l[3*w+0]*M;c.push(g,b,C)}}for(let v=0;v<e;v++)for(let E=0;E<t.length-1;E++){let _=E+v*t.length,M=_,w=_+t.length,g=_+t.length+1,b=_+1;r.push(M,w,b),r.push(g,b,w)}this.setIndex(r),this.setAttribute("position",new Vt(a,3)),this.setAttribute("uv",new Vt(o,2)),this.setAttribute("normal",new Vt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}};var Je=class s extends pe{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,u=t/o,d=e/l,f=[],p=[],y=[],m=[];for(let x=0;x<h;x++){let v=x*d-a;for(let E=0;E<c;E++){let _=E*u-r;p.push(_,-v,0),y.push(0,0,1),m.push(E/o),m.push(1-x/l)}}for(let x=0;x<l;x++)for(let v=0;v<o;v++){let E=v+c*x,_=v+c*(x+1),M=v+1+c*(x+1),w=v+1+c*x;f.push(E,_,w),f.push(_,M,w)}this.setIndex(f),this.setAttribute("position",new Vt(p,3)),this.setAttribute("normal",new Vt(y,3)),this.setAttribute("uv",new Vt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},Cs=class s extends pe{constructor(t=.5,e=1,i=32,n=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:r,thetaLength:a},i=Math.max(3,i),n=Math.max(1,n);let o=[],l=[],c=[],h=[],u=t,d=(e-t)/n,f=new N,p=new _t;for(let y=0;y<=n;y++){for(let m=0;m<=i;m++){let x=r+m/i*a;f.x=u*Math.cos(x),f.y=u*Math.sin(x),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}u+=d}for(let y=0;y<n;y++){let m=y*(i+1);for(let x=0;x<i;x++){let v=x+m,E=v,_=v+i+1,M=v+i+2,w=v+1;o.push(E,_,w),o.push(_,M,w)}}this.setIndex(o),this.setAttribute("position",new Vt(l,3)),this.setAttribute("normal",new Vt(c,3)),this.setAttribute("uv",new Vt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var ji=class s extends pe{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new N,d=new N,f=[],p=[],y=[],m=[];for(let x=0;x<=i;x++){let v=[],E=x/i,_=a+E*o,M=t*Math.cos(_),w=Math.sqrt(t*t-M*M),g=0;x===0&&a===0?g=.5/e:x===i&&l===Math.PI&&(g=-.5/e);for(let b=0;b<=e;b++){let C=b/e,R=n+C*r;u.x=-w*Math.cos(R),u.y=M,u.z=w*Math.sin(R),p.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),m.push(C+g,1-E),v.push(c++)}h.push(v)}for(let x=0;x<i;x++)for(let v=0;v<e;v++){let E=h[x][v+1],_=h[x][v],M=h[x+1][v],w=h[x+1][v+1];(x!==0||a>0)&&f.push(E,_,w),(x!==i-1||l<Math.PI)&&f.push(_,M,w)}this.setIndex(f),this.setAttribute("position",new Vt(p,3)),this.setAttribute("normal",new Vt(y,3)),this.setAttribute("uv",new Vt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ii=class s extends pe{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),n=Math.floor(n);let l=[],c=[],h=[],u=[],d=new N,f=new N,p=new N;for(let y=0;y<=i;y++){let m=a+y/i*o;for(let x=0;x<=n;x++){let v=x/n*r;f.x=(t+e*Math.cos(m))*Math.cos(v),f.y=(t+e*Math.cos(m))*Math.sin(v),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),d.x=t*Math.cos(v),d.y=t*Math.sin(v),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(x/n),u.push(y/i)}}for(let y=1;y<=i;y++)for(let m=1;m<=n;m++){let x=(n+1)*y+m-1,v=(n+1)*(y-1)+m-1,E=(n+1)*(y-1)+m,_=(n+1)*y+m;l.push(x,v,_),l.push(v,E,_)}this.setIndex(l),this.setAttribute("position",new Vt(c,3)),this.setAttribute("normal",new Vt(h,3)),this.setAttribute("uv",new Vt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var sa=class s extends pe{constructor(t=new ia(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,i=1,n=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:n,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new N,l=new N,c=new _t,h=new N,u=[],d=[],f=[],p=[];y(),this.setIndex(p),this.setAttribute("position",new Vt(u,3)),this.setAttribute("normal",new Vt(d,3)),this.setAttribute("uv",new Vt(f,2));function y(){for(let E=0;E<e;E++)m(E);m(r===!1?e:0),v(),x()}function m(E){h=t.getPointAt(E/e,h);let _=a.normals[E],M=a.binormals[E];for(let w=0;w<=n;w++){let g=w/n*Math.PI*2,b=Math.sin(g),C=-Math.cos(g);l.x=C*_.x+b*M.x,l.y=C*_.y+b*M.y,l.z=C*_.z+b*M.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}function x(){for(let E=1;E<=e;E++)for(let _=1;_<=n;_++){let M=(n+1)*(E-1)+(_-1),w=(n+1)*E+(_-1),g=(n+1)*E+_,b=(n+1)*(E-1)+_;p.push(M,w,b),p.push(w,g,b)}}function v(){for(let E=0;E<=e;E++)for(let _=0;_<=n;_++)c.x=E/e,c.y=_/n,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new P0[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Ns(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(wd(n))n.isRenderTargetTexture?(kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(wd(n[0])){let r=[];for(let a=0,o=n.length;a<o;a++)r[a]=n[a].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function li(s){let t={};for(let e=0;e<s.length;e++){let i=Ns(s[e]);for(let n in i)t[n]=i[n]}return t}function wd(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function L0(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Gh(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}var df={clone:Ns,merge:li},D0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,N0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Se=class extends Fn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=D0,this.fragmentShader=N0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ns(t.uniforms),this.uniformsGroups=L0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new Pt().setHex(n.value);break;case"v2":this.uniforms[i].value=new _t().fromArray(n.value);break;case"v3":this.uniforms[i].value=new N().fromArray(n.value);break;case"v4":this.uniforms[i].value=new ve().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Gt().fromArray(n.value);break;case"m4":this.uniforms[i].value=new ie().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Oo=class extends Se{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var zo=class extends Fn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Jd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Bo=class extends Fn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Qs(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function ao(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var ts=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let a=0;a!==n;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ho=class extends ts{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:oh,endingEnd:oh}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,a=t+1,o=n[r],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case lh:r=t,o=2*e-i;break;case ch:r=n.length-2,o=e+n[r]-n[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case lh:a=t,l=2*i-e;break;case ch:a=1,l=i+n[1]-n[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-e)/(n-e),y=p*p,m=y*p,x=-d*m+2*d*y-d*p,v=(1+d)*m+(-1.5-2*d)*y+(-.5+d)*p+1,E=(-1-f)*m+(1.5+f)*y+.5*p,_=f*m-f*y;for(let M=0;M!==o;++M)r[M]=x*a[h+M]+v*a[c+M]+E*a[l+M]+_*a[u+M];return r}},Go=class extends ts{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(n-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Vo=class extends ts{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},Wo=class extends ts{interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-e)/(n-e),y=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*y+a[l+m]*p;return r}let d=o*2,f=t-1;for(let p=0;p!==o;++p){let y=a[c+p],m=a[l+p],x=f*d+p*2,v=u[x],E=u[x+1],_=t*d+p*2,M=h[_],w=h[_+1],g=U0(i,e,v,M,n);r[p]=ff(g,y,E,w,m)}return r}};function ff(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function k0(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function U0(s,t,e,i,n){let r=(s-t)/(n-t);for(let a=0;a<8;a++){let o=ff(r,t,e,i,n)-s;if(Math.abs(o)<1e-10)break;let l=k0(r,t,e,i,n);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Ei=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Qs(e,this.TimeBufferType),this.values=Qs(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Qs(t.times,Array),values:Qs(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),ao(t.settings)&&(i.settings={inTangents:Qs(t.settings.inTangents,Array),outTangents:Qs(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Vo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Go(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ho(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Wo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Br:e=this.InterpolantFactoryMethodDiscrete;break;case bo:e=this.InterpolantFactoryMethodLinear;break;case ho:e=this.InterpolantFactoryMethodSmooth;break;case ah:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return kt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Br;case this.InterpolantFactoryMethodLinear:return bo;case this.InterpolantFactoryMethodSmooth:return ho;case this.InterpolantFactoryMethodBezier:return ah}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;ao(this.settings)&&(Md(this.settings.inTangents,t),Md(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;ao(this.settings)&&(Sd(this.settings.inTangents,t),Sd(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(zt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){zt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){zt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(n!==void 0&&t0(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){zt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===ho,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(n)l=!0;else{let u=o*i,d=u-i,f=u+i;for(let p=0;p!==i;++p){let y=e[u+p];if(y!==e[d+p]||y!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,ao(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Md(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]+=t}function Sd(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}Ei.prototype.ValueTypeName="";Ei.prototype.TimeBufferType=Float32Array;Ei.prototype.ValueBufferType=Float32Array;Ei.prototype.DefaultInterpolation=bo;var es=class extends Ei{constructor(t,e,i){super(t,e,i)}};es.prototype.ValueTypeName="bool";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=Br;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var qo=class extends Ei{constructor(t,e,i,n){super(t,e,i,n)}};qo.prototype.ValueTypeName="color";var Xo=class extends Ei{constructor(t,e,i,n){super(t,e,i,n)}};Xo.prototype.ValueTypeName="number";var Yo=class extends ts{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(n-e),c=t*o;for(let h=c+o;c!==h;c+=4)Qt.slerpFlat(r,0,a,c-o,a,c,l);return r}},ra=class extends Ei{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new Yo(this.times,this.values,this.getValueSize(),t)}};ra.prototype.ValueTypeName="quaternion";ra.prototype.InterpolantFactoryMethodSmooth=void 0;var is=class extends Ei{constructor(t,e,i){super(t,e,i)}};is.prototype.ValueTypeName="string";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=Br;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var $o=class extends Ei{constructor(t,e,i,n){super(t,e,i,n)}};$o.prototype.ValueTypeName="vector";var Zo=class{constructor(t,e,i){let n=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&n.onStart!==void 0&&n.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},pf=new Zo,Ko=class{constructor(t){this.manager=t!==void 0?t:pf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ko.DEFAULT_MATERIAL_NAME="__DEFAULT";var oo=new N,lo=new Qt,dn=new N,aa=class extends Ui{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ie,this.projectionMatrix=new ie,this.projectionMatrixInverse=new ie,this.coordinateSystem=ki,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(oo,lo,dn),dn.x===1&&dn.y===1&&dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oo,lo,dn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let n=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(oo,lo,dn),dn.x===1&&dn.y===1&&dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oo,lo,dn.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}},Qn=new N,Td=new _t,Ed=new _t,fi=class extends aa{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=wo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Dc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return wo*2*Math.atan(Math.tan(Dc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Qn.x,Qn.y).multiplyScalar(-t/Qn.z),Qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Qn.x,Qn.y).multiplyScalar(-t/Qn.z)}getViewSize(t,e){return this.getViewBounds(t,Td,Ed),e.subVectors(Ed,Td)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Dc*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*n/l,e-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Jo=class extends aa{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var js=-90,tr=1,hr=class extends Ui{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new fi(js,tr,t,e);n.layers=this.layers,this.add(n);let r=new fi(js,tr,t,e);r.layers=this.layers,this.add(r);let a=new fi(js,tr,t,e);a.layers=this.layers,this.add(a);let o=new fi(js,tr,t,e);o.layers=this.layers,this.add(o);let l=new fi(js,tr,t,e);l.layers=this.layers,this.add(l);let c=new fi(js,tr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===ki)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Gr)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=y,t.setRenderTarget(i,5,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Qo=class extends fi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Vh="\\[\\]\\.:\\/",F0=new RegExp("["+Vh+"]","g"),Wh="[^"+Vh+"]",O0="[^"+Vh.replace("\\.","")+"]",z0=/((?:WC+[\/:])*)/.source.replace("WC",Wh),B0=/(WCOD+)?/.source.replace("WCOD",O0),H0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wh),G0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wh),V0=new RegExp("^"+z0+B0+H0+G0+"$"),W0=["material","materials","bones","map"],co=["__proto__","constructor","prototype"],uh=class{constructor(t,e,i){let n=i||Me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Me=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(F0,"")}static parseTrackName(t){let e=V0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);W0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){kt("PropertyBinding: No target node found for track: "+this.path+".");return}if(co.includes(i)||co.includes(e.objectIndex)||co.includes(n)||co.includes(r)){zt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[n];if(a===void 0){let c=e.nodeName;zt("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){zt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Me.Composite=uh;Me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Me.prototype.GetterByBindingType=[Me.prototype._getValue_direct,Me.prototype._getValue_array,Me.prototype._getValue_arrayElement,Me.prototype._getValue_toArray];Me.prototype.SetterByBindingTypeAndVersioning=[[Me.prototype._setValue_direct,Me.prototype._setValue_direct_setNeedsUpdate,Me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_array,Me.prototype._setValue_array_setNeedsUpdate,Me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_arrayElement,Me.prototype._setValue_arrayElement_setNeedsUpdate,Me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_fromArray,Me.prototype._setValue_fromArray_setNeedsUpdate,Me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _v=new Float32Array(1);var dh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};function qh(s,t,e,i){let n=q0(i);switch(e){case Lh:return s*t;case nl:return s*t/n.components*n.byteLength;case sl:return s*t/n.components*n.byteLength;case ss:return s*t*2/n.components*n.byteLength;case rl:return s*t*2/n.components*n.byteLength;case Dh:return s*t*3/n.components*n.byteLength;case sn:return s*t*4/n.components*n.byteLength;case al:return s*t*4/n.components*n.byteLength;case ha:case ua:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case da:case fa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ll:case hl:return Math.max(s,16)*Math.max(t,8)/4;case ol:case cl:return Math.max(s,8)*Math.max(t,8)/2;case ul:case dl:case pl:case ml:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case fl:case pa:case gl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case xl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case yl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case vl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case _l:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case bl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case wl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Ml:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Sl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Tl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case El:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Al:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Rl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Cl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Il:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Pl:case Ll:case Dl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Nl:case kl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case ma:case Ul:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function q0(s){switch(s){case Ai:case Rh:return{byteLength:1,components:1};case fr:case Ch:case nn:return{byteLength:2,components:1};case el:case il:return{byteLength:2,components:4};case en:case tl:case Ri:return{byteLength:4,components:1};case Ih:case Ph:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Uf(){let s=null,t=!1,e=null,i=null;function n(r,a){i=s.requestAnimationFrame(n),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Y0(s){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=s.HALF_FLOAT;else if(h instanceof Uint16Array)p=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=s.SHORT;else if(h instanceof Uint32Array)p=s.UNSIGNED_INT;else if(h instanceof Int32Array)p=s.INT;else if(h instanceof Int8Array)p=s.BYTE;else if(h instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){let u=c.array,d=c.updateRanges;if(s.bindBuffer(h,l),d.length===0)s.bufferSubData(h,0,u);else{d.sort(n);let f=0;for(let p=1;p<d.length;p++){let y=d[f],m=d[p];m.start<=y.start+y.count+1?y.count=Math.max(y.count,m.start+m.count-y.start):(++f,d[f]=m)}d.length=f+1;for(let p=0,y=d.length;p<y;p++){let m=d[p];s.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var $0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Z0=`#ifdef USE_ALPHAHASH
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
#endif`,K0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,J0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Q0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,j0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tm=`#ifdef USE_AOMAP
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
#endif`,em=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,im=`#ifdef USE_BATCHING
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
#endif`,nm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,am=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,om=`#ifdef USE_IRIDESCENCE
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
#endif`,lm=`#ifdef USE_BUMPMAP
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
#endif`,cm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,um=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,dm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,pm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,mm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,gm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,xm=`#define PI 3.141592653589793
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
} // validated`,ym=`vec3 transformedNormal = objectNormal;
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
#endif`,vm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_m=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Mm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Sm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Tm=`#ifdef USE_ENVMAP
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
#endif`,Em=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Am=`#ifdef USE_ENVMAP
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
#endif`,Rm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cm=`#ifdef USE_ENVMAP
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
#endif`,Im=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Pm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Lm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Dm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Nm=`#ifdef USE_GRADIENTMAP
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
}`,km=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Um=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Om=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,zm=`#ifdef USE_ANISOTROPY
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
#endif`,Bm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Wm=`PhysicalMaterial material;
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
#endif`,qm=`uniform sampler2D dfgLUT;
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
}`,Xm=`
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
#endif`,Ym=`#if defined( RE_IndirectDiffuse )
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
#endif`,$m=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Km=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,eg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ig=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ng=`#if defined( USE_POINTS_UV )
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
#endif`,sg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ag=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,og=`#if defined( USE_MORPHCOLORS )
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
#endif`,lg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cg=`#ifdef USE_MORPHTARGETS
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
#endif`,hg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ug=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,dg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,fg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,gg=`#ifdef USE_NORMALMAP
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
#endif`,xg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_g=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,bg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Mg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Sg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Tg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Eg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ag=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Rg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Cg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ig=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Lg=`float getShadowMask() {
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
}`,Dg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ng=`#ifdef USE_SKINNING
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
#endif`,kg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ug=`#ifdef USE_SKINNING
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
#endif`,Fg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Og=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Bg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hg=`#ifdef USE_TRANSMISSION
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
#endif`,Gg=`#ifdef USE_TRANSMISSION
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
#endif`,Vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Yg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$g=`uniform sampler2D t2D;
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
}`,Zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kg=`uniform float backgroundBlurriness;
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
}`,Jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jg=`#include <common>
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
}`,t1=`#if DEPTH_PACKING == 3200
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
}`,e1=`#define DISTANCE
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
}`,i1=`#define DISTANCE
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
}`,n1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,s1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,r1=`uniform float scale;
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
}`,a1=`uniform vec3 diffuse;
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
}`,o1=`#include <common>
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
}`,l1=`uniform vec3 diffuse;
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
}`,c1=`#define LAMBERT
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
}`,h1=`#define LAMBERT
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
}`,u1=`#define MATCAP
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
}`,d1=`#define MATCAP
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
}`,f1=`#define NORMAL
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
}`,p1=`#define NORMAL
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
}`,m1=`#define PHONG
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
}`,g1=`#define PHONG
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
}`,x1=`#define STANDARD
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
}`,y1=`#define STANDARD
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
}`,v1=`#define TOON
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
}`,_1=`#define TOON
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
}`,b1=`uniform float size;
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
}`,w1=`uniform vec3 diffuse;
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
}`,M1=`#include <common>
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
}`,S1=`uniform vec3 color;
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
}`,T1=`uniform float rotation;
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
}`,E1=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:$0,alphahash_pars_fragment:Z0,alphamap_fragment:K0,alphamap_pars_fragment:J0,alphatest_fragment:Q0,alphatest_pars_fragment:j0,aomap_fragment:tm,aomap_pars_fragment:em,batching_pars_vertex:im,batching_vertex:nm,begin_vertex:sm,beginnormal_vertex:rm,bsdfs:am,iridescence_fragment:om,bumpmap_pars_fragment:lm,clipping_planes_fragment:cm,clipping_planes_pars_fragment:hm,clipping_planes_pars_vertex:um,clipping_planes_vertex:dm,color_fragment:fm,color_pars_fragment:pm,color_pars_vertex:mm,color_vertex:gm,common:xm,defaultnormal_vertex:ym,displacementmap_pars_vertex:vm,displacementmap_vertex:_m,emissivemap_fragment:bm,emissivemap_pars_fragment:wm,colorspace_fragment:Mm,colorspace_pars_fragment:Sm,envmap_fragment:Tm,envmap_common_pars_fragment:Em,envmap_pars_fragment:Am,envmap_pars_vertex:Rm,envmap_physical_pars_fragment:zm,envmap_vertex:Cm,fog_vertex:Im,fog_pars_vertex:Pm,fog_fragment:Lm,fog_pars_fragment:Dm,gradientmap_pars_fragment:Nm,lightmap_pars_fragment:km,lights_lambert_fragment:Um,lights_lambert_pars_fragment:Fm,lights_pars_begin:Om,lights_toon_fragment:Bm,lights_toon_pars_fragment:Hm,lights_phong_fragment:Gm,lights_phong_pars_fragment:Vm,lights_physical_fragment:Wm,lights_physical_pars_fragment:qm,lights_fragment_begin:Xm,lights_fragment_maps:Ym,lights_fragment_end:$m,lightprobes_pars_fragment:Zm,logdepthbuf_fragment:Km,logdepthbuf_pars_fragment:Jm,logdepthbuf_pars_vertex:Qm,logdepthbuf_vertex:jm,map_fragment:tg,map_pars_fragment:eg,map_particle_fragment:ig,map_particle_pars_fragment:ng,metalnessmap_fragment:sg,metalnessmap_pars_fragment:rg,morphinstance_vertex:ag,morphcolor_vertex:og,morphnormal_vertex:lg,morphtarget_pars_vertex:cg,morphtarget_vertex:hg,normal_fragment_begin:ug,normal_fragment_maps:dg,normal_pars_fragment:fg,normal_pars_vertex:pg,normal_vertex:mg,normalmap_pars_fragment:gg,clearcoat_normal_fragment_begin:xg,clearcoat_normal_fragment_maps:yg,clearcoat_pars_fragment:vg,iridescence_pars_fragment:_g,opaque_fragment:bg,packing:wg,premultiplied_alpha_fragment:Mg,project_vertex:Sg,dithering_fragment:Tg,dithering_pars_fragment:Eg,roughnessmap_fragment:Ag,roughnessmap_pars_fragment:Rg,shadowmap_pars_fragment:Cg,shadowmap_pars_vertex:Ig,shadowmap_vertex:Pg,shadowmask_pars_fragment:Lg,skinbase_vertex:Dg,skinning_pars_vertex:Ng,skinning_vertex:kg,skinnormal_vertex:Ug,specularmap_fragment:Fg,specularmap_pars_fragment:Og,tonemapping_fragment:zg,tonemapping_pars_fragment:Bg,transmission_fragment:Hg,transmission_pars_fragment:Gg,uv_pars_fragment:Vg,uv_pars_vertex:Wg,uv_vertex:qg,worldpos_vertex:Xg,background_vert:Yg,background_frag:$g,backgroundCube_vert:Zg,backgroundCube_frag:Kg,cube_vert:Jg,cube_frag:Qg,depth_vert:jg,depth_frag:t1,distance_vert:e1,distance_frag:i1,equirect_vert:n1,equirect_frag:s1,linedashed_vert:r1,linedashed_frag:a1,meshbasic_vert:o1,meshbasic_frag:l1,meshlambert_vert:c1,meshlambert_frag:h1,meshmatcap_vert:u1,meshmatcap_frag:d1,meshnormal_vert:f1,meshnormal_frag:p1,meshphong_vert:m1,meshphong_frag:g1,meshphysical_vert:x1,meshphysical_frag:y1,meshtoon_vert:v1,meshtoon_frag:_1,points_vert:b1,points_frag:w1,shadow_vert:M1,shadow_frag:S1,sprite_vert:T1,sprite_frag:E1},va=class extends Ti{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Qr(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new zn(5,5,5),r=new Se({name:"CubemapFromEquirect",uniforms:Ns(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ni,blending:Is});r.uniforms.tEquirect.value=e;let a=new Rt(n,r),o=e.minFilter;return e.minFilter===tn&&(e.minFilter=ei),new hr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}},Bl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new hr(1,10,null),this._boxMesh=new Rt(new zn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Bn||t.mapping===ns?(this._cubemapMaterial===null&&(this._cubemapMaterial=gf(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=mf(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Hl(s,t,e){return new va(s,{minFilter:tn,generateMipmaps:t,type:nn,colorSpace:ws,depthBuffer:e})}function mr(s,t,e){return new Se({name:s,uniforms:t,vertexShader:jt.cube_vert,fragmentShader:e,side:ni,blending:Is,depthTest:!1,depthWrite:!1})}function mf(s){return mr(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function gf(s){return mr(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var A1=256,xf=256,R1=512,$h=class{constructor(t){this._cubeMapGenerator=new Bl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let n=e*9-1,r=(n<0?Math.max(n+1,0):Math.pow(2,n))/64,a=Math.min(Math.max(Fl(6/r),16),A1),o=Math.min(2*a,xf),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Hl(a,!1,!1),i.texture.minFilter=ei);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=C1());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,n=t.mapping===Bn||t.mapping===ns?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Fl(n),xf),R1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Hl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function C1(){return mr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var mt={common:{diffuse:{value:new Pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new _t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new Pt(16777215)},opacity:{value:1},center:{value:new _t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},wn={basic:{uniforms:li([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:li([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Pt(0)},envMapIntensity:{value:1}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:li([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Pt(0)},specular:{value:new Pt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:li([mt.common,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.roughnessmap,mt.metalnessmap,mt.fog,mt.lights,{emissive:{value:new Pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:li([mt.common,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.gradientmap,mt.fog,mt.lights,{emissive:{value:new Pt(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:li([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:li([mt.points,mt.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:li([mt.common,mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:li([mt.common,mt.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:li([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:li([mt.sprite,mt.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distance:{uniforms:li([mt.common,mt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distance_vert,fragmentShader:jt.distance_frag},shadow:{uniforms:li([mt.lights,mt.fog,{color:{value:new Pt(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};wn.physical={uniforms:li([wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new _t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Gt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new Pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new _t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new Pt(0)},specularColor:{value:new Pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new _t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var Ol={r:0,b:0,g:0},I1=new ie,Ff=new Gt;Ff.set(-1,0,0,0,1,0,0,0,1);function P1(s,t,e,i,n,r){let a=new Pt(0),o=n===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,p=null;function y(M){let w=M.isScene===!0?M.background:null;if(w&&w.isTexture){let g=w.mapping;(g===Bn||g===ns||g===la||g===ca)&&M.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=m(M):w=t.get(w)}return w}function m(M){let w=M.background,g=f.get(M);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},f.set(M,g));let b=M.backgroundBlurriness;if(g.texture!==w||g.version!==w.pmremVersion||g.blurriness!==b){let C=w.image;if(!(C&&(w.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;p===null&&(p=new $h(s)),g.renderTarget=p.fromTexture(w,b,g.renderTarget),g.texture!==w&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),w.addEventListener("dispose",g.onTextureDispose),g.texture=w),g.version=w.pmremVersion,g.blurriness=b}return g.renderTarget.texture}function x(M){let w=!1,g=y(M);g===null?E(a,o):g&&g.isColor&&(E(g,1),w=!0);let b=s.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(M,w){let g=y(w);g&&g.isCubeTexture?(c===void 0&&(c=new Rt(new zn(1,1,1),new Se({name:"BackgroundCubeMaterial",uniforms:Ns(wn.backgroundCube.uniforms),vertexShader:wn.backgroundCube.vertexShader,fragmentShader:wn.backgroundCube.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(I1.makeRotationFromEuler(w.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ff),c.material.toneMapped=ae.getTransfer(g.colorSpace)!==me,(h!==g||u!==g.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=g,u=g.version,d=s.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new Rt(new Je(2,2),new Se({name:"BackgroundMaterial",uniforms:Ns(wn.background.uniforms),vertexShader:wn.background.vertexShader,fragmentShader:wn.background.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=ae.getTransfer(g.colorSpace)!==me,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||u!==g.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=g,u=g.version,d=s.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function E(M,w){M.getRGB(Ol,Gh(s)),e.buffers.color.setClear(Ol.r,Ol.g,Ol.b,w,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(M,w=1){a.set(M),o=w,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,E(a,o)},render:x,addToRenderList:v,dispose:_}}function L1(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=d(null),r=n,a=!1;function o(P,U,D,F,W){let $=!1,V=u(P,F,D,U);r!==V&&(r=V,c(r.object)),$=f(P,F,D,W),$&&p(P,F,D,W),W!==null&&t.update(W,s.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,_(P,U,D,F),W!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return s.createVertexArray()}function c(P){return s.bindVertexArray(P)}function h(P){return s.deleteVertexArray(P)}function u(P,U,D,F){let W=F.wireframe===!0,$=i[U.id];$===void 0&&($={},i[U.id]=$);let V=P.isInstancedMesh===!0?P.id:0,j=$[V];j===void 0&&(j={},$[V]=j);let X=j[D.id];X===void 0&&(X={},j[D.id]=X);let tt=X[W];return tt===void 0&&(tt=d(l()),X[W]=tt),tt}function d(P){let U=[],D=[],F=[];for(let W=0;W<e;W++)U[W]=0,D[W]=0,F[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:D,attributeDivisors:F,object:P,attributes:{},index:null}}function f(P,U,D,F){let W=r.attributes,$=U.attributes,V=0,j=D.getAttributes();for(let X in j)if(j[X].location>=0){let vt=W[X],wt=$[X];if(wt===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(wt=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(wt=P.instanceColor)),vt===void 0||vt.attribute!==wt||wt&&vt.data!==wt.data)return!0;V++}return r.attributesNum!==V||r.index!==F}function p(P,U,D,F){let W={},$=U.attributes,V=0,j=D.getAttributes();for(let X in j)if(j[X].location>=0){let vt=$[X];vt===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(vt=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(vt=P.instanceColor));let wt={};wt.attribute=vt,vt&&vt.data&&(wt.data=vt.data),W[X]=wt,V++}r.attributes=W,r.attributesNum=V,r.index=F}function y(){let P=r.newAttributes;for(let U=0,D=P.length;U<D;U++)P[U]=0}function m(P){x(P,0)}function x(P,U){let D=r.newAttributes,F=r.enabledAttributes,W=r.attributeDivisors;D[P]=1,F[P]===0&&(s.enableVertexAttribArray(P),F[P]=1),W[P]!==U&&(s.vertexAttribDivisor(P,U),W[P]=U)}function v(){let P=r.newAttributes,U=r.enabledAttributes;for(let D=0,F=U.length;D<F;D++)U[D]!==P[D]&&(s.disableVertexAttribArray(D),U[D]=0)}function E(P,U,D,F,W,$,V){V===!0?s.vertexAttribIPointer(P,U,D,W,$):s.vertexAttribPointer(P,U,D,F,W,$)}function _(P,U,D,F){y();let W=F.attributes,$=D.getAttributes(),V=U.defaultAttributeValues;for(let j in $){let X=$[j];if(X.location>=0){let tt=W[j];if(tt===void 0&&(j==="instanceMatrix"&&P.instanceMatrix&&(tt=P.instanceMatrix),j==="instanceColor"&&P.instanceColor&&(tt=P.instanceColor)),tt!==void 0){let vt=tt.normalized,wt=tt.itemSize,ne=t.get(tt);if(ne===void 0)continue;let J=ne.buffer,gt=ne.type,Tt=ne.bytesPerElement,Nt=gt===s.INT||gt===s.UNSIGNED_INT||tt.gpuType===tl;if(tt.isInterleavedBufferAttribute){let xt=tt.data,$t=xt.isInterleavedBuffer===!0?xt.stride:xt.itemSize,Oe=tt.offset;if(xt.isInstancedInterleavedBuffer||xt.isInstancedBufferAttribute){for(let Ut=0;Ut<X.locationSize;Ut++)x(X.location+Ut,xt.meshPerAttribute);P.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let Ut=0;Ut<X.locationSize;Ut++)m(X.location+Ut);s.bindBuffer(s.ARRAY_BUFFER,J);for(let Ut=0;Ut<X.locationSize;Ut++)E(X.location+Ut,wt/X.locationSize,gt,vt,$t*Tt,(Oe+wt/X.locationSize*Ut)*Tt,Nt)}else{if(tt.isInstancedBufferAttribute){for(let xt=0;xt<X.locationSize;xt++)x(X.location+xt,tt.meshPerAttribute);P.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let xt=0;xt<X.locationSize;xt++)m(X.location+xt);s.bindBuffer(s.ARRAY_BUFFER,J);for(let xt=0;xt<X.locationSize;xt++)E(X.location+xt,wt/X.locationSize,gt,vt,wt*Tt,wt/X.locationSize*xt*Tt,Nt)}}else if(V!==void 0){let vt=V[j];if(vt!==void 0)switch(vt.length){case 2:s.vertexAttrib2fv(X.location,vt);break;case 3:s.vertexAttrib3fv(X.location,vt);break;case 4:s.vertexAttrib4fv(X.location,vt);break;default:s.vertexAttrib1fv(X.location,vt)}}}}v()}function M(){C();for(let P in i){let U=i[P];for(let D in U){let F=U[D];for(let W in F){let $=F[W];for(let V in $)h($[V].object),delete $[V];delete F[W]}}delete i[P]}}function w(P){if(i[P.id]===void 0)return;let U=i[P.id];for(let D in U){let F=U[D];for(let W in F){let $=F[W];for(let V in $)h($[V].object),delete $[V];delete F[W]}}delete i[P.id]}function g(P){for(let U in i){let D=i[U];for(let F in D){let W=D[F];if(W[P.id]===void 0)continue;let $=W[P.id];for(let V in $)h($[V].object),delete $[V];delete W[P.id]}}}function b(P){for(let U in i){let D=i[U],F=P.isInstancedMesh===!0?P.id:0,W=D[F];if(W!==void 0){for(let $ in W){let V=W[$];for(let j in V)h(V[j].object),delete V[j];delete W[$]}delete D[F],Object.keys(D).length===0&&delete i[U]}}}function C(){R(),a=!0,r!==n&&(r=n,c(r.object))}function R(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:C,resetDefaultState:R,dispose:M,releaseStatesOfGeometry:w,releaseStatesOfObject:b,releaseStatesOfProgram:g,initAttributes:y,enableAttribute:m,disableUnusedAttributes:v}}function D1(s,t,e){let i;function n(l){i=l}function r(l,c){s.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,i,1)}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function N1(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(g){return!(g!==sn&&i.convert(g)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let b=g===nn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==Ai&&g!==Ri&&!b&&i.convert(g)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(kt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&kt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),x=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),E=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),M=s.getParameter(s.MAX_SAMPLES),w=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:v,maxVaryings:E,maxFragmentUniforms:_,maxSamples:M,samples:w}}function k1(s){let t=this,e=null,i=0,n=!1,r=!1,a=new Ji,o=new Gt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||n;return n=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,y=u.clipIntersection,m=u.clipShadows,x=s.get(u);if(!n||p===null||p.length===0||r&&!m)r?h(null):c();else{let v=r?0:i,E=v*4,_=x.clippingState||null;l.value=_,_=h(p,d,E,f);for(let M=0;M!==E;++M)_[M]=e[M];x.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,p){let y=u!==null?u.length:0,m=null;if(y!==0){if(m=l.value,p!==!0||m===null){let x=f+y*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<x)&&(m=new Float32Array(x));for(let E=0,_=f;E!==y;++E,_+=4)a.copy(u[E]).applyMatrix4(v,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}var yf=256,U1=3,F1=20,Of=256,zf=16,O1=3,z1=new N,B1=new Pt,Gl=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Bl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:a=256,position:o=z1}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(B1));let m=new hr(i,n,h);return m.position.copy(o),m.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(yf,Fl(t))}_fromTexture(t,e){t.mapping===Bn||t.mapping===ns?this._setSize(t.image.length===0?yf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Hl(t,!1,!1),i=Math.log2(t)-U1;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Hl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=H1(),this._integrationMaterial=G1());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/zf);for(let a=0;a<=i;a++){let o=s.lodToRoughness(a,i);if(a>i-O1)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Of*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=V1());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),n.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function H1(){return mr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Of}u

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
	`)}function G1(){return mr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:zf}},`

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
	`)}function V1(){return mr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${F1}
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
	`)}function W1(s){let t=new WeakMap,e=new WeakMap,i=null;function n(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===la||f===ca)if(t.has(d)){let p=t.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let y=new va(p.height);return y.fromEquirectangularTexture(s,d),t.set(d,y),d.addEventListener("dispose",c),o(y.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===la||f===ca,y=f===Bn||f===ns;if(p||y){let m=e.get(d),x=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return i===null&&(i=new Gl(s)),m=p?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let v=d.image;return p&&v&&v.height>0||y&&v&&l(v)?(i===null&&(i=new Gl(s)),m=p?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,f){return f===la?d.mapping=Bn:f===ca&&(d.mapping=ns),d}function l(d){let f=0,p=6;for(let y=0;y<p;y++)d[y]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function q1(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&pn("WebGLRenderer: "+i+" extension not supported."),n}}}function X1(s,t,e,i){let n={},r=new WeakMap,a=new FinalizationRegistry(p=>delete n[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete n[p.id],a.unregister(p);let y=r.get(p);y&&(t.remove(y),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,y){return n[y.id]!==void 0||(y.addEventListener("dispose",o),n[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(p){let y=p.attributes;for(let m in y)t.update(y[m],s.ARRAY_BUFFER)}function u(p){let y=p.index,m=p.attributes.position,x=0;if(m===void 0)return;let v=y!==null?y.count:m.count-1,E=m.count>=65535?Zr:$r,_=new E(Math.ceil(v/3)*6,1),M=_.array;if(y!==null){let g=y.array;x=y.version;for(let b=0,C=0;b<v;b+=3){let R=g[b+0],P=g[b+1],U=g[b+2];M[C++]=R,M[C++]=P,M[C++]=P,M[C++]=U,M[C++]=U,M[C++]=R}}else{x=m.version;for(let g=0,b=0;g<v;g+=3){let C=g+0,R=g+1,P=g+2;M[b++]=C,M[b++]=R,M[b++]=R,M[b++]=P,M[b++]=P,M[b++]=C}}_.version=x;let w=r.get(p);w&&t.remove(w),r.set(p,_)}function d(p){let y=r.get(p);if(y){let m=p.index;m!==null&&y.version<m.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in n){let y=n[p].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function Y1(s,t,e){let i;function n(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){s.drawElements(i,d,r,u*a),e.update(d,i,1)}function c(u,d,f){f!==0&&(s.drawElementsInstanced(i,d,r,u*a,f),e.update(d,i,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let y=0;for(let m=0;m<f;m++)y+=d[m];e.update(y,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function $1(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:zt("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function Z1(s,t,e){let i=new WeakMap,n=new ve;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let C=function(){g.dispose(),i.delete(o),o.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],E=0;f===!0&&(E=1),p===!0&&(E=2),y===!0&&(E=3);let _=o.attributes.position.count*E,M=1;_>t.maxTextureSize&&(M=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let w=new Float32Array(_*M*4*u),g=new Wr(w,_,M,u);g.type=Ri,g.needsUpdate=!0;let b=E*4;for(let R=0;R<u;R++){let P=m[R],U=x[R],D=v[R],F=_*M*4*R;for(let W=0;W<P.count;W++){let $=W*b;f===!0&&(n.fromBufferAttribute(P,W),w[F+$+0]=n.x,w[F+$+1]=n.y,w[F+$+2]=n.z,w[F+$+3]=0),p===!0&&(n.fromBufferAttribute(U,W),w[F+$+4]=n.x,w[F+$+5]=n.y,w[F+$+6]=n.z,w[F+$+7]=0),y===!0&&(n.fromBufferAttribute(D,W),w[F+$+8]=n.x,w[F+$+9]=n.y,w[F+$+10]=n.z,w[F+$+11]=D.itemSize===4?n.w:1)}}d={count:u,texture:g,size:new _t(_,M)},i.set(o,d),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function K1(s,t,e,i,n){let r=new WeakMap;function a(c){let h=n.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var J1={[vh]:"LINEAR_TONE_MAPPING",[_h]:"REINHARD_TONE_MAPPING",[bh]:"CINEON_TONE_MAPPING",[wh]:"ACES_FILMIC_TONE_MAPPING",[Sh]:"AGX_TONE_MAPPING",[Th]:"NEUTRAL_TONE_MAPPING",[Mh]:"CUSTOM_TONE_MAPPING"};function Q1(s,t,e,i,n,r){let a=new Ti(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new pe;h.setAttribute("position",new Vt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Vt([0,2,0,0,2,0],2));let u=new Oo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Rt(h,u),f=new Jo(-1,1,1,-1,0,1),p=null,y=null,m=!1,x,v=null,E=[],_=!1,M=performance.now();this.setSize=function(w,g){a.setSize(w,g),o!==null&&o.setSize(w,g),l!==null&&l.setSize(w,g);for(let b=0;b<E.length;b++){let C=E[b];C.setSize&&C.setSize(w,g)}},this.setEffects=function(w){E=w,_=E.length>0&&E[0].isRenderPass===!0;let g=a.width,b=a.height;E.length>0&&o===null&&(o=new Ti(g,b,{type:nn,depthBuffer:!1,stencilBuffer:!1}),l=new Ti(g,b,{type:nn,depthBuffer:!1,stencilBuffer:!1}));let C=n===!0&&E.some(R=>R.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new On(g,b),r===!0&&(c.format=_n,c.type=Ls)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let R=0;R<E.length;R++){let P=E[R];P.setSize&&P.setSize(g,b),C&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(w,g){if(m||w.toneMapping===vn&&E.length===0)return!1;if(v=g,g!==null){let b=g.width,C=g.height;(a.width!==b||a.height!==C)&&this.setSize(b,C)}return _===!1&&w.setRenderTarget(a),x=w.toneMapping,w.toneMapping=vn,!0},this.hasRenderPass=function(){return _},this.end=function(w){w.toneMapping=x,m=!0;let g=performance.now(),b=(g-M)/1e3;M=g;let C=a,R=o;for(let P=0;P<E.length;P++){let U=E[P];U.enabled!==!1&&(U.render(w,R,C,b),U.needsSwap!==!1&&(C=R,R=R===o?l:o))}if(p!==w.outputColorSpace||y!==w.toneMapping){p=w.outputColorSpace,y=w.toneMapping,u.defines={},ae.getTransfer(p)===me&&(u.defines.SRGB_TRANSFER="");let P=J1[y];P&&(u.defines[P]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=C.texture,w.setRenderTarget(v),w.render(d,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Bf=new pi,Hf=new On(1,1),Gf=new jr(1),Vf=new Wr,Wf=new To,qf=new Qr,vf=[],_f=[],bf=new Float32Array(16),wf=new Float32Array(9),Mf=new Float32Array(4);function gr(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=vf[n];if(r===void 0&&(r=new Float32Array(n),vf[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Ye(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function $e(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function Wl(s,t){let e=_f[t];e===void 0&&(e=new Int32Array(t),_f[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function j1(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function tx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;s.uniform2fv(this.addr,t),$e(e,t)}}function ex(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ye(e,t))return;s.uniform3fv(this.addr,t),$e(e,t)}}function ix(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;s.uniform4fv(this.addr,t),$e(e,t)}}function nx(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ye(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),$e(e,t)}else{if(Ye(e,i))return;Mf.set(i),s.uniformMatrix2fv(this.addr,!1,Mf),$e(e,i)}}function sx(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ye(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),$e(e,t)}else{if(Ye(e,i))return;wf.set(i),s.uniformMatrix3fv(this.addr,!1,wf),$e(e,i)}}function rx(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ye(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),$e(e,t)}else{if(Ye(e,i))return;bf.set(i),s.uniformMatrix4fv(this.addr,!1,bf),$e(e,i)}}function ax(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function ox(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;s.uniform2iv(this.addr,t),$e(e,t)}}function lx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;s.uniform3iv(this.addr,t),$e(e,t)}}function cx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;s.uniform4iv(this.addr,t),$e(e,t)}}function hx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function ux(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;s.uniform2uiv(this.addr,t),$e(e,t)}}function dx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;s.uniform3uiv(this.addr,t),$e(e,t)}}function fx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;s.uniform4uiv(this.addr,t),$e(e,t)}}function ql(s){return s.version===0&&(s.compareFunction=Fh,s.needsUpdate=!0),s}function px(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=ql(Hf):r=Bf,e.setTexture2D(t||r,n)}function mx(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Wf,n)}function gx(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=ql(Gf):r=qf,e.setTextureCube(t||r,n)}function xx(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Vf,n)}function yx(s){switch(s){case 5126:return j1;case 35664:return tx;case 35665:return ex;case 35666:return ix;case 35674:return nx;case 35675:return sx;case 35676:return rx;case 5124:case 35670:return ax;case 35667:case 35671:return ox;case 35668:case 35672:return lx;case 35669:case 35673:return cx;case 5125:return hx;case 36294:return ux;case 36295:return dx;case 36296:return fx;case 35678:case 36198:case 36298:case 36306:case 35682:return px;case 35679:case 36299:case 36307:return mx;case 35680:case 36300:case 36308:case 36293:return gx;case 36289:case 36303:case 36311:case 36292:return xx}}function vx(s,t){s.uniform1fv(this.addr,t)}function _x(s,t){let e=gr(t,this.size,2);s.uniform2fv(this.addr,e)}function bx(s,t){let e=gr(t,this.size,3);s.uniform3fv(this.addr,e)}function wx(s,t){let e=gr(t,this.size,4);s.uniform4fv(this.addr,e)}function Mx(s,t){let e=gr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Sx(s,t){let e=gr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Tx(s,t){let e=gr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Ex(s,t){s.uniform1iv(this.addr,t)}function Ax(s,t){s.uniform2iv(this.addr,t)}function Rx(s,t){s.uniform3iv(this.addr,t)}function Cx(s,t){s.uniform4iv(this.addr,t)}function Ix(s,t){s.uniform1uiv(this.addr,t)}function Px(s,t){s.uniform2uiv(this.addr,t)}function Lx(s,t){s.uniform3uiv(this.addr,t)}function Dx(s,t){s.uniform4uiv(this.addr,t)}function Nx(s,t,e){let i=this.cache,n=t.length,r=Wl(e,n);Ye(i,r)||(s.uniform1iv(this.addr,r),$e(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=ql(Hf):a=Bf;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,r[o])}function kx(s,t,e){let i=this.cache,n=t.length,r=Wl(e,n);Ye(i,r)||(s.uniform1iv(this.addr,r),$e(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||Wf,r[a])}function Ux(s,t,e){let i=this.cache,n=t.length,r=Wl(e,n);Ye(i,r)||(s.uniform1iv(this.addr,r),$e(i,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=ql(Gf):a=qf;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||a,r[o])}function Fx(s,t,e){let i=this.cache,n=t.length,r=Wl(e,n);Ye(i,r)||(s.uniform1iv(this.addr,r),$e(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||Vf,r[a])}function Ox(s){switch(s){case 5126:return vx;case 35664:return _x;case 35665:return bx;case 35666:return wx;case 35674:return Mx;case 35675:return Sx;case 35676:return Tx;case 5124:case 35670:return Ex;case 35667:case 35671:return Ax;case 35668:case 35672:return Rx;case 35669:case 35673:return Cx;case 5125:return Ix;case 36294:return Px;case 36295:return Lx;case 36296:return Dx;case 35678:case 36198:case 36298:case 36306:case 35682:return Nx;case 35679:case 36299:case 36307:return kx;case 35680:case 36300:case 36308:case 36293:return Ux;case 36289:case 36303:case 36311:case 36292:return Fx}}var Zh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=yx(e.type)}},Kh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ox(e.type)}},Jh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(t,e[o.id],i)}}},Xh=/(\w+)(\])?(\[|\.)?/g;function Sf(s,t){s.seq.push(t),s.map[t.id]=t}function zx(s,t,e){let i=s.name,n=i.length;for(Xh.lastIndex=0;;){let r=Xh.exec(i),a=Xh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){Sf(e,c===void 0?new Zh(o,s,t):new Kh(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new Jh(o),Sf(e,u)),e=u}}}var pr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);zx(o,l,this)}let n=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function Tf(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var Bx=37297,Hx=0;function Gx(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Ef=new Gt;function Vx(s){ae._getMatrix(Ef,ae.workingColorSpace,s);let t=`mat3( ${Ef.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(s)){case Hr:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return kt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Af(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Gx(s.getShaderSource(t),o)}else return r}function Wx(s,t){let e=Vx(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var qx={[vh]:"Linear",[_h]:"Reinhard",[bh]:"Cineon",[wh]:"ACESFilmic",[Sh]:"AgX",[Th]:"Neutral",[Mh]:"Custom"};function Xx(s,t){let e=qx[t];return e===void 0?(kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var zl=new N;function Yx(){ae.getLuminanceCoefficients(zl);let s=zl.x.toFixed(4),t=zl.y.toFixed(4),e=zl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $x(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ya).join(`
`)}function Zx(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Kx(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function ya(s){return s!==""}function Rf(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Cf(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Jx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qh(s){return s.replace(Jx,Qx)}function Qx(s,t){let e=jt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Qh(e)}var jx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function If(s){return s.replace(jx,ty)}function ty(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function Pf(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var ey={[oa]:"SHADOWMAP_TYPE_PCF",[ur]:"SHADOWMAP_TYPE_VSM"};function iy(s){return ey[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ny={[ns]:"ENVMAP_MODE_REFRACTION"};function sy(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":ny[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ry={[yh]:"ENVMAP_BLENDING_MULTIPLY",[$d]:"ENVMAP_BLENDING_MIX",[Zd]:"ENVMAP_BLENDING_ADD"};function ay(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":ry[s.combine]||"ENVMAP_BLENDING_NONE"}function oy(s,t,e,i){let n=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=iy(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=sy(e),u=ay(e),d=$x(e),f=Zx(r),p=n.createProgram(),y,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ya).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ya).join(`
`),m.length>0&&(m+=`
`)):(y=[Pf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ya).join(`
`),m=[Pf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==vn?"#define TONE_MAPPING":"",e.toneMapping!==vn?jt.tonemapping_pars_fragment:"",e.toneMapping!==vn?Xx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,Wx("linearToOutputTexel",e.outputColorSpace),Yx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ya).join(`
`)),a=Qh(a),a=Rf(a,e),a=Cf(a,e),o=Qh(o),o=Rf(o,e),o=Cf(o,e),a=If(a),o=If(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",e.glslVersion===Oh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Oh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=x+y+a,E=x+m+o,_=Tf(n,n.VERTEX_SHADER,v),M=Tf(n,n.FRAGMENT_SHADER,E);n.attachShader(p,_),n.attachShader(p,M),e.index0AttributeName!==void 0?n.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(p,0,"position"),n.linkProgram(p);function w(R){if(s.debug.checkShaderErrors){let P=n.getProgramInfoLog(p)||"",U=n.getShaderInfoLog(_)||"",D=n.getShaderInfoLog(M)||"",F=P.trim(),W=U.trim(),$=D.trim(),V=!0,j=!0;if(n.getProgramParameter(p,n.LINK_STATUS)===!1)if(V=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,p,_,M);else{let X=Af(n,_,"vertex"),tt=Af(n,M,"fragment");zt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(p,n.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+F+`
`+X+`
`+tt)}else F!==""?kt("WebGLProgram: Program Info Log:",F):(W===""||$==="")&&(j=!1);j&&(R.diagnostics={runnable:V,programLog:F,vertexShader:{log:W,prefix:y},fragmentShader:{log:$,prefix:m}})}n.deleteShader(_),n.deleteShader(M),g=new pr(n,p),b=Kx(n,p)}let g;this.getUniforms=function(){return g===void 0&&w(this),g};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=n.getProgramParameter(p,Bx)),C},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Hx++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=M,this}var ly=0,jh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new tu(t),e.set(t,i)),i}},tu=class{constructor(t){this.id=ly++,this.code=t,this.usedTimes=0}};function cy(s){return s===ss||s===pa||s===ma}function hy(s,t,e,i,n,r){let a=new qr,o=new jh,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return l.add(g),g===0?"uv":`uv${g}`}function p(g,b,C,R,P,U){let D=R.fog,F=P.geometry,W=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?R.environment:null,$=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,V=t.get(g.envMap||W,$),j=d[g.type],X=i.precision;g.precision!==null&&(X=i.getMaxPrecision(g.precision),X!==g.precision&&kt("WebGLProgram.getParameters:",g.precision,"not supported, using",X,"instead."));let tt=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,vt=tt!==void 0?tt.length:0,wt=0;F.morphAttributes.position!==void 0&&(wt=1),F.morphAttributes.normal!==void 0&&(wt=2),F.morphAttributes.color!==void 0&&(wt=3);let ne,J,gt,Tt;if(j){let pt=wn[j];ne=pt.vertexShader,J=pt.fragmentShader}else{ne=g.vertexShader,J=g.fragmentShader;let pt=o.getVertexShaderStage(g),Jt=o.getFragmentShaderStage(g);o.update(g,pt,Jt),gt=pt.id,Tt=Jt.id}let Nt=s.getRenderTarget(),xt=s.state.buffers.depth.getReversed(),$t=P.isInstancedMesh===!0,Oe=P.isBatchedMesh===!0,Ut=!!g.map,xe=!!g.matcap,Re=!!V,se=Re&&V.isPMREMTexture===!0,je=!!g.aoMap,Ne=!!g.lightMap,Ii=!!g.bumpMap&&g.wireframe===!1,Ce=!!g.normalMap,Wi=!!g.displacementMap,ti=!!g.emissiveMap,wi=!!g.metalnessMap,Pi=!!g.roughnessMap,Li=g.anisotropy>0,k=g.clearcoat>0,Di=g.diffuseRoughness>0,Ie=g.dispersion>0,Pe=g.retroreflectivity>0,lt=g.iridescence>0,Ve=g.sheen>0,Ft=g.transmission>0,Xt=Li&&!!g.anisotropyMap,A=k&&!!g.clearcoatMap,S=k&&!!g.clearcoatNormalMap,B=k&&!!g.clearcoatRoughnessMap,et=Di&&!!g.diffuseRoughnessMap,Q=lt&&!!g.iridescenceMap,rt=lt&&!!g.iridescenceThicknessMap,ct=Ve&&!!g.sheenColorMap,Z=Ve&&!!g.sheenRoughnessMap,K=!!g.specularMap,at=!!g.specularColorMap,Mt=!!g.specularIntensityMap,I=Ft&&!!g.transmissionMap,Y=Ft&&!!g.thicknessMap,it=!!g.gradientMap,st=!!g.alphaMap,dt=g.alphaTest>0,ft=!!g.alphaHash,Ot=!!g.extensions,nt=vn;g.toneMapped&&(Nt===null||Nt.isXRRenderTarget===!0)&&(nt=s.toneMapping);let Kt=se?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,It={shaderID:j,shaderType:g.type,shaderName:g.name,vertexShader:ne,fragmentShader:J,defines:g.defines,customVertexShaderID:gt,customFragmentShaderID:Tt,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:X,batching:Oe,batchingColor:Oe&&P._colorsTexture!==null,instancing:$t,instancingColor:$t&&P.instanceColor!==null,instancingMorph:$t&&P.morphTexture!==null,outputColorSpace:Nt===null?s.outputColorSpace:Nt.isXRRenderTarget===!0?Nt.texture.colorSpace:ae.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Ut,matcap:xe,envMap:Re,envMapMode:Re&&V.mapping,envMapPMREM:se,envMapMaxLod:se?Kt.length-1:null,envMapSize:se?Kt[0].width:null,aoMap:je,lightMap:Ne,bumpMap:Ii,normalMap:Ce,displacementMap:Wi,emissiveMap:ti,normalMapObjectSpace:Ce&&g.normalMapType===Qd,normalMapTangentSpace:Ce&&g.normalMapType===Nh,packedNormalMap:Ce&&g.normalMapType===Nh&&cy(g.normalMap.format),metalnessMap:wi,roughnessMap:Pi,anisotropy:Li,anisotropyMap:Xt,clearcoat:k,clearcoatMap:A,clearcoatNormalMap:S,clearcoatRoughnessMap:B,diffuseRoughness:Di,diffuseRoughnessMap:et,dispersion:Ie,retroreflection:Pe,iridescence:lt,iridescenceMap:Q,iridescenceThicknessMap:rt,sheen:Ve,sheenColorMap:ct,sheenRoughnessMap:Z,specularMap:K,specularColorMap:at,specularIntensityMap:Mt,transmission:Ft,transmissionMap:I,thicknessMap:Y,gradientMap:it,opaque:g.transparent===!1&&g.blending===dr&&g.alphaToCoverage===!1,alphaMap:st,alphaTest:dt,alphaHash:ft,combine:g.combine,mapUv:Ut&&f(g.map.channel),aoMapUv:je&&f(g.aoMap.channel),lightMapUv:Ne&&f(g.lightMap.channel),bumpMapUv:Ii&&f(g.bumpMap.channel),normalMapUv:Ce&&f(g.normalMap.channel),displacementMapUv:Wi&&f(g.displacementMap.channel),emissiveMapUv:ti&&f(g.emissiveMap.channel),metalnessMapUv:wi&&f(g.metalnessMap.channel),roughnessMapUv:Pi&&f(g.roughnessMap.channel),anisotropyMapUv:Xt&&f(g.anisotropyMap.channel),clearcoatMapUv:A&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:S&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:ct&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:Z&&f(g.sheenRoughnessMap.channel),specularMapUv:K&&f(g.specularMap.channel),specularColorMapUv:at&&f(g.specularColorMap.channel),specularIntensityMapUv:Mt&&f(g.specularIntensityMap.channel),transmissionMapUv:I&&f(g.transmissionMap.channel),thicknessMapUv:Y&&f(g.thicknessMap.channel),alphaMapUv:st&&f(g.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Ce||Li),vertexNormals:!!F.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!F.attributes.uv&&(Ut||st),fog:!!D,useFog:g.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||F.attributes.normal===void 0&&Ce===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:xt,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:wt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(pt=>pt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:nt,decodeVideoTexture:Ut&&g.map.isVideoTexture===!0&&ae.getTransfer(g.map.colorSpace)===me,decodeVideoTextureEmissive:ti&&g.emissiveMap.isVideoTexture===!0&&ae.getTransfer(g.emissiveMap.colorSpace)===me,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Xe,flipSided:g.side===ni,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Ot&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&g.extensions.multiDraw===!0||Oe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return It.vertexUv1s=l.has(1),It.vertexUv2s=l.has(2),It.vertexUv3s=l.has(3),l.clear(),It}function y(g){let b=[];if(g.shaderID?b.push(g.shaderID):(b.push(g.customVertexShaderID),b.push(g.customFragmentShaderID)),g.defines!==void 0)for(let C in g.defines)b.push(C),b.push(g.defines[C]);return g.isRawShaderMaterial===!1&&(m(b,g),x(b,g)),b.push(g.customProgramCacheKey),b.join()}function m(g,b){g.push(b.precision),g.push(b.outputColorSpace),g.push(b.envMapMode),g.push(b.envMapPMREM),g.push(b.envMapMaxLod),g.push(b.envMapSize),g.push(b.mapUv),g.push(b.alphaMapUv),g.push(b.lightMapUv),g.push(b.aoMapUv),g.push(b.bumpMapUv),g.push(b.normalMapUv),g.push(b.displacementMapUv),g.push(b.emissiveMapUv),g.push(b.metalnessMapUv),g.push(b.roughnessMapUv),g.push(b.anisotropyMapUv),g.push(b.clearcoatMapUv),g.push(b.clearcoatNormalMapUv),g.push(b.clearcoatRoughnessMapUv),g.push(b.diffuseRoughnessMapUv),g.push(b.iridescenceMapUv),g.push(b.iridescenceThicknessMapUv),g.push(b.sheenColorMapUv),g.push(b.sheenRoughnessMapUv),g.push(b.specularMapUv),g.push(b.specularColorMapUv),g.push(b.specularIntensityMapUv),g.push(b.transmissionMapUv),g.push(b.thicknessMapUv),g.push(b.combine),g.push(b.fogExp2),g.push(b.sizeAttenuation),g.push(b.morphTargetsCount),g.push(b.numSunLights),g.push(b.numDirLights),g.push(b.numPointLights),g.push(b.numSpotLights),g.push(b.numSpotLightMaps),g.push(b.numHemiLights),g.push(b.numRectAreaLights),g.push(b.numSunLightShadows),g.push(b.numDirLightShadows),g.push(b.numPointLightShadows),g.push(b.numSpotLightShadows),g.push(b.numSpotLightShadowsWithMaps),g.push(b.numLightProbeGrids),g.push(b.shadowMapType),g.push(b.toneMapping),g.push(b.numClippingPlanes),g.push(b.numClipIntersection),g.push(b.depthPacking)}function x(g,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function v(g){let b=d[g.type],C;if(b){let R=wn[b];C=df.clone(R.uniforms)}else C=g.uniforms;return C}function E(g,b){let C=h.get(b);return C!==void 0?++C.usedTimes:(C=new oy(s,b,g,n),c.push(C),h.set(b,C)),C}function _(g){if(--g.usedTimes===0){let b=c.indexOf(g);c[b]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function M(g){o.remove(g)}function w(){o.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:v,acquireProgram:E,releaseProgram:_,releaseShaderCache:M,programs:c,dispose:w}}function uy(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function dy(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Lf(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Df(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,y,m,x){let v=s[t];return v===void 0?(v={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:y,renderOrder:d.renderOrder,z:m,group:x},s[t]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=p,v.materialVariant=a(d),v.groupOrder=y,v.renderOrder=d.renderOrder,v.z=m,v.group=x),t++,v}function l(d,f,p,y,m,x,v){v.reversedDepth===!0&&(m=-m);let E=o(d,f,p,y,m,x);p.transmission>0?i.push(E):p.transparent===!0?n.push(E):e.push(E)}function c(d,f,p,y,m,x){let v=o(d,f,p,y,m,x);p.transmission>0?i.unshift(v):p.transparent===!0?n.unshift(v):e.unshift(v)}function h(d,f){e.length>1&&e.sort(d||dy),i.length>1&&i.sort(f||Lf),n.length>1&&n.sort(f||Lf)}function u(){for(let d=t,f=s.length;d<f;d++){let p=s[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:l,unshift:c,finish:u,sort:h}}function fy(){let s=new WeakMap;function t(i,n){let r=s.get(i),a;return r===void 0?(a=new Df,s.set(i,[a])):n>=r.length?(a=new Df,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function py(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new N,color:new Pt};break;case"SpotLight":e={position:new N,direction:new N,color:new Pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Pt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Pt,groundColor:new Pt};break;case"RectAreaLight":e={color:new Pt,position:new N,halfWidth:new N,halfHeight:new N};break}return s[t.id]=e,e}}}function my(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var gy=0;function xy(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function yy(s){let t=new py,e=my(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},n=new N,r=new ie,a=new ie;function o(c){let h=0,u=0,d=0,f=0,p=0,y=0,m=0,x=0,v=0,E=0,_=0,M=0,w=0,g=0,b=0,C=0;c.sort(xy);for(let P=0,U=c.length;P<U;P++){let D=c[P],F=D.color,W=D.intensity,$=D.distance,V=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===ss?V=D.shadow.map.texture:V=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=F.r*W,u+=F.g*W,d+=F.b*W;else if(D.isSunLight){let j=t.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let X=D.shadow,tt=e.get(D);tt.shadowIntensity=X.intensity,tt.shadowBias=X.bias,tt.shadowNormalBias=X.normalBias,tt.shadowRadius=X.radius,tt.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),i.sunShadow[p]=tt,i.sunShadowMap[p]=V;let vt=X.getViewportCount();for(let wt=0;wt<vt;wt++)i.sunShadowMatrix[y+wt]=X.getMatrix(wt),i.sunShadowCascade[y+wt]=X._cascadeData[wt];y+=vt,p++}i.sun[f]=j,f++}else if(D.isDirectionalLight){let j=t.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let X=D.shadow,tt=e.get(D);tt.shadowIntensity=X.intensity,tt.shadowBias=X.bias,tt.shadowNormalBias=X.normalBias,tt.shadowRadius=X.radius,tt.shadowMapSize=X.mapSize,i.directionalShadow[m]=tt,i.directionalShadowMap[m]=V,i.directionalShadowMatrix[m]=D.shadow.matrix,M++}i.directional[m]=j,m++}else if(D.isSpotLight){let j=t.get(D);j.position.setFromMatrixPosition(D.matrixWorld),j.color.copy(F).multiplyScalar(W),j.distance=$,j.coneCos=Math.cos(D.angle),j.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),j.decay=D.decay,i.spot[v]=j;let X=D.shadow;if(D.map&&(i.spotLightMap[b]=D.map,b++,X.updateMatrices(D),D.castShadow&&C++),i.spotLightMatrix[v]=X.matrix,D.castShadow){let tt=e.get(D);tt.shadowIntensity=X.intensity,tt.shadowBias=X.bias,tt.shadowNormalBias=X.normalBias,tt.shadowRadius=X.radius,tt.shadowMapSize=X.mapSize,i.spotShadow[v]=tt,i.spotShadowMap[v]=V,g++}v++}else if(D.isRectAreaLight){let j=t.get(D);j.color.copy(F).multiplyScalar(W),j.halfWidth.set(D.width*.5,0,0),j.halfHeight.set(0,D.height*.5,0),i.rectArea[E]=j,E++}else if(D.isPointLight){let j=t.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),j.distance=D.distance,j.decay=D.decay,D.castShadow){let X=D.shadow,tt=e.get(D);tt.shadowIntensity=X.intensity,tt.shadowBias=X.bias,tt.shadowNormalBias=X.normalBias,tt.shadowRadius=X.radius,tt.shadowMapSize=X.mapSize,tt.shadowCameraNear=X.camera.near,tt.shadowCameraFar=X.camera.far,i.pointShadow[x]=tt,i.pointShadowMap[x]=V,i.pointShadowMatrix[x]=D.shadow.matrix,w++}i.point[x]=j,x++}else if(D.isHemisphereLight){let j=t.get(D);j.skyColor.copy(D.color).multiplyScalar(W),j.groundColor.copy(D.groundColor).multiplyScalar(W),i.hemi[_]=j,_++}}E>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=mt.LTC_FLOAT_1,i.rectAreaLTC2=mt.LTC_FLOAT_2):(i.rectAreaLTC1=mt.LTC_HALF_1,i.rectAreaLTC2=mt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let R=i.hash;(R.sunLength!==f||R.directionalLength!==m||R.pointLength!==x||R.spotLength!==v||R.rectAreaLength!==E||R.hemiLength!==_||R.numSunShadows!==p||R.numDirectionalShadows!==M||R.numPointShadows!==w||R.numSpotShadows!==g||R.numSpotMaps!==b)&&(i.sun.length=f,i.directional.length=m,i.spot.length=v,i.rectArea.length=E,i.point.length=x,i.hemi.length=_,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.directionalShadowMatrix.length=M,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+b-C,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=C,R.sunLength=f,R.directionalLength=m,R.pointLength=x,R.spotLength=v,R.rectAreaLength=E,R.hemiLength=_,R.numSunShadows=p,R.numDirectionalShadows=M,R.numPointShadows=w,R.numSpotShadows=g,R.numSpotMaps=b,i.version=gy++)}function l(c,h){let u=0,d=0,f=0,p=0,y=0,m=0,x=h.matrixWorldInverse;for(let v=0,E=c.length;v<E;v++){let _=c[v];if(_.isSunLight){let M=i.sun[u];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(x),u++}else if(_.isDirectionalLight){let M=i.directional[d];M.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(n),M.direction.transformDirection(x),d++}else if(_.isSpotLight){let M=i.spot[p];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(x),M.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(n),M.direction.transformDirection(x),p++}else if(_.isRectAreaLight){let M=i.rectArea[y];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(x),a.identity(),r.copy(_.matrixWorld),r.premultiply(x),a.extractRotation(r),M.halfWidth.set(_.width*.5,0,0),M.halfHeight.set(0,_.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),y++}else if(_.isPointLight){let M=i.point[f];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(x),f++}else if(_.isHemisphereLight){let M=i.hemi[m];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(x),m++}}}return{setup:o,setupView:l,state:i}}function Nf(s){let t=new yy(s),e=[],i=[],n=[];function r(u){h.camera=u,e.length=0,i.length=0,n.length=0}function a(u){u.isLightProbeGrid?n.push(u):e.push(u)}function o(u){i.push(u)}function l(){t.setup(e),n.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function vy(s){let t=new WeakMap;function e(n,r=0){let a=t.get(n),o;return a===void 0?(o=new Nf(s),t.set(n,[o])):r>=a.length?(o=new Nf(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var _y=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,by=`uniform sampler2D shadow_pass;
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
}`,wy=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],My=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],kf=new ie,xa=new N,Yh=new N;function Sy(s,t,e){let i=new Ts,n=new _t,r=new _t,a=new ve,o=new zo,l=new Bo,c={},h=e.maxTextureSize,u={[yn]:ni,[ni]:yn,[Xe]:Xe},d=new Se({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _t},radius:{value:4}},vertexShader:_y,fragmentShader:by}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new pe;p.setAttribute("position",new Le(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Rt(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=oa;let x=this.type;this.render=function(w,g,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===Cd&&(kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=oa);let C=s.getRenderTarget(),R=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),U=s.state;U.setBlending(Is),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let D=x!==this.type;D&&g.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(W=>W.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,W=w.length;F<W;F++){let $=w[F],V=$.shadow;if(V===void 0){kt("WebGLShadowMap:",$,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;n.copy(V.mapSize);let j=V.getFrameExtents();n.multiply(j),r.copy(V.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/j.x),n.x=r.x*j.x,V.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/j.y),n.y=r.y*j.y,V.mapSize.y=r.y));let X=s.state.buffers.depth.getReversed();if(V.camera._reversedDepth=X,V.map===null||D===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===ur){if($.isPointLight){kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Ti(n.x,n.y,{format:ss,type:nn,minFilter:ei,magFilter:ei,generateMipmaps:!1}),V.map.texture.name=$.name+".shadowMap",V.map.depthTexture=new On(n.x,n.y,Ri),V.map.depthTexture.name=$.name+".shadowMapDepth",V.map.depthTexture.format=mn,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=De,V.map.depthTexture.magFilter=De}else $.isPointLight?(V.map=new va(n.x),V.map.depthTexture=new jr(n.x,en)):(V.map=new Ti(n.x,n.y),V.map.depthTexture=new On(n.x,n.y,en)),V.map.depthTexture.name=$.name+".shadowMap",V.map.depthTexture.format=mn,this.type===oa?(V.map.depthTexture.compareFunction=X?Uh:kh,V.map.depthTexture.minFilter=ei,V.map.depthTexture.magFilter=ei):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=De,V.map.depthTexture.magFilter=De);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==n.x||V.map.height!==n.y)&&V.map.setSize(n.x,n.y);let tt=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();$.isPointLight!==!0&&V.updateMatrices($,b);let vt=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:b.layers;for(let wt=0;wt<tt;wt++){let ne=V.getCamera(wt);if($.isPointLight){let J=V.camera,gt=V.matrix,Tt=$.distance||J.far;Tt!==J.far&&(J.far=Tt,J.updateProjectionMatrix()),xa.setFromMatrixPosition($.matrixWorld),J.position.copy(xa),Yh.copy(J.position),Yh.add(wy[wt]),J.up.copy(My[wt]),J.lookAt(Yh),J.updateMatrixWorld(),gt.makeTranslation(-xa.x,-xa.y,-xa.z),kf.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),V._frustum.setFromProjectionMatrix(kf,J.coordinateSystem,J.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)s.setRenderTarget(V.map,wt),s.clear();else{wt===0&&(s.setRenderTarget(V.map),s.clear());let J=V.getViewport(wt);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),U.viewport(a)}i=V.getFrustum(wt),_(g,b,ne,$,vt,this.type)}V.isPointLightShadow!==!0&&this.type===ur&&v(V,b),V.needsUpdate=!1}x=this.type,m.needsUpdate=!1,s.setRenderTarget(C,R,P)};function v(w,g){let b=t.update(y);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new Ti(n.x,n.y,{format:ss,type:nn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(g,null,b,d,y,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(g,null,b,f,y,null)}function E(w,g,b,C){let R=null,P=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)R=P;else if(R=b.isPointLight===!0?l:o,s.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let U=R.uuid,D=g.uuid,F=c[U];F===void 0&&(F={},c[U]=F);let W=F[D];W===void 0&&(W=R.clone(),F[D]=W,g.addEventListener("dispose",M)),R=W}if(R.visible=g.visible,R.wireframe=g.wireframe,C===ur?R.side=g.shadowSide!==null?g.shadowSide:g.side:R.side=g.shadowSide!==null?g.shadowSide:u[g.side],R.alphaMap=g.alphaMap,R.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,R.map=g.map,R.clipShadows=g.clipShadows,R.clippingPlanes=g.clippingPlanes,R.clipIntersection=g.clipIntersection,R.displacementMap=g.displacementMap,R.displacementScale=g.displacementScale,R.displacementBias=g.displacementBias,R.wireframeLinewidth=g.wireframeLinewidth,R.linewidth=g.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let U=s.properties.get(R);U.light=b}return R}function _(w,g,b,C,R,P){if(w.visible===!1)return;if(w.layers.test(R)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&P===ur)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);let F=t.update(w),W=w.material;if(Array.isArray(W)){let $=F.groups;for(let V=0,j=$.length;V<j;V++){let X=$[V],tt=W[X.materialIndex];if(tt&&tt.visible){let vt=E(w,tt,C,P);w.onBeforeShadow(s,w,g,b,F,vt,X),s.renderBufferDirect(b,null,F,vt,w,X),w.onAfterShadow(s,w,g,b,F,vt,X)}}}else if(W.visible){let $=E(w,W,C,P);w.onBeforeShadow(s,w,g,b,F,$,null),s.renderBufferDirect(b,null,F,$,w,null),w.onAfterShadow(s,w,g,b,F,$,null)}}let D=w.children;for(let F=0,W=D.length;F<W;F++)_(D[F],g,b,C,R,P)}function M(w){w.target.removeEventListener("dispose",M);for(let b in c){let C=c[b],R=w.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function Ty(s,t){function e(){let I=!1,Y=new ve,it=null,st=new ve(0,0,0,0);return{setMask:function(dt){it!==dt&&!I&&(s.colorMask(dt,dt,dt,dt),it=dt)},setLocked:function(dt){I=dt},setClear:function(dt,ft,Ot,nt,Kt){Kt===!0&&(dt*=nt,ft*=nt,Ot*=nt),Y.set(dt,ft,Ot,nt),st.equals(Y)===!1&&(s.clearColor(dt,ft,Ot,nt),st.copy(Y))},reset:function(){I=!1,it=null,st.set(-1,0,0,0)}}}function i(){let I=!1,Y=!1,it=null,st=null,dt=null;return{setReversed:function(ft){if(Y!==ft){let Ot=t.get("EXT_clip_control");ft?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT),Y=ft;let nt=dt;dt=null,this.setClear(nt)}},getReversed:function(){return Y},setTest:function(ft){ft?xt(s.DEPTH_TEST):$t(s.DEPTH_TEST)},setMask:function(ft){it!==ft&&!I&&(s.depthMask(ft),it=ft)},setFunc:function(ft){if(Y&&(ft=hf[ft]),st!==ft){switch(ft){case fo:s.depthFunc(s.NEVER);break;case po:s.depthFunc(s.ALWAYS);break;case mo:s.depthFunc(s.LESS);break;case ir:s.depthFunc(s.LEQUAL);break;case go:s.depthFunc(s.EQUAL);break;case xo:s.depthFunc(s.GEQUAL);break;case yo:s.depthFunc(s.GREATER);break;case vo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}st=ft}},setLocked:function(ft){I=ft},setClear:function(ft){dt!==ft&&(dt=ft,Y&&(ft=1-ft),s.clearDepth(ft))},reset:function(){I=!1,it=null,st=null,dt=null,Y=!1}}}function n(){let I=!1,Y=null,it=null,st=null,dt=null,ft=null,Ot=null,nt=null,Kt=null;return{setTest:function(It){I||(It?xt(s.STENCIL_TEST):$t(s.STENCIL_TEST))},setMask:function(It){Y!==It&&!I&&(s.stencilMask(It),Y=It)},setFunc:function(It,pt,Jt){(it!==It||st!==pt||dt!==Jt)&&(s.stencilFunc(It,pt,Jt),it=It,st=pt,dt=Jt)},setOp:function(It,pt,Jt){(ft!==It||Ot!==pt||nt!==Jt)&&(s.stencilOp(It,pt,Jt),ft=It,Ot=pt,nt=Jt)},setLocked:function(It){I=It},setClear:function(It){Kt!==It&&(s.clearStencil(It),Kt=It)},reset:function(){I=!1,Y=null,it=null,st=null,dt=null,ft=null,Ot=null,nt=null,Kt=null}}}let r=new e,a=new i,o=new n,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],y=null,m=!1,x=null,v=null,E=null,_=null,M=null,w=null,g=null,b=new Pt(0,0,0),C=0,R=!1,P=null,U=null,D=null,F=null,W=null,$=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,j=0,X=s.getParameter(s.VERSION);X.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(X)[1]),V=j>=1):X.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),V=j>=2);let tt=null,vt={},wt=s.getParameter(s.SCISSOR_BOX),ne=s.getParameter(s.VIEWPORT),J=new ve().fromArray(wt),gt=new ve().fromArray(ne);function Tt(I,Y,it,st){let dt=new Uint8Array(4),ft=s.createTexture();s.bindTexture(I,ft),s.texParameteri(I,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(I,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ot=0;Ot<it;Ot++)I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY?s.texImage3D(Y,0,s.RGBA,1,1,st,0,s.RGBA,s.UNSIGNED_BYTE,dt):s.texImage2D(Y+Ot,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,dt);return ft}let Nt={};Nt[s.TEXTURE_2D]=Tt(s.TEXTURE_2D,s.TEXTURE_2D,1),Nt[s.TEXTURE_CUBE_MAP]=Tt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Nt[s.TEXTURE_2D_ARRAY]=Tt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Nt[s.TEXTURE_3D]=Tt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),xt(s.DEPTH_TEST),a.setFunc(ir),Ce(!1),Wi(fh),xt(s.CULL_FACE),Ne(Is);function xt(I){h[I]!==!0&&(s.enable(I),h[I]=!0)}function $t(I){h[I]!==!1&&(s.disable(I),h[I]=!1)}function Oe(I,Y){return I===s.FRAMEBUFFER?d[s.DRAW_FRAMEBUFFER]===Y&&d[s.READ_FRAMEBUFFER]===Y?!1:(s.bindFramebuffer(s.FRAMEBUFFER,Y),d[s.DRAW_FRAMEBUFFER]=Y,d[s.READ_FRAMEBUFFER]=Y,!0):d[I]===Y?!1:(s.bindFramebuffer(I,Y),d[I]=Y,!0)}function Ut(I){return I===s.FRAMEBUFFER&&(I=s.DRAW_FRAMEBUFFER),d[I]||null}function xe(I,Y){let it=p,st=!1;if(I){it=f.get(Y),it===void 0&&(it=[],f.set(Y,it));let dt=I.textures;if(it.length!==dt.length||it[0]!==s.COLOR_ATTACHMENT0){for(let ft=0,Ot=dt.length;ft<Ot;ft++)it[ft]=s.COLOR_ATTACHMENT0+ft;it.length=dt.length,st=!0}}else it[0]!==s.BACK&&(it[0]=s.BACK,st=!0);st&&s.drawBuffers(it)}function Re(I){return y!==I?(s.useProgram(I),y=I,!0):!1}let se={[Ps]:s.FUNC_ADD,[Pd]:s.FUNC_SUBTRACT,[Ld]:s.FUNC_REVERSE_SUBTRACT};se[Dd]=s.MIN,se[Nd]=s.MAX;let je={[kd]:s.ZERO,[Ud]:s.ONE,[Fd]:s.SRC_COLOR,[gh]:s.SRC_ALPHA,[Vd]:s.SRC_ALPHA_SATURATE,[Hd]:s.DST_COLOR,[zd]:s.DST_ALPHA,[Od]:s.ONE_MINUS_SRC_COLOR,[xh]:s.ONE_MINUS_SRC_ALPHA,[Gd]:s.ONE_MINUS_DST_COLOR,[Bd]:s.ONE_MINUS_DST_ALPHA,[Wd]:s.CONSTANT_COLOR,[qd]:s.ONE_MINUS_CONSTANT_COLOR,[Xd]:s.CONSTANT_ALPHA,[Yd]:s.ONE_MINUS_CONSTANT_ALPHA};function Ne(I,Y,it,st,dt,ft,Ot,nt,Kt,It){if(I===Is){m===!0&&($t(s.BLEND),m=!1);return}if(m===!1&&(xt(s.BLEND),m=!0),I!==Id){if(I!==x||It!==R){if((v!==Ps||M!==Ps)&&(s.blendEquation(s.FUNC_ADD),v=Ps,M=Ps),It)switch(I){case dr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Oi:s.blendFunc(s.ONE,s.ONE);break;case ph:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case mh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:zt("WebGLState: Invalid blending: ",I);break}else switch(I){case dr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Oi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case ph:zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case mh:zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:zt("WebGLState: Invalid blending: ",I);break}E=null,_=null,w=null,g=null,b.set(0,0,0),C=0,x=I,R=It}return}dt=dt||Y,ft=ft||it,Ot=Ot||st,(Y!==v||dt!==M)&&(s.blendEquationSeparate(se[Y],se[dt]),v=Y,M=dt),(it!==E||st!==_||ft!==w||Ot!==g)&&(s.blendFuncSeparate(je[it],je[st],je[ft],je[Ot]),E=it,_=st,w=ft,g=Ot),(nt.equals(b)===!1||Kt!==C)&&(s.blendColor(nt.r,nt.g,nt.b,Kt),b.copy(nt),C=Kt),x=I,R=!1}function Ii(I,Y){I.side===Xe?$t(s.CULL_FACE):xt(s.CULL_FACE);let it=I.side===ni;Y&&(it=!it),Ce(it),I.blending===dr&&I.transparent===!1?Ne(Is):Ne(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let st=I.stencilWrite;o.setTest(st),st&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),wi(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?xt(s.SAMPLE_ALPHA_TO_COVERAGE):$t(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ce(I){P!==I&&(I?s.frontFace(s.CW):s.frontFace(s.CCW),P=I)}function Wi(I){I!==Ad?(xt(s.CULL_FACE),I!==U&&(I===fh?s.cullFace(s.BACK):I===Rd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):$t(s.CULL_FACE),U=I}function ti(I){I!==D&&(V&&s.lineWidth(I),D=I)}function wi(I,Y,it){I?(xt(s.POLYGON_OFFSET_FILL),(F!==Y||W!==it)&&(F=Y,W=it,a.getReversed()&&(Y=-Y,it=-it),s.polygonOffset(Y,it))):$t(s.POLYGON_OFFSET_FILL)}function Pi(I){I?xt(s.SCISSOR_TEST):$t(s.SCISSOR_TEST)}function Li(I){I===void 0&&(I=s.TEXTURE0+$-1),tt!==I&&(s.activeTexture(I),tt=I)}function k(I,Y,it){it===void 0&&(tt===null?it=s.TEXTURE0+$-1:it=tt);let st=vt[it];st===void 0&&(st={type:void 0,texture:void 0},vt[it]=st),(st.type!==I||st.texture!==Y)&&(tt!==it&&(s.activeTexture(it),tt=it),s.bindTexture(I,Y||Nt[I]),st.type=I,st.texture=Y)}function Di(){let I=vt[tt];I!==void 0&&I.type!==void 0&&(s.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Ie(){try{s.compressedTexImage2D(...arguments)}catch(I){zt("WebGLState:",I)}}function Pe(){try{s.compressedTexImage3D(...arguments)}catch(I){zt("WebGLState:",I)}}function lt(){try{s.texSubImage2D(...arguments)}catch(I){zt("WebGLState:",I)}}function Ve(){try{s.texSubImage3D(...arguments)}catch(I){zt("WebGLState:",I)}}function Ft(){try{s.compressedTexSubImage2D(...arguments)}catch(I){zt("WebGLState:",I)}}function Xt(){try{s.compressedTexSubImage3D(...arguments)}catch(I){zt("WebGLState:",I)}}function A(){try{s.texStorage2D(...arguments)}catch(I){zt("WebGLState:",I)}}function S(){try{s.texStorage3D(...arguments)}catch(I){zt("WebGLState:",I)}}function B(){try{s.texImage2D(...arguments)}catch(I){zt("WebGLState:",I)}}function et(){try{s.texImage3D(...arguments)}catch(I){zt("WebGLState:",I)}}function Q(I){return u[I]!==void 0?u[I]:s.getParameter(I)}function rt(I,Y){u[I]!==Y&&(s.pixelStorei(I,Y),u[I]=Y)}function ct(I){J.equals(I)===!1&&(s.scissor(I.x,I.y,I.z,I.w),J.copy(I))}function Z(I){gt.equals(I)===!1&&(s.viewport(I.x,I.y,I.z,I.w),gt.copy(I))}function K(I,Y){let it=c.get(Y);it===void 0&&(it=new WeakMap,c.set(Y,it));let st=it.get(I);st===void 0&&(st=s.getUniformBlockIndex(Y,I.name),s.uniformBlockBinding(Y,st,st),it.set(I,st))}function at(I,Y,it){let dt=c.get(Y).get(I);l[dt]!==it&&(s.bindBufferBase(s.UNIFORM_BUFFER,dt,it),l[dt]=it)}function Mt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},tt=null,vt={},d={},l={},f=new WeakMap,p=[],y=null,m=!1,x=null,v=null,E=null,_=null,M=null,w=null,g=null,b=new Pt(0,0,0),C=0,R=!1,P=null,U=null,D=null,F=null,W=null,J.set(0,0,s.canvas.width,s.canvas.height),gt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:xt,disable:$t,bindFramebuffer:Oe,getBoundFramebuffer:Ut,drawBuffers:xe,useProgram:Re,setBlending:Ne,setMaterial:Ii,setFlipSided:Ce,setCullFace:Wi,setLineWidth:ti,setPolygonOffset:wi,setScissorTest:Pi,activeTexture:Li,bindTexture:k,unbindTexture:Di,compressedTexImage2D:Ie,compressedTexImage3D:Pe,texImage2D:B,texImage3D:et,pixelStorei:rt,getParameter:Q,updateUBOMapping:K,uniformBlockBinding:at,texStorage2D:A,texStorage3D:S,texSubImage2D:lt,texSubImage3D:Ve,compressedTexSubImage2D:Ft,compressedTexSubImage3D:Xt,scissor:ct,viewport:Z,reset:Mt}}function Ey(s,t,e,i,n,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new _t,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,y=new FinalizationRegistry(A=>p.delete(A)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(A,S){return m?new OffscreenCanvas(A,S):Vr("canvas")}function v(A,S,B){let et=1,Q=Xt(A);if((Q.width>B||Q.height>B)&&(et=B/Math.max(Q.width,Q.height)),et<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let rt=Math.floor(et*Q.width),ct=Math.floor(et*Q.height);d===void 0&&(d=x(rt,ct));let Z=S?x(rt,ct):d;return Z.width=rt,Z.height=ct,Z.getContext("2d").drawImage(A,0,0,rt,ct),kt("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+rt+"x"+ct+")."),Z}else return"data"in A&&kt("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),A;return A}function E(A){return A.type===Ri&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function _(A){s.generateMipmap(A)}function M(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function w(A,S,B,et,Q,rt=!1){if(A!==null){if(s[A]!==void 0)return s[A];kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ct;et&&(ct=t.get("EXT_texture_norm16"),ct||kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=S;if(S===s.RED&&(B===s.FLOAT&&(Z=s.R32F),B===s.HALF_FLOAT&&(Z=s.R16F),B===s.UNSIGNED_BYTE&&(Z=s.R8),B===s.UNSIGNED_SHORT&&ct&&(Z=ct.R16_EXT),B===s.SHORT&&ct&&(Z=ct.R16_SNORM_EXT)),S===s.RED_INTEGER&&(B===s.UNSIGNED_BYTE&&(Z=s.R8UI),B===s.UNSIGNED_SHORT&&(Z=s.R16UI),B===s.UNSIGNED_INT&&(Z=s.R32UI),B===s.BYTE&&(Z=s.R8I),B===s.SHORT&&(Z=s.R16I),B===s.INT&&(Z=s.R32I)),S===s.RG&&(B===s.FLOAT&&(Z=s.RG32F),B===s.HALF_FLOAT&&(Z=s.RG16F),B===s.UNSIGNED_BYTE&&(Z=s.RG8),B===s.UNSIGNED_SHORT&&ct&&(Z=ct.RG16_EXT),B===s.SHORT&&ct&&(Z=ct.RG16_SNORM_EXT)),S===s.RG_INTEGER&&(B===s.UNSIGNED_BYTE&&(Z=s.RG8UI),B===s.UNSIGNED_SHORT&&(Z=s.RG16UI),B===s.UNSIGNED_INT&&(Z=s.RG32UI),B===s.BYTE&&(Z=s.RG8I),B===s.SHORT&&(Z=s.RG16I),B===s.INT&&(Z=s.RG32I)),S===s.RGB_INTEGER&&(B===s.UNSIGNED_BYTE&&(Z=s.RGB8UI),B===s.UNSIGNED_SHORT&&(Z=s.RGB16UI),B===s.UNSIGNED_INT&&(Z=s.RGB32UI),B===s.BYTE&&(Z=s.RGB8I),B===s.SHORT&&(Z=s.RGB16I),B===s.INT&&(Z=s.RGB32I)),S===s.RGBA_INTEGER&&(B===s.UNSIGNED_BYTE&&(Z=s.RGBA8UI),B===s.UNSIGNED_SHORT&&(Z=s.RGBA16UI),B===s.UNSIGNED_INT&&(Z=s.RGBA32UI),B===s.BYTE&&(Z=s.RGBA8I),B===s.SHORT&&(Z=s.RGBA16I),B===s.INT&&(Z=s.RGBA32I)),S===s.RGB&&(B===s.UNSIGNED_SHORT&&ct&&(Z=ct.RGB16_EXT),B===s.SHORT&&ct&&(Z=ct.RGB16_SNORM_EXT),B===s.UNSIGNED_INT_5_9_9_9_REV&&(Z=s.RGB9_E5),B===s.UNSIGNED_INT_10F_11F_11F_REV&&(Z=s.R11F_G11F_B10F)),S===s.RGBA){let K=rt?Hr:ae.getTransfer(Q);B===s.FLOAT&&(Z=s.RGBA32F),B===s.HALF_FLOAT&&(Z=s.RGBA16F),B===s.UNSIGNED_BYTE&&(Z=K===me?s.SRGB8_ALPHA8:s.RGBA8),B===s.UNSIGNED_SHORT&&ct&&(Z=ct.RGBA16_EXT),B===s.SHORT&&ct&&(Z=ct.RGBA16_SNORM_EXT),B===s.UNSIGNED_SHORT_4_4_4_4&&(Z=s.RGBA4),B===s.UNSIGNED_SHORT_5_5_5_1&&(Z=s.RGB5_A1)}return(Z===s.R16F||Z===s.R32F||Z===s.RG16F||Z===s.RG32F||Z===s.RGBA16F||Z===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function g(A,S){let B;return A?S===null||S===en||S===Ls?B=s.DEPTH24_STENCIL8:S===Ri?B=s.DEPTH32F_STENCIL8:S===fr&&(B=s.DEPTH24_STENCIL8,kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===en||S===Ls?B=s.DEPTH_COMPONENT24:S===Ri?B=s.DEPTH_COMPONENT32F:S===fr&&(B=s.DEPTH_COMPONENT16),B}function b(A,S){return E(A)===!0||A.isFramebufferTexture&&A.minFilter!==De&&A.minFilter!==ei?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function C(A){let S=new WeakRef(A);i.get(A).__ref=S,p.add(S),y.register(A,S,S)}function R(A){let S=i.get(A).__ref;S!==void 0&&(p.delete(S),y.unregister(S))}function P(A){D(A.target)}function U(A){F(A.target)}function D(A){A.removeEventListener("dispose",P),R(A),$(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&u.delete(A)}function F(A){A.removeEventListener("dispose",U),R(A),j(A)}function W(){for(let A of p){let S=A.deref();S!==void 0&&(S.isRenderTarget===!0?F(S):D(S))}p.clear(),u.clear()}function $(A){let S=i.get(A);if(S.__webglInit===void 0)return;let B=A.source,et=f.get(B);if(et){let Q=et[S.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&V(A),Object.keys(et).length===0&&f.delete(B)}i.remove(A)}function V(A){let S=i.get(A);s.deleteTexture(S.__webglTexture);let B=A.source,et=f.get(B);delete et[S.__cacheKey],a.memory.textures--}function j(A){let S=i.get(A);S.__depthDisposeCallback&&S.__depthDisposeCallback();let B=A.depthTexture;if(B&&B.renderTarget===A&&D(B),A.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(S.__webglFramebuffer[Q]))for(let rt=0;rt<S.__webglFramebuffer[Q].length;rt++)s.deleteFramebuffer(S.__webglFramebuffer[Q][rt]);else s.deleteFramebuffer(S.__webglFramebuffer[Q]);S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer[Q])}else{if(Array.isArray(S.__webglFramebuffer))for(let Q=0;Q<S.__webglFramebuffer.length;Q++)s.deleteFramebuffer(S.__webglFramebuffer[Q]);else s.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&s.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Q=0;Q<S.__webglColorRenderbuffer.length;Q++)S.__webglColorRenderbuffer[Q]&&s.deleteRenderbuffer(S.__webglColorRenderbuffer[Q]);S.__webglDepthRenderbuffer&&s.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let et=A.textures;for(let Q=0,rt=et.length;Q<rt;Q++){let ct=i.get(et[Q]);ct.__webglTexture&&(s.deleteTexture(ct.__webglTexture),a.memory.textures--),i.remove(et[Q])}i.remove(A)}let X=0;function tt(){X=0}function vt(){return X}function wt(A){X=A}function ne(){let A=X;return A>=n.maxTextures&&kt("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+n.maxTextures),X+=1,A}function J(A){let S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.mipmapsAutoUpdate),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function gt(A,S){let B=i.get(A);if(A.isVideoTexture&&Ve(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&B.__version!==A.version){let et=A.image;if(et===null)kt("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)kt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ne(B,A,S);return}}else A.isExternalTexture&&(B.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,B.__webglTexture,s.TEXTURE0+S)}function Tt(A,S){let B=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){Ne(B,A,S);return}else A.isExternalTexture&&(B.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,B.__webglTexture,s.TEXTURE0+S)}function Nt(A,S){let B=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){Ne(B,A,S);return}e.bindTexture(s.TEXTURE_3D,B.__webglTexture,s.TEXTURE0+S)}function xt(A,S){let B=i.get(A);if(A.version>0&&B.__version!==A.version){Ii(B,A,S);return}e.bindTexture(s.TEXTURE_CUBE_MAP,B.__webglTexture,s.TEXTURE0+S)}let $t={[nr]:s.REPEAT,[fn]:s.CLAMP_TO_EDGE,[_o]:s.MIRRORED_REPEAT},Oe={[De]:s.NEAREST,[jo]:s.NEAREST_MIPMAP_NEAREST,[Ah]:s.NEAREST_MIPMAP_LINEAR,[ei]:s.LINEAR,[Kd]:s.LINEAR_MIPMAP_NEAREST,[tn]:s.LINEAR_MIPMAP_LINEAR},Ut={[tf]:s.NEVER,[Fh]:s.ALWAYS,[ef]:s.LESS,[kh]:s.LEQUAL,[nf]:s.EQUAL,[Uh]:s.GEQUAL,[sf]:s.GREATER,[rf]:s.NOTEQUAL};function xe(A,S){let B=S.magFilter,et=S.minFilter;if(S.type===Ri&&S.format!==mn&&S.format!==_n&&t.has("OES_texture_float_linear")===!1&&((B!==De||et!==De&&et!==jo)&&pn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),B=De,et=et!==De&&et!==ei&&S.mipmaps.length>0?jo:De),s.texParameteri(A,s.TEXTURE_WRAP_S,$t[S.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,$t[S.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,$t[S.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,Oe[B]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,Oe[et]),S.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,Ut[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===De||S.minFilter!==Ah&&S.minFilter!==tn||S.type===Ri&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");s.texParameterf(A,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,n.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function Re(A,S){let B=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",P),C(S));let et=S.source,Q=f.get(et);Q===void 0&&(Q={},f.set(et,Q));let rt=J(S);if(rt!==A.__cacheKey){Q[rt]===void 0&&(Q[rt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,B=!0),Q[rt].usedTimes++;let ct=Q[A.__cacheKey];ct!==void 0&&(Q[A.__cacheKey].usedTimes--,ct.usedTimes===0&&V(S)),A.__cacheKey=rt,A.__webglTexture=Q[rt].texture}return B}function se(A,S,B){return Math.floor(Math.floor(A/B)/S)}function je(A,S,B,et){let rt=A.updateRanges;if(rt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,S.width,S.height,B,et,S.data);else{rt.sort((Mt,I)=>Mt.start-I.start);let ct=0;for(let Mt=1;Mt<rt.length;Mt++){let I=rt[ct],Y=rt[Mt],it=I.start+I.count,st=se(Y.start,S.width,4),dt=se(I.start,S.width,4);Y.start<=it+1&&st===dt&&se(Y.start+Y.count-1,S.width,4)===st?I.count=Math.max(I.count,Y.start+Y.count-I.start):(++ct,rt[ct]=Y)}rt.length=ct+1;let Z=e.getParameter(s.UNPACK_ROW_LENGTH),K=e.getParameter(s.UNPACK_SKIP_PIXELS),at=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,S.width);for(let Mt=0,I=rt.length;Mt<I;Mt++){let Y=rt[Mt],it=Math.floor(Y.start/4),st=Math.ceil(Y.count/4),dt=it%S.width,ft=Math.floor(it/S.width),Ot=st,nt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,dt),e.pixelStorei(s.UNPACK_SKIP_ROWS,ft),e.texSubImage2D(s.TEXTURE_2D,0,dt,ft,Ot,nt,B,et,S.data)}A.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,Z),e.pixelStorei(s.UNPACK_SKIP_PIXELS,K),e.pixelStorei(s.UNPACK_SKIP_ROWS,at)}}function Ne(A,S,B){let et=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(et=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(et=s.TEXTURE_3D);let Q=Re(A,S),rt=S.source;e.bindTexture(et,A.__webglTexture,s.TEXTURE0+B);let ct=i.get(rt);if(rt.version!==ct.__version||Q===!0){if(e.activeTexture(s.TEXTURE0+B),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let nt=ae.getPrimaries(ae.workingColorSpace),Kt=S.colorSpace===Hn?null:ae.getPrimaries(S.colorSpace),It=S.colorSpace===Hn||nt===Kt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,It)}e.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment);let K=v(S.image,!1,n.maxTextureSize);K=Ft(S,K);let at=r.convert(S.format,S.colorSpace),Mt=r.convert(S.type),I=w(S.internalFormat,at,Mt,S.normalized,S.colorSpace,S.isVideoTexture);xe(et,S);let Y,it=S.mipmaps,st=S.isVideoTexture!==!0,dt=ct.__version===void 0||Q===!0,ft=rt.dataReady,Ot=b(S,K);if(S.isDepthTexture)I=g(S.format===_n,S.type),dt&&(st?e.texStorage2D(s.TEXTURE_2D,1,I,K.width,K.height):e.texImage2D(s.TEXTURE_2D,0,I,K.width,K.height,0,at,Mt,null));else if(S.isDataTexture)if(it.length>0){st&&dt&&e.texStorage2D(s.TEXTURE_2D,Ot,I,it[0].width,it[0].height);for(let nt=0,Kt=it.length;nt<Kt;nt++)Y=it[nt],st?ft&&e.texSubImage2D(s.TEXTURE_2D,nt,0,0,Y.width,Y.height,at,Mt,Y.data):e.texImage2D(s.TEXTURE_2D,nt,I,Y.width,Y.height,0,at,Mt,Y.data);S.generateMipmaps=!1}else st?(dt&&e.texStorage2D(s.TEXTURE_2D,Ot,I,K.width,K.height),ft&&je(S,K,at,Mt)):e.texImage2D(s.TEXTURE_2D,0,I,K.width,K.height,0,at,Mt,K.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){st&&dt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Ot,I,it[0].width,it[0].height,K.depth);for(let nt=0,Kt=it.length;nt<Kt;nt++)if(Y=it[nt],S.format!==sn)if(at!==null)if(st){if(ft)if(S.layerUpdates.size>0){let It=qh(Y.width,Y.height,S.format,S.type);for(let pt of S.layerUpdates){let Jt=Y.data.subarray(pt*It/Y.data.BYTES_PER_ELEMENT,(pt+1)*It/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,nt,0,0,pt,Y.width,Y.height,1,at,Jt)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,nt,0,0,0,Y.width,Y.height,K.depth,at,Y.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,nt,I,Y.width,Y.height,K.depth,0,Y.data,0,0);else kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else st?ft&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,nt,0,0,0,Y.width,Y.height,K.depth,at,Mt,Y.data):e.texImage3D(s.TEXTURE_2D_ARRAY,nt,I,Y.width,Y.height,K.depth,0,at,Mt,Y.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{st&&dt&&e.texStorage2D(s.TEXTURE_2D,Ot,I,it[0].width,it[0].height);for(let nt=0,Kt=it.length;nt<Kt;nt++)Y=it[nt],S.format!==sn?at!==null?st?ft&&e.compressedTexSubImage2D(s.TEXTURE_2D,nt,0,0,Y.width,Y.height,at,Y.data):e.compressedTexImage2D(s.TEXTURE_2D,nt,I,Y.width,Y.height,0,Y.data):kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?ft&&e.texSubImage2D(s.TEXTURE_2D,nt,0,0,Y.width,Y.height,at,Mt,Y.data):e.texImage2D(s.TEXTURE_2D,nt,I,Y.width,Y.height,0,at,Mt,Y.data)}else if(S.isDataArrayTexture)if(st){if(dt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Ot,I,K.width,K.height,K.depth),ft)if(S.layerUpdates.size>0){let nt=qh(K.width,K.height,S.format,S.type);for(let Kt of S.layerUpdates){let It=K.data.subarray(Kt*nt/K.data.BYTES_PER_ELEMENT,(Kt+1)*nt/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Kt,K.width,K.height,1,at,Mt,It)}S.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,at,Mt,K.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,I,K.width,K.height,K.depth,0,at,Mt,K.data);else if(S.isData3DTexture)st?(dt&&e.texStorage3D(s.TEXTURE_3D,Ot,I,K.width,K.height,K.depth),ft&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,at,Mt,K.data)):e.texImage3D(s.TEXTURE_3D,0,I,K.width,K.height,K.depth,0,at,Mt,K.data);else if(S.isFramebufferTexture){if(dt)if(st)e.texStorage2D(s.TEXTURE_2D,Ot,I,K.width,K.height);else{let nt=K.width,Kt=K.height;for(let It=0;It<Ot;It++)e.texImage2D(s.TEXTURE_2D,It,I,nt,Kt,0,at,Mt,null),nt>>=1,Kt>>=1}}else if(S.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let nt=s.canvas;if(nt.getAttribute("content")!=="drawable"&&nt.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==nt){nt.appendChild(K),u.add(S),nt.onpaint=Jt=>{let ze=Jt.changedElements;for(let qi of u)ze.includes(qi.image)&&(qi.needsUpdate=!0)},nt.requestPaint();return}let Kt;try{Kt=nt.getElementImageDefaultSize(K)}catch(Jt){if(Jt.name!=="InvalidStateError")throw Jt;nt.requestPaint();return}let It=Math.ceil(Kt.width),pt=Math.ceil(Kt.height);if(It===0||pt===0)return;(dt||A.__width!==It||A.__height!==pt)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,It,pt,0,s.RGBA,s.UNSIGNED_BYTE,null),A.__width=It,A.__height=pt),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,K,{width:It,height:pt}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(it.length>0){if(st&&dt){let nt=Xt(it[0]);e.texStorage2D(s.TEXTURE_2D,Ot,I,nt.width,nt.height)}for(let nt=0,Kt=it.length;nt<Kt;nt++)Y=it[nt],st?ft&&e.texSubImage2D(s.TEXTURE_2D,nt,0,0,at,Mt,Y):e.texImage2D(s.TEXTURE_2D,nt,I,at,Mt,Y);S.generateMipmaps=!1}else if(st){if(dt){let nt=Xt(K);e.texStorage2D(s.TEXTURE_2D,Ot,I,nt.width,nt.height)}ft&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,at,Mt,K)}else e.texImage2D(s.TEXTURE_2D,0,I,at,Mt,K);E(S)&&S.mipmapsAutoUpdate===!0&&_(et),ct.__version=rt.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function Ii(A,S,B){if(S.image.length!==6)return;let et=Re(A,S),Q=S.source;e.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+B);let rt=i.get(Q);if(Q.version!==rt.__version||et===!0){e.activeTexture(s.TEXTURE0+B);let ct=ae.getPrimaries(ae.workingColorSpace),Z=S.colorSpace===Hn?null:ae.getPrimaries(S.colorSpace),K=S.colorSpace===Hn||ct===Z?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let at=S.isCompressedTexture||S.image[0].isCompressedTexture,Mt=S.image[0]&&S.image[0].isDataTexture,I=[];for(let pt=0;pt<6;pt++)!at&&!Mt?I[pt]=v(S.image[pt],!0,n.maxCubemapSize):I[pt]=Mt?S.image[pt].image:S.image[pt],I[pt]=Ft(S,I[pt]);let Y=I[0],it=r.convert(S.format,S.colorSpace),st=r.convert(S.type),dt=w(S.internalFormat,it,st,S.normalized,S.colorSpace),ft=S.isVideoTexture!==!0,Ot=rt.__version===void 0||et===!0,nt=Q.dataReady,Kt=b(S,Y);xe(s.TEXTURE_CUBE_MAP,S);let It;if(S.isDepthTexture){if(dt=g(S.format===_n,S.type),Ot)if(ft)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,dt,Y.width,Y.height);else for(let pt=0;pt<6;pt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,dt,Y.width,Y.height,0,it,st,null)}else if(at){ft&&Ot&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Kt,dt,Y.width,Y.height);for(let pt=0;pt<6;pt++){It=I[pt].mipmaps;for(let Jt=0;Jt<It.length;Jt++){let ze=It[Jt];S.format!==sn?it!==null?ft?nt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Jt,0,0,ze.width,ze.height,it,ze.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Jt,dt,ze.width,ze.height,0,ze.data):kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ft?nt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Jt,0,0,ze.width,ze.height,it,st,ze.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Jt,dt,ze.width,ze.height,0,it,st,ze.data)}}}else{if(It=S.mipmaps,ft&&Ot){It.length>0&&Kt++;let pt=Xt(I[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Kt,dt,pt.width,pt.height)}for(let pt=0;pt<6;pt++)if(Mt){ft?nt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,I[pt].width,I[pt].height,it,st,I[pt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,dt,I[pt].width,I[pt].height,0,it,st,I[pt].data);for(let Jt=0;Jt<It.length;Jt++){let qi=It[Jt].image[pt].image;ft?nt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Jt+1,0,0,qi.width,qi.height,it,st,qi.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Jt+1,dt,qi.width,qi.height,0,it,st,qi.data)}}else{ft?nt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,it,st,I[pt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,dt,it,st,I[pt]);for(let Jt=0;Jt<It.length;Jt++){let ze=It[Jt];ft?nt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Jt+1,0,0,it,st,ze.image[pt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Jt+1,dt,it,st,ze.image[pt])}}}E(S)&&S.mipmapsAutoUpdate===!0&&_(s.TEXTURE_CUBE_MAP),rt.__version=Q.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function Ce(A,S,B,et,Q,rt){let ct=r.convert(B.format,B.colorSpace),Z=r.convert(B.type),K=w(B.internalFormat,ct,Z,B.normalized,B.colorSpace),at=i.get(S),Mt=i.get(B);if(Mt.__renderTarget=S,!at.__hasExternalTextures){let I=Math.max(1,S.width>>rt),Y=Math.max(1,S.height>>rt);Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?e.texImage3D(Q,rt,K,I,Y,S.depth,0,ct,Z,null):e.texImage2D(Q,rt,K,I,Y,0,ct,Z,null)}e.bindFramebuffer(s.FRAMEBUFFER,A),lt(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,et,Q,Mt.__webglTexture,0,Pe(S)):(Q===s.TEXTURE_2D||Q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,et,Q,Mt.__webglTexture,rt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Wi(A,S,B){if(s.bindRenderbuffer(s.RENDERBUFFER,A),S.depthBuffer){let et=S.depthTexture,Q=et&&et.isDepthTexture?et.type:null,rt=g(S.stencilBuffer,Q),ct=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;lt(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Pe(S),rt,S.width,S.height):B?s.renderbufferStorageMultisample(s.RENDERBUFFER,Pe(S),rt,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,rt,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ct,s.RENDERBUFFER,A)}else{let et=S.textures;for(let Q=0;Q<et.length;Q++){let rt=et[Q],ct=r.convert(rt.format,rt.colorSpace),Z=r.convert(rt.type),K=w(rt.internalFormat,ct,Z,rt.normalized,rt.colorSpace);lt(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Pe(S),K,S.width,S.height):B?s.renderbufferStorageMultisample(s.RENDERBUFFER,Pe(S),K,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,K,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ti(A,S,B){let et=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=i.get(S.depthTexture);Q.__renderTarget=S;let rt=et?S.depthTexture.image[0]:S.depthTexture.image;(!Q.__webglTexture||rt.width!==S.width||rt.height!==S.height)&&(rt.width=S.width,rt.height=S.height,S.depthTexture.needsUpdate=!0),et?xt(S.depthTexture,0):gt(S.depthTexture,0);let ct=Q.__webglTexture,Z=Pe(S),K=et?s.TEXTURE_CUBE_MAP_POSITIVE_X+B:s.TEXTURE_2D,at=S.depthTexture.format===_n?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(S.depthTexture.format===mn)lt(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,at,K,ct,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,at,K,ct,0);else if(S.depthTexture.format===_n)lt(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,at,K,ct,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,at,K,ct,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function wi(A){let S=i.get(A),B=A.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==A.depthTexture){let et=A.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),et){let Q=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,et.removeEventListener("dispose",Q)};et.addEventListener("dispose",Q),S.__depthDisposeCallback=Q}S.__boundDepthTexture=et}if(A.depthTexture&&!S.__autoAllocateDepthBuffer)if(B)for(let et=0;et<6;et++)ti(S.__webglFramebuffer[et],A,et);else A.texture.mipmaps.length>0?ti(S.__webglFramebuffer[0],A,0):ti(S.__webglFramebuffer,A,0);else if(B){S.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[et]),S.__webglDepthbuffer[et]===void 0)S.__webglDepthbuffer[et]=s.createRenderbuffer(),Wi(S.__webglDepthbuffer[et],A,!1);else{let Q=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,rt=S.__webglDepthbuffer[et];s.bindRenderbuffer(s.RENDERBUFFER,rt),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,rt)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=s.createRenderbuffer(),Wi(S.__webglDepthbuffer,A,!1);else{let Q=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,rt=S.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,rt),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,rt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Pi(A,S,B){let et=i.get(A);S!==void 0&&Ce(et.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),B!==void 0&&wi(A)}function Li(A){let S=A.texture,B=i.get(A),et=i.get(S);A.addEventListener("dispose",U),C(A);let Q=A.textures,rt=A.isWebGLCubeRenderTarget===!0,ct=Q.length>1;if(ct||(et.__webglTexture===void 0&&(et.__webglTexture=s.createTexture()),et.__version=S.version,a.memory.textures++),rt){B.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(S.mipmaps.length>0){B.__webglFramebuffer[Z]=[];for(let K=0;K<S.mipmaps.length;K++)B.__webglFramebuffer[Z][K]=s.createFramebuffer()}else B.__webglFramebuffer[Z]=s.createFramebuffer()}else{if(S.mipmaps.length>0){B.__webglFramebuffer=[];for(let Z=0;Z<S.mipmaps.length;Z++)B.__webglFramebuffer[Z]=s.createFramebuffer()}else B.__webglFramebuffer=s.createFramebuffer();if(ct)for(let Z=0,K=Q.length;Z<K;Z++){let at=i.get(Q[Z]);at.__webglTexture===void 0&&(at.__webglTexture=s.createTexture(),a.memory.textures++)}if(A.samples>0&&lt(A)===!1){B.__webglMultisampledFramebuffer=s.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let Z=0;Z<Q.length;Z++){let K=Q[Z];B.__webglColorRenderbuffer[Z]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,B.__webglColorRenderbuffer[Z]);let at=r.convert(K.format,K.colorSpace),Mt=r.convert(K.type),I=w(K.internalFormat,at,Mt,K.normalized,K.colorSpace,A.isXRRenderTarget===!0),Y=Pe(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,Y,I,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Z,s.RENDERBUFFER,B.__webglColorRenderbuffer[Z])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(B.__webglDepthRenderbuffer=s.createRenderbuffer(),Wi(B.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(rt){e.bindTexture(s.TEXTURE_CUBE_MAP,et.__webglTexture),xe(s.TEXTURE_CUBE_MAP,S);for(let Z=0;Z<6;Z++)if(S.mipmaps.length>0)for(let K=0;K<S.mipmaps.length;K++)Ce(B.__webglFramebuffer[Z][K],A,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,K);else Ce(B.__webglFramebuffer[Z],A,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);E(S)?_(s.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(ct){for(let Z=0,K=Q.length;Z<K;Z++){let at=Q[Z],Mt=i.get(at),I=s.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(I=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(I,Mt.__webglTexture),xe(I,at),Ce(B.__webglFramebuffer,A,at,s.COLOR_ATTACHMENT0+Z,I,0),E(at)&&_(I)}e.unbindTexture()}else{let Z=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Z=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Z,et.__webglTexture),xe(Z,S),S.mipmaps.length>0)for(let K=0;K<S.mipmaps.length;K++)Ce(B.__webglFramebuffer[K],A,S,s.COLOR_ATTACHMENT0,Z,K);else Ce(B.__webglFramebuffer,A,S,s.COLOR_ATTACHMENT0,Z,0);E(S)?_(Z):S.mipmaps.length>0&&s.texParameteri(Z,s.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&wi(A)}function k(A){let S=A.textures;for(let B=0,et=S.length;B<et;B++){let Q=S[B];if(E(Q)&&Q.mipmapsAutoUpdate===!0){let rt=M(A),ct=i.get(Q).__webglTexture;e.bindTexture(rt,ct),_(rt),e.unbindTexture()}}}let Di=[];function Ie(A){if(A.samples>0){if(lt(A)===!1){let S=A.textures,B=A.width,et=A.height,Q=s.COLOR_BUFFER_BIT,rt=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ct=i.get(A),Z=S.length>1;if(Z)for(let at=0;at<S.length;at++)e.bindFramebuffer(s.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+at,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,ct.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+at,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,ct.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ct.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ct.__webglFramebuffer);for(let at=0;at<S.length;at++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(Q|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(Q|=s.STENCIL_BUFFER_BIT)),Z){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ct.__webglColorRenderbuffer[at]);let Mt=i.get(S[at]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Mt,0)}s.blitFramebuffer(0,0,B,et,0,0,B,et,Q,s.NEAREST),l===!0&&(Di.length=0,Di.push(s.COLOR_ATTACHMENT0+at),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Di.push(rt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Di))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Z)for(let at=0;at<S.length;at++){e.bindFramebuffer(s.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+at,s.RENDERBUFFER,ct.__webglColorRenderbuffer[at]);let Mt=i.get(S[at]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,ct.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+at,s.TEXTURE_2D,Mt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ct.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let S=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[S])}}}function Pe(A){return Math.min(n.maxSamples,A.samples)}function lt(A){let S=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ve(A){let S=a.render.frame;h.get(A)!==S&&(h.set(A,S),A.update())}function Ft(A,S){let B=A.colorSpace,et=A.format,Q=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||B!==ws&&B!==Hn&&(ae.getTransfer(B)===me?(et!==sn||Q!==Ai)&&kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):zt("WebGLTextures: Unsupported texture color space:",B)),S}function Xt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=ne,this.resetTextureUnits=tt,this.getTextureUnits=vt,this.setTextureUnits=wt,this.setTexture2D=gt,this.setTexture2DArray=Tt,this.setTexture3D=Nt,this.setTextureCube=xt,this.rebindTextures=Pi,this.setupRenderTarget=Li,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=Ie,this.setupDepthRenderbuffer=wi,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=lt,this.dispose=W}function Ay(s,t){function e(i,n=Hn){let r,a=ae.getTransfer(n);if(i===Ai)return s.UNSIGNED_BYTE;if(i===el)return s.UNSIGNED_SHORT_4_4_4_4;if(i===il)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Ih)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Ph)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===Rh)return s.BYTE;if(i===Ch)return s.SHORT;if(i===fr)return s.UNSIGNED_SHORT;if(i===tl)return s.INT;if(i===en)return s.UNSIGNED_INT;if(i===Ri)return s.FLOAT;if(i===nn)return s.HALF_FLOAT;if(i===Lh)return s.ALPHA;if(i===Dh)return s.RGB;if(i===sn)return s.RGBA;if(i===mn)return s.DEPTH_COMPONENT;if(i===_n)return s.DEPTH_STENCIL;if(i===nl)return s.RED;if(i===sl)return s.RED_INTEGER;if(i===ss)return s.RG;if(i===rl)return s.RG_INTEGER;if(i===al)return s.RGBA_INTEGER;if(i===ha||i===ua||i===da||i===fa)if(a===me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ha)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ha)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ua)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===da)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===fa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ol||i===ll||i===cl||i===hl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ol)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ll)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===cl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===hl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ul||i===dl||i===fl||i===pl||i===ml||i===pa||i===gl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ul||i===dl)return a===me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===fl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===pl)return r.COMPRESSED_R11_EAC;if(i===ml)return r.COMPRESSED_SIGNED_R11_EAC;if(i===pa)return r.COMPRESSED_RG11_EAC;if(i===gl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===xl||i===yl||i===vl||i===_l||i===bl||i===wl||i===Ml||i===Sl||i===Tl||i===El||i===Al||i===Rl||i===Cl||i===Il)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===xl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===yl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===vl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===_l)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===bl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===wl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ml)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Sl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Tl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===El)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Al)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Rl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Cl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Il)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Pl||i===Ll||i===Dl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Pl)return a===me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ll)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Dl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Nl||i===kl||i===ma||i===Ul)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Nl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===kl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ma)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ul)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ls?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var Ry=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Cy=`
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

}`,eu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new ta(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Se({vertexShader:Ry,fragmentShader:Cy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Rt(new Je(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},iu=class extends gn{constructor(t,e){super();let i=this,n=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,y=typeof XRWebGLBinding<"u",m=new eu,x={},v=e.getContextAttributes(),E=null,_=null,M=[],w=[],g=new _t,b=null,C=null,R=new fi;R.viewport=new ve;let P=new fi;P.viewport=new ve;let U=[R,P],D=new Qo,F=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let gt=M[J];return gt===void 0&&(gt=new ar,M[J]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function(J){let gt=M[J];return gt===void 0&&(gt=new ar,M[J]=gt),gt.getGripSpace()},this.getHand=function(J){let gt=M[J];return gt===void 0&&(gt=new ar,M[J]=gt),gt.getHandSpace()};function $(J){let gt=w.indexOf(J.inputSource);if(gt===-1)return;let Tt=M[gt];Tt!==void 0&&(Tt.update(J.inputSource,J.frame,c||a),Tt.dispatchEvent({type:J.type,data:J.inputSource}))}function V(){n.removeEventListener("select",$),n.removeEventListener("selectstart",$),n.removeEventListener("selectend",$),n.removeEventListener("squeeze",$),n.removeEventListener("squeezestart",$),n.removeEventListener("squeezeend",$),n.removeEventListener("end",V),n.removeEventListener("inputsourceschange",j);for(let J=0;J<M.length;J++){let gt=w[J];gt!==null&&(w[J]=null,M[J].disconnect(gt))}F=null,W=null,m.reset();for(let J in x)delete x[J];if(t.setRenderTarget(E),f=null,d=null,u=null,n=null,_=null,ne.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(g.width,g.height,!1),C!==null){let J=C.camera;J.fov=C.fov,J.zoom=C.zoom,J.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,i.isPresenting===!0&&kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function(J){if(n=J,n!==null){if(E=t.getRenderTarget(),n.addEventListener("select",$),n.addEventListener("selectstart",$),n.addEventListener("selectend",$),n.addEventListener("squeeze",$),n.addEventListener("squeezestart",$),n.addEventListener("squeezeend",$),n.addEventListener("end",V),n.addEventListener("inputsourceschange",j),v.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(g),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Tt=null,Nt=null,xt=null;v.depth&&(xt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Tt=v.stencil?_n:mn,Nt=v.stencil?Ls:en);let $t={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer($t),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new Ti(d.textureWidth,d.textureHeight,{format:sn,type:Ai,depthTexture:new On(d.textureWidth,d.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,Tt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Tt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,e,Tt),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Ti(f.framebufferWidth,f.framebufferHeight,{format:sn,type:Ai,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),ne.setContext(n),ne.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j(J){for(let gt=0;gt<J.removed.length;gt++){let Tt=J.removed[gt],Nt=w.indexOf(Tt);Nt>=0&&(w[Nt]=null,M[Nt].disconnect(Tt))}for(let gt=0;gt<J.added.length;gt++){let Tt=J.added[gt],Nt=w.indexOf(Tt);if(Nt===-1){for(let $t=0;$t<M.length;$t++)if($t>=w.length){w.push(Tt),Nt=$t;break}else if(w[$t]===null){w[$t]=Tt,Nt=$t;break}if(Nt===-1)break}let xt=M[Nt];xt&&xt.connect(Tt)}}function X(J,gt){gt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(gt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(n===null)return;let gt=J.near,Tt=J.far;m.texture!==null&&(m.depthNear>0&&(gt=m.depthNear),m.depthFar>0&&(Tt=m.depthFar)),D.near=P.near=R.near=gt,D.far=P.far=R.far=Tt,(F!==D.near||W!==D.far)&&(n.updateRenderState({depthNear:D.near,depthFar:D.far}),F=D.near,W=D.far),D.layers.mask=J.layers.mask|6,R.layers.mask=D.layers.mask&-5,P.layers.mask=D.layers.mask&-3;let Nt=J.parent,xt=D.cameras;X(D,Nt);for(let $t=0;$t<xt.length;$t++)X(xt[$t],Nt);D.projectionMatrix.copy(R.projectionMatrix),D.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&J.isPerspectiveCamera&&(C={camera:J,fov:J.fov,zoom:J.zoom}),tt(J,D,Nt)};function tt(J,gt,Tt){Tt===null?J.matrix.copy(gt.matrixWorld):(J.matrix.copy(Tt.matrixWorld),J.matrix.invert(),J.matrix.multiply(gt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(gt.projectionMatrix),J.projectionMatrixInverse.copy(gt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=wo*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(J){return x[J]};let vt=null;function wt(J,gt){if(h=gt.getViewerPose(c||a),p=gt,h!==null){let Tt=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let Nt=!1;Tt.length!==D.cameras.length&&(D.cameras.length=0,Nt=!0);for(let Ut=0;Ut<Tt.length;Ut++){let xe=Tt[Ut],Re=null;if(f!==null)Re=f.getViewport(xe);else{let je=u.getViewSubImage(d,xe);Re=je.viewport,Ut===0&&(t.setRenderTargetTextures(_,je.colorTexture,je.depthStencilTexture),t.setRenderTarget(_))}let se=U[Ut];se===void 0&&(se=new fi,se.layers.enable(Ut),se.viewport=new ve,U[Ut]=se),se.matrix.fromArray(xe.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(xe.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(Re.x,Re.y,Re.width,Re.height),Ut===0&&(D.matrix.copy(se.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Nt===!0&&D.cameras.push(se)}let xt=n.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&y){u=i.getBinding();let Ut=u.getDepthInformation(Tt[0]);Ut&&Ut.isValid&&Ut.texture&&m.init(Ut,n.renderState)}if(xt&&xt.includes("camera-access")&&y){t.state.unbindTexture(),u=i.getBinding();for(let Ut=0;Ut<Tt.length;Ut++){let xe=Tt[Ut].camera;if(xe){let Re=x[xe];Re||(Re=new ta,x[xe]=Re);let se=u.getCameraImage(xe);Re.sourceTexture=se}}}}for(let Tt=0;Tt<M.length;Tt++){let Nt=w[Tt],xt=M[Tt];Nt!==null&&xt!==void 0&&xt.update(Nt,gt,c||a)}vt&&vt(J,gt),gt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:gt}),p=null}let ne=new Uf;ne.setAnimationLoop(wt),this.setAnimationLoop=function(J){vt=J},this.dispose=function(){}}},Iy=new ie,Xf=new Gt;Xf.set(-1,0,0,0,1,0,0,0,1);function Py(s,t){function e(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function i(m,x){x.color.getRGB(m.fogColor.value,Gh(s)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function n(m,x,v,E,_){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(m,x):x.isMeshLambertMaterial?(r(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(m,x),u(m,x)):x.isMeshPhongMaterial?(r(m,x),h(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(m,x),d(m,x),x.isMeshPhysicalMaterial&&f(m,x,_)):x.isMeshMatcapMaterial?(r(m,x),p(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),y(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(a(m,x),x.isLineDashedMaterial&&o(m,x)):x.isPointsMaterial?l(m,x,v,E):x.isSpriteMaterial?c(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,e(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===ni&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,e(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===ni&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,e(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,e(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let v=t.get(x),E=v.envMap,_=v.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(Iy.makeRotationFromEuler(_)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Xf),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,m.aoMapTransform))}function a(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform))}function o(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function l(m,x,v,E){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*v,m.scale.value=E*.5,x.map&&(m.map.value=x.map,e(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function c(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function h(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function u(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function d(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function f(m,x,v){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===ni&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,x){x.matcap&&(m.matcap.value=x.matcap)}function y(m,x){let v=t.get(x).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Ly(s,t,e,i){let n={},r={};function a(v,E){let _=E.program;i.uniformBlockBinding(v,_,n[v.id])}function o(v,E){let _=n[v.id];_===void 0&&(p(v),_=l(v),n[v.id]=_,v.addEventListener("dispose",m));let M=E.program;i.updateUBOMapping(v,M);let w=t.render.frame;r[v.id]!==w&&(c(v),r[v.id]=w)}function l(v){let E=s.createBuffer(),_=v.__size,M=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,E),s.bufferData(s.UNIFORM_BUFFER,_,M),s.bindBuffer(s.UNIFORM_BUFFER,null),E}function c(v){let E=n[v.id],_=v.uniforms,M=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,E);for(let w=0,g=_.length;w<g;w++){let b=_[w];if(Array.isArray(b))for(let C=0,R=b.length;C<R;C++)h(b[C],w,C,M);else h(b,w,0,M)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(v,E,_,M){if(d(v,E,_,M)===!0){let w=v.__offset,g=v.value;if(Array.isArray(g)){let b=0;for(let C=0;C<g.length;C++){let R=g[C],P=y(R,!0);u(R,v.__data,b),b+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else u(g,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,w,v.__data)}}function u(v,E,_){typeof v=="number"||typeof v=="boolean"?E[_]=v:v.isMatrix3?(E[_]=v.elements[0],E[_+1]=v.elements[1],E[_+2]=v.elements[2],E[_+3]=0,E[_+4]=v.elements[3],E[_+5]=v.elements[4],E[_+6]=v.elements[5],E[_+7]=0,E[_+8]=v.elements[6],E[_+9]=v.elements[7],E[_+10]=v.elements[8],E[_+11]=0):ArrayBuffer.isView(v)?E.set(v.subarray(0,E.length-_),_):v.toArray(E,_)}function d(v,E,_,M){let w=v.value,g=E+"_"+_;if(Array.isArray(w)){M[g]===void 0&&(M[g]=[]);let b=M[g],C=!1;for(let R=0;R<w.length;R++)f(w[R],b,R)===!0&&(C=!0);return C}return f(w,M,g)}function f(v,E,_){if(E[_]===void 0)return typeof v=="number"||typeof v=="boolean"?E[_]=v:ArrayBuffer.isView(v)?E[_]=v.slice():E[_]=v.clone(),!0;{let M=E[_];if(typeof v=="number"||typeof v=="boolean"){if(M!==v)return E[_]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(M.equals(v)===!1)return M.copy(v),!0}}return!1}function p(v){let E=v.uniforms,_=0,M=16;for(let g=0,b=E.length;g<b;g++){let C=Array.isArray(E[g])?E[g]:[E[g]];for(let R=0,P=C.length;R<P;R++){let U=C[R],D=Array.isArray(U.value)?U.value:[U.value],F=Array.isArray(E[g])||Array.isArray(U.value),W=_;for(let V=0,j=D.length;V<j;V++){let X=D[V],tt=y(X,F),vt=_%M,wt=vt%tt.boundary,ne=vt+wt;_+=wt,ne!==0&&M-ne<tt.storage&&(_+=M-ne),V===0&&(W=_),_+=tt.storage}let $=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new $((_-W)/Float32Array.BYTES_PER_ELEMENT),U.__offset=W}}let w=_%M;return w>0&&(_+=M-w),v.__size=_,v.__cache={},this}function y(v,E){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=16,_.storage=48):v.isMatrix4?(_.boundary=16,_.storage=64):v.isTexture?kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(_.boundary=16,_.storage=v.byteLength):kt("WebGLRenderer: Unsupported uniform value type.",v),E===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(v){let E=v.target;E.removeEventListener("dispose",m),s.deleteBuffer(n[E.id]),delete n[E.id],delete r[E.id]}function x(){for(let v in n)s.deleteBuffer(n[v]);n={},r={}}return{bind:a,update:o,dispose:x}}var Dy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),bn=null;function Ny(){return bn===null&&(bn=new Ms(Dy,16,16,ss,nn),bn.name="DFG_LUT",bn.minFilter=ei,bn.magFilter=ei,bn.wrapS=fn,bn.wrapT=fn,bn.generateMipmaps=!1,bn.needsUpdate=!0),bn}var Vl=class{constructor(t={}){let{canvas:e=of(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Ai}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let y=f,m=new Set([al,rl,sl]),x=new Set([Ai,en,fr,Ls,el,il]),v=new Uint32Array(4),E=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},M=null,w=null,g=[],b=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,P=!1,U=null,D=null,F=null,W=null;this._outputColorSpace=He;let $=0,V=0,j=null,X=-1,tt=null,vt=new ve,wt=new ve,ne=null,J=new Pt(0),gt=0,Tt=e.width,Nt=e.height,xt=1,$t=null,Oe=null,Ut=new ve(0,0,Tt,Nt),xe=new ve(0,0,Tt,Nt),Re=!1,se=new Ts,je=new Eo,Ne=!1,Ii=!1,Ce=new ie,Wi=new N,ti=new ve,wi={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pi=!1;function Li(){return j===null?xt:1}let k=i;function Di(T,L){return e.getContext(T,L)}let Ie,Pe,lt,Ve,Ft,Xt,A,S,B,et,Q,rt,ct,Z,K,at,Mt,I,Y,it,st,dt,ft;try{let T={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Kt,!1),e.addEventListener("webglcontextrestored",It,!1),e.addEventListener("webglcontextcreationerror",pt,!1),k===null){let L="webgl2";if(k=Di(L,T),k===null)throw Di(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ot()}catch(T){throw e.removeEventListener("webglcontextlost",Kt,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),zt("WebGLRenderer: "+T.message),T}function Ot(){Ie=new q1(k),Ie.init(),st=new Ay(k,Ie),Pe=new N1(k,Ie,t,st),lt=new Ty(k,Ie),Pe.reversedDepthBuffer&&d&&lt.buffers.depth.setReversed(!0),D=k.createFramebuffer(),F=k.createFramebuffer(),W=k.createFramebuffer(),Ve=new $1(k),Ft=new uy,Xt=new Ey(k,Ie,lt,Ft,Pe,st,Ve),A=new W1(R),S=new Y0(k),dt=new L1(k,S),B=new X1(k,S,Ve,dt),et=new K1(k,B,S,dt,Ve),I=new Z1(k,Pe,Xt),K=new k1(Ft),Q=new hy(R,A,Ie,Pe,dt,K),rt=new Py(R,Ft),ct=new fy,Z=new vy(Ie),Mt=new P1(R,A,lt,et,p,l),at=new Sy(R,et,Pe),ft=new Ly(k,Ve,Pe,lt),Y=new D1(k,Ie,Ve),it=new Y1(k,Ie,Ve),Ve.programs=Q.programs,R.capabilities=Pe,R.extensions=Ie,R.properties=Ft,R.renderLists=ct,R.shadowMap=at,R.state=lt,R.info=Ve}y!==Ai&&(C=new Q1(y,e.width,e.height,o,n,r));let nt=new iu(R,k);this.xr=nt,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let T=Ie.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Ie.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return xt},this.setPixelRatio=function(T){T===void 0||T===xt||(xt=T,this.setSize(Tt,Nt,!1))},this.getSize=function(T){return T.set(Tt,Nt)},this.setSize=function(T,L,q=!0){if(nt.isPresenting){kt("WebGLRenderer: Can't change size while VR device is presenting.");return}Tt=T,Nt=L,e.width=Math.floor(T*xt),e.height=Math.floor(L*xt),q===!0&&(e.style.width=T+"px",e.style.height=L+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,T,L)},this.getDrawingBufferSize=function(T){return T.set(Tt*xt,Nt*xt).floor()},this.setDrawingBufferSize=function(T,L,q){Tt=T,Nt=L,xt=q,e.width=Math.floor(T*q),e.height=Math.floor(L*q),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,T,L)},this.setEffects=function(T){if(y===Ai){zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let L=0;L<T.length;L++)if(T[L].isOutputPass===!0){kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(vt)},this.getViewport=function(T){return T.copy(Ut)},this.setViewport=function(T,L,q,H){T.isVector4?Ut.set(T.x,T.y,T.z,T.w):Ut.set(T,L,q,H),lt.viewport(vt.copy(Ut).multiplyScalar(Li()).round())},this.getScissor=function(T){return T.copy(xe)},this.setScissor=function(T,L,q,H){T.isVector4?xe.set(T.x,T.y,T.z,T.w):xe.set(T,L,q,H),lt.scissor(wt.copy(xe).multiplyScalar(Li()).round())},this.getScissorTest=function(){return Re},this.setScissorTest=function(T){lt.setScissorTest(Re=T)},this.setOpaqueSort=function(T){$t=T},this.setTransparentSort=function(T){Oe=T},this.getClearColor=function(T){return T.copy(Mt.getClearColor())},this.setClearColor=function(){Mt.setClearColor(...arguments)},this.getClearAlpha=function(){return Mt.getClearAlpha()},this.setClearAlpha=function(){Mt.setClearAlpha(...arguments)},this.clear=function(T=!0,L=!0,q=!0){let H=0;if(T){let G=!1;if(j!==null){let ht=j.texture.format;G=m.has(ht)}if(G){let ht=j.texture.type,Et=x.has(ht),ut=Mt.getClearColor(),yt=Mt.getClearAlpha(),Lt=ut.r,Ht=ut.g,re=ut.b;Et?(v[0]=Lt,v[1]=Ht,v[2]=re,v[3]=yt,k.clearBufferuiv(k.COLOR,0,v)):(E[0]=Lt,E[1]=Ht,E[2]=re,E[3]=yt,k.clearBufferiv(k.COLOR,0,E))}else H|=k.COLOR_BUFFER_BIT}L&&(H|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(H|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&k.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),U=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Kt,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),C!==null&&C.dispose(),Mt.dispose(),ct.dispose(),Z.dispose(),Xt.dispose(),Ft.dispose(),A.dispose(),et.dispose(),B.dispose(),dt.dispose(),ft.dispose(),Q.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",Ou),nt.removeEventListener("sessionend",zu),ps.stop()};function Kt(T){T.preventDefault(),zh("WebGLRenderer: Context Lost."),P=!0}function It(){zh("WebGLRenderer: Context Restored."),P=!1;let T=Ve.autoReset,L=at.enabled,q=at.autoUpdate,H=at.needsUpdate,G=at.type;Ot(),Ve.autoReset=T,at.enabled=L,at.autoUpdate=q,at.needsUpdate=H,at.type=G}function pt(T){zt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Jt(T){let L=T.target;L.removeEventListener("dispose",Jt),ze(L)}function ze(T){qi(T),Ft.remove(T)}function qi(T){let L=Ft.get(T).programs;L!==void 0&&(L.forEach(function(q){Q.releaseProgram(q)}),(T.isShaderMaterial||T.isNodeMaterial)&&Q.releaseShaderCache(T))}this.renderBufferDirect=function(T,L,q,H,G,ht){L===null&&(L=wi);let Et=G.isMesh&&G.matrixWorld.determinantAffine()<0,ut=Zp(T,L,q,H,G);lt.setMaterial(H,Et);let yt=q.index,Lt=1;if(H.wireframe===!0){if(yt=B.getWireframeAttribute(q),yt===void 0)return;Lt=2}let Ht=q.drawRange,re=q.attributes.position,Ct=Ht.start*Lt,ee=(Ht.start+Ht.count)*Lt;ht!==null&&(Ct=Math.max(Ct,ht.start*Lt),ee=Math.min(ee,(ht.start+ht.count)*Lt)),yt!==null?(Ct=Math.max(Ct,0),ee=Math.min(ee,yt.count)):re!=null&&(Ct=Math.max(Ct,0),ee=Math.min(ee,re.count));let ke=ee-Ct;if(ke<0||ke===1/0)return;dt.setup(G,H,ut,q,yt);let be,ye=Y;if(yt!==null&&(be=S.get(yt),ye=it,ye.setIndex(be)),G.isMesh)H.wireframe===!0?(lt.setLineWidth(H.wireframeLinewidth*Li()),ye.setMode(k.LINES)):ye.setMode(k.TRIANGLES);else if(G.isLine){let si=H.linewidth;si===void 0&&(si=1),lt.setLineWidth(si*Li()),G.isLineSegments?ye.setMode(k.LINES):G.isLineLoop?ye.setMode(k.LINE_LOOP):ye.setMode(k.LINE_STRIP)}else G.isPoints?ye.setMode(k.POINTS):G.isSprite&&ye.setMode(k.TRIANGLES);if(G.isBatchedMesh)if(Ie.get("WEBGL_multi_draw"))ye.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let si=G._multiDrawStarts,At=G._multiDrawCounts,di=G._multiDrawCount,fe=yt?S.get(yt).bytesPerElement:1,ms=Ft.get(H).currentProgram.getUniforms();for(let ri=0;ri<di;ri++)ms.setValue(k,"_gl_DrawID",ri),ye.render(si[ri]/fe,At[ri])}else if(G.isInstancedMesh)ye.renderInstances(Ct,ke,G.count);else if(q.isInstancedBufferGeometry){let si=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,At=Math.min(q.instanceCount,si);ye.renderInstances(Ct,ke,At)}else ye.render(Ct,ke)};function Fu(T,L,q,H){U!==null&&T.isNodeMaterial&&U.setObject(H,T),Ne===!0&&K.setState(T,q,!1),T.transparent===!0&&T.side===Xe&&T.forceSinglePass===!1?(T.side=ni,T.needsUpdate=!0,Ir(T,L,H),T.side=yn,T.needsUpdate=!0,Ir(T,L,H),T.side=Xe):Ir(T,L,H)}this.compile=function(T,L,q=null){q===null&&(q=T),U!==null&&U.renderStart(T,L,q),w=Z.get(q),w.init(L),b.push(w),q.traverseVisible(function(G){G.isLight&&G.layers.test(L.layers)&&(w.pushLight(G),G.castShadow&&w.pushShadow(G))}),T!==q&&T.traverseVisible(function(G){G.isLight&&G.layers.test(L.layers)&&(w.pushLight(G),G.castShadow&&w.pushShadow(G))}),w.setupLights(),U!==null&&U.updateLights(w.state.lightsArray),Ii=this.localClippingEnabled,Ne=K.init(this.clippingPlanes,Ii),Ne===!0&&K.setGlobalState(this.clippingPlanes,L),U!==null&&at.render(w.state.shadowsArray,q,L);let H=new Set;return T.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let ht=G.material;if(ht)if(Array.isArray(ht))for(let Et=0;Et<ht.length;Et++){let ut=ht[Et];Fu(ut,q,L,G),H.add(ut)}else Fu(ht,q,L,G),H.add(ht)}),w=b.pop(),U!==null&&U.renderEnd(),H},this.compileAsync=function(T,L,q=null){let H=this.compile(T,L,q);return new Promise(G=>{function ht(){if(H.forEach(function(Et){let yt=Ft.get(Et).currentProgram;(yt===void 0||yt.isReady())&&H.delete(Et)}),H.size===0){G(T);return}setTimeout(ht,10)}Ie.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let Pc=null;function Yp(T){Pc&&Pc(T)}function Ou(){ps.stop()}function zu(){ps.start()}let ps=new Uf;ps.setAnimationLoop(Yp),typeof self<"u"&&ps.setContext(self),this.setAnimationLoop=function(T){Pc=T,nt.setAnimationLoop(T),T===null?ps.stop():ps.start()},nt.addEventListener("sessionstart",Ou),nt.addEventListener("sessionend",zu),this.render=function(T,L){if(L!==void 0&&L.isCamera!==!0){zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;U!==null&&U.renderStart(T,L);let q=nt.enabled===!0&&nt.isPresenting===!0,H=C!==null&&(j===null||q)&&C.begin(R,j);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(L),L=nt.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,L,j),w=Z.get(T,b.length),w.init(L),w.state.textureUnits=Xt.getTextureUnits(),b.push(w),Ce.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?je.setFromArrayCamera(L):se.setFromProjectionMatrix(Ce,ki,L.reversedDepth),Ii=this.localClippingEnabled,Ne=K.init(this.clippingPlanes,Ii),M=ct.get(T,g.length),M.init(),g.push(M),this.info.render.frame++,nt.enabled===!0&&nt.isPresenting===!0){let Et=R.xr.getDepthSensingMesh();Et!==null&&Lc(Et,L,-1/0,R.sortObjects)}Lc(T,L,0,R.sortObjects),M.finish(),U!==null&&U.updateLights(w.state.lightsArray),R.sortObjects===!0&&M.sort($t,Oe),Pi=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,Pi&&Mt.addToRenderList(M,T),this.info.autoReset===!0&&this.info.reset(),Ne===!0&&K.beginShadows();let G=w.state.shadowsArray;if(at.render(G,T,L),Ne===!0&&K.endShadows(),(H&&C.hasRenderPass())===!1){let Et=M.opaque,ut=M.transmissive;if(w.setupLights(),L.isArrayCamera){let yt=L.cameras;if(ut.length>0)for(let Lt=0,Ht=yt.length;Lt<Ht;Lt++){let re=yt[Lt];Hu(Et,ut,T,re)}Pi&&Mt.render(T);for(let Lt=0,Ht=yt.length;Lt<Ht;Lt++){let re=yt[Lt];Bu(M,T,re,re.viewport)}}else ut.length>0&&Hu(Et,ut,T,L),Pi&&Mt.render(T),Bu(M,T,L)}j!==null&&V===0&&(Xt.updateMultisampleRenderTarget(j),Xt.updateRenderTargetMipmap(j)),H&&C.end(R),T.isScene===!0&&T.onAfterRender(R,T,L),dt.resetDefaultState(),X=-1,tt=null,b.pop(),b.length>0?(w=b[b.length-1],Xt.setTextureUnits(w.state.textureUnits),Ne===!0&&K.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,g.pop(),g.length>0?M=g[g.length-1]:M=null,U!==null&&U.renderEnd()};function Lc(T,L,q,H){if(T.visible===!1)return;if(T.layers.test(L.layers)){if(T.isGroup)q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(L);else if(T.isLight)w.pushLight(T),T.castShadow&&w.pushShadow(T);else if(T.isSprite){let Et=L.isArrayCamera?je:se;if(!T.frustumCulled||T.intersectsFrustum(Et)){H&&ti.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Ce);let ut=et.update(T),yt=T.material;yt.visible&&M.push(T,ut,yt,q,ti.z,null,L)}}else if(T.isMesh||T.isLine||T.isPoints){let Et=L.isArrayCamera?je:se;if(!T.frustumCulled||T.intersectsFrustum(Et)){let ut=et.update(T),yt=T.material;if(H&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),ti.copy(T.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),ti.copy(ut.boundingSphere.center)),ti.applyMatrix4(T.matrixWorld).applyMatrix4(Ce)),Array.isArray(yt)){let Lt=ut.groups;for(let Ht=0,re=Lt.length;Ht<re;Ht++){let Ct=Lt[Ht],ee=yt[Ct.materialIndex];ee&&ee.visible&&M.push(T,ut,ee,q,ti.z,Ct,L)}}else yt.visible&&M.push(T,ut,yt,q,ti.z,null,L)}}}let ht=T.children;for(let Et=0,ut=ht.length;Et<ut;Et++)Lc(ht[Et],L,q,H)}function Bu(T,L,q,H){let{opaque:G,transmissive:ht,transparent:Et}=T;w.setupLightsView(q),Ne===!0&&K.setGlobalState(R.clippingPlanes,q),H&&lt.viewport(vt.copy(H)),G.length>0&&La(G,L,q),ht.length>0&&La(ht,L,q),Et.length>0&&La(Et,L,q),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function Hu(T,L,q,H){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[H.id]===void 0){let Ct=Ie.has("EXT_color_buffer_half_float")||Ie.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[H.id]=new Ti(1,1,{generateMipmaps:!0,type:Ct?nn:Ai,minFilter:tn,samples:Math.max(4,Pe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ae.workingColorSpace})}let ht=w.state.transmissionRenderTarget[H.id],Et=H.viewport||vt;ht.setSize(Et.z*R.transmissionResolutionScale,Et.w*R.transmissionResolutionScale);let ut=R.getRenderTarget(),yt=R.getActiveCubeFace(),Lt=R.getActiveMipmapLevel();R.setRenderTarget(ht),R.getClearColor(J),gt=R.getClearAlpha(),gt<1&&R.setClearColor(16777215,.5),R.clear(),Pi&&Mt.render(q);let Ht=R.toneMapping;R.toneMapping=vn;let re=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),w.setupLightsView(H),Ne===!0&&K.setGlobalState(R.clippingPlanes,H),La(T,q,H),Xt.updateMultisampleRenderTarget(ht),Xt.updateRenderTargetMipmap(ht),Ie.has("WEBGL_multisampled_render_to_texture")===!1){let Ct=!1;for(let ee=0,ke=L.length;ee<ke;ee++){let be=L[ee],{object:ye,geometry:si,material:At,group:di}=be;if(At.side===Xe&&ye.layers.test(H.layers)){let fe=At.side;At.side=ni,At.needsUpdate=!0,Gu(ye,q,H,si,At,di),At.side=fe,At.needsUpdate=!0,Ct=!0}}Ct===!0&&(Xt.updateMultisampleRenderTarget(ht),Xt.updateRenderTargetMipmap(ht))}R.setRenderTarget(ut,yt,Lt),R.setClearColor(J,gt),re!==void 0&&(H.viewport=re),R.toneMapping=Ht}function La(T,L,q){let H=L.isScene===!0?L.overrideMaterial:null;for(let G=0,ht=T.length;G<ht;G++){let Et=T[G],{object:ut,geometry:yt,group:Lt}=Et,Ht=Et.material;Ht.allowOverride===!0&&H!==null&&(Ht=H),ut.layers.test(q.layers)&&Gu(ut,L,q,yt,Ht,Lt)}}function Gu(T,L,q,H,G,ht){U!==null&&G.isNodeMaterial&&U.setObject(T,G),T.onBeforeRender(R,L,q,H,G,ht),T.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),G.onBeforeRender(R,L,q,H,T,ht),G.transparent===!0&&G.side===Xe&&G.forceSinglePass===!1?(G.side=ni,G.needsUpdate=!0,R.renderBufferDirect(q,L,H,G,T,ht),G.side=yn,G.needsUpdate=!0,R.renderBufferDirect(q,L,H,G,T,ht),G.side=Xe):R.renderBufferDirect(q,L,H,G,T,ht),T.onAfterRender(R,L,q,H,G,ht)}function Vu(T){let L=0;for(let q of T)q.texture!==null&&L++;return L}function Ir(T,L,q){L.isScene!==!0&&(L=wi);let H=Ft.get(T),G=w.state.lights,ht=w.state.shadowsArray,Et=G.state.version,ut=Q.getParameters(T,G.state,ht,L,q,w.state.lightProbeGridArray),yt=Q.getProgramCacheKey(ut),Lt=H.programs;H.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?L.environment:null,H.fog=L.fog;let Ht=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;H.envMap=A.get(T.envMap||H.environment,Ht),H.envMapRotation=H.environment!==null&&T.envMap===null?L.environmentRotation:T.envMapRotation,Lt===void 0&&(T.addEventListener("dispose",Jt),Lt=new Map,H.programs=Lt,H.programVariants=new Map);let re=Lt.get(yt);if(re!==void 0){if(H.currentProgram===re&&H.lightsStateVersion===Et)return qu(T,ut),re}else ut.uniforms=Q.getUniforms(T),U!==null&&T.isNodeMaterial&&U.build(T,q,ut),T.onBeforeCompile(ut,R),re=Q.acquireProgram(ut,yt),Lt.set(yt,re),H.uniforms=ut.uniforms;let Ct=H.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ct.clippingPlanes=K.uniform),qu(T,ut),H.needsLights=Jp(T),H.lightsStateVersion=Et,H.needsLights&&(Ct.ambientLightColor.value=G.state.ambient,Ct.sunLights.value=G.state.sun,Ct.sunLightShadows.value=G.state.sunShadow,Ct.directionalLights.value=G.state.directional,Ct.directionalLightShadows.value=G.state.directionalShadow,Ct.spotLights.value=G.state.spot,Ct.spotLightShadows.value=G.state.spotShadow,Ct.rectAreaLights.value=G.state.rectArea,Ct.ltc_1.value=G.state.rectAreaLTC1,Ct.ltc_2.value=G.state.rectAreaLTC2,Ct.pointLights.value=G.state.point,Ct.pointLightShadows.value=G.state.pointShadow,Ct.hemisphereLights.value=G.state.hemi,Ct.sunShadowMatrix.value=G.state.sunShadowMatrix,Ct.sunShadowCascade.value=G.state.sunShadowCascade,Ct.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ct.spotLightMatrix.value=G.state.spotLightMatrix,Ct.spotLightMap.value=G.state.spotLightMap,Ct.pointShadowMatrix.value=G.state.pointShadowMatrix),H.numLightProbeGrids=Vu(w.state.lightProbeGridArray),H.currentProgram=re,H.uniformsList=null,re}function $p(T,L,q,H,G){let ht=Ft.get(T),Et=ht.currentProgram.id+","+H+","+G,ut=ht.programVariants.get(Et);return ut===void 0?(ut=Ir(T,L,q),ht.programVariants.set(Et,ut)):(ht.currentProgram=ut,ht.uniformsList=null,ht.outputColorSpace=H,ht.toneMapping=G),ut}function Wu(T){if(T.uniformsList===null){let L=T.currentProgram.getUniforms();T.uniformsList=pr.seqWithValue(L.seq,T.uniforms)}return T.uniformsList}function qu(T,L){let q=Ft.get(T);q.outputColorSpace=L.outputColorSpace,q.batching=L.batching,q.batchingColor=L.batchingColor,q.instancing=L.instancing,q.instancingColor=L.instancingColor,q.instancingMorph=L.instancingMorph,q.skinning=L.skinning,q.morphTargets=L.morphTargets,q.morphNormals=L.morphNormals,q.morphColors=L.morphColors,q.morphTargetsCount=L.morphTargetsCount,q.numClippingPlanes=L.numClippingPlanes,q.numIntersection=L.numClipIntersection,q.vertexAlphas=L.vertexAlphas,q.vertexTangents=L.vertexTangents,q.toneMapping=L.toneMapping}function Zp(T,L,q,H,G){L.isScene!==!0&&(L=wi),Xt.resetTextureUnits();let ht=L.fog,Et=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?L.environment:null,ut=j===null?R.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ae.workingColorSpace,yt=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Lt=A.get(H.envMap||Et,yt),Ht=H.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,re=!!q.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ct=!!q.morphAttributes.position,ee=!!q.morphAttributes.normal,ke=!!q.morphAttributes.color,be=vn;H.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(be=R.toneMapping);let ye=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,si=ye!==void 0?ye.length:0,At=Ft.get(H),di=w.state.lights;if(Ne===!0&&(Ii===!0||T!==tt)){let we=T===tt&&H.id===X;K.setState(H,T,we)}let fe=!1,ms=!1;H.version===At.__version?At.needsLights&&At.lightsStateVersion!==di.state.version||G.isBatchedMesh&&At.batching===!1||!G.isBatchedMesh&&At.batching===!0||G.isBatchedMesh&&At.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&At.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&At.instancing===!1||!G.isInstancedMesh&&At.instancing===!0||G.isSkinnedMesh&&At.skinning===!1||!G.isSkinnedMesh&&At.skinning===!0||G.isInstancedMesh&&At.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&At.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&At.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&At.instancingMorph===!1&&G.morphTexture!==null||At.envMap!==Lt||H.fog===!0&&At.fog!==ht||At.numClippingPlanes!==void 0&&(At.numClippingPlanes!==K.numPlanes||At.numIntersection!==K.numIntersection)||At.vertexAlphas!==Ht||At.vertexTangents!==re||At.morphTargets!==Ct||At.morphNormals!==ee||At.morphColors!==ke||At.morphTargetsCount!==si||At.numLightProbeGrids!==Vu(w.state.lightProbeGridArray)?fe=!0:(At.outputColorSpace!==ut||At.toneMapping!==be)&&(ms=!0):(fe=!0,At.__version=H.version);let ri=At.currentProgram;(fe===!0||ms===!0)&&(ri=ms===!0?$p(H,L,G,ut,be):Ir(H,L,G),U&&H.isNodeMaterial&&U.onUpdateProgram(H,ri,At));let Da=!1,$n=!1,gs=!1,de=ri.getUniforms(),Ke=At.uniforms;if(lt.useProgram(ri.program)&&(Da=!0,$n=!0,gs=!0),H.id!==X&&(X=H.id,$n=!0),Da||tt!==T){lt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),de.setValue(k,"projectionMatrix",T.projectionMatrix),de.setValue(k,"viewMatrix",T.matrixWorldInverse);let We=de.map.cameraPosition;We!==void 0&&We.setValue(k,Wi.setFromMatrixPosition(T.matrixWorld)),Pe.logarithmicDepthBuffer&&de.setValue(k,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&de.setValue(k,"isOrthographic",T.isOrthographicCamera===!0),tt!==T&&(tt=T,$n=!0,gs=!0)}if(At.needsLights&&(di.state.sunShadowMap.length>0&&de.setValue(k,"sunShadowMap",di.state.sunShadowMap,Xt),di.state.directionalShadowMap.length>0&&de.setValue(k,"directionalShadowMap",di.state.directionalShadowMap,Xt),di.state.spotShadowMap.length>0&&de.setValue(k,"spotShadowMap",di.state.spotShadowMap,Xt),di.state.pointShadowMap.length>0&&de.setValue(k,"pointShadowMap",di.state.pointShadowMap,Xt)),G.isSkinnedMesh){de.setOptional(k,G,"bindMatrix"),de.setOptional(k,G,"bindMatrixInverse");let we=G.skeleton;we&&(we.boneTexture===null&&we.computeBoneTexture(),de.setValue(k,"boneTexture",we.boneTexture,Xt))}G.isBatchedMesh&&(de.setOptional(k,G,"batchingTexture"),de.setValue(k,"batchingTexture",G._matricesTexture,Xt),de.setOptional(k,G,"batchingIdTexture"),de.setValue(k,"batchingIdTexture",G._indirectTexture,Xt),de.setOptional(k,G,"batchingColorTexture"),G._colorsTexture!==null&&de.setValue(k,"batchingColorTexture",G._colorsTexture,Xt));let Xi=q.morphAttributes;if((Xi.position!==void 0||Xi.normal!==void 0||Xi.color!==void 0)&&I.update(G,q,ri),($n||At.receiveShadow!==G.receiveShadow)&&(At.receiveShadow=G.receiveShadow,de.setValue(k,"receiveShadow",G.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&L.environment!==null&&(Ke.envMapIntensity.value=L.environmentIntensity),Ke.dfgLUT!==void 0&&(Ke.dfgLUT.value=Ny()),$n){if(de.setValue(k,"toneMappingExposure",R.toneMappingExposure),At.needsLights&&Kp(Ke,gs),ht&&H.fog===!0&&rt.refreshFogUniforms(Ke,ht),rt.refreshMaterialUniforms(Ke,H,xt,Nt,w.state.transmissionRenderTarget[T.id]),At.needsLights&&At.numLightProbeGrids>0){let we=_,We=0;for(let hn of w.state.lightProbeGridArray)hn.texture!==null&&(we.textures[We]=hn.texture,we.min[We]=hn.boundingBox.min,we.max[We]=hn.boundingBox.max,we.resolution[We]=hn.resolution,we.intensity[We]=hn.intensity,We++);for(let hn in we)we[hn].length=We;Ke.probesSH.value=we.textures,Ke.probesMin.value=we.min,Ke.probesMax.value=we.max,Ke.probesResolution.value=we.resolution,Ke.probesIntensity.value=we.intensity}pr.upload(k,Wu(At),Ke,Xt)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(pr.upload(k,Wu(At),Ke,Xt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&de.setValue(k,"center",G.center),de.setValue(k,"modelViewMatrix",G.modelViewMatrix),de.setValue(k,"normalMatrix",G.normalMatrix),de.setValue(k,"modelMatrix",G.matrixWorld),H.uniformsGroups!==void 0){let we=H.uniformsGroups;for(let We=0,hn=we.length;We<hn;We++){let Yu=we[We];ft.update(Yu,ri),ft.bind(Yu,ri)}}return ri}function Kp(T,L){T.ambientLightColor.needsUpdate=L,T.sunLights.needsUpdate=L,T.sunLightShadows.needsUpdate=L,T.directionalLights.needsUpdate=L,T.directionalLightShadows.needsUpdate=L,T.pointLights.needsUpdate=L,T.pointLightShadows.needsUpdate=L,T.spotLights.needsUpdate=L,T.spotLightShadows.needsUpdate=L,T.rectAreaLights.needsUpdate=L,T.hemisphereLights.needsUpdate=L}function Jp(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(T,L,q){let H=Ft.get(T);H.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Ft.get(T.texture).__webglTexture=L,Ft.get(T.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:q,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,L){let q=Ft.get(T);q.__webglFramebuffer=L,q.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(T,L=0,q=0){j=T,$=L,V=q;let H=null,G=!1,ht=!1;if(T){let ut=Ft.get(T);if(ut.__useDefaultFramebuffer!==void 0){lt.bindFramebuffer(k.FRAMEBUFFER,ut.__webglFramebuffer),vt.copy(T.viewport),wt.copy(T.scissor),ne=T.scissorTest,lt.viewport(vt),lt.scissor(wt),lt.setScissorTest(ne),X=-1;return}else if(ut.__webglFramebuffer===void 0)Xt.setupRenderTarget(T);else if(ut.__hasExternalTextures)Xt.rebindTextures(T,Ft.get(T.texture).__webglTexture,Ft.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ht=T.depthTexture;if(ut.__boundDepthTexture!==Ht){if(Ht!==null&&Ft.has(Ht)&&(T.width!==Ht.image.width||T.height!==Ht.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xt.setupDepthRenderbuffer(T)}}let yt=T.texture;(yt.isData3DTexture||yt.isDataArrayTexture||yt.isCompressedArrayTexture)&&(ht=!0);let Lt=Ft.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Lt[L])?H=Lt[L][q]:H=Lt[L],G=!0):T.samples>0&&Xt.useMultisampledRTT(T)===!1?H=Ft.get(T).__webglMultisampledFramebuffer:Array.isArray(Lt)?H=Lt[q]:H=Lt,vt.copy(T.viewport),wt.copy(T.scissor),ne=T.scissorTest}else vt.copy(Ut).multiplyScalar(xt).round(),wt.copy(xe).multiplyScalar(xt).round(),ne=Re;if(q!==0&&(H=D),lt.bindFramebuffer(k.FRAMEBUFFER,H)&&lt.drawBuffers(T,H),lt.viewport(vt),lt.scissor(wt),lt.setScissorTest(ne),G){let ut=Ft.get(T.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+L,ut.__webglTexture,q)}else if(ht){let ut=L;for(let yt=0;yt<T.textures.length;yt++){let Lt=Ft.get(T.textures[yt]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+yt,Lt.__webglTexture,q,ut)}}else if(T!==null&&q!==0){let ut=Ft.get(T.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ut.__webglTexture,q)}X=-1};function Xu(T){let L=Ft.get(T);return(L.__readFormat!==T.format||L.__readType!==T.type)&&(L.__readFormat=T.format,L.__readType=T.type,L.__formatReadable=Pe.textureFormatReadable(T.format),L.__typeReadable=Pe.textureTypeReadable(T.type)),L}this.readRenderTargetPixels=function(T,L,q,H,G,ht,Et,ut=0){if(!(T&&T.isWebGLRenderTarget)){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=Ft.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Et!==void 0&&(yt=yt[Et]),Array.isArray(yt)&&(yt=yt[0]),yt){let Lt=lt.getBoundFramebuffer(k.READ_FRAMEBUFFER);lt.bindFramebuffer(k.READ_FRAMEBUFFER,yt);try{let Ht=T.textures[ut],re=Ht.format,Ct=Ht.type;T.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+ut);let ee=Xu(Ht);if(ee.__formatReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ee.__typeReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=T.width-H&&q>=0&&q<=T.height-G&&k.readPixels(L,q,H,G,st.convert(re),st.convert(Ct),ht)}finally{lt.bindFramebuffer(k.READ_FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(T,L,q,H,G,ht,Et,ut=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=Ft.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Et!==void 0&&(yt=yt[Et]),Array.isArray(yt)&&(yt=yt[0]),yt)if(L>=0&&L<=T.width-H&&q>=0&&q<=T.height-G){let Lt=lt.getBoundFramebuffer(k.READ_FRAMEBUFFER);lt.bindFramebuffer(k.READ_FRAMEBUFFER,yt);let Ht=T.textures[ut],re=Ht.format,Ct=Ht.type;T.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+ut);let ee=Xu(Ht);if(ee.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ee.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ke=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,ke),k.bufferData(k.PIXEL_PACK_BUFFER,ht.byteLength,k.STREAM_READ),k.readPixels(L,q,H,G,st.convert(re),st.convert(Ct),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),lt.bindFramebuffer(k.READ_FRAMEBUFFER,Lt);let be=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await cf(k,be,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,ke),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,ht),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(ke),k.deleteSync(be),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,L=null,q=0){let H=Math.pow(2,-q),G=Math.floor(T.image.width*H),ht=Math.floor(T.image.height*H),Et=L!==null?L.x:0,ut=L!==null?L.y:0;Xt.setTexture2D(T,0),lt.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,q,0,0,Et,ut,G,ht),lt.unbindTexture()},this.copyTextureToTexture=function(T,L,q=null,H=null,G=0,ht=0){let Et,ut,yt,Lt,Ht,re,Ct,ee,ke,be=T.isCompressedTexture?T.mipmaps[ht]:T.image;if(q!==null)Et=q.max.x-q.min.x,ut=q.max.y-q.min.y,yt=q.isBox3?q.max.z-q.min.z:1,Lt=q.min.x,Ht=q.min.y,re=q.isBox3?q.min.z:0;else{let de=Math.pow(2,-G);Et=Math.floor(T.width*de),ut=Math.floor(T.height*de),T.isDataArrayTexture?yt=be.depth:T.isData3DTexture?yt=Math.floor(be.depth*de):yt=1,Lt=0,Ht=0,re=0}H!==null?(Ct=H.x,ee=H.y,ke=H.z):(Ct=0,ee=0,ke=0);let ye=st.convert(L.format),si=st.convert(L.type),At;L.isData3DTexture?(Xt.setTexture3D(L,0),At=k.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(Xt.setTexture2DArray(L,0),At=k.TEXTURE_2D_ARRAY):(Xt.setTexture2D(L,0),At=k.TEXTURE_2D),lt.activeTexture(k.TEXTURE0),lt.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,L.flipY),lt.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),lt.pixelStorei(k.UNPACK_ALIGNMENT,L.unpackAlignment);let di=lt.getParameter(k.UNPACK_ROW_LENGTH),fe=lt.getParameter(k.UNPACK_IMAGE_HEIGHT),ms=lt.getParameter(k.UNPACK_SKIP_PIXELS),ri=lt.getParameter(k.UNPACK_SKIP_ROWS),Da=lt.getParameter(k.UNPACK_SKIP_IMAGES);lt.pixelStorei(k.UNPACK_ROW_LENGTH,be.width),lt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,be.height),lt.pixelStorei(k.UNPACK_SKIP_PIXELS,Lt),lt.pixelStorei(k.UNPACK_SKIP_ROWS,Ht),lt.pixelStorei(k.UNPACK_SKIP_IMAGES,re);let $n=T.isDataArrayTexture||T.isData3DTexture,gs=L.isDataArrayTexture||L.isData3DTexture;if(T.isDepthTexture){let de=Ft.get(T),Ke=Ft.get(L),Xi=Ft.get(de.__renderTarget),we=Ft.get(Ke.__renderTarget);lt.bindFramebuffer(k.READ_FRAMEBUFFER,Xi.__webglFramebuffer),lt.bindFramebuffer(k.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let We=0;We<yt;We++)$n&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ft.get(T).__webglTexture,G,re+We),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ft.get(L).__webglTexture,ht,ke+We)),k.blitFramebuffer(Lt,Ht,Lt+Et,Ht+ut,Ct,ee,Ct+Et,ee+ut,k.DEPTH_BUFFER_BIT,k.NEAREST);lt.bindFramebuffer(k.READ_FRAMEBUFFER,null),lt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(G!==0||T.isRenderTargetTexture||Ft.has(T)){let de=Ft.get(T),Ke=Ft.get(L);lt.bindFramebuffer(k.READ_FRAMEBUFFER,F),lt.bindFramebuffer(k.DRAW_FRAMEBUFFER,W);for(let Xi=0;Xi<yt;Xi++)$n?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,de.__webglTexture,G,re+Xi):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,de.__webglTexture,G),gs?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ke.__webglTexture,ht,ke+Xi):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ke.__webglTexture,ht),G!==0?k.blitFramebuffer(Lt,Ht,Lt+Et,Ht+ut,Ct,ee,Ct+Et,ee+ut,k.COLOR_BUFFER_BIT,k.NEAREST):gs?k.copyTexSubImage3D(At,ht,Ct,ee,ke+Xi,Lt,Ht,Et,ut):k.copyTexSubImage2D(At,ht,Ct,ee,Lt,Ht,Et,ut);lt.bindFramebuffer(k.READ_FRAMEBUFFER,null),lt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else gs?T.isDataTexture||T.isData3DTexture?k.texSubImage3D(At,ht,Ct,ee,ke,Et,ut,yt,ye,si,be.data):L.isCompressedArrayTexture?k.compressedTexSubImage3D(At,ht,Ct,ee,ke,be.width,be.height,yt,ye,be.data):k.texSubImage3D(At,ht,Ct,ee,ke,Et,ut,yt,ye,si,be):T.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,ht,Ct,ee,Et,ut,ye,si,be.data):T.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,ht,Ct,ee,be.width,be.height,ye,be.data):k.texSubImage2D(k.TEXTURE_2D,ht,Ct,ee,Et,ut,ye,si,be);lt.pixelStorei(k.UNPACK_ROW_LENGTH,di),lt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,fe),lt.pixelStorei(k.UNPACK_SKIP_PIXELS,ms),lt.pixelStorei(k.UNPACK_SKIP_ROWS,ri),lt.pixelStorei(k.UNPACK_SKIP_IMAGES,Da),ht===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&k.generateMipmap(At),lt.unbindTexture()},this.initRenderTarget=function(T){Ft.get(T).__webglFramebuffer===void 0&&Xt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Xt.setTextureCube(T,0):T.isData3DTexture?Xt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Xt.setTexture2DArray(T,0):Xt.setTexture2D(T,0),lt.unbindTexture()},this.resetState=function(){$=0,V=0,j=null,lt.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}};var O=(s=0,t=0,e=0)=>new N(s,t,e),Zt=(s,t,e)=>s<t?t:s>e?e:s,gi=(s,t,e)=>s+(t-s)*e,_a=(s,t,e)=>(e=Zt((e-s)/(t-s),0,1),e*e*(3-2*e)),he=(s,t,e,i)=>gi(s,t,1-Math.exp(-e*i)),Ue=Math.PI*2,xi=(s,t)=>{let e=(t-s)%Ue;return e>Math.PI&&(e-=Ue),e<-Math.PI&&(e+=Ue),e},ks=(s,t,e)=>s+Zt(xi(s,t),-e,e);function ba(s){let t=s>>>0||1;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var ot=(s=1,t)=>t===void 0?Math.random()*s:s+Math.random()*(t-s),Us=s=>s[Math.floor(Math.random()*s.length)],Wt=s=>Math.round(s*100)/100;function Xl(s,t){let e=Math.imul(s,374761393)+Math.imul(t,668265263)|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296}function Mn(s,t){let e=Math.floor(s),i=Math.floor(t),n=s-e,r=t-i;return n=n*n*(3-2*n),r=r*r*(3-2*r),gi(gi(Xl(e,i),Xl(e+1,i),n),gi(Xl(e,i+1),Xl(e+1,i+1),n),r)}var Yf=(s,t)=>Mn(s,t)*.55+Mn(s*2.1+7,t*2.1)*.3+Mn(s*4.3,t*4.3+3)*.15,ky={t:0},Yl=O(),nu=O();function Fs(s,t,e){Yl.subVectors(t,s),nu.subVectors(e,s);let i=Yl.lengthSq(),n=i?Zt(nu.dot(Yl)/i,0,1):0;return ky.t=n,nu.addScaledVector(Yl,-n).lengthSq()}function $f(s,t,e,i,n){let r=t.x-s.x,a=t.y-s.y,o=t.z-s.z,l=i.x-e.x,c=i.y-e.y,h=i.z-e.z,u=s.x-e.x,d=s.y-e.y,f=s.z-e.z,p=r*r+a*a+o*o,y=l*l+c*c+h*h,m=l*u+c*d+h*f,x=g=>g<0?0:g>1?1:g,v=0,E=0;if(p<1e-9)E=y<1e-9?0:x(m/y);else{let g=r*u+a*d+o*f;if(y<1e-9)v=x(-g/p);else{let b=r*l+a*c+o*h,C=p*y-b*b;v=C>1e-9?x((b*m-g*y)/C):0,E=(b*v+m)/y,E<0?(E=0,v=x(-g/p)):E>1&&(E=1,v=x((b-g)/p))}}let _=s.x+r*v,M=s.y+a*v,w=s.z+o*v;return n&&n.set(_,M,w),(_-e.x-l*E)**2+(M-e.y-c*E)**2+(w-e.z-h*E)**2}var Te={uTime:{value:0},uSunDir:{value:O(.3,.8,.4).normalize()},uSunCol:{value:new Pt(1,1,1)},uSky:{value:new Pt(.3,.3,.4)},uGnd:{value:new Pt(.2,.1,.2)},uRim:{value:new Pt(.3,.2,.5)},uFogCol:{value:new Pt(.1,0,.1)},uFog:{value:new _t(15,90)},uLP:{value:[0,1,2,3].map(()=>new ve(0,-999,0,1))},uLC:{value:[0,1,2,3].map(()=>new Pt(0,0,0))}},Uy=`
attribute vec4 aCol;
uniform float uTime,uSway,uFlash,uGlow; uniform vec3 uSunDir,uSunCol,uSky,uGnd,uRim,uFogCol,uTint,uFlashCol; uniform vec2 uFog; uniform vec4 uLP[4]; uniform vec3 uLC[4];
varying vec3 vC;
void main(){
 vec4 p=vec4(position,1.); vec3 n=normal;
 #ifdef USE_INSTANCING
  p=instanceMatrix*p; n=mat3(instanceMatrix)*n;
 #endif
 vec4 w=modelMatrix*p; n=normalize(mat3(modelMatrix)*n);
 if(uSway>0.){ float s=uSway*max(position.y,0.); w.x+=sin(uTime*1.3+w.x*.35+w.z*.2)*s; w.z+=cos(uTime*1.1+w.z*.4)*s*.7; }
 vec3 c=aCol.rgb*aCol.rgb*uTint;
 float d=dot(n,uSunDir)*.5+.5; vec3 L=uSunCol*d*d+mix(uGnd,uSky,n.y*.5+.5);
 for(int i=0;i<4;i++){ vec3 l=uLP[i].xyz-w.xyz; float q=length(l); float a=max(0.,1.-q/uLP[i].w); L+=uLC[i]*a*a*(dot(n,l/max(q,.01))*.4+.6); }
 vec3 v=normalize(cameraPosition-w.xyz); float r=1.-abs(dot(n,v));
 vC=c*L+uRim*r*r*r*(.25+c)+c*aCol.a*5.*uGlow;
 vC=mix(vC,uFlashCol,uFlash);
 vec4 mv=viewMatrix*w; float f=clamp((-mv.z-uFog.x)/(uFog.y-uFog.x),0.,1.);
 vC=mix(vC,uFogCol,f*f*(3.-2.*f)*(1.-min(aCol.a*uGlow,.85)*.75));
 gl_Position=projectionMatrix*mv;
}`,Fy=`
uniform float uFade; varying vec3 vC;
void main(){
 if(uFade<1.){ float h=fract(52.98*fract(dot(floor(gl_FragCoord.xy),vec2(.0671,.00584)))); if(h>uFade) discard; }
 gl_FragColor=vec4(vC,1.);
 #include <colorspace_fragment>
}`;function Tn(s={}){return new Se({vertexShader:Uy,fragmentShader:Fy,side:s.double?Xe:yn,uniforms:{...Te,uSway:{value:s.sway||0},uFlash:{value:0},uFlashCol:{value:new Pt(1,.9,.8)},uFade:{value:1},uGlow:{value:s.glow??1},uTint:{value:new Pt(1,1,1)}}})}var an=Tn(),Jl=Tn({double:!0}),ci=(s,t=1,e={})=>new _i({color:s,transparent:!0,opacity:t,blending:Oi,depthWrite:!1,side:Xe,fog:!1,...e}),O2=new ie,$l=new Gt,Zf=new Qt,Oy=new qe,Sn=O(),su=O(),rn=O(),ru=O(),au=O(),zy={},Kf=s=>Array.isArray(s)?s:zy[s]||=[s>>16&255,s>>8&255,s&255];function Gn(s,t,e){return Sn.set(...s||[0,0,0]),Zf.setFromEuler(Oy.set(...t||[0,0,0])),typeof e=="number"?su.set(e,e,e):su.set(...e||[1,1,1]),new ie().compose(Sn,Zf,su)}var Jf=new Map,rs=(s,t)=>{let e=Jf.get(s);return e||(e=t(),e.index&&(e=e.toNonIndexed()),Jf.set(s,e)),e},Vn=class{constructor(){this.p=[],this.n=[],this.c=[]}add(t,e,i={}){let n=t.attributes.position,r=t.attributes.normal,a=i.m||Gn(i.p,i.r,i.s);$l.getNormalMatrix(a);let o=Kf(e),l=i.c2!==void 0?Kf(i.c2):o,c=(i.glow||0)*255,h=i.flat,u=i.jit??.07,d=i.noise||0,f=0,p=1;l!==o&&(t.boundingBox||t.computeBoundingBox(),f=t.boundingBox.min.y,p=t.boundingBox.max.y-f||1);let y=[rn,ru,au];for(let m=0;m<n.count;m+=3){let x=this.p.length;for(let v=0;v<3;v++){let E=y[v].fromBufferAttribute(n,m+v),_=(E.y-f)/p;if(d){let w=1+d*(Math.sin(E.x*9.1+E.y*7.3)*Math.cos(E.z*8.7+E.y*5.1));E.multiplyScalar(w)}E.applyMatrix4(a),this.p.push(E.x,E.y,E.z);let M=1+(h?0:Math.sin(E.x*5.3+E.y*11.7+E.z*7.9)*u);this.c.push(Math.min(255,(o[0]+(l[0]-o[0])*_)*M),Math.min(255,(o[1]+(l[1]-o[1])*_)*M),Math.min(255,(o[2]+(l[2]-o[2])*_)*M),c),h||(Sn.fromBufferAttribute(r,m+v).applyMatrix3($l).normalize(),this.n.push(Sn.x,Sn.y,Sn.z))}if(h){ru.sub(rn),au.sub(rn),Sn.crossVectors(ru,au).normalize();for(let E=0;E<3;E++)this.n.push(Sn.x,Sn.y,Sn.z);let v=1+Math.sin(m*12.9898+this.p[x]*3)*u*1.6;for(let E=0;E<3;E++)for(let _=0;_<3;_++){let M=this.c.length-12+E*4+_;this.c[M]=Math.min(255,this.c[M]*v)}}}return this}merge(t,e,i){$l.getNormalMatrix(e);let n=i||[1,1,1],r=t.p,a=t.n,o=t.c;for(let l=0,c=0;l<r.length;l+=3,c+=4)rn.set(r[l],r[l+1],r[l+2]).applyMatrix4(e),this.p.push(rn.x,rn.y,rn.z),rn.set(a[l],a[l+1],a[l+2]).applyMatrix3($l).normalize(),this.n.push(rn.x,rn.y,rn.z),this.c.push(Math.min(255,o[c]*n[0]),Math.min(255,o[c+1]*n[1]),Math.min(255,o[c+2]*n[2]),o[c+3]);return this}box(t,e,i,n,r={}){return this.add(rs("b",()=>new zn(1,1,1)),n,{flat:1,...r,s:Zl(r.s,[t,e,i])})}ball(t,e,i={}){let n=i.d??2;return this.add(rs("i"+n+(i.flat?"f":""),()=>{let r=new Rs(1,n);if(!i.flat){let a=r.attributes.position;r.setAttribute("normal",a.clone())}return r}),e,{...i,s:Zl(i.s,[t,t,t])})}cyl(t,e,i,n,r={}){let a=r.n||7;return this.add(rs(`c${t/(e||.001)}|${!e}|${a}|${!!r.open}`,()=>new Qi(e?t/e:t?1:0,e?1:0,1,a,1,!!r.open)),n,{flat:1,...r,s:Zl(r.s,[e||t,i,e||t])})}cone(t,e,i,n={}){return this.cyl(0,t,e,i,n)}tor(t,e,i,n={}){let r=`t${(e/t).toFixed(3)}|${n.n||14}|${n.arc||0}`;return this.add(rs(r,()=>new ii(1,e/t,n.k||5,n.n||14,n.arc||Math.PI*2)),i,{...n,s:Zl(n.s,[t,t,t])})}tube(t,e,i,n,r={}){let a=r.n||6,o=O(0,1,.01),l=t.map(p=>O(...p)),c=[],h=[],u=[];for(let p=0;p<l.length;p++){let y=l[Math.min(p+1,l.length-1)].clone().sub(l[Math.max(p-1,0)]).normalize(),m=O().crossVectors(Math.abs(y.y)>.95?O(1,0,0):o,y).normalize(),x=O().crossVectors(y,m),v=p/(l.length-1),E=r.rf?r.rf(v):e+(i-e)*v;c.push(Array.from({length:a},(_,M)=>{let w=M/a*6.2832,g=m.clone().multiplyScalar(Math.cos(w)).addScaledVector(x,Math.sin(w));return[l[p].clone().addScaledVector(g,E),g]}))}let d=(...p)=>p.forEach(([y,m])=>{h.push(y.x,y.y,y.z),u.push(m.x,m.y,m.z)});for(let p=0;p<c.length-1;p++)for(let y=0;y<a;y++){let m=c[p][y],x=c[p][(y+1)%a],v=c[p+1][y],E=c[p+1][(y+1)%a];d(m,x,E),d(m,E,v)}let f=new pe;return f.setAttribute("position",new Vt(h,3)),f.setAttribute("normal",new Vt(u,3)),this.add(f,n,r)}lathe(t,e,i={}){let n=i.n||12;return this.add(rs(`l${n}|${t}`,()=>new na(t.map(([r,a])=>new _t(Math.max(r,1e-4),a)),n)),e,i)}pill(t,e,i,n,r,a={}){let o=O(...t),l=O(...e),c=o.distanceTo(l)||.001,h=a.k||2,u=[];for(let p=0;p<=h;p++){let y=p/h*1.5708;u.push([Math.sin(y)*i,-Math.cos(y)*i])}a.mid&&u.push([a.mid,c*(a.at??.5)]);for(let p=h;p>=0;p--){let y=p/h*1.5708;u.push([Math.sin(y)*n,c+Math.cos(y)*n])}let d=p=>+p.toFixed(3),f=new Qt().setFromUnitVectors(O(0,1,0),l.clone().sub(o).normalize());return this.lathe(u.map(p=>p.map(d)),r,{n:8,...a,m:new ie().compose(o,f,O(...a.sq||[1,1,1]))})}rbox(t,e,i,n,r,a={}){let o=`rb${[t,e,i,n].map(l=>l.toFixed(3))}`;return this.add(rs(o,()=>{let l=new zn(1,1,1,3,3,3),c=l.attributes.position,h=l.attributes.normal,u=[t/2,e/2,i/2],d=u.map(y=>Math.min(n,y*.98)),f=[0,0,0],p=[0,0,0];for(let y=0;y<c.count;y++){for(let x=0;x<3;x++){let v=c.getComponent(y,x),E=Math.sign(v),_=u[x]-d[x];f[x]=E*_,p[x]=Math.abs(v)>.4?E:0}let m=Math.hypot(...p)||1;for(let x=0;x<3;x++)c.setComponent(y,x,f[x]+p[x]/m*d[x]),h.setComponent(y,x,p[x]/m)}return l}),r,a)}tri(t,e,i={}){let n=new pe,r=[];for(let a=1;a<t.length-1;a++)r.push(...t[0],...t[a],...t[a+1]),r.push(...t[0],...t[a+1],...t[a]);return n.setAttribute("position",new Vt(r,3)),n.setAttribute("normal",new Vt(new Float32Array(r.length),3)),this.add(n,e,{flat:1,...i})}eye(t,e={}){let i=e.m||Gn(e.p,e.r),n=e.iris??13116974,r=t<.06?1:2,a=t<.06?8:14,o=e.w??.62,l=(h,u)=>rs(`cap${h.toFixed(2)}|${u}|${a}`,()=>new ji(1,a,u,0,Math.PI*2,0,h).rotateX(Math.PI/2)),c=(h,u=1)=>i.clone().multiply(Gn([0,0,0],[0,0,0],[h*u,h,h]));return this.ball(1,e.sclera??14273976,{m:c(t),d:r,c2:e.sclera2??15787734,jit:.05,glow:e.sg||0}),this.add(l(o,2),By(n,.5),{m:c(t*1.012),jit:0,glow:(e.glow||0)*.5}),this.add(l(o*.82,2),n,{m:c(t*1.022),jit:.25,glow:e.glow||0}),this.add(l(o*.42,1),e.pupil??525068,{m:c(t*1.04,e.slit?.4:1),jit:0}),t>.05&&this.ball(t*.1,16777215,{m:i.clone().multiply(Gn([t*.32,t*.38,t*.9],[0,0,0],t*.1)),d:0,glow:.3}),e.lid&&this.add(rs("lid"+a,()=>new ji(1,a,4,0,Math.PI*2,0,1.25)),e.lid,{m:i.clone().multiply(Gn([0,0,0],[-.35,0,0],t*1.1)),jit:.03}),this}build(){let t=this.p.length/3,e=new pe;e.setAttribute("position",new Le(new Float32Array(this.p),3));let i=new Int8Array(t*4);for(let n=0;n<t;n++)i[n*4]=this.n[n*3]*127,i[n*4+1]=this.n[n*3+1]*127,i[n*4+2]=this.n[n*3+2]*127;return e.setAttribute("normal",new Le(i,4,!0)),e.setAttribute("aCol",new Le(new Uint8Array(this.c.map(n=>n<0?0:n)),4,!0)),e.computeBoundingSphere(),this.tris=t/3,e}mesh(t=an){return new Rt(this.build(),t)}},Zl=(s,t)=>s===void 0?t:typeof s=="number"?t.map(e=>e*s):t.map((e,i)=>e*s[i]),By=(s,t)=>(Math.min(255,(s>>16&255)*t)<<16|Math.min(255,(s>>8&255)*t)<<8|Math.min(255,(s&255)*t))>>>0,zi=(s,t,e)=>[16,8,0].reduce((i,n)=>i|Math.round((s>>n&255)*(1-e)+(t>>n&255)*e)<<n,0)>>>0,Qf=new Map,hi=(s,t)=>{let e=Qf.get(s);if(!e){let i=new Vn;t(i),e=i.build(),Qf.set(s,e)}return e},wa=[];function on(s,t,e,i=1){wa.push({p:s,color:t,radius:e,power:i})}function jf(s){for(let t of wa)t.d=t.p.distanceTo(s)-t.radius*t.power*.5;wa.sort((t,e)=>t.d-e.d);for(let t=0;t<4;t++){let e=wa[t];e?(Te.uLP.value[t].set(e.p.x,e.p.y,e.p.z,e.radius),Te.uLC.value[t].set(e.color).multiplyScalar(e.power)):Te.uLC.value[t].setRGB(0,0,0)}wa.length=0}var xr=700,Kl=class{constructor(t){let e=this.g=new pe;this.pos=new Float32Array(xr*3),this.col=new Float32Array(xr*4),this.vel=new Float32Array(xr*3),this.l=new Float32Array(xr*4),this.i=0,e.setAttribute("position",new Le(this.pos,3).setUsage(Ds)),e.setAttribute("aC",new Le(this.col,4).setUsage(Ds)),e.boundingSphere=new vi(O(),1e9),this.m=new Es(e,new Se({transparent:!0,depthWrite:!1,blending:Oi,uniforms:{uS:{value:900}},vertexShader:"attribute vec4 aC; varying vec3 vC; uniform float uS; void main(){ vC=aC.rgb; vec4 p=viewMatrix*vec4(position,1.); gl_PointSize=min(aC.a*uS/max(-p.z,.1),90.); if(aC.a<=0.) p.z=9.; gl_Position=projectionMatrix*p; }",fragmentShader:"varying vec3 vC; void main(){ float d=length(gl_PointCoord-.5)*2.; float a=max(0.,1.-d); gl_FragColor=vec4(vC*a*a,a); }"})),this.m.frustumCulled=!1,t.add(this.m),this.tmp=new Pt}one(t,e,i,n,r,a,o,l=0){let c=this.i=(this.i+1)%xr;this.pos.set([t.x,t.y,t.z],c*3),this.vel.set([e,i,n],c*3),this.tmp.set(r),this.col.set([this.tmp.r,this.tmp.g,this.tmp.b,a],c*4),this.l.set([o,o,a,l],c*4)}burst(t,e,i=14,n=3,r=.05,a=.6,o=4){for(let l=0;l<i;l++){let c=ot(6.283),h=ot(-1,1),u=Math.sqrt(1-h*h),d=n*ot(.3,1);this.one(t,Math.cos(c)*u*d,h*d+n*.25,Math.sin(c)*u*d,e,r*ot(.5,1.3),a*ot(.5,1.2),o)}}update(t){let{pos:e,vel:i,l:n,col:r}=this;for(let a=0;a<xr;a++){let o=a*4;if(n[o]<=0)continue;n[o]-=t;let l=a*3;if(n[o]<=0){r[o+3]=0;continue}i[l+1]-=n[o+3]*t,e[l]+=i[l]*t,e[l+1]+=i[l+1]*t,e[l+2]+=i[l+2]*t,r[o+3]=n[o+2]*Math.min(1,n[o]/n[o+1]*1.6)}this.g.attributes.position.needsUpdate=this.g.attributes.aC.needsUpdate=!0}};var En;function Ma(){if(En)return En;let s=256,t=new Uint8Array(s*s*4),e=(i,n,r,a)=>{let o=i/s*r,l=n/s*r,c=o/r,h=l/r,u=(d,f)=>Mn(d+a,f+a);return(u(o,l)*(1-c)+u(o-r,l)*c)*(1-h)+(u(o,l-r)*(1-c)+u(o-r,l-r)*c)*h};for(let i=0;i<s;i++)for(let n=0;n<s;n++){let r=(i*s+n)*4;t[r]=255*(e(n,i,5,40)*.5+e(n,i,11,80)*.3+e(n,i,27,120)*.2),t[r+1]=255*e(n,i,40,200),t[r+2]=255*e(n,i,9,300),t[r+3]=255}return En=new Ms(t,s,s),En.wrapS=En.wrapT=nr,En.minFilter=tn,En.magFilter=ei,En.generateMipmaps=!0,En.needsUpdate=!0,En}var tp=`
vec3 eyeColor(vec2 p,vec2 look,float blink,sampler2D T,vec3 iris,float rage,float t){
 float r=length(p); float a=atan(p.y,p.x);
 vec3 sc=mix(vec3(.86,.78,.70),vec3(.62,.36,.40),smoothstep(.45,1.,r));
 float vn=texture2D(T,vec2(a*.4775,r*.55)).g; float vv=texture2D(T,p*.9+3.).r; float vein=smoothstep(.10,.0,abs(vn-.5+(vv-.5)*.5))*smoothstep(.35,.95,r);
 sc=mix(sc,vec3(.55,.05,.10),vein*(.55+rage*.45)); sc*=.72+.28*vv*1.6;
 vec2 q=p-look*.42*(1.-r*.2); float ir=length(q); float ia=atan(q.y,q.x);
 float f=texture2D(T,vec2(ia*.9549,ir*.35+.1)).g*.6+texture2D(T,vec2(ia*.4775+.3,ir*.8)).b*.6;
 vec3 ic=iris*(.35+f*1.15)*(1.-smoothstep(.30,.44,ir)*.55)+vec3(1.,.62,.25)*smoothstep(.24,.13,ir)*.8*f;
 float R=.43; sc=mix(ic,sc,smoothstep(R-.015,R+.02,ir)); sc*=1.-.55*smoothstep(.06,.0,abs(ir-R));
 float pr=.15+.02*sin(t*.7)+rage*-.05; float pu=length(q*vec2(1.+rage*1.8,1.)); sc=mix(vec3(.012,.0,.02),sc,smoothstep(pr-.01,pr+.012,pu));
 sc+=vec3(1.,.95,.9)*smoothstep(.055,.03,length(q-vec2(-.13,.15)))*.8;
 float lid=mix(1.25,-.02,blink); float top=lid*(1.-p.x*p.x*.45), bot=-lid*(1.-p.x*p.x*.35);
 float cover=max(smoothstep(top-.01,top+.01,p.y),smoothstep(bot+.01,bot-.01,p.y));
 vec3 skin=mix(vec3(.20,.07,.20),vec3(.35,.13,.24),texture2D(T,vec2(p.x*.6,p.y*1.4)).r)*(.55+.45*smoothstep(1.,.0,abs(p.y)));
 skin*=.6+.4*smoothstep(0.,.12,min(abs(p.y-top),abs(p.y-bot)));
 return mix(sc,skin,cover);
}`,ep=()=>({T:{value:Ma()},look:{value:new _t},blink:{value:0},iris:{value:new Pt(.62,.06,.16)},rage:{value:0},uTime:Te.uTime,fade:{value:1}});function ip(s){let t=ep();return t.flash={value:0},new Rt(new ji(s,40,28),new Se({uniforms:t,vertexShader:"varying vec3 vP; varying vec3 vN; varying vec3 vV; void main(){ vP=normalize(position); vec4 w=modelMatrix*vec4(position,1.); vN=normalize(mat3(modelMatrix)*normal); vV=normalize(cameraPosition-w.xyz); gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`uniform sampler2D T; uniform vec2 look; uniform float blink,rage,uTime,flash,fade; uniform vec3 iris; varying vec3 vP,vN,vV; ${tp}
  void main(){ vec3 c; if(vP.z>0.) c=eyeColor(vP.xy,look,blink,T,iris,rage,uTime); else { float n=texture2D(T,vP.xy*.8).r; c=mix(vec3(.42,.16,.2),vec3(.18,.05,.14),n); } float l=.45+.55*max(0.,vN.y*.5+.5); float rim=pow(1.-max(dot(vN,vV),0.),3.); c=c*l+vec3(.6,.12,.35)*rim*.8; c=mix(c,vec3(1.,.95,.8),flash); gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
  }`}))}var Ql=class{constructor(t){this.g=new ce,t.add(this.g),this.u={T:{value:Ma()},uTime:Te.uTime,h:{value:new Pt},m:{value:new Pt},z:{value:new Pt},c:{value:new Pt},cl:{value:.6},md:{value:O(0,.4,-1).normalize()}},this.dome=new Rt(new ji(400,32,20),new Se({side:ni,depthWrite:!1,depthTest:!1,uniforms:this.u,vertexShader:"varying vec3 d; void main(){ d=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform sampler2D T; uniform float uTime,cl; uniform vec3 h,m,z,c,md; varying vec3 d;
    void main(){ vec3 n=normalize(d); float y=n.y; vec3 k=mix(h,m,smoothstep(-.02,.28,y)); k=mix(k,z,smoothstep(.22,.8,y));
     vec2 p=n.xz/(abs(y)+.28); float a=texture2D(T,p*.11+uTime*.0009).r, b=texture2D(T,p*.23-uTime*.0013+a*.12).r; float q=smoothstep(.46,.78,a*.6+b*.55)*cl*smoothstep(-.02,.12,y);
     k=mix(k,c*(.55+b*.9),q); float g=max(0.,dot(n,md)); k+=c*pow(g,9.)*.55; k+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9,78.2)))*43758.5)-.5)*.006; gl_FragColor=vec4(max(k,0.),1.);
     #include <colorspace_fragment>
    }`})),this.dome.renderOrder=-10,this.dome.frustumCulled=!1,this.g.add(this.dome);let e=ba(9),i=[],n=[];for(let a=0;a<700;a++){let o=e()**.7,l=e()*6.283,c=Math.sqrt(1-o*o);i.push(Math.cos(l)*c*380,o*380,Math.sin(l)*c*380),n.push(1+e()*2.5)}let r=new pe;r.setAttribute("position",new Vt(i,3)),r.setAttribute("s",new Vt(n,1)),this.su={uTime:Te.uTime,a:{value:1},eye:{value:0}},this.stars=new Es(r,new Se({transparent:!0,depthWrite:!1,depthTest:!1,blending:Oi,uniforms:this.su,vertexShader:"attribute float s; uniform float uTime,eye; varying float v; void main(){ v=.45+.55*sin(uTime*(.3+s*.4)+s*40.); gl_PointSize=s*(1.6+eye*7.); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"uniform float a,eye; varying float v; void main(){ vec2 p=gl_PointCoord*2.-1.; float d=length(p); float k=max(0.,1.-d)*(.4+.6*v); if(eye>.5){ float open=max(.08,v); float lid=smoothstep(.0,.15,open*(1.-p.x*p.x)*.7-abs(p.y)); k=lid*(1.-smoothstep(.12,.22,d))*.0+lid*(d<.2?.05:.9); } gl_FragColor=vec4(vec3(1.,.86,.95)*k*a,1.); }"})),this.stars.renderOrder=-9,this.stars.frustumCulled=!1,this.g.add(this.stars),this.mu=ep(),this.mu.halo={value:new Pt(.7,.1,.35)},this.moon=new Rt(new Je(1,1),new Se({transparent:!0,depthWrite:!1,depthTest:!1,uniforms:this.mu,vertexShader:"varying vec2 vU; void main(){ vU=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform sampler2D T; uniform vec2 look; uniform float blink,rage,uTime,fade; uniform vec3 iris,halo; varying vec2 vU; ${tp}
    void main(){ vec2 p=vU*1.6; float r=length(p); float ed=smoothstep(1.,.985,r); vec3 c=vec3(0.); if(r<1.) c=eyeColor(p,look,blink,T,iris,rage,uTime)*(1.-.45*smoothstep(.6,1.,r)); float g=pow(max(0.,1.6-r)/.6,2.6)*.55*(1.-ed); gl_FragColor=vec4(mix(halo,c,ed),max(ed,g)*fade);
     #include <colorspace_fragment>
    }`})),this.moon.renderOrder=-8,this.moon.frustumCulled=!1,this.g.add(this.moon),this.nextBlink=6,this.bt=9,this.t=0,this.tl=O(),this.lidded=0}set(t){this.u.h.value.set(t.h),this.u.m.value.set(t.m),this.u.z.value.set(t.z),this.u.c.value.set(t.c),this.u.cl.value=t.cl??.7,this.su.a.value=t.stars??1;let e=t.moon||{},i=e.az??0,n=e.el??.5;this.u.md.value.set(Math.sin(i)*Math.cos(n),Math.sin(n),-Math.cos(i)*Math.cos(n)),this.moon.position.copy(this.u.md.value).multiplyScalar(360);let r=(e.size??190)*1.6;this.moon.scale.set(r,r,1),this.g.updateMatrixWorld(!0),this.moon.lookAt(this.g.position),this.moon.visible=e.hide!==!0,this.mu.iris.value.set(e.iris??11545150),this.mu.halo.value.set(e.halo??9051989),this.mu.fade.value=1,Te.uSunDir.value.copy(this.u.md.value).lerp(O(.3,1,.4),.45).normalize(),Te.uSunCol.value.set(t.sun??13213888).multiplyScalar(t.sunK??1.5),Te.uSky.value.set(t.sky??5917306).multiplyScalar(t.skyK??1.3),Te.uGnd.value.set(t.gnd??3809336),Te.uRim.value.set(t.rim??10115752),Te.uFogCol.value.set(t.fogc??t.h),Te.uFog.value.set(...t.fog||[14,95])}update(t,e,i){this.g.position.copy(e),this.t+=t,this.bt+=t,this.t>this.nextBlink&&(this.t=0,this.bt=0,this.nextBlink=ot(7,22));let n=this.bt<1.5?Math.sin(Math.min(1,this.bt/1.5)*Math.PI)**.6:0;this.mu.blink.value=Math.max(this.lidded,n,.06+.05*Math.sin(Te.uTime.value*.11));let r=Te.uTime.value,a=.5+.5*Math.sin(r*.07),o=Math.sin(r*.13)*.6*(1-a)+i.x*-.5*a+e.x*-.006,l=-.55*a+Math.cos(r*.17)*.4*(1-a);this.mu.look.value.x=he(this.mu.look.value.x,o,.9,t),this.mu.look.value.y=he(this.mu.look.value.y,l,.9,t)}};var np={village:[0,3,5,7,10],fields:[0,2,3,7,8],forest:[0,1,5,7,8],cathedral:[0,3,7,8,11],kingdom:[0,1,4,5,8],domain:[0,1,6,7,11],mountain:[0,2,4,7,9],moon:[0,1,3,6,9]},sp={village:110,fields:98,forest:82.4,cathedral:87.3,kingdom:73.4,domain:65.4,mountain:130.8,moon:61.7},jl=class{constructor(){this.ctx=null,this.vol={master:.9,music:.6,sfx:1},this.theme="village",this.intensity=0,this.nextNote=0,this.nextBeat=0,this.beat=0,this.nextAmb=4}start(){if(this.ctx){this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ctx=new t;e.resume();let i=e.createDynamicsCompressor();i.threshold.value=-14,i.connect(e.destination),this.master=e.createGain(),this.master.connect(i),this.sfx=e.createGain(),this.sfx.connect(this.master),this.music=e.createGain(),this.music.connect(this.master),this.voice=e.createGain(),this.voice.connect(this.master);let n=e.sampleRate*3.2,r=e.createBuffer(2,n,e.sampleRate);for(let h=0;h<2;h++){let u=r.getChannelData(h);for(let d=0;d<n;d++)u[d]=(Math.random()*2-1)*(1-d/n)**2.6}this.rev=e.createConvolver(),this.rev.buffer=r;let a=e.createGain();a.gain.value=.5,this.rev.connect(a),a.connect(this.master);let o=this.noiseBuf=e.createBuffer(1,e.sampleRate*2,e.sampleRate),l=o.getChannelData(0);for(let h=0;h<l.length;h++)l[h]=Math.random()*2-1;let c=e.createBufferSource();c.buffer=o,c.loop=!0,this.wf=e.createBiquadFilter(),this.wf.type="bandpass",this.wf.frequency.value=320,this.wf.Q.value=1.4,this.wg=e.createGain(),this.wg.gain.value=.05,c.connect(this.wf),this.wf.connect(this.wg),this.wg.connect(this.sfx),c.start(),this.dr=[1,1.004,1.5,.5].map((h,u)=>{let d=e.createOscillator();d.type=u===3?"triangle":"sawtooth";let f=e.createGain();return f.gain.value=[.05,.05,.02,.12][u],d.connect(f),d.m=h,[d,f]}),this.df=e.createBiquadFilter(),this.df.type="lowpass",this.df.frequency.value=260,this.df.Q.value=3,this.dr.forEach(([h,u])=>{u.connect(this.df),h.start()}),this.df.connect(this.music),this.df.connect(this.rev),this.setTheme(this.theme),this.apply()}apply(){this.ctx&&(this.master.gain.value=this.vol.master,this.music.gain.value=this.vol.music,this.sfx.gain.value=this.vol.sfx)}setTheme(t){if(this.theme=np[t]?t:"village",!this.ctx)return;let e=this.ctx.currentTime;this.dr.forEach(([i])=>i.frequency.setTargetAtTime(sp[this.theme]*i.m,e,1.5)),this.wg.gain.setTargetAtTime(t==="cathedral"?.025:t==="mountain"?.08:.05,e,2)}out(t,e=1,i=.15){let n=this.ctx,r=n.createGain();r.gain.value=e;let a=r;if(t){let o=n.createPanner();o.panningModel="equalpower",o.distanceModel="inverse",o.refDistance=3,o.rolloffFactor=1.1,o.maxDistance=90,o.positionX.value=t.x,o.positionY.value=t.y,o.positionZ.value=t.z,r.connect(o),a=o}if(a.connect(this.sfx),i){let o=n.createGain();o.gain.value=i,a.connect(o),o.connect(this.rev)}return r}tone(t){if(!this.ctx)return;let e=this.ctx,i=e.currentTime+(t.delay||0),n=t.t||.3,r=e.createOscillator(),a=e.createGain();if(r.type=t.type||"sine",r.frequency.setValueAtTime(Math.max(20,t.f),i),t.f2&&r.frequency.exponentialRampToValueAtTime(Math.max(20,t.f2),i+n),t.vib){let l=e.createOscillator(),c=e.createGain();l.frequency.value=t.vib,c.gain.value=t.f*(t.vd||.06),l.connect(c),c.connect(r.frequency),l.start(i),l.stop(i+n+.1)}a.gain.setValueAtTime(1e-4,i),a.gain.exponentialRampToValueAtTime(Math.max(2e-4,t.g??.3),i+(t.a||.005)),a.gain.exponentialRampToValueAtTime(1e-4,i+n);let o=r;if(t.lp){let l=e.createBiquadFilter();l.type="lowpass",l.frequency.value=t.lp,r.connect(l),o=l}o.connect(a),a.connect(t.bus||this.out(t.pos,1,t.wet)),r.start(i),r.stop(i+n+.05)}noise(t){if(!this.ctx)return;let e=this.ctx,i=e.currentTime+(t.delay||0),n=t.t||.2,r=e.createBufferSource(),a=e.createBiquadFilter(),o=e.createGain();r.buffer=this.noiseBuf,a.type=t.type||"bandpass",a.Q.value=t.q||1,a.frequency.setValueAtTime(t.f,i),t.f2&&a.frequency.exponentialRampToValueAtTime(t.f2,i+n),o.gain.setValueAtTime(1e-4,i),o.gain.exponentialRampToValueAtTime(t.g??.3,i+(t.a||.005)),o.gain.exponentialRampToValueAtTime(1e-4,i+n),r.connect(a),a.connect(o),o.connect(this.out(t.pos,1,t.wet)),r.start(i,Math.random()),r.stop(i+n+.05)}play(t,e,i=1){this.ctx&&ou[t]&&ou[t](this,e,i)}update(t,e,i,n){let r=this.ctx;if(!r)return;let a=r.listener,o=r.currentTime;a.positionX?(a.positionX.value=e.x,a.positionY.value=e.y,a.positionZ.value=e.z,a.forwardX.value=i.x,a.forwardY.value=i.y,a.forwardZ.value=i.z,a.upX.value=n.x,a.upY.value=n.y,a.upZ.value=n.z):(a.setPosition(e.x,e.y,e.z),a.setOrientation(i.x,i.y,i.z,n.x,n.y,n.z)),this.wf.frequency.value=300+Math.sin(o*.3)*120+Math.sin(o*.77)*60;let l=this.intensity;this.df.frequency.value=230+Math.sin(o*.11)*90+l*260;let c=np[this.theme],h=sp[this.theme],u=d=>h*2**((Us(c)+12*d)/12);if(o>this.nextNote){this.nextNote=o+ot(1.6,5)/(1+l);let d=u(Us([1,2,2,3]));this.theme==="mountain"||this.theme==="cathedral"||Math.random()<.4?(this.tone({f:d,t:4,g:.05,a:.01,bus:this.mb()}),this.tone({f:d*2.76,t:1.6,g:.014,a:.01,bus:this.mb()})):this.tone({f:d,f2:d*Us([1,.985,1.02]),type:"triangle",t:4.5,a:1.3,g:.06,vib:4.6,vd:.006,bus:this.mb()})}if(l>.05&&o>this.nextBeat){let d=l>.8?.27:.36,f=this.beat++;this.nextBeat=Math.max(o,this.nextBeat+d),(f%8===0||f%8===3||l>.8&&f%8===6)&&this.tone({f:78,f2:36,t:.4,g:.42*l,bus:this.music}),f%2&&Math.random()<.5+l*.3&&this.tone({f:ot(240,300),f2:150,t:.1,g:.07*l,type:"triangle",bus:this.music}),l>.6&&f%4===0&&this.tone({f:h*2**(c[(f/4|0)%c.length]/12),type:"sawtooth",lp:500,t:.8,g:.12*l,bus:this.mb()})}if(o>this.nextAmb){this.nextAmb=o+ot(5,13);let d=ot(6.28),f=ot(18,40),p={x:e.x+Math.cos(d)*f,y:e.y+ot(1,9),z:e.z+Math.sin(d)*f};this.play(Us(rp[this.theme]||rp.village),p)}}mb(){if(!this._mb){let t=this._mb=this.ctx.createGain();t.connect(this.music);let e=this.ctx.createGain();e.gain.value=.6,t.connect(e),e.connect(this.rev)}return this._mb}},rp={village:["far_moan","creak","chirr"],fields:["chirr","far_moan","titter"],forest:["creak","titter","far_moan","knock"],cathedral:["drip","drip","far_bell","far_moan"],kingdom:["far_bell","creak","clank_far"],domain:["far_moan","whale","titter"],mountain:["chime","chime","whale"],moon:["whale","far_moan"]},ou={whoosh:(s,t,e)=>s.noise({f:380+e*160,f2:900+e*420,q:1.6,t:.2,g:Zt(e*.06,.03,.4),a:.05,pos:t}),whoosh_heavy:(s,t,e)=>{s.noise({f:160+e*60,f2:420+e*120,q:1.4,t:.34,g:Zt(e*.1,.05,.5),a:.1,pos:t})},whoosh_light:(s,t,e)=>{s.noise({f:1400,f2:3800,q:3,t:.3,g:.1,a:.06,pos:t}),[523,659,784].forEach((i,n)=>s.tone({f:i*(1+e*.03),f2:i*1.5,t:.5,g:.05,a:.08,pos:t,wet:.6,delay:n*.03}))},hit:(s,t,e)=>{s.noise({f:900,f2:200,t:.12,g:.5,pos:t,q:.8}),s.tone({f:190,f2:60,t:.16,g:.5,pos:t,type:"triangle"}),s.noise({f:2600,f2:700,t:.07,g:.22*e,pos:t,q:2})},hit_light:(s,t)=>{s.noise({f:3e3,f2:300,t:.5,g:.5,pos:t}),[392,587,880,1175].forEach(e=>s.tone({f:e,t:.9,g:.1,pos:t,wet:.8})),s.tone({f:120,f2:34,t:.5,g:.7,pos:t})},block:(s,t)=>{[1240,1873,2711].forEach(e=>s.tone({f:e*ot(.97,1.03),t:.35,g:.13,type:"triangle",pos:t})),s.noise({f:3800,t:.06,g:.4,pos:t})},parry:(s,t)=>{[880,1320,1980,2640].forEach((e,i)=>s.tone({f:e,t:.8,g:.13,pos:t,wet:.6,delay:i*.015})),s.noise({f:5e3,t:.1,g:.4,pos:t})},hurt:(s,t)=>{s.tone({f:130,f2:50,t:.3,g:.6,type:"triangle"}),s.noise({f:300,t:.2,g:.3})},dodge:s=>s.noise({f:700,f2:2200,t:.28,g:.22,a:.04}),dash:s=>{s.noise({f:300,f2:1800,t:.35,g:.35,a:.03})},jump:s=>s.noise({f:260,f2:700,t:.16,g:.2}),land:s=>s.tone({f:90,f2:45,t:.12,g:.3}),step:s=>s.noise({f:ot(180,320),t:.07,g:.1}),pat:(s,t)=>s.noise({f:420,f2:160,t:.08,g:.25,pos:t}),sheathe:(s,t)=>{s.noise({f:5200,f2:1700,q:4,t:.28,g:.16,pos:t}),s.tone({f:900,t:.08,g:.1,delay:.24,pos:t})},draw:(s,t)=>{s.noise({f:1700,f2:6200,q:4,t:.32,g:.2,pos:t}),s.tone({f:2093,t:.7,g:.05,pos:t,delay:.1})},grab:(s,t)=>s.noise({f:700,t:.05,g:.15,pos:t}),stow:(s,t)=>{s.noise({f:420,f2:180,t:.14,g:.3,pos:t})},bag:s=>{s.noise({f:300,f2:900,t:.25,g:.25}),s.tone({f:330,t:.3,g:.06,delay:.1})},click:s=>s.tone({f:660,t:.05,g:.1,type:"triangle"}),deny:s=>{s.tone({f:180,f2:140,t:.25,g:.2,type:"square",lp:700})},hopes:(s,t)=>[784,988,1175].forEach((e,i)=>s.tone({f:e,t:.5,g:.07,delay:i*.06,wet:.5})),pickup:s=>[523,784].forEach((t,e)=>s.tone({f:t,t:.3,g:.1,delay:e*.07,wet:.3})),heal:s=>[392,494,587,784].forEach((t,e)=>s.tone({f:t,t:.9,g:.09,a:.1,delay:e*.09,wet:.6})),chest:(s,t)=>{ou.creak(s,t),[262,330,392,523].forEach((e,i)=>s.tone({f:e,t:.8,g:.1,delay:.35+i*.1,wet:.5}))},checkpoint:s=>[294,440,587].forEach((t,e)=>s.tone({f:t,t:1.6,g:.1,a:.05,delay:e*.14,wet:.7})),win:s=>[262,330,392,523,659,784].forEach((t,e)=>s.tone({f:t,t:2.2,g:.11,a:.03,delay:e*.13,wet:.7})),pray:s=>[196,294,392,587].forEach((t,e)=>s.tone({f:t,t:4,g:.08,a:.9,delay:e*.3,wet:.9,vib:5,vd:.004})),gate:(s,t)=>{s.tone({f:60,f2:40,t:1.6,g:.5,pos:t,vib:13,vd:.2}),s.noise({f:200,t:1.4,g:.3,pos:t})},portal:s=>{s.tone({f:110,f2:660,t:1.2,g:.15,wet:.8,vib:7}),s.noise({f:300,f2:2400,t:1.2,g:.15,a:.5})},charge:(s,t)=>{s.tone({f:220,f2:880,t:1,g:.07,a:.3,pos:t,wet:.5})},charged:(s,t)=>s.tone({f:1175,t:.4,g:.12,pos:t,wet:.6}),wave:(s,t)=>{s.noise({f:2200,f2:300,t:.5,g:.35,pos:t}),s.tone({f:440,f2:110,t:.5,g:.2,type:"sawtooth",lp:1500,pos:t})},thunder:(s,t)=>{s.noise({f:3500,f2:90,t:.9,g:.9,pos:t,q:.4}),s.tone({f:70,f2:28,t:1.2,g:.8,pos:t})},blink:(s,t)=>{s.tone({f:900,f2:90,t:.3,g:.16,pos:t,wet:.6})},shield:(s,t)=>s.tone({f:330,f2:494,t:.7,g:.14,pos:t,wet:.5,vib:9}),shot:(s,t)=>{s.tone({f:520,f2:170,t:.25,g:.22,pos:t,type:"triangle"}),s.noise({f:1200,f2:400,t:.15,g:.18,pos:t})},slam:(s,t)=>{s.tone({f:95,f2:26,t:.8,g:.9,pos:t}),s.noise({f:260,f2:70,t:.6,g:.6,pos:t})},zone:(s,t)=>{s.noise({f:140,f2:1100,t:.5,g:.45,pos:t}),s.tone({f:80,f2:40,t:.5,g:.5,pos:t})},beam:(s,t)=>{s.tone({f:146,t:1.6,g:.2,type:"sawtooth",lp:1300,pos:t,vib:21,vd:.03,a:.1})},pop:(s,t)=>{s.tone({f:260,f2:900,t:.09,g:.3,pos:t}),s.noise({f:1600,f2:400,t:.16,g:.3,pos:t})},squelch:(s,t)=>{s.noise({f:500,f2:130,t:.25,g:.4,pos:t,q:3}),s.tone({f:170,f2:70,t:.2,g:.3,pos:t,vib:30,vd:.3})},warn:(s,t,e)=>{s.tone({f:310*e,f2:420*e,t:.28,g:.16,pos:t,type:"triangle",vib:24,vd:.1})},chirp:(s,t,e)=>{for(let i=0;i<3;i++)s.tone({f:700*e*ot(.8,1.4),f2:500*e,t:.09,g:.12,delay:i*.09,pos:t,type:"triangle"})},growl:(s,t,e)=>s.tone({f:95*e,f2:70*e,t:.8,g:.35,pos:t,type:"sawtooth",lp:420,vib:17,vd:.25,a:.08}),warble:(s,t,e)=>s.tone({f:290*e,f2:210*e,t:.9,g:.16,pos:t,vib:7,vd:.14,a:.15,wet:.5}),die:(s,t,e)=>{s.tone({f:420*e,f2:60,t:.7,g:.25,pos:t,vib:15,vd:.2,wet:.5}),s.noise({f:900,f2:160,t:.4,g:.3,pos:t})},boss_roar:(s,t,e)=>{[55,83,58].forEach(i=>s.tone({f:i*e,f2:i*e*.8,t:2.2,g:.4,type:"sawtooth",lp:600,pos:t,vib:11,vd:.12,a:.25,wet:.7})),s.tone({f:620*e,f2:310*e,t:1.8,g:.12,pos:t,vib:6,vd:.1,a:.4,wet:.8})},open:(s,t)=>{s.tone({f:1046,f2:784,t:.9,g:.14,pos:t,wet:.8})},far_moan:(s,t)=>s.tone({f:ot(110,190),f2:ot(80,120),t:3,g:.3,a:.8,pos:t,vib:3,vd:.05,wet:1.2}),creak:(s,t)=>{let e=ot(180,320);for(let i=0;i<7;i++)s.tone({f:e*ot(.9,1.15),t:.07,g:.12,type:"sawtooth",lp:1100,delay:i*ot(.04,.08),pos:t})},chirr:(s,t)=>{let e=ot(1500,2300);for(let i=0;i<9;i++)s.tone({f:e,t:.04,g:.1,delay:i*.06,pos:t})},titter:(s,t)=>{let e=ot(500,750);for(let i=0;i<5;i++)s.tone({f:e*=.93,f2:e*1.15,t:.1,g:.12,delay:i*.12,pos:t,wet:.7})},knock:(s,t)=>[0,.28,.56].forEach(e=>s.tone({f:210,f2:120,t:.08,g:.4,delay:e,pos:t,wet:.7})),drip:(s,t)=>s.tone({f:ot(900,1500),f2:2200,t:.08,g:.3,pos:t,wet:1.4}),far_bell:(s,t)=>[147,351,512].forEach(e=>s.tone({f:e,t:5,g:.25,pos:t,wet:1.2})),clank_far:(s,t)=>[0,.6].forEach(e=>s.tone({f:640,t:.3,g:.2,type:"triangle",delay:e,pos:t,wet:.9})),whale:(s,t)=>s.tone({f:ot(90,160),f2:ot(180,260),t:4,g:.3,a:1.2,pos:t,wet:1.5,vib:2,vd:.03}),chime:(s,t)=>[1,1.5,2.25].forEach((e,i)=>s.tone({f:660*e,t:3,g:.07,delay:i*ot(.1,.4),pos:t,wet:1})),talk:(s,t,e)=>s.tone({f:170*e*ot(.8,1.3),f2:150*e*ot(.8,1.4),t:ot(.07,.14),g:.16,type:"sawtooth",lp:900,pos:t,vib:8}),anvil:(s,t)=>{[1567,2350,3900].forEach(e=>s.tone({f:e,t:.7,g:.14,pos:t,type:"triangle"})),s.noise({f:4e3,t:.05,g:.4,pos:t})},splash:(s,t)=>s.noise({f:900,f2:300,t:.5,g:.4,pos:t})};var _e={iron:{name:"Metal Sword",dmg:20,min:1.7,ref:4,base:.12,tip:.86,r:.05,handling:60,hol:"hip",color:11450056,ab:"crescent",cd:6,desc:"Plain. Honest. It has never blinked."},bone:{name:"Bone Dagger",dmg:15,min:1.3,ref:3,base:.06,tip:.4,r:.05,handling:99,hol:"hip",color:15260864,ab:"flurry",cd:5,icd:.16,desc:"Fast and short. Someone is still attached to it, emotionally."},heavy:{name:"Heavy Iron Sword",dmg:46,min:1.9,ref:3.6,base:.2,tip:1.25,r:.08,handling:13,hol:"back",color:8225942,ab:"quake",cd:9,heavy:1,icd:.5,desc:"Slow. Swing from the shoulder and mean it."},twin:{name:"Twin Blades",dmg:17,min:1.6,ref:3.8,base:.1,tip:.66,r:.05,handling:90,hol:"hip",pair:1,color:13213912,ab:"flurry",cd:6,icd:.18,desc:"One for each hand. They hum when apart."},spear:{name:"Crystal Spear",dmg:30,min:1.3,ref:3,base:.55,tip:1.65,r:.06,handling:34,hol:"back",color:8381416,ab:"lance",cd:6,desc:"Thrust. Keep the world at arm's length, and then some."},light:{name:"The Pure Light",dmg:78,min:1.5,ref:4,base:.12,tip:1.02,r:.08,handling:80,hol:null,color:16771496,ab:"dawn",cd:7,light:1,snd:"whoosh_light",hitSnd:"hit_light",icd:.26,desc:"Forged from the first light. It only wakes for the great ones."},hammer:{name:"Stormbound Hammer",dmg:62,min:1.8,ref:3.4,base:.35,tip:.62,r:.14,handling:16,hol:"hip",color:9422079,ab:"storm",cd:9,heavy:1,throwable:1,icd:.45,price:520,need:2,desc:"Throw it. Call it back. Strike the ground and the sky answers."},rings:{name:"Astral Rings",dmg:36,min:1.2,ref:2.6,fist:1,r:.2,base:0,tip:.1,handling:99,hol:"hip",pair:1,worn:1,color:16757852,ab:"barrier",cd:9,icd:.2,price:640,need:3,desc:"Five to each arm. Punch to cast them out. They always return."},scythes:{name:"Shadow Scythes",dmg:40,min:1.6,ref:3.8,base:.35,tip:.85,r:.1,handling:45,hol:"back",pair:1,color:10509567,ab:"reap",cd:7,icd:.24,price:480,need:2,leech:.07,desc:"They drink a little of what they cut, and share."},greatsword:{name:"Crystal Greatsword",dmg:74,min:1.9,ref:3.6,base:.22,tip:1.4,r:.1,handling:12,hol:"back",color:16748496,ab:"quake",cd:8,heavy:1,icd:.5,price:820,need:4,desc:"It grew. Nobody planted it."},voids:{name:"Void Daggers",dmg:38,min:1.3,ref:3,base:.06,tip:.44,r:.06,handling:99,hol:"hip",pair:1,color:6970623,ab:"step",cd:4,icd:.15,hidden:"Ring Trial, Mountain of Hopes",desc:"Step through the place where you are not."},ancient:{name:"Ancient Spear",dmg:56,min:1.3,ref:3,base:.5,tip:1.75,r:.07,handling:28,hol:"back",color:16765562,ab:"lance",cd:6,throwable:1,hidden:"Behind the Mountain",desc:"Older than the mountain. Remembers being thrown."},chains:{name:"Chains of Light",dmg:44,min:2,ref:6,whip:1,base:.1,tip:2.6,r:.12,handling:99,hol:"hip",color:16773296,ab:"bind",cd:8,icd:.28,price:900,need:4,desc:"A long bright argument. Crack it."},gaunt:{name:"Hollow Gauntlets",dmg:48,min:1.4,ref:2.8,fist:1,r:.17,base:0,tip:.12,handling:99,hol:"hip",pair:1,worn:1,color:6094784,ab:"pulse",cd:7,icd:.22,price:300,need:1,desc:"Hands that belonged to something larger."}},Sa=["gaunt","scythes","hammer","rings","greatsword","chains","voids","ancient"],ap={crescent:"Crescent - a flying cut",flurry:"Flurry - six seconds of speed",quake:"Quake - ground shock",lance:"Lance - piercing bolt",dawn:"Dawn - a wave of light",storm:"Storm - lightning falls",barrier:"Barrier - spinning rings",reap:"Reap - circling scythes",step:"Void Step - pass through",bind:"Bind - chain them still",pulse:"Pulse - hurl them away"},Qe={dew:{name:"Dew Flask",color:16735354,max:9,heal:45,desc:"Bring to your mouth, or pull the trigger. Restores 45."},broth:{name:"Moonbroth",color:16765168,max:5,heal:120,desc:"Restores 120. Do not look at what is looking back."},bomb:{name:"Blink Bomb",color:16773792,max:9,throwable:1,desc:"Throw it. Things that watch will wish they had not."},ward:{name:"Lidded Charm",color:8378623,max:5,desc:"Pull the trigger. Halves harm for 15 seconds."},shard:{name:"Eyeglass Shard",color:10479871,max:99,desc:"The blacksmith uses these to improve weapons."},ember:{name:"Cold Ember",color:16751178,max:99,desc:"Rare. Needed for the finest upgrades."},key:{name:"Toothed Key",color:14200928,max:9,key:1,desc:"Hold it against a locked chest."},keepsake:{name:"Keepsake",color:15245567,max:9,desc:"Somebody small lost this. Sister Wen is looking for five."},heart:{name:"Heart Fragment",color:16724048,max:9,desc:"Pull the trigger to add 10 to your health, forever."}},yr=["hip","back","hip2","b1","b2"];var Ge=s=>!!s&&!!_e[s.id],tc=s=>_e[s.id]||Qe[s.id],ec=(s,t)=>_e[s].dmg*(1+.18*(t||0)),ic=s=>({hopes:40+s*55+s*s*20,shard:2+s*2,ember:s>=3?s-2:0}),ln=[{id:"plain",name:"Plain",c:7035526,g:4865891},{id:"winged",name:"Winged Mask",c:13138586,g:9060188,from:"winged"},{id:"brood",name:"Brood Mask",c:13213786,g:8017192,from:"brood"},{id:"watcher",name:"Watcher Mask",c:5222540,g:2317384,from:"watcher"},{id:"saint",name:"Saint Mask",c:14210244,g:9341564,from:"saint"},{id:"crown",name:"Crowned Mask",c:14198844,g:8007464,from:"crowned"},{id:"harb",name:"Harbinger Mask",c:5917392,g:2366566,from:"harbinger"},{id:"moon",name:"The Open Eye",c:16773328,g:11545162,from:"moon"}];var Os=s=>`unblinking.save.${s}`,lp=1,Bi=(()=>{try{return localStorage.setItem("unblinking.t","1"),localStorage}catch{let s={};return{getItem:t=>s[t]??null,setItem:(t,e)=>{s[t]=e},removeItem:t=>{delete s[t]},volatile:!0}}})(),cp=()=>!Bi.volatile,Hy=()=>crypto.randomUUID?crypto.randomUUID():Math.random().toString(36).slice(2)+Date.now().toString(36),nc=s=>({v:lp,id:Hy(),name:s||"Wanderer",created:Date.now(),saved:0,play:0,region:"village",cp:{r:"village",i:0},unlocked:0,bosses:{},minis:{},weapons:{iron:{lv:0}},hol:{hip:{id:"iron"},back:null,hip2:null,b1:null,b2:null},inv:Array(12).fill(null),cap:12,hopes:0,earned:0,bought:{},hpUp:0,hp:100,abil:{},chests:{},found:{},quests:{},tut:0,looks:["plain"],look:"plain",gates:{},stats:{kills:0,deaths:0},ended:!1});function Gy(s){let t=nc(),e={...t,...s,v:lp};for(let r of["bosses","minis","weapons","hol","bought","abil","chests","found","quests","gates","stats","cp"])e[r]={...r==="weapons"||r==="stats"||r==="cp"?t[r]:r==="hol"?{hip:null,back:null,hip2:null,b1:null,b2:null}:{},...s[r]||{}};for(e.cap=Math.min(20,Math.max(12,e.cap|0)),e.inv=(Array.isArray(e.inv)?e.inv:[]).map(r=>r&&(_e[r.id]||Qe[r.id])?r:null);e.inv.length<e.cap;)e.inv.push(null);let i=new Set,n=r=>Ge(r)?i.has(r.id)||!e.weapons[r.id]?null:(i.add(r.id),r):r;for(let r of yr)e.hol[r]=n(e.hol[r]),e.hol[r]&&!_e[e.hol[r].id]&&!Qe[e.hol[r].id]&&(e.hol[r]=null);e.inv=e.inv.map(n);for(let r in e.weapons)if(_e[r]&&!i.has(r)&&r!=="light")if(!e.hol.hip&&_e[r].hol==="hip")e.hol.hip={id:r};else{let a=e.inv.indexOf(null);a>=0?e.inv[a]={id:r}:e.inv.push({id:r})}return e}function Ta(s){for(let t of[Os(s),Os(s)+".bak"])try{let e=JSON.parse(Bi.getItem(t));if(e&&e.v&&e.id)return Gy(e)}catch{}return null}function hp(s,t){t.saved=Date.now();try{let e=JSON.stringify(t),i=Bi.getItem(Os(s));return i&&Bi.setItem(Os(s)+".bak",i),Bi.setItem(Os(s),e),!Bi.volatile}catch(e){return console.warn("save failed",e),!1}}function up(s){Bi.removeItem(Os(s)),Bi.removeItem(Os(s)+".bak")}var dp="unblinking.settings",op={turn:"snap",snap:45,vignette:.6,stick:!1,stickyGrip:!1,lefty:!1,dir:"head",armGain:1,blade:0,master:.9,music:.6,sfx:1,mic:!1,seated:0,subtitles:!0};function fp(){try{return{...op,...JSON.parse(Bi.getItem(dp)||"{}")}}catch{return{...op}}}function pp(s){try{Bi.setItem(dp,JSON.stringify(s))}catch{}}var sc=s=>{try{if(s===void 0)return+(Bi.getItem("unblinking.last")||0);Bi.setItem("unblinking.last",s)}catch{return 0}};var rc=class{constructor(t){this.side=t,this.name=t<0?"left":"right",this.lp=O(t*.22,1.05,-.25),this.lq=new Qt,this.lv=O(),this.prev=this.lp.clone(),this.pos=O(),this.quat=new Qt,this.rayO=O(),this.rayD=O(0,0,-1),this.trigger=0,this.grip=0,this.a=this.b=this.stick=!1,this.sx=this.sy=0,this.trigDown=this.trigUp=this.gripDown=this.gripUp=this.aDown=this.bDown=!1,this.act=null,this.tracked=!1,this.item=null,this.rl=O(),this.rq=new Qt}pulse(t=.5,e=40){try{this.act?.pulse?.(Zt(t,0,1),e)}catch{}}},ac=class{constructor(t){this.G=t,this.L=new rc(-1),this.R=new rc(1),this.hands=[this.L,this.R],this.head=O(0,1.65,0),this.headQ=new Qt,this.headV=O(),this.ph=this.head.clone(),this.menuDown=!1,this.xr=!1,this.keys={},this.mouse={yaw:0,pitch:0,l:!1,r:!1,x:0,y:0},this.swing=0,this.combo=0,this.move={x:0,y:0},this.fixed=null}bindDesktop(t){let e=this.keys;addEventListener("keydown",i=>{i.target.tagName!=="INPUT"&&(["Tab","Space"].includes(i.code)&&i.preventDefault(),i.repeat||(e[i.code]=!0,e["_"+i.code]=!0))}),addEventListener("keyup",i=>{e[i.code]=!1}),addEventListener("blur",()=>{for(let i in e)e[i]=!1}),t.addEventListener("mousedown",i=>{if(!this.xr&&this.G.playing){if(document.pointerLockElement!==t&&!this.G.ui?.freeMouse)try{t.requestPointerLock()?.catch?.(()=>{this.drag=!0})}catch{this.drag=!0}i.button===0&&(this.mouse.l=!0,this.mouse.lDown=!0),i.button===2&&(this.mouse.r=!0)}}),addEventListener("mouseup",i=>{i.button===0&&(this.mouse.l=!1,this.mouse.lUp=!0),i.button===2&&(this.mouse.r=!1)}),t.addEventListener("contextmenu",i=>i.preventDefault()),addEventListener("mousemove",i=>{(document.pointerLockElement===t||this.drag&&i.buttons&3)&&(this.mouse.yaw-=i.movementX*.0024,this.mouse.pitch=Zt(this.mouse.pitch-i.movementY*.0024,-1.45,1.45))})}hit(t){let e=this.keys["_"+t];return this.keys["_"+t]=!1,e}poll(t,e,i){this.menuDown=!1;let n=i?.xr.isPresenting&&i.xr.getSession();this.xr=!!n,this.fixed?this.fixed(t,this):n&&e?this.pollXR(t,e,i,n):n||this.pollDesk(t);for(let r of this.hands)if(t>0){let a=O().subVectors(r.lp,r.prev).divideScalar(t);a.lengthSq()>900&&a.set(0,0,0),r.lv.lerp(a,1-Math.exp(-38*t)),r.prev.copy(r.lp)}t>0&&(this.headV.lerp(O().subVectors(this.head,this.ph).divideScalar(t),1-Math.exp(-25*t)),this.ph.copy(this.head))}btn(t,e,i,n,r){let a=e>.55||t._t&&e>.35,o=i>.5||t._g&&i>.3;t.trigger=e,t.grip=i,t.trigDown=a&&!t._t,t.trigUp=!a&&t._t,t.gripDown=o&&!t._g,t.gripUp=!o&&t._g,t.aDown=n&&!t.a,t.bDown=r&&!t.b,t._t=a,t._g=o,t.a=n,t.b=r}pollXR(t,e,i,n){let r=i.xr.getReferenceSpace(),a=e.getViewerPose(r);if(a){let o=a.transform;this.head.set(o.position.x,o.position.y,o.position.z),this.headQ.set(o.orientation.x,o.orientation.y,o.orientation.z,o.orientation.w)}this.L.tracked=this.R.tracked=!1;for(let o of n.inputSources){let l=o.handedness==="left"?this.L:o.handedness==="right"?this.R:null;if(!l||!o.gripSpace)continue;let c=e.getPose(o.gripSpace,r),h=e.getPose(o.targetRaySpace,r);if(c){let f=c.transform;l.lp.set(f.position.x,f.position.y,f.position.z),l.lq.set(f.orientation.x,f.orientation.y,f.orientation.z,f.orientation.w),l.was||l.prev.copy(l.lp),l.tracked=!0}if(l.was=!!c,h){let f=h.transform;l.rl.set(f.position.x,f.position.y,f.position.z),l.rq.set(f.orientation.x,f.orientation.y,f.orientation.z,f.orientation.w)}let u=o.gamepad;if(!u)continue;l.act=u.hapticActuators?.[0]||null;let d=f=>u.buttons[f];this.btn(l,d(0)?.value||0,d(1)?.value||0,!!d(4)?.pressed,!!d(5)?.pressed),l.sx=u.axes[2]||0,l.sy=u.axes[3]||0,l.stick=!!d(3)?.pressed,l===this.L&&l.bDown&&(this.menuDown=!0)}}pollDesk(t){let e=this.keys,i=this.mouse,n=this.G.playing;this.head.set(0,e.KeyC?1:1.65,0),this.headQ.setFromEuler(new qe(i.pitch,i.yaw,0,"YXZ")),this.move.x=n?(e.KeyD?1:0)-(e.KeyA?1:0):0,this.move.y=n?(e.KeyW?1:0)-(e.KeyS?1:0):0,this.menuDown=!!(this.hit("Tab")||this.hit("KeyI"));let r=this.R,a=this.L,o=this.G.pack?.open||this.G.ui?.modal;for(let m of this.hands)m.tracked=!0;i.lDown&&!o&&r.item&&!(this.swing>0)&&(this.swing=1,this.combo=(this.combo+1)%4);let l=O(.3,-.42,-.42),c=[-.2,.1,0],h=i.r&&!o,u=e.KeyQ&&!o;if(h&&(l.set(.36,-.14,-.5),c=[-1.2,1.3,0]),u&&(l.set(.36,.05,-.15),c=[.9,0,.2]),this.swing>0){this.swing-=t/(r.item?.def?.heavy?.6:.38);let m=1-this.swing,x=m<.3?m/.3:1-(m-.3)/.7*0,v=this.combo,E=m<.3?-x:-1+2*Math.min(1,(m-.3)/.4);r.item?.def?.fist?(l.set(.12,-.2,-.3-.45*Math.max(0,E)),c=[-1.2,0,0]):v===0?(l.set(-E*.45,-.22-E*.12,-.55),c=[-1.3,-E*-1.2,-.2],c=[-1.35,E*1.25,0]):v===1?(l.set(E*.45,-.18-E*.1,-.55),c=[-1.35,-E*1.25,0]):v===2?(l.set(.08,.22-(E+1)*.3,-.5),c=[.7-(E+1)*1.15,0,0]):(l.set(.1,-.2,-.3-.4*(E+1)/2),c=[-1.55,0,0])}let d=this.headQ,f=new Qt().setFromEuler(new qe(i.pitch*.8,i.yaw,0,"YXZ")),p=this.swing>0?34:14,y=(m,x,v)=>{let E=x.clone().applyQuaternion(f).add(this.head);m.lp.lerp(E,1-Math.exp(-p*t)),m.lq.slerp(f.clone().multiply(new Qt().setFromEuler(new qe(v[0]+1.57-.2,v[1],v[2],"YXZ"))),1-Math.exp(-p*t))};y(r,l,[c[0],c[1],c[2]]),y(a,O(-.3,h?-.3:-.45,-.4),[-.2,0,0]);for(let m of this.hands)m.rl.copy(this.head),m.rq.copy(d);this.btn(r,u||o&&i.l?1:0,o&&i.l?1:0,!!e.ShiftLeft,!!e.KeyR),this.btn(a,0,0,!1,!1),r.sx=0,a.sx=a.sy=0,i.lUp,i.lDown=i.lUp=!1}};var Vy=6.2832,An=(s,t,e,i,n,r={})=>{let a=r.t||.012,o=e*.8,l=r.lean||0;for(let c of[-1,1])s.tri([[0,t,c*a],[i,t,0],[i*(r.taper??.8)+l,t+o,0],[l,t+o,c*a*.8]],n,r),s.tri([[0,t,c*a],[-i,t,0],[-i*(r.taper??.8)+l,t+o,0],[l,t+o,c*a*.8]],r.c3??n,r),s.tri([[i*(r.taper??.8)+l,t+o,0],[l,t+o,c*a*.8],[l*1.4,t+e,0]],n,r),s.tri([[-i*(r.taper??.8)+l,t+o,0],[l,t+o,c*a*.8],[l*1.4,t+e,0]],r.c3??n,r)},as=(s,t,e=3810864,i=9075290)=>{s.cyl(.016,.018,t,e,{n:6});for(let n=0;n<4;n++)s.tor(.018,.004,i,{p:[0,-t/2+(n+.5)*t/4,0],r:[Math.PI/2,0,0],n:6,k:3});s.ball(.028,i,{p:[0,-t/2-.015,0],d:1,flat:1})},lu={iron(s){as(s,.17),s.box(.22,.028,.034,6120308,{p:[0,.1,0]}),s.eye(.02,{p:[0,.1,.02],iris:6979520}),An(s,.11,.76,.03,11450056,{c3:8357788}),s.box(.008,.5,.03,5923448,{p:[0,.4,0]})},bone(s){as(s,.12,4864560,13351056),s.ball(.03,14734e3,{p:[-.03,.065,0],d:1}).ball(.03,14734e3,{p:[.03,.065,0],d:1}),An(s,.07,.34,.028,15787724,{c3:12891278,t:.016,lean:.02}),s.eye(.012,{p:[0,.08,.024],iris:13141550})},heavy(s){as(s,.3,2892848,5659758),s.box(.34,.05,.06,4541276,{p:[0,.18,0]}),s.cone(.03,.08,4541276,{p:[.2,.18,0],r:[0,0,-1.57]}).cone(.03,.08,4541276,{p:[-.2,.18,0],r:[0,0,1.57]}),An(s,.2,1.06,.07,8225942,{c3:5988980,t:.024,taper:.95});for(let t=0;t<4;t++)s.box(.02,.03,.052,3948622,{p:[t%2?.05:-.05,.4+t*.17,0]})},twin(s){as(s,.14,3809360,11569352),s.tor(.06,.01,11569352,{p:[0,.09,0],arc:3.14,r:[0,0,3.14],n:8}),An(s,.1,.56,.024,13676768,{c3:9398440,lean:.07})},spear(s){s.cyl(.014,.016,1.5,4864592,{p:[0,.5,0],n:6}),s.tor(.03,.008,10148060,{p:[0,1.22,0],r:[1.57,0,0],n:7}),An(s,1.22,.46,.05,9433332,{c3:4171960,t:.03,glow:.25});for(let t of[-1,1])s.cone(.018,.16,6279384,{p:[t*.05,1.24,0],r:[0,0,-t*.6],n:4,glow:.2});s.ball(.026,6279384,{p:[0,-.27,0],d:0,flat:1,glow:.2})},light(s){s.cyl(.014,.018,.18,16773312,{n:8,glow:.3}),s.ball(.03,16777215,{p:[0,-.11,0],glow:1,d:1});for(let t of[-1,1])s.tube([[0,.1,0],[t*.08,.11,0],[t*.15,.17,0],[t*.13,.25,0]],.014,.003,16767096,{glow:.5,n:5}),s.tube([[0,.1,0],[t*.06,.08,0],[t*.1,.04,0]],.01,.002,16771496,{glow:.5,n:5});s.eye(.028,{p:[0,.11,.012],iris:16761404,sclera:16777215,glow:1,sg:.4}),An(s,.13,.9,.032,16777215,{c3:16770202,t:.02,glow:.9,taper:.9,jit:0})},hammer(s){as(s,.34,3945540,9414856),s.cyl(.014,.016,.34,4998230,{p:[0,.3,0],n:6}),s.cyl(.085,.085,.3,5858172,{p:[0,.5,0],r:[0,0,1.57],n:8,c2:8556720});for(let t of[-1,1])s.cyl(.1,.1,.05,3883608,{p:[t*.14,.5,0],r:[0,0,1.57],n:8}),s.cone(.05,.07,11460863,{p:[t*.2,.5,0],r:[0,0,-t*1.57],n:4,glow:.6});s.eye(.045,{p:[0,.5,.07],iris:8376575,glow:.9}),s.eye(.045,{p:[0,.5,-.07],r:[0,3.14,0],iris:8376575,glow:.9})},rings(s){for(let t=0;t<5;t++)s.tor(.066+t%2*.008,.008,t%2?16757852:14187068,{p:[0,-.04-t*.042,0],r:[1.57,0,0],n:16,k:5,glow:.35})},scythes(s){s.cyl(.013,.016,.8,2759740,{p:[0,.32,0],n:6}),s.tube([[0,.7,0],[.14,.82,0],[.3,.8,0],[.42,.66,0]],.03,.003,8011736,{rf:t=>.035*(1-t)+.002,glow:.4,s:[1,1,.4],n:5}),s.eye(.03,{p:[0,.7,.02],iris:11563263,glow:.8})},greatsword(s){as(s,.32,4858944,14715584);for(let t of[-1,1])for(let e=0;e<3;e++)s.cone(.03,.16-e*.03,16751320,{p:[t*(.07+e*.03),.2+e*.01,0],r:[0,0,-t*(1.2-e*.4)],n:4,glow:.2});An(s,.2,1.2,.085,16754908,{c3:11553424,t:.035,taper:.7,glow:.22}),An(s,.2,.5,.13,14708920,{c3:9056368,t:.025,taper:.4,glow:.15})},voids(s){as(s,.12,1578028,6970623),An(s,.07,.38,.03,2103880,{c3:9075967,t:.018,lean:-.04,glow:.3}),s.ball(.016,10128639,{p:[0,.08,0],glow:1,d:0})},ancient(s){s.cyl(.017,.02,1.6,6967864,{p:[0,.48,0],n:6});for(let t=0;t<6;t++)s.tor(.021,.005,14200928,{p:[0,.75+t*.06,0],r:[1.57,0,0],n:6,k:3});An(s,1.26,.52,.065,15255672,{c3:10122296,t:.026,taper:.55,glow:.12}),s.eye(.034,{p:[0,1.36,.018],iris:16756768,glow:.7})},chains(s){as(s,.18,15785120,16774344),s.tor(.03,.008,16770202,{p:[0,.12,0],n:8,glow:.5})},gaunt(s){s.cyl(.052,.06,.14,3828316,{p:[0,-.08,0],n:8,c2:6076570}),s.box(.1,.06,.1,5020290,{p:[0,.02,0]});for(let t=0;t<4;t++)s.cone(.014,.06,11599840,{p:[-.036+t*.024,.07,.02],n:4,glow:.5});s.eye(.032,{p:[0,.02,.052],iris:6094784,glow:.9})}};function cu(s){let t=new Rt(hi("w:"+s,lu[s]),Tn({double:!0}));return t.name=s,t}var gp={dew(s){s.ball(.045,16730730,{glow:.35,s:[1,1.15,1]}),s.cyl(.014,.02,.04,15260872,{p:[0,.06,0]}),s.ball(.016,8017464,{p:[0,.085,0],d:1})},broth(s){s.cyl(.06,.035,.05,6969978,{n:10}),s.cyl(.052,.052,.006,16767220,{p:[0,.024,0],n:10,glow:.5}),s.eye(.02,{p:[0,.028,0],r:[-1.57,0,0],iris:13664511})},bomb(s){s.eye(.05,{iris:16773248,glow:.9,lid:5913176}),s.tube([[0,.045,-.01],[.01,.075,-.02],[.03,.09,-.02]],.006,.003,14196832)},ward(s){s.tor(.04,.008,10149119,{n:12}),s.eye(.026,{iris:8378623,lid:3825784})},shard(s){s.cone(.028,.1,11464703,{n:4,glow:.3,p:[0,.02,0]}),s.cone(.02,.05,8376552,{n:4,r:[3.14,0,0],p:[0,-.05,0],glow:.3})},ember(s){s.ball(.036,9058848,{flat:1,d:0,glow:.1}),s.ball(.024,16756832,{flat:1,d:0,glow:1,p:[.012,.012,.012]})},key(s){s.tor(.024,.007,14200928,{p:[0,.05,0],n:8}),s.cyl(.006,.006,.09,14200928,{});for(let t=0;t<3;t++)s.box(.022,.01,.008,15788240,{p:[.014,-.04+t*.015,0]})},keepsake(s){s.box(.05,.06,.03,13142752,{p:[0,0,0]}),s.ball(.024,15786232,{p:[0,.05,0],d:1}),s.eye(.009,{p:[-.009,.053,.02],iris:2236962}).eye(.009,{p:[.009,.053,.02],iris:2236962}),s.cyl(.008,.008,.04,13142752,{p:[.03,.01,0],r:[0,0,1]})},heart(s){s.ball(.034,16724048,{p:[-.016,.012,0],glow:.4}).ball(.034,16724048,{p:[.016,.012,0],glow:.4}),s.cone(.044,.07,14164032,{p:[0,-.03,0],r:[3.14,0,0],glow:.3,n:8})}};function ui(s){return lu[s]?cu(s):new Rt(hi("i:"+s,gp[s]||gp.shard),an)}function lc(s,t=.11){let e=ui(s);e.geometry.boundingBox||e.geometry.computeBoundingBox();let i=e.geometry.boundingBox.getSize(O()),n=t/Math.max(i.x,i.y,i.z),r=e.geometry.boundingBox.getCenter(O()),a=new ce;return e.scale.setScalar(n),e.position.copy(r).multiplyScalar(-n),a.add(e),lu[s]&&(a.rotation.z=-.6),a}function xp(){return new Rt(hi("scabbard",s=>{s.box(.075,.74,.03,3941440,{p:[0,.4,0],c2:6044252}),s.box(.085,.05,.04,10127976,{p:[0,.11,0]}).box(.085,.03,.04,10127976,{p:[0,.34,0]}),s.cone(.045,.09,10127976,{p:[0,.81,0],n:4}),s.eye(.016,{p:[0,.11,.02],iris:10504896})}),an)}function vr(s,t){let e=n=>hi(`hand:${s}:${t.id}:${n}`,r=>{let a=t.c,o=t.g,l=zi(a,16771292,.45);r.ball(.052,a,{s:[.72,1,.98],p:[s*.02,0,0]}),r.ball(.036,l,{s:[.5,1,1],p:[-s*.004,-.002,0]}),r.lathe([[.045,0],[.05,.03],[.06,.1],[.052,.125],[0,.125]],o,{p:[s*.018,-.008,.035],r:[1.35,0,0],n:12,c2:a}),r.tor(.05,.013,14200920,{p:[s*.018,-.002,.052],n:14,k:6});for(let c=0;c<3;c++){let h=.034-c*.033;n?(r.pill([s*.018,h,-.03],[s*.01,h*1.25,-.072],.0185,.018,a),r.pill([s*.01,h*1.25,-.072],[-s*.006,h*1.35,-.105],.018,.0165,a)):(r.pill([s*.03,h,-.03],[s*.008,h,-.06],.019,.0185,a),r.pill([s*.008,h,-.06],[-s*.028,h,-.044],.0185,.0175,a),r.pill([-s*.028,h,-.044],[-s*.028,h,-.018],.0175,.016,a))}n?(r.pill([s*.012,.034,.004],[-s*.014,.068,-.018],.021,.0195,a),r.pill([-s*.014,.068,-.018],[-s*.022,.088,-.042],.0195,.0175,a)):(r.pill([s*.012,.036,.004],[-s*.014,.056,-.018],.021,.019,a),r.pill([-s*.014,.056,-.018],[-s*.016,.053,-.05],.019,.017,a)),r.eye(.021,{p:[s*.053,.004,0],r:[0,s*1.57,0],iris:15247424,glow:.3,lid:a})}),i=new ce;return i.open=new Rt(e(1),an),i.fist=new Rt(e(0),an),i.fist.visible=!1,i.add(i.open,i.fist),i}function yp(){return new Rt(hi("satchel",s=>{s.box(.62,.5,.07,4861756,{p:[0,0,-.07],c2:6964826}),s.box(.66,.04,.1,8413258,{p:[0,-.26,-.05]}).box(.04,.52,.1,8413258,{p:[-.32,0,-.05]}).box(.04,.52,.1,8413258,{p:[.32,0,-.05]}).box(.66,.05,.1,8413258,{p:[0,.26,-.05]}),s.box(.64,.2,.02,5913162,{p:[0,.37,-.1],r:[-.5,0,0]}),s.eye(.035,{p:[0,.3,0],iris:14721088,lid:6964826});for(let t of[-1,1])s.cyl(.012,.012,.1,14200928,{p:[t*.2,.28,.01]})}),an)}function vp(s){return new Rt(hi("av:"+s.id,t=>{let e=s.c,i=s.g,n=s.id,r=zi(e,16777215,.35);t.ball(.165,i,{s:[1,1.04,1.02],c2:e,p:[0,0,.01]}),t.ball(.142,15722198,{p:[0,-.012,-.05],s:[1,.98,.88]}),t.tor(.143,.022,e,{p:[0,-.008,-.065],n:20,k:7,s:[1,1,1.2]});let a={plain:[[-.052,.024,.04],[.052,.024,.04]],winged:[[0,.024,.066]],brood:[[-.062,.04,.034],[.062,.04,.034],[-.036,-.022,.024],[.036,-.022,.024],[0,.08,.028]],watcher:[[0,.052,.046],[0,-.03,.03]],saint:[[0,.02,.06]],crown:[[-.055,.02,.038],[.055,.02,.038],[0,.078,.028]],harb:[[-.05,.046,.036],[.05,.046,.036],[-.045,-.022,.024],[.045,-.022,.024]],moon:[[0,.012,.088]]}[n]||[[0,.02,.05]];for(let[o,l,c]of a)t.eye(c,{p:[o,l,-.166+o*o*5+l*l*3+c*.2],r:[0,Math.PI,0],iris:n==="plain"?9066712:e,glow:.4,lid:n==="moon"?void 0:i});if(n!=="moon"&&n!=="watcher"&&t.tube([[-.045,-.07,-.158],[-.02,-.08,-.17],[.02,-.08,-.17],[.045,-.07,-.158]],.006,.006,3809328,{n:5}),n==="plain"&&t.pill([0,.15,.03],[.04,.25,.08],.055,.022,e),n==="crown"){t.tor(.125,.024,15777872,{p:[0,.125,.01],r:[1.57,0,0],n:20});for(let o=0;o<6;o++){let l=o/6*Vy;t.pill([Math.cos(l)*.125,.14,Math.sin(l)*.125+.01],[Math.cos(l)*.15,.22,Math.sin(l)*.15+.01],.024,.009,15777872,{n:6})}}for(let o of[-1,1]){if(n==="winged"||n==="harb")for(let l=0;l<2;l++)t.pill([o*.14,.06-l*.06,.04],[o*(.32-l*.06),.19-l*.12,.09],.045,.02,l?r:e,{sq:[1,1,.45]});(n==="brood"||n==="harb")&&t.tube([[o*.08,.13,0],[o*.15,.23,0],[o*.13,.3,-.05]],.034,.01,r,{n:7}),n==="watcher"&&(t.tube([[o*.08,.13,.02],[o*.16,.24,.02],[o*.24,.28,0]],.026,.012,8020040,{n:7}),t.ball(.04,e,{p:[o*.24,.29,0],s:[1.2,.7,1]})),n==="plain"&&t.ball(.04,e,{p:[o*.165,-.01,.01],s:[.5,1,.9]})}(n==="saint"||n==="moon")&&t.tor(.23,.016,15782e3,{p:[0,.06,.1],n:26,glow:.5})}),an)}function _p(s){return new Rt(hi("ab:"+s.id,t=>{let e=s.c,i=s.g;t.lathe([[0,-.84],[.13,-.82],[.19,-.68],[.23,-.45],[.25,-.32],[.17,-.2],[0,-.17]],i,{c2:e,n:16,s:[1.1,1,.82]}),t.ball(.15,zi(e,16777215,.3),{p:[0,-.45,-.1],s:[.95,1.25,.75]});for(let n of[-1,1])t.ball(.105,e,{p:[n*.235,-.31,0],s:[1,.9,.95]});t.tor(.15,.034,14200920,{p:[0,-.2,0],r:[1.57,0,0],n:18,k:6});for(let n=0;n<5;n++)t.pill([Math.cos(n*1.257)*.11,-.78,Math.sin(n*1.257)*.1],[Math.cos(n*1.257)*.1,-.97-n%2*.06,Math.sin(n*1.257)*.09],.065,.022,i,{n:6})}),an)}var oc=class{constructor(t,e){this.N=14;let i=this.N;this.a=new Float32Array(i*6),this.k=new Float32Array(i*2);let n=new pe;n.setAttribute("position",new Le(this.a,3).setUsage(Ds)),n.setAttribute("k",new Le(this.k,1).setUsage(Ds));let r=[];for(let a=0;a<i-1;a++){let o=a*2;r.push(o,o+1,o+2,o+1,o+3,o+2)}n.setIndex(r),n.boundingSphere=new vi(O(),1e9),this.g=n,this.m=new Rt(n,new Se({transparent:!0,depthWrite:!1,side:Xe,blending:Oi,uniforms:{c:{value:new Pt(e)}},vertexShader:"attribute float k; varying float a; varying float e; void main(){ a=k; e=mod(float(gl_VertexID),2.); gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:"uniform vec3 c; varying float a; varying float e; void main(){ float q=a*(.15+.85*e*e); gl_FragColor=vec4(c*q,q); }"})),this.m.frustumCulled=!1,t.add(this.m),this.on=!1}update(t,e,i){let{a:n,k:r,N:a}=this;n.copyWithin(6,0,(a-1)*6),r.copyWithin(2,0,(a-1)*2),n.set([t.x,t.y,t.z,e.x,e.y,e.z]),r[0]=r[1]=i;for(let o=2;o<a*2;o++)r[o]*=.86;if(!this.on){for(let o=1;o<a;o++)n.copyWithin(o*6,0,6),r[o*2]=r[o*2+1]=0;this.on=!0}this.g.attributes.position.needsUpdate=this.g.attributes.k.needsUpdate=!0}dispose(){this.m.removeFromParent(),this.g.dispose(),this.m.material.dispose()}};var bp=new Qt().setFromAxisAngle(O(1,0,0),-Math.PI/2),cc=new Qt,bi=O(),_r=O(),Hi=O(),br=O(),hu=O(1,0,0),Gi=6,uu=O(),wp=O(),Ea=class{constructor(t,e,i,n){this.G=t,this.entry=e,this.def=_e[e.id],this.hand=i,this.twin=n,this.mesh=cu(e.id),this.g=new ce,this.g.add(this.mesh),t.scene.add(this.g),this.q=new Qt().copy(i.quat).multiply(bp),this.base=O(),this.tip=O(),this.prev=Array.from({length:Gi},()=>O()),this.pl=Array.from({length:Gi},()=>O()),this.first=!0,this.speed=0,this.dir=O(),this.hits=new Map,this.charge=0,this.ready=!1,this.trail=new oc(t.scene,this.def.color),this.wt=0,this.flurry=0,this.def.whip&&this.initWhip(),e.id==="rings"&&(this.mesh.position.y=0)}get lv(){return this.G.save.weapons[this.entry.id]?.lv||0}dmg(){let t=ec(this.entry.id,this.lv);return this.def.light&&(t=34+Math.min(5,Object.keys(this.G.save.bosses).filter(e=>e!=="winged").length)*9),t}initWhip(){this.links=Array.from({length:15},()=>({p:this.hand.pos.clone(),o:this.hand.pos.clone()})),this.im=new Ss(new ii(.055,.014,4,8),ci(16770202,.95),15),this.im.frustumCulled=!1,this.G.scene.add(this.im)}update(t){let{def:e,hand:i,G:n}=this,r=(n.settings.blade||0)*Math.PI/180,a=cc.copy(i.quat).multiply(bp);r&&a.multiply(new Qt().setFromAxisAngle(hu,r)),this.q.slerp(a,1-Math.exp(-e.handling*t)),this.g.position.copy(i.pos),this.g.quaternion.copy(this.q),br.set(0,1,0).applyQuaternion(this.q),this.base.copy(i.pos).addScaledVector(br,e.base),this.tip.copy(i.pos).addScaledVector(br,e.tip),e.whip&&this.whip(t,br);let o=n.player.yawQ.clone().invert(),l=n.player.pos,c=0;for(let d=0;d<Gi;d++){if(Hi.lerpVectors(this.base,this.tip,d/(Gi-1)),e.whip&&Hi.copy(this.links[Math.round(d/(Gi-1)*14)].p),bi.copy(Hi).sub(l).applyQuaternion(o),!this.first&&t>0){let f=bi.distanceTo(this.pl[d])/t;f>c&&(c=f,this.dir.copy(bi).sub(this.pl[d]).applyQuaternion(n.player.yawQ).normalize())}this.pl[d].copy(bi)}c>45&&(c=0),this.speed+=(c-this.speed)*(c>this.speed?.75:1-Math.exp(-16*t));let h=e.min;this.trail.update(e.whip?this.links[9].p:bi.lerpVectors(this.base,this.tip,.35),this.tip,Zt((this.speed-h)/4,0,1)*(this.ready?1:.65)),this.wt-=t,this.speed>h*1.5&&this.wt<=0&&(this.wt=.32,n.au.play(e.snd||(e.heavy?"whoosh_heavy":"whoosh"),this.tip,this.speed),i.pulse(Zt(this.speed*.035,.05,.35),45));for(let[d,f]of this.hits)f-t<=0?this.hits.delete(d):this.hits.set(d,f-t);if(this.flurry>0&&(this.flurry-=t),n.player.canAct&&i.trigger>.55&&!i.uiHot&&!this.twin){let d=this.charge;this.charge=Math.min(1,this.charge+t/(n.save.abil.dawnlight?.65:1)),d===0&&n.au.play("charge",this.tip),this.charge>=1&&!this.ready&&(this.ready=!0,this.rt=6,n.au.play("charged",this.tip),i.pulse(1,80)),this.charge<1&&i.pulse(this.charge*.25,20)}else this.ready?(this.rt-=t)<0&&(this.ready=!1,this.charge=0):this.charge=0;let u=this.mesh.material.uniforms;u.uGlow.value=1+this.charge*1.5+(this.flurry>0?1:0),u.uFlash.value=this.ready?.18+.1*Math.sin(n.time*14):this.charge*.1,(this.ready||e.light)&&on(this.tip,e.color,e.light?7:4,e.light?1.6:1),e.light&&Math.random()<t*30&&(Hi.lerpVectors(this.base,this.tip,Math.random()),n.parts.one(Hi,ot(-.1,.1),ot(.05,.3),ot(-.1,.1),16771496,.035,1)),this.ready&&Math.random()<t*25&&n.parts.one(this.tip,0,.3,0,e.color,.05,.5),!this.first&&n.player.canAct&&!this.twinHidden&&(this.hitTest(h),this.ready&&this.speed>h*2&&i.trigger<.3&&this.release()),e.fist&&this.entry.id==="rings"&&this.punchCast(t),e.heavy&&this.ready===!1&&this.speed>3&&this.dir.y<-.6&&!(this.sl>0)&&this.tip.y<n.region.ground(this.tip.x,this.tip.z,this.tip.y+.5)+.12&&(this.sl=1.2,n.au.play("slam",this.tip),i.pulse(1,120),n.shock(this.tip,e.ab==="storm"?3:2.2,this.dmg()*.5,e.color,this.entry.id),e.ab==="storm"&&(n.bolt(this.tip),n.au.play("thunder",this.tip))),this.sl-=t;for(let d=0;d<Gi;d++)Hi.lerpVectors(this.base,this.tip,d/(Gi-1)),this.prev[d].copy(e.whip?this.links[Math.round(d/(Gi-1)*14)].p:Hi);this.first=!1}hitTest(t){let{G:e,def:i}=this;if(!(this.speed<t))for(let n of e.enemies.values()){if(n.dead||n.hidden||this.hits.has(n.id)||bi.copy(n.pos).sub(this.tip).lengthSq()>(4+3*n.size+n.def.r*2)**2)continue;let r=-1,a=0,o=this.prev,l=n.size,c=n.state!=="act"&&n.state!=="rec"&&n.state!=="stag"&&n.state!=="open",h=(p,y)=>{for(let m=0;m<n.hitW.length;m++){let x=n.hits[m],v=x[3]*l+i.r,E=x[6]&&c?9:x[4];E>a&&$f(p,y,n.hitW[m],n.hitE[m],wp)<v*v&&(a=E,r=m,br.copy(wp))}};if(i.whip)for(let p=0;p<Gi;p++)Hi.copy(this.links[Math.round(p/(Gi-1)*14)].p),h(o[p],Hi),p&&h(uu,Hi),uu.copy(Hi);else{let p=Math.min(12,Math.ceil(Math.max(o[Gi-1].distanceTo(this.tip),o[0].distanceTo(this.base))/.07)||1);for(let y=1;y<=p;y++)h(Hi.lerpVectors(o[0],this.base,y/p),uu.lerpVectors(o[Gi-1],this.tip,y/p))}if(r<0)continue;this.hits.set(n.id,(i.icd||.3)*(this.flurry>0?.55:1));let u=Zt(this.speed/i.ref,.55,1.45),d=this.ready?2.2:1;_r.copy(br);let f=e.strike(n,this.dmg()*u*d*(this.flurry>0?1.15:1),{dir:this.dir,part:r,pos:_r,id:this.entry.id,charged:d>1,heavy:i.heavy});this.hand.pulse(f==="guard"?1:Zt(.35+u*.4,0,1),f==="guard"?110:i.heavy?90:55),f!=="pass"&&(f!=="guard"&&(e.au.play(i.hitSnd||"hit",_r,u),i.light&&(e.bolt(_r,16771496,5),e.parts.burst(_r,16771496,34,6,.07,.8,0)),i.leech&&e.player.heal(this.dmg()*i.leech,!0)),d>1&&this.release())}}release(){let{G:t,def:e}=this;this.ready=!1,this.charge=0;let i=t.aimAssist(this.tip,t.player.fwd3.clone().lerp(this.dir,.25).normalize(),15);t.pshot({p:this.base.clone().lerp(this.tip,.6),v:i,dmg:this.dmg()*1.1,r:.7,color:e.color,life:.9,pierce:!0,style:"wave",roll:Math.atan2(this.dir.y,this.dir.dot(t.player.right))+Math.PI/2,wid:this.entry.id,charged:1}),t.au.play("wave",this.tip),this.hand.pulse(1,100),t.tut("charge")}punchCast(t){if(this.pc=(this.pc||0)-t,this.speed>2.4&&this.pc<=0&&this.dir.dot(Wy(this.G))>.55){this.pc=.38;let{G:e}=this;e.pshot({p:this.hand.pos.clone(),v:e.aimAssist(this.hand.pos,this.dir.clone(),14),dmg:this.dmg()*.6,r:.2,color:this.def.color,life:1.1,style:"ring",spin:14,home:2.5,wid:"rings",pierce:!0}),e.au.play("whoosh_light",this.hand.pos,3)}}whip(t,e){let i=this.links,n=.18,r=6*t*t;t=Math.max(t,.004),i[0].p.copy(this.hand.pos).addScaledVector(e,.12);for(let o=1;o<i.length;o++){let l=i[o];bi.copy(l.p).sub(l.o).multiplyScalar(.975).clampLength(0,.5),l.o.copy(l.p),l.p.add(bi),l.p.y-=r}for(let o=0;o<6;o++)for(let l=1;l<i.length;l++){bi.copy(i[l].p).sub(i[l-1].p);let c=bi.length()||.001;if(l===1){i[1].p.copy(i[0].p).addScaledVector(e,n);continue}bi.multiplyScalar((c-n)/c),l>1&&(i[l].p.addScaledVector(bi,-.65),i[l-1].p.addScaledVector(bi,.35))}let a=new ie;for(let o=0;o<i.length;o++){let l=i[Math.min(o+1,i.length-1)].p,c=i[Math.max(0,o-1)].p;cc.setFromUnitVectors(hu,bi.copy(l).sub(c).normalize()),o%2&&cc.multiply(new Qt().setFromAxisAngle(hu,1.57)),a.compose(i[o].p,cc,_r.set(1.8,1,1)),this.im.setMatrixAt(o,a)}this.im.instanceMatrix.needsUpdate=!0,this.base.copy(i[1].p),this.tip.copy(i[14].p)}dispose(){this.g.removeFromParent(),this.mesh.material.dispose(),this.trail.dispose(),this.im&&(this.im.removeFromParent(),this.im.dispose())}},Wy=s=>s.player.fwd3;function Mp(s,t){let e=t.def,i=s.player,n=t.dmg(),r=t.tip.clone(),a=e.color,o=(l,c=1,h={})=>s.pshot({p:i.chest.clone().addScaledVector(i.fwd,.4),v:s.aimAssist(i.chest,i.fwd3.clone().applyAxisAngle(O(0,1,0),l),14),dmg:n*c,r:.7,color:a,life:1.2,pierce:!0,style:"wave",roll:ot(3),wid:t.entry.id,charged:1,...h});switch(e.ab){case"crescent":o(0,1.5),s.au.play("wave",r);break;case"flurry":t.flurry=6,t.pairOf&&(t.pairOf.flurry=6),s.au.play("shield",r);break;case"quake":s.shock(i.feet,5.5,n*1.2,a,t.entry.id,1),s.au.play("slam",i.feet);break;case"lance":s.pshot({p:i.chest.clone(),v:s.aimAssist(i.chest,i.fwd3.clone(),24),dmg:n*1.7,r:.3,color:a,life:1.2,pierce:!0,wid:t.entry.id,charged:1}),s.au.play("wave",r);break;case"dawn":for(let l of[-.35,0,.35])o(l,1.3,{life:2.4,r:.9});s.au.play("hit_light",r),s.parts.burst(r,a,60,9,.08,1.2,0);break;case"storm":{let l=[...s.enemies.values()].filter(c=>!c.dead&&c.pos.distanceTo(i.feet)<13).slice(0,5);for(let c of l)s.bolt(c.pos.clone()),s.strike(c,n*1.3,{dir:O(0,-1,0),part:0,pos:c.center(),id:t.entry.id,charged:1,stun:1});s.au.play("thunder",l[0]?.pos||r);break}case"barrier":i.barrier=5,s.au.play("shield",r);break;case"reap":s.shock(i.feet,4,n*1.4,a,t.entry.id,1),i.heal(14),s.au.play("wave",r);break;case"step":{i.dash(i.fwd,1.9),i.inv=Math.max(i.inv,.7),s.shock(i.feet,2.5,n,a,t.entry.id,1),s.au.play("blink",r);break}case"bind":for(let l of s.enemies.values())!l.dead&&l.pos.distanceTo(i.feet)<8&&(s.strike(l,n*.6,{dir:i.fwd,part:0,pos:l.center(),id:t.entry.id,charged:1,stun:1}),s.bolt(l.center(),a,6));s.au.play("shield",r);break;case"pulse":s.shock(i.feet,4.5,n*.9,a,t.entry.id,1,7),s.au.play("slam",r);break}}var qt=O(),Vi=O(),Aa=O(),hc=O(0,1,0),uc={n:O(),d:0},dc=class{constructor(t){this.G=t,this.pos=O(),this.yaw=0,this.yawQ=new Qt,this.vel=O(),this.head=O(0,1.65,0),this.feet=O(),this.chest=O(),this.fwd=O(0,0,-1),this.fwd3=O(0,0,-1),this.right=O(1,0,0),this.grounded=!0,this.env=[0,0],this.speed=0,this.dashT=0,this.dashCd=0,this.dashDir=O(),this.inv=0,this.hp=100,this.dead=!1,this.barrier=0,this.ward=0,this.gravK=1,this.gravT=0,this.root=null,this.lastSafe=O(),this.anch=[null,null],this.air2=!1,this.coyote=0,this.stepD=0,this.jl=[0,0],this.returning=[],this.abCd=0,this.bodyYaw=0,this.tall=1.65,this.snapReady=!0,this.hurtT=0,this.combat=0,this.parryT=[9,9],this.rig=new ce,t.scene.add(this.rig),this.hm=[];for(let i of t.input.hands){let n=vr(i.side,ln[0]);t.scene.add(n),this.hm.push(n)}this.belt=new ce,t.scene.add(this.belt),this.holG={};let e={hip:[-.2,-.02,.02],hip2:[.21,0,.02],back:[.12,.52,.2],b1:[-.1,.02,-.17],b2:[.1,.02,-.17]};for(let i of yr){let n=new ce;n.position.set(...e[i]),this.belt.add(n),this.holG[i]=n}this.scab=xp(),this.scab.scale.set(1,1.05,1),this.belt.add(this.scab),this.barrierM=new Rt(new ii(.75,.02,5,40),ci(16757852,.8)),this.barrierM.visible=!1,t.scene.add(this.barrierM),this.nearHol=[null,null]}get maxHp(){return 100+this.G.save.hpUp}get canAct(){return!this.dead&&this.G.playing}get canBeHit(){return!this.dead&&this.G.playing&&this.G.time>this.safeUntil}get dodging(){return this.dashT>0||this.inv>0}safeUntil=0;place(t,e=0){let i=this.G.input.head;this.yaw=e-new qe().setFromQuaternion(this.G.input.headQ,"YXZ").y,this.yawQ.setFromAxisAngle(hc,this.yaw),qt.set(i.x,0,i.z).applyQuaternion(this.yawQ),this.pos.set(t.x-qt.x,t.y,t.z-qt.z),this.vel.set(0,0,0),this.lastSafe.copy(t),this.safeUntil=this.G.time+1.5,this.root=null,this.anch=[null,null],this.frames();for(let n of this.G.input.hands)n.item?.trail&&(n.item.first=!0)}frames(){let t=this.G.input;this.yawQ.setFromAxisAngle(hc,this.yaw);let e=(i,n)=>i.copy(n).applyQuaternion(this.yawQ).add(this.pos);e(this.head,t.head),this.feet.set(this.head.x,this.pos.y,this.head.z),this.chest.copy(this.head),this.chest.y-=.38,this.fwd3.set(0,0,-1).applyQuaternion(t.headQ).applyQuaternion(this.yawQ),this.fwd.copy(this.fwd3).setY(0),this.fwd.lengthSq()<.03&&this.fwd.set(0,this.fwd3.y<0?1:-1,0).applyQuaternion(t.headQ).applyQuaternion(this.yawQ).setY(0),this.fwd.normalize(),this.right.set(-this.fwd.z,0,this.fwd.x);for(let i of t.hands)e(i.pos,i.lp),i.quat.copy(this.yawQ).multiply(i.lq),e(i.rayO,i.rl),i.rayD.set(0,0,-1).applyQuaternion(i.rq).applyQuaternion(this.yawQ)}gravity(t,e){this.gravK=t,this.gravT=e}dash(t,e=1){this.dashDir.copy(t).setY(0).normalize(),this.dashT=.2*e,this.dashK=1,this.G.au.play("dash"),this.G.tut("dash"),this.didDash=this.G.time}update(t){let{G:e}=this,i=e.input,n=e.settings,r=e.region;this.dashCd-=t,this.inv-=t,this.abCd-=t,this.barrier-=t,this.ward-=t,this.hurtT-=t,this.combat-=t,this.gravT>0&&(this.gravT-=t)<=0&&(this.gravK=1);for(let g=0;g<2;g++)this.parryT[g]+=t;let a=i.R.sx;if(n.turn==="snap"?(Math.abs(a)>.7&&this.snapReady&&(this.snapReady=!1,this.turnBy(-Math.sign(a)*n.snap*Math.PI/180)),Math.abs(a)<.4&&(this.snapReady=!0)):Math.abs(a)>.15&&this.turnBy(-a*t*2),this.frames(),!e.playing||this.dead){this.vel.set(0,0,0),this.visuals(t);return}let o=Aa.copy(this.pos).clone(),l=0,c=O();if(!this.root)for(let g=0;g<2;g++){let b=i.hands[g];if(!b.tracked||!i.xr&&!i.fixed){this.anch[g]=null;continue}let C=r.probe(b.pos,.075,uc),R=b.grip>.5&&!b.item;if(this.anch[g]){if(!C&&!(R&&this.anch[g].climb)){this.anch[g]=null;continue}}else if(C&&(!b.item||b.item.def?.worn)||C&&R)this.anch[g]={p:b.pos.clone(),climb:R&&uc.d>-.02},b.pulse(.4,25),e.au.play("pat",b.pos);else continue;if(this.anch[g].climb&&!R&&(this.anch[g].climb=!1),qt.copy(this.anch[g].p).sub(b.pos),!this.anch[g].climb&&C){let P=qt.dot(uc.n);P<0&&qt.addScaledVector(uc.n,-P)}if(qt.lengthSq()>.25){this.anch[g]=null;continue}c.add(qt),l++}if(l){c.divideScalar(l),this.pos.add(c);let g=c.clone().divideScalar(Math.max(t,.005)).clampLength(0,8.5);this.vel.lerp(g,Math.min(1,t*22))}let h=Vi.copy(this.fwd).applyQuaternion(this.yawQ.clone().invert()),u=[0,0],d=[0,0];for(let g=0;g<2;g++){let b=i.hands[g],C=b.lv.x-i.headV.x,R=b.lv.y-i.headV.y,P=b.lv.z-i.headV.z,U=Math.hypot(C,R,P),D=b.lp.y<i.head.y-.22,F=D&&U>.55?Math.max(0,-(C*h.x+P*h.z))+Math.max(0,-R)*.45:0;b.item?.def?.dmg&&!b.item.def.worn&&(F*=b.trigger>.4||this.combat>0?.12:.45),b.trigger>.5&&b.item&&(F=0),u[g]=F,d[g]=D&&R<-1.25&&Math.abs(R)>Math.hypot(C,P)*1.1?-R:0,d[g]&&(this.jl[g]=e.time)}let f=Math.min(6,Math.max(u[0],u[1])*.8+Math.min(u[0],u[1])*.5);this.env[0]=f>this.env[0]?he(this.env[0],f,13,t):he(this.env[0],f,3.4,t);let p=this.env[0]*2.05*n.armGain;p<.35&&(p=0);let y=(7+(e.save.abil.stride?1.2:0))*(r.wade?.(this.feet)?.72:1);p=Math.min(p,y),p>1.4&&e.tut("move");let m=this.fwd.x*p,x=this.fwd.z*p;if(n.dir==="hands"&&(i.xr||i.fixed)){qt.set(0,0,0);for(let g of i.hands)qt.add(Vi.set(0,0,-1).applyQuaternion(g.rq).applyQuaternion(this.yawQ));qt.setY(0).normalize(),qt.lengthSq()>.5&&(m=qt.x*p,x=qt.z*p)}let v=i.xr?n.stick?i.L.sx:0:i.move.x,E=i.xr?n.stick?-i.L.sy:0:i.move.y;if(Math.hypot(v,E)>.15){let g=Math.min(1,Math.hypot(v,E))*(i.xr?3.6:5)*(r.wade?.(this.feet)?.72:1),b=Math.hypot(v,E);m+=(this.right.x*v+this.fwd.x*E)/b*g,x+=(this.right.z*v+this.fwd.z*E)/b*g,i.xr||e.tut("move")}if(this.root&&(m=x=0),!l){let g=this.grounded?11:2.4;(this.grounded||m||x)&&(this.vel.x=he(this.vel.x,m,g,t),this.vel.z=he(this.vel.z,x,g,t))}let _=this.jl[0]>0&&this.jl[1]>0&&Math.abs(this.jl[0]-this.jl[1])<.1&&e.time-Math.max(...this.jl)<.06,M=Math.min(d[0],d[1]),w=_&&M>1.25||!i.xr&&i.hit("Space");if(this.coyote=this.grounded?.14:this.coyote-t,w&&!this.root&&!(this.jumpCd>0)){let g=i.xr||i.fixed?Zt(3.1+M*.85,4,6.4):5.2;this.coyote>0?this.jump(g):e.save.abil.breath&&!this.air2&&(this.air2=!0,this.jump(g*.95),e.parts.burst(this.feet,12624127,18,3))}if(this.jumpCd=(this.jumpCd||0)-t,(i.R.aDown||i.L.aDown)&&this.dashCd<=0&&!this.root){this.dashCd=1;let g=Math.hypot(i.L.sx,i.L.sy);this.dash(g>.5?qt.copy(this.fwd).multiplyScalar(-i.L.sy).addScaledVector(this.right,i.L.sx):!i.xr&&(i.move.x||i.move.y)?qt.copy(this.fwd).multiplyScalar(i.move.y).addScaledVector(this.right,i.move.x):this.fwd),this.inv=Math.max(this.inv,.34),e.save.abil.riposte&&e.shock(this.feet,1.8,18,16769184,null)}if(this.dashT>0){this.dashT-=t;let g=e.save.abil.stride?14.5:12.5;this.vel.x=this.dashDir.x*g,this.vel.z=this.dashDir.z*g,this.vel.y=Math.max(this.vel.y,this.grounded?0:.3),this.dashT<=0&&(this.vel.x*=.35,this.vel.z*=.35)}l||(this.vel.y-=11.5*this.gravK*t,this.pos.x+=this.vel.x*t,this.pos.z+=this.vel.z*t,this.pos.y+=this.vel.y*t),this.collide(t,o,r,l),this.frames(),this.speed=Math.hypot(this.pos.x-o.x,this.pos.z-o.z)/Math.max(t,.001),this.grounded&&(this.stepD+=this.speed*t,this.stepD>1.5&&(this.stepD=0,e.au.play(r.wade?.(this.feet)?"splash":"step")));for(let g of i.hands)this.handLogic(g,t);if(this.deskKeys(i),this.returns(t),this.root&&this.rooted(t),this.barrier>0)for(let g of e.enemies.values())!g.dead&&g.pos.distanceTo(this.feet)<2+g.def.r&&!((g.cool.bar||0)>0)&&(g.cool.bar=.5,e.strike(g,22,{dir:qt.copy(g.pos).sub(this.feet),part:0,pos:g.center(),id:"rings"}));this.visuals(t)}turnBy(t){qt.copy(this.G.input.head).setY(0),Vi.copy(qt).applyQuaternion(this.yawQ),this.yaw+=t,this.yawQ.setFromAxisAngle(hc,this.yaw),qt.applyQuaternion(this.yawQ),this.pos.x+=Vi.x-qt.x,this.pos.z+=Vi.z-qt.z;for(let e of this.G.input.hands)e.item?.trail&&(e.item.first=!0)}jump(t){this.vel.y=t,this.grounded=!1,this.coyote=0,this.jumpCd=.32,this.jl=[0,0],this.pos.y+=.02,this.G.au.play("jump"),this.G.tut("jump")}collide(t,e,i,n){let r=this.G.input.head;qt.set(r.x,0,r.z).applyQuaternion(this.yawQ);let a=Vi.set(this.pos.x+qt.x,this.pos.y,this.pos.z+qt.z),o=e.x+qt.x,l=e.z+qt.z,c=i.ground(o,l,e.y+.4),h=.32+Math.hypot(a.x-o,a.z-l)*1.5;if(!n&&i.height(a.x,a.z)>a.y+h&&(i.height(a.x,l)<=a.y+h?a.z=l:i.height(o,a.z)<=a.y+h?a.x=o:(a.x=o,a.z=l)),this.dashT<=0)for(let f of this.G.enemies.values()){if(f.dead||f.hidden||f.def.fly||f.def.final||f.state==="hide")continue;let p=Math.min(1.6,f.def.r*f.size*.9)+.22,y=a.x-f.pos.x,m=a.z-f.pos.z,x=Math.hypot(y,m)||.01,v=Math.hypot(o-f.pos.x,l-f.pos.z);if(x<p&&x<v&&Math.abs(a.y-f.pos.y)<2){let E=Math.min(p,v)/x;a.x=f.pos.x+y*E,a.z=f.pos.z+m*E}}i.collide(a,.24,.45,1.45),(this.dashT<=0||!i.veilAt?.(a))&&i.veil?.(a,o,l),i.clampPlayer(a);let u=i.ground(a.x,a.z,a.y+.42),d=this.grounded;if(a.y<=u+.02&&this.vel.y<=.05?(!d&&this.vel.y<-3&&this.G.au.play("land"),a.y=Math.abs(u-a.y)<.5&&d?he(a.y,u,22,t):u,a.y<u&&(a.y=Math.max(a.y,u-.06)),this.vel.y=0,this.grounded=!0,this.air2=!1):d&&!n&&this.vel.y<=0&&a.y-u<.38?(a.y=he(a.y,u,18,t),this.vel.y=0,this.grounded=!0):this.grounded=!1,a.y<u-.06&&(a.y=u),this.onPlatform=this.grounded&&i.isPlatform(a.x,a.z,a.y),this.grounded){let f=i.carry?.(a,t);f&&a.add(f),(i.height(a.x,a.z)>-90||this.onPlatform)&&(this.safeT=(this.safeT||0)+t,this.safeT>.6&&!i.moving?.(a)&&(this.safeT=0,this.lastSafe.copy(a)))}a.y<i.killY&&(this.hurt(12,{unb:1,nododge:1,from:a}),this.G.au.play("portal"),this.G.fade(.5),a.copy(this.lastSafe),a.y+=.1,this.vel.set(0,0,0)),this.pos.set(a.x-qt.x,a.y,a.z-qt.z)}handLogic(t,e){let{G:i}=this,n=i.settings;if(!(t.uiHot&&t.trigDown)){if(t.item&&t.item.update(e),this.nearHol[t.side<0?0:1]=this.findHol(t),t.gripDown?this.gripDown(t):t.gripUp&&this.gripUp(t),t.trigDown&&!t.uiHot&&(t.item&&!t.item.trail?this.useItem(t):t.item||i.region.interact(t)||i.talk?.(t)),t.item&&!t.item.trail){let r=t.item.entry&&Qe[t.item.entry.id];r?.heal&&t.pos.distanceTo(qt.copy(this.head).addScaledVector(this.fwd3,.06).setY(this.head.y-.09))<.13&&this.useItem(t),r?.key&&i.region.tryKey(t)}(t.bDown&&t===i.input.R||i.input.keys._KeyR&&i.input.hit("KeyR")&&t===i.input.R)&&this.special()}}weapons(){return this.G.input.hands.map(t=>t.item).filter(t=>t&&t.trail)}special(){let t=this.weapons().find(e=>!e.twin);if(t){if(this.abCd>0){this.G.au.play("deny"),this.G.hint(`${Math.ceil(this.abCd)}s`,1);return}this.abCd=t.def.cd,Mp(this.G,t),t.hand.pulse(1,140),this.G.tut("ability")}}findHol(t){let e=null,i=.2;for(let n of yr){this.holG[n].getWorldPosition(qt),n==="hip"&&(qt.y+=.05);let r=qt.distanceTo(t.pos);r<i+(n==="back"?.08:0)&&(i=r,e=n)}return e}gripDown(t){let{G:e}=this,i=e.save;if(t.twinHide&&(t.twinHide=!1),t.item&&!t.item.twin){let a=e.pack.hover(t);if(a>=0)return this.toSlot(t,a);let o=this.nearHol[t.side<0?0:1];return o?this.toHol(t,o):e.settings.stickyGrip&&!t.item.def?.worn?this.letGo(t):void 0}let n=e.pack.hover(t);if(n>=0&&i.inv[n]){let a=i.inv[n],o={...a,n:1};return(a.n||1)>1?a.n--:i.inv[n]=null,e.pack.dirty=!0,e.tut("pack"),this.give(t,o)}let r=this.nearHol[t.side<0?0:1];if(r&&i.hol[r]){let a=i.hol[r],o={...a,n:1};return(a.n||1)>1?a.n--:i.hol[r]=null,this.refreshBelt(),this.give(t,o)}if(this.returning.length){let a=this.returning[0];a.to=t;return}e.region.grab(t)||e.region.interact(t)}gripUp(t){let e=t.item;e&&(e.twin||e.def?.worn||this.G.settings.stickyGrip||this.letGo(t))}letGo(t){let{G:e}=this,i=t.item,n=e.pack.hover(t);if(n>=0)return this.toSlot(t,n);let r=this.nearHol[t.side<0?0:1];if(r)return this.toHol(t,r);let a=tc(i.entry),o=t.lv.length();if(a.throwable&&o>1.9)return this.throwIt(t,a);if(i.trail&&i.def.light)return this.drop(t),this.returning.push({entry:i.entry,p:t.pos.clone(),t:0,mesh:ui(i.entry.id),light:1});let l=i.entry;this.drop(t),this.returning.push({entry:l,p:t.pos.clone(),v:t.lv.clone().applyQuaternion(this.yawQ),t:0,mesh:ui(l.id)})}throwIt(t,e){let{G:i}=this,n=t.item,r=n.entry,a=n.trail?n.dmg()*1.5:0,o=i.aimAssist(t.pos,t.lv.clone().applyQuaternion(this.yawQ).lerp(this.fwd3.clone().multiplyScalar(t.lv.length()),.25).normalize(),n.trail?19:11);this.drop(t);let l=ui(r.id);if(l.quaternion.copy(t.quat),i.au.play("whoosh_heavy",t.pos,6),n.trail){let c=h=>{h.done||(h.done=!0,this.returning.push({entry:r,p:h.p.clone(),t:0,mesh:l,fast:1}))};i.pshot({p:t.pos.clone(),v:o,dmg:a,r:.32,color:e.color,life:.95,pierce:!0,spin:r.id==="hammer"?20:0,mesh:l,wid:r.id,charged:1,onEnd:c,onHit:h=>{r.id==="hammer"&&(i.bolt(h.center()),i.au.play("thunder",h.pos))}}),r.id!=="hammer"&&l.quaternion.setFromUnitVectors(hc,o.clone().normalize())}else i.pshot({p:t.pos.clone(),v:o,dmg:0,r:.1,color:16773792,life:4,grav:9,spin:9,mesh:l,ghost:!0,onEnd:c=>{i.bomb(c.p)}})}give(t,e){let{G:i}=this;if(t.item&&this.drop(t),Ge(e)){t.item=new Ea(i,e,t);let n=t.side<0?i.input.R:i.input.L;t.item.def.pair&&!n.item&&(n.item=new Ea(i,e,n,!0),t.item.pairOf=n.item),i.au.play("draw",t.pos),i.tut("draw")}else{let n=ui(e.id);i.scene.add(n),t.item={entry:e,def:Qe[e.id],update:()=>{n.position.copy(t.pos),n.quaternion.copy(t.quat)},dispose:()=>n.removeFromParent()},i.au.play("grab",t.pos)}t.pulse(.5,40),i.net?.equip()}drop(t){let e=t.item;e&&(e.pairOf&&(e.pairOf.hand.item=null,e.pairOf.dispose()),e.dispose(),t.item=null,this.G.net?.equip())}toHol(t,e){let{G:i}=this,n=t.item.entry,r=i.save;if(t.item.def?.light){i.hint("It will not be sheathed. It is waiting.",2);return}let a=r.hol[e];if((e==="b1"||e==="b2")===Ge(n)){this.homeFor(n)&&(this.drop(t),this.store(n),i.au.play("stow",t.pos));return}if(a&&a.id===n.id&&!Ge(n))a.n=(a.n||1)+1;else if(a){this.drop(t),r.hol[e]=n,this.store(a),this.refreshBelt(),i.au.play("sheathe",t.pos);return}else r.hol[e]=n;this.drop(t),this.refreshBelt(),i.au.play(Ge(n)?"sheathe":"stow",t.pos),t.pulse(.6,60),Ge(n)&&i.tut("sheathe")}toSlot(t,e){let{G:i}=this,n=t.item.entry,r=i.save;if(t.item.def?.light)return;let a=r.inv[e];this.drop(t),a?a.id===n.id&&!Ge(n)?a.n=(a.n||1)+1:(r.inv[e]=n,this.give(t,a)):r.inv[e]=n,i.pack.dirty=!0,i.au.play("stow",t.pos),t.pulse(.5,40),i.tut("stow")}homeFor(t){let e=this.G.save,i=_e[t.id];if(i){for(let n of[i.hol||"hip","hip","back","hip2"])if(!e.hol[n])return n}else if(Qe[t.id]?.heal||t.id==="bomb"){for(let n of["b1","b2"])if(!e.hol[n]||e.hol[n].id===t.id)return n}return null}store(t,e=t.n||1){let i=this.G.save,n={id:t.id,...Ge(t)?{}:{n:e}},r=Qe[t.id]?.max||1;if(!Ge(t)){let l=i.inv.find(c=>c&&c.id===t.id&&(c.n||1)+e<=r);if(l)return l.n=(l.n||1)+e,this.G.pack.dirty=!0,!0}let a=this.homeFor(t);if(a){let l=i.hol[a];return l&&!Ge(t)?l.n=(l.n||1)+e:i.hol[a]=n,this.refreshBelt(),!0}let o=i.inv.indexOf(null);return o<0?Ge(t)?(i.inv.push(n),this.G.pack.dirty=!0,!0):!1:(i.inv[o]=n,this.G.pack.dirty=!0,!0)}heldEntries(){let t=this.returning.map(e=>e.entry);for(let e of this.G.input.hands)e.item&&!e.item.twin&&t.push(e.item.entry);for(let e of this.G.pshots.list)e.wid&&e.onEnd&&!e.done&&e.mesh&&t.push({id:e.wid});return t.filter(e=>e.id!=="light")}stowAll(){for(let t of this.G.input.hands)if(t.item&&!t.item.twin){let e=t.item.entry;this.drop(t),e.id!=="light"&&this.store(e)}for(let t of this.returning)t.mesh.removeFromParent(),t.entry.id!=="light"&&this.store(t.entry);this.returning.length=0}returns(t){let{G:e}=this;for(let i=this.returning.length-1;i>=0;i--){let n=this.returning[i];n.on||(n.on=!0,e.scene.add(n.mesh)),n.t+=t;let r=n.fast?.15:.9;if(n.to&&n.to.grip>.4&&!n.to.item){let a=qt.copy(n.to.pos).sub(n.p),o=a.length();if(n.p.addScaledVector(a,Math.min(1,20*t/Math.max(o,.01))),o<.22){n.mesh.removeFromParent(),this.returning.splice(i,1),this.give(n.to,n.entry);continue}}else if(n.t>r){n.to=null,qt.copy(this.chest),qt.y-=.3;let a=qt.sub(n.p).length();if(n.p.addScaledVector(qt,Math.min(1,11*t/Math.max(a,.01))),a<.25){n.mesh.removeFromParent(),this.returning.splice(i,1),n.light?e.lightHome=!0:(this.store(n.entry)||e.region.dropItem(n.p,n.entry),e.au.play("stow",this.chest));continue}}else if(n.v){n.v.y-=9*t,n.p.addScaledVector(n.v,t);let a=e.region.ground(n.p.x,n.p.z,n.p.y+.5)+.08;n.p.y<a&&(n.p.y=a,n.v.set(0,0,0))}n.mesh.position.copy(n.p),n.fast&&(n.mesh.rotation.x+=t*18)}}useItem(t){let{G:e}=this,i=t.item,n=i.entry.id,r=Qe[n],a=!1;if(r.heal){if(this.hp>=this.maxHp){i.nag>e.time||(i.nag=e.time+2,e.hint("You are whole already.",1.5));return}this.heal(r.heal),a=!0,e.tut("heal")}else n==="ward"?(this.ward=15,e.au.play("shield"),a=!0):n==="heart"&&(e.save.hpUp+=10,this.hp+=10,e.au.play("heal"),e.toast("Health +10"),a=!0,e.autosave("heart"));a&&(e.parts.burst(t.pos,r.color,20,2,.05,.8,0),this.drop(t))}heal(t,e){if(this.dead)return;let i=this.hp;this.hp=Math.min(this.maxHp,this.hp+t),!e&&this.hp>i&&this.G.au.play("heal")}deskKeys(t){if(t.xr||t.fixed)return;let{G:e}=this,i=e.save,n=t.R,r=a=>{if(n.item){let o=n.item.entry;if(o.id==="light"||(this.drop(n),this.store(o),!a))return}if(a&&i.hol[a]){let o=i.hol[a];i.hol[a]=null,this.refreshBelt(),this.give(n,o)}};if(t.hit("KeyF")&&(n.item?(r(null),e.tut("sheathe")):r(["hip","back","hip2"].find(a=>i.hol[a]))),t.hit("Digit1")&&r("hip"),t.hit("Digit2")&&r("back"),t.hit("Digit3")&&r("hip2"),t.hit("KeyE")&&(this.returning.length&&(this.returning[0].to=n,n.grip=1),e.region.interact({pos:this.chest.clone().addScaledVector(this.fwd,.8),desk:1,side:1,pulse(){},item:null})||e.talk?.()),t.hit("KeyH")){let a=["b1","b2"].find(l=>Qe[i.hol[l]?.id]?.heal),o=a&&i.hol[a];o||(o=i.inv.find(l=>l&&Qe[l.id]?.heal)),o&&this.hp<this.maxHp&&(this.heal(Qe[o.id].heal),(o.n||1)>1?o.n--:a?i.hol[a]=null:i.inv[i.inv.indexOf(o)]=null,this.refreshBelt(),e.pack.dirty=!0,e.tut("heal"))}}bodyDist(t){return qt.copy(this.head),qt.y-=.1,Vi.copy(this.feet),Vi.y+=.5,Math.sqrt(Fs(qt,Vi,t))}bladeAt(t,e){if(this.barrier>0&&t.distanceTo(this.chest)<1.1)return{speed:2,dir:Aa.copy(t).sub(this.chest).normalize().clone(),hand:this.G.input.R};for(let i of this.weapons())if(Math.sqrt(Fs(i.base,i.tip,t))<e+i.def.r)return{speed:i.speed,dir:i.speed>1.3?i.dir.clone().lerp(this.fwd3,.5).normalize():this.fwd3.clone(),hand:i.hand};return null}blocking(t){if(this.barrier>0)return{parry:!1,hand:this.G.input.R};qt.copy(t).sub(this.chest),qt.y*=.4,qt.normalize();for(let e of this.weapons()){Vi.lerpVectors(e.base,e.tip,.5).sub(this.chest);let i=Vi.dot(qt);if(i<.12||i>1.5||Math.sqrt(Math.max(0,Vi.lengthSq()-i*i))>(e.def.whip?1:.55)||(Aa.copy(e.tip).sub(e.base).normalize(),!e.def.fist&&Math.abs(Aa.dot(qt))>.8))continue;let r=e.hand.side<0?0:1;return{parry:this.parryT[r]<.28||e.speed>1.2&&e.speed<7,hand:e.hand,w:e}}return null}hurt(t,e={}){let{G:i}=this;if(this.dead||!this.canBeHit)return"none";if(!e.nododge&&this.dodging)return i.dodged(),"dodge";if(this.hurtT>0&&!e.beam)return"none";let n=!e.unb&&e.from&&this.blocking(e.from);if(n){let r=n.parry&&!e.beam;if(i.au.play(r?"parry":"block",n.hand.pos),n.hand.pulse(1,r?160:100),i.parts.burst(n.w?n.w.tip:n.hand.pos,16769184,r?26:12,4),i.tut("block"),r)return i.tut("parry"),e.e&&i.parry(e.e),this.combat=4,"parry";if(!e.heavy)return this.combat=4,"block";t*=.35}t*=this.ward>0?.5:1,t*=i.tutK(),this.hp-=t,this.hurtT=.45,this.combat=6,this.redT=.5,i.au.play("hurt");for(let r of i.input.hands)r.pulse(.8,90);return this.hp<=0&&(this.hp=0,i.playerDown()),"hit"}grabbed(t,e,i){this.root||this.dead||(this.root={e:t,t:e,tick:.3,dmg:i,n:3},this.G.hint("It has you. Swing free!",2.5),this.G.au.play("squelch",this.chest))}rooted(t){let e=this.root;e.t-=t,e.tick-=t,e.tick<=0&&(e.tick=.7,this.hurtT=0,this.hurt(e.dmg,{unb:1,nododge:1,from:e.e.pos}));for(let i of this.G.input.hands)i.lv.length()>2.4&&!(i.rc>this.G.time)&&(i.rc=this.G.time+.3,e.n--,i.pulse(.9,60),this.G.au.play("hit",i.pos,1));(e.t<=0||e.n<=0||e.e.dead||e.e.state==="stag"||e.e.state==="open")&&(this.root=null,this.G.parts.burst(this.chest,8437920,20,4))}refreshBelt(){for(let t of yr){let e=this.holG[t];e.clear();let i=this.G.save.hol[t];if(!i)continue;let n=Ge(i)?ui(i.id):lc(i.id,.1);Ge(i)&&(t==="back"?(n.rotation.set(.2,0,Math.PI-.5),n.position.y=-.02):n.rotation.set(Math.PI-.25,0,0)),e.add(n)}this.scab.visible=!0}setLook(t){this.hm.forEach((e,i)=>{e.removeFromParent(),this.hm[i]=vr(i?1:-1,t),this.G.scene.add(this.hm[i])})}visuals(t){let{G:e}=this,i=e.input;i.hands.forEach((c,h)=>{let u=this.hm[h];u.visible=c.tracked&&!this.dead,u.position.copy(c.pos),this.anch[h]&&!this.anch[h].climb&&u.position.lerp(this.anch[h].p,.8),u.quaternion.copy(c.quat);let d=!!c.item||c.grip>.4;u.fist.visible=d,u.open.visible=!d,this.blocking(Aa.copy(this.chest).add(this.fwd))?.hand===c?this.parryT[h]+=0:this.parryT[h]=0});let n=Math.atan2(-this.fwd.x,-this.fwd.z);(Math.abs(xi(this.bodyYaw,n))>.5||this.speed>1)&&(this.bodyYaw+=xi(this.bodyYaw,n)*Math.min(1,t*7)),this.tall=Math.max(this.tall*.9999,i.head.y);let a=Math.max(.55,i.head.y*.57-.02);this.belt.position.set(this.head.x,this.pos.y+a,this.head.z).addScaledVector(this.fwd,-.02),this.belt.rotation.y=this.bodyYaw;let o=e.settings.lefty?1:-1;this.holG.hip.position.x=o*.2,this.holG.hip2.position.x=-o*.21,this.holG.back.position.x=-o*.14,this.scab.position.set(o*.2,-.02,.02),this.scab.rotation.set(Math.PI-.25,0,0),this.belt.visible=!this.dead&&(i.xr||i.fixed||i.mouse.pitch<-.5),this.belt.updateMatrixWorld(!0);let l=this.barrierM;l.visible=this.barrier>0,l.visible&&(l.position.copy(this.chest),l.rotation.set(Math.PI/2+Math.sin(e.time*7)*.5,Math.cos(e.time*6)*.5,0))}};var fc=O(),du=O(),pc=4,mc=class{constructor(t){this.G=t,this.open=!1,this.g=new ce,this.g.visible=!1,t.scene.add(this.g),this.bag=yp(),this.g.add(this.bag),this.cells=[],this.dirty=!0,this.geo=new Cs(.052,.058,20),this.hot=[-1,-1]}toggle(t=!this.open){let{G:e}=this;if(t!==this.open)if(this.open=t,this.g.visible=t,e.au.play("bag"),t){let i=e.player;this.off=O(i.fwd.x*.52,-.32,i.fwd.z*.52),!e.input.xr&&!e.input.fixed&&this.off.set(i.fwd.x*.75,-.12,i.fwd.z*.75),this.yaw=Math.atan2(-i.fwd.x,-i.fwd.z),this.dirty=!0,e.tut("bag"),e.ui.openMenu(this)}else e.ui.closeMenu()}build(){this.dirty=!1;for(let r of this.cells)r.g.removeFromParent(),r.ring.material.dispose();this.cells=[];let t=this.G.save.inv,e=Math.ceil(t.length/pc),i=.135,n=Math.min(.125,.5/e);this.bag.scale.y=Math.max(1,e*n/.46),t.forEach((r,a)=>{let o=new ce;o.position.set((a%pc-(pc-1)/2)*i,((e-1)/2-Math.floor(a/pc))*n,0);let l=new Rt(this.geo,ci(r?13150432:6967424,.6));if(o.add(l),r){let c=lc(r.id,Ge(r)?.13:.072);if(c.position.z=.03,o.add(c),o.m=c,(r.n||1)>1){let h=this.G.ui.label(""+r.n,.03);h.position.set(.04,-.04,.06),o.add(h)}}this.g.add(o),this.cells.push({g:o,ring:l})})}hover(t){if(!this.open)return-1;let e=-1,i=.085;if(!t.pos)return-1;for(let n=0;n<this.cells.length;n++){this.cells[n].g.getWorldPosition(fc);let r=fc.distanceTo(t.pos);r<i&&(i=r,e=n)}if(e>=0||!t.rayO)return e;if(t.pos.distanceTo(this.g.position)<.3&&this.G.input.xr)return-1;i=.06;for(let n=0;n<this.cells.length;n++){this.cells[n].g.getWorldPosition(fc),du.copy(fc).sub(t.rayO);let r=du.dot(t.rayD);if(r<0||r>2.5)continue;let a=du.addScaledVector(t.rayD,-r).length();a<i&&(i=a,e=n)}return e}update(t){let{G:e}=this;this.open&&(this.dirty&&this.build(),this.g.position.copy(e.player.head).add(this.off),this.g.rotation.set(-.25,this.yaw,0),this.g.updateMatrixWorld(!0),e.input.hands.forEach((i,n)=>{let r=this.hover(i);if(r!==this.hot[n]){if(r>=0){i.pulse(.15,15);let a=e.save.inv[r];if(a){let o=tc(a);e.ui.tip={t:o.name,d:o.desc,w:Ge(a)?a.id:null},e.ui.menuDirty=!0}}this.hot[n]=r}}),this.cells.forEach((i,n)=>{let r=this.hot.includes(n);i.ring.material.opacity=r?1:.45,i.ring.scale.setScalar(r?1.15:1),i.g.m&&(i.g.m.rotation.y+=t*(r?2.5:.4))}),this.off.lengthSq()&&this.g.position.distanceTo(e.player.head)>3&&this.toggle(!1))}};var fu='"IM Fell English","Palatino Linotype",Palatino,Georgia,serif',Rn='"IM Fell English SC","IM Fell English",Georgia,serif',oe={bg:"#1b1124f2",line:"#8d6aa5",ink:"#f2e6d8",dim:"#b9a4bd",hot:"#f3c25f",red:"#e2455c",btn:"#3b2750",on:"#6a4287"},Wn=O(),Sp=O(),os=class{constructor(t,e,i,n=1e3,r={}){this.ui=t,this.w=e,this.h=i,this.cw=n,this.ch=Math.round(n*i/e),this.cv=document.createElement("canvas"),this.cv.width=this.cw,this.cv.height=this.ch,this.c=this.cv.getContext("2d"),this.tex=new jn(this.cv),this.tex.colorSpace=He,this.tex.generateMipmaps=!0,this.tex.minFilter=tn,this.m=new Rt(new Je(e,i),new _i({map:this.tex,transparent:!0,depthTest:!r.top,depthWrite:!1,fog:!1})),this.m.renderOrder=r.top?50:20,this.m.visible=!1,t.G.scene.add(this.m),this.btns=[],this.hot=[-1,-1],this.render=null,this.dirty=!0,this.solid=r.solid!==!1,r.live&&t.panels.push(this)}paint(){this.dirty=!1,this.c.clearRect(0,0,this.cw,this.ch),this.btns=[],this.render&&this.render(this),this.tex.needsUpdate=!0}frame(t){let e=this.c,i=this.cw,n=this.ch;return e.fillStyle=oe.bg,e.strokeStyle=oe.line,e.lineWidth=4,e.beginPath(),e.roundRect(6,6,i-12,n-12,26),e.fill(),e.stroke(),e.lineWidth=1.5,e.beginPath(),e.roundRect(16,16,i-32,n-32,18),e.stroke(),t&&this.text(t,i/2,66,50,{f:Rn,a:"center",c:oe.hot}),this}text(t,e,i,n=30,r={}){let a=this.c;if(a.font=`${r.i?"italic ":""}${n}px ${r.f||fu}`,a.fillStyle=r.c||oe.ink,a.textAlign=r.a||"left",a.textBaseline="middle",!r.wrap)return a.fillText(t,e,i,r.max),i;let o="";for(let l of String(t).split(" "))o&&a.measureText(o+l).width>r.wrap&&(a.fillText(o,e,i),i+=n*1.22,o=""),o+=l+" ";return a.fillText(o,e,i),i+n*1.22}btn(t,e,i,n,r,a,o={}){let l=this.c,c=this.btns.length,h=this.hot.includes(c)&&!o.off;l.fillStyle=o.off?"#2a2030":h?"#8a5cab":o.on?oe.on:oe.btn,l.beginPath(),l.roundRect(e,i,n,r,14),l.fill(),l.strokeStyle=h||o.on?oe.hot:"#6f5284",l.lineWidth=h||o.on?4:2,l.stroke(),this.text(t,e+n/2,i+r/2+2,o.z||Math.min(34,r*.46),{a:"center",c:o.off?"#7d6e85":oe.ink,max:n-16}),this.btns.push({x:e,y:i,w:n,h:r,fn:o.off?null:a})}bar(t,e,i,n,r,a,o="#0b0610"){let l=this.c;l.fillStyle=o,l.beginPath(),l.roundRect(t,e,i,n,n/2),l.fill(),r>0&&(l.fillStyle=a,l.beginPath(),l.roundRect(t+3,e+3,Math.max(n-6,(i-6)*Zt(r,0,1)),n-6,n/2-3),l.fill())}dispose(){this.m.removeFromParent(),this.tex.dispose(),this.m.material.dispose(),this.m.geometry.dispose();let t=this.ui.panels.indexOf(this);t>=0&&this.ui.panels.splice(t,1)}},gc=class{constructor(t){this.G=t,this.panels=[],this.modal=!1,this.tab="you",this.pad="",this.tip=null,this.lab=new Map,this.toasts=[],this.menu=new os(this,.78,.74,1e3,{live:1}),this.menu.render=e=>this.drawMenu(e),this.msg=new os(this,1.45,.4,1e3,{top:1}),this.msg.render=e=>this.drawMsg(e),this.boss=new os(this,2.6,.42,1100,{top:1}),this.boss.render=e=>this.drawBoss(e),this.wrist=new os(this,.13,.062,360,{}),this.wrist.render=e=>this.drawWrist(e),this.speech=new os(this,1.5,.5,1e3,{}),this.speech.render=e=>this.drawSpeech(e),this.shop=new os(this,1.1,.9,1100,{live:1}),this.shop.render=e=>this.drawShop(e),this.shopKind=null,this.rays=[0,1].map(()=>{let e=new pe().setFromPoints([O(),O(0,0,-1)]),i=new Jr(e,new lr({color:15975007,transparent:!0,opacity:.7}));return i.visible=!1,i.frustumCulled=!1,t.scene.add(i),i}),this.dot=new Rt(new ji(.007,8,6),new _i({color:16773312,depthTest:!1})),this.dot.renderOrder=60,this.dot.visible=!1,t.scene.add(this.dot),this.vig=new Rt(new Je(2,2),new Se({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{v:{value:0},r:{value:0},k:{value:0}},vertexShader:"varying vec2 u; void main(){ u=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"uniform float v,r,k; varying vec2 u; void main(){ float d=length(u); float a=smoothstep(1.-v*.72,1.02-v*.4,d)*step(.001,v); float q=smoothstep(.15,.9,d)*r; vec3 c=mix(vec3(0.),vec3(.45,.0,.06),q/(a+q+.001)*(1.-k)); gl_FragColor=vec4(c,max(k,max(a,q*.8))); }"})),this.vig.position.z=-.4,this.vig.scale.setScalar(.75),this.vig.renderOrder=100,this.vig.frustumCulled=!1,t.camera.add(this.vig),this.kf=0,this.kt=0}label(t,e){let i=t+e,n=this.lab.get(i);if(!n){let a=document.createElement("canvas");a.width=128,a.height=64;let o=a.getContext("2d");o.font=`50px ${fu}`,o.textAlign="center",o.textBaseline="middle",o.lineWidth=8,o.strokeStyle="#1b1124",o.strokeText(t,64,34),o.fillStyle="#ffe9b0",o.fillText(t,64,34);let l=new jn(a);l.colorSpace=He,n=new _i({map:l,transparent:!0,depthWrite:!1}),this.lab.set(i,n)}let r=new Rt(qy,n);return r.scale.set(e*2,e,1),r}hint(t,e=4){this.ht=t,this.hT=e,this.msg.dirty=!0}say(t,e=3.6){this.sayT=t,this.sT=e,this.msg.dirty=!0}toast(t){this.toasts.push({t,s:3.5}),this.toasts.length>3&&this.toasts.shift(),this.msg.dirty=!0}drawMsg(t){let e=40,i=t.c,n=(r,a,o,l)=>{i.font=`${l?"italic ":""}${a}px ${fu}`;let c=[],h="";for(let u of r.split(" "))h&&i.measureText(h+u).width>900&&(c.push(h),h=""),h+=u+" ";c.push(h);for(let u of c){let d=i.measureText(u).width+50;i.fillStyle="#140c1cc0",i.beginPath(),i.roundRect(500-d/2,e-a*.62,d,a*1.2,16),i.fill(),t.text(u,500,e,a,{a:"center",c:o,i:l}),e+=a*1.28}};this.sT>0&&n(this.sayT,44,oe.ink,1),this.hT>0&&n(this.ht,38,oe.hot);for(let r of this.toasts)n(r.t,32,"#9fe3d0")}drawWrist(t){let{G:e}=this,i=e.player,n=t.c;n.fillStyle="#1b1124e0",n.beginPath(),n.roundRect(2,2,356,168,26),n.fill(),t.bar(20,24,320,46,i.hp/i.maxHp,i.hp/i.maxHp<.3?"#ff4a5e":"#d8485e"),t.text(`${Math.ceil(i.hp)}`,180,49,36,{a:"center"}),t.text(`${e.save.hopes} Hopes`,180,118,44,{a:"center",c:oe.hot})}drawBoss(t){let e=this.bossE;if(!e)return;t.c.shadowColor="#000",t.c.shadowBlur=12,t.text(e.def.name,550,40,60,{a:"center",f:Rn}),t.text(e.def.name,550,40,60,{a:"center",f:Rn}),e.def.title&&t.text(e.def.title,550,88,32,{a:"center",i:1,c:oe.ink}),t.c.shadowBlur=0,t.bar(100,112,900,34,e.hp/e.maxHp,e.state==="open"?"#f3c25f":"#c9354f");let i=t.c;i.fillStyle="#ffffffaa",e.def.phases.forEach(n=>{n.until&&i.fillRect(100+900*n.until,112,3,34)})}speak(t,e,i,n){this.sp={who:t,text:i,s:n||2.2+i.length*.055},this.speechPos=e,this.speech.dirty=!0,this.speech.m.visible=!0,this.babble=0,this.spT=0}drawSpeech(t){if(!this.sp)return;let e=t.c;e.fillStyle="#1b1124ee",e.strokeStyle=oe.line,e.lineWidth=4,e.beginPath(),e.roundRect(8,8,984,317,34),e.fill(),e.stroke(),t.text(this.sp.who,50,56,40,{f:Rn,c:oe.hot}),t.text(this.sp.text,50,118,44,{wrap:890})}openMenu(t){this.menu.m.visible=!0,this.menu.dirty=!0,this.pack=t,this.tip=null}closeMenu(){this.menu.m.visible=!1}drawMenu(t){let{G:e}=this,i=e.save,n=[["you","You"],["quest","Tasks"],["group","Group"],["set","Settings"],["save","Save"]];t.frame(),n.forEach(([o,l],c)=>t.btn(l,34+c*188,34,178,62,()=>{this.tab=o},{on:this.tab===o}));let r=140,a=50;if(this.tab==="you"){t.text(i.name,a,r,48,{f:Rn,c:oe.hot}),t.text(`${i.hopes} Hopes`,950,r,48,{a:"right",c:oe.hot}),r+=58,t.bar(a,r-16,560,34,e.player.hp/e.player.maxHp,"#d8485e"),t.text(`${Math.ceil(e.player.hp)} / ${e.player.maxHp}`,630,r,32),r+=56;let o={breath:"Second Breath - jump again in the air",stride:"Long Stride - run and dash further",riposte:"Riposte - your dash strikes",wind:"Second Wind - once per area, rise again",dawnlight:"Quickened - charge in half the time"};for(let h in o)i.abil[h]&&(r=t.text(o[h],a,r,28,{c:oe.dim})+38);r=Math.max(r,390),t.c.strokeStyle="#6f5284",t.c.beginPath(),t.c.moveTo(50,r-20),t.c.lineTo(950,r-20),t.c.stroke(),r+=20;let l=this.tip;if(l){if(t.text(l.t,a,r,42,{f:Rn,c:oe.hot}),r=t.text(l.d,a,r+50,31,{wrap:900}),l.w){let h=_e[l.w],u=i.weapons[l.w]?.lv||0;t.text(`Harm ${Math.round(ec(l.w,u))}   Upgrade ${u}/5   ${h.heavy?"Heavy":h.handling>80?"Quick":"Balanced"}`,a,r+8,30,{c:oe.dim}),t.text(ap[h.ab],a,r+50,30,{c:"#9fe3d0"})}}else t.text("Reach into the pack and grip something. Let go to put it back.",a,r,32,{wrap:900,c:oe.dim,i:1});let c=i.looks;t.text("Face",a,890,32),c.forEach((h,u)=>{let d=ln.find(f=>f.id===h);t.btn(d.name.replace(" Mask",""),130+u%6*138,864-(c.length>6&&u<6?58:0),130,52,()=>{i.look=h,e.player.setLook(d),e.net?.hello()},{on:i.look===h,z:24})})}else if(this.tab==="quest"){for(let o of e.quests.list())if(t.text(o.t,a,r,38,{f:Rn,c:o.done?"#8f7f95":oe.hot}),r=t.text(o.d,a,r+44,29,{wrap:900,c:o.done?"#8f7f95":oe.ink})+24,r>860)break}else this.tab==="group"?this.drawGroup(t,a,r):this.tab==="set"?this.drawSettings(t,a,r):(t.text(`Slot ${e.slot+1}   ${i.name}`,a,r,42,{f:Rn,c:oe.hot}),t.text(`Resting place: ${e.regionName(i.cp.r)}`,a,r+60,32),t.text(i.saved?`Last saved ${new Date(i.saved).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}`:"Not saved yet",a,r+104,32,{c:oe.dim}),t.btn("Save now",a,330,430,90,()=>{e.saveNow(!0)}),t.btn("Save and leave",520,330,430,90,()=>e.quit()),t.btn("Return to the village",a,450,430,90,()=>{e.travel("village")},{off:e.inBossFight()}),t.btn("Return to last light",520,450,430,90,()=>e.respawn(!0),{off:e.inBossFight()}),t.text("The game also saves by itself when you defeat a boss, reach a light, open a chest, or buy something. Your save lives on this headset and belongs only to you.",a,610,30,{wrap:900,c:oe.dim}))}drawGroup(t,e,i){let{G:n}=this,r=n.net;if(!r||r.state==="off"){t.text("Travel with up to seven others",e,i,40,{f:Rn,c:oe.hot}),i=t.text(r?.err||(r?.available?"Start a private group and share its six numbers, or enter a friend's.":"Groups need the game to be served by its own server. See the README."),e,i+52,30,{wrap:900,c:r?.err?"#ff9aa8":oe.ink}),t.btn("Start a private group",e,280,900,86,()=>r.host(),{off:!r?.available}),t.text(this.pad.padEnd(6,"-").split("").join(" "),500,430,72,{a:"center",c:oe.hot}),"123456789<0>".split("").forEach((o,l)=>t.btn(o==="<"?"Erase":o===">"?"Join":o,200+l%3*205,490+Math.floor(l/3)*104,190,92,()=>{o==="<"?this.pad=this.pad.slice(0,-1):o===">"?r.join(this.pad):this.pad.length<6&&(this.pad+=o)},{off:o===">"&&(this.pad.length<6||!r?.available)}));return}t.text(r.state==="on"?`Group ${r.code.slice(0,3)} ${r.code.slice(3)}`:"Reaching out...",e,i,50,{f:Rn,c:oe.hot}),t.text("Friends enter these numbers to join.",e,i+50,29,{c:oe.dim}),i+=104;let a=[{name:n.save.name+" (you)",region:n.region?.id,hp:n.player.hp/n.player.maxHp,me:1},...r.peers.values()];for(let o of a)t.text(o.name||"...",e,i,34),t.text(n.regionName(o.region),400,i,27,{c:oe.dim}),t.bar(690,i-12,130,24,o.hp??1,"#d8485e"),o.me||t.btn(o.region===n.region?.id?"Go to":"Follow",835,i-25,120,50,()=>r.goTo(o),{z:25,off:n.inBossFight()}),i+=58;t.btn(r.micOn?"Voice: on":"Voice: off",e,800,430,82,()=>r.toggleMic(),{on:r.micOn}),t.btn("Leave group",520,800,430,82,()=>r.leave()),t.text(r.voiceErr||`${a.length} of 8. The world grows stranger with company.`,e,770,27,{c:oe.dim})}drawSettings(t,e,i){let{G:n}=this,r=n.settings,a=(h,u,d,f)=>{t.text(h,e,i+24,32),t.btn("-",560,i,70,50,d),t.text(u,755,i+26,30,{a:"center",max:240}),t.btn("+",880,i,70,50,f),i+=62},o=(h,u,d,f)=>a(h,r[u]?d:f,()=>{r[u]=!r[u]},()=>{r[u]=!r[u]}),l=(h,u,d,f,p,y)=>a(h,y?y(r[u]):Math.round(r[u]*100)+"%",()=>{r[u]=Math.max(f,+(r[u]-d).toFixed(2))},()=>{r[u]=Math.min(p,+(r[u]+d).toFixed(2))}),c=h=>Math.round(h*100)+"%";a("Turning",r.turn==="snap"?`Snap ${r.snap}\xB0`:"Smooth",()=>{r.turn==="smooth"?(r.turn="snap",r.snap=45):r.snap=r.snap===45?30:45},()=>{r.turn=r.turn==="snap"?"smooth":"snap"}),l("Comfort vignette","vignette",.2,0,1),l("Arm-swing strength","armGain",.1,.6,1.8),a("Run toward",r.dir==="head"?"Where you look":"Where hands point",()=>{r.dir=r.dir==="head"?"hands":"head"},()=>{r.dir=r.dir==="head"?"hands":"head"}),o("Thumbstick walking","stick","On","Off"),o("Grip","stickyGrip","Press to toggle","Hold to hold"),o("Sword hand","lefty","Left","Right"),l("Blade tilt","blade",10,-20,50,h=>h+"\xB0"),l("Seated height boost","seated",.1,0,.6,h=>"+"+Math.round(h*100)+" cm"),l("Music","music",.1,0,1,c),l("Effects","sfx",.1,0,1,c),l("Overall","master",.1,0,1,c)}openShop(t,e,i){this.shopKind=t,this.shop.m.position.copy(e);let n=this.G.player.head;this.shop.m.rotation.set(0,Math.atan2(n.x-e.x,n.z-e.z),0),this.shop.m.visible=!0,this.shop.dirty=!0}drawShop(t){let{G:e}=this,i=e.save;t.frame("Harrow's Forge"),t.text(`${i.hopes} Hopes    ${e.count("shard")} Shards    ${e.count("ember")} Embers`,550,122,34,{a:"center",c:oe.dim});let n=160,r=Object.keys(i.weapons).filter(l=>l!=="light");this.pg=Math.min(this.pg||0,Math.floor((r.length-1)/6));for(let l of r.slice(this.pg*6,this.pg*6+6)){let c=i.weapons[l].lv,h=ic(c),u=c>=5;if(t.text(_e[l].name,50,n+32,34),t.text("\u25C6".repeat(c)+"\u25C7".repeat(5-c),420,n+32,28,{c:oe.hot}),u)t.text("Finished",815,n+32,30,{a:"center",c:oe.dim});else{let d=i.hopes>=h.hopes&&e.count("shard")>=h.shard&&e.count("ember")>=h.ember;t.btn(`${h.hopes} Hopes, ${h.shard} Shards${h.ember?`, ${h.ember} Ember`:""}`,580,n,470,62,()=>e.upgrade(l),{off:!d,z:27})}n+=74}r.length>6&&t.btn("More weapons",50,612,240,56,()=>{this.pg=(this.pg+1)%Math.ceil(r.length/6)},{z:26}),n=690;let a=120+(i.bought.hp||0)*110,o=90+(i.bought.pack||0)*120;t.btn(`Stronger heart: health +10  (${a})`,50,n,490,70,()=>e.buy("hp",a),{off:i.hopes<a||(i.bought.hp||0)>=6,z:28}),t.btn(`Deeper pack: 4 pockets  (${o})`,560,n,490,70,()=>e.buy("pack",o),{off:i.hopes<o||i.cap>=20,z:28}),t.btn("Dew Flask  (15)",50,n+84,320,66,()=>e.buy("dew",15),{off:i.hopes<15,z:28}),t.btn("Blink Bomb  (25)",390,n+84,320,66,()=>e.buy("bomb",25),{off:i.hopes<25,z:28}),t.btn("Lidded Charm  (30)",730,n+84,320,66,()=>e.buy("ward",30),{off:i.hopes<30,z:28})}fade(t){this.kt=t}flashBlack(t){this.kf=1}update(t){let{G:e}=this,i=e.player,n=e.input;this.modal=!1;let r=n.xr||n.fixed,a=this.menu.m;if(a.visible&&this.pack){let m=this.pack.yaw;a.position.copy(this.pack.g.position).add(Wn.set(Math.cos(m)*.74,.12,-Math.sin(m)*.74)).add(Sp.set(Math.sin(m)*.12,0,Math.cos(m)*.12)),a.rotation.set(-.1,m-.92,0,"YXZ"),this.mt=(this.mt||0)-t,(this.mt<0||this.menuDirty)&&(this.menuDirty=!1,this.mt=1,this.menu.dirty=!0)}this.shop.m.visible&&this.shop.m.position.distanceTo(i.head)>4&&(this.shop.m.visible=!1),this.dot.visible=!1,n.hands.forEach((m,x)=>{let v=null;for(let M of this.panels){if(!M.m.visible)continue;M.m.updateMatrixWorld();let w=Xy.copy(M.m.matrixWorld).invert(),g=Wn.copy(m.rayO).applyMatrix4(w),b=Sp.copy(m.rayD).transformDirection(w),C=-1,R,P=9,U=!1,D=Yy.copy(m.pos).addScaledVector(m.rayD,.06).applyMatrix4(w);if(r&&Math.abs(D.z)<.06&&Math.abs(D.x)<M.w/2&&Math.abs(D.y)<M.h/2)C=D.x/M.w+.5,R=.5-D.y/M.h,P=0,U=D.z<.012;else if(b.z<-.05&&g.z>0){let F=-g.z/b.z,W=g.x+b.x*F,$=g.y+b.y*F;F<4&&Math.abs(W)<M.w/2&&Math.abs($)<M.h/2&&(C=W/M.w+.5,R=.5-$/M.h,P=F)}C>=0&&(!v||P<v.dist)&&(v={p:M,u:C,v:R,dist:P,poke:U})}let E=e.pack.hover(m)>=0;m.uiHot=!!v&&!E,(v||e.pack.open)&&(this.modal=!0);let _=this.rays[x];_.visible=r&&!!v&&v.dist>0&&m.uiHot,_.visible&&(_.position.copy(m.rayO),_.quaternion.setFromUnitVectors($y,m.rayD),_.scale.z=v.dist);for(let M of this.panels){let w=M.hot[x],g=-1;if(v?.p===M&&m.uiHot){let C=v.u*M.cw,R=v.v*M.ch;g=M.btns.findIndex(P=>C>=P.x&&C<=P.x+P.w&&R>=P.y&&R<=P.y+P.h),v.dist>0&&(this.dot.visible=!0,this.dot.position.copy(m.rayO).addScaledVector(m.rayD,v.dist-.004))}g!==w&&(M.hot[x]=g,M.dirty=!0,g>=0&&m.pulse(.12,12));let b=g>=0&&(v.dist>0&&m.trigDown||v.poke&&!m.poked);if(v?.p===M&&(m.poked=v.poke),b){m.trigDown=!1;let C=M.btns[g];C.fn?(e.au.play("click"),m.pulse(.5,30),C.fn(),e.applySettings()):e.au.play("deny"),M.dirty=!0}}});let o=this.sT>0||this.hT>0||this.toasts.length;for(let m of["sT","hT"])this[m]>0&&(this[m]-=t)<=0&&(this.msg.dirty=!0);for(let m=this.toasts.length-1;m>=0;m--)(this.toasts[m].s-=t)<=0&&(this.toasts.splice(m,1),this.msg.dirty=!0);this.msg.m.visible=!!o;let l=i.fwd,c=(m,x,v,E)=>{Wn.copy(i.head).addScaledVector(l,x),Wn.y+=v,m.position.distanceTo(Wn)>x*2&&m.position.copy(Wn),m.position.lerp(Wn,1-Math.exp(-E*t)),m.lookAt(i.head)};this.msg.m.scale.setScalar(r?1:1.35),c(this.msg.m,1.7,r?-.45:-.62,5);let h=this.bossE;if(h&&!h.dead&&!e.enemies.has(h.id)&&(this.bossE=null),this.boss.m.visible=!!this.bossE,h){let m=Math.round(h.hp)+h.state;m!==this.bu&&(this.bu=m,this.boss.dirty=!0),c(this.boss.m,4.4,1.5,3),h.dead&&h.st>2&&(this.bossE=null)}let u=`${Math.ceil(i.hp)}|${e.save?.hopes}|${i.maxHp}`;u!==this.wu&&e.save&&(this.wu=u,this.wrist.dirty=!0);let d=n.L;this.wrist.m.visible=r&&d.tracked&&e.playing,this.wrist.m.visible&&(this.wrist.m.position.copy(Wn.set(-.052,0,.1).applyQuaternion(d.quat).add(d.pos)),this.wrist.m.quaternion.copy(d.quat).multiply(Zy)),this.sp&&(this.spT+=t,this.speech.m.position.copy(this.speechPos),this.speech.m.lookAt(Wn.copy(i.head)),this.babble-=t,this.babble<0&&this.spT<this.sp.text.length*.045&&(this.babble=.09+Math.random()*.07,e.au.play("talk",this.speechPos,this.sp.pitch||1)),this.spT>this.sp.s&&(this.sp=null,this.speech.m.visible=!1,e.nextLine?.()));for(let m of[this.menu,this.msg,this.boss,this.wrist,this.speech,this.shop])m.m.visible&&m.dirty&&m.paint();let f=e.settings,p=this.vig.material.uniforms,y=i.dead?0:Zt((i.speed-2)/6,0,1)*f.vignette*(r?.75:0);p.v.value=he(p.v.value,y,6,t),i.redT=Math.max(0,(i.redT||0)-t),p.r.value=he(p.r.value,i.redT>0?.8:i.hp/i.maxHp<.3&&e.playing?.3+.1*Math.sin(e.time*4):0,8,t),p.k.value=he(p.k.value,this.kt,7,t),this.vig.visible=p.v.value>.01||p.r.value>.01||p.k.value>.01}},qy=new Je(1,1),Xy=new ie,Yy=O(),$y=O(0,0,-1),Zy=new Qt().setFromEuler(new qe(0,-Math.PI/2,0)).multiply(new Qt().setFromEuler(new qe(0,0,-Math.PI/2)));var Tp=-999,pu=40,wr=8,Dw=O(),Nw=O(),Ky=O(),xc=class{constructor(t,e){this.G=t,this.spec=e,this.id=e.id,this.name=e.name,this.g=new ce,t.scene.add(this.g),this.size=e.size||260,this.S=e.S||2,this.cols=[],this.dyn=[],this.hash=new Map,this.cells=new Map,this.things=[],this.ups=[],this.lights=[],this.pickups=[],this.disp=[],this.killY=e.killY??(e.void?-14:-30),this.shared={e:{},s:{},z:{}},this.R=ba(e.seed||1),this.water=e.water,this.t=0,this.activeBoss=null,this.veils=[],this.fabs=new Map,this.path=e.path.map(n=>({x:n[0],z:n[1],y:n[2]??0,w:n[3]??5})),this.segs=[];let i=n=>{for(let r=0;r<n.length-1;r++)this.segs.push([n[r],n[r+1]]);n.length===1&&this.segs.push([n[0],n[0]])};i(this.path);for(let n of e.branches||[])i(n.map(r=>({x:r[0],z:r[1],y:r[2]??0,w:r[3]??4})));e.void||this.terrain(),e.build(this),this.features(),this.flush()}near(t,e){let i=1e9,n=0,r=5;for(let[a,o]of this.segs){let l=o.x-a.x,c=o.z-a.z,h=l*l+c*c,u=h?Zt(((t-a.x)*l+(e-a.z)*c)/h,0,1):0,d=gi(a.w,o.w,u),f=Math.hypot(t-a.x-l*u,e-a.z-c*u)-d;f<i&&(i=f,n=gi(a.y,o.y,u),r=d)}return this._y=n,this._w=r,i}terrain(){let{spec:t,S:e}=this,i=this.n=Math.round(this.size/e)+1,n=this.H=new Float32Array(i*i),r=this.D=new Float32Array(i*i),a=this.size/2,o=t.hills||{},l=o.amp??6,c=o.w??16,h=o.bump??.35;for(let p=0;p<i;p++)for(let y=0;y<i;y++){let m=y*e-a,x=p*e-a,v=this.near(m,x),E=_a(0,c,v),_=this._y+E*(l*(.45+Yf(m*.045+9,x*.045))+Math.max(0,v-c)*(o.slope??.12))+(Mn(m*.22,x*.22)-.5)*h*Math.min(1,.35+Math.max(0,v)*.2);t.shape&&(_=t.shape(m,x,_,v,this._y)),n[p*i+y]=_,r[p*i+y]=v}let u=t.far??34,d=Math.round(pu/e),f=new Pt;for(let p=0;p<i-1;p+=d)for(let y=0;y<i-1;y+=d){let m=[],x=[],v=[],E=[],_=new Map,M=(g,b)=>{let C=b*i+g,R=_.get(C);if(R===void 0){R=m.length/3,_.set(C,R);let P=g*e-a,U=b*e-a,D=n[C];m.push(P,D,U);let F=(n[b*i+Math.min(i-1,g+1)]-n[b*i+Math.max(0,g-1)])/(2*e),W=(n[Math.min(i-1,b+1)*i+g]-n[Math.max(0,b-1)*i+g])/(2*e),$=1/Math.hypot(F,1,W);x.push(-F*$*127,$*127,-W*$*127,0);let V=Mn(P*.5,U*.5),j=t.ground(P,U,r[C],D,$,V);f.setHex(j,ws);let X=.84+V*.32;v.push(Math.min(255,f.r*255*X),Math.min(255,f.g*255*X),Math.min(255,f.b*255*X),0)}return R};for(let g=p;g<Math.min(p+d,i-1);g++)for(let b=y;b<Math.min(y+d,i-1);b++){if(Math.min(r[g*i+b],r[g*i+b+1],r[(g+1)*i+b])>u)continue;let C=M(b,g),R=M(b+1,g),P=M(b,g+1),U=M(b+1,g+1);E.push(C,P,R,R,P,U)}if(!E.length)continue;let w=new pe;w.setAttribute("position",new Vt(m,3)),w.setAttribute("normal",new Le(new Int8Array(x),4,!0)),w.setAttribute("aCol",new Le(new Uint8Array(v),4,!0)),w.setIndex(E),w.computeBoundingSphere(),this.g.add(new Rt(w,an)),this.disp.push(w)}}height(t,e){if(!this.H)return Tp;let{n:i,S:n,H:r}=this,a=this.size/2,o=Zt((t+a)/n,0,i-1.001),l=Zt((e+a)/n,0,i-1.001),c=o|0,h=l|0,u=o-c,d=l-h,f=h*i+c;return u+d<=1?r[f]+(r[f+1]-r[f])*u+(r[f+i]-r[f])*d:r[f+i+1]+(r[f+i]-r[f+i+1])*(1-u)+(r[f+1]-r[f+i+1])*(1-d)}cyl(t,e,i,n,r,a={}){return this.addCol({c:1,x:t,z:e,y0:i,y1:n,r,R:r,...a})}box(t,e,i,n,r,a,o=0,l={}){return this.addCol({x:t,z:i,y0:e-r,y1:e+r,hx:n,hz:a,cs:Math.cos(o),sn:Math.sin(o),R:Math.hypot(n,a),...l})}addCol(t){if(t.dyn)return this.dyn.push(t),t;for(let e=Math.floor((t.x-t.R-1)/wr);e<=Math.floor((t.x+t.R+1)/wr);e++)for(let i=Math.floor((t.z-t.R-1)/wr);i<=Math.floor((t.z+t.R+1)/wr);i++){let n=e*4096+i,r=this.hash.get(n);r||this.hash.set(n,r=[]),r.push(t)}return t}*at(t,e){let i=this.hash.get(Math.floor(t/wr)*4096+Math.floor(e/wr));i&&(yield*i),yield*this.dyn}side(t,e,i){let n=e-t.x,r=i-t.z;if(t.c){let f=Math.hypot(n,r)||1e-4;return ls.x=n/f,ls.z=r/f,f-t.r}let a=n*t.cs-r*t.sn,o=n*t.sn+r*t.cs,l=Math.abs(a)-t.hx,c=Math.abs(o)-t.hz,h=0,u=0,d;return l>0&&c>0?(d=Math.hypot(l,c),h=l/d*Math.sign(a),u=c/d*Math.sign(o)):l>c?(d=l,h=Math.sign(a)||1):(d=c,u=Math.sign(o)||1),ls.x=h*t.cs+u*t.sn,ls.z=-h*t.sn+u*t.cs,d}ground(t,e,i=1e9){let n=this.height(t,e);for(let r of this.at(t,e))!r.off&&r.y1>n&&r.y1<=i+.05&&!r.notop&&this.side(r,t,e)<.12&&(n=r.y1);return n}isPlatform(t,e,i){for(let n of this.at(t,e))if(!n.off&&Math.abs(n.y1-i)<.25&&!n.floor&&this.side(n,t,e)<.15)return!0;return!1}collide(t,e,i,n){let r=!1;for(let a of this.at(t.x,t.z)){if(a.off||t.y+i>a.y1||t.y+n<a.y0)continue;let o=this.side(a,t.x,t.z);o<e&&(t.x+=ls.x*(e-o),t.z+=ls.z*(e-o),r=!0)}return r}probe(t,e,i){let n=-9,r=this.height(t.x,t.z);if(r>Tp){let a=r-t.y+e;a>n&&(n=a,i.n.set(this.height(t.x-.4,t.z)-this.height(t.x+.4,t.z),.8,this.height(t.x,t.z-.4)-this.height(t.x,t.z+.4)).normalize())}for(let a of this.at(t.x,t.z)){if(a.off||a.soft)continue;let o=this.side(a,t.x,t.z),l=t.y-a.y1,c=a.y0-t.y;if(o>e||l>e||c>e)continue;let h=e-o,u=e-l,d=e-c,f=Math.min(h,u,d);f>n&&(n=f,f===u&&!a.notop?i.n.set(0,1,0):f===d?i.n.set(0,-1,0):i.n.set(ls.x,0,ls.z))}return i.d=n,n>0}solid(t,e=0){if(this.height(t.x,t.z)>t.y-e)return!0;for(let i of this.at(t.x,t.z))if(!i.off&&!i.soft&&t.y>i.y0-e&&t.y<i.y1+e&&this.side(i,t.x,t.z)<e)return!0;return!1}fab(t,e,i=3){let n=Math.floor(this.R()*i),r=t+n,a=this.fabs.get(r);return a||(a=new Vn,e(a,n,ba(n*77+t.length*13)),this.fabs.set(r,a)),a}cell(t,e){let i=Math.floor(t/pu)+","+Math.floor(e/pu),n=this.cells.get(i);return n||this.cells.set(i,n=new Vn),n}put(t,e,i,n,r={}){let a=r.s||1;this.cell(e,n).merge(t,Gn([e,i,n],[r.rx||0,r.ry||0,r.rz||0],a),r.tint),r.r&&this.cyl(e,n,i-1,i+(r.h||4)*(typeof a=="number"?a:a[1]),r.r*(typeof a=="number"?a:a[0]),r.col)}draw(t,e,i,n,r){let a=new Vn;r(a),this.cell(t,i).merge(a,Gn([t,e,i],[0,n,0],1))}scatter(t,e,i,n){let r=this.size/2-4;for(let a=0,o=0;a<t&&o<t*30;o++){let l=(this.R()*2-1)*r,c=(this.R()*2-1)*r,h=this.near(l,c);h<e||h>i||n(l,this.height(l,c),c,h,this.R)!==!1&&a++}}along(t,e,i=this.path){let n=0,r=0;for(let a=0;a<i.length-1;a++){let o=i[a],l=i[a+1],c=Math.hypot(l.x-o.x,l.z-o.z),h=Math.atan2(l.x-o.x,l.z-o.z);for(;n<c;n+=t){let u=n/c;e(gi(o.x,l.x,u),gi(o.y,l.y,u),gi(o.z,l.z,u),h,gi(o.w,l.w,u),r++,a)}n-=c}}grass(t,e,i,n,r=.09,a=24){let o=new Map;this.scatter(t,e,i,(u,d,f)=>{let p=Math.floor(u/a)+","+Math.floor(f/a),y=o.get(p);y||o.set(p,y=[]),y.push(Gn([u,d-.03,f],[0,this.R()*6.28,0],.7+this.R()*.8))});let l=new Vn;n(l);let c=l.build();this.disp.push(c);let h=this.gm=Tn({double:!0,sway:r});for(let u of o.values()){let d=new Ss(c,h,u.length);u.forEach((f,p)=>d.setMatrixAt(p,f)),d.computeBoundingSphere(),this.g.add(d)}}flush(){for(let t of this.cells.values()){if(!t.p.length)continue;let e=t.mesh(Jl);this.g.add(e),this.disp.push(e.geometry),this.tris=(this.tris||0)+t.tris}if(this.cells.clear(),this.fabs.clear(),this.water!==void 0){let t=new Rt(new Je(this.size,this.size).rotateX(-Math.PI/2),jy());t.position.y=this.water,t.renderOrder=2,this.g.add(t)}}mesh(t,e,i,n,r={}){let a=new Rt(r.key?hi(r.key,t):(()=>{let o=new Vn;t(o);let l=o.build();return this.disp.push(l),l})(),r.mat||Jl);return a.position.set(e,i,n),r.ry&&(a.rotation.y=r.ry),this.g.add(a),a}lamp(t,e,i,n,r=9,a=1.2){this.lights.push({p:O(t,e,i),color:n,radius:r,power:a,f:ot(9)})}floaty(t,e=.3,i=.5,n=.1){let r=t.position.y,a=ot(6);this.ups.push(o=>{t.position.y=r+Math.sin(this.t*i+a)*e,t.rotation.y+=o*n})}pt(t){return typeof t=="number"?this.path[t]:{x:t[0],z:t[1],y:this.height(t[0],t[1])}}features(){let t=this.spec,e=this.G.save;if(this.enc=(t.enc||[]).map(i=>{let n=this.pt(i.at),r={...i,x:n.x,z:n.z,y:this.ground(n.x,n.z),r:i.r||9,wave:0,live:new Set};return i.mini&&e.minis[i.mini]&&(this.shared.e[i.id]=2),r}),t.boss){let i=this.pt(t.boss.at);this.bossEnc={...t.boss,id:"boss",x:i.x,z:i.z,y:this.ground(i.x,i.z),boss:t.boss.type,live:new Set},this.enc.push(this.bossEnc),t.boss.auto||this.sigil(this.bossEnc),e.bosses[t.boss.type]&&(this.shared.done=!0)}(t.cps||[]).forEach((i,n)=>this.checkpoint(n,...i)),(t.chests||[]).forEach(i=>this.chest(i)),(t.gates||[]).forEach(i=>this.gate(i)),(t.portals||[]).forEach(i=>this.portal(i)),(t.seals||[]).forEach(i=>this.seals(i)),(t.gaze||[]).forEach(i=>this.gaze(i)),(t.finds||[]).forEach(i=>this.find(i)),this._l={e:{...this.shared.e},z:{}}}thing(t){return this.things.push(t),t}interact(t){let e=null,i=9;for(let n of this.things){if(n.off||!n.use)continue;let r=n.pos.distanceTo(t.pos),a=(n.r||.4)+(t.desk?1.7:0);r<a&&r<i&&(i=r,e=n)}return e?(t.pulse(.5,50),e.use(t),!0):!1}dropItem(t,e){let i=ui(e.id);i.position.copy(t),this.g.add(i),this.pickups.push({m:i,entry:e,y:this.ground(t.x,t.z,t.y+1)+.9,t:0})}grab(t){for(let e=0;e<this.pickups.length;e++){let i=this.pickups[e];if(i.m.position.distanceTo(t.pos)<.3)return i.m.removeFromParent(),this.pickups.splice(e,1),this.G.player.give(t,i.entry),!0}for(let e of this.things)if(e.grab&&!e.off&&e.pos.distanceTo(t.pos)<(e.r||.35))return e.grab(t),!0;return!1}tryKey(t){for(let e of this.things)if(e.key&&!e.off&&e.pos.distanceTo(t.pos)<.55){this.G.player.drop(t),e.key();return}}checkpoint(t,e,i){let n=this.ground(e,i),r=this.G.save,a=this.mesh(u=>{u.cyl(.07,.12,1.5,3813444,{p:[0,.75,0],n:6}),u.tor(.2,.03,13148240,{p:[0,1.72,0],n:12});for(let d=0;d<4;d++){let f=d*1.57;u.tube([[Math.cos(f)*.1,.1,Math.sin(f)*.1],[Math.cos(f)*.35,.06,Math.sin(f)*.35],[Math.cos(f)*.45,.2,Math.sin(f)*.45]],.035,.01,3813444,{n:4})}},e,n,i,{key:"cp"});this.cyl(e,i,n,n+1.9,.15);let o=Tn({double:!0}),l=this.mesh(u=>u.eye(.17,{iris:16762976,glow:.9,sg:.15}),e,n+1.72,i,{key:"cpeye",mat:o});l.scale.y=.08;let c=!1,h={p:O(e,n+1.8,i),color:16760944,radius:9,power:0,f:ot(9)};this.lights.push(h),this.cp=this.cp||[],this.cp[t]={x:e,z:i,y:n},this.ups.push(u=>{let d=Math.hypot(this.G.player.feet.x-e,this.G.player.feet.z-i);if(!c&&d<3.6&&this.G.playing&&!this.G.player.dead){c=!0;let f=r.cp.r===this.id&&r.cp.i===t;r.cp={r:this.id,i:t},this.G.player.heal(999,!0),this.G.au.play("checkpoint"),f||this.G.toast("A light opens. Saved."),this.G.autosave("checkpoint")}l.scale.y=he(l.scale.y,c?1:.08,5,u),h.power=he(h.power,c?1.7:.25,3,u),l.lookAt(this.G.player.head),o.uniforms.uGlow.value=c?1:.2})}chest(t){let[e,i]=t.at,n=t.y??this.ground(e,i),r=this.id+":"+t.id,a=this.G.save,o=t.big?1.25:1,l=this.mesh(p=>{p.box(.86,.46,.56,5913146,{p:[0,.23,0]});for(let y of[-.3,.3])p.box(.08,.48,.6,10126416,{p:[y,.24,0]});for(let y=0;y<9;y++)p.cone(.03,.09,15787728,{p:[-.36+y*.09,.5,.25],n:4})},e,n,i,{key:"chest",ry:t.ry||0}),c=new ce;c.position.set(0,.47,-.27),l.add(c);let h=new Rt(hi("lid2",p=>{p.cyl(.29,.29,.86,6964806,{p:[0,0,.28],r:[0,0,1.57],n:10});for(let y of[-.3,.3])p.cyl(.305,.305,.08,10126416,{p:[y,0,.28],r:[0,0,1.57],n:10});p.eye(.075,{p:[0,.06,.56],iris:14721072,lid:6964806});for(let y=0;y<9;y++)p.cone(.03,.09,15787728,{p:[-.36+y*.09,0,.53],r:[Math.PI,0,0],n:4})}),Jl);c.add(h),l.scale.setScalar(o),this.box(e,n+.4*o,i,.43*o,.4*o,.3*o,t.ry||0);let u=!!a.chests[r];u&&(h.rotation.x=-1.9),c.rotation.x=u?-1.9:0,h.rotation.x=0;let d=this.thing({pos:O(e,n+.55,i),r:.65,off:u,use:()=>{if(t.locked&&!d.un){if(this.G.input.xr||this.G.input.fixed||!this.G.takeItem("key")){this.G.hint(this.G.count("key")?"Locked. Open your pack, take the Toothed Key, and hold it to the chest.":"Locked. It wants a tooth."),this.G.au.play("deny"),this.G.tut("locked");return}d.un=!0}f()},key:t.locked?()=>{d.un=!0,f()}:null}),f=()=>{d.off=!0,u=!0,a.chests[r]=1,this.G.au.play("chest",d.pos),this.G.parts.burst(d.pos,16767120,26,3,.06,1,1),this.G.later(.35,()=>{this.G.loot(t.loot,d.pos),this.G.autosave("chest")}),t.tut&&this.G.tut("chest")};t.reveal&&(l.visible=!1,d.off=!0,this.reveals=this.reveals||{},this.reveals[t.reveal]=()=>{u||(l.visible=!0,d.off=!1,this.G.fx(d.pos,16767120,40))}),this.ups.push(p=>{c.rotation.x=he(c.rotation.x,u?-1.9:0,5,p)})}gate(t){let[e,i]=t.at,n=this.ground(e,i),r=t.w||4,a=5,o=t.ry||0;this.draw(e,n,i,o,u=>{for(let d of[-1,1])u.cyl(.35,.55,a+1,4866646,{p:[d*(r+.3),a/2,0],n:6,c2:6971510}),u.cone(.5,1.2,5918822,{p:[d*(r+.3),a+1.4,0],n:5}),u.eye(.3,{p:[d*(r+.3),a*.6,.42],iris:11553424,glow:.3});u.tube([[-r,a+.5,0],[-r*.4,a+1.5,.2],[r*.4,a+1.2,-.2],[r,a+.5,0]],.3,.3,4866646,{n:6})});for(let u of[-1,1])this.cyl(e+Math.cos(o)*u*(r+.3),i-Math.sin(o)*u*(r+.3),n-1,n+a,.55);let l=new Rt(new Je(r*2,a+.6,1,1),mu());l.position.set(e,n+(a+.6)/2-.1,i),l.rotation.y=o,this.g.add(l),this.disp.push(l.geometry);let c=this.box(e,n+4,i,r,5,.3,o,{dyn:1}),h=0;this.ups.push(u=>{let d=this.isOpen(t.need);d&&!c.off&&(c.off=!0,this.t>1.5&&(this.G.au.play("gate",l.position),t.say&&this.G.say(t.say))),h=he(h,d?0:1,2.5,u),l.material.uniforms.a.value=h,l.visible=h>.02})}isOpen(t){return t?Array.isArray(t)?t.every(e=>this.isOpen(e)):t.startsWith("tut")?this.G.save.tut>=+t.slice(3):this.shared.e[t]===2||!!this.shared.z[t]:!0}portal(t){let[e,i]=t.at,n=this.ground(e,i),r=t.ry||0,a=t.color||10510591;this.draw(e,n,i,r,d=>{d.tor(1.75,.22,5918824,{p:[0,1.75,0],n:18,k:6});for(let f=0;f<9;f++){let p=-.4+f*.49;d.cone(.14,.6+f%3*.25,6971512,{p:[Math.cos(p)*2.05,1.75+Math.sin(p)*2.05,0],r:[0,0,p-1.57],n:4})}d.eye(.28,{p:[0,3.75,.1],iris:a,glow:.5}),d.box(3,.3,1.2,4866646,{p:[0,0,0]})});let o=new Rt(new As(1.6,30),mu(a));o.position.set(e,n+1.75,i),o.rotation.y=r,this.g.add(o),this.disp.push(o.geometry);let l=1.5,c=0,h=this.sign(t.label||this.G.regionName(t.to),e+Math.sin(r)*.2,n+4.4,i+Math.cos(r)*.2,r),u={p:O(e+Math.sin(r),n+1.8,i+Math.cos(r)),color:a,radius:7,power:0,f:0};this.lights.push(u),this.ups.push(d=>{let f=this.G.player.feet,p=!t.need||t.need(this.G.save,this);l-=d,o.material.uniforms.a.value=he(o.material.uniforms.a.value,p?1:.06,3,d),u.power=p?1.1:.05,t.hide&&(o.visible=h.visible=p);let y=f.x-e,m=f.z-i,x=y*Math.sin(r)+m*Math.cos(r),v=y*Math.cos(r)-m*Math.sin(r);Math.abs(x)<.55&&Math.abs(v)<1.4&&Math.abs(f.y-n)<2&&l<=0&&this.G.playing&&!this.G.player.dead&&(p?(l=5,this.G.travel(t.to)):this.t>c&&(c=this.t+4,this.G.hint(t.locked||"It is closed. Something beyond must fall first."),this.G.au.play("deny")))})}sign(t,e,i,n,r=0,a=1){let o=document.createElement("canvas");o.width=512,o.height=96;let l=o.getContext("2d");l.font='58px "IM Fell English SC",Georgia,serif',l.textAlign="center",l.textBaseline="middle",l.lineWidth=10,l.strokeStyle="#150c1e",l.strokeText(t,256,50,490),l.fillStyle="#f0dcb8",l.fillText(t,256,50,490);let c=new jn(o);c.colorSpace=He;let h=new Rt(new Je(2.8*a,.525*a),new _i({map:c,transparent:!0,side:Xe,depthWrite:!1}));return h.position.set(e,i,n),h.rotation.y=r,this.g.add(h),this.disp.push(c,h.material,h.geometry),h}sigil(t){let e=t.y,i=this.mesh(a=>{a.eye(.3,{iris:16728160,glow:.8});for(let o=0;o<8;o++){let l=o*.785;a.cone(.05,.3,13148240,{p:[Math.cos(l)*.42,Math.sin(l)*.42,0],r:[0,0,l-1.57],n:4})}},t.x,e+1.35,t.z,{key:"sigil"});this.draw(t.x,e,t.z,0,a=>{a.cyl(t.r*.55,t.r*.57,.06,3813444,{n:28}),a.tor(t.r*.5,.08,10115722,{r:[1.57,0,0],p:[0,.05,0],n:32,k:4,glow:.2}),a.cyl(.25,.4,.8,4866646,{p:[0,.4,0],n:7})});let n=this.thing({pos:O(t.x,e+1.35,t.z),r:.55,use:()=>{this.shared.e.boss!==1&&this.act("boss")}}),r=0;this.ups.push(a=>{let o=this.shared.e.boss!==1;n.off=!o,i.visible=o,i.lookAt(this.G.player.head),i.position.y=e+1.35+Math.sin(this.t)*.06;let l=i.position.distanceTo(this.G.player.head);o&&l<5&&this.t>r&&(r=this.t+14,this.G.hint(this.shared.done?"Touch the eye to face it again.":"Touch the eye when you are ready."))})}seals(t){this.shared.s[t.id]=t.pts.map(()=>0),t.pts.forEach(([e,i],n)=>{let r=this.ground(e,i);this.draw(e,r,i,0,h=>{h.cyl(.22,.34,1,5919848,{p:[0,.5,0],n:6}),h.cyl(.36,.2,.2,8024200,{p:[0,1.08,0],n:8})}),this.cyl(e,i,r,r+1.05,.3);let a=Tn(),o=this.mesh(h=>{h.ball(.16,7393535,{glow:1,d:1,flat:1})},e,r+1.36,i,{key:"sealorb",mat:a}),l=this.thing({pos:O(e,r+1.36,i),r:.4,use:()=>this.act("seal",{id:t.id,i:n})}),c={p:l.pos,color:7393535,radius:7,power:0,f:n};this.lights.push(c),this.ups.push(h=>{let u=this.shared.z[t.id],d=u?1:Zt((this.shared.s[t.id][n]-this.t)/4,0,1);l.off=!!u,o.scale.setScalar(.45+.75*d+.05*Math.sin(this.t*6+n)),a.uniforms.uGlow.value=.1+d,c.power=d*1.5+.1,o.rotation.y+=h,!u&&this.G.input.xr;for(let f of this.G.input.hands)!u&&f.tracked&&d<.7&&f.pos.distanceTo(l.pos)<.24&&(this.G.input.xr||this.G.input.fixed)&&l.use(f)})})}gaze(t){this.shared.s[t.id]=t.statues.map(e=>e.start),t.statues.forEach((e,i)=>{let[n,r]=e.at,a=this.ground(n,r),o=this.mesh(h=>{h.cyl(.5,.6,.5,5923952,{p:[0,.25,0],n:8}),h.cyl(.24,.42,1.3,9082010,{p:[0,1.1,0],n:7}),h.ball(.3,9082010,{flat:1,d:1,p:[0,1.95,0]}),h.eye(.2,{p:[0,1.95,.16],iris:5300432,glow:.6}),h.tri([[-.3,1.5,0],[-.9,2.1,-.3],[-.7,1,-.2]],7634566).tri([[.3,1.5,0],[.9,2.1,-.3],[.7,1,-.2]],7634566)},n,a,r,{key:"gazer"});this.cyl(n,r,a,a+2.2,.5);let l=new Rt(Jy,ci(5300432,.3));l.scale.set(.04,.04,e.len||9),l.position.set(0,1.95,.3),o.add(l);let c=this.thing({pos:O(n,a+1.3,r),r:.85,use:()=>{c.cd>this.t||(c.cd=this.t+.5,this.act("gaze",{id:t.id,i}),this.G.au.play("creak",c.pos))}});o.rotation.y=e.base+e.start*Math.PI/2,this.ups.push(h=>{let u=e.base+this.shared.s[t.id][i]*Math.PI/2;o.rotation.y+=(u-o.rotation.y)*Math.min(1,h*4),c.off=!!this.shared.z[t.id],l.material.color.set(this.shared.s[t.id][i]%4===0?16765040:5300432)})})}find(t){let e=this.id+":"+t.id,i=this.G.save;if(i.found[e])return;let[n,r]=t.at;this.ups.push(()=>{if(i.found[e])return;let a=this.G.player.feet;Math.hypot(a.x-n,a.z-r)<(t.r||3.5)&&Math.abs(a.y-(t.y??this.ground(n,r,a.y+1)))<3&&(i.found[e]=1,this.G.toast(`Found: ${t.name}`),this.G.addHopes(t.hopes||20),this.G.au.play("win"),this.G.autosave("find"))})}act(t,e={}){this.G.auth?this.doAct(t,e):this.G.net.send({t:"act",k:t,d:e})}doAct(t,e){let i=this.shared;if(t==="boss"&&i.e.boss!==1&&this.startEnc(this.bossEnc),t==="seal"){let n=this.spec.seals.find(a=>a.id===e.id);if(!n||i.z[e.id])return;let r=this.G.n>1?Math.max(8,n.t*.45):n.t;i.s[e.id][e.i]=this.t+r,this.G.netFx("thunder"),i.s[e.id].every(a=>a>this.t)&&this.solve(e.id,n)}if(t==="gaze"){let n=this.spec.gaze.find(r=>r.id===e.id);if(!n||i.z[e.id])return;i.s[e.id][e.i]++,i.s[e.id].every(r=>r%4===0)&&this.solve(e.id,n)}this.spec.act&&this.spec.act(this,t,e),this.sync()}solve(t,e){this.shared.z[t]=1,this.sync()}sync(){this.onShared(),this.G.net?.sendShared()}applyShared(t,e){for(let i in t.s)this.shared.s[i]=this.spec.seals?.some(n=>n.id===i)?t.s[i].map(n=>n>e?n-e+this.t:0):[...t.s[i]];this.shared.e={...t.e},this.shared.z={...t.z},this.shared.done=t.done||this.shared.done,this.onShared()}onShared(){let t=this.shared,e=this._l;for(let i of this.enc){let n=e.e[i.id],r=t.e[i.id];n!==r&&(r===1&&((i.boss||i.mini)&&(this.activeBoss=i),i.intro&&this.G.say(i.intro),this.G.combatOn=!0),r===2&&(this.activeBoss===i&&(this.activeBoss=null),this.G.encounterDone(i),i.done&&this.G.say(i.done),this.reveals?.[i.id]?.()),r===0&&this.activeBoss===i&&(this.activeBoss=null))}for(let i in t.z)t.z[i]&&!e.z[i]&&(this.G.au.play("win"),this.G.toast("Something agrees with you."),this.G.addHopes(15),this.reveals?.[i]?.());this._l={e:{...t.e},z:{...t.z}}}startEnc(t){this.shared.e[t.id]=1,t.wave=0,t.live.clear(),this.spawnWave(t),this.sync()}spawnWave(t){let{G:e}=this;if(t.boss||t.mini){let o=t.boss||t.mini,l=e.spawn(o,t.x,t.z-(t.boss?t.r*.45:2),{enc:t.id,y:t.y,yaw:0});t.live.add(l.id);return}let i=t.waves[t.wave],n=e.tier>0?Math.ceil(e.tier/1.5):0,r=0,a=i.reduce((o,l)=>o+l[1],0)+n;i.forEach(([o,l],c)=>{for(let h=0;h<l+(c===0?n:0);h++){let u=r++/a*Ue+ot(.5),d=t.r*ot(.35,.75),f=e.spawn(o,t.x+Math.sin(u)*d,t.z+Math.cos(u)*d,{enc:t.id,y:t.y});t.live.add(f.id)}})}authority(t){let{G:e}=this,i=this.shared.e,n=e.targets();for(let r of this.enc){let a=i[r.id]||0;if(a===0){if(r.boss&&!r.auto||r.auto&&!r.tut&&this.shared.done||r.need&&!this.isOpen(r.need))continue;let o=r.trig||r.r;n.some(l=>Math.hypot(l.pos.x-r.x,l.pos.z-r.z)<o&&Math.abs(l.pos.y-1.5-r.y)<5&&(!r.tut||l.tut===r.tut))&&this.startEnc(r)}else if(a===1){let o=0;for(let c of e.enemies.values())c.enc===r.id&&!c.dead&&(!(r.boss||r.mini)||c.def.boss||c.def.mini)&&o++;if(r.quiet=o?0:(r.quiet||0)+t,!o&&r.quiet>.8)if(r.quiet=0,!(r.boss||r.mini)&&++r.wave<r.waves.length)this.spawnWave(r);else if(r.beaten||!(r.boss||r.mini)){i[r.id]=2,r.beaten=!1,r.boss&&(this.shared.done=!0);for(let c of e.enemies.values())c.enc===r.id&&!c.dead&&e.kill(c,!0);this.sync(),r.tut&&(i[r.id]=0,this.sync())}else i[r.id]=0,this.sync();let l=!n.some(c=>Math.hypot(c.pos.x-r.x,c.pos.z-r.z)<Math.max(38,r.r*2.4));if(r.lonely=l?(r.lonely||0)+t:0,r.lonely>(n.length?5:1.2)){r.lonely=0;for(let c of[...e.enemies.values()])c.enc===r.id&&e.removeEnemy(c);e.haz2.clear(),i[r.id]=0,r.quiet=0,this.sync()}}}}arenaOf(t){return t&&this.enc.find(i=>i.id===t.enc)||this.activeBoss||this.bossEnc||this.enc[0]||{x:0,z:0,r:20,y:0}}arenaY(t){return this.arenaOf(t).y??0}leash(t){if(!t.enc||t.def.move==="moon")return;let e=this.arenaOf(t),i=t.def.boss||t.def.mini?e.r-t.def.r*.5:e.r+9,n=t.pos.x-e.x,r=t.pos.z-e.z,a=Math.hypot(n,r);a>i&&(t.pos.x=e.x+n/a*i,t.pos.z=e.z+r/a*i)}clampPlayer(t){let e=this.activeBoss;if(e){let r=t.x-e.x,a=t.z-e.z,o=Math.hypot(r,a),l=e.r+(e.edge??.5);o>l&&o<l+2.5&&(t.x=e.x+r/o*l,t.z=e.z+a/o*l)}if(!this.H)return;let i=this.near(t.x,t.z),n=this.spec.roam??17;if(i>n){let a=this.near(t.x+.6,t.z)-this.near(t.x-.6,t.z),o=this.near(t.x,t.z+.6)-this.near(t.x,t.z-.6),l=Math.hypot(a,o)||1;t.x-=a/l*(i-n),t.z-=o/l*(i-n)}}veilWall(t,e,i,n,r){let a=this.ground(t,e),o=new Rt(new Je(n*2,3.4),mu(16734864));o.position.set(t,a+1.65,e),o.rotation.y=i,this.g.add(o),this.disp.push(o.geometry);let l={x:t,z:e,ry:i,w:n,m:o};return this.veils.push(l),this.ups.push(c=>{l.off=r&&this.isOpen(r),o.material.uniforms.a.value=he(o.material.uniforms.a.value,l.off?0:1,3,c),o.visible=o.material.uniforms.a.value>.02}),l}veil(t,e,i){if(!(this.G.player.dashT>-.12))for(let n of this.veils){if(n.off)continue;let r=(h,u)=>(h-n.x)*Math.sin(n.ry)+(u-n.z)*Math.cos(n.ry),a=(t.x-n.x)*Math.cos(n.ry)-(t.z-n.z)*Math.sin(n.ry);if(Math.abs(a)>n.w)continue;let o=r(e,i),l=r(t.x,t.z),c=Math.sign(o)||1;if(l*c<.35&&Math.abs(o)<1.5){let h=(.35-l*c)*c;t.x+=Math.sin(n.ry)*h,t.z+=Math.cos(n.ry)*h,n.nag>this.t||(n.nag=this.t+3,this.G.tut("veil"))}}}wade(t){return this.water!==void 0&&t.y<this.water-.15}platform(t,e,i,n,r,a={}){let o=this.mesh(r,t,i,e),l=this.cyl(t,e,i-1.2,i,n,{dyn:1,...a}),c={m:o,c:l,x:t,z:e,y:i,...a};return(this.plats||=[]).push(c),a.move&&this.ups.push(()=>{let h=Math.sin(this.t*a.move.sp+(a.move.ph||0));c.dx=t+a.move.x*h-l.x,c.dz=e+a.move.z*h-l.z,c.dy=i+(a.move.y||0)*h-l.y1,l.x+=c.dx,l.z+=c.dz,l.y1+=c.dy,l.y0+=c.dy,o.position.set(l.x,l.y1,l.z)}),a.lift&&(l.off=!0,l.y1=i-3,this.ups.push(h=>{let u=this.liftT>0,d=u?i:i-3.5,f=he(l.y1,d,u?1.6:1.2,h);c.dy=f-l.y1,c.dx=c.dz=0,l.y1=f,l.y0=f-.8,l.off=!u&&l.y1<i-2.4,o.position.y=f,o.visible=!l.off})),c}liftPlatforms(t){this.liftT=t}carry(t){for(let e of this.plats||[])if((e.move||e.lift)&&!e.c.off&&Math.abs(t.y-e.c.y1+(e.dy||0))<.3&&Math.hypot(t.x-e.c.x,t.z-e.c.z)<e.c.r+.15)return Ky.set(e.dx||0,e.dy||0,e.dz||0);return null}moving(t){return(this.plats||[]).some(e=>(e.move||e.lift)&&Math.hypot(t.x-e.c.x,t.z-e.c.z)<e.c.r+.3)}update(t){this.t+=t,this.liftT>0&&(this.liftT-=t);for(let i of this.ups)i(t);this.spec.update?.(this,t);let e=this.G.player.head;for(let i of this.lights)i.p.distanceToSquared(e)<900&&on(i.p,i.color,i.radius,i.power*(.88+.12*Math.sin(this.t*7+i.f)*Math.sin(this.t*3.1+i.f)));for(let i=this.pickups.length-1;i>=0;i--){let n=this.pickups[i];n.t+=t,n.m.rotation.y+=t*1.5,n.m.position.y=he(n.m.position.y,n.y+Math.sin(n.t*2)*.05,4,t),n.t>.7&&!n.stay&&Math.hypot(n.m.position.x-this.G.player.feet.x,n.m.position.z-this.G.player.feet.z)<.9&&Math.abs(n.m.position.y-this.G.player.feet.y)<2.5&&(this.G.player.store(n.entry)?(this.G.toast(`${(Qe[n.entry.id]||_e[n.entry.id]).name}${(n.entry.n||1)>1?" x"+n.entry.n:""}`),this.G.au.play("pickup"),this.G.onItem?.(n.entry),n.m.removeFromParent(),this.pickups.splice(i,1)):n.nag>this.t||(n.nag=this.t+5,this.G.hint("Your pack is full.")))}}dispose(){this.g.removeFromParent();for(let t of this.disp)t.dispose();this.g.traverse(t=>{t.isInstancedMesh&&t.dispose()}),this.gm?.dispose(),this.spec.dispose?.(this)}},ls={x:0,z:0},Jy=new Qi(1,1,1,6,1,!0).rotateX(Math.PI/2).translate(0,0,.5);function mu(s=12607743){return new Se({transparent:!0,depthWrite:!1,side:Xe,uniforms:{uTime:Te.uTime,a:{value:1},c:{value:new Pt(s)},T:{value:Ma()}},vertexShader:"varying vec2 u; void main(){ u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"uniform sampler2D T; uniform float uTime,a; uniform vec3 c; varying vec2 u; void main(){ vec2 p=u; float n=texture2D(T,p*.7+vec2(uTime*.03,uTime*-.05)).r, m=texture2D(T,p*1.3-vec2(uTime*.04,0.)+n*.3).g; float v=smoothstep(.12,.0,abs(m-.5)); gl_FragColor=vec4(c*(.25+n*.7)+vec3(1.,.8,.9)*v*.5,(.35+.35*n+v*.3)*a); }"})}var Qy;function jy(){return Qy||=new Se({transparent:!0,depthWrite:!1,side:Xe,uniforms:{uTime:Te.uTime,T:{value:Ma()},f:Te.uFogCol,r:Te.uFog,m:Te.uSunDir},vertexShader:"varying vec3 w; varying float d; void main(){ vec4 p=modelMatrix*vec4(position,1.); w=p.xyz; vec4 v=viewMatrix*p; d=-v.z; gl_Position=projectionMatrix*v; }",fragmentShader:`uniform sampler2D T; uniform float uTime; uniform vec3 f,m; uniform vec2 r; varying vec3 w; varying float d; void main(){ float a=texture2D(T,w.xz*.05+uTime*.01).r, b=texture2D(T,w.xz*.09-uTime*.013+a*.1).r; vec3 V=normalize(cameraPosition-w); vec3 n=normalize(vec3((a-.5)*.7,1.,(b-.5)*.7)); float s=pow(max(dot(reflect(-m,n),V),0.),26.); float k=pow(1.-max(V.y,0.),2.); vec3 c=mix(vec3(.012,.05,.07),vec3(.09,.16,.24),k)+vec3(.75,.5,.7)*s*.7+vec3(.1,.35,.35)*smoothstep(.6,.75,a*.5+b*.55); float q=clamp((d-r.x)/(r.y-r.x),0.,1.); gl_FragColor=vec4(mix(c,f,q*q*(3.-2.*q)),.72+.25*k);
#include <colorspace_fragment>
}`})}var Mr=Math.PI,Ee=Math.cos,Ae=Math.sin,cs=(s,t,e)=>(i,n,r)=>{let a=r()*1.2-.6,o=3.4+r()*1.6,l=[[0,-.3,0],[a*.5,o*.3,.2],[a*1.3,o*.6,-.2],[a*.4,o,.3]];i.tube(l,.4,.16,s,{n:8});for(let c=0;c<4;c++){let h=c*1.57+r();i.tube([[0,.15,0],[Ee(h)*.5,.05,Ae(h)*.5],[Ee(h)*.9,-.2,Ae(h)*.9]],.19,.06,s,{n:6})}for(let c=0;c<6;c++){let h=c*1.05+r(),u=o*(.5+c*.09),d=1+r()*1.2,f=a*(c<3?1.1:.5);i.tube([[f,u,0],[f+Ee(h)*d*.6,u+.5,Ae(h)*d*.6],[f+Ee(h)*d,u+.2+r()*.9,Ae(h)*d],[f+Ee(h+.5)*d*1.3,u+.9,Ae(h+.5)*d*1.3]],.13,.035,s,{n:5}),t&&c%2===0&&i.ball(.62+r()*.3,t,{p:[f+Ee(h)*d,u+.7,Ae(h)*d],s:[1.25,.62,1.25]})}e&&i.eye(.2,{p:[l[1][0],o*.36,.5],iris:e,lid:s,glow:.4})},gu=(s,t)=>(e,i,n)=>{let r=1.5+n()*.7,a=17,o=(n()-.5)*5;e.tube([[0,-1,0],[o*.1,3,0],[o*.5,8,o*.3],[o*.3,a,-o*.2]],r,r*.45,s,{n:9,rf:l=>r*(1.25-l*.8)+(l<.1?.5:0)});for(let l=0;l<7;l++){let c=l*.9+n()*.4;e.tube([[Ee(c)*r*.5,1.4,Ae(c)*r*.5],[Ee(c)*r*1.4,.5,Ae(c)*r*1.4],[Ee(c+.3)*r*2.3,-.4,Ae(c+.3)*r*2.3]],.5,.12,s,{n:5})}for(let l=0;l<6;l++){let c=l*1.05+n(),h=7+l*1.5,u=4+n()*3;e.tube([[o*.4,h,0],[Ee(c)*u*.5,h+1.6,Ae(c)*u*.5],[Ee(c)*u,h+.6,Ae(c)*u],[Ee(c+.3)*u*1.3,h-1.4,Ae(c+.3)*u*1.3]],.4,.04,s,{n:5}),e.ball(2.2+n(),2771528,{p:[Ee(c)*u,h+1.6,Ae(c)*u],d:1,flat:1,s:[1.3,.45,1.3],noise:.15})}if(t)for(let l=0;l<1+i;l++){let c=n()*6.28,h=2.2+l*1.9;e.eye(.34-l*.06,{p:[Ee(c)*r*1.02+o*.1,h,Ae(c)*r*1.02],r:[0,Mr/2-c,0],iris:t,lid:s,glow:.7})}},xu=s=>(t,e,i)=>{t.ball(.8,s,{s:[1+i()*.5,.7+i()*.5,1],noise:.1}),e&&t.ball(.45,s,{p:[.8,-.1,.4],noise:.1})},yu=(s,t)=>(e,i,n)=>{e.lathe([[0,-2.7],[.35,-2.4],[.8,-1.5],[1.4,-.5],[1.6,.05],[1.4,.3],[0,.36]],s,{n:11,c2:t}),e.ball(.5,s,{p:[.7,.5,.3],s:[1,.7,1]})},yc=(s,t,e)=>{for(let i=-1;i<2;i++){let n=e()*.3-.15;s.pill([i,-.1,0],[i+n,.95+e()*.3,n],.085,.075,5916240,{n:6,k:1})}s.pill([-1.05,.72,.06],[1.05,.72+e()*.2,.06],.05,.05,6968416,{n:6,k:1}),t&&s.pill([-.95,.35,.06],[.6,.35+e()*.2,.06],.05,.045,6968416,{n:6,k:1})},Ra=(s,t,e)=>(i,n,r)=>{let a=.5+r()*.7;i.tube([[0,0,0],[.1,a*.5,0],[0,a,.08]],.025,.018,s,{n:4});for(let o=0;o<6;o++){let l=o*1.05;i.tri([[0,a,.08],[Ee(l-.25)*.16,a+Ae(l-.25)*.16,.1],[Ee(l)*.27,a+Ae(l)*.27,.14],[Ee(l+.25)*.16,a+Ae(l+.25)*.16,.1]],t,{glow:.08})}i.eye(.075,{p:[0,a,.1],iris:e,glow:.5});for(let o of[-1,1])i.tri([[0,.1,0],[o*.2,.28,.05],[o*.35,.2,0],[o*.18,.12,-.05]],s)},vc=(s,t)=>(e,i,n)=>{let r=[],o=1+n()*.8;for(let l=0;l<11;l++){let c=l/10,h=c*5;r.push([Ae(h)*.32*c*(1.2-c*.5),o*Math.min(1,c*1.5)-Math.max(0,c-.6)*.8,Ee(h)*.32*c])}e.tube(r,.06,.015,s,{n:5}),e.ball(.09,t,{p:r[10],glow:.8,d:1})},Ca=(s,t)=>(e,i,n)=>{let r=.4+n()*.9;e.cyl(.05,.1,r,13154480,{p:[0,r/2,0],n:6}),e.ball(.34,s,{p:[0,r,0],s:[1,.5,1],c2:t});for(let a=0;a<4;a++)e.ball(.05,t,{p:[Ee(a*1.7)*.2,r+.13,Ae(a*1.7)*.2],glow:.7,d:0})},Sr=(s,t)=>e=>{for(let i=0;i<5;i++){let n=i*1.26,r=Ee(n)*.08,a=Ae(n)*.08;e.tri([[r-.03,0,a],[r+.03,0,a],[r*2.8+.01,.42+i%3*.12,a*2.8]],i%2?s:t,{flat:0})}for(let i=1;i<e.n.length;i+=3)e.n[i-1]=0,e.n[i]=1,e.n[i+1]=0},vu=(s,t,e)=>{let i=e()*.3-.15;t?(s.box(.5,.9,.14,8025220,{p:[0,.4,0],r:[i,0,i]}),s.cyl(.25,.25,.14,8025220,{p:[0,.85,0],r:[1.57+i,0,0],n:8})):(s.box(.16,1.2,.14,6972532,{p:[0,.5,0],r:[i,0,i]}),s.box(.6,.15,.14,6972532,{p:[0,.8,0],r:[i,0,i]})),s.eye(.08,{p:[0,.72,.1],iris:9063066,lid:8025220})},_u=(s,t,e)=>(i,n,r)=>{let a=4+r(),o=4,l=2.7,c=(r()-.5)*.2;i.rbox(a,l+.3,o,.28,s,{p:[0,l/2-.1,0],r:[0,0,c*.3],c2:zi(s,16777215,.12)});for(let f of[-1,1])for(let p of[-1,1])i.pill([f*(a/2-.04),0,p*(o/2-.04)],[f*(a/2-.04),l,p*(o/2-.04)],.19,.16,4863040,{n:7,k:1});i.pill([-a/2,l*.8,o/2],[a/2,l*.8,o/2],.1,.1,4863040,{n:6,k:1});let h=2.6+r()*.8,u=a/2+.5,d=o/2+.5;i.tri([[-u,l-.1,d],[u,l-.1,d],[u*.85+c*3,l+h,0],[-u*.85+c*3,l+h,0]],t).tri([[-u,l-.1,-d],[u,l-.1,-d],[u*.85+c*3,l+h,0],[-u*.85+c*3,l+h,0]],t).tri([[u-.4,l,d-.4],[u-.4,l,-d+.4],[u*.85+c*3-.1,l+h,0]],s).tri([[-u+.4,l,d-.4],[-u+.4,l,-d+.4],[-u*.85+c*3+.1,l+h,0]],s),i.pill([-u*.85+c*3,l+h,0],[u*.85+c*3,l+h,0],.2,.2,zi(t,16777215,.15),{n:7,k:1});for(let f of[-1,1]){i.pill([-u,l-.1,f*d],[u,l-.1,f*d],.16,.16,zi(t,16777215,.1),{n:7,k:1});for(let p of[-1,1])i.pill([p*u,l-.1,f*d],[p*u*.85+c*3,l+h,0],.15,.15,zi(t,16777215,.1),{n:7,k:1})}i.rbox(1.15,2.05,.2,.1,3350572,{p:[-a*.2,.95,o/2+.03]}),i.rbox(.92,1.85,.2,.09,5912648,{p:[-a*.2,.92,o/2+.08]}),i.ball(.075,14200920,{p:[-a*.2+.32,1,o/2+.2],d:1});for(let[f,p,y]of[[a*.24,o/2+.03,0],[a/2+.03,0,Mr/2],[-a/2-.03,.3,-Mr/2]])i.rbox(1.02,1.02,.16,.08,3350572,{p:[f,1.6,p],r:[0,y,0]}),i.rbox(.78,.78,.2,.07,e?16756816:2892856,{p:[f,1.6,p],r:[0,y,0],glow:e?.5:0}),i.box(.08,.8,.24,3350572,{p:[f,1.6,p],r:[0,y,0]});i.rbox(.7,2.3,.7,.14,5917268,{p:[a*.28,l+h*.75,-.5]}),n&&i.eye(.36,{p:[c*1.5,l+h*.45,d*.56],r:[-.6,0,0],iris:12601968,lid:t,glow:.4})},Tr=(s,t)=>(e,i,n)=>{let r=t?1.5+n()*3:9;e.box(1.5,.5,1.5,s,{p:[0,.25,0]});for(let a=0;a<4;a++){let o=a*1.57+.78;e.cyl(.22,.26,r,s,{p:[Ee(o)*.32,r/2,Ae(o)*.32],n:6})}e.cyl(.42,.45,r,s,{p:[0,r/2,0],n:8}),t?e.cone(.45,.5,s,{p:[.1,r+.2,0],n:5,r:[0,0,.4]}):e.box(1.5,.5,1.5,s,{p:[0,r,0]})},Ep=(s,t,e)=>{s.box(2.6,.1,.5,5913660,{p:[0,.5,0]}),s.box(2.6,.7,.08,5913660,{p:[0,.85,-.24],r:[-.1,0,0]});for(let i of[-1.2,1.2])s.box(.1,1.1,.55,4861488,{p:[i,.5,0]})},Ap=(s,t,e)=>{for(let i=0;i<6;i++){let n=e()*6.28,r=e()*.4,a=.12+e()*.4;s.cyl(.04,.045,a,15260868,{p:[Ee(n)*r,a/2,Ae(n)*r],n:6}),s.cone(.022,.1,16760928,{p:[Ee(n)*r,a+.06,Ae(n)*r],n:4,glow:1})}},Rp=(s,t)=>(e,i,n)=>{let r=9+i*3;e.cyl(2.2,2.7,r,s,{p:[0,r/2-.5,0],n:9});for(let a=0;a<9;a++)if(a!==i*2){let o=a/9*6.28;e.box(.9,1,.5,s,{p:[Ee(o)*2.3,r-.1,Ae(o)*2.3],r:[0,-o+Mr/2,0]})}i<2&&e.cone(2.5,4.2,t,{p:[0,r+2,0],n:9,r:[.08,0,.1]});for(let a=0;a<4;a++){let o=a*2.1;e.box(.4,1.1,.3,1839128,{p:[Ee(o)*2.42,3+a*1.7,Ae(o)*2.42],r:[0,-o+Mr/2,0]})}e.eye(.7,{p:[0,r*.68,2.35],iris:13652016,lid:s,glow:.35})},Cp=(s,t=6,e=5)=>(i,n,r)=>{i.box(t,e,1,s,{p:[0,e/2-.5,0]});for(let a=0;a<4;a++)r()>.25&&i.box(t/7,.8,1.1,s,{p:[-t/2+(a+.5)*t/4,e-.15,0]});n&&(i.box(t*.35,.4,1.2,5913146,{p:[t*.1,e*.55,0]}),i.tri([[-.7,e-1,.56],[.7,e-1,.56],[.6,1,.6],[0,.4,.6],[-.6,1.2,.6]],9055288),i.eye(.32,{p:[0,e*.55,.6],iris:14198844,lid:9055288}))},bu=s=>(t,e,i)=>{for(let n=0;n<4;n++){let r=.8+i()*1.8;t.cone(.22,r,s,{p:[(i()-.5)*.8,r/2-.1,(i()-.5)*.8],r:[i()*.6-.3,i(),i()*.6-.3],n:5,glow:.3})}},wu=(s,t)=>(e,i,n)=>{e.ball(1.9,t,{d:2,p:[0,-.35,0],s:[1.15,.75,1.15],noise:.1}),e.eye(1.35,{p:[0,.35,.25],r:[-.75+n()*.4,0,0],iris:s,glow:.45})},Ip=(s,t,e)=>{for(let i=0;i<5;i++){let n=i*.42-.8;s.tor(.6-Math.abs(i-2)*.08,.045,14208180,{p:[n,.2,0],r:[0,Mr/2,0],n:9,k:4,arc:3.6})}s.tube([[-1.1,.75,0],[0,.85,0],[1.2,.5,0]],.07,.04,14208180,{n:5})},_c=(s,t,e)=>{s.box(1.8,.5,1,6965828,{p:[0,.7,0],r:[0,0,.12]});for(let i of[-1,1])s.tor(.45,.06,4862520,{p:[.3,.45,i*.6],n:11,k:4});s.box(1.4,.08,.08,4862520,{p:[-1.4,.5,.3],r:[0,0,.3]})},bc=(s,t,e)=>{s.lathe([[0,0],[.27,.01],[.35,.42],[.28,.84],[0,.86]],6965824,{n:12,c2:8806478});for(let i of[.2,.64])s.tor(.33,.035,10130594,{p:[0,i,0],r:[1.57,0,0],n:13,k:5});t&&s.eye(.16,{p:[0,.86,0],r:[-1.57,0,0],iris:6340768})},Pp=(s,t,e)=>i=>{i.cyl(4.2,6,7,s,{p:[0,3.5,0],n:10}),i.cyl(2.6,4.2,6,t,{p:[0,9.5,0],n:9});for(let n of[-1,1])i.ball(1.7,s,{flat:1,d:1,p:[n*2.8,12,0]}),i.tube([[n*3,12,0],[n*3.6,9.3,2.2],[n*.5,9.6,4.6]],1.1,.7,t,{n:7}),i.box(.45,2.6,1.3,s,{p:[n*.32,10.6,5],r:[-.25,0,n*.12]});i.cyl(.8,1.1,1.2,s,{p:[0,13,0],n:7}),i.ball(1.9,s,{flat:1,d:2,p:[0,14.9,.3],s:[.85,1.15,.95]}),i.tor(2.9,.16,14729328,{p:[0,15.4,-.6],n:26,glow:.35}),i.box(1.9,.5,.4,t,{p:[0,15.2,1.95]}),i.tri([[-2.2,16.6,-.3],[2.2,16.6,-.3],[3.4,6,-2.4],[-3.4,6,-2.4]],t),i.eye(.5,{p:[0,10.6,5.75],iris:16767120,glow:.8,lid:s})};var Mu=O(),Lp=new Qt,Su=new Qt,Dp=new ie,Gw=O(0,1,0),Np=O(0,0,1),qn=class{constructor(t){this.type=t,this.root=new ce,this.mat=Tn({double:!0}),this.eyes=[],this.legs=[],this.arms=[],this.wings=[],this.spin=[],this.sway=[],this.hits=[],this.n=0,this.body=new ce,this.root.add(this.body),this.mouth=null}part(t,e,i,n){let r=new Rt(hi(`${this.type}:${n??this.n++}`,i),this.mat);return r.position.set(...e),(t||this.body).add(r),r}hit(t,e,i,n=1,r=0,a=null,o=0){return this.hits.push({o:t||this.body,p:O(...e),q:O(...a||e),r:i,k:n,limb:r,shield:o}),this}eye(t,e,i,n={}){let r=new Rt(hi("eye:"+i+JSON.stringify(n),a=>a.eye(i,n)),this.mat);return r.position.set(...e),n.face&&r.rotation.set(...n.face),(t||this.body).add(r),r.q0=r.quaternion.clone(),r.lim=n.lim??.7,r.bp=Math.random()*9,r.r=i,n.fix||this.eyes.push(r),r}limb(t,e,i,n,r,a,o={}){let l=new ce;l.position.set(...e),(t||this.body).add(l);let c=this.n++,h=o.wrist??1.15;l.add(new Rt(hi(`${this.type}:u${o.key??c}`,d=>{d.pill([0,0,0],[0,-i,0],r*1.1,r*.85,a,{n:o.n||8})}),this.mat));let u=new ce;if(u.position.y=-i,l.add(u),u.add(new Rt(hi(`${this.type}:l${o.key??c}`,d=>{d.pill([0,0,0],[0,-n,0],r*.85,r*h,o.c2??a,{n:o.n||8}),o.end&&o.end(d,n)}),this.mat)),l.el=u,l.side=e[0]<0?-1:1,l.l=i+n,!o.nohit){let d=o.hk??.7,f=r*h;this.hit(l,[0,0,0],r*1.1,d,1,[0,-i,0]),this.hit(u,[0,0,0],Math.max(r*.9,(r*.85+f)/2),d,1,[0,-n,0]),o.hr&&this.hit(u,[0,-n-o.hr*.6,o.hr*.15],o.hr*.95,d,1)}return l}arm(t,e,i,n,r,a,o){let l=this.limb(t,e,i,n,r,a,o);return l.bx=o?.bx??-.25,l.bz=o?.bz??.18,l.be=o?.be??-.4,l.wp=!!o?.wp,this.arms.push(l),l}leg(t,e,i,n,r,a,o){let l=this.limb(t,e,i,n,r,a,o);return l.bx=o?.bx??0,l.bz=o?.bz??0,l.be=o?.be??.15,l.ph=o?.ph??this.legs.length*Math.PI,this.legs.push(l),l}wing(t,e,i,n,r,a={}){let o=e[0]<0?-1:1,l=this.part(t,e,c=>{let h=a.n||4;for(let u=0;u<h;u++){let d=a.a0??.5,f=d-u*(a.da??.32),p=i*(1-u*.16),y=Math.cos(f)*p,m=Math.sin(f)*p;c.tri([[0,0,0],[y*.5,m*.5+n*.2,.02],[y,m,-.04],[y*.55,m*.55-n*.22,-.02]],u%2?a.c2??r:r,{glow:a.glow||0}),c.tube([[0,0,0],[y*.5,m*.5+n*.16,.01],[y,m,-.04]],.03*(i+.3),.008,a.bone??3810360,{n:5})}},"w"+(a.key??this.n++));return l.scale.x=o,l.side=o,l.ph=a.ph||0,l.rate=a.rate||1,l.amp=a.amp??.6,l.ry=a.ry??.3,this.wings.push(l),l}dispose(){this.root.removeFromParent(),this.mat.dispose()}},Cn=s=>s*s*(3-2*s);function hs(s,t,e){let i=s.model,n=s.t,r=s.state,a=s.atk,o=a?Zt(s.st/(r==="wind"?s.windT:r==="act"?a.act:r==="rec"?a.rec:1),0,1):0,l=s.def,c=s.spd,h=Math.min(1,t*14),u=a&&(r==="wind"||r==="act"||r==="rec")?a.anim||"bite":"",d=l.gait||5,f=0,p=0,y=0,m=0,x=1;if(s.def.fly?p=Math.sin(n*1.7+s.seed)*.12*(l.bob??1)+Math.sin(n*4.3)*.03:p=Math.abs(Math.sin(n*d))*Math.min(.08,c*.025)*(l.size||1),y=Math.sin(n*d)*Math.min(.12,c*.03)+Math.sin(n*.9+s.seed)*.03,(u==="bite"||u==="lunge")&&(r==="wind"?(f=-.45*Cn(o),p-=.1*o,x=1+.25*o):r==="act"&&(f=.5)),(u==="cast"||u==="shoot")&&(x=r==="wind"?1+.35*o:r==="act"?1.25:1,r==="wind"&&(f=-.2*o,y+=Math.sin(n*40)*.025*o)),u==="slam"&&(f=r==="wind"?-.35*Cn(o):r==="act"?.45:.2*(1-o),p+=r==="wind"?.35*o*(l.size||1):0),u.startsWith("sweep")){let _=u==="sweepL"?-1:1;m=r==="wind"?_*.8*Cn(o):r==="act"?_*(.8-1.7*Cn(o)):-_*.9*(1-o)}u==="spin"&&(m=r==="act"?o*Ue*(a.turns||2):0),r==="stag"&&(f=-.4,y+=Math.sin(n*30)*.08,x=.5),r==="open"&&(f=.25,x=1.35,p+=-.1,y+=Math.sin(n*3)*.1),r==="dead"&&(p-=s.st*.8,y+=s.st*1.4);let v=i.body,E=u==="spin"&&r==="act"?1:h;v.rotation.x+=(f-v.rotation.x)*h,v.rotation.z+=(y-v.rotation.z)*h,v.rotation.y+=(m-v.rotation.y)*E,v.position.y+=(p-v.position.y)*h;for(let _ of i.legs){let M=Math.sin(n*d+_.ph),w=Math.min(1,c*.45);_.rotation.x=_.bx+M*.65*w,_.rotation.z=_.bz+Math.sin(n*1.3+_.ph)*.04,_.el.rotation.x=_.be+Math.max(0,-Math.cos(n*d+_.ph))*.7*w}for(let _=0;_<i.arms.length;_++){let M=i.arms[_],w=M.bx+Math.sin(n*d*.9+_*2.1)*.35*Math.min(1,c*.4)+Math.sin(n*.8+_)*.08,g=M.bz*M.side,b=0,C=M.be;if(a&&a.arms?a.arms.includes(_):!0)if(u==="slam")r==="wind"?(w=(M.wp?-2.1:-2.8)*Cn(o),C=-.7):r==="act"&&(w=M.wp?-.45:-.7,C=M.wp?.3:-.1);else if(u.startsWith("sweep")){let P=u==="sweepL"?-1:1;r==="wind"?(w=M.wp?-.9:-1.4,b=P*1.1*Cn(o),C=M.wp?.2:-.5):r==="act"&&(w=M.wp?-.75:-1.45,b=P*(1.1-2.3*Cn(o)),C=M.wp?.6:-.05),g=0}else if(u==="bite"||u==="lunge")w=r==="wind"?.7*o:-1.5,C=r==="wind"?-1.4:-.1;else if(u==="cast"||u==="shoot")w=-1.2*(r==="wind"?Cn(o):1-(r==="rec"?o:0)),g=M.side*(.5+.8*(r==="wind"?o:1));else if(u==="combo"){let P=r==="act"?(s.st/(a.gap||.5)+_*.5)%1:0;w=r==="wind"?-2.2*Cn(o):r==="act"?-2.3+1.8*Cn(Math.min(1,P*1.6)):M.bx,C=M.wp?.15:-.3}else u==="spin"?(g=M.side*(M.wp?.9:1.5),w=-.2,C=0):u==="reach"&&(w=r==="wind"?-.6-o*.5:-1.57,C=r==="wind"?-1.6*o:0);(r==="stag"||r==="open")&&(g=M.side*.7,w=.3,C=-.2),M.rotation.x+=(w-M.rotation.x)*h,M.rotation.y+=(b-M.rotation.y)*h,M.rotation.z+=(g-M.rotation.z)*h,M.el.rotation.x+=(C-M.el.rotation.x)*h}for(let _ of i.wings){let M=Math.sin(n*13*_.rate+_.ph)*_.amp+Math.sin(n*2+_.ph)*.1;_.rotation.y=-_.side*(_.ry+M*.5),_.rotation.z=_.side*M*.45}for(let _ of i.spin)_.rotation[_.ax||"y"]+=t*(_.sp||1)*(r==="act"?2.5:1);for(let _ of i.sway)_.rotation.x=Math.sin(n*(_.fr||1.4)+(_.ph||0))*(_.am||.15),_.rotation.z=Math.cos(n*(_.fr||1.4)*.8+(_.ph||0))*(_.am||.15);if(e)for(let _ of i.eyes){let M=(n*.8+_.bp)%(3+_.bp*.4)<.16&&r!=="wind"?.12:1,w=_.r>.05?x:1;_.scale.set(w,w*M,w),_.parent.updateWorldMatrix(!0,!1),Dp.copy(_.parent.matrixWorld).invert(),Mu.copy(e).applyMatrix4(Dp).sub(_.position).normalize();let b=Np.clone().applyQuaternion(_.q0).angleTo(Mu);Lp.setFromUnitVectors(Np,Mu),Su.copy(_.q0),b>.001&&Su.slerp(Lp,Math.min(1,_.lim/b)),_.quaternion.slerp(Su,Math.min(1,t*7))}}var kp=Math.PI,bt=Math.cos,St=Math.sin,ge=(s,t=1,e)=>(i,n)=>{i.ball(.085*t,s,{p:[0,-n-.05*t,0],s:[1.05,1,.8]});for(let r=-1;r<2;r++)i.pill([r*.055*t,-n-.09*t,.015*t],[r*.07*t,-n-.2*t,.045*t],.034*t,.03*t,s,{n:6}),e&&i.cone(.022*t,.07*t,e,{p:[r*.073*t,-n-.245*t,.062*t],r:[kp-.4,0,0],n:5,flat:0});i.pill([.06*t,-n-.03*t,.03*t],[.11*t,-n-.1*t,.08*t],.032*t,.028*t,s,{n:6})},Xn=(s,t=1,e)=>(i,n)=>{i.ball(.1*t,s,{p:[0,-n,.035*t],s:[.95,.55,1.35]});for(let r=-1;r<2;r++)i.ball(.036*t,e??s,{p:[r*.06*t,-n-.015*t,.155*t],d:1})},In=(s,t,e,i,n,r,a={})=>{for(let o=0;o<t;o++){let l=t>1?o/(t-1)*2-1:0;s.pill([l*e,i,n-l*l*(a.bow??.04)],[l*e,i+r*(a.up?1:-1)*(o%2?.75:1),n-l*l*(a.bow??.04)],Math.abs(r)*.3,Math.abs(r)*.2,16050898,{n:5,k:1})}},Ci=(s,t,e,i,n=.03,r=2756640,a=.014)=>s.tube([[-t,e+n,i-t*.35],[-t*.5,e,i-t*.06],[t*.5,e,i-t*.06],[t,e+n,i-t*.35]],a,a,r,{n:5}),Ia={dummy(s){let t=s.part(null,[0,0,0],e=>{e.pill([0,0,0],[0,.8,0],.07,.06,5915712),e.lathe([[0,-.42],[.27,-.38],[.36,-.1],[.33,.15],[.22,.34],[0,.38]],11573856,{p:[0,1.14,0],c2:14337160}),e.pill([-.62,1.36,0],[.62,1.33,0],.06,.07,6967368);for(let i of[-1,1])for(let n=0;n<4;n++)e.pill([i*.64,1.35,0],[i*(.78+n*.02),1.27+n*.06,(n-1.5)*.05],.025,.01,14205048,{n:5,k:1});e.ball(.25,14338208,{p:[0,1.76,0],s:[1,.95,.95]}),e.tor(.33,.035,9067082,{p:[0,1.06,0],r:[1.57,0,0],n:14}),Ci(e,.1,1.65,.23,-.03,4202544),e.rbox(.13,.12,.03,.02,9067128,{p:[.12,1.2,.33],r:[0,.3,.2]})});s.eye(t,[-.09,1.81,.18],.075,{iris:4219040,lid:13152384}),s.eye(t,[.1,1.79,.185],.058,{iris:4219040}),s.sway.push(t),t.am=.04,s.hit(t,[0,1.76,0],.26,1.3).hit(t,[0,1.25,0],.33,1,0,[0,1.02,0]).hit(t,[-.75,1.35,0],.08,.6,1,[.75,1.33,0]).hit(t,[0,.1,0],.08,.6,1,[0,.8,0])},crawler(s){let i=s.part(null,[0,.5,0],n=>{n.ball(.33,10115698,{s:[1.1,.82,1.1],c2:13142672,p:[0,.02,0]}),n.ball(.26,14198944,{p:[0,-.09,.09],s:[1,.62,1.05]});for(let r=0;r<4;r++)n.pill([0,.24-r*.04,-.02-r*.1],[0,.36-r*.07,-.08-r*.13],.05-r*.006,.02,5910864,{n:6});n.ball(.17,2756640,{p:[0,-.12,.22],s:[1.1,.5,.8],jit:0}),In(n,5,.11,-.065,.355,.055,{bow:.03}),In(n,4,.08,-.18,.33,.04,{up:1,bow:.03})});[[0,.12,.27,.125,1],[-.21,.13,.19,.08,1],[.22,.1,.19,.085],[-.11,.26,.13,.055],[.12,.27,.12,.06]].forEach(([n,r,a,o,l],c)=>s.eye(i,[n,r,a],o,{iris:c%2?14721072:13647918,lim:.8,lid:l?5910864:void 0,face:[-r*.5,n*1.6,0]}));for(let n=0;n<6;n++){let r=n%2?1:-1,a=.2-(n>>1)*.2,o=s.leg(null,[r*.23,.5,a],.2,.34,.058,5910864,{bz:r*1,be:0,ph:n*2.1,key:"L",wrist:.9,hk:.6,end:(l,c)=>l.ball(.07,10115698,{p:[0,-c,0],s:[1,.7,1],d:1})});o.el.rotation.z=-r*1.15}s.hit(i,[0,0,0],.34).hit(i,[0,.14,.22],.2,1.35)},floater(s){let t=s.part(null,[0,0,0],e=>{e.ball(.26,8012392,{p:[0,.01,-.07],c2:11037324});for(let i=0;i<6;i++){let n=i*1.047;e.tube([[bt(n)*.13,-.14,St(n)*.13-.06],[bt(n)*.19,-.33,St(n)*.17-.08],[bt(n+.5)*.13,-.5-i%3*.06,St(n)*.13-.12]],.045,.02,i%2?12081778:10111592,{n:6}),e.ball(.032,14717082,{p:[bt(n+.5)*.13,-.5-i%3*.06,St(n)*.13-.12],d:1})}});s.eye(t,[0,.02,.05],.225,{iris:4894920,lim:.7,lid:8012392}),s.sway.push(t),s.hit(t,[0,.01,0],.28,1.1).hit(t,[0,-.33,-.06],.18,.7)},lurker(s){let e=s.part(null,[0,.44,0],i=>{i.lathe([[0,-.27],[.2,-.24],[.31,-.06],[.29,.14],[.18,.29],[0,.33]],6714942,{c2:10526800}),i.ball(.2,12630136,{p:[0,-.08,.13],s:[1.05,.95,.8]});for(let n=0;n<13;n++){let r=n*2.4,a=.06+n%4*.035;i.tube([[bt(r)*a,.24,St(r)*a-.03],[bt(r)*a*1.7,.46,St(r)*a*1.7-.04],[bt(r)*a*2.8,.6+n%3*.07,St(r)*a*2.8-.05]],.035,.008,n%2?11575376:8022648,{n:4})}i.ball(.13,2101276,{p:[0,-.04,.24],s:[1.25,.5,.6],jit:0}),In(i,5,.11,0,.315,.055)});s.eye(e,[-.11,.15,.2],.1,{iris:15781952,slit:1,glow:.4,lid:6714942}),s.eye(e,[.11,.13,.21],.08,{iris:15781952,slit:1,glow:.4,lid:6714942});for(let i of[-1,1])s.leg(null,[i*.14,.3,0],.13,.13,.075,4871730,{key:"G",end:Xn(4871730,.85,14207120)}),s.arm(e,[i*.28,.06,.03],.2,.22,.065,6714942,{end:ge(9081936,.95,15787728),key:"A",hr:.13});s.hit(e,[0,0,0],.31).hit(e,[0,.2,.06],.24,1.35)},skitter(s){let e=s.part(null,[0,.8,0],i=>{i.lathe([[0,-.26],[.17,-.22],[.23,-.05],[.17,.12],[.07,.22],[.055,.34],[0,.35]],13280408,{c2:15256252}),i.ball(.14,15785164,{p:[0,-.08,.12],s:[1,1.1,.8]}),Ci(i,.07,-.01,.215,.03,4200480)});s.eye(e,[-.13,.43,.06],.17,{iris:9066712,lid:13280408}),s.eye(e,[.15,.46,.05],.135,{iris:9066712});for(let i of[-1,1])s.leg(null,[i*.1,.66,0],.3,.3,.05,11569792,{bx:-.4,be:.8,key:"G",end:Xn(11569792,.9)}),s.arm(e,[i*.19,.06,.02],.12,.12,.042,13280408,{bz:.6,key:"A",end:ge(14728366,.7),hr:.1});s.hit(e,[0,-.05,0],.24).hit(e,[0,.1,0],.09,1.3,0,[0,.34,.02]).hit(e,[-.12,.43,.06],.19,1.6).hit(e,[.15,.45,.05],.16,1.6)},elder_crawler(s){Ia.crawler(s);let t=s.body.children[0];for(let e=0;e<7;e++){let i=e*.9;s.eye(t,[bt(i)*.25,.2+e%2*.05,-.1-e%3*.07],.05+e%3*.015,{iris:14721072,face:[-1,i,0],lim:1})}s.part(t,[0,0,0],e=>{for(let i of[-1,1])e.tube([[i*.16,.22,.02],[i*.32,.42,-.02],[i*.3,.6,.12]],.075,.02,14731432,{n:7}),e.tube([[i*.22,.16,-.12],[i*.4,.28,-.2],[i*.44,.42,-.12]],.05,.015,14731432,{n:6});e.ball(.12,9071186,{p:[.1,.27,-.12],s:[1,.4,1]})},"horn");for(let e of[-1,1])s.hit(t,[e*.18,.24,.02],.08,.6,1,[e*.31,.55,.06])},longarm(s){let i=s.part(null,[0,1.65,0],n=>{n.lathe([[0,-.62],[.17,-.56],[.2,-.25],[.29,.1],[.26,.36],[.1,.46],[0,.47]],6188172,{c2:8556724,s:[1,1,.85]}),n.ball(.2,11056332,{p:[0,0,.12],s:[.95,1.5,.7]}),n.pill([0,.4,.02],[0,.66,.2],.1,.11,6188172),n.ball(.22,6188172,{p:[0,.74,.24],s:[.9,1.12,.95],c2:8030378}),n.ball(.15,11056332,{p:[0,.68,.34],s:[1,.75,.7]}),Ci(n,.1,.62,.46,.04,1575964)});s.eye(i,[0,.84,.36],.115,{iris:15771696,glow:.5,lid:4279404}),s.eye(i,[-.13,.72,.38],.045,{iris:15245360,glow:.5});for(let n of[-1,1])s.arm(i,[n*.3,.26,0],.8,.8,.092,4279404,{bz:.14,be:-.25,end:ge(8688308,1.75),key:"A",c2:5595786,wrist:1.45,hr:.2}),s.leg(null,[n*.13,1.12,0],.5,.54,.095,4279404,{key:"G",end:Xn(4279404,1.35)});s.hit(i,[0,.14,0],.28).hit(i,[0,.05,0],.2,.9,0,[0,-.5,0]).hit(i,[0,.77,.26],.25,1.6)},eyeplant(s){let t=s.part(null,[0,0,0],i=>{i.tube([[0,.15,0],[.12,.55,0],[-.06,1,.03],[0,1.4,.06]],.2,.13,4422228,{n:9});for(let n=0;n<5;n++){let r=n*1.257;i.tube([[0,.26,0],[bt(r)*.32,.26,St(r)*.32],[bt(r)*.55,.05,St(r)*.55]],.13,.05,3365444,{n:7}),i.ball(.07,4422228,{p:[bt(r)*.56,.05,St(r)*.56],d:1})}});for(let i=0;i<5;i++){let n=i*1.257+.3,r=.65+i%3*.24,a=s.part(t,[0,r,.02],o=>{o.pill([0,0,0],[0,.1,.3],.05,.04,4422228,{n:6}),o.ball(.2,i%2?6859362:10507658,{p:[0,.13,.48],s:[.85,.28,1.15]})},"leaf"+i%2);a.rotation.y=n,s.eye(a,[0,.19,.5],.085,{iris:15224984,face:[-1,0,0],lim:1.2})}let e=s.part(t,[0,1.47,.1],i=>{for(let n=0;n<7;n++){let r=n/7*6.283;i.ball(.17,n%2?14182572:11028108,{p:[bt(r)*.27,St(r)*.27,0],r:[0,0,r],s:[1.15,.72,.35],glow:.05})}i.ball(.2,6957658,{s:[1,1,.6]})});s.eye(e,[0,0,.06],.19,{iris:15781960,glow:.3,lid:9058930}),s.sway.push(t),t.am=.07,s.hit(e,[0,0,0],.36,1.4).hit(t,[0,1.1,.02],.19,.9,0,[.06,.3,0]);for(let i=0;i<5;i++){let n=i*1.257;s.hit(t,[bt(n)*.1,.26,St(n)*.1],.13,.6,1,[bt(n)*.5,.1,St(n)*.5])}for(let i of t.children)i.children.length&&i!==e&&s.hit(i,[0,.15,.36],.15,.9,1,[0,.15,.56])},backcrawl(s){let i=s.part(null,[0,.72,0],n=>{n.pill([0,.02,-.36],[0,.04,.36],.2,.19,12099746,{mid:.24,c2:13941944});for(let r=0;r<4;r++)n.ball(.07,9732223,{p:[0,.22,-.3+r*.19],s:[1,.75,.9]});n.pill([0,.02,.42],[0,-.1,.58],.1,.1,12099746),n.ball(.2,12099746,{p:[0,-.18,.64],s:[.95,1.05,.9]}),n.ball(.14,14995656,{p:[0,-.2,.73],s:[1,1,.6]}),Ci(n,.08,-.09,.83,-.03,3149848)});s.eye(i,[-.085,-.25,.77],.07,{iris:11018292}),s.eye(i,[.085,-.25,.77],.07,{iris:11018292}),s.eye(i,[0,.12,-.48],.14,{iris:11018292,lid:9732223,face:[0,kp,0]});for(let n of[-1,1])for(let r of[-.3,.32]){let a=s.leg(null,[n*.17,.75,r],.36,.42,.078,9732223,{bz:n*.75,ph:(n+r*3)*1.6,key:"K",end:ge(13152428,1.1),wrist:1.2,hr:.14});a.el.rotation.z=-n*.8}s.hit(i,[0,.03,.15],.26).hit(i,[0,.03,-.22],.25).hit(i,[0,-.18,.66],.22,1.6)},winghead(s){let t=s.part(null,[0,0,0],e=>{e.ball(.3,13941934,{s:[.95,1.05,.95],c2:15785164}),e.ball(.17,13941934,{p:[0,-.24,.07],s:[1.15,.7,1]}),e.ball(.1,4855848,{p:[0,-.16,.24],s:[1.3,.5,.6],jit:0}),In(e,4,.07,-.13,.3,.035,{bow:.02}),e.ball(.055,15247512,{p:[0,-.03,.29]});for(let n of[-1,1])e.ball(.075,13941934,{p:[n*.28,-.02,0],s:[.5,1,.8]})});s.eye(t,[-.12,.1,.21],.09,{iris:3455116,lid:12098192}),s.eye(t,[.13,.06,.21],.07,{iris:3455116}),s.eye(t,[.02,.24,.17],.05,{iris:3455116});for(let e of[-1,1])for(let i=0;i<2;i++)s.wing(t,[e*.22,.14-i*.2,-.08],.5-i*.08,.36,14996708,{c2:11045032,ph:i*.8,key:"w"+i,n:3,rate:1.4,bone:12624056});s.hit(t,[0,0,.02],.33,1.1)},grove(s){Ia.longarm(s);let t=s.body.children[0];for(let e of[-1,1])s.arm(t,[e*.25,-.05,.06],.66,.7,.075,4279404,{bz:.5,be:-.6,end:ge(8688308,1.5),key:"A2",wrist:1.4,hr:.18});s.part(t,[0,.88,.2],e=>{for(let i of[-1,1])e.tube([[i*.1,0,0],[i*.3,.24,-.05],[i*.34,.5,.02]],.065,.025,8020040,{n:7}),e.tube([[i*.27,.2,-.05],[i*.5,.28,0],[i*.58,.44,.04]],.045,.018,8020040,{n:6}),e.ball(.13,4885082,{p:[i*.35,.54,.02],s:[1.2,.7,1.1]}),e.ball(.1,3832400,{p:[i*.6,.47,.04],s:[1.2,.7,1.1]})},"crownwood");for(let e of[-1,1])s.hit(t,[e*.1,.9,.2],.09,.6,1,[e*.34,1.38,.22]);for(let e=0;e<4;e++)s.eye(t,[(e-1.5)*.11,-.12+e%2*.17,.23],.055,{iris:15771696,glow:.4})},cloak(s){let e=s.part(null,[0,0,0],i=>{i.lathe([[.5,-.92],[.46,-.7],[.32,-.2],[.27,.12],[.16,.32],[0,.36]],2897504,{c2:6582440,n:14}),i.lathe([[0,-.27],[.2,-.24],[.29,-.04],[.27,.14],[.14,.3],[.03,.4],[0,.41]],4608646,{p:[0,.5,-.01],c2:7109300}),i.ball(.2,328714,{p:[0,.48,.13],s:[.95,1.05,.8],jit:0}),i.tor(.215,.035,7109300,{p:[0,.49,.17],s:[.95,1.08,1],n:16});for(let n=0;n<8;n++){let r=n*.785;i.pill([bt(r)*.44,-.84,St(r)*.44],[bt(r)*.46,-1.02-n%3*.07,St(r)*.46],.115,.045,2897504,{n:6})}i.tor(.23,.03,14200920,{p:[0,.24,0],r:[1.57,0,0],n:14})});s.eye(e,[-.075,.52,.24],.05,{iris:10143999,glow:.9,sclera:5929152}),s.eye(e,[.075,.49,.24],.04,{iris:10143999,glow:.9,sclera:5929152});for(let i of[-1,1])s.arm(e,[i*.27,.14,.04],.28,.3,.085,5267096,{bz:.3,end:ge(15261904,1.15),key:"A",wrist:1.35,hr:.15});s.sway.push(e),e.am=.06,s.hit(e,[0,.5,.02],.3,1.3).hit(e,[0,.12,0],.28,1,0,[0,-.25,0]).hit(e,[0,-.45,0],.4,.9,0,[0,-.68,0])},manyeye(s){let e=s.part(null,[0,1.12,0],i=>{i.lathe([[0,-.42],[.2,-.38],[.25,-.1],[.33,.18],[.28,.36],[.12,.44],[0,.45]],7627400,{c2:9470120,s:[1,1,.8]}),i.rbox(.28,.72,.05,.03,11028058,{p:[0,-.36,.21],r:[.08,0,0]}),i.eye(.05,{p:[0,-.2,.25],iris:15777872}),i.pill([0,.38,0],[0,.56,.02],.11,.12,7627400),i.ball(.24,7627400,{p:[0,.78,-.03],s:[1.05,1,.9]})});[[0,.76,.16,.15,1],[-.21,.7,.08,.12],[.21,.7,.07,.125],[-.11,.95,.06,.1],[.12,.96,.05,.095],[-.24,.89,-.05,.08],[.25,.9,-.06,.075]].forEach(([i,n,r,a,o],l)=>s.eye(e,[i,n,r],a,{iris:[3838168,4765816,13129896][l%3],lid:o?7627400:void 0,face:[-(n-.78)*1.6,i*3,0],lim:.8}));for(let i of[-1,1])s.arm(e,[i*.34,.22,0],.36,.38,.09,6443642,{end:ge(11575492,1.25),key:"A",wrist:1.3,hr:.16}),s.leg(null,[i*.14,.78,0],.33,.38,.11,5128288,{key:"G",end:Xn(5128288,1.3)});s.hit(e,[0,.12,0],.31).hit(e,[0,0,0],.24,.85,0,[0,-.22,0]).hit(e,[0,.82,.03],.32,1.5)},statue(s){let n=s.part(null,[0,.62,0],r=>{r.pill([0,0,-.3],[0,.04,.24],.28,.31,11055274,{mid:.33,c2:12897476,n:10,jit:.1}),r.rbox(.44,.16,.5,.07,8160898,{p:[0,.26,-.12],r:[.1,0,0]}),r.ball(.24,11055274,{p:[0,.2,.5],s:[1,1,.9],c2:12897476}),r.rbox(.36,.1,.16,.045,8160898,{p:[0,.3,.64]}),r.rbox(.1,.14,.1,.04,11055274,{p:[0,.16,.72]}),Ci(r,.09,.04,.7,-.03,3950148),r.ball(.14,5933672,{p:[.18,.32,-.2],s:[1.2,.4,1.4]}),r.ball(.1,5933672,{p:[-.2,.3,.1],s:[1,.4,1.3]});for(let[a,o]of[[-.12,-.28],[.16,.05],[0,-.42]])r.pill([a,.3,o],[a*1.3,.3,o+.14],.012,.012,5953752,{n:5,glow:.7})});s.eye(n,[-.1,.2,.69],.055,{iris:5953752,glow:.9}),s.eye(n,[.1,.2,.69],.055,{iris:5953752,glow:.9});for(let r of[-1,1])for(let a of[-.3,.3])s.leg(null,[r*.28,.62,a],.26,.28,.12,8160898,{bz:r*.3,ph:(r+a*4)*1.5,key:"K",end:Xn(11055274,1.4,12897476),wrist:1.1,hr:.15});s.hit(n,[0,.04,.1],.36).hit(n,[0,.02,-.28],.32).hit(n,[0,.2,.55],.27,1.4)},wingling(s){let t=s.part(null,[0,0,0],e=>{e.ball(.16,4747400,{s:[1,1,1.2],c2:7118e3,p:[0,0,-.03]}),e.tube([[0,-.02,-.18],[0,-.08,-.32],[0,0,-.44]],.07,.02,4747400,{n:6}),e.ball(.06,10142928,{p:[0,-.09,.05],s:[1.3,.8,1.3]}),In(e,2,.035,-.12,.13,.06)});s.eye(t,[0,.03,.08],.13,{iris:15777856,slit:1,glow:.3,lid:3560552});for(let e of[-1,1])s.wing(t,[e*.11,.06,-.03],.5,.34,6986924,{key:"w",rate:1.8,amp:.8,n:4,bone:2901588}),s.part(t,[e*.09,.16,-.02],i=>i.cone(.045,.14,4747400,{n:6,flat:0}),"ear").rotation.z=-e*.4;s.hit(t,[0,.01,0],.2,1.1).hit(t,[0,0,-.25],.13,.8)},reliquary(s){let n=s.part(null,[0,0,0],r=>{r.lathe([[0,-1.1],[.5,-1],[.62,-.5],[.72,.1],[.95,.65],[.86,1.05],[.4,1.26],[0,1.28]],11843754,{n:16,c2:13948614,s:[1,1,.82]}),r.tor(.46,.13,14200920,{p:[0,.35,.62],n:22,k:8});for(let a=0;a<8;a++){let o=a/8*6.28;r.ball(.05,5300432,{p:[bt(o)*.46,.35+St(o)*.46,.74],d:1,glow:.5})}r.ball(.36,11843754,{p:[0,1.52,.12],s:[.95,1.05,.92],c2:13948614}),r.rbox(.52,.13,.16,.05,8555140,{p:[0,1.56,.4]}),Ci(r,.13,1.32,.44,-.04,5265498,.02),r.tor(.56,.055,14200920,{p:[0,1.75,-.12],n:24,k:6,glow:.3});for(let a=0;a<8;a++){let o=a/8*6.28;r.pill([bt(o)*.42,-.95,St(o)*.36],[bt(o)*.46,-1.5-a%3*.22,St(o)*.4],.17,.06,8555140,{n:7})}for(let a of[-1,1])for(let o=0;o<4;o++)r.pill([a*.55,.95-o*.18,-.45],[a*(1.75-o*.22),1.75-o*.55,-.7],.16,.12,o%2?11843754:8555140,{n:7,sq:[1,1,.45]})});s.core=s.eye(n,[0,.35,.54],.38,{iris:4249800,glow:.5,lim:.5});for(let r of[-1,1])s.arm(n,[r*1.02,.8,.1],.68,.72,.22,8555140,{n:10,bz:.25,c2:11843754,wrist:1.35,end:ge(11843754,2.9),key:"A",hk:.4,hr:.36});s.hit(n,[0,.35,.58],.46,1.6);for(let r of[-1,1])s.hit(n,[r*.7,.85,-.5],.26,.4,1,[r*1.5,1.2,-.68]);for(let r=0;r<8;r+=2){let a=r/8*6.28;s.hit(n,[bt(a)*.42,-.95,St(a)*.36],.2,.4,1,[bt(a)*.46,-1.55,St(a)*.4])}s.hit(n,[0,.5,-.05],.85,.45).hit(n,[0,-.45,0],.66,.45).hit(n,[0,1.52,.1],.42,.45)},armor(s){let n=s.part(null,[0,1.3,0],r=>{r.lathe([[0,-.42],[.26,-.38],[.31,-.22],[.46,.08],[.44,.34],[.26,.48],[0,.5]],9077908,{c2:11183282,s:[1,1,.85],n:14}),r.rbox(.14,.72,.08,.03,10113592,{p:[0,.06,.36],r:[-.06,0,0]}),r.tor(.32,.06,10113592,{p:[0,-.24,0],r:[1.57,0,0],s:[1,.85,1],n:16}),r.ball(.27,9077908,{p:[-.5,.38,0],s:[1,.85,1]}),r.ball(.38,10113592,{p:[.54,.42,0],s:[1,.85,1],c2:12087376});for(let a=0;a<3;a++)r.pill([.4+a*.14,.68,0],[.38+a*.18,.86,0],.05,.02,15260872,{n:6});r.lathe([[0,-.2],[.21,-.18],[.24,0],[.21,.18],[.1,.26],[0,.27]],9077908,{p:[-.03,.68,.06],c2:11183282}),r.rbox(.34,.1,.12,.04,1312784,{p:[-.03,.7,.24],jit:0}),r.rbox(.05,.3,.06,.02,10113592,{p:[-.03,.74,.28]}),r.pill([-.03,.94,.02],[-.03,1.08,-.14],.06,.03,10113592,{n:6})});s.eye(n,[-.13,.7,.27],.055,{iris:16742448,glow:.9}),s.eye(n,[.08,.7,.27],.045,{iris:16742448,glow:.9}),s.eye(n,[.54,.46,.33],.12,{iris:16742448,lid:10113592}),s.arm(n,[-.54,.3,0],.36,.38,.12,5130328,{wp:1,be:-.6,key:"a1",c2:9077908,wrist:1.4,hr:.17,end:(r,a)=>{ge(5130328,1.4)(r,a),r.rbox(.11,1.15,.045,.02,12104896,{p:[0,-a-.08,.72],r:[1.45,0,0],c2:14210270}),r.rbox(.34,.08,.09,.03,10113592,{p:[0,-a-.07,.13],r:[1.45,0,0]})}}),s.guard=s.arm(n,[.58,.28,0],.34,.34,.14,5130328,{bx:-.7,be:-.8,key:"a2",c2:9077908,end:(r,a)=>{r.rbox(.8,1.05,.12,.1,9077908,{p:[-.12,-a+.05,.18],r:[1.45,0,0],c2:10113592}),r.tor(.3,.05,10113592,{p:[-.12,-a-.03,.2],r:[1.45,0,0],n:18}),r.eye(.16,{p:[-.12,-a-.03,.22],r:[1.45,0,0],iris:16742448,lid:9077908})}});for(let r of[-1,1])s.leg(null,[r*.18,.95,0],.4,.44,.14,5130328,{key:"G",c2:9077908,wrist:1.2,end:Xn(9077908,1.6,11183282)});s.hit(n,[0,.14,0],.43).hit(n,[0,-.18,0],.3,.8).hit(n,[-.03,.72,.06],.27,1.5).hit(n,[-.5,.38,0],.27,.8,1).hit(n,[.54,.42,0],.36,.8,1);for(let r of[-.36,-.12,.12])s.hit(s.guard.el,[r,-.28,-.18],.15,.5,1,[r,-.4,.52],1)},multiarm(s){let i=s.part(null,[0,1.2,0],n=>{n.lathe([[0,-.46],[.24,-.4],[.28,-.15],[.34,.2],[.32,.42],[.16,.54],[0,.55]],12091502,{c2:14197904,s:[1,1,.85],n:14}),n.ball(.24,15254700,{p:[0,0,.13],s:[.9,1.4,.75]}),n.tor(.28,.05,5915728,{p:[0,-.3,0],r:[1.57,0,0],s:[1,.85,1],n:16}),n.ball(.22,12091502,{p:[0,.72,.06],s:[1.35,.85,1],c2:14197904}),n.ball(.13,3149848,{p:[0,.62,.2],s:[1.4,.45,.6],jit:0}),In(n,6,.13,.65,.275,.045)});for(let n=0;n<3;n++)s.eye(i,[-.17+n*.17,.8+(n===1?.05:0),.19],n===1?.09:.065,{iris:14737480,glow:.3,lid:n===1?9196624:void 0});for(let n=0;n<3;n++)for(let r of[-1,1])s.arm(i,[r*.3,.4-n*.25,0],.34,.36,.08,9196624,{bz:.35+n*.3,be:-.7,key:"A"+(n===1),wp:n!==1,c2:12091502,wrist:1.35,hr:.14,end:n===1?ge(14197904,1.2):(a,o)=>{ge(14197904,1.05)(a,o),a.rbox(.09,.55,.035,.015,11579068,{p:[0,-o-.06,.36],r:[1.3,0,0]})}});for(let n of[-1,1])s.leg(null,[n*.15,.8,0],.34,.38,.115,9196624,{key:"G",end:Xn(14197904,1.35)});s.hit(i,[0,.22,0],.36).hit(i,[0,-.18,0],.3,.85).hit(i,[0,.74,.07],.28,1.6)},tall(s){let n=s.part(null,[0,2.05,0],r=>{r.lathe([[0,-.72],[.2,-.66],[.22,-.35],[.36,.15],[.36,.4],[.16,.54],[0,.55]],7762056,{c2:9867432,s:[1,1,.82],n:14}),r.lathe([[.37,-.02],[.42,.2],[.36,.44],[.16,.58]],6966358,{s:[1,1,.86],n:14});for(let a=0;a<5;a++)r.pill([-.26+a*.13,.42,-.28],[-.4+a*.2,-1.05-a%2*.16,-.46],.12,.09,9581630,{n:7,sq:[1,1,.5]});r.lathe([[0,-.16],[.2,-.14],[.24,.02],[.2,.2],[.1,.48],[.02,.74],[0,.75]],10130594,{p:[0,.76,.08],r:[.16,0,0],c2:12367554}),r.rbox(.34,.11,.12,.04,1050640,{p:[0,.8,.28],jit:0})});s.eye(n,[0,.8,.28],.085,{iris:16271432,glow:.9}),s.arm(n,[-.4,.34,0],.56,.58,.12,5392994,{wp:1,be:-.5,key:"a1",c2:7762056,wrist:1.45,hr:.2,end:(r,a)=>{ge(5392994,1.7)(r,a),r.pill([0,-a-.06,-.6],[0,-a-.12,1.4],.045,.045,5915704,{n:7}),r.rbox(.3,.7,.34,.08,10130594,{p:[0,-a-.1,1.4],r:[0,0,1.57],c2:12367554});for(let o of[-1,1])r.tor(.17,.035,9581630,{p:[o*.22,-a-.1,1.4],r:[0,1.57,0],n:12});r.cone(.17,.3,12367554,{p:[0,-a-.1,1.7],r:[1.57,0,0],n:8,flat:0})}}),s.arm(n,[.4,.34,0],.56,.58,.115,5392994,{bx:-.5,be:-.9,key:"a2",c2:7762056,wrist:1.4,end:ge(5392994,1.7),hr:.2});for(let r of[-1,1])s.leg(null,[r*.17,1.44,0],.66,.68,.13,5392994,{key:"G",hk:.9,end:Xn(5392994,1.7)});s.hit(n,[0,.22,0],.4).hit(n,[0,-.1,0],.26,.85,0,[0,-.5,0]).hit(n,[0,.78,.1],.25,1.6).hit(n,[0,1.05,.14],.13,1.2,0,[0,1.4,.2])},puppet(s){let e=s.part(null,[0,0,0],i=>{i.ball(.38,9192544,{s:[1.15,.9,1],c2:13138066}),i.ball(.26,15515844,{p:[0,-.12,.16],s:[1.1,.7,.8]}),Ci(i,.13,-.17,.36,.05,3806244,.018);for(let[n,r]of[[0,0],[1.57,0]])i.pill([-.52*bt(n),.52,-.52*St(n)],[.52*bt(n),.52,.52*St(n)],.045,.045,8017476,{n:7});for(let n=0;n<10;n++){let r=n*.628,a=bt(r)*.42,o=St(r)*.34;i.tube([[a*.6,-.2,o*.6],[a,-.6,o],[a*.8,-1.05-n%3*.14,o*.8]],.018,.012,15782112,{n:4,glow:.35}),i.ball(.04,14707352,{p:[a*.8,-1.07-n%3*.14,o*.8],d:1,glow:.2})}});s.eye(e,[0,.08,.22],.21,{iris:15755440,glow:.4,lid:9192544}),s.eye(e,[-.33,.1,.14],.09,{iris:15755440}),s.eye(e,[.33,.1,.14],.09,{iris:15755440});for(let i of[-1,1])s.arm(e,[i*.38,-.02,0],.34,.4,.075,9192544,{bz:1.1,end:ge(15517888,1.3),key:"A",wrist:1.35,hr:.16});s.hit(e,[0,0,.02],.43,1.2).hit(e,[0,-.55,0],.34,.6,1,[0,-.85,0])},executioner(s){Ia.tall(s);let t=s.body.children[0],e=6966358;s.part(t,[0,.42,0],i=>{for(let n of[-1,1]){i.ball(.36,e,{p:[n*.46,.02,0],s:[1,.8,1],c2:9070706});for(let r=0;r<3;r++)i.pill([n*(.34+r*.14),.22-r*.05,0],[n*(.4+r*.22),.5-r*.1,0],.06,.02,15260872,{n:6})}i.tor(.34,.05,14200920,{p:[0,-.85,0],r:[1.57,0,0],n:16}),i.ball(.09,15260872,{p:[.2,-.92,.28]}).ball(.075,15260872,{p:[-.05,-.94,.33]})},"pauld");for(let i of[-1,1])s.eye(t,[i*.46,.5,.3],.15,{iris:16271432,lid:e});s.hit(t,[-.46,.44,0],.36,.8).hit(t,[.46,.44,0],.36,.8)},bigwing(s){let t=s.part(null,[0,0,0],e=>{e.ball(.52,4533370,{p:[0,0,-.12],c2:6965936});for(let i=0;i<9;i++){let n=i/9*6.28;e.pill([bt(n)*.4,St(n)*.4,-.05],[bt(n)*.66,St(n)*.66,-.12],.1,.03,9070288,{n:7})}e.tube([[0,-.1,-.55],[0,-.35,-.85],[0,-.15,-1.15]],.2,.05,4533370,{n:8})});s.eye(t,[0,0,.06],.46,{iris:14698736,glow:.3,slit:1,lid:4533370});for(let e of[-1,1])for(let i=0;i<2;i++)s.wing(t,[e*.4,.18-i*.34,-.14],1.2-i*.3,.75,6964912,{c2:10119908,key:"w"+i,ph:i,rate:.6,n:5,bone:2890828});s.hit(t,[0,0,0],.57,1.05).hit(t,[0,-.15,-.6],.16,.7,1,[0,-.2,-1.05])},limbs(s){let e=s.part(null,[0,1,0],i=>{i.ball(.4,5654152,{c2:9072832,s:[1,.9,1]}),i.ball(.28,11837664,{p:[0,-.12,.16],s:[1.05,.7,.85]}),Ci(i,.13,-.18,.385,.05,1575980,.02)});for(let i=0;i<4;i++)s.eye(e,[-.22+i*.15,.1+i%2*.13,.32-Math.abs(i-1.5)*.06],.08+i%2*.035,{iris:6353120,glow:.5,lid:i===1?5654152:void 0});for(let i=0;i<8;i++){let n=i/8*6.28+.39,r=bt(n)<0?-1:1;if(i%2)s.arm(e,[bt(n)*.32,.03,St(n)*.3],.46,.48,.085,8020660,{bz:.9,be:-.4,end:ge(12364528,1.35),key:"A",wrist:1.4,hr:.17});else{let a=s.leg(null,[bt(n)*.28,1,St(n)*.26],.44,.7,.09,4470386,{bz:r*.8,bx:-St(n)*.6,be:0,ph:i,key:"L",end:(o,l)=>o.ball(.12,8020660,{p:[0,-l,0],s:[1,.7,1]}),hr:.13});a.el.rotation.z=-r*.75}}s.hit(e,[0,0,0],.42).hit(e,[0,.14,.24],.24,1.4)},splitter(s){let t=[11024512,7223464,3693736],e=s.part(null,[0,0,0],i=>{for(let n=0;n<3;n++){let r=n*2.09+.5;i.ball(.35,t[n],{p:[bt(r)*.26,St(r)*.26,-.05],c2:[14184624,10514656,7381224][n],glow:.04}),i.ball(.09,1837600,{p:[bt(r)*.3,St(r)*.3-.2,.24],s:[1.3,.5,.6],jit:0})}for(let n=0;n<6;n++){let r=n*1.047;i.tube([[bt(r)*.46,St(r)*.46,-.05],[bt(r)*.7,St(r)*.7,-.16],[bt(r+.4)*.86,St(r+.4)*.86,-.04]],.09,.035,8145056,{n:6}),i.ball(.055,14192880,{p:[bt(r+.4)*.86,St(r+.4)*.86,-.04],d:1,glow:.3})}});for(let i=0;i<3;i++){let n=i*2.09+.5;s.eye(e,[bt(n)*.28,St(n)*.28+.03,.19],.19,{iris:[16736440,12611839,6336767][i],glow:.4,lid:t[i]}),s.hit(e,[bt(n)*.26,St(n)*.26,0],.37)}},splitling(s){let t=s.part(null,[0,0,0],e=>{e.ball(.23,8534676,{c2:11561156,glow:.05});for(let i=0;i<5;i++){let n=i*1.257;e.pill([bt(n)*.17,St(n)*.17,-.02],[bt(n)*.34,St(n)*.34,-.1],.055,.03,8145056,{n:6})}});s.eye(t,[0,0,.08],.17,{iris:16736440,glow:.4,lid:8534676}),s.hit(t,[0,0,.01],.27)},phaser(s){let e=s.part(null,[0,1.35,0],i=>{i.lathe([[0,-.72],[.14,-.66],[.15,-.35],[.24,.1],[.23,.36],[.1,.5],[0,.51]],2760784,{c2:6048420,s:[1,1,.82]}),i.ball(.24,2760784,{p:[0,.72,.06],s:[.82,1.35,.85],c2:7101116});for(let n=0;n<4;n++)i.pill([-.12+n*.07,-.18+n%2*.2,.17],[-.05+n*.04,-.04+n%2*.2,.19],.016,.016,12101887,{n:5,glow:.9})});s.eye(e,[0,.93,.19],.075,{iris:16777215,sclera:9470176,glow:.9}),s.eye(e,[0,.72,.23],.105,{iris:16777215,sclera:9470176,glow:.9}),s.eye(e,[0,.5,.19],.06,{iris:16777215,sclera:9470176,glow:.9});for(let i of[-1,1])s.arm(e,[i*.23,.3,0],.5,.52,.07,3944560,{key:"A",wrist:1.3,hr:.16,end:(n,r)=>{ge(6048420,1.1)(n,r),n.pill([0,-r-.06,.06],[0,-r-.62,.2],.05,.012,12101887,{n:6,glow:.5})}}),s.leg(null,[i*.1,.68,0],.28,.32,.075,2760784,{key:"G",end:Xn(2760784,1.15)});s.hit(e,[0,.22,0],.26).hit(e,[0,0,0],.18,.85,0,[0,-.55,0]).hit(e,[0,.6,.07],.24,1.6,0,[0,.84,.07])},choir(s){let t=s.part(null,[0,0,0],e=>{e.ball(.6,4533370,{c2:6965936});for(let i=0;i<6;i++){let n=i*1.047;e.pill([bt(n)*.4,St(n)*.4,-.3],[bt(n)*.55,St(n)*.55,-.75],.13,.04,9070288,{n:7})}});s.core=s.eye(t,[0,0,.2],.5,{iris:16762952,glow:.4,lid:4533370});for(let e=0;e<2;e++){let i=s.part(t,[0,0,0],n=>{let r=1.05+e*.48;n.tor(r,.12,e?8017612:11308260,{n:32,k:8,glow:.06});for(let a=0;a<8;a++){let o=a/8*6.28;n.eye(.19,{p:[bt(o)*r,St(o)*r,.05],iris:e?6353120:16736416,glow:.4})}},"wheel"+e);i.ax="z",i.sp=e?-.5:.8,i.rotation.x=e?.35:-.2,s.spin.push(i);for(let n=0;n<8;n++){let r=n/8*6.28,a=r+.785,o=1.05+e*.48;s.hit(i,[bt(r)*o,St(r)*o,.02],.19,.5,1,[bt(a)*o,St(a)*o,.02])}}for(let e of[-1,1])s.wing(t,[e*.45,.2,-.3],1.8,1,8017612,{c2:11308260,rate:.4,n:5,key:"w"});s.hit(t,[0,0,.06],.66,1.5)},winged(s){let e=s.part(null,[0,0,0],i=>{i.ball(.58,9193064,{p:[0,0,-.12],c2:12876952});for(let n=0;n<9;n++){let r=n/9*6.28;i.tube([[bt(r)*.42,St(r)*.42,-.2],[bt(r)*.7,St(r)*.7,-.32],[bt(r+.3)*.82,St(r+.3)*.82,-.56]],.11,.035,6959698,{n:7}),i.ball(.055,14721204,{p:[bt(r+.3)*.82,St(r+.3)*.82,-.56],d:1})}});s.core=s.eye(e,[0,0,.07],.53,{iris:14700590,lim:.6,glow:.12,lid:9193064});for(let i=0;i<8;i++){let n=i/8*6.28+.2;s.eye(e,[bt(n)*.58,St(n)*.58,-.04+i%2*.05],.1+i%3*.03,{iris:15773752,face:[-St(n)*.7,bt(n)*.7,0],lim:.8})}for(let i of[-1,1])for(let n=0;n<4;n++)s.wing(e,[i*.48,.35-n*.22,-.2],1.5-n*.2,.4,15783138,{c2:13144242,n:3,da:.16,a0:.7-n*.42,key:"w"+n,ph:n*.9,rate:1.5,bone:11036808});s.hit(e,[0,0,-.02],.67).hit(e,[0,0,-.35],.55,.8,1)},brood(s){let i=s.part(null,[0,1.9,0],n=>{n.ball(1.38,10113636,{s:[1.1,.88,1.2],d:3,c2:13667984,jit:.05}),n.ball(1,14725284,{p:[0,-.42,.5],s:[1.1,.7,1],d:3}),n.ball(1.15,5910088,{p:[0,.12,-1.5],d:3,c2:10113636,s:[1.05,.95,1.1]});for(let r=0;r<12;r++){let a=r*2.4,o=.3+r%4*.17;n.ball(.2+r%4*.05,15250592,{p:[bt(a)*o,1.05-o*.3,-1.55+St(a)*o],glow:.12})}n.ball(.8,2362394,{p:[0,-.42,1.05],s:[1.1,.42,.75],jit:0}),In(n,9,.68,-.17,1.66,.24,{bow:.45}),In(n,8,.58,-.7,1.5,.2,{up:1,bow:.4});for(let r of[-1,1])n.tube([[r*.75,.85,.55],[r*1.25,1.35,.6],[r*1.2,1.85,1]],.23,.06,15389876,{n:8})});s.core=s.eye(i,[0,.42,1.28],.56,{iris:15767592,glow:.15,lim:.6,lid:5910088});for(let n=0;n<12;n++){let r=-1.65+n%6*.66,a=n<6?.3:.78;Math.abs(r)<.4||s.eye(i,[St(r)*(n<6?1.38:1.05),a+n%3*.1,bt(r)*(n<6?1.38:1.05)],.16+n%3*.06,{iris:n%2?14173230:15773752,face:[-.4,r,0],lim:.8,lid:n%3?void 0:5910088})}for(let n=0;n<8;n++){let r=n%2?1:-1,a=1-(n>>1)*.7,o=s.leg(null,[r*1.05,1.9,a],1.3,2.2,.24,5910088,{bz:r*1.15,be:0,ph:n*2.2,key:"L",n:9,c2:8011864,wrist:.75,hk:.55,end:(l,c)=>l.ball(.28,10113636,{p:[0,-c,0],s:[1.05,.7,1.05]}),hr:.3});o.el.rotation.z=-r*1.35}s.hit(i,[-.18,0,.05],1.28,1,0,[.18,0,.05]).hit(i,[0,.12,-1.5],1.18).hit(i,[0,.42,1.28],.6,1.4).hit(i,[-.4,-.4,.75],.72,1,0,[.4,-.4,.75]);for(let n of[-1,1])s.hit(i,[n*.8,.95,.57],.22,.6,1,[n*1.22,1.5,.78]);for(let n=0;n<2;n++)s.hit(i,[0,1,-1.3-n*.6],.42,1.2)},watcher(s){let n=s.part(null,[0,0,0],r=>{r.lathe([[0,-1.5],[.5,-1.4],[.92,-.8],[1.06,0],[.98,.8],[.62,1.38],[0,1.55]],4616298,{c2:8432792,n:18,s:[.95,1,.85]}),r.ball(.8,11061424,{p:[0,-.45,.35],s:[.9,1.15,.72]});for(let a of[-1,1])r.tube([[a*.4,1.3,0],[a*.95,1.85,-.1],[a*1,2.6,.15]],.19,.07,6967876,{n:8}),r.tube([[a*.8,1.7,-.08],[a*1.45,2,0],[a*1.7,2.45,.2]],.14,.05,6967876,{n:7}),r.ball(.3,4885090,{p:[a*1.02,2.65,.15],s:[1.2,.65,1.1]}),r.ball(.24,3963478,{p:[a*1.72,2.5,.2],s:[1.2,.65,1.1]});for(let a=0;a<8;a++){let o=a*.785;r.tube([[bt(o)*.5,-1.2,St(o)*.42],[bt(o)*.68,-1.95,St(o)*.55],[bt(o+.4)*.5,-2.6-a%3*.25,St(o)*.45]],.2,.06,2902604,{n:7})}});s.core=s.eye(n,[0,.55,.66],.52,{iris:16305208,glow:.4,slit:1,lid:2902604});for(let r=0;r<10;r++){let a=-1.3+r%5*.65,o=-.8+Math.floor(r/5)*.6;s.eye(n,[St(a)*.92,o,bt(a)*.84],.13+r%3*.05,{iris:16305208,glow:.4,face:[0,a,0],lid:r%3?void 0:4616298})}for(let r=0;r<6;r++){let a=r%2?1:-1;s.arm(n,[a*.88,.65-(r>>1)*.55,0],1.45,1.55,.19,2902604,{n:9,bz:.5+(r>>1)*.3,be:-.5,c2:4616298,wrist:1.4,end:ge(8432792,3.3),key:"A",hk:.55,hr:.4})}s.hit(n,[0,.55,0],.9,1,0,[0,-.55,.05]).hit(n,[0,1.05,0],.5).hit(n,[0,.56,.68],.55,1.4).hit(n,[0,-1.4,0],.6,.6,1,[0,-2.2,0]);for(let r of[-1,1])s.hit(n,[r*.45,1.4,0],.2,.6,1,[r*.98,2.5,.1]).hit(n,[r*.85,1.72,-.08],.18,.6,1,[r*1.7,2.45,.2])},saint(s){let r=s.part(null,[0,0,0],a=>{a.lathe([[0,-.25],[.5,-.2],[.62,.1],[.98,.65],[.96,.98],[.5,1.25],[0,1.3]],12896468,{n:18,c2:15133424,s:[1,1,.85]}),a.lathe([[1.3,-2.3],[1.15,-1.9],[.72,-.9],[.52,-.1]],3818608,{n:18,c2:7635124});for(let o=0;o<10;o++){let l=o*.628;a.pill([bt(l)*1.18,-2.1,St(l)*1.18],[bt(l)*1.22,-2.55-o%3*.16,St(l)*1.22],.32,.13,3818608,{n:7})}for(let o of[-1,1]){a.ball(.56,8028320,{p:[o*1.1,1,0],s:[1,.82,1],c2:10528964}),a.tor(.42,.07,14200920,{p:[o*1.12,.92,0],r:[1.57,o*.3,0],n:18}),a.pill([o*1.15,1.35,0],[o*1.42,1.95,0],.13,.03,14200920,{n:7});for(let l=0;l<3;l++)a.pill([o*(.5+l*.28),1,-.55],[o*(.55+l*.42),-1.9+l*.35,-1],.24,.2,5266576,{n:7,sq:[1,1,.5]})}a.tor(.64,.15,12896468,{p:[0,1.76,.05],n:24,k:9,c2:15133424});for(let o=0;o<12;o++){let l=o/12*6.28;a.pill([bt(l)*.82,1.76+St(l)*.82,-.15],[bt(l)*(1.1+o%2*.28),1.76+St(l)*(1.1+o%2*.28),-.15],.075,.025,14200920,{n:6,glow:.35})}a.rbox(.2,.95,.14,.05,14200920,{p:[0,.35,.82]}).rbox(.66,.2,.14,.05,14200920,{p:[0,.58,.85]})});s.core=s.eye(r,[0,1.76,.08],.6,{iris:4509920,glow:.35,lid:8028320}),s.arm(r,[-1.12,.92,0],.8,.82,.24,8028320,{wp:1,be:-.5,n:10,key:"a1",c2:12896468,wrist:1.35,hk:.6,hr:.36,end:(a,o)=>{ge(15133424,2.7)(a,o),a.pill([0,-o-.12,-1.3],[0,-o-.12,2.9],.07,.07,5916256,{n:8}),a.tor(.18,.05,14200920,{p:[0,-o-.12,2.7],n:12}),a.pill([0,-o-.12,2.95],[0,-o-.12,3.9],.24,.03,11072756,{n:8,glow:.45,sq:[.35,1,1]}),a.pill([0,-o-.12,2.95],[.5,-o-.12,3.35],.13,.03,11072756,{n:7,glow:.45}),a.ball(.14,11072756,{p:[0,-o-.12,-1.35],glow:.5})}}),s.arm(r,[1.12,.92,0],.8,.82,.24,8028320,{bx:-.6,be:-.7,n:10,key:"a2",c2:12896468,wrist:1.35,end:ge(15133424,2.7),hk:.6,hr:.36}),s.hit(r,[-.25,.72,0],.78,1,0,[.25,.72,0]).hit(r,[0,1.76,.06],.72,1.5).hit(r,[0,0,0],.58,1,0,[0,-.8,0]).hit(r,[0,-1.35,0],.88,.9).hit(r,[0,-1.75,0],1.05,.8);for(let a of[-1,1])s.hit(r,[a*1.1,1,0],.54,.8,1).hit(r,[a*.75,.9,-.55],.34,.5,1,[a*.95,-1.6,-.95])},crowned(s){let r=s.part(null,[0,2.6,0],o=>{o.lathe([[0,-.75],[.7,-.68],[.86,-.3],[1.2,.5],[1.12,1],[.6,1.3],[0,1.35]],8154230,{n:18,c2:10522776,s:[1,1,.85]}),o.ball(.8,12100772,{p:[0,.1,.42],s:[.95,.9,.75]});for(let l of[-1,1]){o.ball(.7,9581626,{p:[l*1.22,1.05,0],s:[1.05,.82,1.05],c2:12080208}),o.tor(.56,.09,15251528,{p:[l*1.24,.92,0],r:[1.57,l*.25,0],n:20});for(let c=0;c<3;c++)o.pill([l*(.95+c*.28),1.5-c*.1,0],[l*(1+c*.4),2-c*.2,0],.12,.035,15390904,{n:7})}o.ball(.48,6180442,{p:[0,1.62,.2],s:[1,1.05,.95],c2:8811646}),o.ball(.3,12100772,{p:[0,1.46,.44],s:[1.05,.7,.7]}),Ci(o,.2,1.38,.66,-.07,2363416,.03),o.lathe([[.46,-.14],[.54,.1],[.5,.16]],15251528,{p:[0,1.98,.18],n:18,glow:.1}),o.tor(.48,.08,15251528,{p:[0,1.9,.18],r:[1.57,0,0],n:20,glow:.1});for(let l=0;l<7;l++){let c=l/7*6.28+.2;o.pill([bt(c)*.49,2.08,.18+St(c)*.49],[bt(c)*.58,2.42+l%3*.14,.18+St(c)*.58],.1,.03,15251528,{n:6,glow:.12}),o.ball(.06,l%2?16736320:6344928,{p:[bt(c)*.56,2.03,.18+St(c)*.56],d:1,glow:.4})}for(let l=0;l<7;l++)o.pill([-1+l*.33,1,-.75],[-1.6+l*.53,-2.2-l%2*.25,-1.45],.3,.24,9581626,{n:7,sq:[1,1,.5]});o.tor(.82,.14,15251528,{p:[0,-.45,0],r:[1.57,0,0],s:[1,.85,1],n:24,k:7});for(let l=0;l<5;l++)o.pill([-.56+l*.28,-.55,.62],[-.62+l*.31,-1.25,.74],.17,.13,l%2?8154230:9581626,{n:7,sq:[1,1,.5]})});s.core=s.eye(r,[0,.45,.92],.44,{iris:16734760,glow:.4,lid:9581626});for(let o=0;o<3;o++)s.eye(r,[-.24+o*.24,1.7+(o===1?.06:0),.6],o===1?.13:.105,{iris:16734760,glow:.8,lid:6180442});let a=[(o,l)=>{o.rbox(.3,2.5,.09,.04,12630216,{p:[0,-l-.12,1.6],r:[1.5,0,0],c2:14736100}),o.rbox(.85,.16,.18,.06,15251528,{p:[0,-l-.12,.32],r:[1.5,0,0]})},(o,l)=>{o.pill([0,-l-.12,-.25],[0,-l-.12,1.4],.085,.085,5915704,{n:8}),o.ball(.46,10130594,{p:[0,-l-.12,1.7],c2:12367554});for(let c=0;c<6;c++)o.pill([bt(c*1.05)*.38,-l-.12+St(c*1.05)*.38,1.7],[bt(c*1.05)*.68,-l-.12+St(c*1.05)*.68,1.7],.11,.03,15251528,{n:6})},(o,l)=>{o.pill([0,-l-.12,-.9],[0,-l-.12,1.9],.075,.075,5915704,{n:8}),o.rbox(1.2,.8,.12,.06,12630216,{p:[0,-l-.12,1.7],r:[1.57,0,0],c2:14736100}),o.rbox(.24,.9,.2,.06,15251528,{p:[0,-l-.12,1.7],r:[1.57,0,0]})}];for(let o=0;o<6;o++){let l=o%2?1:-1,c=o>>1;s.arm(r,[l*(1.24-c*.16),.95-c*.5,0],.78,.8,.24,6180442,{bz:.3+c*.28,be:-.6,wp:1,n:10,key:"a"+c,c2:8154230,wrist:1.35,hk:.6,hr:.36,end:(h,u)=>{ge(12100772,2.6)(h,u),a[c](h,u)}})}for(let o of[-1,1])s.leg(null,[o*.5,1.95,0],.85,.9,.34,6180442,{n:10,key:"G",c2:8154230,wrist:1.1,hr:.4,end:(l,c)=>{l.ball(.42,8154230,{p:[0,-c+.06,.14],s:[1,.6,1.4]});for(let h=-1;h<2;h++)l.ball(.15,12100772,{p:[h*.24,-c+0,.64]})}});s.hit(r,[-.12,.5,.02],1.05,1,0,[.12,.5,.02]).hit(r,[0,.45,.95],.46,1.4).hit(r,[0,1.7,.22],.56,1.5,0,[0,2.1,.2]).hit(r,[-.75,.4,-.95],.34,.5,1,[-1.2,-1.9,-1.4]).hit(r,[.75,.4,-.95],.34,.5,1,[1.2,-1.9,-1.4]).hit(r,[0,.4,-.9],.34,.5,1,[0,-1.9,-1.4]).hit(r,[0,-.35,0],.85,.9).hit(r,[-1.22,1.05,0],.68,.7).hit(r,[1.22,1.05,0],.68,.7)},harbinger(s){let n=s.part(null,[0,0,0],r=>{r.tube([[0,.8,.5],[0,.35,.1],[0,-.3,-.15],[0,-1,-.5],[0,-2.1,-1.4],[.3,-2.8,-2.7]],.5,.1,3680878,{n:14,c2:6048432,rf:a=>.78*(1-a)**.6+.09}),r.ball(.5,12364543,{p:[0,-.05,.32],s:[.95,1.5,.7]});for(let a=0;a<8;a++)r.pill([0,.8-a*.34,-.5-a*.15],[0,1-a*.34,-.9-a*.17],.13-a*.008,.03,12364543,{n:6,glow:.25});r.ball(.74,3680878,{p:[0,1.2,.6],d:3,c2:6048432});for(let a of[-1,1])r.tube([[a*.4,1.7,.5],[a*.95,2.2,.3],[a*.85,2.95,.75]],.21,.05,12364543,{n:9,glow:.15}),r.tube([[a*.55,1.45,.3],[a*1.15,1.6,.1],[a*1.4,2,.35]],.14,.04,12364543,{n:7,glow:.15})});s.core=s.eye(n,[0,1.25,1.08],.44,{iris:16732364,glow:.55,lid:3680878}),[[-.46,1.45,.98,.2],[.48,1.42,.97,.22],[-.4,1,1.06,.17],[.4,.98,1.06,.16],[0,1.8,.92,.19],[-.66,1.15,.78,.16],[.68,1.12,.78,.15]].forEach(([r,a,o,l],c)=>s.eye(n,[r,a,o],l,{iris:6353120,glow:.5,lid:c%3?void 0:3680878}));for(let r of[-1,1])s.wing(n,[r*.5,.5,-.2],4.6,2.3,4864152,{c2:8151260,n:6,da:.24,a0:.6,rate:.22,amp:.7,key:"W",bone:12364543}),s.wing(n,[r*.4,-.4,-.4],2.8,1.5,5915304,{c2:9203944,n:4,a0:0,rate:.25,amp:.6,ph:1,key:"w2",bone:12364543}),s.arm(n,[r*.66,.35,.3],.9,1,.19,6048432,{n:9,bz:.4,be:-.9,end:ge(12364543,2.8),key:"A",wrist:1.4,hk:.6,hr:.36});s.hit(n,[0,.35,.15],.66,1,0,[0,-.4,-.1]).hit(n,[0,1.23,.68],.8,1.4).hit(n,[0,-.4,-.2],.48,.9,0,[0,-1.2,-.65]).hit(n,[0,-1.2,-.65],.34,.7,1,[0,-2.1,-1.4]).hit(n,[0,-2.1,-1.4],.22,.7,1,[.2,-2.6,-2.3]);for(let r of[-1,1])s.hit(n,[r*.45,1.8,.47],.22,.6,1,[r*.88,2.75,.62])},tendril(s){let t=[],e=null;for(let n=0;n<6;n++){let r=.46-n*.055,a=s.part(e,[0,n?.85:0,0],o=>{o.pill([0,0,0],[0,.85,0],r,r-.055,10105938,{n:11,c2:13658744,k:3});for(let l=0;l<2;l++)o.tor(r*.97,.055,6954554,{p:[0,.24+l*.4,0],r:[1.57,0,0],n:14,k:6});o.ball(.07,15769760,{p:[0,.45,r*.95],glow:.2})},"t"+n);t.push(a),e=a,s.hit(a,[0,.05,0],r,n>4?1.2:1,0,[0,.82,0])}s.eye(e,[0,.98,.08],.36,{iris:15227504,glow:.3,lid:6954554}),s.hit(e,[0,.98,.08],.38,1.3);let i=s.hits.splice(1,1)[0];s.hits.unshift(i),s.segs=t},egg(s){let t=s.part(null,[0,.4,0],e=>{e.ball(.34,14724248,{s:[1,1.25,1],glow:.1,c2:16176316}),e.eye(.17,{p:[0,.06,.21],iris:15249464,lid:13142656})});s.sway.push(t),t.fr=6,t.am=.08}};var ev={maud(s){let n=s.part(null,[0,0,0],r=>{r.lathe([[.48,0],[.5,.08],[.42,.45],[.32,.85],[.24,1.1],[0,1.18]],6967952,{c2:10124480,n:16});for(let a=0;a<9;a++){let o=a*.698;r.ball(.12,6967952,{p:[Tu(o)*.44,.07,Eu(o)*.44],s:[1,.8,1]})}r.pill([0,1.1,0],[-.02,1.42,.06],.12,.12,14204588),r.ball(.27,14204588,{p:[-.03,1.66,.1],s:[1,1.02,.95],c2:15521476}),r.ball(.31,6967952,{p:[-.03,1.74,0],s:[1.05,1,.95],c2:10124480}),r.tor(.27,.055,10124480,{p:[-.03,1.7,.13],n:18,k:7,s:[1,1.05,1]}),r.pill([-.03,1.98,-.06],[.06,2.18,-.24],.13,.05,10124480),Ci(r,.09,1.55,.335,.035),r.ball(.05,15247512,{p:[-.03,1.61,.345]});for(let a of[-1,1])r.ball(.05,14719640,{p:[-.03+a*.15,1.6,.28],s:[1,.7,.5]});r.tor(.24,.05,14200920,{p:[0,1.14,.02],r:[1.5,0,0],n:16}),r.pill([.5,.02,.24],[.52,1.72,.22],.045,.04,6967874),r.tor(.16,.04,14200920,{p:[.52,1.88,.22],n:16})});s.eye(n,[-.03,1.76,.29],.125,{iris:7910504,lid:14204588}),s.eye(n,[.52,1.88,.22],.11,{iris:15777864,glow:.5}),s.arm(n,[.26,1,.06],.26,.26,.085,6967952,{bx:-.7,be:-.5,bz:.35,c2:10124480,wrist:1.3,key:"a",end:ge(14204588,1.1)}),s.arm(n,[-.26,1,.06],.26,.26,.085,6967952,{bz:.22,c2:10124480,wrist:1.3,key:"a",end:ge(14204588,1.1)})},harrow(s){let i=s.part(null,[0,0,0],n=>{n.lathe([[0,.62],[.38,.66],[.46,.85],[.56,1.2],[.5,1.5],[.24,1.64],[0,1.66]],8014400,{c2:10512982,n:18,s:[1,1,.85]}),n.rbox(.66,.85,.1,.05,4863040,{p:[0,.96,.42],r:[-.05,0,0]}),n.rbox(.3,.2,.05,.03,6966360,{p:[0,.78,.48]});for(let r of[-1,1])n.pill([r*.22,.68,0],[r*.24,.2,0],.2,.17,4471376),n.ball(.19,3024438,{p:[r*.25,.1,.07],s:[1,.62,1.4]}),n.pill([r*.22,1.58,.3],[r*.2,1.3,.44],.035,.035,4863040);n.ball(.26,12620928,{p:[0,1.76,.1],s:[1.1,.95,.95],c2:14200986}),n.ball(.075,14194816,{p:[0,1.76,.36]});for(let r of[-1,1])n.pill([0,1.67,.34],[r*.17,1.61,.28],.055,.03,11032634);n.lathe([[0,-.3],[.1,-.27],[.2,-.1],[.21,.02],[0,.06]],11032634,{p:[0,1.6,.16],s:[1,1,.75],c2:13138e3,n:14}),n.tor(.262,.045,3813444,{p:[0,1.86,.1],r:[1.5,0,0],n:18,s:[1.1,1,1]})});s.eye(i,[-.13,1.86,.31],.1,{iris:16754744,lid:12620928}),s.eye(i,[.13,1.86,.31],.1,{iris:16754744,lid:12620928}),s.eye(i,[0,1.12,.47],.11,{iris:16752688,glow:.6,lid:4863040}),s.arm(i,[-.56,1.36,0],.36,.36,.16,12620928,{be:-.9,wrist:1.3,key:"a1",end:(n,r)=>{ge(5915728,1.9)(n,r),n.pill([0,-r-.1,-.1],[0,-r-.1,.55],.04,.04,6966336),n.rbox(.24,.22,.4,.06,10130594,{p:[0,-r-.1,.6],r:[0,1.57,0]})}}),s.arm(i,[.56,1.36,0],.36,.36,.16,12620928,{bx:-.4,be:-.7,wrist:1.3,key:"a2",end:ge(5915728,1.9)}),s.arm(i,[.46,1.05,.14],.22,.24,.09,12620928,{bx:-.9,be:-.9,wrist:1.3,key:"a3",end:ge(12620928,1.1)})},wen(s){let n=s.part(null,[0,0,0],r=>{r.lathe([[.5,0],[.53,.08],[.4,.5],[.27,1],[.22,1.24],[.1,1.34],[0,1.35]],3957880,{c2:7645364,n:16}),r.tor(.5,.05,14211296,{p:[0,.08,0],r:[1.57,0,0],n:20}),r.pill([0,1.3,0],[0,1.46,.02],.1,.1,15261908),r.ball(.26,15261908,{p:[0,1.66,.05],s:[.95,1.08,.95]}),r.ball(.29,13949160,{p:[0,1.74,-.03],s:[1.02,1,.92]});for(let a of[-1,1])r.tube([[a*.22,1.76,.02],[a*.33,1.5,.03],[a*.29,1.2,.08]],.1,.055,13949160,{n:7});r.ball(.13,13949160,{p:[0,2.05,-.08]}),r.tor(.262,.06,11024988,{p:[0,1.7,.06],r:[1.57,0,0],n:18,s:[.96,.97,1.25]}),r.pill([-.2,1.68,-.2],[-.32,1.42,-.3],.06,.035,11024988),r.ball(.04,14723232,{p:[0,1.6,.305]}),Ci(r,.06,1.52,.29,.02)});for(let r of[-1,1]){let a=s.arm(n,[r*.23,1.12,.06],.26,.26,.075,3957880,{bx:-1.1,be:-.9,bz:-.02,c2:7645364,wrist:1.35,key:"a",end:ge(15261908,1.15)});s.eye(a.el,[0,-.34,-.05],.075,{iris:5808360,lim:2})}},pell(s){let i=s.part(null,[0,0,0],n=>{n.lathe([[0,.14],[.24,.17],[.28,.32],[.2,.54],[.1,.62],[0,.63]],12622408,{c2:14728808,n:14}),n.rbox(.13,.12,.03,.02,9067128,{p:[.1,.34,.25],r:[0,.3,.2]});for(let r of[-1,1])n.pill([r*.11,.2,0],[r*.12,.08,0],.075,.07,13939874),n.ball(.09,6965848,{p:[r*.12,.05,.04],s:[1,.6,1.4]}),n.ball(.07,13939874,{p:[r*.32,.88,.01],s:[.5,1,.8]});n.ball(.33,13939874,{p:[0,.9,.02],s:[1.05,.95,.97],c2:15519934}),n.ball(.31,5256784,{p:[0,1,-.06],s:[1.06,.92,.95]});for(let r=0;r<7;r++){let a=r*.9;n.pill([Tu(a)*.16,1.2,Eu(a)*.14-.04],[Tu(a)*.28,1.36+r%3*.05,Eu(a)*.24-.04],.085,.025,6833768,{n:6})}Ci(n,.12,.75,.32,.04),In(n,2,.03,.765,.325,.04,{bow:0}),n.ball(.035,15245456,{p:[.01,.84,.345]})});s.eye(i,[-.12,.95,.24],.115,{iris:6967480}),s.eye(i,[.14,.94,.24],.09,{iris:6967480}),s.eye(i,[.02,1.11,.23],.06,{iris:6967480});for(let n of[-1,1])s.arm(i,[n*.2,.5,.02],.13,.14,.055,12622408,{bz:.5,c2:13939874,wrist:1.2,key:"a",end:ge(13939874,.85)})},odo(s){let i=s.part(null,[0,0,0],n=>{n.lathe([[.4,.02],[.42,.1],[.42,.45],[.34,.85],[.22,1.05],[0,1.1]],7105620,{c2:10525300,n:16}),n.tor(.4,.035,13150304,{p:[0,.48,0],r:[1.57,0,0],n:18}),n.ball(.25,13415580,{p:[0,1.24,.05],s:[1,.98,.95]}),n.ball(.085,14195848,{p:[0,1.25,.3]}),n.lathe([[0,-.62],[.07,-.56],[.2,-.22],[.25,0],[.2,.1],[0,.12]],14998732,{p:[0,1.14,.16],s:[1,1,.62],n:14,c2:16051936});for(let r of[-1,1])n.pill([0,1.17,.33],[r*.15,1.13,.28],.05,.035,16051936);n.lathe([[.27,-.04],[.44,-.03],[.45,.02],[.27,.04]],5918790,{p:[0,1.42,.02],n:20}),n.lathe([[.27,0],[.29,.2],[.26,.4],[.12,.47],[0,.47]],5918790,{p:[0,1.42,.02],n:16,c2:7892062}),n.tor(.285,.035,10111568,{p:[0,1.48,.02],r:[1.57,0,0],n:18})});s.eye(i,[-.1,1.32,.23],.06,{iris:9069120,lid:13415580}),s.eye(i,[.1,1.32,.23],.06,{iris:9069120,lid:13415580}),s.eye(i,[0,1.68,.26],.13,{iris:11565642,lid:5918790});for(let n of[-1,1])s.arm(i,[n*.34,.9,0],.26,.27,.09,7105620,{bz:.28,c2:10525300,wrist:1.3,key:"a",end:ge(13415580,1.15)})}},Tu=Math.cos,Eu=Math.sin,us=class{constructor(t,e){this.R=t,this.G=t.G,this.o=e,this.pos=O(e.at[0],0,e.at[1]),this.pos.y=t.ground(e.at[0],e.at[1]);let i=this.model=new qn("npc_"+e.look);ev[e.look](i),t.g.add(i.root),this.def={fly:void 0,gait:6},this.t=Math.random()*9,this.seed=1,this.state="move",this.st=0,this.atk=null,this.spd=0,this.yaw=e.ry||0,this.goal=null,this.head=O(),this.queue=[],t.npcs=t.npcs||{},t.npcs[e.look]=this,t.cyl(this.pos.x,this.pos.z,this.pos.y,this.pos.y+1.6,.28,{dyn:1}),this.col=t.dyn[t.dyn.length-1],this.T=t.thing({pos:O(this.pos.x,this.pos.y+1.2,this.pos.z),r:.9,use:()=>this.talk()}),t.ups.push(n=>this.update(n)),this.near=!1}height(){return{maud:2.45,harrow:2.35,wen:2.45,pell:1.75,odo:2.25}[this.o.look]}say(t){this.queue=Array.isArray(t)?[...t]:[t],this.next()}next(){let t=this.queue.shift();t&&(this.G.speaker=this,this.G.ui.speak(this.o.name,this.sp||=O(),t),this.G.ui.sp.pitch={maud:1.1,harrow:.6,wen:1.4,pell:2,odo:.85}[this.o.look])}talk(){if(this.G.speaker===this&&this.G.ui.sp){this.G.ui.sp.s=0;return}let t=this.o.lines(this.G,this);t&&this.say(t)}walk(t,e){this.goal=O(t,0,e)}update(t){this.t+=t;let e=this.G.player.feet,i=0;if(this.goal){let r=this.goal.x-this.pos.x,a=this.goal.z-this.pos.z,o=Math.hypot(r,a);o<.2?this.goal=null:(i=Math.min(2.6,o*3),this.pos.x+=r/o*i*t,this.pos.z+=a/o*i*t,this.pos.y=this.R.ground(this.pos.x,this.pos.z,this.pos.y+.8),this.yaw+=xi(this.yaw,Math.atan2(r,a))*Math.min(1,t*5))}let n=this.pos.distanceTo(e);!this.goal&&n<7&&(this.yaw+=xi(this.yaw,Math.atan2(e.x-this.pos.x,e.z-this.pos.z))*Math.min(1,t*2.5)),this.spd=he(this.spd,i,6,t),n<26&&hs(this,t,n<14?this.G.player.head:null),this.model.root.position.copy(this.pos),this.model.root.rotation.y=this.yaw,this.T.pos.set(this.pos.x,this.pos.y+1.1,this.pos.z),this.col.x=this.pos.x,this.col.z=this.pos.z,this.sp&&this.sp.set(this.pos.x,this.pos.y+this.height()+.32,this.pos.z),n<3.2&&!this.near&&!this.goal&&!this.G.ui.sp&&this.G.playing&&(this.near=!0,this.talk()),n>9&&(this.near=!1,this.G.speaker===this&&n>13&&this.G.ui.sp&&(this.G.ui.sp.s=0))}};var Pa=s=>s.input.xr||s.input.fixed,iv=(s,t,e,i)=>{let n=s.save.quests;return n["t_"+t]?i:(n["t_"+t]=1,e)},Er={maud:(s,t)=>{let e=s.save,i=e.tut;if(i===0)return null;if(i<7)return[["","Run at it. Push the ground away with both hands.","The veil is shy of slow things.","Go on. He is stuffed with regret, mostly.","Put the blade between you. Then answer.","Chests here lock themselves. Your pack knows.","It is only curious. So is a fire."][i]];if(i===7)return["You closed it. Gently, I hope.","Harrow has been awake all night over something bright."];if(e.ended)return["You kept looking back at it. Nobody ever thought to do that.","Sleep well up there."];let n=Object.keys(e.bosses).length;return[["Five places are holding this one together.","Something sits in each of them. You will have to be rude."],["The Brood Mother had names for all of them, you know.","The forest is next. Do not count the trees twice."],["The Watcher is gone and I still feel watched.","I have decided it is the sky."],["The Saint never had a face. We gave it one, on feast days."],["He was a good king. Then he was several."],["The Harbinger told you to turn back.","I would think about who it was trying to protect.","There is a new arch. I did not build it."]][Math.max(0,Math.min(5,n-1))]},harrow:s=>{let t=s.save;return t.tut<7?["Forge is hot. You are not ready. Go see Maud."]:t.tut===7?(s.story.giveLight(),["This is not steel. The moon dropped it, once, and I kept it warm.","It wakes for the great ones only. It will come to you when one stands up.","Everything smaller, you do by hand. Bring me shards and I will help."]):(s.later(.2,()=>s.ui.openShop("forge",O(-6.2,1.55,-4.9),Math.PI/2-.5)),[iv(s,"smith","Touch the anvil when you want work done.",["Hm. What broke.","Third arm is new. Useful.","I hammer. It listens.","Do not feed the well."][Math.floor(Math.random()*4)])])},wen:s=>{let t=s.quests,e=t.stage("keep");if(e===0)return t.set("keep",1),["The children left things behind. Five small things, in five bad places.","I would go, but I cannot see. I can only watch."];let i=t.keepsakes();return e===1&&i>=5?(t.finishKeep(),["All five. They fit in my hands exactly.","They were never lost children. They were what the moon remembered of children.","Take this. It is mostly warm."]):e===1?[`${i} of five. I will hold still until you find the rest.`]:["I can hear them again. Thank you. It is awful."]},pell:s=>{let t=s.quests,e=t.stage("small");return e===0?(t.set("small",1),["I am the oldest. They only stopped my outside.","There are too many little ones in the fields. Twenty fewer would be polite."]):e===1&&t.count("small")>=20?(t.finish("small",[["shard",6],["hopes",60],["broth",1]]),["I counted. You did twenty.","I also counted your eyes. Just checking."]):[e===1?`${Math.min(20,t.count("small"))} of twenty. I can wait. I am good at it.`:"Do you ever feel like someone is remembering you wrong?"]},odo:s=>{let t=s.save,e=Object.keys(t.bosses).length;return[["I used to paint the moon. It blinked, and I had to start again."],["Someone lit the lamps on the mountain. South arch.","If you kneel up there, it trades. It likes Hopes. You drop them like crumbs."],["I have painted it four hundred times.","In every one, it is looking slightly past me."],["Past me, I said. Not at me.","As if there is something behind the village."],["I turned around, once, to see what it was looking at.","I do not paint that way anymore."],["Whatever you find up there, ask it how long it has been awake."],["Its eye is a different colour now.","I know that colour. Look at the back of your hand."]][t.ended?6:Math.min(5,t.tut<7?0:e)]}},wc=class{constructor(t){this.G=t}get q(){return this.G.save.quests}stage(t){return this.q[t]?.s||0}count(t){return this.q[t]?.n||0}set(t,e){(this.q[t]||={s:0,n:0}).s=e,this.G.toast("New task"),this.G.autosave("quest")}bump(t){this.stage(t)===1&&this.q[t].n++}keepsakes(){return this.G.count("keepsake")}finish(t,e){this.q[t].s=2,this.G.loot(e),this.G.au.play("win"),this.G.toast("Task complete"),this.G.autosave("quest")}finishKeep(){for(let t=0;t<5;t++)this.G.takeItem("keepsake");this.finish("keep",[["heart",2],["ember",4],["hopes",200]])}well(){let t=this.q.well||={s:0,n:0};t.n++,t.s=Math.min(3,t.n),this.G.au.play("splash",O(0,.5,0));let e=[[["hopes",25]],[["dew",2],["bomb",2]],[["heart",1],["ember",2]]][t.n-1];this.G.say(["It gives you something back. Fair is fair.","It is humming your name, or a name.","It has decided you are family.","It keeps this one."][Math.min(3,t.n-1)]),e&&this.G.loot(e),this.G.autosave("well")}list(){let t=this.G.save,e=t.unlocked,i=[],n=t.ended?["The Watch","Someone has to keep the eye open. It is a quiet job. The world is yours to walk."]:t.tut<6?["A Path East","Follow Elder Maud along the path out of the village."]:t.tut===6?["Something Curious","Face what is waiting at the end of the path."]:t.tut===7?["Something Bright","Return to the village and speak with Harrow, the smith."]:[["The Forgotten Fields","Take the first arch. Find the Brood Mother beyond the southern ruins."],["The Hollow Forest","Take the second arch. The Watcher waits where the trees thin."],["The Sunken Cathedral","Take the third arch. The Hollow Saint still holds service."],["The Rotting Kingdom","Take the fourth arch. The Crowned One has not left his throne room."],["The Eye's Domain","Take the fifth arch. The Harbinger stands between you and the sky."],["The Unblinking Moon","A sixth arch has opened in the village. Bring everything."]][Math.min(5,Math.max(0,e-1))];if(i.push({t:n[0],d:n[1]}),t.tut>=8){let r=Sa.filter(a=>t.weapons[a]).length;i.push({t:"The Mountain of Hopes",d:`Kneel at the summit shrine to trade Hopes for weapons. ${r} of ${Sa.length} held. Two are hidden: one behind the mountain, one for the swift.`,done:r===Sa.length})}return this.stage("small")&&i.push({t:"Politeness",d:`Thin out the little ones in the fields for Pell. ${Math.min(20,this.count("small"))} of 20.`,done:this.stage("small")===2}),this.stage("keep")&&i.push({t:"Five Small Things",d:`Find a keepsake in each of the five places for Sister Wen. ${this.stage("keep")===2?5:this.keepsakes()} of 5.`,done:this.stage("keep")===2}),this.stage("well")&&i.push({t:"The Well",d:"It likes shards of eyeglass.",done:this.stage("well")>=3}),i}},Mc=class{constructor(t){this.G=t,this.strikes=0,this.ht=0}get s(){return this.G.save}step(t){this.s.tut>=t||(this.s.tut=t,this.ht=0,this.strikes=0,this.G.autosave("tutorial"),this.G.net?.hello())}event(t){let{G:e}=this,i=this.s.tut;e.region?.id==="village"&&(t==="draw"&&i===3&&e.hint("Now swing it. It feels the way you mean it.",5),t==="dummy"&&i===3&&(this.strikes++,this.strikes===2&&e.hint("From the other side, too.",4),this.strikes>=5&&(this.step(4),this.maudAt(60,-2.8),this.npc("maud")?.say(["Good. He says thank you.","Hold the blade across your body and the next one will break its teeth on it."]))),t==="block"&&i===4&&(this.bl||(this.bl=1,e.hint("Blocked. Now cut.",3))),t==="bag"&&i===5&&e.hint(Pa(e)?"Reach in and grip the Toothed Key. Then hold it to the chest.":"Your pack. Close it with Tab, then press E at the chest.",7),t==="chest"&&i===5&&(this.step(6),this.npc("maud")?.say(["Flasks. Drink them; do not talk to them.","Something is waiting past the last gate. It has been looking forward to you."])),t==="veil"&&i===2&&e.hint(Pa(e)?"It pushes back. Press A to dash through.":"It pushes back. Hold W and press Shift to dash through.",4))}npc(t){return this.G.region?.npcs?.[t]}maudAt(t,e){let i=this.npc("maud");i&&(this.G.fx(i.pos.clone().setY(i.pos.y+1),11571408,20),i.pos.set(t,this.G.region.ground(t,e),e),i.near=!0,this.G.fx(i.pos.clone().setY(i.pos.y+1),11571408,20))}village(t){let e=this.s.tut;this.G.later(.06,()=>{if(this.G.region!==t)return;let i=[[14,1.6],[28.5,2.6],[47,2.8],[55,3],[60,-2.8],[73,-2.6],[87,3]][e];i?this.maudAt(...i):this.npc("maud").pos.set(5.5,0,4)}),this.dm=0}villageUpdate(t,e){let{G:i}=this,n=this.s.tut,r=i.player.feet;if(!i.playing)return;let a=r.x,o=Math.abs(r.z)<9;this.ht-=e;let l=(c,h,u=6)=>{this.ht<=0&&(this.ht=11,i.hint(Pa(i)?c:h,u))};if(n===0){let c=this.npc("maud");this.hi||(this.hi=1,i.later(1.5,()=>c.say(["You. Yes, the upright one. Come here.","The ground is awake today. Swing your arms and it will carry you."])),this.ht=7),l("Swing your arms down and back, like running. Look where you want to go.","WASD to move, mouse to look. (In a headset, you swing your arms.)"),c&&r.distanceTo(c.pos)<3.4&&(this.step(1),c.say(["There. It likes you.","The bridge has a gap. I will meet you after it."]),i.later(3.8,()=>i.save.tut===1&&this.maudAt(28.5,2.6)),this.ht=5)}else n===1?(a>24&&a<37&&l("Run, then push down hard with both hands together to jump.","Run and press Space to jump."),a>38.5&&o&&(this.step(2),this.maudAt(47,2.8))):n===2?(a>43&&l("Press A (or X) to dash through the veil.","Hold W and press Shift to dash."),a>52.2&&o&&(this.step(3),this.maudAt(55,3),this.npc("maud").say(["Your sword has been very patient.","It is at your left hip. This one volunteered."]),this.ht=4)):n===3?i.player.weapons().length||l("Reach to your left hip, squeeze the grip, and draw.","Press F to draw your sword."):n===4?t.shared.e.first===1&&l("Hold your blade across its path to block. Strike when it reels.","Hold right mouse to block. Left mouse to swing."):n===5?l("Press Y to open your pack.","Press Tab to open your pack, or E at the chest to use the key."):n===6?a>76&&a<92&&!t.shared.e.boss&&l("Hold the trigger to gather force. Then swing.","Hold Q to charge, release, then swing."):n===7&&r.distanceTo(O(0,0,0))>30&&l("Harrow is waiting in the village.","Harrow is waiting in the village.",4);if(i.auth&&(this.dm-=e)<=0){this.dm=1;let c=i.targets().some(u=>u.tut===3),h=[...i.enemies.values()].find(u=>u.def.dummy);c&&!h&&i.spawn("dummy",57,-1.6,{yaw:-1.57,hush:1})}}giveLight(){let{G:t}=this;this.s.weapons.light||(this.s.weapons.light={lv:0},this.step(8),this.s.unlocked=Math.max(1,this.s.unlocked),t.au.play("hit_light",O(-7,1.4,-2)),t.parts.burst(O(-7,1.6,-2.4),16771496,80,5,.08,1.6,0),t.toast("You carry the Pure Light"),t.hint("The first arch in the village is open. So is the mountain, to the south.",8),t.autosave("light"))}shrine(t){let{G:e}=this;this.off=[],this.praying=0,this.openT=0,t.thing({pos:O(0,40,-3.2),r:1,use:()=>this.pray(t)}),t.sign("Kneel",0,41.4,-3.4,0,.7);let i=t.path[8],n=t.ground(i.x,i.z);this.trial={on:!1,i:0,t:0};let r=O(i.x*1.07,n,i.z*1.07);t.draw(r.x,n,r.z,Math.atan2(-i.x,-i.z),a=>{a.box(.12,2,.12,6969448,{p:[-.7,1,0]}).box(.12,2,.12,6969448,{p:[.7,1,0]}).box(1.7,.14,.14,6969448,{p:[0,2,0]}),a.cyl(.45,.45,.06,14200928,{p:[0,1.35,0],r:[1.57,0,0],n:16,glow:.2}),a.eye(.14,{p:[0,1.35,.04],iris:6970623,glow:.6})}),this.gong=t.thing({pos:O(r.x,n+1.35,r.z),r:.7,use:()=>{if(e.au.play("far_bell",r),e.save.chests["mountain:trial"]||t.trialWon){e.hint("It rings, satisfied.");return}this.trial={on:!0,i:0,t:62},e.say("Nine rings to the summit. Run.")}}),this.rings=[9,10,12,13,15,16,18,20,22].map((a,o)=>{let l=t.path[a],c=new Rt(nv,ci(9075967,.8));c.position.set(l.x,t.ground(l.x,l.z)+1.6,l.z);let h=t.path[a-1];return c.lookAt(h.x,c.position.y,h.z),c.visible=!1,t.g.add(c),c}),this.tl=0}shrineUpdate(t,e){let{G:i}=this,n=i.player,r=i.input;if(Math.hypot(n.feet.x,n.feet.z+1)<6.2&&n.feet.y>37&&!this.off.length){let l=r.head.y<n.tall*.72,c=Pa(i)&&r.L.lp.distanceTo(r.R.lp)<.15&&!r.L.item&&!r.R.item&&r.L.lp.y>r.head.y-.55;this.praying=l||c?this.praying+e:0,this.praying>.8&&this.pray(t),this.tl>t.t||(this.tl=t.t+20,i.hint(Pa(i)?"Kneel, or press your palms together.":"Press E at the altar, or hold C to kneel.",5))}if(this.off.length){this.openT+=e;for(let l of this.off){let c=Math.min(1,this.openT*.8-l.i*.08);l.m.position.y=39.2+1.35*Math.max(0,c)+Math.sin(t.t*1.4+l.i)*.05,l.m.rotation.y+=e*.7,l.m.scale.setScalar(Math.max(.01,c))}(Math.hypot(n.feet.x,n.feet.z)>11||n.feet.y<37)&&this.shrineClose(t)}let o=this.trial;if(o.on){o.t-=e,this.rings.forEach((c,h)=>{c.visible=h>=o.i&&h<o.i+3,c.material.opacity=h===o.i?.95:.3,c.rotation.z+=e});let l=this.rings[o.i];if(l.position.distanceTo(n.chest)<2.9){o.i++,i.au.play("chime",l.position),i.hint(`${this.rings.length-o.i} left - ${Math.ceil(o.t)}s`,2);for(let c of r.hands)c.pulse(.5,50);o.i>=this.rings.length&&(o.on=!1,t.trialWon=!0,this.rings.forEach(c=>{c.visible=!1}),i.au.play("win"),i.say("Swift. The mountain respects that. Look by the statue."),i.addHopes(60),t.reveals.trial?.())}o.t<=0&&o.on&&(o.on=!1,this.rings.forEach(c=>{c.visible=!1}),i.say("The rings close. The gong will still be there."))}}pray(t){let{G:e}=this;if(this.off.length)return;this.openT=0,e.au.play("pray"),e.say("Something under the mountain opens its hands.");let i=Object.keys(e.save.bosses).filter(n=>n!=="winged").length;Sa.forEach((n,r)=>{let a=_e[n],o=-2.45+r*.7+Math.PI/2*0,l=Math.sin(o)*3.9,c=1.1-Math.cos(o)*3.9+0,h=!!e.save.weapons[n],u=a.hidden&&!h,d=a.need>i,f=new ce,p=ui(n);p.geometry.boundingBox||p.geometry.computeBoundingBox();let y=p.geometry.boundingBox.getCenter(O()),m=p.geometry.boundingBox.getSize(O()),x=Math.min(1,1/Math.max(m.y,.4));p.scale.setScalar(x*(a.fist?1.5:1)),p.position.copy(y).multiplyScalar(-p.scale.x),(u||d&&!h)&&(p.material.uniforms.uTint.value.setRGB(.05,.04,.08),p.material.uniforms.uGlow.value=0),f.add(p),f.position.set(l,39,c),t.g.add(f);let v=Math.atan2(-l,1.1-c),E=t.sign(u?"? ? ?":a.name,l,41.55,c,v,.52),_=t.sign(h?"Yours":u?"Hidden":d?`After ${a.need} great ones`:`${a.price} Hopes`,l,41.22,c,v,.46),M=g=>{if(h){e.hint("It is already yours.");return}if(u){e.hint(a.hidden.startsWith("Ring")?"Not for trade. Halfway up the path, there is a gong.":"Not for trade. Wake the three blue stones along the climb, then look behind the mountain.",6);return}if(d){e.hint(`Not yet. ${a.need} of the five great ones must fall.`),e.au.play("deny");return}if(e.save.hopes<a.price){e.hint(`It asks for ${a.price} Hopes. You carry ${e.save.hopes}.`),e.au.play("deny");return}e.save.hopes-=a.price,e.save.bought["w_"+n]=1,e.addWeapon(n,g.desk?null:g),e.au.play("win"),e.parts.burst(f.position,a.color,60,5,.07,1.2,0),this.shrineClose(t),e.autosave("purchase")},w=t.thing({pos:O(l,40.5,c),r:.55,use:M,grab:M});this.off.push({m:f,w:p,sg:E,s2:_,th:w,i:r})})}shrineClose(t){for(let e of this.off||[]){e.m.removeFromParent(),e.w.material.dispose(),e.sg.removeFromParent(),e.s2.removeFromParent();let i=t?t.things.indexOf(e.th):-1;i>=0&&t.things.splice(i,1)}this.off=[],this.praying=-2}ending(){let{G:t}=this,e=["It closes, the way a tired thing closes.","And the sky behind it does not go dark.","The stars blink. All of them. Not quite together.","It was never watching you. It was facing outward, so that nothing out there would notice this place.","Everything you fought was something it had seen, and set down here, so it would not have to look at it alone.","The light in your sword was its first tear. Harrow kept it warm for you.","Now they have all noticed. They do not seem angry. They seem to be waiting for someone to look back.","Somebody has to keep the eye open.","Go home. See what colour it is."];this.s.ended=!0;let i=t.region;e.forEach((n,r)=>t.later(2.5+r*6.5,()=>{t.region===i&&(t.say(n,6),r===2&&(this.stars=!0))}))}update(t){let e=this.G.sky,i=this.s?.ended;e.su.eye.value=i&&this.G.region?.id==="village"||this.stars?1:0,e.mirror=!!i}},nv=new ii(2.1,.09,6,32);var Dt=Math.PI,Yt=Math.cos,Bt=Math.sin,zs=(s,t)=>({to:"village",at:s,ry:t,label:"Home",color:16756832}),Ar=(s,t)=>({to:"village",at:s,ry:t,label:"Home",color:16756832,hide:1,need:(e,i)=>i.shared.done}),Rr=(s,t,e,i)=>(n,r,a,o,l,c)=>l<.72?i:a<0?zi(e,s,_a(-2.5,0,a+c*1.6-.8)):zi(s,t,_a(.3,.75,c*.6+Mn(n*.09,r*.09)*.5)),ds=(s,t,e,i=16752704,n=0)=>{let r=s.ground(t,e);s.draw(t,r,e,0,a=>{a.tube([[0,0,0],[n*.3,1.4,0],[n,2.7,0],[n+.4,2.9,0]],.07,.045,3812420,{n:5}),a.eye(.17,{p:[n+.45,2.62,0],iris:i,glow:1,sg:.25,lid:3812420})}),s.lamp(t+n+.45,r+2.6,e,i,8.5,1.25),s.cyl(t,e,r,r+2.6,.1)},Bs={village:{id:"village",name:"The Village of Hush",theme:"village",seed:5,size:260,path:[[0,0,0,25]],branches:[[[20,0,0,7],[92,0,0,5.5]],[[106,0,0,14],[106,0,0,14]],[[0,20,0,5],[0,36,1,6]]],roam:6,killY:-5,hills:{amp:7,w:13},far:30,sky:{h:4858712,m:2888774,z:722454,c:9060248,cl:.8,moon:{az:.35,el:.5,size:210,iris:11022922,halo:10104698},sun:13674712,sunK:1.35,sky:6968736,skyK:1.25,gnd:4597836,rim:10512064,fog:[22,120]},skyAfter:{h:6965880,m:3614812,z:1051682,c:11567280,cl:.5,moon:{az:.35,el:.5,size:210,iris:16760928,halo:13672640},sun:16769232,sunK:1.6,sky:9075392,skyK:1.3,gnd:5914712,rim:14725328,fog:[28,140]},ground:Rr(5003848,6179944,8022136,4865110),shape:(s,t,e,i)=>s>32.5&&s<39.5&&Math.abs(t)<46?-9:e,portals:[["fields",0],["forest",1],["cathedral",2],["kingdom",3],["domain",4],["socket",5]].map(([s,t])=>{let e=-2+t*.55-Dt/2+1.05;return{to:s,at:[Math.round(Yt(e)*21*10)/10,Math.round(Bt(e)*21*10)/10],ry:Math.atan2(-Yt(e),-Bt(e)),need:i=>i.unlocked>t,color:[14721088,4243600,4231392,14700608,11555071,16728160][t],hide:t===5,locked:t?"The arch is cold. Something in the last place still breathes.":"Not yet, says the arch. The path east comes first."}}).concat([{to:"mountain",at:[0,38],ry:Dt,color:15784096,label:"The Mountain of Hopes",need:s=>s.tut>=8,locked:"The mountain is asleep. Finish what you started in the east."}]),cps:[[-3,7],[44,2.6],[90,-3.2]],chests:[{id:"tut",at:[76,3.4],ry:Dt,locked:1,tut:1,loot:[["dew",3],["shard",2],["hopes",15]]},{id:"roof",at:[-19,15],ry:2.2,loot:[["shard",2],["bomb",2],["hopes",10]]}],finds:[{id:"behind",at:[-19,15],name:"Behind the last house",hopes:10}],gates:[{at:[62,0],ry:Dt/2,w:4.5,need:"tut4"},{at:[84,0],ry:Dt/2,w:4.5,need:"tut6"}],enc:[{id:"first",at:[70,0],r:6,tut:4,waves:[[["crawler",1]]]}],boss:{type:"winged",at:[106,0],r:13,trig:11,auto:1,tut:6,intro:"Something has noticed you noticing it."},build(s){let t=s.fab.bind(s);[[-13,-13,.7],[-20,-3,1.4],[-14,13,2.4],[13,14,-2.5],[10.5,-15,-.3]].forEach(([h,u,d],f)=>{s.put(t("house"+f,_u(9075334,f%2?5913180:4864612,f!==1),2),h,s.ground(h,u),u,{ry:d}),s.box(h,1.5,u,2.3,2,2,d),f!==1&&s.lamp(h+Bt(d)*3,1.7,u+Yt(d)*3,16751168,6,.9)});let e=-9,i=-2;s.draw(e,0,i,Dt/2,h=>{h.box(5,.14,4,4866128,{p:[0,.02,0]});for(let[u,d]of[[-2.3,-1.8],[2.3,-1.8],[-2.3,1.8],[2.3,1.8]])h.box(.22,3,.22,4863040,{p:[u,1.5,d]});h.tri([[-2.9,2.8,2.4],[2.9,2.8,2.4],[2.4,4.4,0],[-2.4,4.2,0]],5911624).tri([[-2.9,2.8,-2.4],[2.9,2.8,-2.4],[2.4,4.4,0],[-2.4,4.2,0]],5911624),h.box(1.9,1,1.2,5919326,{p:[-1,.5,-1.4]}),h.box(1.3,.2,.8,16752704,{p:[-1,1.02,-1.4],glow:.9}),h.cone(.9,1.6,5919326,{p:[-1,2.5,-1.4],n:6}),h.eye(.3,{p:[-1,1.9,-.75],iris:16752704,glow:.8,lid:5919326}),h.box(.5,.5,.4,4863040,{p:[.9,.25,.3]}),h.box(.34,.22,.8,6973558,{p:[.9,.62,.3]}).cone(.13,.4,6973558,{p:[.9,.65,.85],r:[1.57,0,0],n:5});for(let u=0;u<4;u++)h.box(.06,1+u*.12,.1,10131624,{p:[1.6+u*.2,.7,-1.7],r:[.15,0,0]})}),s.box(e-1.4,.5,i+1,.6,.55,.95),s.box(e+.3,.4,i-.9,.35,.4,.3),s.lamp(e-.8,1.6,i+1,16746544,9,1.8),s.sign("Forge",e+2.7,3.1,i,Dt/2,.8),s.draw(0,0,0,0,h=>{for(let u=0;u<12;u++){let d=u/12*Ue;h.box(.55,.85,.32,u%2?8025224:6972536,{p:[Yt(d)*1.1,.4,Bt(d)*1.1],r:[0,-d+Dt/2,0]})}for(let u of[-1,1])h.box(.14,2.4,.14,4863040,{p:[u*1.2,1.2,0],r:[0,0,u*.05]});h.tri([[-1.6,2.2,.8],[1.6,2.3,.8],[1.4,3,0],[-1.3,2.9,0]],5913180).tri([[-1.6,2.2,-.8],[1.6,2.3,-.8],[1.4,3,0],[-1.3,2.9,0]],5913180),h.cyl(.9,.9,.02,525324,{p:[0,.3,0],n:14,jit:0})}),s.cyl(0,0,-1,.85,1.3,{notop:1});let n=s.well=new qn("wellthing"),r=n.part(null,[0,0,0],h=>{for(let u=0;u<5;u++){let d=u*1.26;h.tube([[Yt(d)*.1,-.6,Bt(d)*.1],[Yt(d)*.4,-.1,Bt(d)*.4],[Yt(d+.4)*.75,.12,Bt(d+.4)*.75],[Yt(d+.5)*.85,-.05,Bt(d+.5)*.85]],.09,.02,4881016,{n:5})}});n.eye(r,[0,-.12,0],.3,{iris:6348992,glow:.6,face:[-1.57,0,0],lim:1.1}),n.sway.push(r),n.root.position.set(0,.35,0),s.g.add(n.root),s.lamp(0,.8,0,5300416,4,.7);let a=0;s.thing({pos:O(0,.95,0),r:1.35,use:h=>{h.item?.entry?.id==="shard"?(s.G.player.drop(h),s.G.quests.well()):h.desk&&s.G.count("shard")&&s.G.quests.stage("well")<3?(s.G.takeItem("shard"),s.G.quests.well()):(s.G.au.play("squelch",n.root.position),s.G.say(["It is wet, and pleased to see you.","Something glassy would please it more."][a++%2]))}}),s.ups.push(h=>{let u=s.G.player.head.distanceTo(n.root.position);s.wellT=(s.wellT||0)+h,n.root.position.y=.28+Bt(s.wellT*.7)*.22;let d={model:n,t:s.wellT,state:"move",st:0,def:{fly:1,bob:.2},seed:0,spd:0};u<12&&Up(d,h,s.G.player.head)});let o=[5915720,6967892];for(let[h,u]of[[30.8,34.75],[37.05,41]]){let d=(h+u)/2,f=(u-h)/2;s.box(d,-.02,0,f,.12,1.7),s.draw(d,0,0,0,p=>{for(let y=0;y<9;y++)p.box(.4,.1,3.3-y*7%3*.2,o[y%2],{p:[-f+(y+.5)*f*2/9,.05,0]});for(let y of[-1,1]){p.box(f*2,.12,.1,o[0],{p:[0,.95,y*1.6],r:[0,0,.03*y]});for(let m of[-1,0,1])p.box(.12,1,.12,o[0],{p:[m*f*.85,.5,y*1.6]});p.box(.2,7,.2,o[0],{p:[0,-3.4,y*1.2],r:[.1*y,0,0]})}})}s.veilWall(51,0,Dt/2,7,"tut3");for(let h of[-6.4,6.4])s.draw(51,s.ground(51,h),h,0,u=>{u.tube([[0,-.5,0],[.3,2,0],[-.2,4.4,-h*.15]],.5,.12,4860996,{n:6});for(let d=0;d<6;d++)u.cone(.07,.5,11557504,{p:[0,.6+d*.55,-Math.sign(h)*.35],r:[Math.sign(h)*-1.3,0,0],n:4})});let l=cs(4863048,5914484,12610192),c=cs(4140868);s.scatter(26,2,14,(h,u,d,f,p)=>{if(Math.abs(h-36)<6||d>27&&Math.abs(h)<8)return!1;s.put(s.fab(p()<.6?"t":"u",p()<.6?l:c,3),h,u-.2,d,{ry:p()*6,s:1+p()*.7,r:.3})}),s.scatter(34,-4,6,(h,u,d,f,p)=>{if(Math.abs(h-36)<5||Math.hypot(h,d)<6||Math.abs(d)<2.4&&h>12||Math.hypot(h-106,d)<13)return!1;s.put(s.fab(p()<.5?"ef":"sp",p()<.5?Ra(4880988,11557536,16765008):vc(4876908,10477823),3),h,u,d,{ry:p()*6,s:.8+p()*.7})}),s.scatter(12,-6,3,(h,u,d,f,p)=>{if(h>25||Math.hypot(h,d)<8||Math.hypot(h+9,d+2)<5)return!1;s.put(s.fab(p()<.5?"bar":"cart",p()<.6?bc:_c,2),h,u,d,{ry:p()*6,r:.45,h:.8})}),s.along(4,(h,u,d,f,p,y)=>{for(let m of[-1,1])if((y+(m>0))%3){let x=m*5.2;Math.abs(h-36)>6&&Math.abs(h-51)>2&&s.put(s.fab("fence",yc,2),h,s.ground(h,x),x,{})}},[{x:24,z:0,y:0,w:5},{x:90,z:0,y:0,w:5}]);for(let h=0;h<8;h++){let u=h/8*Ue;s.put(s.fab("cr",bu(11557584),2),106+Yt(u)*14.6,s.ground(106+Yt(u)*14.6,Bt(u)*14.6),Bt(u)*14.6,{s:1.4,r:.6,h:2})}for(let h=0;h<5;h++){let u=h*1.3+1,d=s.mesh(f=>yu(5917288,5925456)(f,0,Math.random),Yt(u)*34,13+h*2.2,Bt(u)*34,{key:"frock"});d.scale.setScalar(1+h*.3),s.floaty(d,.6,.3)}ds(s,5,6,16752704,.3),ds(s,-5,-8,16752704,-.3),ds(s,21,3.4,16752704),ds(s,43,-3,16752704),ds(s,58,3.2,16752704),ds(s,80,3.4,16752704),s.grass(1100,-3,12,Sr(6978136,8018560)),new us(s,{look:"maud",name:"Elder Maud",at:[14,1.6],ry:-Dt/2,lines:Er.maud}),new us(s,{look:"harrow",name:"Harrow, the smith",at:[-7.8,-3.4],ry:Dt/2,lines:Er.harrow}),new us(s,{look:"wen",name:"Sister Wen",at:[7,-7.5],ry:-.8,lines:Er.wen}),new us(s,{look:"pell",name:"Pell",at:[-3.4,12.5],ry:2.6,lines:Er.pell}),new us(s,{look:"odo",name:"Odo",at:[9.5,8],ry:-2.4,lines:Er.odo}),s.thing({pos:O(-8.4,1,-2.4),r:.7,use:()=>s.G.ui.openShop("forge",O(-6.2,1.55,-4.9),Dt/2-.5)}),s.G.story.village(s)},update(s,t){s.G.story.villageUpdate(s,t)}},fields:{id:"fields",name:"The Forgotten Fields",section:1,theme:"fields",seed:21,size:260,path:[[0,108,0,6],[6,84,0,6],[-16,60,1.5,9],[-38,32,1,8],[-12,8,0,9],[24,-4,1,12],[34,-34,2,7],[10,-58,1,8],[0,-92,0,19]],branches:[[[-38,32,1,5],[-66,24,4,5]],[[34,-34,2,4],[66,-40,5,5]],[[-12,8,0,4],[-20,-24,-2,6]]],hills:{amp:5,w:18},far:32,sky:{h:9056320,m:4856396,z:1181720,c:13654602,cl:.85,moon:{az:-.3,el:.42,size:170,iris:13137962,halo:11550778},sun:15773856,sunK:1.5,sky:8018576,gnd:5911616,rim:13662848,fog:[24,125]},ground:Rr(9075268,6969944,9072732,5915732),portals:[zs([0,112],Dt),Ar([0,-108],0)],cps:[[3.5,102],[28,6],[5,-66]],enc:[{id:"a",at:1,r:8,waves:[[["skitter",2]],[["crawler",2]]]},{id:"b",at:2,r:9,waves:[[["floater",2],["crawler",1]],[["crawler",2],["skitter",1]]]},{id:"c",at:3,r:8,waves:[[["lurker",3]]]},{id:"c2",at:[-62,25],r:6,waves:[[["lurker",2],["floater",1]]]},{id:"d",at:4,r:9,waves:[[["crawler",3],["floater",1]],[["lurker",2],["skitter",2]]]},{id:"mini",at:5,r:11,mini:"elder_crawler",trig:9,intro:"The big one has been counting you."},{id:"e",at:6,r:7,waves:[[["floater",3]],[["lurker",2],["crawler",1]]]},{id:"f",at:7,r:8,waves:[[["skitter",3],["crawler",2]]]}],gates:[{at:[28.5,-17],ry:.32,w:6.5,need:"mini",say:"The way south unknots itself."}],boss:{type:"brood",at:8,r:18,intro:"The hill was never a hill."},chests:[{id:"1",at:[-12,66],loot:[["dew",2],["shard",1]]},{id:"2",at:[-69,24],ry:Dt/2,loot:[["shard",4],["keepsake",1],["hopes",20]]},{id:"3",at:[69,-41],ry:-Dt/2,loot:[["heart",1],["bomb",2],["hopes",20]]},{id:"4",at:[-21,-28],locked:1,loot:[["ember",1],["shard",4],["broth",1]]},{id:"5",at:[15,-60],loot:[["dew",3],["key",1]]}],finds:[{id:"w",at:[-66,24],name:"The Scarecrow's Pocket"},{id:"e",at:[66,-40],name:"A Fence Around Nothing"}],build(s){let t=cs(5913664,10115644,14721088),e=cs(4863040);s.scatter(80,2.5,26,(n,r,a,o,l)=>{let c=l()<.45;s.put(s.fab(c?"a":"b",c?t:e,3),n,r-.2,a,{ry:l()*6,s:1+l()*.9,r:.3})}),s.scatter(46,0,5,(n,r,a,o,l)=>{s.put(s.fab("f",yc,3),n,r,a,{ry:l()*6})}),s.scatter(50,1,20,(n,r,a,o,l)=>{s.put(s.fab("r",xu(6969962),3),n,r,a,{ry:l()*6,s:.7+l()*1.4,r:.8,h:.7})}),s.scatter(46,-2,6,(n,r,a,o,l)=>s.put(s.fab("ef",Ra(6974012,13660234,10113216),3),n,r,a,{ry:l()*6})),s.scatter(12,1,10,(n,r,a,o,l)=>s.put(s.fab("bn",Ip,1),n,r,a,{ry:l()*6,s:1.4})),s.scatter(14,.5,4,(n,r,a)=>ds(s,n,a,16756816,ot(-.4,.4))),s.grass(3400,-4,16,Sr(11573836,9067096),.13);for(let n=0;n<16;n++){let r=s.path[n%8],a=n*2.4,o=s.mesh(l=>n%3?yc(l,1,Math.random):n%2?bc(l,1,Math.random):_c(l,0,Math.random),r.x+Yt(a)*9,r.y+3.4+n%4,r.z+Bt(a)*9,{key:"fl"+n%6});o.rotation.set(ot(3),ot(3),0),s.floaty(o,.5,.4,.15)}for(let n=0;n<7;n++){let r=n/7*Ue+.3,a=Yt(r)*11.5,o=-92+Bt(r)*11.5;s.put(s.fab("bp",Tr(9073776,1),3),a,s.ground(a,o),o,{r:.8,h:4,ry:r})}let i=s.ground(-66,27);s.draw(-66,i,27,-2,n=>{n.box(.14,2.6,.14,5915712,{p:[0,1.3,0]}).box(2,.12,.12,5915712,{p:[0,1.9,0],r:[0,0,.1]}),n.cyl(.2,.5,1.3,9062980,{p:[0,1.4,0],n:7}),n.ball(.28,13676672,{p:[0,2.4,0]});for(let r=0;r<6;r++)n.eye(.06+r%3*.02,{p:[-.12+r%3*.12,2.32+(r>2)*.16,.23],iris:10113216})})}},forest:{id:"forest",name:"The Hollow Forest",section:2,theme:"forest",seed:33,size:280,path:[[0,116,0,6],[-14,90,0,7],[12,66,1,9],[40,44,2,8],[30,12,0,10],[-8,2,-1,9],[-42,-14,0,13],[-30,-48,2,7],[0,-64,1,8],[4,-100,0,20]],branches:[[[40,44,2,4],[72,52,4,6]],[[-8,2,-1,4],[-22,32,-3,6]],[[0,-64,1,4],[38,-62,4,6]]],hills:{amp:6,w:15},far:30,sky:{h:3939380,m:4853808,z:787986,c:11545160,cl:.7,moon:{az:.2,el:.75,size:150,iris:13672496,halo:10496586},sun:10537152,sunK:1.45,sky:4881032,skyK:1.35,gnd:2901056,rim:5943456,fogc:2761792,fog:[16,88]},ground:Rr(3955276,4999776,6050896,3945544),portals:[zs([0,121],Dt),Ar([4,-117],0)],cps:[[3.4,110],[26,6],[-36,-24],[5,-80]],enc:[{id:"a",at:1,r:8,waves:[[["winghead",2]],[["backcrawl",1],["winghead",1]]]},{id:"b",at:2,r:9,waves:[[["longarm",1]],[["longarm",1],["eyeplant",1]]]},{id:"c",at:3,r:8,waves:[[["eyeplant",2],["winghead",1]]]},{id:"c2",at:[70,52],r:6,waves:[[["backcrawl",3]]]},{id:"d",at:4,r:9,waves:[[["backcrawl",2],["winghead",1]],[["longarm",2]]]},{id:"mini",at:6,r:12,mini:"grove",trig:10,intro:"One of the trees sits up."},{id:"e",at:7,r:8,waves:[[["eyeplant",2],["longarm",1]],[["winghead",3]]]},{id:"f",at:8,r:8,waves:[[["backcrawl",2],["longarm",1]]]}],seals:[{id:"grove",t:40,pts:[[24,16],[38,14],[20,2]]}],gates:[{at:[10,7.5],ry:1.3,w:7,need:"grove",say:"The roots let go."},{at:[-38,-30],ry:-.35,w:6.5,need:"mini"}],boss:{type:"watcher",at:9,r:19,intro:"You were never not being watched here."},chests:[{id:"1",at:[16,72],loot:[["dew",2],["shard",2]]},{id:"2",at:[75,53],ry:-Dt/2,loot:[["shard",5],["keepsake",1],["hopes",30]]},{id:"3",at:[-23,36],ry:Dt,locked:1,loot:[["ember",2],["heart",1],["hopes",30]]},{id:"4",at:[42,-62],ry:-Dt/2,loot:[["broth",2],["shard",5],["bomb",2]]},{id:"5",at:[34,6],loot:[["key",1],["dew",2]]}],finds:[{id:"e",at:[70,52],name:"The Listening Hollow"},{id:"w",at:[-22,32],name:"Where the Roots Meet"},{id:"s",at:[38,-62],name:"A Ring of Polite Mushrooms"}],build(s){let t=gu(4865100,16756784),e=gu(3947088);s.scatter(74,2.6,25,(n,r,a,o,l)=>{let c=l()<.5;s.put(s.fab(c?"G":"H",c?t:e,2),n,r-.3,a,{ry:l()*6,s:.7+l()*.6,r:1.7,h:14})});let i=cs(3945540,3103316,16756784);s.scatter(34,1.2,9,(n,r,a,o,l)=>s.put(s.fab("c",i,3),n,r-.2,a,{ry:l()*6,r:.3})),s.scatter(80,-1.5,8,(n,r,a,o,l)=>{let c=l()<.5;s.put(s.fab(c?"s1":"s2",c?Ca(9058906,16760992):Ca(3828346,10481888),3),n,r,a,{ry:l()*6,s:.7+l()*1.3})}),s.scatter(46,-2,7,(n,r,a,o,l)=>s.put(s.fab("sp",vc(3828316,9437136),3),n,r,a,{ry:l()*6})),s.scatter(24,.5,6,(n,r,a,o,l)=>{s.lamp(n,r+1,a,l()<.5?5296304:16752704,8,1.1),s.put(s.fab("s2",Ca(3828346,10481888),3),n,r,a,{s:2})}),s.grass(2200,-3,12,Sr(4880988,3824234),.1);for(let n=0;n<6;n++){let r=n/6*Ue,a=4+Yt(r)*13,o=-100+Bt(r)*13;s.put(s.fab("H",e,2),a,s.ground(a,o)-.3,o,{s:.62,r:1.7,h:14,ry:r})}for(let n=0;n<9;n++){let r=n/9*Ue;s.put(s.fab("s1",Ca(9058906,16760992),3),38+Yt(r)*3,s.ground(38+Yt(r)*3,-62+Bt(r)*3),-62+Bt(r)*3,{s:1.5})}}},cathedral:{id:"cathedral",name:"The Sunken Cathedral",section:3,theme:"cathedral",seed:47,size:270,water:-.25,path:[[0,112,.4,7],[0,88,.2,9],[0,60,-1,11],[0,28,-.9,11],[-26,14,.3,7],[-30,-14,.2,11],[0,-26,-.9,12],[0,-52,.3,7],[0,-88,.2,20]],branches:[[[0,28,-.9,4],[36,26,.6,7]],[[0,-26,-.9,4],[40,-28,.5,7]],[[-30,-14,.2,4],[-62,-16,.8,5]]],hills:{amp:9,w:7,bump:.12},far:20,roam:5,sky:{h:2766176,m:2759248,z:526362,c:5921472,cl:.8,moon:{az:0,el:.55,size:190,iris:3844264,halo:4868784},sun:12109040,sunK:1.4,sky:5927600,skyK:1.3,gnd:2902620,rim:7381216,fog:[18,100]},ground:Rr(6055032,5002860,7633544,4869220),portals:[zs([0,117],Dt),Ar([0,-105],0)],cps:[[4,106],[5,40],[-24,-8],[4,-62]],enc:[{id:"a",at:1,r:8,waves:[[["wingling",3]],[["cloak",1],["wingling",2]]]},{id:"b",at:2,r:10,waves:[[["manyeye",2]],[["cloak",2]]]},{id:"c2",at:[36,26],r:7,waves:[[["statue",2],["wingling",2]]]},{id:"c",at:4,r:7,waves:[[["statue",1],["cloak",1]]]},{id:"mini",at:5,r:11,mini:"reliquary",trig:9,intro:"The saint in the alcove breathes in."},{id:"d",at:6,r:11,waves:[[["wingling",4]],[["manyeye",1],["statue",2]],[["cloak",2],["wingling",2]]]},{id:"e2",at:[40,-28],r:7,waves:[[["manyeye",2],["cloak",1]]]},{id:"e",at:7,r:8,waves:[[["statue",2],["cloak",1]]]}],gaze:[{id:"eyes",statues:[{at:[-7,34],start:3,base:Dt/2+.55},{at:[7,34],start:1,base:-Dt/2-.55},{at:[0,20.5],start:2,base:0}]}],seals:[{id:"bells",t:34,pts:[[-9,-20],[9,-20],[0,-36]]}],gates:[{at:[-12,20.5],ry:1.08,w:6,need:"eyes",say:"They agree to look at the same thing."},{at:[-17,-19],ry:1.2,w:7,need:"mini"},{at:[0,-41],ry:0,w:7.5,need:"bells"}],boss:{type:"saint",at:8,r:19,intro:"The congregation has been waiting for a sermon."},chests:[{id:"1",at:[5,92],loot:[["dew",3],["shard",2]]},{id:"2",at:[40,26],ry:-Dt/2,loot:[["shard",6],["keepsake",1],["hopes",40]]},{id:"3",at:[-66,-16],ry:Dt/2,locked:1,loot:[["ember",3],["heart",1],["hopes",40]]},{id:"4",at:[44,-28],ry:-Dt/2,loot:[["broth",2],["key",1],["shard",4]]},{id:"5",at:[-36,-8],loot:[["ward",2],["bomb",3]]}],finds:[{id:"e",at:[36,26],name:"The Drowned Vestry"},{id:"w",at:[-62,-16],name:"The Quiet Confessional"},{id:"s",at:[40,-28],name:"The Choir That Stayed"}],build(s){let e=Tr(8423584,0),i=Tr(8423584,1);s.along(7.5,(n,r,a,o,l,c,h)=>{if(!(h>=7)){for(let u of[-1,1]){let d=n+Yt(o)*u*(l+.3),f=a-Bt(o)*u*(l+.3);if(s.near(d,f)<-.8)continue;let p=(c*7+u)%5===0,y=s.height(d,f)-.4;s.put(s.fab(p?"pb":"pl",p?i:e,2),d,y,f,{ry:o,r:.75,h:9});let m=n+Yt(o)*u*(l+3),x=a-Bt(o)*u*(l+3);s.near(m,x)>1.5&&s.draw(m,r-1,x,o+(u>0?-Dt/2:Dt/2),v=>{v.box(7.6,13,.8,5923456,{p:[0,6,-.6]}),v.tri([[-1,3,-.15],[1,3,-.15],[1,7,-.15],[0,8.6,-.15],[-1,7,-.15]],c%2?4885200:11553408,{glow:.4}),v.box(.12,5.4,.1,3816528,{p:[0,5.4,-.08]}).box(2,.12,.1,3816528,{p:[0,5,-.08]}),c%3===0&&v.eye(.5,{p:[0,6.8,-.1],iris:14729312,glow:.6})})}c%2===0&&l>8&&h<7&&s.draw(n,r,a,o,u=>{let d=[];for(let f=0;f<=8;f++){let p=f/8*Dt;d.push([Yt(p)*(l+.3),8.4+Bt(p)*4.5,0])}u.tube(d,.38,.38,6976144,{n:5})})}}),s.scatter(26,-6,-2.5,(n,r,a,o,l)=>{if(a<-66||Math.abs(n)<2.6&&l()<.8)return!1;s.put(s.fab("pew",Ep,1),n,r-.05,a,{ry:l()<.7?0:l()*6,rz:l()<.3?.3:0,r:.6,h:.5,col:{soft:1}})}),s.scatter(40,-3,-.4,(n,r,a,o,l)=>{let c=Math.max(r,-.1);s.put(s.fab("cd",Ap,3),n,c,a,{s:1.4}),l()<.75&&s.lamp(n,c+.7,a,16756816,8,1.2)}),s.scatter(20,-5,0,(n,r,a,o,l)=>s.put(s.fab("gr",vu,2),n,r,a,{ry:l()*1-.5,r:.3,h:.9}));for(let[n,r]of[[-4,74],[3.6,66],[-3,52],[4.6,46],[-5,-30],[5.4,-24],[0,-20]])s.draw(n,0,r,n,a=>a.box(2.8,.5,2.4,9081512,{p:[0,-.12,0]})),s.box(n,-.3,r,1.4,.43,1.2,n);for(let n=0;n<8;n++){let r=n/8*Ue+.39,a=Yt(r)*14,o=-88+Bt(r)*14;s.put(s.fab(n%2?"pl":"pb",n%2?e:i,2),a,s.ground(a,o)-.2,o,{r:.8,h:8})}s.draw(0,0,-109,0,n=>{n.box(34,20,1.5,5923456,{p:[0,8,-3]}),n.tor(6,.5,13148240,{p:[0,11,-2],n:30,glow:.3}),n.eye(4.6,{p:[0,11,-4.6],iris:4243664,glow:.5})})}},kingdom:{id:"kingdom",name:"The Rotting Kingdom",section:4,theme:"kingdom",seed:61,size:290,path:[[0,122,0,7],[0,96,0,9],[28,74,1,10],[34,42,2,10],[0,26,1,12],[-36,12,1,10],[-34,-22,2,13],[0,-38,3,10],[6,-66,4,9],[0,-104,4,21]],branches:[[[34,42,2,5],[68,34,4,7]],[[-36,12,1,5],[-70,24,4,7]],[[0,-38,3,5],[42,-36,3,7]]],hills:{amp:5,w:15},far:28,sky:{h:8006696,m:4854820,z:1050124,c:13126192,cl:1,moon:{az:-.2,el:.5,size:200,iris:14699048,halo:11547678},sun:15775896,sunK:1.5,sky:8018544,skyK:1.3,gnd:4862004,rim:14712928,fog:[22,118]},ground:Rr(6969936,5917256,8023660,4996164),portals:[zs([0,127],Dt),Ar([0,-122],0)],cps:[[4,116],[32,50],[-28,4],[-26,-34],[9,-78]],enc:[{id:"a",at:1,r:9,waves:[[["armor",1]],[["multiarm",1],["armor",1]]]},{id:"b",at:2,r:10,waves:[[["tall",1],["multiarm",1]],[["puppet",1],["armor",2]]]},{id:"b2",at:[68,34],r:7,waves:[[["multiarm",3]]]},{id:"c",at:4,r:11,waves:[[["armor",2],["puppet",1]],[["tall",2]]]},{id:"c2",at:[-70,24],r:7,waves:[[["tall",1],["puppet",1],["multiarm",1]]]},{id:"mini",at:6,r:12,mini:"executioner",trig:10,intro:"He asks if you would like to go quickly."},{id:"d",at:7,r:10,waves:[[["multiarm",2],["armor",1]],[["tall",1],["puppet",1],["armor",1]]]},{id:"d2",at:[42,-36],r:7,waves:[[["armor",3]]]},{id:"e",at:8,r:9,waves:[[["armor",2],["tall",1],["puppet",1]]]}],seals:[{id:"court",t:38,pts:[[-7,32],[8,33],[9,20],[-5,18]]}],gates:[{at:[-17,19.5],ry:1.25,w:8.5,need:"court",say:"The court is adjourned."},{at:[-19,-29.5],ry:1.17,w:9,need:"mini"}],boss:{type:"crowned",at:9,r:20,intro:"Kneel, says a room full of hands."},chests:[{id:"1",at:[5,100],loot:[["broth",1],["shard",3]]},{id:"2",at:[73,33],ry:-Dt/2,loot:[["shard",7],["keepsake",1],["hopes",60]]},{id:"3",at:[-75,25],ry:Dt/2,locked:1,loot:[["ember",4],["heart",1],["hopes",60]]},{id:"4",at:[47,-36],ry:-Dt/2,loot:[["broth",3],["ward",2],["shard",5]]},{id:"5",at:[28,80],loot:[["key",1],["bomb",3]]}],finds:[{id:"e",at:[68,34],name:"The Treasury of Spoons"},{id:"w",at:[-70,24],name:"The Nursery"},{id:"s",at:[42,-36],name:"The Barracks, Asleep"}],build(s){let e=Cp(9075324,6,5),i=_u(8021600,4860980,0),n=Rp(8022640,5907504);s.along(6,(r,a,o,l,c,h,u)=>{if(!(u>=8))for(let d of[-1,1]){let f=r+Yt(l)*d*(c+2),p=o-Bt(l)*d*(c+2);if(s.near(f,p)<1.2)continue;let y=s.height(f,p);(h+(d>0?1:0))%3?(s.put(s.fab("w",e,3),f,y-.3,p,{ry:l+(d>0?-Dt/2:Dt/2)}),s.box(f,y+2,p,3,2.6,.55,l+Dt/2)):(s.put(s.fab("h",i,3),f+Yt(l)*d*1.5,y-.3,p-Bt(l)*d*1.5,{ry:l+(d>0?-Dt/2:Dt/2),rz:.05}),s.box(f+Yt(l)*d*1.5,y+1.5,p-Bt(l)*d*1.5,2.2,2,2.2,l))}}),s.scatter(18,9,24,(r,a,o,l,c)=>s.put(s.fab("tw",n,3),r,a-1,o,{ry:c()*6,s:1+c()*.7,r:2.6,h:9})),s.scatter(26,-4,3,(r,a,o,l,c)=>s.put(s.fab("mis",c()<.5?bc:_c,2),r,a,o,{ry:c()*6,r:.45,h:.8})),s.scatter(26,.3,8,(r,a,o,l,c)=>s.put(s.fab("gv",vu,2),r,a,o,{ry:c(),s:1.2})),s.scatter(18,-3,1.5,(r,a,o)=>ds(s,r,o,16738864,ot(-.3,.3))),s.scatter(20,0,10,(r,a,o,l,c)=>s.put(s.fab("t",cs(3811888),3),r,a,o,{r:.3,ry:c()*6})),s.grass(900,-2,9,Sr(8018508,5917264),.08);for(let r=0;r<10;r++){let a=r/10*Ue+.3,o=Yt(a)*21.5,l=-104+Bt(a)*21.5;l>-86&&Math.abs(o)<9||s.put(s.fab("w",e,3),o,3.4,l,{ry:-a-Dt/2,s:1.35})}for(let r=0;r<6;r++){let a=r/6*Ue,o=Yt(a)*14.5,l=-104+Bt(a)*14.5;s.put(s.fab("pp",Tr(8022636,1),3),o,s.ground(o,l)-.1,l,{r:.8,h:4})}s.draw(0,4,-121,0,r=>{r.box(5,1,3.4,6969952,{p:[0,.3,0]}),r.box(3,5,.6,8006704,{p:[0,3,-1]});for(let a=0;a<7;a++)r.cone(.2,1.5,14198844,{p:[-1.5+a*.5,6,-1],n:4,glow:.2});r.eye(.8,{p:[0,4,-.5],iris:16732192,glow:.7})})}},domain:{id:"domain",name:"The Eye's Domain",section:5,theme:"domain",seed:77,size:300,void:1,path:[[0,118,0,9],[0,88,1,10],[-26,62,3,10],[-30,28,5,11],[4,12,4,13],[34,-8,6,11],[24,-42,8,14],[-6,-58,9,10],[0,-104,9,22]],branches:[[[-30,28,5,4],[-62,34,8,8]],[[34,-8,6,4],[66,-2,10,8]],[[-6,-58,9,4],[-38,-66,12,8]]],sky:{h:1837616,m:656404,z:131332,c:8006336,cl:1.5,stars:1.6,moon:{az:0,el:.45,size:260,iris:12593872,halo:8003776},sun:14201087,sunK:1.5,sky:8018640,skyK:1.35,gnd:4858992,rim:12611839,fogc:1574950,fog:[35,170]},portals:[zs([0,124],Dt),Ar([0,-121],0)],cps:[[4.5,114],[-24,34],[30,-1],[-2,-53],[5,-88]],enc:[{id:"a",at:1,r:8,waves:[[["bigwing",1]],[["splitter",1],["bigwing",1]]]},{id:"b",at:2,r:8,waves:[[["phaser",2]],[["limbs",1],["phaser",1]]]},{id:"c",at:3,r:9,waves:[[["splitter",2]],[["bigwing",1],["limbs",1]]]},{id:"c2",at:[-62,34],r:6.5,waves:[[["phaser",2],["bigwing",1]]]},{id:"d",at:4,r:10,waves:[[["limbs",2]],[["bigwing",2],["splitter",1]]]},{id:"d2",at:[66,-2],r:6.5,waves:[[["splitter",2],["phaser",1]]]},{id:"mini",at:6,r:12,mini:"choir",trig:10,intro:"It has been singing the same note since you arrived."},{id:"e",at:7,r:8,waves:[[["phaser",2],["limbs",1]],[["bigwing",2]]]},{id:"e2",at:[-38,-66],r:6.5,waves:[[["limbs",2]]]}],seals:[{id:"iris",t:46,pts:[[-6,18],[13,17],[5,1.5],[-6,5]]}],gates:[{at:[16.5,4],ry:2.13,w:4,need:"iris"},{at:[13,-48.8],ry:1.09,w:4,need:"mini"}],boss:{type:"harbinger",at:8,r:21,edge:0,intro:"Turn back, it says, and means it kindly."},chests:[{id:"1",at:[-5,92],y:1,loot:[["broth",2],["shard",4]]},{id:"2",at:[-66,35],y:8,ry:Dt/2,loot:[["shard",9],["keepsake",1],["hopes",80]]},{id:"3",at:[70,-2],y:10,ry:-Dt/2,locked:1,loot:[["ember",6],["heart",1],["hopes",80]]},{id:"4",at:[-42,-67],y:12,ry:Dt/2,loot:[["broth",3],["ward",3],["ember",2]]},{id:"5",at:[-32,66],y:3,loot:[["key",1],["bomb",4]]}],finds:[{id:"w",at:[-62,34],y:8,name:"An Island That Followed You"},{id:"e",at:[66,-2],y:10,name:"The Place You Were Born, Approximately"},{id:"s",at:[-38,-66],y:12,name:"The Back of the Sky"}],build(s){let t=(a,o,l,c)=>{if(s.cyl(a,o,l-5,l,c,{floor:1}),s.draw(a,l,o,a,h=>{h.cyl(c,c*.97,.7,6970008,{p:[0,-.35,0],n:16,c2:8680628}),h.cone(c*.96,c*1.3+3,3943528,{r:[Dt,0,0],p:[0,-.7-(c*1.3+3)/2,0],n:11,noise:.05});for(let u=0;u<5;u++){let d=u*1.26+1;h.cone(c*.16,2.5+u,5915792,{r:[Dt,0,0],p:[Yt(d)*c*.6,-2.4-u,Bt(d)*c*.6],n:5})}}),c>6){let h=[...s.path,{x:-62,z:34},{x:66,z:-2},{x:-38,z:-66}].filter(y=>{let m=Math.hypot(y.x-a,y.z-o);return m>1&&m<58}).map(y=>Math.atan2(y.z-o,y.x-a)),u=s.R()*6,d=-1;for(let y=0;y<24;y++){let m=y/24*Ue,x=Math.min(...h.map(v=>Math.abs(xi(v,m))));x>d&&(d=x,u=m)}let f=a+Yt(u)*(c*.82),p=o+Bt(u)*c*.82;c<15&&s.put(s.fab("be",wu(12599520,4864120),2),f,l,p,{r:1.6,h:1.4,ry:-u-Dt/2});for(let y=0;y<c*1.1;y++){let m=s.R()*6.28,x=c*(.7+s.R()*.24);s.put(s.fab("cx",bu(10117375),3),a+Yt(m)*x,l,o+Bt(m)*x,{s:.6+s.R()*.6})}for(let y=0;y<4;y++){let m=s.R()*6.28,x=c*s.R()*.8;s.put(s.fab("ef",Ra(5917344,13656319,16777215),3),a+Yt(m)*x,l,o+Bt(m)*x)}s.lamp(a+2,l+2.4,o,11559167,12,1.3),s.lamp(a-3,l+1.4,o-3,5300448,9,.9)}},e=s.path;e.forEach(a=>t(a.x,a.z,a.y,a.w));let i=(a,o,l)=>{let c=Math.hypot(o.x-a.x,o.z-a.z),h=a.w,u=c-(l??o.w),d=Math.max(1,Math.ceil((u-h)/3.4));for(let f=1;f<d;f++){let p=(h+(u-h)*f/d)/c,y=Bt(f*2.3)*.7,m=(o.z-a.z)/c,x=-(o.x-a.x)/c,v=gi(a.x,o.x,p)+m*y,E=gi(a.z,o.z,p)+x*y,_=gi(a.y,o.y,f/d);f%3===2?s.platform(v,E,_,1.5,n,{move:{x:m*1.1,z:x*1.1,sp:.7,ph:f}}):(s.cyl(v,E,_-1,_,1.55),s.draw(v,_,E,f,n))}},n=a=>{a.cyl(1.55,1.35,.5,8680628,{p:[0,-.25,0],n:7}),a.cone(1.3,1.6,4864120,{r:[Dt,0,0],p:[0,-1.3,0],n:6}),a.eye(.2,{p:[0,-.05,0],r:[-1.57,0,0],iris:6353120,glow:.8})};for(let a=0;a<e.length-1;a++)i(e[a],e[a+1]);for(let[a,o]of[[e[3],[-62,34,8,8]],[e[5],[66,-2,10,8]],[e[7],[-38,-66,12,8]]]){let l={x:o[0],z:o[1],y:o[2],w:o[3]};t(l.x,l.z,l.y,l.w),i(a,l)}let r=e[8];for(let a=0;a<7;a++){let o=a/7*Ue,l=a%2?9:14.5;s.platform(r.x+Yt(o)*l,r.z+Bt(o)*l,r.y+1.7,2.1,c=>{c.cyl(2.1,1.7,.5,11047144,{p:[0,-.25,0],n:9}),c.tor(1.8,.07,16777215,{r:[1.57,0,0],p:[0,.02,0],n:18,k:4,glow:.7}),c.cone(1.4,1.4,5915792,{r:[Dt,0,0],p:[0,-1.1,0],n:7})},{lift:1})}for(let a=0;a<22;a++){let o=a*2.4,l=60+a%5*22,c=s.mesh(h=>{if(a%3===0)Tr(6970008,0)(h,0,Math.random);else if(a%3===1)yu(3943528,8680628)(h,0,Math.random);else for(let u=0;u<7;u++)h.box(3,.4,1,6970008,{p:[0,u*.5,u*1]})},Yt(o)*l,-8+a*7%40,Bt(o)*l,{key:"dfl"+a%3});c.scale.setScalar(1.6+a%4),c.rotation.set(ot(.6),ot(6),ot(.8)),s.floaty(c,1.4,.2,.04)}s.titans=[[-120,-30,0],[128,30,1],[30,-190,2]].map(([a,o,l])=>{let c=new qn("titan"),h=c.part(null,[0,0,0],u=>{u.ball(24,3810408,{s:[1,1.5,.8],noise:.12,d:3});for(let d=0;d<8;d++){let f=d/8*6.28;u.tube([[Yt(f)*16,-20,Bt(f)*12],[Yt(f)*24,-50,Bt(f)*18],[Yt(f+.3)*18,-90,Bt(f)*14]],5,.6,2890324,{n:6})}for(let d of[-1,1])u.tube([[d*12,26,0],[d*26,46,-4],[d*22,66,4]],3,.4,5913240,{n:6})});c.eye(h,[0,10,17],9,{iris:13652223,glow:.7,slit:1});for(let u=0;u<5;u++)c.eye(h,[-14+u*7,-8-u%2*6,17],2.4,{iris:6353120,glow:.7});return c.root.position.set(a,18,o),c.root.rotation.y=Math.atan2(-a,-o),s.g.add(c.root),{model:c,t:l*7,state:"move",st:0,def:{fly:1,bob:9},seed:l,spd:0}})},update(s,t){for(let e of s.titans)e.t+=t*.5,Up(e,t,s.G.player.head)}},mountain:{id:"mountain",name:"The Mountain of Hopes",theme:"mountain",seed:88,size:240,S:2,path:(()=>{let s=[[0,104,0,7],[0,84,0,8]];for(let t=0;t<=20;t++){let e=t/20,i=Dt/2+e*9.4,n=74-e*48;s.push([Yt(i)*n,Bt(i)*n,2+e*36,4.6])}return s.push([0,-6,39,6],[0,0,39,13]),s})(),roam:8,branches:[[[-40,92,0,6],[0,88,0,5]]],hills:{amp:1.5,w:9,slope:-.1,bump:.3},far:60,killY:-40,sky:{h:10115718,m:5651584,z:1840192,c:14192800,cl:.55,stars:.8,moon:{az:.5,el:.35,size:120,iris:14723168,halo:15777968},sun:16767160,sunK:1.05,sky:9076936,skyK:.8,gnd:5257306,rim:16760992,fog:[40,210]},ground:Rr(6453356,7234180,9996944,6840448),portals:[zs([0,109],Dt)],cps:[[4,98],[5,8]],chests:[{id:"cave",at:[-44,96],ry:1.2,loot:[["weapon","ancient"],["hopes",40]],reveal:"cairns"},{id:"trial",at:[9,-7],ry:-1,big:1,loot:[["weapon","voids"],["hopes",40]],reveal:"trial"}],finds:[{id:"behind",at:[-40,92],name:"Behind the Mountain"}],seals:[{id:"cairns",t:1e6,pts:[]}],build(s){s.spec.seals[0].pts=[5,11,17].map(t=>{let e=s.path[t],i=Math.hypot(e.x,e.z);return[e.x*(1+3.4/i),e.z*(1+3.4/i)]}),s.scatter(70,1,16,(t,e,i,n,r)=>{if(e>37||Math.hypot(t,i)<16)return!1;s.put(s.fab(r()<.5?"rk":"tr",r()<.55?xu(9076888):cs(6969448,14196912),3),t,e-.2,i,{ry:r()*6,r:.5,h:1})}),s.scatter(120,-1.5,5,(t,e,i,n,r)=>s.put(s.fab(r()<.5?"ef":"sp",r()<.5?Ra(8034944,16769256,15773792):vc(8034960,16771248),3),t,e,i,{ry:r()*6})),s.along(9,(t,e,i,n,r,a)=>{if(Math.hypot(t,i)<15)return;let o=t+Yt(n)*(r-.4),l=i-Bt(n)*(r-.4),c=s.ground(o,l);s.draw(o,c,l,n,h=>{h.cyl(.16,.24,.8,11049640,{p:[0,.4,0],n:6}),h.ball(.14,16769184,{p:[0,.92,0],glow:1,d:1})}),s.lamp(o,c+1,l,16767136,6,.8)}),s.grass(1500,-1,8,Sr(10135688,12095656),.1),s.draw(0,38.7,-17,0,Pp(11051184,9208984)),s.cyl(0,-17,30,60,5.6),s.draw(0,39,0,0,t=>{t.cyl(7.5,8,.3,11577012,{p:[0,0,0],n:20}),t.tor(5,.07,16769184,{r:[1.57,0,0],p:[0,.17,0],n:32,k:4,glow:.5}),t.cyl(.7,1,.7,13155528,{p:[0,.45,-3.2],n:8}),t.eye(.32,{p:[0,.95,-3.2],r:[-.7,0,0],iris:16765040,glow:.7,lid:13155528});for(let e=0;e<6;e++){let i=e/6*Ue+.5;t.cyl(.2,.26,3.4,11577012,{p:[Yt(i)*7,1.6,Bt(i)*7],n:7}),t.ball(.22,16769184,{p:[Yt(i)*7,3.5,Bt(i)*7],glow:.9,d:1})}}),s.cyl(0,0,36,39.16,7.8,{floor:1}),s.cyl(0,-3.2,39,40,.8),s.lamp(0,41,-3,16767136,14,1.4),s.G.story.shrine(s)},update(s,t){s.G.story.shrineUpdate(s,t)},dispose(s){s.G.story.shrineClose(s)}},socket:{id:"socket",name:"The Socket",section:6,theme:"moon",seed:99,size:200,void:1,path:[[0,62,0,7],[0,44,0,4],[0,0,0,23]],sky:{h:3803676,m:1311758,z:196867,c:10099256,cl:1.2,stars:1.4,moon:{hide:!0,az:0,el:.6},sun:16763072,sunK:1.5,sky:9063032,skyK:1.35,gnd:5905460,rim:16738944,fogc:2492436,fog:[40,190]},portals:[zs([0,66],Dt),Ar([0,21],Dt)],cps:[[3.4,58],[0,27]],boss:{type:"moon",at:2,r:22,edge:-.6,intro:"It stops pretending to be the moon."},chests:[{id:"1",at:[-4,60],y:0,loot:[["broth",3],["dew",4],["ward",2]]}],build(s){let t=(e,i,n)=>{s.cyl(e,i,-6,0,n,{floor:1}),s.draw(e,0,i,0,r=>{r.cyl(n,n*.96,.8,8010832,{p:[0,-.4,0],n:28,c2:10114152}),r.cone(n*.95,n+6,3937320,{r:[Dt,0,0],p:[0,-.8-(n+6)/2,0],n:13})})};t(0,62,7),t(0,0,23);for(let e=0;e<9;e++){let i=53.6-e*3.55;s.cyl(Bt(e)*.5,i,-1,0,1.75),s.draw(Bt(e)*.5,0,i,e,n=>{n.cyl(1.75,1.5,.5,10114152,{p:[0,-.25,0],n:8})})}s.draw(0,0,0,0,e=>{for(let i=1;i<4;i++)e.tor(i*6.2,.09,16748672,{r:[1.57,0,0],p:[0,.03,0],n:40,k:4,glow:.35});for(let i=0;i<26;i++){let n=i/26*Ue;e.tube([[Yt(n)*22.6,-1,Bt(n)*22.6],[Yt(n)*24.5,2,Bt(n)*24.5],[Yt(n)*23.6,5+i%3*1.6,Bt(n)*23.6]],.5,.06,5906484,{n:5}),e.eye(.5,{p:[Yt(n)*23,-.6,Bt(n)*23],r:[0,Dt/2-n+Dt,0],iris:16756832,glow:.5})}});for(let e=0;e<6;e++){let i=e/6*Ue;s.lamp(Yt(i)*15,2.5,Bt(i)*15,e%2?16732256:16756848,15,1.2)}for(let e=0;e<6;e++){let i=e/6*Ue+.5;s.platform(Yt(i)*13,Bt(i)*13,1.7,2.2,n=>{n.cyl(2.2,1.7,.5,14721184,{p:[0,-.25,0],n:9}),n.tor(1.9,.07,16777215,{r:[1.57,0,0],p:[0,.02,0],n:18,k:4,glow:.7})},{lift:1})}for(let e=0;e<14;e++){let i=e*2.4,n=s.mesh(r=>wu(16732256,5906484)(r,0,Math.random),Yt(i)*(50+e*3),-6+e*5%34,Bt(i)*(50+e*3),{key:"soe"});n.scale.setScalar(2+e%3),n.lookAt(0,0,0),s.floaty(n,1.5,.2,0)}}}};var Up=(s,t,e)=>hs(s,t,e);var Fp={"crawler:bite":.66,"lurker:combo":.79,"skitter:bite":.85,"elder_crawler:bite":1.54,"longarm:sweepR":2.05,"longarm:sweepL":2.06,"longarm:slam":2.38,"longarm:combo":2.07,"grove:sweepR":2.98,"grove:sweepL":2.98,"grove:combo":3.01,"cloak:reach":1.03,"manyeye:combo":1.17,"armor:slam":2.12,"armor:combo":1.72,"multiarm:combo":1.19,"multiarm:spin":1.3,"tall:sweepR":2.41,"executioner:sweepR":3.25,"executioner:combo":3.2,"limbs:combo":1.54,"phaser:combo":1.7,"phaser:slam":2.02,"watcher:sweepR":3.94,"watcher:sweepL":3.94,"watcher:combo":4.33,"brood:bite":2.96,"saint:sweepR":4.94,"saint:combo":4.65,"crowned:combo":3.88,"crowned:sweepR":3.92,"crowned:spin":3.95,"harbinger:combo":3.12};var Bp=(s,t)=>(Fp[(s.def.model||s.type)+":"+t.anim]??99)*(s.def.size?s.size/s.def.size:s.size),Op=(s,t,e)=>Math.round(Math.min(e,Bp(s,t)+.1)*100)/100,Au=(s,t,e)=>{let i=Bp(s,e);if(i>90||!s.def.sp||s.dist<i*.8)return;let n=Math.min(3.2+s.def.sp+s.size,(s.dist-i*.75)*9)*t;s.push(Math.sin(s.yaw)*1,Math.cos(s.yaw)*1,n),s.dist-=n},sv=(s,t=0)=>[Wt(s.x),Wt(s.y+t),Wt(s.z)],yi=(s,t)=>{let e={cd:2.2,w:1,min:0,...t,...s};return e.actf&&(e.act=e.actf(e)),e},rv=(s,t,e)=>{let i=O().subVectors(t,s);return i.normalize().multiplyScalar(e),i},av=s=>O(s.pos.x,s.pos.y-.3,s.pos.z),z={swipe:s=>yi(s,{anim:"bite",step:1,range:1.7,wind:.65,act:.25,rec:.6,arc:.3,start(t,e,i){e.haz({k:"melee",e:t.id,d:.08,r:Op(t,i,i.reach||i.range+.35),arc:i.arc,dmg:i.dmg,heavy:i.heavy,low:i.low,unb:i.unb}),e.au.play("whoosh_heavy",t.pos,3)}}),combo:s=>yi(s,{anim:"combo",step:1,range:2.4,wind:.7,n:3,gap:.55,rec:.8,arc:.25,actf:t=>t.n*t.gap,start(t,e,i){for(let n=0;n<i.n;n++)e.haz({k:"melee",e:t.id,d:.12+n*i.gap,r:Op(t,i,i.reach||i.range+.4),arc:i.arc,dmg:i.dmg,heavy:i.heavyLast&&n===i.n-1,snd:1})},tick(t,e,i,n){let r=e.tgt(t);r&&(t.yaw=ks(t.yaw,Math.atan2(r.pos.x-t.pos.x,r.pos.z-t.pos.z),n*1.8),t.dist>i.range*.7&&t.push(Math.sin(t.yaw),Math.cos(t.yaw),(i.creep??2)*n))}}),lunge:s=>yi(s,{anim:"lunge",range:5,min:1.5,wind:.7,act:.45,rec:.8,sp:9,hop:1.6,start(t,e,i){let n=e.tgt(t);t.lock=t.yaw,n&&!t.def.fly&&i.hop&&(t.vy=i.hop,t.air=!0),t.def.fly&&n?t.lockY=Zt((n.pos.y-.35-t.pos.y)/i.act,-6,6):t.lockY=0,e.haz({k:"contact",e:t.id,dur:i.act+.1,r:i.r||.75,dmg:i.dmg,heavy:i.heavy}),e.au.play("whoosh_heavy",t.pos,4)},tick(t,e,i,n){let r=t.push(Math.sin(t.lock),Math.cos(t.lock),i.sp*n);t.lockY&&(t.pos.y+=t.lockY*n),r&&i.crash&&(t.crash=!0)}}),shot:s=>yi(s,{anim:"shoot",range:14,min:0,wind:.7,act:.15,rec:.7,n:1,spread:.16,sp:6.5,r:.13,color:16743002,start(t,e,i){zp(t,e,i)}}),barrage:s=>yi(s,{anim:"shoot",range:18,wind:.8,n:1,vol:4,gap:.4,rec:.8,spread:.2,sp:7.5,r:.15,color:16743002,actf:t=>t.vol*t.gap,start(t){t.vol=0},tick(t,e,i){for(;t.vol<i.vol&&t.st>=t.vol*i.gap;)t.vol++,e.n>2&&t.retarget(e),zp(t,e,i)}}),ring:s=>yi(s,{anim:"slam",range:6,wind:.95,act:.2,rec:.9,sp:6.5,R:11,n:1,start(t,e,i){let n=e.region.ground(t.pos.x,t.pos.z,t.pos.y+1);for(let r=0;r<i.n;r++)e.haz({k:"ring",p:[Wt(t.pos.x),Wt(n),Wt(t.pos.z)],sp:i.sp,R:i.R,dmg:i.dmg,d:r*(i.gap||.8),color:i.color});i.slam!==0&&e.haz({k:"melee",e:t.id,d:.05,r:i.reach||2.4,arc:-1,dmg:i.dmg*1.2,heavy:1})}}),zones:s=>yi(s,{anim:"cast",range:16,wind:.7,act:.3,rec:.8,r:1.3,delay:1.1,n:1,pat:"on",color:16730730,start(t,e,i){let n=(a,o,l,c=i.r)=>e.haz({k:"zone",p:[Wt(a),Wt(e.region.ground(a,o,e.region.arenaY(t)+2.5)),Wt(o)],r:c,d:Wt(l),dmg:i.dmg,color:i.color}),r=e.targets();if(i.pat==="on")for(let a of r)for(let o=0;o<i.n;o++)n(a.pos.x+(o?ot(-2.4,2.4):0),a.pos.z+(o?ot(-2.4,2.4):0),i.delay+o*(i.gap??.28));if(i.pat==="line")for(let a of i.fan||[0])for(let o=1;o<=i.n;o++)n(t.pos.x+Math.sin(t.yaw+a)*o*i.r*1.5,t.pos.z+Math.cos(t.yaw+a)*o*i.r*1.5,i.delay+o*.09);if(i.pat==="ring")for(let a=0;a<i.n;a++){let o=a/i.n*6.283+t.seed,l=i.rad||5;n(t.pos.x+Math.sin(o)*l,t.pos.z+Math.cos(o)*l,i.delay+(i.gap||0)*a)}if(i.pat==="scatter"){let a=e.region.arenaOf(t);for(let o=0;o<i.n;o++){let l=ot(6.283),c=Math.sqrt(Math.random())*a.r;n(a.x+Math.sin(l)*c,a.z+Math.cos(l)*c,i.delay+o*(i.gap??.12))}}}}),beam:s=>yi(s,{anim:"cast",range:16,wind:.5,tele:.8,dur:1.8,rec:.8,sweep:1.1,len:18,n:1,actf:t=>t.tele+t.dur,start(t,e,i){let n=Math.random()<.5?-1:1;for(let r=0;r<i.n;r++)e.haz({k:"beam",e:t.id,y0:Wt(t.yaw-n*i.sweep/2+r*6.283/i.n),sw:Wt(n*i.sweep),d:i.tele,dur:i.dur,len:i.len,dmg:i.dmg,h:i.h??1.05,color:i.color||16732320});e.au.play("beam",t.pos)}}),summon:s=>yi(s,{anim:"cast",range:40,wind:1,act:.3,rec:1,cd:14,n:3,max:5,types:["crawler"],ok:(t,e,i)=>e.minions(t)<i.max,start(t,e,i){let n=i.n+(e.tier>1?1:0)+(e.tier>3?1:0);for(let r=0;r<n;r++){let a=r/n*6.283+ot(1),o=i.rad||3;e.spawn(Us(i.types),t.pos.x+Math.sin(a)*o,t.pos.z+Math.cos(a)*o,{enc:t.enc,by:t.id,y:t.pos.y})}e.au.play("squelch",t.pos)}}),blink:s=>yi(s,{anim:"cast",range:30,wind:.45,act:.3,rec:.2,cd:6,rad:3,start(t,e,i){let n=e.tgt(t);if(!n)return;e.fx(t.pos,i.color||10124031,24);let r=i.behind?Math.atan2(t.pos.x-n.pos.x,t.pos.z-n.pos.z)+3.14+ot(-.7,.7):ot(6.283);t.tele(e,n.pos.x+Math.sin(r)*i.rad,n.pos.z+Math.cos(r)*i.rad),e.fx(t.pos,i.color||10124031,24),e.au.play("blink",t.pos)}}),grab:s=>yi(s,{anim:"reach",range:5,wind:1,act:.35,rec:1,dur:2.6,start(t,e,i){e.haz({k:"grab",e:t.id,d:.12,r:i.reach||i.range+.6,arc:.75,dur:i.dur,dmg:i.dmg})}}),gravity:s=>yi(s,{anim:"cast",range:60,wind:1.1,act:.4,rec:.6,cd:24,dur:11,start(t,e,i){e.haz({k:"grav",dur:i.dur,g:.32}),e.haz({k:"floor",d:i.warn||4.5,dur:i.dur-(i.warn||4.5)-1,dmg:i.dmg})}}),spread:s=>yi(s,{anim:"cast",range:60,wind:.8,act:.3,rec:.8,cd:14,start(t,e,i){e.haz({k:"spread",d:2.6,r:i.r||3,dmg:i.dmg})}}),soak:s=>yi(s,{anim:"cast",range:60,wind:.8,act:.3,rec:.8,cd:18,start(t,e,i){let n=e.region.arenaOf(t),r=e.n>5?3:e.n>1?2:1,a=ot(6.28);for(let o=0;o<r;o++){let l=a+o/r*6.283,c=n.x+Math.sin(l)*n.r*.5,h=n.z+Math.cos(l)*n.r*.5;e.haz({k:"soak",p:[Wt(c),Wt(e.region.ground(c,h,e.region.arenaY(t)+2.5)),Wt(h)],r:1.5,d:5,dmg:i.dmg})}}}),mend:s=>yi(s,{anim:"cast",range:40,wind:.8,act:.4,rec:1,cd:7,start(t,e,i){let n=0;for(let r of e.enemies.values())r!==t&&!r.dead&&!r.def.boss&&r.pos.distanceTo(t.pos)<14&&n++<3&&(r.hp=Math.min(r.maxHp,r.hp+r.maxHp*.2),r.fury=6,e.fx(r.pos,16740528,10));e.au.play("warble",t.pos,1.4)}})};function zp(s,t,e){let i=e.multi?t.targets():[t.tgt(s)],n=s.muzzle();for(let r of i){if(!r)continue;let a=av(r);for(let o=0;o<e.n;o++){let l=rv(n,a,e.sp),c=(o-(e.n-1)/2)*e.spread,h=l.x*Math.cos(c)+l.z*Math.sin(c),u=-l.x*Math.sin(c)+l.z*Math.cos(c);t.haz({k:"shot",p:sv(n),v:[Wt(h),Wt(l.y+(e.lob||0)),Wt(u)],r:e.r,dmg:e.dmg,home:e.home||0,tgt:r.id,color:e.color,life:e.life||5,src:s.id,grav:e.grav||0})}}t.au.play("shot",n)}var le=s=>({hp:40,sp:2.4,turn:4,hopes:2,poise:30,voice:"chirp",pitch:1,size:1,move:"direct",keep:1.4,r:.4,...s}),fs={dummy:le({name:"Straw Man",hp:900,sp:0,turn:0,move:"root",hopes:0,poise:9999,voice:"creak",dummy:1,hits:[[0,1.1,0,.38,1],[0,1.7,0,.24,1]],attacks:[]}),crawler:le({name:"Many-Look",hp:36,sp:2.6,gait:9,pitch:1.4,hits:[[0,.5,0,.4,1]],attacks:[z.lunge({range:3.4,min:0,dmg:8,wind:.7,act:.38,sp:6,hop:2.6,r:.7}),z.swipe({range:1.2,dmg:7})]}),floater:le({name:"Loose Eye",hp:26,sp:1.8,fly:1.5,move:"keep",keep:5.5,pitch:1.8,voice:"warble",hits:[[0,0,0,.3,1]],attacks:[z.shot({dmg:7,cd:3.4,sp:5.5}),z.shot({dmg:7,n:3,cd:5,sp:5.5,tier:2})]}),lurker:le({name:"Grass Tenant",hp:44,sp:3.4,move:"ambush",wake:4.2,gait:8,pitch:.9,hits:[[0,.5,0,.42,1]],attacks:[z.lunge({range:3.2,min:0,dmg:10,wind:.55,act:.35,sp:7,hop:2.4,r:.75}),z.combo({range:1.4,n:2,gap:.45,dmg:6})]}),skitter:le({name:"Shy One",hp:24,sp:5.4,move:"hitrun",gait:13,pitch:2,hopes:3,hits:[[0,.8,0,.32,1],[0,1.2,.1,.24,1.6]],attacks:[z.swipe({range:1.4,dmg:6,wind:.45,rec:.2,cd:2.6})]}),elder_crawler:le({name:"Old Many-Look",mini:1,hp:330,size:2.2,sp:2.4,gait:6,pitch:.6,voice:"growl",hopes:40,poise:110,r:.9,hits:[[0,.5,0,.46,1],[0,.55,.3,.22,1.4]],attacks:[z.lunge({range:6,min:2,dmg:14,wind:.9,act:.5,sp:9,hop:2.5,r:1.2}),z.swipe({range:2.4,dmg:12,wind:.7}),z.ring({range:5,dmg:12,cd:7,R:9}),z.summon({types:["crawler"],n:2,max:3,cd:15})]}),longarm:le({name:"Reacher",hp:92,sp:2,gait:4,pitch:.7,voice:"warble",hopes:5,keep:2.6,hits:[[0,1.6,0,.34,1],[0,2.35,.28,.24,1.6],[0,.8,0,.3,.8]],attacks:[z.swipe({range:3,reach:3.3,arc:.2,dmg:13,wind:.9,act:.32,anim:"sweepR"}),z.swipe({range:3,reach:3.3,arc:.2,dmg:13,wind:.9,act:.32,anim:"sweepL"}),z.swipe({range:2.8,reach:3.3,arc:.85,dmg:20,heavy:1,wind:1.15,anim:"slam",cd:4}),z.combo({range:2.8,n:3,gap:.6,dmg:11,tier:2,cd:5})]}),eyeplant:le({name:"Watching Bloom",hp:84,sp:.9,gait:3,move:"keep",keep:4,voice:"warble",pitch:1.2,hopes:5,hits:[[0,1.45,.1,.34,1.4],[0,.8,0,.4,.9]],attacks:[z.shot({dmg:9,n:3,spread:.3,sp:5,color:15786080,cd:3,home:.5}),z.ring({range:3.5,dmg:11,R:6,cd:6,reach:1.6}),z.zones({dmg:12,n:2,cd:6,tier:1,color:9429088})]}),backcrawl:le({name:"Wrong Way Walker",hp:74,sp:3.2,gait:9,move:"backward",voice:"titter",pitch:1,hopes:5,hits:[[0,.78,0,.34,1],[0,.55,.6,.26,1.6],[0,.8,-.45,.26,1]],attacks:[z.lunge({range:4.2,min:0,dmg:14,wind:.8,act:.4,sp:9,hop:2.6,r:.85})]}),winghead:le({name:"Unattended Head",hp:50,sp:3.4,fly:1.9,move:"swoop",keep:4.5,pitch:1.3,voice:"titter",hopes:4,hits:[[0,0,0,.34,1]],attacks:[z.lunge({range:6.5,min:0,dmg:11,wind:.75,act:.6,sp:9,r:.65}),z.shot({dmg:9,cd:5,color:6348976,tier:1})]}),grove:le({name:"The Grove's Elbow",mini:1,hp:640,size:1.45,sp:2.1,gait:3.4,pitch:.5,voice:"growl",hopes:60,poise:170,keep:3.4,r:.7,hits:[[0,1.5,0,.4,1],[0,2.35,.25,.28,1.5],[0,.8,0,.34,.8]],attacks:[z.swipe({range:4.2,reach:4.6,arc:.1,dmg:17,wind:.95,act:.35,anim:"sweepR"}),z.swipe({range:4.2,reach:4.6,arc:.1,dmg:17,wind:.95,act:.35,anim:"sweepL"}),z.combo({range:4,n:4,gap:.55,dmg:13,cd:5}),z.zones({pat:"line",n:7,r:1.1,dmg:18,cd:6,wind:1,anim:"slam",delay:.5,color:9429088}),z.summon({types:["winghead"],n:1,max:2,cd:18})]}),cloak:le({name:"Nobody",hp:112,sp:2.2,fly:1.35,bob:.6,move:"keep",keep:4.6,pitch:.8,voice:"warble",hopes:8,hits:[[0,.4,0,.32,1.3],[0,-.2,0,.4,1]],attacks:[z.shot({dmg:12,sp:4.2,home:1.5,r:.17,color:8040703,cd:3.2}),z.blink({cd:6,behind:1,rad:2.2,color:8035071}),z.swipe({range:2,dmg:16,wind:.7,anim:"reach",act:.3}),z.zones({dmg:15,n:1,cd:7,tier:1,color:8040703})]}),manyeye:le({name:"Congregant",hp:142,sp:2.2,gait:5,pitch:.9,hopes:8,keep:2,hits:[[0,1.1,0,.36,1],[0,1.85,.05,.32,1.5],[0,.5,0,.3,.8]],attacks:[z.beam({dmg:9,range:10,min:2.5,sweep:1,dur:1.4,cd:6,len:13,color:6344959}),z.combo({range:2,n:2,gap:.6,dmg:13}),z.shot({dmg:11,n:5,spread:.22,cd:6,color:6344959,tier:2})]}),statue:le({name:"Kneeler",hp:150,sp:2.4,gait:6,stone:1,voice:"creak",hopes:9,poise:60,r:.55,hits:[[0,.7,0,.5,1],[0,.8,.55,.28,1.4]],attacks:[z.lunge({range:4,min:0,dmg:18,wind:1,act:.4,sp:9,hop:2.6,r:.95,heavy:1,rec:1.2}),z.ring({range:3.5,dmg:14,R:7,cd:7})]}),wingling:le({name:"Hymn-Gnat",hp:40,sp:4,fly:1.7,move:"swoop",keep:3.6,pitch:2.2,hopes:3,hits:[[0,0,0,.27,1]],attacks:[z.lunge({range:5.5,min:0,dmg:9,wind:.55,act:.5,sp:10,r:.55,cd:2.6})]}),reliquary:le({name:"The Reliquary",mini:1,hp:980,size:1.2,sp:1.8,fly:2.3,bob:.8,core:1,voice:"growl",pitch:.6,hopes:90,poise:999,keep:3.4,r:1.1,hits:[[0,.35,.45,.48,1.6],[0,-.3,0,.8,.45],[0,1.3,0,.5,.45]],openEvery:3,openT:4,attacks:[z.ring({range:5,dmg:17,n:2,gap:.9,R:12,anim:"slam",cd:4}),z.beam({dmg:11,sweep:1.5,dur:1.8,cd:6,color:4251848}),z.shot({n:7,spread:.25,dmg:12,sp:6,color:4251848,cd:4}),z.swipe({range:3.4,reach:3.9,arc:.3,dmg:20,heavy:1,wind:1,anim:"slam"})]}),armor:le({name:"Ill-Fitting Knight",hp:200,sp:2,gait:4.5,guard:1,pitch:.6,voice:"growl",hopes:12,poise:90,keep:2,hits:[[0,1.4,0,.48,1],[0,.7,0,.34,.8]],attacks:[z.swipe({range:2.4,reach:2.8,arc:.3,dmg:20,wind:.85,act:.3,anim:"slam",arms:[0],cd:2.6}),z.combo({range:2.4,n:3,gap:.62,dmg:15,arms:[0],cd:4.5}),z.lunge({range:5.5,min:2.8,dmg:18,wind:.9,act:.45,sp:9,hop:0,heavy:1,cd:6})]}),multiarm:le({name:"Handful",hp:230,sp:2.8,gait:7,pitch:1,voice:"titter",hopes:12,keep:1.8,hits:[[0,1.25,0,.42,1],[0,1.9,.1,.26,1.6],[0,.6,0,.32,.8]],attacks:[z.combo({range:2.2,n:5,gap:.4,dmg:11,rec:1.1,cd:3.4}),z.swipe({range:2.4,arc:-.2,dmg:18,wind:.9,act:.4,anim:"spin",cd:4}),z.shot({n:3,dmg:13,cd:5,color:13684800,tier:2})]}),tall:le({name:"Heavy Mourner",hp:280,sp:1.8,gait:3.4,pitch:.45,voice:"growl",hopes:14,poise:110,keep:3.1,hits:[[0,2.05,0,.42,1],[0,2.8,.15,.28,1.6],[0,1.1,0,.38,.8]],attacks:[z.zones({pat:"line",n:4,r:1.05,range:4.5,delay:.25,dmg:26,wind:1.25,anim:"slam",arms:[0],cd:3.6,color:16732224}),z.swipe({range:3.8,reach:4.2,arc:-.1,dmg:24,heavy:1,low:1,wind:1.15,act:.4,anim:"sweepR",arms:[0],cd:3}),z.ring({range:4,dmg:18,cd:7,tier:1})]}),puppet:le({name:"String-Mother",hp:150,sp:2.6,fly:3,move:"keep",keep:7.5,pitch:1.1,voice:"warble",hopes:16,hits:[[0,0,0,.46,1.2]],attacks:[z.mend({cd:6}),z.shot({n:2,dmg:13,home:1.2,sp:4.6,color:16740528,cd:3.6}),z.summon({types:["multiarm"],n:1,max:1,cd:20,tier:3})]}),executioner:le({name:"The Kindly Executioner",mini:1,hp:1250,size:1.35,sp:2.2,gait:3.2,pitch:.4,voice:"growl",hopes:130,poise:300,keep:3.6,r:.8,hits:[[0,2.05,0,.46,1],[0,2.8,.15,.32,1.6],[0,1.1,0,.42,.8]],openEvery:4,openT:3.2,attacks:[z.zones({pat:"line",n:7,r:1.2,range:7,delay:.3,dmg:28,wind:1.15,anim:"slam",arms:[0],cd:3}),z.swipe({range:5,reach:5.6,arc:-.2,dmg:26,heavy:1,low:1,wind:1.05,act:.4,anim:"sweepR",arms:[0],cd:2.6}),z.combo({range:4.4,n:4,gap:.7,dmg:19,heavyLast:1,arms:[0],cd:5}),z.lunge({range:10,min:4.5,dmg:24,wind:.9,act:.6,sp:13,hop:0,r:1.2,heavy:1,cd:6}),z.summon({types:["armor"],n:1,max:2,cd:24})]}),bigwing:le({name:"Vast Regard",hp:240,sp:3.4,fly:2.4,move:"swoop",keep:7,pitch:.7,voice:"warble",hopes:18,hits:[[0,0,0,.56,1]],attacks:[z.lunge({range:9,min:0,dmg:22,wind:.9,act:.75,sp:12,r:1,cd:3.6}),z.barrage({vol:3,dmg:14,color:13656319,cd:4.5}),z.beam({dmg:13,sweep:1.2,dur:1.3,color:13656319,cd:8,tier:1})]}),limbs:le({name:"Eightfold",hp:330,sp:3.6,gait:8,pitch:.7,hopes:18,poise:90,keep:2,hits:[[0,1.05,0,.52,1]],attacks:[z.combo({range:2.6,n:4,gap:.42,dmg:15,cd:3}),z.lunge({range:7,min:2.6,dmg:22,wind:.75,act:.5,sp:12,hop:3.4,r:1.1,cd:4}),z.ring({range:4,dmg:18,n:2,gap:.7,cd:7})]}),splitter:le({name:"Three Opinions",hp:260,sp:2.4,fly:1.7,pitch:.9,voice:"warble",hopes:14,split:["splitling",3],keep:4.5,move:"keep",hits:[[0,0,0,.56,1]],attacks:[z.shot({n:3,spread:.3,dmg:14,sp:6,home:.7,color:16736448,cd:3}),z.ring({range:5,dmg:16,cd:6,R:8})]}),splitling:le({name:"Opinion",hp:62,sp:4.2,fly:1.4,move:"swoop",keep:3.4,pitch:1.9,hopes:4,hits:[[0,0,0,.3,1]],attacks:[z.lunge({range:5,min:0,dmg:13,wind:.6,act:.45,sp:10,r:.6,cd:2.4})]}),phaser:le({name:"The Occasional",hp:220,sp:3,gait:5,move:"phase",pitch:.8,voice:"titter",hopes:18,keep:1.9,hits:[[0,1.35,0,.4,1],[0,2.1,.1,.28,1.6]],attacks:[z.blink({cd:4,behind:1,rad:2,color:11575551,w:2}),z.combo({range:2.4,n:3,gap:.45,dmg:15,cd:2.4,wind:.6}),z.swipe({range:2.6,dmg:24,heavy:1,wind:.95,anim:"slam",cd:3})]}),choir:le({name:"The Turning Choir",mini:1,hp:2200,size:1.3,sp:2.4,fly:2.6,move:"keep",keep:6,core:1,pitch:.5,voice:"growl",hopes:200,poise:999,r:1.2,hits:[[0,0,.1,.6,1.5],[0,0,0,1.2,.5]],openEvery:3,openT:4.5,attacks:[z.barrage({vol:5,n:3,dmg:15,color:16760896,gap:.38,cd:4}),z.beam({n:2,dmg:14,sweep:2.2,dur:2.6,color:16760896,cd:7}),z.ring({range:60,n:3,gap:.75,R:14,dmg:18,cd:5,slam:0}),z.summon({types:["splitling"],n:2,max:3,cd:18})]}),winged:le({name:"The Winged Eye",title:"It was only curious",boss:1,hp:420,sp:2.6,fly:1.7,move:"orbit",keep:4.6,pitch:1.2,voice:"warble",hopes:40,poise:9999,r:.7,hits:[[0,0,0,.66,1]],openEvery:1,openT:3.4,openMul:1.6,sag:.45,phases:[{until:.6,gap:1.1,attacks:[z.shot({dmg:7,n:1,wind:.9,sp:5}),z.lunge({range:40,dmg:10,wind:1.15,act:.7,sp:8.5,r:.85,anim:"lunge"})]},{until:0,gap:.9,say:"Its smaller eyes open.",attacks:[z.shot({dmg:8,n:3,spread:.25,wind:.85,sp:5.5}),z.lunge({range:40,dmg:11,wind:1,act:.7,sp:9.5,r:.85}),z.summon({types:["floater"],n:2,max:2,cd:16})]}]}),brood:le({name:"The Brood Mother",title:"All of them were hers",boss:1,major:1,hp:2300,sp:2.2,gait:3.5,size:1,move:"stalk",keep:4,turn:1.6,pitch:.7,voice:"growl",hopes:120,poise:9999,r:1.7,hits:[[0,1.9,.5,1.3,1],[0,2,-1.4,1.15,1],[0,1.5,1.7,.6,1.4]],openEvery:4,openT:4,phases:[{until:.55,gap:1,attacks:[z.lunge({range:40,min:5,dmg:20,wind:1.3,act:1.15,sp:12,hop:0,r:2.1,heavy:1,crash:1,cd:5}),z.ring({range:9,dmg:16,wind:1.2,R:15,reach:3.4,cd:4}),z.swipe({range:3.6,reach:4.4,arc:.2,dmg:16,wind:.9,cd:2}),z.summon({types:["crawler"],n:3,max:4,cd:16,rad:5})]},{until:0,gap:.75,say:"The eggs are listening.",attacks:[z.lunge({range:40,min:4,dmg:22,wind:1.05,act:1.15,sp:14,hop:0,r:2.1,heavy:1,crash:1,cd:4}),z.ring({range:10,dmg:17,wind:1.1,R:16,n:2,gap:1,reach:3.4,cd:4}),z.swipe({range:3.6,reach:4.4,arc:.2,dmg:18,wind:.8,cd:2}),z.summon({types:["crawler","floater","skitter"],n:4,max:5,cd:16,rad:5}),z.zones({pat:"scatter",n:9,r:1.5,dmg:16,cd:8,color:16752768})]}]}),watcher:le({name:"The Watcher",title:"Between one tree and the next",boss:1,major:1,hp:3600,sp:2.6,fly:2.5,bob:1.4,move:"stalk",keep:4.2,turn:2.4,pitch:.55,voice:"warble",hopes:180,poise:9999,r:1.2,hits:[[0,.4,.3,1,1.1],[0,-.6,0,.95,1]],openEvery:4,openT:4,sag:.9,phases:[{until:.6,gap:.9,attacks:[z.swipe({range:5,reach:5.6,arc:.1,dmg:20,wind:1,act:.4,anim:"sweepR",cd:2}),z.swipe({range:5,reach:5.6,arc:.1,dmg:20,wind:1,act:.4,anim:"sweepL",cd:2}),z.grab({range:5.5,dmg:7,cd:9,wind:1.1}),z.beam({dmg:13,sweep:1.3,dur:1.8,color:16764992,cd:7}),Hp({cd:11})]},{until:0,gap:.7,say:"Only one of them is blinking.",attacks:[z.combo({range:5,reach:5.6,n:3,gap:.7,dmg:17,wind:.9,cd:4}),z.grab({range:6,dmg:8,cd:9,wind:1}),z.beam({dmg:14,sweep:1.7,dur:1.9,color:16764992,cd:7}),ov({cd:19,w:3}),Hp({cd:10}),z.zones({n:3,dmg:18,cd:6,color:16764992})]}]}),illusion:le({name:"The Watcher",model:"watcher",fake:1,noblink:1,hp:1,sp:2,fly:2.5,move:"stalk",keep:5,turn:2,pitch:.55,voice:"warble",hopes:0,r:1.2,hits:[[0,.4,.3,1,1],[0,-.6,0,.95,1]],attacks:[z.swipe({range:5,reach:5.6,arc:.1,dmg:9,wind:1.1,act:.4,anim:"sweepR",cd:3}),z.shot({dmg:9,n:3,color:16764992,cd:4})]}),saint:le({name:"The Hollow Saint",title:"Canonised for looking away",boss:1,major:1,hp:5400,sp:2.5,fly:2.6,bob:.8,move:"stalk",keep:4.4,turn:2.2,pitch:.6,voice:"growl",hopes:260,poise:9999,r:1.2,hits:[[0,1.7,.1,.7,1.5],[0,.5,0,.95,1],[0,-.8,0,.8,1]],openEvery:4,openT:4,sag:.8,phases:[{until:.66,gap:.85,attacks:[z.swipe({range:6,reach:6.6,arc:-.1,dmg:24,wind:1.05,act:.45,anim:"sweepR",arms:[0],cd:2}),z.combo({range:5.5,reach:6.2,n:2,gap:.85,dmg:21,wind:.9,arms:[0],cd:3}),z.zones({pat:"line",n:8,r:1.15,delay:.4,dmg:24,wind:1.1,anim:"slam",arms:[0],range:12,cd:4,color:6349040})]},{until:.3,gap:.75,say:"It kneels to no one. Others kneel for it.",attacks:[z.swipe({range:6,reach:6.6,arc:-.1,dmg:25,wind:.95,act:.45,anim:"sweepR",arms:[0],cd:2}),z.combo({range:5.5,reach:6.2,n:3,gap:.75,dmg:21,heavyLast:1,arms:[0],cd:4}),z.summon({types:["wingling","wingling","cloak"],n:3,max:4,cd:20}),z.zones({pat:"ring",n:10,rad:6,r:1.4,dmg:22,cd:7,color:6349040}),z.barrage({vol:4,n:3,dmg:15,color:6349040,cd:6})]},{until:0,gap:.6,say:"The halo begins to turn.",attacks:[z.combo({range:6,reach:6.4,n:4,gap:.66,dmg:22,heavyLast:1,arms:[0],cd:3}),z.zones({pat:"line",fan:[-.5,0,.5],n:8,r:1.15,delay:.4,dmg:25,anim:"slam",arms:[0],range:14,cd:4,color:6349040}),z.beam({n:2,dmg:17,sweep:1.9,dur:2.3,color:6349040,cd:8}),z.barrage({vol:6,n:3,dmg:15,color:6349040,cd:6}),z.summon({types:["wingling"],n:3,max:4,cd:20})]}]}),crowned:le({name:"The Crowned One",title:"He ruled what was left",boss:1,major:1,hp:8800,sp:2.3,gait:3,move:"stalk",keep:3.8,turn:2,pitch:.4,voice:"growl",hopes:360,poise:9999,r:1.3,hits:[[0,3.1,.6,.6,1.5],[0,2.8,0,1.15,1],[0,1.5,0,.85,.9]],openEvery:5,openT:4,phases:[{until:.68,gap:.8,attacks:[z.combo({range:4.8,reach:5.6,n:3,gap:.8,dmg:23,wind:.95,arms:[0,1],heavyLast:1,cd:2}),z.swipe({range:5,reach:6,arc:-.2,low:1,heavy:1,dmg:27,wind:1.1,act:.45,anim:"sweepR",arms:[0],cd:3}),z.ring({range:9,dmg:21,wind:1.1,R:16,arms:[2,3],reach:3.4,cd:5})]},{until:.34,gap:.7,say:"His guard answers, out of habit.",attacks:[z.combo({range:4.8,reach:5.6,n:4,gap:.68,dmg:23,arms:[0,1,4],cd:3}),z.ring({range:12,dmg:22,n:3,gap:.85,R:17,arms:[2,3],reach:3.4,cd:5}),z.summon({types:["armor"],n:2,max:2,cd:26,rad:6}),z.zones({pat:"line",fan:[-.35,0,.35],n:8,r:1.2,delay:.4,dmg:27,anim:"slam",arms:[4,5],range:14,cd:5}),z.lunge({range:40,min:6,dmg:28,wind:1,act:.8,sp:13,hop:0,r:1.9,heavy:1,cd:7})]},{until:0,gap:.5,say:"All six hands, at last.",attacks:[z.combo({range:5.2,reach:5.8,n:6,gap:.52,dmg:21,heavyLast:1,wind:.85,rec:1.3,cd:3}),z.swipe({range:5,reach:6.2,arc:-1,heavy:1,dmg:30,wind:1.2,act:.6,anim:"spin",cd:4}),z.beam({n:3,dmg:18,sweep:1.7,dur:2.4,color:16736304,cd:9}),z.ring({range:12,dmg:22,n:3,gap:.7,sp:8,R:18,arms:[2,3],reach:3.4,cd:5}),z.zones({n:3,dmg:24,cd:6}),z.summon({types:["armor"],n:1,max:2,cd:28,rad:6})]}]}),harbinger:le({name:"The Harbinger",title:"It came first. It is sorry.",boss:1,major:1,hp:9200,sp:4,fly:3.4,bob:1.6,move:"orbit",keep:7.5,turn:2.6,pitch:.5,voice:"warble",hopes:520,poise:9999,r:1.4,hits:[[0,1.1,.6,.85,1.4],[0,0,0,.8,1],[0,-1.3,-.6,.6,.9]],openEvery:4,openT:4.2,sag:1.3,phases:[{until:.68,gap:.7,attacks:[z.barrage({vol:5,n:3,dmg:17,sp:9,color:12607743,cd:3}),z.lunge({range:40,dmg:26,wind:1.05,act:1,sp:15,r:1.9,heavy:1,cd:4}),z.combo({range:5,reach:5,n:3,gap:.6,dmg:21,cd:4}),z.gravity({dmg:13,cd:34})]},{until:.34,gap:.6,say:"Down is a suggestion.",attacks:[z.barrage({vol:6,n:3,dmg:17,sp:9,color:12607743,cd:4}),z.lunge({range:40,dmg:28,wind:.95,act:1,sp:16,r:1.9,heavy:1,cd:4}),z.beam({n:2,dmg:18,sweep:2.1,dur:2.4,color:16732368,cd:8}),z.gravity({dmg:14,cd:28}),z.summon({types:["bigwing"],n:1,max:2,cd:26}),z.zones({n:4,gap:.4,dmg:22,cd:6,color:12607743})]},{until:0,gap:.45,say:"It is trying to warn you.",attacks:[z.barrage({vol:8,n:3,gap:.32,dmg:17,sp:10,color:16732368,cd:4}),z.lunge({range:40,dmg:30,wind:.85,act:1,sp:18,r:1.9,heavy:1,cd:3}),z.beam({n:3,dmg:19,sweep:1.9,dur:2.6,color:16732368,cd:8}),z.gravity({dmg:15,cd:26}),z.ring({range:60,slam:0,n:4,gap:.65,sp:8.5,R:18,dmg:20,cd:7}),z.summon({types:["splitter","phaser"],n:1,max:2,cd:26}),z.spread({dmg:26,cd:15})]}]}),tendril:le({name:"Optic Root",hp:420,sp:0,move:"root",turn:1.5,pitch:.5,voice:"squelch",hopes:8,poise:9999,lightOk:1,r:.6,hits:[[0,1,0,.6,1],[0,2.2,0,.55,1],[0,3.4,0,.5,1.2]],attacks:[z.zones({pat:"line",n:6,r:1.1,range:9,delay:.5,dmg:22,wind:1,anim:"slam",cd:3.6,color:16730730}),z.swipe({range:3.4,reach:3.9,arc:-.4,low:1,dmg:22,heavy:1,wind:1,anim:"sweepR",act:.4,cd:3})],anim(s,t){let e=s.model.segs,i=s.atk?Math.min(1,s.st/(s.state==="wind"?s.windT:.3)):0,n=s.state==="wind"?-.16*i:s.state==="act"?.42*i:0,r=s.atk?.anim==="sweepR";for(let a=0;a<e.length;a++){let o=Math.sin(s.t*1.6+a*.7+s.seed)*.1;e[a].rotation.x+=((r?.28*(s.state==="act"?1:0):n)+o-e[a].rotation.x)*Math.min(1,t*9),e[a].rotation.z+=(Math.cos(s.t*1.2+a)*.08-e[a].rotation.z)*Math.min(1,t*9)}r&&s.state==="act"&&(e[0].rotation.y=s.st/.4*6.28)}}),moon:le({name:"The Unblinking Moon",title:"It has watched you this whole time",boss:1,major:1,final:1,hp:34e3,sp:0,fly:15,move:"moon",turn:1.2,pitch:.3,voice:"growl",hopes:1500,poise:9999,r:5,size:1,hits:[[0,0,0,5.2,1]],openEvery:0,build(s){let t=s.ball=ip(5);s.body.add(t);for(let e=0;e<9;e++){let i=e/9*6.28;s.part(null,[0,0,0],n=>{n.tube([[Math.cos(i)*3.4,Math.sin(i)*3.4,-3.2],[Math.cos(i)*5,Math.sin(i)*5,-6],[Math.cos(i+.3)*4,Math.sin(i+.3)*4+3,-11],[Math.cos(i+.5)*7,12,-18]],.5,.16,9055304,{n:7,c2:5904432})},"nerve"+e)}},anim(s,t,e){let i=s.model.ball.material.uniforms,n=s.phase||0;i.flash.value=s.model.mat.uniforms.uFlash.value*.6,i.rage.value+=((n>=3?1:n*.25)-i.rage.value)*t;let r=s.lid?1:0,a=s.t%9<.5&&s.state!=="open"?Math.sin(s.t%9/.5*Math.PI):0;if(i.blink.value+=(Math.max(r,a,s.state==="open"?0:.12)-i.blink.value)*Math.min(1,t*6),e){let o=Math.sin(s.yaw),l=Math.cos(s.yaw),c=e.x-s.pos.x,h=e.z-s.pos.z,u=(c*l-h*o)/14,d=(e.y-s.pos.y)/18;i.look.value.x+=(Math.max(-.9,Math.min(.9,u))-i.look.value.x)*t*3,i.look.value.y+=(Math.max(-.9,Math.min(.9,d))-i.look.value.y)*t*3}},phases:[{until:.75,gap:1,roots:2,attacks:[z.zones({n:3,dmg:22,cd:3,range:99}),z.shot({multi:1,n:5,spread:.12,sp:10,dmg:18,r:.22,range:99,color:16732272,cd:3}),z.beam({dmg:20,sweep:.7,dur:2.2,tele:1.1,len:50,h:.9,range:99,color:16728160,cd:8})]},{until:.5,gap:.8,roots:3,say:"It weeps. Do not stand in it.",attacks:[z.zones({pat:"scatter",n:16,r:1.8,dmg:23,cd:4,range:99,color:10121471}),z.barrage({multi:1,vol:5,n:3,sp:11,dmg:18,r:.2,range:99,color:16732272,cd:4}),z.beam({dmg:21,sweep:.9,dur:2.4,tele:1,len:50,h:.9,range:99,color:16728160,cd:8}),z.soak({dmg:42,cd:20}),z.summon({types:["bigwing","limbs"],n:1,max:2,cd:24,ground:1})]},{until:.25,gap:.7,roots:3,say:"The lid closes. It is remembering the others.",lid:1,attacks:[Sc("brood",z.ring({dmg:24,n:3,gap:.9,sp:8,R:24,slam:0})),Sc("saint",z.zones({pat:"ring",n:12,rad:7,r:1.7,dmg:25,gap:.08,color:6349040})),Sc("harbinger",z.gravity({dmg:16,cd:30})),Sc("crowned",z.zones({pat:"scatter",n:20,r:1.7,dmg:25,color:16752704})),z.spread({dmg:30,cd:14}),z.summon({types:["armor","cloak","longarm"],n:2,max:3,cd:22,ground:1})]},{until:0,gap:.5,roots:4,say:"It opens. All the way.",attacks:[z.beam({n:1,dmg:24,sweep:1.2,dur:2.6,tele:.9,len:50,h:.9,range:99,color:16765056,cd:6}),z.barrage({multi:1,vol:8,n:3,gap:.3,sp:12,dmg:19,r:.2,range:99,color:16765056,cd:5}),z.zones({n:5,gap:.35,dmg:25,cd:4,range:99}),z.ring({range:99,dmg:24,n:3,gap:.75,sp:9,R:26,slam:0,cd:6}),z.gravity({dmg:17,cd:32}),z.soak({dmg:46,cd:18}),z.spread({dmg:32,cd:13})]}]})};function Hp(s){return{cd:11,w:1.4,range:60,min:0,wind:.8,act:1.7,rec:.5,anim:"cast",keepOpen:1,start(t,e){e.fx(t.pos,6983812,40),e.au.play("blink",t.pos),t.hidden=!0},end(t,e){let i=e.region.arenaOf(t),n=ot(6.28);t.tele(e,i.x+Math.sin(n)*i.r*.8,i.z+Math.cos(n)*i.r*.8),t.hidden=!1,e.fx(t.pos,6983812,40),e.au.play("titter",t.pos)},...s}}function ov(s){return{cd:19,range:60,min:0,wind:.9,act:.5,rec:.8,anim:"cast",keepOpen:1,ok:(t,e)=>e.minions(t)===0,start(t,e){let i=e.region.arenaOf(t),n=3+(e.tier>1?1:0),r=Math.floor(ot(n)),a=ot(6.28);for(let o=0;o<n;o++){let l=i.x+Math.sin(a+o/n*6.283)*i.r*.65,c=i.z+Math.cos(a+o/n*6.283)*i.r*.65;o===r?t.tele(e,l,c):e.spawn("illusion",l,c,{enc:t.enc,by:t.id,hush:1})}e.au.play("titter",t.pos)},...s}}function Sc(s,t){return t.range=99,t.min=0,t.cd=t.cd>5?t.cd:7,t.memory=s,t}for(let s of fs.moon.phases)for(let t of s.attacks){let e=t.start;t.start=function(i,n,r){if(r.pat==="ring"||r.sp&&r.R){let a=n.region.arenaOf(i),o=i.pos.clone();i.pos.set(a.x,n.region.arenaY(i),a.z),e.call(this,i,n,r),i.pos.copy(o)}else if(r.ground){let a=n.region.arenaOf(i),o=i.pos.clone();i.pos.set(a.x,n.region.arenaY(i),a.z),e.call(this,i,n,r),i.pos.copy(o)}else e.call(this,i,n,r)}}for(let[s,t]of Object.entries(fs))t.id=s,t.list=t.phases?t.phases.flatMap(e=>e.attacks):t.attacks,t.list.forEach((e,i)=>{e.ix=i}),t.phases||(t.phases=[{until:0,gap:0,attacks:t.attacks}]);var Ru=["spawn","hide","move","wind","act","rec","open","stag","dead"],lv=O(),cv=O(),Tc=class{constructor(t,e,i,n,r,a,o={}){let l=this.def=fs[i];this.G=t,this.id=e,this.type=i,this.pos=O(n,r,a),this.net=O(n,r,a),this.netYaw=0,this.yaw=o.yaw??ot(6.28),this.enc=o.enc||null,this.by=o.by||null;let c=t.scale(l);this.maxHp=o.maxHp||Math.round(l.hp*c.hp),this.hp=o.hp??this.maxHp,this.dmgK=c.dmg,this.aggr=c.aggr,this.state="spawn",this.st=0,this.t=ot(50),this.seed=ot(6.28),this.spd=0,this.cd=ot(.3,1.2)+(l.boss?1.5:0),this.cds={},this.atk=null,this.windT=1,this.vy=0,this.air=!1,this.phase=0,this.count=0,this.hurtAcc=0,this.tgtId=null,this.fury=0,this.gone=0,this.side=Math.random()<.5?-1:1,this.prev=this.pos.clone(),this.dist=99,this.cool={},this.elite=!l.boss&&!l.mini&&!l.fake&&t.tier>=4&&Math.random()<.35;let h=this.model=new qn(l.model||i);(l.build||Ia[l.model||i])(h),h.root.scale.setScalar((l.size||1)*(this.elite?1.15:1)),this.elite&&h.mat.uniforms.uTint.value.setRGB(1.25,.8,1.35),l.noblink&&h.eyes.forEach(u=>{u.bp=1e9}),t.scene.add(h.root),h.hits.sort((u,d)=>u.limb-d.limb),this.hits=h.hits.length?h.hits.map(u=>[u.p.x,u.p.y,u.p.z,u.r,u.k,u.limb,u.shield]):l.hits,this.hitW=this.hits.map(()=>O()),this.hitE=this.hits.map(()=>O()),this.sync(),o.hush||t.fx(this.pos,11559104,12)}get alive(){return this.state!=="dead"}get dead(){return this.state==="dead"}get size(){return this.model.root.scale.x}set(t){this.state=t,this.st=0}sync(){let t=this.model.root,e=t.scale.x;t.position.copy(this.pos),this.def.fly===void 0&&(t.position.y=this.pos.y),this.state==="hide"&&(t.position.y-=.42),t.rotation.y=this.yaw+(this.back||0),t.visible=!this.hidden;let i=this.model.hits;if(i.length){t.updateMatrixWorld(!0);for(let a=0;a<i.length;a++)this.hitW[a].copy(i[a].p).applyMatrix4(i[a].o.matrixWorld),this.hitE[a].copy(i[a].q).applyMatrix4(i[a].o.matrixWorld);return}let n=Math.cos(t.rotation.y),r=Math.sin(t.rotation.y);this.hits.forEach(([a,o,l],c)=>this.hitW[c].set(this.pos.x+(a*n+l*r)*e,t.position.y+(o+this.model.body.position.y)*e,this.pos.z+(l*n-a*r)*e)),this.hitW.forEach((a,o)=>this.hitE[o].copy(a))}muzzle(){let t=this.model.core||this.model.eyes[0]||this.model.body;t.updateWorldMatrix(!0,!1);let e=O().setFromMatrixPosition(t.matrixWorld);return this.def.final?e.set(this.pos.x+Math.sin(this.yaw)*5.4,this.pos.y,this.pos.z+Math.cos(this.yaw)*5.4):e.add(lv.set(Math.sin(this.yaw),0,Math.cos(this.yaw)).multiplyScalar(.3*this.size)),e}center(t=O()){return t.copy(this.hitW[0])}push(t,e,i){let n=this.G.region,r=this.pos.x,a=this.pos.z,o=!1,l=this.def.fly,c=r+t*i,h=a+e*i;if(!l){let u=n.ground(c,h,this.pos.y+.3);if(u<this.pos.y-1.6&&!this.air||u>this.pos.y+.7)return!0}return this.pos.x=c,this.pos.z=h,o=n.collide(this.pos,this.def.r*Math.min(1.4,this.size),l?-.3:.5,l?.3:1.6),n.leash(this),o}tele(t,e,i){let n=t.region.ground(e,i,t.region.arenaY(this)+3);n<-90||(this.pos.set(e,n+(this.def.fly||0),i),t.region.leash(this),this.net.copy(this.pos),this.prev.copy(this.pos),this.jumped=!0)}retarget(t){let e=t.targets();if(!e.length){this.tgtId=null;return}if(this.def.boss&&e.length>1&&Math.random()<.55)this.tgtId=e[Math.floor(ot(e.length))].id;else{let i=null,n=1e9;for(let r of e){let a=r.pos.distanceTo(this.pos)+t.enemyCountOn(r.id,this)*2;a<n&&(n=a,i=r)}this.tgtId=i.id}}update(t,e){let i=this.G;this.t+=t,this.st+=t;let n=this.model.mat.uniforms;n.uFlash.value=Math.max(0,n.uFlash.value-t*6);for(let l in this.cool)this.cool[l]-=t;if(this.fury>0&&(this.fury-=t),this.state==="dead")n.uFade.value=Zt(1-this.st/.9,0,1),this.def.boss&&(n.uFade.value=Zt(1-this.st/2.6,0,1)),this.gone=this.st>(this.def.boss?2.7:1);else if(e)this.think(t,i);else{let l=1-Math.exp(-10*t);this.pos.distanceToSquared(this.net)>25?this.pos.copy(this.net):this.pos.lerp(this.net,l),this.yaw+=xi(this.yaw,this.netYaw)*l}let r=Math.hypot(this.pos.x-this.prev.x,this.pos.z-this.prev.z)/Math.max(t,.001);this.spd=he(this.spd,Math.min(r,12),8,t),this.prev.copy(this.pos);let a=i.tgt(this);if(this.def.move==="backward"){let l=this.state==="move"&&this.spd>.5?Math.PI:0;this.back=he(this.back||0,l,7,t)}this.def.move==="phase"?(this.ghost=this.state==="move"&&this.dist>2.6,n.uFade.value=he(n.uFade.value,this.ghost?.16:1,7,t)):this.state!=="dead"&&(n.uFade.value=this.state==="spawn"?Zt(this.st/.7,.05,1):1),(this.fury>0||this.elite)&&(n.uGlow.value=1+Math.sin(this.t*9)*.3+.5),(this.state==="open"&&this.def.boss||!1)&&(n.uFlash.value=Math.max(n.uFlash.value,.1+.08*Math.sin(this.t*9))),hs(this,t,a?cv.copy(a.pos):null),this.def.anim&&this.def.anim(this,t,a?a.pos:null),this.sync()}think(t,e){let i=this.def,n=e.region;(!e.tgt(this)||Math.random()<t*.12)&&this.retarget(e);let r=e.tgt(this),a=this.atk;this.cd>0&&(this.cd-=t*this.aggr);for(let l in this.cds)this.cds[l]-=t*this.aggr;if(this.hurtAcc=Math.max(0,this.hurtAcc-t*12),i.move!=="moon"){let l=n.ground(this.pos.x,this.pos.z,this.pos.y+.5-(i.fly,0));if(i.fly){if(!(this.state==="act"&&this.lockY)){let h=(i.boss||i.mini||l<-90?n.arenaY(this,l):l)+i.fly*(i.mini,1)-(this.state==="open"?i.sag||.5:this.state==="act"&&a?.anim!=="cast"&&i.boss?(i.sag||0)*.6:0);this.pos.y=he(this.pos.y,h,3,t)}}else this.vy-=14*t,this.pos.y+=this.vy*t,this.pos.y<=l&&(this.pos.y=l,this.vy=0,this.air=!1),this.pos.y<-80&&this.G.kill(this)}r&&(this.dist=Math.hypot(r.pos.x-this.pos.x,r.pos.z-this.pos.z));let o=r?Math.atan2(r.pos.x-this.pos.x,r.pos.z-this.pos.z):this.yaw;if(i.phases.length>1&&this.phase<i.phases.length-1&&this.hp/this.maxHp<=i.phases[this.phase].until&&this.state!=="spawn"){this.phase++,this.count=0,e.phaseUp(this),this.set("spawn"),this.windT=1,i.move==="moon"&&(this.roots=!1);return}switch(this.state){case"spawn":this.yaw=ks(this.yaw,o,t*3),this.st>(i.boss?1.6:.8)&&this.set(i.move==="ambush"?"hide":"move");break;case"hide":r&&this.dist<(i.wake||4)&&(e.au.play(i.voice,this.pos,i.pitch),this.set("move"),this.cd=.2);break;case"move":this.yaw=ks(this.yaw,o,t*i.turn),r&&(this.walk(t,r,o,n,e),this.choose(e,o));break;case"wind":this.yaw=ks(this.yaw,o,t*i.turn*(this.st<this.windT*.75?.9:.15)),a.step&&this.st>this.windT*.45&&Au(this,t,a),this.st>=this.windT&&(this.set("act"),a.start(this,e,a),this.count++);break;case"act":if(a.step&&Au(this,t,a),a.tick&&a.tick(this,e,a,t),this.crash){this.crash=!1,e.haz({k:"fx",p:[Wt(this.pos.x),Wt(this.pos.y+1),Wt(this.pos.z)],s:"slam"}),a.end&&a.end(this,e),this.lockY=0,this.set("open"),this.openT=4;break}this.st>=a.act&&(a.end&&a.end(this,e),this.lockY=0,this.set("rec"));break;case"rec":if(this.st>=a.rec){let l=i.openEvery;this.cds[a.ix]=a.cd;let c=i.phases[this.phase];this.cd=i.boss||i.mini?(c.gap||.8)+ot(.4):ot(.5,1.4),l&&this.count>=l&&!a.keepOpen?(this.count=0,this.openT=i.openT,this.set("open"),e.announceOpen(this)):this.set("move"),this.atk=null,i.boss&&this.retarget(e)}break;case"open":i.move==="moon"&&this.moon(t,e,o),this.st>(this.openT||3)&&(i.move==="moon"&&(this.roots=!1),this.set("move"));break;case"stag":this.st>.85&&this.set("move");break}if(i.move!=="moon"&&i.sp&&this.state!=="act"){for(let l of e.enemies.values())if(l!==this&&!l.dead&&l.def.move!=="moon"){let c=this.pos.x-l.pos.x,h=this.pos.z-l.pos.z,u=c*c+h*h,d=(i.r+l.def.r)*1.15;if(u<d*d&&u>1e-4){let f=Math.sqrt(u);this.push(c/f,h/f,(d-f)*t*4)}}}}walk(t,e,i,n,r){let a=this.def,o=a.sp*this.aggr**.5*(this.fury>0?1.35:1)*t;if(!a.sp&&a.move!=="moon")return;let l=u=>this.push(Math.sin(i+u),Math.cos(i+u),o),c=a.keep;Math.random()<t*.3&&(this.side*=-1);let h=r.tier>=2&&!a.boss?this.side*Zt((this.dist-c)*.25,0,1.1):0;switch(a.move){case"moon":this.moon(t,r,i);break;case"keep":case"orbit":case"swoop":this.dist>c+1?l(this.side*.35+h):this.dist<c-1?l(Math.PI+this.side*.5):this.push(Math.sin(i+1.57*this.side),Math.cos(i+1.57*this.side),o*.6);break;case"hitrun":this.flee>0?(this.flee-=t,l(Math.PI+this.side*.6)):this.dist>c&&l(Math.sin(this.t*3)*.5),this.cds[0]>1.6&&!(this.flee>0)&&(this.flee=1.5);break;case"stalk":this.dist>c?l(0):this.dist<c*.55?l(Math.PI):this.push(Math.sin(i+1.57*this.side),Math.cos(i+1.57*this.side),o*.35);break;default:this.dist>c?l(a.boss?0:h+Math.sin(this.t*1.7+this.seed)*.35):this.cd>.5&&this.dist<c*.8?l(Math.PI):this.push(Math.sin(i+1.57*this.side),Math.cos(i+1.57*this.side),o*.35)}}choose(t,e){let i=this.def;if(this.cd>0||i.final&&this.roots&&!t.minionsOf(this,"tendril")||Math.abs(xi(this.yaw,e))>.7&&!i.fly||!i.boss&&!i.mini&&!t.token(this))return;let n=t.tgt(this).pos.y-this.pos.y,r=0,a=i.phases[this.phase].attacks.filter(c=>!(this.cds[c.ix]>0)&&this.dist<=c.range&&this.dist>=c.min&&(c.tier||0)<=t.tier&&(!c.ok||c.ok(this,t,c))&&(i.fly||Math.abs(n)<4.5));if(!a.length)return;for(let c of a)r+=c.w;let o=ot(r),l=a.find(c=>(o-=c.w)<=0)||a[0];this.atk=l,this.windT=l.wind/(.75+.25*this.aggr),this.set("wind"),t.au.play("warn",this.pos,i.pitch),Math.random()<.5&&t.au.play(i.voice,this.pos,i.pitch)}moon(t,e,i){let n=e.region.arenaOf(this),r=e.region.arenaY(this),a=this.def.phases[this.phase];this.lid=!!a.lid&&this.state!=="open";let o=this.state==="open",l=o?n.r+2.4:n.r+13,c=r+(o?2.6:12+Math.sin(this.t*.4)*1.5);if(this.ang===void 0&&(this.ang=Math.PI),o||(this.ang+=t*.05*this.side),this.pos.x=he(this.pos.x,n.x+Math.sin(this.ang)*l,1.6,t),this.pos.z=he(this.pos.z,n.z+Math.cos(this.ang)*l,1.6,t),this.pos.y=he(this.pos.y,c,1.6,t),o&&(this.yaw=ks(this.yaw,i,t)),this.state==="move")if(this.roots)this.st>.3&&!e.minionsOf(this,"tendril")&&(this.set("open"),this.openT=13,e.announceOpen(this),e.say("It falls. Now - the light."));else{this.roots=!0;let h=a.roots+(e.n>2?1:0)+(e.n>5?1:0);for(let u=0;u<h;u++){let d=this.seed+u/h*6.283;e.spawn("tendril",n.x+Math.sin(d)*n.r*.62,n.z+Math.cos(d)*n.r*.62,{enc:this.enc,by:this.id})}e.say("Cut the roots.")}}};var Gp={ball:new Rs(1,1),ring:new ii(1,.035,5,40).rotateX(Math.PI/2),wall:new Qi(1,1,1,40,1,!0).translate(0,.5,0),disc:new As(1,28).rotateX(-Math.PI/2),edge:new Cs(.93,1,32).rotateX(-Math.PI/2),col:new Qi(.55,1,1,12,1,!0).translate(0,.5,0),beam:new Qi(1,1,1,9,1,!0).rotateX(Math.PI/2).translate(0,0,.5)},Ze=O(),Yn=O(),Cu=O(),Ec=class{constructor(t){this.G=t,this.list=[],this.g=new ce,t.scene.add(this.g)}mesh(t,e,i=.8){let n=new Rt(Gp[t],ci(e,i));return this.g.add(n),n}clear(){for(let t of this.list)this.end(t);this.list.length=0}end(t){for(let e of["m","m2","m3"])t[e]&&(t[e].removeFromParent(),t[e].material.dispose())}add(t){let e={...t,t:0,hit:!1},{G:i}=this;switch(t.p&&(e.pos=O(...t.p)),t.k){case"fx":i.au.play(t.s,e.pos),i.fx(e.pos,13672703,30);return;case"shot":e.vel=O(...t.v),e.m=this.mesh("ball",t.color,.95),e.m.scale.setScalar(t.r),e.m2=this.mesh("ball",t.color,.28),e.m2.scale.setScalar(t.r*2.1);break;case"ring":e.d??=0,e.m=this.mesh("ring",t.color||16744544),e.m2=this.mesh("wall",t.color||16744544,.22),e.m.visible=e.m2.visible=!1;break;case"zone":e.m=this.mesh("edge",t.color),e.m2=this.mesh("disc",t.color,.3),e.m3=this.mesh("col",t.color,.55),e.m3.visible=!1;for(let n of[e.m,e.m2])n.position.copy(e.pos).setY(e.pos.y+.05);e.m.scale.setScalar(t.r);break;case"beam":e.m=this.mesh("beam",t.color,.25),e.m2=this.mesh("beam",16777215,.9),e.m2.visible=!1,e.tk=0;break;case"grav":i.player.gravity(t.g,t.dur),i.say("The ground forgets you. Jump far."),i.region.liftPlatforms?.(t.dur);return;case"floor":i.say("Get off the ground!"),e.tk=0,e.m=this.mesh("disc",16724064,.1),e.a=i.region.arenaOf(null),e.m.position.set(e.a.x,i.region.arenaY(null)+.07,e.a.z),e.m.scale.setScalar(e.a.r);break;case"spread":e.m=this.mesh("edge",16760896),e.m2=this.mesh("disc",16760896,.18),i.say(i.n>1?"Spread out!":"Keep moving!");break;case"soak":e.m=this.mesh("wall",6344959,.35),e.m.position.copy(e.pos),e.m.scale.set(t.r,2.6,t.r),e.m2=this.mesh("disc",6344959,.3),e.m2.position.copy(e.pos).y+=.05,e.m2.scale.setScalar(t.r),this.list.some(n=>n.k==="soak")||i.say(i.n>1?"Every blue circle needs someone standing in it.":"Stand in the blue circle.");break}this.list.push(e)}update(t){let{G:e,list:i}=this,n=e.player,r=e.time;for(let a=i.length-1;a>=0;a--){let o=i[a];o.t+=t,this.step(o,t,e,n,r)&&(this.end(o),i.splice(a,1))}}step(t,e,i,n){let r=t.e&&i.enemies.get(t.e),a=n.feet,o=!n.canBeHit;if(t.e&&(!r||r.dead)&&t.k!=="beam")return!0;switch(t.k){case"melee":{if(r.state==="stag"||r.state==="open"&&r.st<.1)return!0;if(t.t<t.d)return!1;if(t.snd&&i.au.play("whoosh_heavy",r.pos,3),o)return!0;Ze.copy(n.head).sub(r.pos);let l=Ze.y;if(Ze.y=0,Ze.length()-.25<t.r&&Math.abs(l)<4.6*r.size+1&&Math.cos(xi(r.yaw,Math.atan2(Ze.x,Ze.z)))>t.arc){if(t.low&&n.feet.y-r.pos.y>.45&&!n.grounded)return i.dodged(),!0;n.hurt(t.dmg*r.dmgK,{from:r.center(Yn),e:r,heavy:t.heavy,unb:t.unb,melee:1})}return!0}case"contact":if(t.t>t.dur)return!0;if(!o&&!t.hit){let l=!1;for(let c=0;c<r.hitW.length;c++)!r.hits[c][5]&&Math.min(n.bodyDist(r.hitW[c]),n.bodyDist(r.hitE[c]))<t.r*.6+r.hits[c][3]*r.size*.6&&(l=!0);if(l){t.hit=!0;let c=n.hurt(t.dmg*r.dmgK,{from:r.center(Yn),e:r,heavy:t.heavy,melee:1});return c==="dodge"&&(t.hit=!1),c!=="dodge"}}return!1;case"shot":{if(t.t>t.life)return!0;let l=t.home&&i.playerById(t.tgt);if(l){Ze.copy(l.pos).setY(l.pos.y-.3).sub(t.pos).normalize();let c=t.vel.length();t.vel.addScaledVector(Ze,t.home*e*c).setLength(c)}if(t.vel.y-=(t.grav||0)*e,t.pos.addScaledVector(t.vel,e),t.m.position.copy(t.pos),t.m2.position.copy(t.pos),t.m2.scale.setScalar(t.r*(2+.3*Math.sin(t.t*20))),Math.random()<e*22&&i.parts.one(t.pos,0,.1,0,t.color,t.r*.5,.4),t.pos.distanceTo(n.head)<6&&on(t.pos,t.color,4,.8),!o){let c=n.bladeAt(t.pos,t.r+.13);if(c)return c.speed>1.3?(i.pshot({p:t.pos.clone(),v:i.aimAssist(t.pos,c.dir,13),dmg:22+t.dmg*1.4,r:.16,color:16773296,life:3,deflect:1}),i.au.play("parry",t.pos),c.hand.pulse(.9,90)):(i.au.play("block",t.pos),c.hand.pulse(.6,60)),i.fx(t.pos,t.color,14),i.tut("block"),!0;if(n.bodyDist(t.pos)<t.r+.2&&n.hurt(t.dmg*(i.enemies.get(t.src)?.dmgK||1),{from:t.pos,shot:1})!=="dodge")return i.fx(t.pos,t.color,16),i.au.play("pop",t.pos),!0}return t.t>.15&&i.region.solid(t.pos,t.r*.5)?(i.fx(t.pos,t.color,8),!0):!1}case"ring":{let l=t.t-t.d;if(l<0)return!1;t.go||(t.go=!0,t.m.visible=t.m2.visible=!0,i.au.play("slam",t.pos),t.pr=0);let c=l*t.sp;t.m.position.copy(t.pos).y+=.12,t.m.scale.set(c,3,c),t.m2.position.copy(t.pos),t.m2.scale.set(c,.5,c);let h=1-c/t.R;if(t.m.material.opacity=.9*h+.1,t.m2.material.opacity=.3*h,!o&&!t.hit){let u=Math.hypot(n.head.x-t.pos.x,n.head.z-t.pos.z);u>t.pr-.25&&u<c+.15&&(Math.abs(a.y-t.pos.y)<.42?n.hurt(t.dmg,{from:Ze.set(t.pos.x,a.y,t.pos.z),unb:1})!=="dodge"&&(t.hit=!0):a.y>t.pos.y&&(t.hit=!0,i.dodged()))}return t.pr=c,c>t.R}case"zone":{let l=Zt(t.t/t.d,0,1);if(l<1)return t.m2.scale.setScalar(Math.max(.01,t.r*l)),t.m2.material.opacity=.15+.35*l,!1;let c=t.t-t.d;return t.go||(t.go=!0,t.m3.visible=!0,t.m3.position.copy(t.pos),i.au.play("zone",t.pos),i.fx(t.pos,t.color,14,5)),t.m3.scale.set(t.r,3.2*Math.min(1,c*9),t.r),t.m3.material.opacity=.6*(1-c/.5),!t.hit&&!o&&c<.22&&Math.hypot(n.head.x-t.pos.x,n.head.z-t.pos.z)<t.r&&Math.abs(a.y-t.pos.y)<2.2&&n.hurt(t.dmg,{from:t.pos,unb:1})!=="dodge"&&(t.hit=!0),c>.5}case"beam":{if(!r||r.dead||r.state==="open"||r.state==="stag"||t.t>t.d+t.dur)return!0;let l=Zt((t.t-t.d)/t.dur,0,1),c=t.y0+t.sw*l,h=t.t>t.d,u=r.muzzle(),f=(r.def.boss||r.def.mini?i.region.arenaY(r):r.pos.y-(r.def.fly||0))+t.h;r.def.final&&u.set(r.pos.x,f,r.pos.z);let p=Math.atan2(u.y-f,5),y=t.len;for(let x of[t.m,t.m2])x.position.copy(u),x.rotation.order="YXZ",x.rotation.set(p*0,c,0);Ze.set(Math.sin(c),0,Math.cos(c));let m=Math.min(1,4/y);return Yn.copy(u).addScaledVector(Ze,y),Yn.y=f,t.m.lookAt(Yn),t.m2.lookAt(Yn),t.m.scale.set(h?.22:.05,h?.22:.05,y),t.m2.visible=h,t.m2.scale.set(.08,.08,y),t.m.material.opacity=h?.4:.3+.3*Math.sin(t.t*25),t.tk-=e,h&&!o&&t.tk<=0&&(Cu.copy(n.head).y-=.35,(Fs(u,Yn,Cu)<.36*.36+.06||Math.abs(n.head.y-Cu.y)>0&&Fs(u,Yn,n.head)<.09)&&(t.tk=.45,n.hurt(t.dmg,{from:u,beam:1})==="dodge"&&(t.tk=.1))),!1}case"grab":return t.t<t.d?!1:(o||(Ze.copy(n.head).sub(r.pos).setY(0),Ze.length()<t.r&&Math.cos(xi(r.yaw,Math.atan2(Ze.x,Ze.z)))>t.arc&&!n.dodging?n.grabbed(r,t.dur,t.dmg):Ze.length()<t.r+2&&i.dodged()),!0);case"floor":{let l=t.t>t.d;return t.m.material.opacity=l?.5+.1*Math.sin(t.t*8):.08+.16*(t.t/t.d)*(Math.sin(t.t*9)*.5+.5),l&&!o&&(t.tk-=e,t.tk<=0&&n.grounded&&!n.onPlatform&&Math.hypot(n.head.x-t.a.x,n.head.z-t.a.z)<t.a.r&&(t.tk=.8,n.hurt(t.dmg,{from:O(n.head.x,a.y-1,n.head.z),unb:1,nododge:1}))),t.t>t.d+t.dur}case"spread":{if(t.t<t.d-.6&&(t.pos=O(n.head.x,a.y+.06,n.head.z),t.m.position.copy(t.pos),t.m2.position.copy(t.pos)),t.m.scale.setScalar(t.r),t.m2.scale.setScalar(t.r*Zt(t.t/t.d,.01,1)),t.t<t.d)return!1;if(i.au.play("zone",t.pos),i.fx(t.pos,16760896,24,6),!o){let l=i.targets().some(h=>!h.local&&h.pos.distanceTo(n.head)<t.r),c=Math.hypot(n.head.x-t.pos.x,n.head.z-t.pos.z)<t.r*.8;(l||c)&&n.hurt(t.dmg*(l?1.3:1),{from:t.pos,unb:1})}return!0}case"soak":{let l=i.targets().some(c=>Math.hypot(c.pos.x-t.pos.x,c.pos.z-t.pos.z)<t.r);return t.m.material.color.set(l?7405488:6344959),t.m2.material.color.copy(t.m.material.color),t.m.scale.y=2.6*(1-t.t/t.d)+.05,t.t<t.d?!1:(l?i.au.play("checkpoint"):(i.au.play("thunder",t.pos),o||n.hurt(t.dmg,{from:t.pos,unb:1,nododge:1})),!0)}}return!0}},Ac=class{constructor(t){this.G=t,this.list=[]}add(t){let e={...t,t:0,seen:new Set};return t.mesh?(e.m=t.mesh,this.G.scene.add(e.m)):(e.m=dv(t),this.G.scene.add(e.m)),e.m.position.copy(e.p),this.list.push(e),e}clear(){for(let t of this.list)this.kill(t);this.list.length=0}kill(t){t.keepMesh||(t.m.removeFromParent(),t.m.traverse?.(e=>{e.material&&e.material.blending===Oi&&e.material.dispose()})),t.onEnd&&t.onEnd(t)}update(t){let{G:e}=this;for(let i=this.list.length-1;i>=0;i--){let n=this.list[i];if(n.t+=t,n.home){let a=e.nearestEnemy(n.p,14);if(a){Ze.copy(a.center(Yn)).sub(n.p).normalize();let o=n.v.length();n.v.addScaledVector(Ze,n.home*o*t).setLength(o)}}n.grav&&(n.v.y-=n.grav*t),n.p.addScaledVector(n.v,t),n.m.position.copy(n.p),n.style==="wave"?(n.m.lookAt(Ze.copy(n.p).add(n.v)),n.m.rotateZ(n.roll||0),n.m.scale.setScalar(1+n.t*1.2)):n.spin&&(n.m.rotation.x+=t*n.spin),n.color&&Math.random()<t*40&&e.parts.one(n.p,0,0,0,n.color,.06,.35),on(n.p,n.color||16777215,5,1);let r=n.t>n.life;if(!n.ghost){for(let a of e.enemies.values())if(!(a.dead||a.hidden||n.seen.has(a.id))){for(let o=0;o<a.hitW.length;o++){let l=a.hits[o][3]*a.size+n.r;if(Fs(a.hitW[o],a.hitE[o],n.p)<l*l){n.seen.add(a.id),e.strike(a,n.dmg,{dir:n.v,part:o,pos:n.p,id:n.wid,shot:1,charged:n.charged}),n.onHit&&n.onHit(a,n),n.pierce||(r=!0);break}}if(r)break}}!r&&n.t>.06&&!n.pass&&e.region.solid(n.p,.05)&&(n.onLand&&n.onLand(n),r=!0),r&&(this.kill(n),this.list.splice(i,1))}}},hv=new ii(.8,.07,4,18,Math.PI).translate(0,-.35,0),uv=new ii(.12,.018,5,16);function dv(s){let t=new Rt(s.style==="wave"?hv:s.style==="ring"?uv:Gp.ball,ci(s.color,.85));return s.style||t.scale.setScalar(s.r),t}var Rc=s=>Math.round(s*1e3)/1e3,Iu=s=>[Rc(s.x),Rc(s.y),Rc(s.z),Rc(s.w)],Pu=s=>[Wt(s.x),Wt(s.y),Wt(s.z)],Lu=O(),WM=O(0,1,0),fv=new Qt().setFromAxisAngle(O(1,0,0),-Math.PI/2),Du=class{constructor(t,e){this.G=t,this.g=new ce,t.scene.add(this.g),this.look=ln.find(i=>i.id===e)||ln[0],this.head=vp(this.look),this.body=_p(this.look),this.h=[vr(-1,this.look),vr(1,this.look)],this.g.add(this.head,this.body,...this.h),this.w=[null,null],this.tp=[O(),O(),O()],this.tq=[new Qt,new Qt,new Qt],this.fresh=!0,this.bar=new Rt(new Je(.5,.05),new _i({color:14828892,depthWrite:!1})),this.g.add(this.bar)}name(t){this.sg?.removeFromParent(),this.sg=this.G.region.sign(t,0,0,0,0,.35),this.g.add(this.sg)}equip(t){t.forEach((e,i)=>{this.w[i]?.name!==e&&(this.w[i]&&(this.w[i].removeFromParent(),this.w[i].material.dispose?.(),this.w[i]=null),e&&_e[e]&&(this.w[i]=ui(e),this.g.add(this.w[i])),this.h[i].fist.visible=!!e,this.h[i].open.visible=!e)})}update(t,e){let i=this.fresh?1:1-Math.exp(-16*t);this.fresh=!1,[this.head,this.h[0],this.h[1]].forEach((o,l)=>{o.position.lerp(this.tp[l],i),o.quaternion.slerp(this.tq[l],i)}),this.body.position.copy(this.head.position),Lu.set(0,0,-1).applyQuaternion(this.head.quaternion),this.body.rotation.y=Math.atan2(-Lu.x,-Lu.z),this.w.forEach((o,l)=>{o&&(o.position.copy(this.h[l].position),o.quaternion.copy(this.h[l].quaternion).multiply(fv))});let r=this.G.player.head;for(let[o,l]of[[this.sg,.42],[this.bar,.3]])o&&(o.position.copy(this.head.position),o.position.y+=l,o.lookAt(r));this.bar.scale.x=Zt(e.hp,.01,1),this.g.visible=e.region===this.G.region?.id;let a=e.down?1:0;this.body.rotation.x=a*1.2}dispose(){this.g.removeFromParent(),this.bar.material.dispose(),this.bar.geometry.dispose(),this.w.forEach(t=>t?.material.dispose?.())}},Cc=class{constructor(t){this.G=t,this.state="off",this.peers=new Map,this.id=0,this.seq=0,this.tP=0,this.tS=0,this.available=!1,this.err="",this.micOn=!1,this.out=[],this.rtc=new Map,this.probe()}async probe(){let e=new URLSearchParams(location.search).get("server")||location.origin;if(/^https?:/.test(e))try{(await(await fetch(e.replace(/\/$/,"")+"/api/hello",{cache:"no-store"})).json()).game==="unblinking"&&(this.available=!0,this.url=e.replace(/^http/,"ws").replace(/\/$/,"")+"/ws",dispatchEvent(new Event("groups-ready")))}catch{}}host(){this.open({t:"create"})}join(t){this.open({t:"join",code:String(t).replace(/\D/g,"")})}open(t){if(!this.available||this.state!=="off")return;this.err="",this.state="wait";let e=this.ws=new WebSocket(this.url);e.onopen=()=>e.send(JSON.stringify(t)),e.onmessage=i=>{let n;try{n=JSON.parse(i.data)}catch{return}this.recv(n)},e.onclose=()=>{if(this.ws!==e)return;let i=this.state==="on";this.reset(),i?(this.G.saveNow(),this.G.hint("The connection to your group was lost. Your progress is saved; you can carry on alone.",7)):this.err||(this.err="Could not reach the server."),this.G.ui.menu.dirty=!0}}reset(){this.state="off",this.ws=null;for(let t of this.peers.values())this.gone(t);this.peers.clear(),this.stopMic()}leave(){let t=this.ws;this.G.saveNow(),this.ws=null,t?.close(),this.reset(),this.G.toast("You walk alone again. Progress saved.")}raw(t){this.ws?.readyState===1&&this.ws.send(JSON.stringify(t))}send(t,e){this.state==="on"&&(t.rg=this.G.region?.id,this.raw(e?{t:"to",to:e,m:t}:{t:"m",m:t}))}here(){let t=[],e=this.G.region?.id;for(let i of this.peers.values())i.region===e&&i.pose&&t.push(i);return t}isAuth(){if(this.state!=="on")return!0;let t=this.G.region?.id;for(let e of this.peers.values())if(e.region===t&&e.q<this.seq)return!1;return!0}authId(){let t=this.id,e=this.seq,i=this.G.region?.id;for(let n of this.peers.values())n.region===i&&n.q<e&&(e=n.q,t=n.id);return t}setRegion(t){this.state==="on"&&(this.seq=1e15,this.raw({t:"reg",r:t}))}hello(t){let e=this.G.save;if(!e)return;let i={t:"hello",name:e.name,look:e.look,tut:e.tut,un:e.unlocked,mic:this.micOn};this.send(i,t),this.equip(t)}equip(t){this.send({t:"eq",e:this.G.input.hands.map(e=>e.item?.trail?e.item.entry.id:null)},t)}gone(t){t.av?.dispose(),t.av=null,this.closeRtc(t.id)}recv(t){let{G:e}=this;switch(t.t){case"room":this.state="on",this.id=t.id,this.code=t.code,this.seq=1e15;for(let i of t.peers)this.peers.set(i.id,{id:i.id,region:i.r,q:i.q,hp:1});this.setRegion(e.region.id),this.hello(),e.toast(t.peers.length?"You found your friends.":`Group ${t.code.slice(0,3)} ${t.code.slice(3)} is open.`),e.au.play("portal"),e.settings.mic&&this.startMic(),e.ui.menu.dirty=!0;break;case"err":this.err=t.e,this.ws&&(this.ws.onclose=null),this.ws?.close(),this.reset(),this.err=t.e,e.ui.menu.dirty=!0,e.hint(t.e);break;case"joined":this.peers.set(t.id,{id:t.id,region:null,q:1e15,hp:1}),this.hello(t.id),this.raw({t:"reg",r:e.region.id,same:1});break;case"left":{let i=this.peers.get(t.id);if(i){let n=i.region===e.region?.id&&this.authId()===i.id;e.toast(`${i.name||"Someone"} has gone.`),this.gone(i),this.peers.delete(t.id),n&&(e.saveNow(),this.isAuth()&&e.hint("The world leans on you now. Nothing was lost.",4))}break}case"reg":if(t.id===this.id)this.seq=t.q,this.isAuth()||this.send({t:"want"},this.authId());else{let i=this.peers.get(t.id);i&&(i.region=t.r,i.q=t.q)}break;case"m":{let i=this.peers.get(t.id);i&&this.msg(i,t.m);break}}}msg(t,e){let{G:i}=this;if(e.t==="hello"){let a=!t.name;t.name=String(e.name||"Wanderer").slice(0,16),t.look=e.look,t.tut=e.tut,t.un=e.un,t.mic=e.mic,t.av&&(t.av.dispose(),t.av=null),a&&i.toast(`${t.name} is with you.`),this.micOn&&this.callPeer(t.id);return}if(e.t==="eq"){t.eq=e.e,t.av?.equip(e.e);return}if(e.t==="rtc"){this.signal(t.id,e);return}if(e.t==="p"){let a=e.d;if(!Array.isArray(a)||a.some(l=>typeof l!="number"))return;if(t.region!==i.region?.id){t.pose=a,t.hp=a[21];return}t.av||(t.av=new Du(i,t.look),t.av.name(t.name||"..."),t.eq&&t.av.equip(t.eq));let o=t.av;t.pose=a;for(let l=0;l<3;l++)o.tp[l].set(a[l*7],a[l*7+1],a[l*7+2]),o.tq[l].set(a[l*7+3],a[l*7+4],a[l*7+5],a[l*7+6]).normalize();t.hp=a[21],t.down=!!a[22];return}if(e.rg!==i.region?.id)return;let n=this.isAuth(),r=t.id===this.authId();switch(e.t){case"want":n&&this.send({t:"shared",s:i.region.shared,tm:i.region.t},t.id);break;case"shared":r&&i.region.applyShared(e.s,e.tm);break;case"act":n&&i.region.doAct(e.k,e.d||{});break;case"snap":r&&this.snap(e.e);break;case"hz":r&&i.haz2.add(e.h);break;case"hit":if(n){let a=i.enemies.get(e.e);a&&i.applyDamage(a,Zt(+e.d||0,0,900),{dir:O(e.x,0,e.z),charged:e.c,stun:e.s,by:t.id})}break;case"parry":if(n){let a=i.enemies.get(e.e);a&&i.applyParry(a)}break;case"die":if(r){let a=i.enemies.get(e.e);a&&!a.dead&&i.onDeath(a,e.q)}break;case"ev":if(r){let a=i.enemies.get(e.e);e.k==="phase"&&a&&i.onPhase(a,e.p),e.k==="open"&&a&&i.onOpen(a),e.k==="fx"&&i.au.play(e.s),e.k==="say"&&i.say(e.s)}break;case"ps":{let a=e.o;i.pshots.add({p:O(...a.p),v:O(...a.v),r:a.r,color:a.c,life:a.l,style:a.s,roll:a.o,dmg:0,ghost:!0,grav:a.g,spin:a.n,mesh:a.w?ui(a.w):void 0});break}case"bolt":i.bolt(O(...e.p),e.c,e.h,!0);break;case"rev":i.revive(t);break}}snap(t){let{G:e}=this,i=new Set;for(let n of t){let[r,a,o,l,c,h,u,d,f,p,y,m,x,v,E,_]=n;i.add(r);let M=e.enemies.get(r);if(!M){if(d===8)continue;M=e.makeEnemy(r,a,o,l,c,{yaw:h,hp:u,maxHp:y,enc:m,by:x,hush:!0}),(M.def.boss||M.def.mini)&&(e.ui.bossE=M)}M.net.set(o,l,c),M.netYaw=h,M.hp=u,M.maxHp=y,M.phase=_,M.hidden=!!(v&1),M.lid=!!(v&2),M.fury=v&4?1:0,M.windT=E;let w=Ru[d];M.state!==w&&!M.dead&&w!=="dead"&&(M.state=w,M.st=p,w==="wind"&&e.au.play("warn",M.pos,M.def.pitch)),M.atk=f>=0?M.def.list[f]:null;let g=[...e.targets()].sort((b,C)=>b.pos.distanceToSquared(M.pos)-C.pos.distanceToSquared(M.pos))[0];M.tgtId=g?.id,M.missing=0}for(let n of e.enemies.values())!i.has(n.id)&&!n.dead&&(n.missing=(n.missing||0)+1)>8&&e.removeEnemy(n)}sendSnap(){let t=[];for(let e of this.G.enemies.values())e.dead||t.push([e.id,e.type,Wt(e.pos.x),Wt(e.pos.y),Wt(e.pos.z),Wt(e.yaw),Math.round(e.hp),Ru.indexOf(e.state),e.atk?e.atk.ix:-1,Wt(e.st),e.maxHp,e.enc,e.by,(e.hidden?1:0)|(e.lid?2:0)|(e.fury>0?4:0),Wt(e.windT),e.phase]);this.send({t:"snap",e:t})}sendShared(){this.state==="on"&&this.isAuth()&&this.send({t:"shared",s:this.G.region.shared,tm:this.G.region.t})}goTo(t){let{G:e}=this;if(t.region!==e.region.id){e.travel(t.region,{guest:!0,near:t});return}t.pose&&(e.player.place(O(t.pose[0]+.8,e.region.ground(t.pose[0]+.8,t.pose[2],t.pose[1]+1),t.pose[2]),e.player.yaw),e.au.play("portal"))}update(t){if(this.state!=="on")return;let{G:e}=this;if(this.tP-=t,this.tS-=t,this.tP<=0){this.tP=1/15;let i=e.input,n=new Qt().copy(e.player.yawQ).multiply(i.headQ);this.send({t:"p",d:[...Pu(e.player.head),...Iu(n),...Pu(i.L.pos),...Iu(i.L.quat),...Pu(i.R.pos),...Iu(i.R.quat),Wt(e.player.hp/e.player.maxHp),e.player.dead?1:0]})}this.tS<=0&&(this.tS=.1,this.isAuth()&&this.here().length&&this.sendSnap());for(let i of this.peers.values()){if(i.region!==e.region?.id&&i.av&&(i.av.dispose(),i.av=null),i.av?.update(t,i),i.pan){let n=i.region===e.region?.id&&i.av;if(i.vg.gain.value=n?1:0,n){let r=i.av.head.position;i.pan.positionX.value=r.x,i.pan.positionY.value=r.y,i.pan.positionZ.value=r.z}}if(i.down&&i.av&&!e.player.dead){let n=!1;for(let r of e.input.hands)r.pos.distanceTo(i.av.head.position)<1.1&&(n=!0);i.av.head.position.distanceTo(e.player.head)<1.9&&(n=!0),i.rv=n?(i.rv||0)+t:0,n&&i.rv>.2&&i.rv<.3&&e.hint(`Stay close. ${i.name} is getting up.`,2),i.rv>2&&(i.rv=-3,this.send({t:"rev"},i.id))}}}toggleMic(){this.micOn?(this.G.settings.mic=!1,this.stopMic(),this.hello()):this.startMic()}async startMic(){this.voiceErr="";try{this.stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}}),this.micOn=!0,this.G.settings.mic=!0,this.hello();for(let t of this.peers.values())this.callPeer(t.id)}catch{this.voiceErr="The microphone was not allowed. Permit it in the browser and try again."}this.G.ui.menu.dirty=!0}stopMic(){this.stream?.getTracks().forEach(t=>t.stop()),this.stream=null,this.micOn=!1;for(let t of[...this.rtc.keys()])this.closeRtc(t)}closeRtc(t){let e=this.rtc.get(t);e&&(e.close(),this.rtc.delete(t));let i=this.peers.get(t);i&&(i.pan?.disconnect(),i.pan=null,i.el?.remove())}pc(t){let e=this.rtc.get(t);return e||(e=new RTCPeerConnection({iceServers:[{urls:"stun:stun.l.google.com:19302"}]}),this.rtc.set(t,e),e.polite=this.id>t,this.stream?.getTracks().forEach(i=>e.addTrack(i,this.stream)),this.stream||e.addTransceiver("audio",{direction:"recvonly"}),e.onicecandidate=i=>i.candidate&&this.send({t:"rtc",c:i.candidate},t),e.onnegotiationneeded=async()=>{try{e.making=!0,await e.setLocalDescription(),this.send({t:"rtc",d:e.localDescription},t)}catch{}finally{e.making=!1}},e.ontrack=i=>{let n=this.peers.get(t),r=this.G.au;if(!n||!r.ctx)return;let a=i.streams[0]||new MediaStream([i.track]);n.el=new window.Audio,n.el.muted=!0,n.el.srcObject=a,n.el.play().catch(()=>{}),n.vg=r.ctx.createGain(),n.pan=r.ctx.createPanner(),n.pan.panningModel="HRTF",n.pan.distanceModel="linear",n.pan.refDistance=2,n.pan.maxDistance=32,r.ctx.createMediaStreamSource(a).connect(n.vg),n.vg.connect(n.pan),n.pan.connect(r.voice)},e)}callPeer(t){let e=this.rtc.get(t);e&&this.stream&&!e.getSenders().some(i=>i.track)?this.stream.getTracks().forEach(i=>e.addTrack(i,this.stream)):this.pc(t)}async signal(t,e){let i=this.pc(t);try{if(e.d){let n=e.d.type==="offer"&&(i.making||i.signalingState!=="stable");if(i.ign=!i.polite&&n,i.ign)return;await i.setRemoteDescription(e.d),e.d.type==="offer"&&(await i.setLocalDescription(),this.send({t:"rtc",d:i.localDescription},t))}else if(e.c)try{await i.addIceCandidate(e.c)}catch{}}catch(n){console.warn("voice",n.message)}}};var cn=O(),Nu=O(),pv=O(0,1,0),mv={brood:{w:"twin",ab:"breath",abn:"Second Breath: jump again in the air",hp:20},watcher:{ab:"stride",abn:"Long Stride: run and dash further",hp:20,items:[["ember",3],["shard",5]]},saint:{ab:"riposte",abn:"Riposte: your dash strikes",hp:20,items:[["ember",4],["broth",2]],cap:4},crowned:{ab:"wind",abn:"Second Wind: once per area, rise again",hp:20,items:[["ember",5],["broth",3]]},harbinger:{ab:"dawnlight",abn:"Quickened: charge faster",hp:30,items:[["ember",8],["broth",4]]},moon:{hp:50,items:[["ember",10]]},winged:{items:[["dew",2],["shard",2]]}},gv={elder_crawler:[["weapon","bone"],["shard",3]],grove:[["weapon","heavy"],["ember",1]],reliquary:[["weapon","spear"],["ember",2]],executioner:[["heart",2],["ember",3],["shard",6]],choir:[["heart",2],["ember",5],["broth",2]]},xv={winged:"winged",brood:"brood",watcher:"watcher",saint:"saint",crowned:"crown",harbinger:"harb",moon:"moon"},Ic=class{constructor(t){let e=this.renderer=new Vl({canvas:t,antialias:!0,powerPreference:"high-performance"});e.setPixelRatio(Math.min(devicePixelRatio,1.75)),e.xr.enabled=!0,e.xr.setReferenceSpaceType("local-floor"),e.xr.setFramebufferScaleFactor(1),e.outputColorSpace=He,this.scene=new Xr,this.camera=new fi(75,1,.05,500),this.settings=fp(),this.time=0,this.playing=!1,this.enemies=new Map,this.save=nc(),this.slot=0,this.au=new jl,this.input=new ac(this),this.sky=new Ql(this.scene),this.parts=new Kl(this.scene),this.haz2=new Ec(this),this.pshots=new Ac(this),this.ui=new gc(this),this.player=new dc(this),this.player.rig.add(this.camera),this.pack=new mc(this),this.quests=new wc(this),this.story=new Mc(this),this.net=new Cc(this),this.region=null,this.bolts=[],this.eid=0,this.uid=Math.random().toString(36).slice(2,6),this.combatT=0,this.lightHome=!0,this.input.bindDesktop(t),addEventListener("resize",()=>this.resize()),this.resize(),this.clock=performance.now(),this.applySettings(),addEventListener("pagehide",()=>this.playing&&this.saveNow()),document.addEventListener("visibilitychange",()=>{document.hidden&&this.playing&&this.saveNow()}),e.xr.addEventListener("sessionstart",()=>{e.xr.setFoveation(1),this.applySettings();let i=e.xr.getSession();try{let n=i.supportedFrameRates;n&&i.updateTargetFrameRate&&i.updateTargetFrameRate([...n].includes(72)?72:n[0])}catch{}}),e.xr.addEventListener("sessionend",()=>{this.saveNow(),document.body.classList.remove("xr"),this.onLeaveVr?.()})}resize(){this.renderer.xr.isPresenting||(this.renderer.setSize(innerWidth,innerHeight,!1),this.camera.aspect=innerWidth/innerHeight,this.camera.updateProjectionMatrix())}loop(){this.renderer.setAnimationLoop((t,e)=>{let i=performance.now(),n=Math.min(.05,(i-this.clock)/1e3);this.clock=i,this.tick(n,e),this.renderer.render(this.scene,this.camera)})}start(t,e){this.slot=t,sc(t);let i=Ta(t);this.save=i||nc(e),e&&!i&&(this.save.name=e),this.pickHeld=null,this.playing=!0,this.player.hp=this.player.maxHp,this.player.dead=!1,this.player.refreshBelt(),this.player.setLook(ln.find(n=>n.id===this.save.look)||ln[0]),this.pack.dirty=!0,this.save.weapons.light&&this.save.tut<8&&(this.save.tut=8),this.load(Bs[this.save.cp.r]?this.save.cp.r:"village",{cp:this.save.cp.i,fresh:!i}),this.au.start(),this.ui.kf=1}load(t,e={}){this.clearFight();for(let c of[...this.enemies.values()])this.removeEnemy(c);this.pack.toggle(!1),this.ui.shop.m.visible=!1,this.region?.dispose();let i=Bs[t],n=this.save.ended&&i.skyAfter?i.skyAfter:i.sky;this.sky.set(n),this.sky.lidded=0,this.story.stars=!1;let r=this.region=new xc(this,i);this.save.region=t,this.windUsed=!1,this.au.setTheme(i.theme),this.ui.sp=null,this.ui.speech.m.visible=!1;let a,o,l=e.cp!==void 0&&r.cp?.[e.cp];if(e.near?.pose&&e.near.region===t)a=O(e.near.pose[0]+.7,0,e.near.pose[2]),a.y=r.ground(a.x,a.z,e.near.pose[1]+.5),o=0;else if(t==="village"&&!l||e.fresh)a=O(e.fresh?-4:0,0,e.fresh?5:9),o=e.fresh?-Math.PI/2:0;else if(l){a=O(l.x+(t==="village"?1.2:-1.2),0,l.z+.8);let c=r.path.reduce((u,d,f)=>{let p=Math.hypot(d.x-l.x,d.z-l.z);return p<u.d?{d:p,i:f}:u},{d:1e9,i:0}).i,h=r.path[Math.min(c+1,r.path.length-1)];o=t==="village"?l.x>20?-Math.PI/2:0:Math.atan2(-(h.x-a.x),-(h.z-a.z))}else{let c=r.path[0],h=r.path[1],u=Math.hypot(h.x-c.x,h.z-c.z)||1;a=O(c.x+(h.x-c.x)/u*1.5,0,c.z+(h.z-c.z)/u*1.5),o=Math.atan2(-(h.x-c.x),-(h.z-c.z))}e.near||(a.y=r.ground(a.x,a.z,l?l.y+1:1e9)),this.player.place(a,o),this.player.vel.set(0,0,0),this.net.setRegion(t),this.net.state==="on"&&this.net.hello(),e.fresh||this.ui.say(r.name,3),this.fadeT=.25,this.ui.kt=0}travel(t,e={}){if(!(this.moving2||!Bs[t])){if(this.inBossFight()&&!e.force){this.hint("Not while it is looking.");return}this.moving2=!0,this.pack.toggle(!1),this.ui.kt=1,this.au.play("portal"),this.later(.55,()=>{this.moving2=!1,this.load(t,e),this.save.cp={r:t,i:0},this.autosave("travel",!0)})}}later(t,e){(this.q||=[]).push({t:this.time+t,f:e})}respawn(t){let e=this.save.cp;this.ui.kt=1,this.later(.5,()=>{if(this.player.dead=!1,this.player.downT=0,this.player.hp=this.player.maxHp,e.r===this.region.id&&this.region.cp?.[e.i]){let i=this.region.cp[e.i];this.player.place(O(i.x-1.2,this.region.ground(i.x-1.2,i.z+.8,i.y+1),i.z+.8),this.player.yaw),this.ui.kt=0}else this.load(e.r,{cp:e.i})})}snapshot(){let t=structuredClone(this.save);t.hp=this.player.hp,t.play+=0;for(let e of this.player.heldEntries()){if(Ge(e)){let r=_e[e.id],a=[r.hol,"hip","back","hip2"].find(o=>o&&!t.hol[o]);if(a){t.hol[a]={id:e.id};continue}}else{let r=t.inv.find(a=>a&&a.id===e.id);if(r){r.n=(r.n||1)+(e.n||1);continue}}let n=t.inv.indexOf(null);n>=0?t.inv[n]={...e}:t.inv.push({...e})}return t}saveNow(t){if(!this.playing)return;let e=hp(this.slot,this.snapshot());return this.save.saved=Date.now(),t&&this.toast(e?"Saved":"This browser refused to store the save"),e}autosave(t,e){this.saveNow()}quit(){this.saveNow(!0),this.later(.6,()=>{this.playing=!1,this.net.state==="on"&&this.net.leave();let t=this.renderer.xr.getSession();t?t.end():location.reload()})}applySettings(){let t=this.settings;pp(t),Object.assign(this.au.vol,{master:t.master,music:t.music,sfx:t.sfx}),this.au.apply(),this.player&&(this.input.L.side=-1)}say(t,e){this.ui.say(t,e),this.auth&&this.net?.state==="on"&&this._fightSay&&this.net.send({t:"ev",k:"say",s:t})}hint(t,e){this.ui.hint(t,e)}toast(t){this.ui.toast(t)}fade(){this.ui.kf=1}fx(t,e,i=16,n=3){this.parts.burst(t,e,i,n)}netFx(t){this.au.play(t==="thunder"?"chime":t,this.player.chest),this.net.send({t:"ev",k:"fx",s:"chime"})}nextLine(){let t=this.speaker;t?.queue.length?t.next():this.speaker=null}talk(){return this.ui.sp&&this.speaker?(this.ui.sp.s=0,!0):!1}regionName(t){return Bs[t]?.name||"Somewhere"}inBossFight(){return!!this.region?.activeBoss&&this.targets().some(t=>t.local&&Math.hypot(t.pos.x-this.region.activeBoss.x,t.pos.z-this.region.activeBoss.z)<this.region.activeBoss.r+3)}tut(t){this.story.event(t)}tutK(){return this.region?.id==="village"?.6:1}get n(){return 1+this.net.here().length}get tier(){let t=this.n;return t<2?0:t<3?1:t<5?2:t<7?3:4}get auth(){return this.net.isAuth()}scale(t){let e=this.n,i=this.tier;return{hp:t.boss||t.mini?1+.55*(e-1):1+.2*(e-1),dmg:1+.07*i,aggr:1+.13*i}}targets(){let t=this.player,e=[];!t.dead&&this.playing&&e.push({id:"me",pos:t.head,local:!0,tut:this.save.tut});for(let i of this.net.here())!i.down&&i.av&&e.push({id:i.id,pos:i.av.tp[0],tut:i.tut});return e}playerById(t){let e=this.targets();return e.find(i=>i.id===t)||(this.net.state==="on"?e.find(i=>i.local&&t===this.net.id):null)}tgt(t){let e=this.targets(),i=e.find(n=>n.id===t.tgtId);if(!i){let n=1e9;for(let r of e){let a=r.pos.distanceToSquared(t.pos);a<n&&(n=a,i=r)}}return i||null}enemyCountOn(t,e){let i=0;for(let n of this.enemies.values())n!==e&&!n.dead&&n.tgtId===t&&i++;return i}token(t){let e=0;for(let i of this.enemies.values())i!==t&&!i.dead&&!i.def.boss&&(i.state==="wind"||i.state==="act")&&i.tgtId===t.tgtId&&e++;return e<2+(this.tier>2?1:0)}minions(t){let e=0;for(let i of this.enemies.values())!i.dead&&i.by===t.id&&i.type!=="tendril"&&e++;return e}minionsOf(t,e){let i=0;for(let n of this.enemies.values())!n.dead&&n.by===t.id&&n.type===e&&i++;return i}makeEnemy(t,e,i,n,r,a){let o=new Tc(this,t,e,i,n,r,a);return this.enemies.set(t,o),o}spawn(t,e,i,n={}){let r=fs[t],o=this.region.ground(e,i,(n.y??50)+2.5),l=o>-90?o:n.y??0;r.fly&&(l+=r.fly);let c=this.makeEnemy(this.uid+(this.eid++).toString(36),t,e,l,i,n);return(r.boss||r.mini)&&(this.ui.bossE=c,this.bossHits=0,this.au.play("boss_roar",c.pos,r.pitch*1.6)),c}removeEnemy(t){t.model.dispose(),this.enemies.delete(t.id)}haz(t){t.tgt==="me"&&(t.tgt=this.net.state==="on"?this.net.id:"me"),this.haz2.add(t),this.net.state==="on"&&this.net.send({t:"hz",h:t})}clearFight(){this.haz2.clear(),this.pshots.clear(),this.endLight(),this.ui.bossE=null}strike(t,e,i){let n=t.def,r=n.major||n.lightOk;if(i.id==="light"&&!r&&!this.lit)return t.cool.pass>0||(t.cool.pass=1,this.fx(i.pos,16771496,6,1)),"pass";if(t.hidden||t.dead||t.state==="spawn"&&n.boss||t.ghost&&!i.charged)return"pass";let a=t.hits[i.part||0],o=t.state==="open",l=t.state==="stag"||o;e*=a?a[4]:1;let c=!1;if(!l&&!i.charged){if(a?.[6])c=!0;else if(n.guard){let u=cn.copy(this.player.head).sub(t.pos);Math.cos(t.yaw-Math.atan2(u.x,u.z))>.35&&!(t.state==="act"||t.state==="rec")&&!(i.dir&&Math.abs(i.dir.dot(this.player.right))>.82&&this.player.speed>2)&&(c=!0)}n.stone&&!i.heavy&&(e*=.4)}o?e*=n.openMul||1.5:n.final?e*=.3:n.core&&(e*=.75),t.state==="stag"&&(e*=1.4),c?(this.au.play("block",i.pos),this.parts.burst(i.pos,16765088,10,3),e*=.08,this.gh>this.time||(this.gh=this.time+14,this.hint("Its shield holds. Charge a swing, parry it, or strike while it strikes.",4))):(this.parts.burst(i.pos,i.id==="light"?16771496:i.charged?16760944:11553408,i.charged?24:12,4,.055),!i.shot&&Math.random()<.3&&this.au.play(n.voice,t.pos,n.pitch*1.2),i.shot&&this.au.play("hit",i.pos,1)),t.model.mat.uniforms.uFlash.value=c?.2:.85,this.player.combat=5,(n.boss||n.mini)&&(this.bossHits=(this.bossHits||0)+1),n.dummy&&this.tut("dummy");let h={t:"hit",e:t.id,d:Math.round(e*10)/10,x:Wt(i.dir?.x||0),z:Wt(i.dir?.z||0),c:i.charged?1:0,s:i.stun?1:0};return this.auth?this.applyDamage(t,h.d,{dir:i.dir,charged:i.charged,stun:i.stun}):this.net.send(h),c?"guard":"hit"}applyDamage(t,e,i){if(t.dead||!e)return;let n=t.def;if(t.hp-=e,n.dummy){t.hp=Math.max(t.hp,1);return}let r=n.phases;if(r.length>1&&t.phase<r.length-1&&(t.hp=Math.max(t.hp,t.maxHp*r[t.phase].until-.5)),t.hp<=0){this.kill(t);return}t.state==="hide"&&t.set("move"),t.hurtAcc+=e+(i.charged?40:0),!n.boss&&n.move!=="root"&&(i.dir&&n.sp&&!n.mini&&t.push(i.dir.x,i.dir.z,Zt(e/n.poise,.05,.5)),(t.hurtAcc>n.poise||i.stun||i.charged&&!n.mini)&&t.state!=="stag"&&t.state!=="spawn"&&(t.hurtAcc=0,t.atk=null,t.lockY=0,t.set("stag"),i.stun&&(t.st=-1.2)))}parry(t){this.parts.burst(t.center(),16769184,16,4),this.auth?this.applyParry(t):this.net.send({t:"parry",e:t.id})}applyParry(t){t.dead||(t.def.boss||t.def.mini?(t.count+=2,t.hurtAcc+=20,t.def.mini&&!t.def.core&&(t.atk=null,t.set("stag"))):(t.atk=null,t.lockY=0,t.set("stag"),t.st=-.5))}kill(t,e){if(t.dead||t.def.boss&&t.phase<t.def.phases.length-1&&!e&&t.hp>0)return;let i=this.region.enc.find(n=>n.id===t.enc);if(i&&(t.def.boss||t.def.mini)&&(i.beaten=!0),t.set("dead"),this.net.send({t:"die",e:t.id,q:e?1:0}),t.def.split&&!e)for(let n=0;n<t.def.split[1];n++)this.spawn(t.def.split[0],t.pos.x+ot(-1,1),t.pos.z+ot(-1,1),{enc:t.enc,y:t.pos.y-1,hush:1});if(t.def.boss)for(let n of this.enemies.values())n!==t&&!n.dead&&n.enc===t.enc&&this.kill(n,!0);this.onDeath(t,e)}onDeath(t,e){t.set("dead"),t.atk=null;let i=t.center(O()),n=t.def;if(this.parts.burst(i,n.boss?16765088:11563216,n.boss?120:26,n.boss?9:4,n.boss?.1:.06,n.boss?2:.8,1),this.au.play(n.boss||n.mini?"boss_roar":"die",i,n.boss||n.mini?n.pitch*1.2:n.pitch),n.boss&&this.haz2.clear(),e||n.fake||i.distanceTo(this.player.head)>60)return;this.save.stats.kills++,["crawler","floater","lurker","skitter"].includes(t.type)&&this.quests.bump("small"),n.boss||this.addHopes(Math.round(n.hopes*(t.elite?1.6:1)),i);let r=Math.random(),a=this.player.hp<this.player.maxHp*.5?.1:0;r<.07+a?this.region.dropItem(i,{id:"dew",n:1}):r<.19+a&&this.region.dropItem(i,{id:"shard",n:1})}phaseUp(t){if(this.net.send({t:"ev",k:"phase",e:t.id,p:t.phase}),this.onPhase(t,t.phase),t.def.final)for(let e of this.enemies.values())e.type==="tendril"&&!e.dead&&this.kill(e,!0)}onPhase(t,e){this.haz2.clear(),this.au.play("boss_roar",t.pos,t.def.pitch*1.5),this.parts.burst(t.center(),16744608,60,8,.1,1.4,0);let i=t.def.phases[e]?.say;i&&this.ui.say(i,4)}announceOpen(t){this.net.send({t:"ev",k:"open",e:t.id}),this.onOpen(t)}onOpen(t){this.au.play("open",t.pos),this.oh>2||(this.oh=(this.oh||0)+1,this.hint("It is open. Strike now!",2.5))}encounterDone(t){let e=this.save,i=this.region,n=this.player.feet;if(Math.hypot(n.x-t.x,n.z-t.z)<(t.boss?60:45)){if(t.id==="first"){e.tut===4&&(this.story.step(5),this.giveItem("key",1),this.toast("Toothed Key"));return}if(t.mini){this.addHopes(fs[t.mini].hopes),e.minis[t.mini]||(e.minis[t.mini]=1,this.loot(gv[t.mini],O(t.x,t.y+1.4,t.z))),this.au.play("win"),this.autosave("mini");return}if(t.boss){let a=t.boss,o=i.spec.section||0,l=!e.bosses[a],c=e.unlocked>=o&&(a!=="winged"||e.tut===6);if(this.addHopes(Math.round(fs[a].hopes*(l?1:.35))),this.au.play("win"),this.endLight(),!c){this.toast("Your own path has not reached here yet. You keep the Hopes."),this.autosave("boss");return}if(l){e.bosses[a]=1;let h=mv[a]||{};h.hp&&(e.hpUp+=h.hp,this.toast(`Health +${h.hp}`)),h.ab&&(e.abil[h.ab]=1,this.hint(h.abn,7)),h.cap&&this.grow(h.cap);let u=xv[a];u&&!e.looks.includes(u)&&(e.looks.push(u),this.toast(ln.find(f=>f.id===u).name));let d=O(t.x,t.y+1.5,t.z);h.w&&this.loot([["weapon",h.w]],d),h.items&&this.loot(h.items,d),a==="winged"?this.story.step(7):e.unlocked=Math.max(e.unlocked,o+1),a!=="moon"&&a!=="winged"&&this.ui.say("Another arch wakes in the village.",5)}this.player.heal(999,!0),a==="moon"&&this.story.ending(),this.autosave("boss"),this.net.hello();return}this.addHopes(4+(i.spec.section||0)*3),this.autosave("clear")}}addHopes(t,e){if(t)if(this.save.hopes+=t,this.save.earned+=t,this.au.play("hopes"),e)for(let i=0;i<Math.min(12,t+3);i++)cn.copy(this.player.chest).sub(e).multiplyScalar(1.1),this.parts.one(e,cn.x+ot(-1,1),cn.y+ot(1.5),cn.z+ot(-1,1),16765040,.07,.9);else t>=10&&this.toast(`${t} Hopes`)}count(t){let e=this.save,i=0;for(let n of e.inv)n?.id===t&&(i+=n.n||1);for(let n in e.hol)e.hol[n]?.id===t&&(i+=e.hol[n].n||1);return i}takeItem(t){let e=this.save;for(let i=0;i<e.inv.length;i++)if(e.inv[i]?.id===t)return(e.inv[i].n||1)>1?e.inv[i].n--:e.inv[i]=null,this.pack.dirty=!0,!0;for(let i in e.hol)if(e.hol[i]?.id===t)return(e.hol[i].n||1)>1?e.hol[i].n--:e.hol[i]=null,this.player.refreshBelt(),!0;return!1}giveItem(t,e=1,i){this.player.store({id:t,n:e})||this.region.dropItem(i||this.player.chest.clone().addScaledVector(this.player.fwd,.8),{id:t,n:e})}addWeapon(t,e){let i=this.save;return i.weapons[t]?!1:(i.weapons[t]={lv:0},e&&!e.item?this.player.give(e,{id:t}):this.player.store({id:t}),this.toast(_e[t].name),!0)}loot(t,e){for(let[i,n]of t)i==="hopes"?this.addHopes(n):i==="weapon"?this.addWeapon(n)?(this.au.play("win"),this.hint(`${_e[n].name}. ${_e[n].desc}`,6)):this.addHopes(40):(this.giveItem(i,n,e),this.toast(`${Qe[i].name}${n>1?" x"+n:""}`));e&&this.fx(e,16767120,24)}grow(t){let e=this.save,i=Math.min(20,e.cap+t);for(;e.inv.length<i;)e.inv.push(null);i>e.cap&&this.toast("Deeper pack"),e.cap=i,this.pack.dirty=!0}upgrade(t){let e=this.save.weapons[t],i=ic(e.lv);if(!(this.save.hopes<i.hopes||this.count("shard")<i.shard||this.count("ember")<i.ember||e.lv>=5)){this.save.hopes-=i.hopes;for(let n=0;n<i.shard;n++)this.takeItem("shard");for(let n=0;n<i.ember;n++)this.takeItem("ember");e.lv++;for(let n=0;n<3;n++)this.later(n*.35,()=>this.au.play("anvil",O(-8,1,-2)));this.toast(`${_e[t].name} improved`),this.autosave("upgrade")}}buy(t,e){let i=this.save;i.hopes<e||(i.hopes-=e,i.bought[t]=(i.bought[t]||0)+1,t==="hp"?(i.hpUp+=10,this.player.hp+=10,this.toast("Health +10"),this.au.play("heal")):t==="pack"?this.grow(4):(this.giveItem(t,1),this.toast(Qe[t].name)),this.au.play("anvil"),this.autosave("purchase"))}updateLight(t){let e=this.ui.bossE,i=this.save.weapons.light&&e&&e.def.major&&!e.dead&&this.playing&&!this.player.dead,n=this.player,r=this.input.hands.find(l=>l.item?.def?.light),a=n.returning.some(l=>l.light);if(i&&!this.lit&&(this.lit=!0,this.au.play("hit_light",n.chest),this.ui.say("The Light remembers why it was made.",4),this.lightHome=!0,!this.input.xr&&!this.input.fixed)){let l=this.input.R;if(l.item){let c=l.item.entry;n.drop(l),n.store(c)}n.give(l,{id:"light"})}if(!i&&this.lit&&this.endLight(),this.lit&&!r&&!a){this.lm||(this.lm=ui("light"),this.scene.add(this.lm),this.lp=n.chest.clone()),cn.copy(n.chest).addScaledVector(n.fwd,.42).addScaledVector(n.right,this.settings.lefty?-.28:.28),cn.y+=-.1+Math.sin(this.time*2)*.03,this.lp.lerp(cn,1-Math.exp(-7*t)),this.lm.position.copy(this.lp),this.lm.rotation.set(0,this.time*.8,0),on(this.lp,16771496,7,1.4);for(let l of this.input.hands)l.gripDown&&!l.item&&l.pos.distanceTo(this.lp)<.32&&n.give(l,{id:"light"});!this.input.xr&&!this.input.fixed&&this.input.hit("Digit4")&&n.give(this.input.R,{id:"light"})}else this.lm&&(this.lm.removeFromParent(),this.lm.material.dispose(),this.lm=null)}endLight(){this.lit=!1;let t=this.player;for(let e of this.input.hands)e.item?.def?.light&&(this.parts.burst(e.pos,16771496,40,3,.06,1.2,0),t.drop(e));for(let e=t.returning.length-1;e>=0;e--)t.returning[e].light&&(t.returning[e].mesh.removeFromParent(),t.returning.splice(e,1));this.lm&&(this.lm.removeFromParent(),this.lm.material.dispose(),this.lm=null)}pshot(t){this.pshots.add(t),this.net.state==="on"&&this.net.send({t:"ps",o:{p:[Wt(t.p.x),Wt(t.p.y),Wt(t.p.z)],v:[Wt(t.v.x),Wt(t.v.y),Wt(t.v.z)],r:t.r,c:t.color,l:t.life,s:t.style,o:t.roll,g:t.grav,n:t.spin,w:t.mesh&&t.wid?t.wid:void 0}})}aimAssist(t,e,i){let n=null,r=.82,a=Nu.copy(e).normalize().clone();for(let o of this.enemies.values()){if(o.dead||o.hidden)continue;let l=o.center(cn).sub(t),c=l.length();if(c>26)continue;let h=l.dot(a)/c;h>r&&(r=h,n=l.clone().normalize())}return n&&a.lerp(n,.75).normalize(),a.multiplyScalar(i)}nearestEnemy(t,e){let i=null;for(let n of this.enemies.values()){if(n.dead||n.hidden)continue;let r=n.pos.distanceTo(t);r<e&&(e=r,i=n)}return i}shock(t,e,i,n,r,a,o){for(let c of this.enemies.values()){if(c.dead)continue;let h=c.center(cn);if(Math.hypot(h.x-t.x,h.z-t.z)-c.def.r<e&&Math.abs(h.y-t.y)<4.5){let d=Nu.copy(h).sub(t).setY(0).normalize().clone();if(this.strike(c,i,{dir:d,part:0,pos:h.clone(),id:r,charged:a,heavy:1,shot:1}),o&&this.auth&&!c.def.boss&&c.def.sp)for(let f=0;f<6;f++)c.push(d.x,d.z,o/6)}}let l=new Rt(yv,ci(n,.9));l.position.copy(t).y+=.15,this.scene.add(l),this.bolts.push({m:l,t:0,life:.45,r:e})}bolt(t,e=10473727,i=14,n){let r=[],a=t.x+ot(-2,2),o=t.z+ot(-2,2);for(let h=0;h<=9;h++){let u=h/9;r.push(O(Vp(a,t.x,u)+(h<9?ot(-.5,.5):0),t.y+i*(1-u),Vp(o,t.z,u)+(h<9?ot(-.5,.5):0)))}let l=new sa(new cr(r,!1,"catmullrom",.05),18,.045,4),c=new Rt(l,ci(e,1));this.scene.add(c),this.bolts.push({m:c,t:0,life:.28,own:1,p:t.clone(),c:e}),n||this.net.send({t:"bolt",p:[Wt(t.x),Wt(t.y),Wt(t.z)],c:e,h:i})}bomb(t){this.au.play("pop",t),this.parts.burst(t,16773792,70,8,.1,.8,2);for(let e of this.enemies.values())!e.dead&&e.pos.distanceTo(t)<5+e.def.r&&this.strike(e,45,{dir:Nu.copy(e.pos).sub(t).normalize().clone(),part:0,pos:e.center(),id:"bomb",charged:1,stun:1,shot:1})}dodged(){this.dt2>this.time||(this.dt2=this.time+1,this.au.play("dodge"))}playerDown(){let t=this.player,e=this.save;if(e.abil.wind&&!this.windUsed){this.windUsed=!0,t.hp=t.maxHp*.5,t.inv=2,this.au.play("heal"),this.hint("Second Wind",3),this.shock(t.feet,5,40,12624127,null,1,5);return}t.dead=!0,t.root=null,e.stats.deaths++,this.au.play("die",t.head,.6),t.stowAll(),this.endLight();let i=this.net.here().some(n=>!n.down);t.downT=i?12:2.6,this.ui.kt=i?.55:.8,this.ui.say(i?"You fall. A friend can lift you if they stay close.":["It lets you rest a moment.","You are put back, gently.","Not yet, says the ground."][Math.floor(ot(3))],4)}revive(t){let e=this.player;e.dead&&(e.dead=!1,e.hp=e.maxHp*.5,e.inv=2,this.ui.kt=0,this.au.play("heal"),this.toast(`${t.name} lifted you up`))}tick(t,e){this.time+=t,Te.uTime.value=this.time;let i=this.input,n=this.player;if(i.poll(t,e,this.renderer),(i.xr||i.fixed)&&(i.head.y+=this.settings.seated),this.settings.seated&&(i.xr||i.fixed))for(let o of i.hands)o.tracked&&(o.lp.y+=this.settings.seated);if(this.q){for(let o=this.q.length-1;o>=0;o--)if(this.q[o].t<=this.time){let l=this.q[o].f;this.q.splice(o,1),l()}}if(i.menuDown&&this.playing&&!n.dead&&this.pack.toggle(),this.playing&&(this.save.play+=t),n.dead&&(n.downT-=t,n.downT<=0&&n.downT>-50&&(n.downT=-99,this.respawn())),this.region){n.update(t),this.region.update(t),this.auth&&this.playing&&this.region.authority(t);let o=this.auth;for(let l of[...this.enemies.values()])l.update(t,o),l.gone&&l.dead&&this.removeEnemy(l);this.haz2.update(t),this.pshots.update(t),this.pack.update(t),this.updateLight(t),this.net.update(t),this.story.update(t)}for(let o=this.bolts.length-1;o>=0;o--){let l=this.bolts[o];l.t+=t;let c=l.t/l.life;l.m.material.opacity=1-c,l.r&&l.m.scale.setScalar(.2+l.r*Math.sqrt(c)),l.p&&on(l.p,l.c,12,2.5*(1-c)),c>=1&&(l.m.removeFromParent(),l.m.material.dispose(),l.own&&l.m.geometry.dispose(),this.bolts.splice(o,1))}this.parts.update(t),this.ui.update(t),n.rig.position.copy(n.pos),n.rig.quaternion.copy(n.yawQ),this.settings.seated&&i.xr&&(n.rig.position.y+=this.settings.seated),i.xr||(this.camera.position.copy(i.head),this.camera.quaternion.copy(i.headQ)),n.rig.updateMatrixWorld(!0),this.sky.update(t,n.head,n.fwd3),this.sky.mirror&&this.sky.mu.look.value.set(n.fwd3.x*.8,n.fwd3.y*.8),on(cn.copy(n.head).addScaledVector(n.fwd,.8).clone(),13152511,9,.35),jf(n.head);let r=this.ui.bossE,a=0;for(let o of this.enemies.values())!o.dead&&!o.def.dummy&&o.state!=="hide"&&o.pos.distanceToSquared(n.head)<500&&(a=Math.max(a,o.def.boss?1:o.def.mini?.85:.5));this.au.intensity=he(this.au.intensity,a,a?2:.5,t),r?.def.final&&this.au.theme!=="moon"&&this.au.setTheme("moon"),this.au.update(t,n.head,n.fwd3,pv)}},Vp=(s,t,e)=>s+(t-s)*e,yv=new ii(1,.05,5,36).rotateX(Math.PI/2);var ue=s=>document.getElementById(s),Wp=s=>String(s).replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`),Cr=sc(),Fe;try{Fe=window.__game=new Ic(ue("c")),window.__animate=hs}catch(s){throw ue("note").textContent="This browser could not start WebGL. Try the Meta Quest Browser or a recent Chrome.",s}function Uu(){ue("slots").innerHTML=[0,1,2].map(t=>{let e=Ta(t);return`<button class="slot${t===Cr?" on":""}" data-i="${t}" aria-pressed="${t===Cr}"><b>${e?Wp(e.name):"New wanderer"}</b><span>${e?`${Wp(Bs[e.cp.r]?.name||"")}<br>${e.hopes} Hopes, ${Object.keys(e.bosses).length} of 7 bosses`:"An empty bed in the village"}</span></button>`}).join("");let s=Ta(Cr);ue("namebox").hidden=!!s,ue("erase").hidden=!s,ue("erase").textContent="Erase this save",ue("erase").dataset.sure=""}ue("slots").onclick=s=>{let t=s.target.closest(".slot");t&&(Cr=+t.dataset.i,Uu())};ue("erase").onclick=()=>{if(!ue("erase").dataset.sure){ue("erase").dataset.sure=1,ue("erase").textContent="Press again to erase it for good";return}up(Cr),Uu()};Uu();cp()||(ue("note").textContent="This browser is blocking storage, so progress will not be kept after you leave.");function Xp(){if(!Fe.playing){Fe.start(Cr,ue("name").value.trim().slice(0,16)||"Wanderer");let s=ue("code").value.replace(/\D/g,"");s.length===6&&Fe.net.join(s),Fe.settings.mic=ue("mic").checked}document.body.classList.add("playing")}ue("desk").onclick=()=>{Xp(),ue("c").focus();try{ue("c").requestPointerLock()?.catch?.(()=>{})}catch{}};var ku=navigator.xr,vv=!1;ku?.isSessionSupported?ku.isSessionSupported("immersive-vr").then(s=>{vv=s,ue("vr").disabled=!s,ue("vr").textContent=s?"Enter VR":"No headset found",s&&ue("vr").focus()}).catch(()=>{ue("vr").textContent="VR is blocked here"}):ue("vr").textContent=isSecureContext?"No headset found":"VR needs an https address";ue("vr").onclick=async()=>{try{ue("mic").checked&&await navigator.mediaDevices?.getUserMedia({audio:!0}).then(t=>t.getTracks().forEach(e=>e.stop())).catch(()=>{});let s=await ku.requestSession("immersive-vr",{requiredFeatures:["local-floor"],optionalFeatures:["bounded-floor"]});await Fe.renderer.xr.setSession(s),document.body.classList.add("xr"),Xp()}catch(s){ue("note").textContent="Could not enter VR: "+s.message}};Fe.onLeaveVr=()=>{document.body.classList.remove("playing"),Fe.playing=!1,ue("vr").textContent="Return to VR",setTimeout(()=>location.reload(),300)};addEventListener("groups-ready",()=>{ue("group").hidden=!1});var qp=new URLSearchParams(location.search).get("group");qp&&(ue("code").value=qp.replace(/\D/g,"").slice(0,6));var fS=ue("hud");setInterval(()=>{if(!Fe.playing||Fe.input.xr)return;let s=Fe.player,t=s.weapons()[0];ue("hpb").style.width=s.hp/s.maxHp*100+"%",ue("hpt").textContent=`${Math.ceil(s.hp)} / ${s.maxHp}`,ue("hop").textContent=`${Fe.save.hopes} Hopes`,ue("wpn").textContent=t?t.def.name+(s.abCd>0?`  (${Math.ceil(s.abCd)})`:""):"F: draw weapon"},100);Promise.all(['30px "IM Fell English"','italic 30px "IM Fell English"','30px "IM Fell English SC"'].map(s=>document.fonts?.load(s))).catch(()=>{}).then(()=>{Fe.region?.id==="village"&&!Fe.playing&&Fe.load("village",{fresh:!0});for(let s of[Fe.ui.menu,Fe.ui.msg,Fe.ui.boss,Fe.ui.speech])s.dirty=!0});Fe.load("village",{fresh:!0});Fe.player.yaw=-.5;Fe.loop();"serviceWorker"in navigator&&location.protocol==="https:"&&navigator.serviceWorker.register("sw.js").catch(()=>{});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
