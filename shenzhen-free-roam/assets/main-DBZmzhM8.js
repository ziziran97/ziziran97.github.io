var yv=Object.defineProperty;var jd=s=>{throw TypeError(s)};var _v=(s,e,t)=>e in s?yv(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var Jd=(s,e,t)=>_v(s,typeof e!="symbol"?e+"":e,t),su=(s,e,t)=>e.has(s)||jd("Cannot "+t);var xe=(s,e,t)=>(su(s,e,"read from private field"),t?t.call(s):e.get(s)),Mt=(s,e,t)=>e.has(s)?jd("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(s):e.set(s,t),lt=(s,e,t,n)=>(su(s,e,"write to private field"),n?n.call(s,t):e.set(s,t),t),ht=(s,e,t)=>(su(s,e,"access private method"),t);var Ka=(s,e,t,n)=>({set _(i){lt(s,e,i,t)},get _(){return xe(s,e,n)}});import{s as Mv}from"./index-CUkLbX25.js";/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const vh="170",bv={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},wv={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},L0=0,_f=1,D0=2,Sv=3,Av=0,Yf=1,U0=2,li=3,Gn=0,nn=1,Wt=2,mi=0,Ks=1,vi=2,Mf=3,bf=4,$f=5,ss=100,N0=101,F0=102,z0=103,O0=104,Kf=200,Ml=201,B0=202,k0=203,ua=204,bl=205,V0=206,H0=207,G0=208,W0=209,X0=210,q0=211,Y0=212,$0=213,K0=214,wl=0,Sl=1,Al=2,Qs=3,Tl=4,El=5,Cl=6,Rl=7,Ua=0,Z0=1,j0=2,Oi=0,J0=1,Q0=2,eg=3,tg=4,ng=5,ig=6,sg=7,wf="attached",rg="detached",yh=300,Hi=301,us=302,fa=303,da=304,lo=306,yi=1e3,Cn=1001,to=1002,zt=1003,_h=1004,Tv=1004,ks=1005,Ev=1005,bt=1006,Xr=1007,Cv=1007,Rn=1008,Rv=1008,Wn=1009,Zf=1010,jf=1011,no=1012,Mh=1013,Gi=1014,fn=1015,ds=1016,bh=1017,wh=1018,er=1020,Jf=35902,Qf=1021,ed=1022,qt=1023,td=1024,nd=1025,Zs=1026,tr=1027,Na=1028,Fa=1029,id=1030,Sh=1031,Iv=1032,Ah=1033,Qo=33776,ea=33777,ta=33778,na=33779,Il=35840,Pl=35841,Ll=35842,Dl=35843,Ul=36196,Nl=37492,Fl=37496,zl=37808,Ol=37809,Bl=37810,kl=37811,Vl=37812,Hl=37813,Gl=37814,Wl=37815,Xl=37816,ql=37817,Yl=37818,$l=37819,Kl=37820,Zl=37821,ia=36492,jl=36494,Jl=36495,sd=36283,Ql=36284,eh=36285,th=36286,og=2200,ag=2201,cg=2202,io=2300,so=2301,fl=2302,Vs=2400,Hs=2401,pa=2402,Th=2500,rd=2501,lg=0,od=1,nh=2,hg=3200,ug=3201,Pv=3202,Lv=3203,ps=0,fg=1,Vn="",Ft="srgb",Kt="srgb-linear",za="linear",pt="srgb",Dv=0,Us=7680,Uv=7681,Nv=7682,Fv=7683,zv=34055,Ov=34056,Bv=5386,kv=512,Vv=513,Hv=514,Gv=515,Wv=516,Xv=517,qv=518,Sf=519,dg=512,pg=513,mg=514,Eh=515,gg=516,xg=517,vg=518,yg=519,ma=35044,Jn=35048,Yv=35040,$v=35045,Kv=35049,Zv=35041,jv=35046,Jv=35050,Qv=35042,ey="100",Af="300 es",fi=2e3,ga=2001;class Mi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}}const jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Qd=1234567;const js=Math.PI/180,ro=180/Math.PI;function Ln(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(jt[s&255]+jt[s>>8&255]+jt[s>>16&255]+jt[s>>24&255]+"-"+jt[e&255]+jt[e>>8&255]+"-"+jt[e>>16&15|64]+jt[e>>24&255]+"-"+jt[t&63|128]+jt[t>>8&255]+"-"+jt[t>>16&255]+jt[t>>24&255]+jt[n&255]+jt[n>>8&255]+jt[n>>16&255]+jt[n>>24&255]).toLowerCase()}function Ct(s,e,t){return Math.max(e,Math.min(t,s))}function ad(s,e){return(s%e+e)%e}function ty(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function ny(s,e,t){return s!==e?(t-s)/(e-s):0}function sa(s,e,t){return(1-t)*s+t*e}function iy(s,e,t,n){return sa(s,e,1-Math.exp(-t*n))}function sy(s,e=1){return e-Math.abs(ad(s,e*2)-e)}function ry(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function oy(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function ay(s,e){return s+Math.floor(Math.random()*(e-s+1))}function cy(s,e){return s+Math.random()*(e-s)}function ly(s){return s*(.5-Math.random())}function hy(s){s!==void 0&&(Qd=s);let e=Qd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function uy(s){return s*js}function fy(s){return s*ro}function dy(s){return(s&s-1)===0&&s!==0}function py(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function my(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function gy(s,e,t,n,i){const r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),p=o((n-e)/2);switch(i){case"XYX":s.set(a*h,c*u,c*f,a*l);break;case"YZY":s.set(c*f,a*h,c*u,a*l);break;case"ZXZ":s.set(c*u,c*f,a*h,a*l);break;case"XZX":s.set(a*h,c*p,c*d,a*l);break;case"YXY":s.set(c*d,a*h,c*p,a*l);break;case"ZYZ":s.set(c*p,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function un(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function $e(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const oo={DEG2RAD:js,RAD2DEG:ro,generateUUID:Ln,clamp:Ct,euclideanModulo:ad,mapLinear:ty,inverseLerp:ny,lerp:sa,damp:iy,pingpong:sy,smoothstep:ry,smootherstep:oy,randInt:ay,randFloat:cy,randFloatSpread:ly,seededRandom:hy,degToRad:uy,radToDeg:fy,isPowerOfTwo:dy,ceilPowerOfTwo:py,floorPowerOfTwo:my,setQuaternionFromProperEuler:gy,normalize:$e,denormalize:un};class ie{constructor(e=0,t=0){ie.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class qe{constructor(e,t,n,i,r,o,a,c,l){qe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){const h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],x=i[0],m=i[3],g=i[6],_=i[1],v=i[4],y=i[7],w=i[2],S=i[5],A=i[8];return r[0]=o*x+a*_+c*w,r[3]=o*m+a*v+c*S,r[6]=o*g+a*y+c*A,r[1]=l*x+h*_+u*w,r[4]=l*m+h*v+u*S,r[7]=l*g+h*y+u*A,r[2]=f*x+d*_+p*w,r[5]=f*m+d*v+p*S,r[8]=f*g+d*y+p*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,p=t*u+n*f+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/p;return e[0]=u*x,e[1]=(i*l-h*n)*x,e[2]=(a*n-i*o)*x,e[3]=f*x,e[4]=(h*t-i*c)*x,e[5]=(i*r-a*t)*x,e[6]=d*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ru.makeScale(e,t)),this}rotate(e){return this.premultiply(ru.makeRotation(-e)),this}translate(e,t){return this.premultiply(ru.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ru=new qe;function _g(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}const xy={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};function Vr(s,e){return new xy[s](e)}function xa(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Mg(){const s=xa("canvas");return s.style.display="block",s}const ep={};function Go(s){s in ep||(ep[s]=!0,console.warn(s))}function vy(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function yy(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function _y(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const et={enabled:!0,workingColorSpace:Kt,spaces:{},convert:function(s,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===pt&&(s.r=Bi(s.r),s.g=Bi(s.g),s.b=Bi(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===pt&&(s.r=qr(s.r),s.g=qr(s.g),s.b=qr(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Vn?za:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Bi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function qr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const tp=[.64,.33,.3,.6,.15,.06],np=[.2126,.7152,.0722],ip=[.3127,.329],sp=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rp=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);et.define({[Kt]:{primaries:tp,whitePoint:ip,transfer:za,toXYZ:sp,fromXYZ:rp,luminanceCoefficients:np,workingColorSpaceConfig:{unpackColorSpace:Ft},outputColorSpaceConfig:{drawingBufferColorSpace:Ft}},[Ft]:{primaries:tp,whitePoint:ip,transfer:pt,toXYZ:sp,fromXYZ:rp,luminanceCoefficients:np,outputColorSpaceConfig:{drawingBufferColorSpace:Ft}}});let ur;class bg{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ur===void 0&&(ur=xa("canvas")),ur.width=e.width,ur.height=e.height;const n=ur.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=ur}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=xa("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Bi(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Bi(t[n]/255)*255):t[n]=Bi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let My=0;class Gs{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:My++}),this.uuid=Ln(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(ou(i[o].image)):r.push(ou(i[o]))}else r=ou(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function ou(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?bg.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let by=0;class wt extends Mi{constructor(e=wt.DEFAULT_IMAGE,t=wt.DEFAULT_MAPPING,n=Cn,i=Cn,r=bt,o=Rn,a=qt,c=Wn,l=wt.DEFAULT_ANISOTROPY,h=Vn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:by++}),this.uuid=Ln(),this.name="",this.source=new Gs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==yh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case yi:e.x=e.x-Math.floor(e.x);break;case Cn:e.x=e.x<0?0:1;break;case to:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case yi:e.y=e.y-Math.floor(e.y);break;case Cn:e.y=e.y<0?0:1;break;case to:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}wt.DEFAULT_IMAGE=null;wt.DEFAULT_MAPPING=yh;wt.DEFAULT_ANISOTROPY=1;class Je{constructor(e=0,t=0,n=0,i=1){Je.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],p=c[9],x=c[2],m=c[6],g=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const v=(l+1)/2,y=(d+1)/2,w=(g+1)/2,S=(h+f)/4,A=(u+x)/4,T=(p+m)/4;return v>y&&v>w?v<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(v),i=S/n,r=A/n):y>w?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=S/i,r=T/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=A/r,i=T/r),this.set(n,i,r,t),this}let _=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(u-x)/_,this.z=(f-h)/_,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class wg extends Mi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Je(0,0,e,t),this.scissorTest=!1,this.viewport=new Je(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new wt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Gs(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class dn extends wg{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Ch extends wt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=zt,this.minFilter=zt,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class wy extends dn{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new Ch(null,e,t,n),this.texture.isRenderTargetTexture=!0}}class cd extends wt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=zt,this.minFilter=zt,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Sy extends dn{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new cd(null,e,t,n),this.texture.isRenderTargetTexture=!0}}class yt{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3];const f=r[o+0],d=r[o+1],p=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=p,e[t+3]=x;return}if(u!==x||c!==f||l!==d||h!==p){let m=1-a;const g=c*f+l*d+h*p+u*x,_=g>=0?1:-1,v=1-g*g;if(v>Number.EPSILON){const w=Math.sqrt(v),S=Math.atan2(w,g*_);m=Math.sin(m*S)/w,a=Math.sin(a*S)/w}const y=a*_;if(c=c*m+f*y,l=l*m+d*y,h=h*m+p*y,u=u*m+x*y,m===1-a){const w=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=w,l*=w,h*=w,u*=w}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){const a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+h*u+c*d-l*f,e[t+1]=c*p+h*f+l*u-a*d,e[t+2]=l*p+h*d+a*f-c*u,e[t+3]=h*p-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(r/2),f=c(n/2),d=c(i/2),p=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"YZX":this._x=f*h*u+l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u-f*d*p;break;case"XZY":this._x=f*h*u-l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-i)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+l)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ct(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(e=0,t=0,n=0){I.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(op.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(op.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),h=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=i+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return au.copy(this).projectOnVector(e),this.sub(au)}reflect(e){return this.sub(au.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const au=new I,op=new yt;class $t{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint($n.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint($n.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=$n.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,$n):$n.fromBufferAttribute(r,o),$n.applyMatrix4(e.matrixWorld),this.expandByPoint($n);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Za.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Za.copy(n.boundingBox)),Za.applyMatrix4(e.matrixWorld),this.union(Za)}const i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,$n),$n.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(yo),ja.subVectors(this.max,yo),fr.subVectors(e.a,yo),dr.subVectors(e.b,yo),pr.subVectors(e.c,yo),Yi.subVectors(dr,fr),$i.subVectors(pr,dr),ys.subVectors(fr,pr);let t=[0,-Yi.z,Yi.y,0,-$i.z,$i.y,0,-ys.z,ys.y,Yi.z,0,-Yi.x,$i.z,0,-$i.x,ys.z,0,-ys.x,-Yi.y,Yi.x,0,-$i.y,$i.x,0,-ys.y,ys.x,0];return!cu(t,fr,dr,pr,ja)||(t=[1,0,0,0,1,0,0,0,1],!cu(t,fr,dr,pr,ja))?!1:(Ja.crossVectors(Yi,$i),t=[Ja.x,Ja.y,Ja.z],cu(t,fr,dr,pr,ja))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,$n).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize($n).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ti),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Ti=[new I,new I,new I,new I,new I,new I,new I,new I],$n=new I,Za=new $t,fr=new I,dr=new I,pr=new I,Yi=new I,$i=new I,ys=new I,yo=new I,ja=new I,Ja=new I,_s=new I;function cu(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){_s.fromArray(s,r);const a=i.x*Math.abs(_s.x)+i.y*Math.abs(_s.y)+i.z*Math.abs(_s.z),c=e.dot(_s),l=t.dot(_s),h=n.dot(_s);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const Ay=new $t,_o=new I,lu=new I;class Ot{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Ay.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_o.subVectors(e,this.center);const t=_o.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(_o,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(lu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_o.copy(e.center).add(lu)),this.expandByPoint(_o.copy(e.center).sub(lu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ei=new I,hu=new I,Qa=new I,Ki=new I,uu=new I,ec=new I,fu=new I;class ho{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ei)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ei.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ei.copy(this.origin).addScaledVector(this.direction,t),Ei.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){hu.copy(e).add(t).multiplyScalar(.5),Qa.copy(t).sub(e).normalize(),Ki.copy(this.origin).sub(hu);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Qa),a=Ki.dot(this.direction),c=-Ki.dot(Qa),l=Ki.lengthSq(),h=Math.abs(1-o*o);let u,f,d,p;if(h>0)if(u=o*c-a,f=o*a-c,p=r*h,u>=0)if(f>=-p)if(f<=p){const x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=p?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(hu).addScaledVector(Qa,f),d}intersectSphere(e,t){Ei.subVectors(e.center,this.origin);const n=Ei.dot(this.direction),i=Ei.dot(Ei)-n*n,r=e.radius*e.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,i=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,i=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Ei)!==null}intersectTriangle(e,t,n,i,r){uu.subVectors(t,e),ec.subVectors(n,e),fu.crossVectors(uu,ec);let o=this.direction.dot(fu),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ki.subVectors(this.origin,e);const c=a*this.direction.dot(ec.crossVectors(Ki,ec));if(c<0)return null;const l=a*this.direction.dot(uu.cross(Ki));if(l<0||c+l>o)return null;const h=-a*Ki.dot(fu);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ae{constructor(e,t,n,i,r,o,a,c,l,h,u,f,d,p,x,m){Ae.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,h,u,f,d,p,x,m)}set(e,t,n,i,r,o,a,c,l,h,u,f,d,p,x,m){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ae().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/mr.setFromMatrixColumn(e,0).length(),r=1/mr.setFromMatrixColumn(e,1).length(),o=1/mr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const f=o*h,d=o*u,p=a*h,x=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+p*l,t[5]=f-x*l,t[9]=-a*c,t[2]=x-f*l,t[6]=p+d*l,t[10]=o*c}else if(e.order==="YXZ"){const f=c*h,d=c*u,p=l*h,x=l*u;t[0]=f+x*a,t[4]=p*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-p,t[6]=x+f*a,t[10]=o*c}else if(e.order==="ZXY"){const f=c*h,d=c*u,p=l*h,x=l*u;t[0]=f-x*a,t[4]=-o*u,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const f=o*h,d=o*u,p=a*h,x=a*u;t[0]=c*h,t[4]=p*l-d,t[8]=f*l+x,t[1]=c*u,t[5]=x*l+f,t[9]=d*l-p,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const f=o*c,d=o*l,p=a*c,x=a*l;t[0]=c*h,t[4]=x-f*u,t[8]=p*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+p,t[10]=f-x*u}else if(e.order==="XZY"){const f=o*c,d=o*l,p=a*c,x=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+x,t[5]=o*h,t[9]=d*u-p,t[2]=p*u-d,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ty,e,Ey)}lookAt(e,t,n){const i=this.elements;return Sn.subVectors(e,t),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),Zi.crossVectors(n,Sn),Zi.lengthSq()===0&&(Math.abs(n.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),Zi.crossVectors(n,Sn)),Zi.normalize(),tc.crossVectors(Sn,Zi),i[0]=Zi.x,i[4]=tc.x,i[8]=Sn.x,i[1]=Zi.y,i[5]=tc.y,i[9]=Sn.y,i[2]=Zi.z,i[6]=tc.z,i[10]=Sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],x=n[6],m=n[10],g=n[14],_=n[3],v=n[7],y=n[11],w=n[15],S=i[0],A=i[4],T=i[8],M=i[12],b=i[1],C=i[5],U=i[9],D=i[13],F=i[2],O=i[6],z=i[10],B=i[14],N=i[3],W=i[7],K=i[11],Q=i[15];return r[0]=o*S+a*b+c*F+l*N,r[4]=o*A+a*C+c*O+l*W,r[8]=o*T+a*U+c*z+l*K,r[12]=o*M+a*D+c*B+l*Q,r[1]=h*S+u*b+f*F+d*N,r[5]=h*A+u*C+f*O+d*W,r[9]=h*T+u*U+f*z+d*K,r[13]=h*M+u*D+f*B+d*Q,r[2]=p*S+x*b+m*F+g*N,r[6]=p*A+x*C+m*O+g*W,r[10]=p*T+x*U+m*z+g*K,r[14]=p*M+x*D+m*B+g*Q,r[3]=_*S+v*b+y*F+w*N,r[7]=_*A+v*C+y*O+w*W,r[11]=_*T+v*U+y*z+w*K,r[15]=_*M+v*D+y*B+w*Q,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],p=e[3],x=e[7],m=e[11],g=e[15];return p*(+r*c*u-i*l*u-r*a*f+n*l*f+i*a*d-n*c*d)+x*(+t*c*d-t*l*f+r*o*f-i*o*d+i*l*h-r*c*h)+m*(+t*l*u-t*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+g*(-i*a*h-t*c*u+t*a*f+i*o*u-n*o*f+n*c*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],p=e[12],x=e[13],m=e[14],g=e[15],_=u*m*l-x*f*l+x*c*d-a*m*d-u*c*g+a*f*g,v=p*f*l-h*m*l-p*c*d+o*m*d+h*c*g-o*f*g,y=h*x*l-p*u*l+p*a*d-o*x*d-h*a*g+o*u*g,w=p*u*c-h*x*c-p*a*f+o*x*f+h*a*m-o*u*m,S=t*_+n*v+i*y+r*w;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/S;return e[0]=_*A,e[1]=(x*f*r-u*m*r-x*i*d+n*m*d+u*i*g-n*f*g)*A,e[2]=(a*m*r-x*c*r+x*i*l-n*m*l-a*i*g+n*c*g)*A,e[3]=(u*c*r-a*f*r-u*i*l+n*f*l+a*i*d-n*c*d)*A,e[4]=v*A,e[5]=(h*m*r-p*f*r+p*i*d-t*m*d-h*i*g+t*f*g)*A,e[6]=(p*c*r-o*m*r-p*i*l+t*m*l+o*i*g-t*c*g)*A,e[7]=(o*f*r-h*c*r+h*i*l-t*f*l-o*i*d+t*c*d)*A,e[8]=y*A,e[9]=(p*u*r-h*x*r-p*n*d+t*x*d+h*n*g-t*u*g)*A,e[10]=(o*x*r-p*a*r+p*n*l-t*x*l-o*n*g+t*a*g)*A,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*d-t*a*d)*A,e[12]=w*A,e[13]=(h*x*i-p*u*i+p*n*f-t*x*f-h*n*m+t*u*m)*A,e[14]=(p*a*i-o*x*i-p*n*c+t*x*c+o*n*m-t*a*m)*A,e[15]=(o*u*i-h*a*i+h*n*c-t*u*c-o*n*f+t*a*f)*A,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,p=r*u,x=o*h,m=o*u,g=a*u,_=c*l,v=c*h,y=c*u,w=n.x,S=n.y,A=n.z;return i[0]=(1-(x+g))*w,i[1]=(d+y)*w,i[2]=(p-v)*w,i[3]=0,i[4]=(d-y)*S,i[5]=(1-(f+g))*S,i[6]=(m+_)*S,i[7]=0,i[8]=(p+v)*A,i[9]=(m-_)*A,i[10]=(1-(f+x))*A,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=mr.set(i[0],i[1],i[2]).length();const o=mr.set(i[4],i[5],i[6]).length(),a=mr.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Kn.copy(this);const l=1/r,h=1/o,u=1/a;return Kn.elements[0]*=l,Kn.elements[1]*=l,Kn.elements[2]*=l,Kn.elements[4]*=h,Kn.elements[5]*=h,Kn.elements[6]*=h,Kn.elements[8]*=u,Kn.elements[9]*=u,Kn.elements[10]*=u,t.setFromRotationMatrix(Kn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=fi){const c=this.elements,l=2*r/(t-e),h=2*r/(n-i),u=(t+e)/(t-e),f=(n+i)/(n-i);let d,p;if(a===fi)d=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===ga)d=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=fi){const c=this.elements,l=1/(t-e),h=1/(n-i),u=1/(o-r),f=(t+e)*l,d=(n+i)*h;let p,x;if(a===fi)p=(o+r)*u,x=-2*u;else if(a===ga)p=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=x,c[14]=-p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const mr=new I,Kn=new Ae,Ty=new I(0,0,0),Ey=new I(1,1,1),Zi=new I,tc=new I,Sn=new I,ap=new Ae,cp=new yt;class sn{constructor(e=0,t=0,n=0,i=sn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(Ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ct(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ct(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ct(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ct(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ap.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ap,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return cp.setFromEuler(this),this.setFromQuaternion(cp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}sn.DEFAULT_ORDER="XYZ";class Rh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Cy=0;const lp=new I,gr=new yt,Ci=new Ae,nc=new I,Mo=new I,Ry=new I,Iy=new yt,hp=new I(1,0,0),up=new I(0,1,0),fp=new I(0,0,1),dp={type:"added"},Py={type:"removed"},xr={type:"childadded",child:null},du={type:"childremoved",child:null};class rt extends Mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cy++}),this.uuid=Ln(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=rt.DEFAULT_UP.clone();const e=new I,t=new sn,n=new yt,i=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ae},normalMatrix:{value:new qe}}),this.matrix=new Ae,this.matrixWorld=new Ae,this.matrixAutoUpdate=rt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Rh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return gr.setFromAxisAngle(e,t),this.quaternion.multiply(gr),this}rotateOnWorldAxis(e,t){return gr.setFromAxisAngle(e,t),this.quaternion.premultiply(gr),this}rotateX(e){return this.rotateOnAxis(hp,e)}rotateY(e){return this.rotateOnAxis(up,e)}rotateZ(e){return this.rotateOnAxis(fp,e)}translateOnAxis(e,t){return lp.copy(e).applyQuaternion(this.quaternion),this.position.add(lp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(hp,e)}translateY(e){return this.translateOnAxis(up,e)}translateZ(e){return this.translateOnAxis(fp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ci.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?nc.copy(e):nc.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Mo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ci.lookAt(Mo,nc,this.up):Ci.lookAt(nc,Mo,this.up),this.quaternion.setFromRotationMatrix(Ci),i&&(Ci.extractRotation(i.matrixWorld),gr.setFromRotationMatrix(Ci),this.quaternion.premultiply(gr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(dp),xr.child=e,this.dispatchEvent(xr),xr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Py),du.child=e,this.dispatchEvent(du),du.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ci.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ci.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ci),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(dp),xr.child=e,this.dispatchEvent(xr),xr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mo,e,Ry),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mo,Iy,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}rt.DEFAULT_UP=new I(0,1,0);rt.DEFAULT_MATRIX_AUTO_UPDATE=!0;rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Zn=new I,Ri=new I,pu=new I,Ii=new I,vr=new I,yr=new I,pp=new I,mu=new I,gu=new I,xu=new I,vu=new Je,yu=new Je,_u=new Je;class bn{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Zn.subVectors(e,t),i.cross(Zn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Zn.subVectors(i,t),Ri.subVectors(n,t),pu.subVectors(e,t);const o=Zn.dot(Zn),a=Zn.dot(Ri),c=Zn.dot(pu),l=Ri.dot(Ri),h=Ri.dot(pu),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(l*c-a*h)*f,p=(o*h-a*c)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Ii)===null?!1:Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,Ii)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ii.x),c.addScaledVector(o,Ii.y),c.addScaledVector(a,Ii.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return vu.setScalar(0),yu.setScalar(0),_u.setScalar(0),vu.fromBufferAttribute(e,t),yu.fromBufferAttribute(e,n),_u.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(vu,r.x),o.addScaledVector(yu,r.y),o.addScaledVector(_u,r.z),o}static isFrontFacing(e,t,n,i){return Zn.subVectors(n,t),Ri.subVectors(e,t),Zn.cross(Ri).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zn.subVectors(this.c,this.b),Ri.subVectors(this.a,this.b),Zn.cross(Ri).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return bn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return bn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return bn.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return bn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return bn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let o,a;vr.subVectors(i,n),yr.subVectors(r,n),mu.subVectors(e,n);const c=vr.dot(mu),l=yr.dot(mu);if(c<=0&&l<=0)return t.copy(n);gu.subVectors(e,i);const h=vr.dot(gu),u=yr.dot(gu);if(h>=0&&u<=h)return t.copy(i);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(vr,o);xu.subVectors(e,r);const d=vr.dot(xu),p=yr.dot(xu);if(p>=0&&d<=p)return t.copy(r);const x=d*l-c*p;if(x<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(n).addScaledVector(yr,a);const m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return pp.subVectors(r,i),a=(u-h)/(u-h+(d-p)),t.copy(i).addScaledVector(pp,a);const g=1/(m+x+f);return o=x*g,a=f*g,t.copy(n).addScaledVector(vr,o).addScaledVector(yr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Sg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ji={h:0,s:0,l:0},ic={h:0,s:0,l:0};function Mu(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class pe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,et.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=et.workingColorSpace){return this.r=e,this.g=t,this.b=n,et.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=et.workingColorSpace){if(e=ad(e,1),t=Ct(t,0,1),n=Ct(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Mu(o,r,e+1/3),this.g=Mu(o,r,e),this.b=Mu(o,r,e-1/3)}return et.toWorkingColorSpace(this,i),this}setStyle(e,t=Ft){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ft){const n=Sg[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Bi(e.r),this.g=Bi(e.g),this.b=Bi(e.b),this}copyLinearToSRGB(e){return this.r=qr(e.r),this.g=qr(e.g),this.b=qr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ft){return et.fromWorkingColorSpace(Jt.copy(this),e),Math.round(Ct(Jt.r*255,0,255))*65536+Math.round(Ct(Jt.g*255,0,255))*256+Math.round(Ct(Jt.b*255,0,255))}getHexString(e=Ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.fromWorkingColorSpace(Jt.copy(this),t);const n=Jt.r,i=Jt.g,r=Jt.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=et.workingColorSpace){return et.fromWorkingColorSpace(Jt.copy(this),t),e.r=Jt.r,e.g=Jt.g,e.b=Jt.b,e}getStyle(e=Ft){et.fromWorkingColorSpace(Jt.copy(this),e);const t=Jt.r,n=Jt.g,i=Jt.b;return e!==Ft?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ji),this.setHSL(ji.h+e,ji.s+t,ji.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ji),e.getHSL(ic);const n=sa(ji.h,ic.h,t),i=sa(ji.s,ic.s,t),r=sa(ji.l,ic.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Jt=new pe;pe.NAMES=Sg;let Ly=0;class Bt extends Mi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ly++}),this.uuid=Ln(),this.name="",this.blending=Ks,this.side=Gn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ua,this.blendDst=bl,this.blendEquation=ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pe(0,0,0),this.blendAlpha=0,this.depthFunc=Qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Us,this.stencilZFail=Us,this.stencilZPass=Us,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ks&&(n.blending=this.blending),this.side!==Gn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ua&&(n.blendSrc=this.blendSrc),this.blendDst!==bl&&(n.blendDst=this.blendDst),this.blendEquation!==ss&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Qs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Sf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Us&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Us&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Us&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(t){const r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Yt extends Bt{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=Ua,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ui=Dy();function Dy(){const s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let c=0;c<256;++c){const l=c-127;l<-27?(n[c]=0,n[c|256]=32768,i[c]=24,i[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,i[c]=-l-1,i[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,i[c]=13,i[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,i[c]=24,i[c|256]=24):(n[c]=31744,n[c|256]=64512,i[c]=13,i[c|256]=13)}const r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;!(l&8388608);)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:o,offsetTable:a}}function yn(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=Ct(s,-65504,65504),Ui.floatView[0]=s;const e=Ui.uint32View[0],t=e>>23&511;return Ui.baseTable[t]+((e&8388607)>>Ui.shiftTable[t])}function Wo(s){const e=s>>10;return Ui.uint32View[0]=Ui.mantissaTable[Ui.offsetTable[e]+(s&1023)]+Ui.exponentTable[e],Ui.floatView[0]}const Uy={toHalfFloat:yn,fromHalfFloat:Wo},Lt=new I,sc=new ie;class Pe{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ma,this.updateRanges=[],this.gpuType=fn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)sc.fromBufferAttribute(this,t),sc.applyMatrix3(e),this.setXY(t,sc.x,sc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix3(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix4(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyNormalMatrix(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.transformDirection(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=un(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=$e(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=un(t,this.array)),t}setX(e,t){return this.normalized&&(t=$e(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=un(t,this.array)),t}setY(e,t){return this.normalized&&(t=$e(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=un(t,this.array)),t}setZ(e,t){return this.normalized&&(t=$e(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=un(t,this.array)),t}setW(e,t){return this.normalized&&(t=$e(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=$e(t,this.array),n=$e(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=$e(t,this.array),n=$e(n,this.array),i=$e(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=$e(t,this.array),n=$e(n,this.array),i=$e(i,this.array),r=$e(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ma&&(e.usage=this.usage),e}}class Ny extends Pe{constructor(e,t,n){super(new Int8Array(e),t,n)}}class Fy extends Pe{constructor(e,t,n){super(new Uint8Array(e),t,n)}}class zy extends Pe{constructor(e,t,n){super(new Uint8ClampedArray(e),t,n)}}class Oy extends Pe{constructor(e,t,n){super(new Int16Array(e),t,n)}}class ld extends Pe{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class By extends Pe{constructor(e,t,n){super(new Int32Array(e),t,n)}}class hd extends Pe{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class ky extends Pe{constructor(e,t,n){super(new Uint16Array(e),t,n),this.isFloat16BufferAttribute=!0}getX(e){let t=Wo(this.array[e*this.itemSize]);return this.normalized&&(t=un(t,this.array)),t}setX(e,t){return this.normalized&&(t=$e(t,this.array)),this.array[e*this.itemSize]=yn(t),this}getY(e){let t=Wo(this.array[e*this.itemSize+1]);return this.normalized&&(t=un(t,this.array)),t}setY(e,t){return this.normalized&&(t=$e(t,this.array)),this.array[e*this.itemSize+1]=yn(t),this}getZ(e){let t=Wo(this.array[e*this.itemSize+2]);return this.normalized&&(t=un(t,this.array)),t}setZ(e,t){return this.normalized&&(t=$e(t,this.array)),this.array[e*this.itemSize+2]=yn(t),this}getW(e){let t=Wo(this.array[e*this.itemSize+3]);return this.normalized&&(t=un(t,this.array)),t}setW(e,t){return this.normalized&&(t=$e(t,this.array)),this.array[e*this.itemSize+3]=yn(t),this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=$e(t,this.array),n=$e(n,this.array)),this.array[e+0]=yn(t),this.array[e+1]=yn(n),this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=$e(t,this.array),n=$e(n,this.array),i=$e(i,this.array)),this.array[e+0]=yn(t),this.array[e+1]=yn(n),this.array[e+2]=yn(i),this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=$e(t,this.array),n=$e(n,this.array),i=$e(i,this.array),r=$e(r,this.array)),this.array[e+0]=yn(t),this.array[e+1]=yn(n),this.array[e+2]=yn(i),this.array[e+3]=yn(r),this}}class Ce extends Pe{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Vy=0;const Nn=new Ae,bu=new rt,_r=new I,An=new $t,bo=new $t,Ht=new I;class Ve extends Mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vy++}),this.uuid=Ln(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(_g(e)?hd:ld)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Nn.makeRotationFromQuaternion(e),this.applyMatrix4(Nn),this}rotateX(e){return Nn.makeRotationX(e),this.applyMatrix4(Nn),this}rotateY(e){return Nn.makeRotationY(e),this.applyMatrix4(Nn),this}rotateZ(e){return Nn.makeRotationZ(e),this.applyMatrix4(Nn),this}translate(e,t,n){return Nn.makeTranslation(e,t,n),this.applyMatrix4(Nn),this}scale(e,t,n){return Nn.makeScale(e,t,n),this.applyMatrix4(Nn),this}lookAt(e){return bu.lookAt(e),bu.updateMatrix(),this.applyMatrix4(bu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_r).negate(),this.translate(_r.x,_r.y,_r.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ce(n,3))}else{for(let n=0,i=t.count;n<i;n++){const r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $t);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];An.setFromBufferAttribute(r),this.morphTargetsRelative?(Ht.addVectors(this.boundingBox.min,An.min),this.boundingBox.expandByPoint(Ht),Ht.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(Ht)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ot);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){const n=this.boundingSphere.center;if(An.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];bo.setFromBufferAttribute(a),this.morphTargetsRelative?(Ht.addVectors(An.min,bo.min),An.expandByPoint(Ht),Ht.addVectors(An.max,bo.max),An.expandByPoint(Ht)):(An.expandByPoint(bo.min),An.expandByPoint(bo.max))}An.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Ht.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Ht));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ht.fromBufferAttribute(a,l),c&&(_r.fromBufferAttribute(e,l),Ht.add(_r)),i=Math.max(i,n.distanceToSquared(Ht))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Pe(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let T=0;T<n.count;T++)a[T]=new I,c[T]=new I;const l=new I,h=new I,u=new I,f=new ie,d=new ie,p=new ie,x=new I,m=new I;function g(T,M,b){l.fromBufferAttribute(n,T),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,b),f.fromBufferAttribute(r,T),d.fromBufferAttribute(r,M),p.fromBufferAttribute(r,b),h.sub(l),u.sub(l),d.sub(f),p.sub(f);const C=1/(d.x*p.y-p.x*d.y);isFinite(C)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(C),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(C),a[T].add(x),a[M].add(x),a[b].add(x),c[T].add(m),c[M].add(m),c[b].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let T=0,M=_.length;T<M;++T){const b=_[T],C=b.start,U=b.count;for(let D=C,F=C+U;D<F;D+=3)g(e.getX(D+0),e.getX(D+1),e.getX(D+2))}const v=new I,y=new I,w=new I,S=new I;function A(T){w.fromBufferAttribute(i,T),S.copy(w);const M=a[T];v.copy(M),v.sub(w.multiplyScalar(w.dot(M))).normalize(),y.crossVectors(S,M);const C=y.dot(c[T])<0?-1:1;o.setXYZW(T,v.x,v.y,v.z,C)}for(let T=0,M=_.length;T<M;++T){const b=_[T],C=b.start,U=b.count;for(let D=C,F=C+U;D<F;D+=3)A(e.getX(D+0)),A(e.getX(D+1)),A(e.getX(D+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Pe(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const i=new I,r=new I,o=new I,a=new I,c=new I,l=new I,h=new I,u=new I;if(e)for(let f=0,d=e.count;f<d;f+=3){const p=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);i.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ht.fromBufferAttribute(e,t),Ht.normalize(),e.setXYZ(t,Ht.x,Ht.y,Ht.z)}toNonIndexed(){function e(a,c){const l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h);let d=0,p=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let g=0;g<h;g++)f[p++]=l[d++]}return new Pe(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ve,n=this.index.array,i=this.attributes;for(const a in i){const c=i[a],l=e(c,n);t.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){const f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(i[c]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(t))}const r=e.morphAttributes;for(const l in r){const h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const mp=new Ae,Ms=new ho,rc=new Ot,gp=new I,oc=new I,ac=new I,cc=new I,wu=new I,lc=new I,xp=new I,hc=new I;class st extends rt{constructor(e=new Ve,t=new Yt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(r&&a){lc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],u=r[c];h!==0&&(wu.fromBufferAttribute(u,e),o?lc.addScaledVector(wu,h):lc.addScaledVector(wu.sub(t),h))}t.add(lc)}return t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),rc.copy(n.boundingSphere),rc.applyMatrix4(r),Ms.copy(e.ray).recast(e.near),!(rc.containsPoint(Ms.origin)===!1&&(Ms.intersectSphere(rc,gp)===null||Ms.origin.distanceToSquared(gp)>(e.far-e.near)**2))&&(mp.copy(r).invert(),Ms.copy(e.ray).applyMatrix4(mp),!(n.boundingBox!==null&&Ms.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ms)))}_computeIntersections(e,t,n){let i;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){const m=f[p],g=o[m.materialIndex],_=Math.max(m.start,d.start),v=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=_,w=v;y<w;y+=3){const S=a.getX(y),A=a.getX(y+1),T=a.getX(y+2);i=uc(this,g,e,n,l,h,u,S,A,T),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){const _=a.getX(m),v=a.getX(m+1),y=a.getX(m+2);i=uc(this,o,e,n,l,h,u,_,v,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){const m=f[p],g=o[m.materialIndex],_=Math.max(m.start,d.start),v=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let y=_,w=v;y<w;y+=3){const S=y,A=y+1,T=y+2;i=uc(this,g,e,n,l,h,u,S,A,T),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const p=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){const _=m,v=m+1,y=m+2;i=uc(this,o,e,n,l,h,u,_,v,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}}function Hy(s,e,t,n,i,r,o,a){let c;if(e.side===nn?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===Gn,a),c===null)return null;hc.copy(a),hc.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(hc);return l<t.near||l>t.far?null:{distance:l,point:hc.clone(),object:s}}function uc(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,oc),s.getVertexPosition(c,ac),s.getVertexPosition(l,cc);const h=Hy(s,e,t,n,oc,ac,cc,xp);if(h){const u=new I;bn.getBarycoord(xp,oc,ac,cc,u),i&&(h.uv=bn.getInterpolatedAttribute(i,a,c,l,u,new ie)),r&&(h.uv1=bn.getInterpolatedAttribute(r,a,c,l,u,new ie)),o&&(h.normal=bn.getInterpolatedAttribute(o,a,c,l,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new I,materialIndex:0};bn.getNormal(oc,ac,cc,f.normal),h.face=f,h.barycoord=u}return h}class bi extends Ve{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],u=[];let f=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,i,o,2),p("x","z","y",1,-1,e,n,-t,i,o,3),p("x","y","z",1,-1,e,t,n,i,r,4),p("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Ce(l,3)),this.setAttribute("normal",new Ce(h,3)),this.setAttribute("uv",new Ce(u,2));function p(x,m,g,_,v,y,w,S,A,T,M){const b=y/A,C=w/T,U=y/2,D=w/2,F=S/2,O=A+1,z=T+1;let B=0,N=0;const W=new I;for(let K=0;K<z;K++){const Q=K*C-D;for(let le=0;le<O;le++){const ge=le*b-U;W[x]=ge*_,W[m]=Q*v,W[g]=F,l.push(W.x,W.y,W.z),W[x]=0,W[m]=0,W[g]=S>0?1:-1,h.push(W.x,W.y,W.z),u.push(le/A),u.push(1-K/T),B+=1}}for(let K=0;K<T;K++)for(let Q=0;Q<A;Q++){const le=f+Q+O*K,ge=f+Q+O*(K+1),X=f+(Q+1)+O*(K+1),ee=f+(Q+1)+O*K;c.push(le,ge,ee),c.push(ge,X,ee),N+=6}a.addGroup(d,N,M),d+=N,f+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ao(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function cn(s){const e={};for(let t=0;t<s.length;t++){const n=ao(s[t]);for(const i in n)e[i]=n[i]}return e}function Gy(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Ag(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:et.workingColorSpace}const Tg={clone:ao,merge:cn};var Wy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class _t extends Bt{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wy,this.fragmentShader=Xy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ao(e.uniforms),this.uniformsGroups=Gy(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class ar extends rt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ae,this.projectionMatrix=new Ae,this.projectionMatrixInverse=new Ae,this.coordinateSystem=fi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ji=new I,vp=new ie,yp=new ie;class Nt extends ar{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ro*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(js*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ro*2*Math.atan(Math.tan(js*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ji.x,Ji.y).multiplyScalar(-e/Ji.z),Ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ji.x,Ji.y).multiplyScalar(-e/Ji.z)}getViewSize(e,t){return this.getViewBounds(e,vp,yp),t.subVectors(yp,vp)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(js*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Mr=-90,br=1;class Eg extends rt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Nt(Mr,br,e,t);i.layers=this.layers,this.add(i);const r=new Nt(Mr,br,e,t);r.layers=this.layers,this.add(r);const o=new Nt(Mr,br,e,t);o.layers=this.layers,this.add(o);const a=new Nt(Mr,br,e,t);a.layers=this.layers,this.add(a);const c=new Nt(Mr,br,e,t);c.layers=this.layers,this.add(c);const l=new Nt(Mr,br,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(const l of t)this.remove(l);if(e===fi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ga)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Oa extends wt{constructor(e,t,n,i,r,o,a,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:Hi,super(e,t,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Cg extends dn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Oa(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:bt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new bi(5,5,5),r=new _t({name:"CubemapFromEquirect",uniforms:ao(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:mi});r.uniforms.tEquirect.value=t;const o=new st(i,r),a=t.minFilter;return t.minFilter===Rn&&(t.minFilter=bt),new Eg(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}}const Su=new I,qy=new I,Yy=new qe;class is{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=Su.subVectors(n,t).cross(qy.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Su),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Yy.getNormalMatrix(e),i=this.coplanarPoint(Su).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const bs=new Ot,fc=new I;class uo{constructor(e=new is,t=new is,n=new is,i=new is,r=new is,o=new is){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=fi){const n=this.planes,i=e.elements,r=i[0],o=i[1],a=i[2],c=i[3],l=i[4],h=i[5],u=i[6],f=i[7],d=i[8],p=i[9],x=i[10],m=i[11],g=i[12],_=i[13],v=i[14],y=i[15];if(n[0].setComponents(c-r,f-l,m-d,y-g).normalize(),n[1].setComponents(c+r,f+l,m+d,y+g).normalize(),n[2].setComponents(c+o,f+h,m+p,y+_).normalize(),n[3].setComponents(c-o,f-h,m-p,y-_).normalize(),n[4].setComponents(c-a,f-u,m-x,y-v).normalize(),t===fi)n[5].setComponents(c+a,f+u,m+x,y+v).normalize();else if(t===ga)n[5].setComponents(a,u,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),bs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),bs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(bs)}intersectsSprite(e){return bs.center.set(0,0,0),bs.radius=.7071067811865476,bs.applyMatrix4(e.matrixWorld),this.intersectsSphere(bs)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(fc.x=i.normal.x>0?e.max.x:e.min.x,fc.y=i.normal.y>0?e.max.y:e.min.y,fc.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(fc)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Rg(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function $y(s){const e=new WeakMap;function t(a,c){const l=a.array,h=a.usage,u=l.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=s.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=s.SHORT;else if(l instanceof Uint32Array)d=s.UNSIGNED_INT;else if(l instanceof Int32Array)d=s.INT;else if(l instanceof Int8Array)d=s.BYTE;else if(l instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const h=c.array,u=c.updateRanges;if(s.bindBuffer(l,a),u.length===0)s.bufferSubData(l,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){const p=u[f],x=u[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){const x=u[d];s.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}class si extends Ve{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=e/a,f=t/c,d=[],p=[],x=[],m=[];for(let g=0;g<h;g++){const _=g*f-o;for(let v=0;v<l;v++){const y=v*u-r;p.push(y,-_,0),x.push(0,0,1),m.push(v/a),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let _=0;_<a;_++){const v=_+l*g,y=_+l*(g+1),w=_+1+l*(g+1),S=_+1+l*g;d.push(v,y,S),d.push(y,w,S)}this.setIndex(d),this.setAttribute("position",new Ce(p,3)),this.setAttribute("normal",new Ce(x,3)),this.setAttribute("uv",new Ce(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new si(e.width,e.height,e.widthSegments,e.heightSegments)}}var Ky=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zy=`#ifdef USE_ALPHAHASH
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
#endif`,jy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,e_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,t_=`#ifdef USE_AOMAP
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
#endif`,n_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,i_=`#ifdef USE_BATCHING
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
#endif`,s_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,r_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,o_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,a_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,c_=`#ifdef USE_IRIDESCENCE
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
#endif`,l_=`#ifdef USE_BUMPMAP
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
#endif`,h_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,u_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,f_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,d_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,p_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,m_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,g_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,x_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,v_=`#define PI 3.141592653589793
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
} // validated`,y_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,__=`vec3 transformedNormal = objectNormal;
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
#endif`,M_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,b_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,w_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,S_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,A_="gl_FragColor = linearToOutputTexel( gl_FragColor );",T_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,E_=`#ifdef USE_ENVMAP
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
#endif`,C_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,R_=`#ifdef USE_ENVMAP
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
#endif`,I_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,P_=`#ifdef USE_ENVMAP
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
#endif`,L_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,D_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,U_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,N_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,F_=`#ifdef USE_GRADIENTMAP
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
}`,z_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,O_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,B_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,k_=`uniform bool receiveShadow;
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
#endif`,V_=`#ifdef USE_ENVMAP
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
#endif`,H_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,G_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,W_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,X_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,q_=`PhysicalMaterial material;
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
#endif`,Y_=`struct PhysicalMaterial {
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
}`,$_=`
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
#endif`,K_=`#if defined( RE_IndirectDiffuse )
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
#endif`,Z_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,j_=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,J_=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Q_=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,t1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,n1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,i1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,s1=`#if defined( USE_POINTS_UV )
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
#endif`,r1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,o1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,a1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,c1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,l1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,h1=`#ifdef USE_MORPHTARGETS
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
#endif`,u1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,f1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,d1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,p1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,m1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,x1=`#ifdef USE_NORMALMAP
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
#endif`,v1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,y1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,M1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,b1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,w1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,S1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,A1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,T1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,E1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,C1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,R1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,I1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,P1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,L1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,D1=`float getShadowMask() {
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
}`,U1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,N1=`#ifdef USE_SKINNING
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
#endif`,F1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,z1=`#ifdef USE_SKINNING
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
#endif`,O1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,B1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,k1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,V1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,H1=`#ifdef USE_TRANSMISSION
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
#endif`,G1=`#ifdef USE_TRANSMISSION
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
#endif`,W1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const $1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,K1=`uniform sampler2D t2D;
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
}`,Z1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,j1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,J1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Q1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eM=`#include <common>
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
}`,tM=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,nM=`#define DISTANCE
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
}`,iM=`#define DISTANCE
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
}`,sM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,oM=`uniform float scale;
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
}`,aM=`uniform vec3 diffuse;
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
}`,cM=`#include <common>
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
}`,lM=`uniform vec3 diffuse;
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
}`,hM=`#define LAMBERT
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
}`,uM=`#define LAMBERT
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
}`,fM=`#define MATCAP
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
}`,dM=`#define MATCAP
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
}`,pM=`#define NORMAL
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
}`,mM=`#define NORMAL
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
}`,gM=`#define PHONG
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
}`,xM=`#define PHONG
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
}`,vM=`#define STANDARD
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
}`,yM=`#define STANDARD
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
}`,_M=`#define TOON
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
}`,MM=`#define TOON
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
}`,bM=`uniform float size;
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
}`,wM=`uniform vec3 diffuse;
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
}`,SM=`#include <common>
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
}`,AM=`uniform vec3 color;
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
}`,TM=`uniform float rotation;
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
}`,EM=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:Ky,alphahash_pars_fragment:Zy,alphamap_fragment:jy,alphamap_pars_fragment:Jy,alphatest_fragment:Qy,alphatest_pars_fragment:e_,aomap_fragment:t_,aomap_pars_fragment:n_,batching_pars_vertex:i_,batching_vertex:s_,begin_vertex:r_,beginnormal_vertex:o_,bsdfs:a_,iridescence_fragment:c_,bumpmap_pars_fragment:l_,clipping_planes_fragment:h_,clipping_planes_pars_fragment:u_,clipping_planes_pars_vertex:f_,clipping_planes_vertex:d_,color_fragment:p_,color_pars_fragment:m_,color_pars_vertex:g_,color_vertex:x_,common:v_,cube_uv_reflection_fragment:y_,defaultnormal_vertex:__,displacementmap_pars_vertex:M_,displacementmap_vertex:b_,emissivemap_fragment:w_,emissivemap_pars_fragment:S_,colorspace_fragment:A_,colorspace_pars_fragment:T_,envmap_fragment:E_,envmap_common_pars_fragment:C_,envmap_pars_fragment:R_,envmap_pars_vertex:I_,envmap_physical_pars_fragment:V_,envmap_vertex:P_,fog_vertex:L_,fog_pars_vertex:D_,fog_fragment:U_,fog_pars_fragment:N_,gradientmap_pars_fragment:F_,lightmap_pars_fragment:z_,lights_lambert_fragment:O_,lights_lambert_pars_fragment:B_,lights_pars_begin:k_,lights_toon_fragment:H_,lights_toon_pars_fragment:G_,lights_phong_fragment:W_,lights_phong_pars_fragment:X_,lights_physical_fragment:q_,lights_physical_pars_fragment:Y_,lights_fragment_begin:$_,lights_fragment_maps:K_,lights_fragment_end:Z_,logdepthbuf_fragment:j_,logdepthbuf_pars_fragment:J_,logdepthbuf_pars_vertex:Q_,logdepthbuf_vertex:e1,map_fragment:t1,map_pars_fragment:n1,map_particle_fragment:i1,map_particle_pars_fragment:s1,metalnessmap_fragment:r1,metalnessmap_pars_fragment:o1,morphinstance_vertex:a1,morphcolor_vertex:c1,morphnormal_vertex:l1,morphtarget_pars_vertex:h1,morphtarget_vertex:u1,normal_fragment_begin:f1,normal_fragment_maps:d1,normal_pars_fragment:p1,normal_pars_vertex:m1,normal_vertex:g1,normalmap_pars_fragment:x1,clearcoat_normal_fragment_begin:v1,clearcoat_normal_fragment_maps:y1,clearcoat_pars_fragment:_1,iridescence_pars_fragment:M1,opaque_fragment:b1,packing:w1,premultiplied_alpha_fragment:S1,project_vertex:A1,dithering_fragment:T1,dithering_pars_fragment:E1,roughnessmap_fragment:C1,roughnessmap_pars_fragment:R1,shadowmap_pars_fragment:I1,shadowmap_pars_vertex:P1,shadowmap_vertex:L1,shadowmask_pars_fragment:D1,skinbase_vertex:U1,skinning_pars_vertex:N1,skinning_vertex:F1,skinnormal_vertex:z1,specularmap_fragment:O1,specularmap_pars_fragment:B1,tonemapping_fragment:k1,tonemapping_pars_fragment:V1,transmission_fragment:H1,transmission_pars_fragment:G1,uv_pars_fragment:W1,uv_pars_vertex:X1,uv_vertex:q1,worldpos_vertex:Y1,background_vert:$1,background_frag:K1,backgroundCube_vert:Z1,backgroundCube_frag:j1,cube_vert:J1,cube_frag:Q1,depth_vert:eM,depth_frag:tM,distanceRGBA_vert:nM,distanceRGBA_frag:iM,equirect_vert:sM,equirect_frag:rM,linedashed_vert:oM,linedashed_frag:aM,meshbasic_vert:cM,meshbasic_frag:lM,meshlambert_vert:hM,meshlambert_frag:uM,meshmatcap_vert:fM,meshmatcap_frag:dM,meshnormal_vert:pM,meshnormal_frag:mM,meshphong_vert:gM,meshphong_frag:xM,meshphysical_vert:vM,meshphysical_frag:yM,meshtoon_vert:_M,meshtoon_frag:MM,points_vert:bM,points_frag:wM,shadow_vert:SM,shadow_frag:AM,sprite_vert:TM,sprite_frag:EM},ve={common:{diffuse:{value:new pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new pe(16777215)},opacity:{value:1},center:{value:new ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},jn={basic:{uniforms:cn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:cn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new pe(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:cn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new pe(0)},specular:{value:new pe(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:cn([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:cn([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new pe(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:cn([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:cn([ve.points,ve.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:cn([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:cn([ve.common,ve.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:cn([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:cn([ve.sprite,ve.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:cn([ve.common,ve.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:cn([ve.lights,ve.fog,{color:{value:new pe(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};jn.physical={uniforms:cn([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new pe(0)},specularColor:{value:new pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};const dc={r:0,b:0,g:0},ws=new sn,CM=new Ae;function RM(s,e,t,n,i,r,o){const a=new pe(0);let c=r===!0?0:1,l,h,u=null,f=0,d=null;function p(_){let v=_.isScene===!0?_.background:null;return v&&v.isTexture&&(v=(_.backgroundBlurriness>0?t:e).get(v)),v}function x(_){let v=!1;const y=p(_);y===null?g(a,c):y&&y.isColor&&(g(y,1),v=!0);const w=s.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(_,v){const y=p(v);y&&(y.isCubeTexture||y.mapping===lo)?(h===void 0&&(h=new st(new bi(1,1,1),new _t({name:"BackgroundCubeMaterial",uniforms:ao(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,S,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),ws.copy(v.backgroundRotation),ws.x*=-1,ws.y*=-1,ws.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ws.y*=-1,ws.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(CM.makeRotationFromEuler(ws)),h.material.toneMapped=et.getTransfer(y.colorSpace)!==pt,(u!==y||f!==y.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=y,f=y.version,d=s.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new st(new si(2,2),new _t({name:"BackgroundMaterial",uniforms:ao(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=et.getTransfer(y.colorSpace)!==pt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,u=y,f=y.version,d=s.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function g(_,v){_.getRGB(dc,Ag(s)),n.buffers.color.setClear(dc.r,dc.g,dc.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(_,v=1){a.set(_),c=v,g(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,g(a,c)},render:x,addToRenderList:m}}function IM(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null);let r=i,o=!1;function a(b,C,U,D,F){let O=!1;const z=u(D,U,C);r!==z&&(r=z,l(r.object)),O=d(b,D,U,F),O&&p(b,D,U,F),F!==null&&e.update(F,s.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,y(b,C,U,D),F!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function c(){return s.createVertexArray()}function l(b){return s.bindVertexArray(b)}function h(b){return s.deleteVertexArray(b)}function u(b,C,U){const D=U.wireframe===!0;let F=n[b.id];F===void 0&&(F={},n[b.id]=F);let O=F[C.id];O===void 0&&(O={},F[C.id]=O);let z=O[D];return z===void 0&&(z=f(c()),O[D]=z),z}function f(b){const C=[],U=[],D=[];for(let F=0;F<t;F++)C[F]=0,U[F]=0,D[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:U,attributeDivisors:D,object:b,attributes:{},index:null}}function d(b,C,U,D){const F=r.attributes,O=C.attributes;let z=0;const B=U.getAttributes();for(const N in B)if(B[N].location>=0){const K=F[N];let Q=O[N];if(Q===void 0&&(N==="instanceMatrix"&&b.instanceMatrix&&(Q=b.instanceMatrix),N==="instanceColor"&&b.instanceColor&&(Q=b.instanceColor)),K===void 0||K.attribute!==Q||Q&&K.data!==Q.data)return!0;z++}return r.attributesNum!==z||r.index!==D}function p(b,C,U,D){const F={},O=C.attributes;let z=0;const B=U.getAttributes();for(const N in B)if(B[N].location>=0){let K=O[N];K===void 0&&(N==="instanceMatrix"&&b.instanceMatrix&&(K=b.instanceMatrix),N==="instanceColor"&&b.instanceColor&&(K=b.instanceColor));const Q={};Q.attribute=K,K&&K.data&&(Q.data=K.data),F[N]=Q,z++}r.attributes=F,r.attributesNum=z,r.index=D}function x(){const b=r.newAttributes;for(let C=0,U=b.length;C<U;C++)b[C]=0}function m(b){g(b,0)}function g(b,C){const U=r.newAttributes,D=r.enabledAttributes,F=r.attributeDivisors;U[b]=1,D[b]===0&&(s.enableVertexAttribArray(b),D[b]=1),F[b]!==C&&(s.vertexAttribDivisor(b,C),F[b]=C)}function _(){const b=r.newAttributes,C=r.enabledAttributes;for(let U=0,D=C.length;U<D;U++)C[U]!==b[U]&&(s.disableVertexAttribArray(U),C[U]=0)}function v(b,C,U,D,F,O,z){z===!0?s.vertexAttribIPointer(b,C,U,F,O):s.vertexAttribPointer(b,C,U,D,F,O)}function y(b,C,U,D){x();const F=D.attributes,O=U.getAttributes(),z=C.defaultAttributeValues;for(const B in O){const N=O[B];if(N.location>=0){let W=F[B];if(W===void 0&&(B==="instanceMatrix"&&b.instanceMatrix&&(W=b.instanceMatrix),B==="instanceColor"&&b.instanceColor&&(W=b.instanceColor)),W!==void 0){const K=W.normalized,Q=W.itemSize,le=e.get(W);if(le===void 0)continue;const ge=le.buffer,X=le.type,ee=le.bytesPerElement,ue=X===s.INT||X===s.UNSIGNED_INT||W.gpuType===Mh;if(W.isInterleavedBufferAttribute){const ae=W.data,Re=ae.stride,Ie=W.offset;if(ae.isInstancedInterleavedBuffer){for(let Ue=0;Ue<N.locationSize;Ue++)g(N.location+Ue,ae.meshPerAttribute);b.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Ue=0;Ue<N.locationSize;Ue++)m(N.location+Ue);s.bindBuffer(s.ARRAY_BUFFER,ge);for(let Ue=0;Ue<N.locationSize;Ue++)v(N.location+Ue,Q/N.locationSize,X,K,Re*ee,(Ie+Q/N.locationSize*Ue)*ee,ue)}else{if(W.isInstancedBufferAttribute){for(let ae=0;ae<N.locationSize;ae++)g(N.location+ae,W.meshPerAttribute);b.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let ae=0;ae<N.locationSize;ae++)m(N.location+ae);s.bindBuffer(s.ARRAY_BUFFER,ge);for(let ae=0;ae<N.locationSize;ae++)v(N.location+ae,Q/N.locationSize,X,K,Q*ee,Q/N.locationSize*ae*ee,ue)}}else if(z!==void 0){const K=z[B];if(K!==void 0)switch(K.length){case 2:s.vertexAttrib2fv(N.location,K);break;case 3:s.vertexAttrib3fv(N.location,K);break;case 4:s.vertexAttrib4fv(N.location,K);break;default:s.vertexAttrib1fv(N.location,K)}}}}_()}function w(){T();for(const b in n){const C=n[b];for(const U in C){const D=C[U];for(const F in D)h(D[F].object),delete D[F];delete C[U]}delete n[b]}}function S(b){if(n[b.id]===void 0)return;const C=n[b.id];for(const U in C){const D=C[U];for(const F in D)h(D[F].object),delete D[F];delete C[U]}delete n[b.id]}function A(b){for(const C in n){const U=n[C];if(U[b.id]===void 0)continue;const D=U[b.id];for(const F in D)h(D[F].object),delete D[F];delete U[b.id]}}function T(){M(),o=!0,r!==i&&(r=i,l(r.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:T,resetDefaultState:M,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function PM(s,e,t){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let p=0;p<u;p++)d+=h[p];t.update(d,n,1)}function c(l,h,u,f){if(u===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<l.length;p++)o(l[p],h[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let p=0;for(let x=0;x<u;x++)p+=h[x]*f[x];t.update(p,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function LM(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(A){return!(A!==qt&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const T=A===ds&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Wn&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==fn&&!T)}function c(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),v=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=p>0,S=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:w,maxSamples:S}}function DM(s){const e=this;let t=null,n=0,i=!1,r=!1;const o=new is,a=new qe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){const p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=s.get(u);if(!i||p===null||p.length===0||r&&!m)r?h(null):l();else{const _=r?0:n,v=_*4;let y=g.clippingState||null;c.value=y,y=h(p,f,v,d);for(let w=0;w!==v;++w)y[w]=t[w];g.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,p){const x=u!==null?u.length:0;let m=null;if(x!==0){if(m=c.value,p!==!0||m===null){const g=d+x*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let v=0,y=d;v!==x;++v,y+=4)o.copy(u[v]).applyMatrix4(_,a),o.normal.toArray(m,y),m[y+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function UM(s){let e=new WeakMap;function t(o,a){return a===fa?o.mapping=Hi:a===da&&(o.mapping=us),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===fa||a===da)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Cg(c.height);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}class fo extends ar{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Hr=4,_p=[.125,.215,.35,.446,.526,.582],Fs=20,Au=new fo,Mp=new pe;let Tu=null,Eu=0,Cu=0,Ru=!1;const Ns=(1+Math.sqrt(5))/2,wr=1/Ns,bp=[new I(-Ns,wr,0),new I(Ns,wr,0),new I(-wr,0,Ns),new I(wr,0,Ns),new I(0,Ns,-wr),new I(0,Ns,wr),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)];class Tf{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Tu=this._renderer.getRenderTarget(),Eu=this._renderer.getActiveCubeFace(),Cu=this._renderer.getActiveMipmapLevel(),Ru=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ap(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Tu,Eu,Cu),this._renderer.xr.enabled=Ru,e.scissorTest=!1,pc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Hi||e.mapping===us?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Tu=this._renderer.getRenderTarget(),Eu=this._renderer.getActiveCubeFace(),Cu=this._renderer.getActiveMipmapLevel(),Ru=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:bt,minFilter:bt,generateMipmaps:!1,type:ds,format:qt,colorSpace:Kt,depthBuffer:!1},i=wp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=wp(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=NM(r)),this._blurMaterial=FM(r,e,t)}return i}_compileMaterial(e){const t=new st(this._lodPlanes[0],e);this._renderer.compile(t,Au)}_sceneToCubeUV(e,t,n,i){const a=new Nt(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Mp),h.toneMapping=Oi,h.autoClear=!1;const d=new Yt({name:"PMREM.Background",side:nn,depthWrite:!1,depthTest:!1}),p=new st(new bi,d);let x=!1;const m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,x=!0):(d.color.copy(Mp),x=!0);for(let g=0;g<6;g++){const _=g%3;_===0?(a.up.set(0,c[g],0),a.lookAt(l[g],0,0)):_===1?(a.up.set(0,0,c[g]),a.lookAt(0,l[g],0)):(a.up.set(0,c[g],0),a.lookAt(0,0,l[g]));const v=this._cubeSize;pc(i,_*v,g>2?v:0,v,v),h.setRenderTarget(i),x&&h.render(p,a),h.render(e,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===Hi||e.mapping===us;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ap()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Sp());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new st(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const c=this._cubeSize;pc(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Au)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=bp[(i-r-1)%bp.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new st(this._lodPlanes[i],l),f=l.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Fs-1),x=r/p,m=isFinite(r)?1+Math.floor(h*x):Fs;m>Fs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Fs}`);const g=[];let _=0;for(let A=0;A<Fs;++A){const T=A/x,M=Math.exp(-T*T/2);g.push(M),A===0?_+=M:A<m&&(_+=2*M)}for(let A=0;A<g.length;A++)g[A]=g[A]/_;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=g,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:v}=this;f.dTheta.value=p,f.mipInt.value=v-n;const y=this._sizeLods[i],w=3*y*(i>v-Hr?i-v+Hr:0),S=4*(this._cubeSize-y);pc(t,w,S,3*y,2*y),c.setRenderTarget(t),c.render(u,Au)}}function NM(s){const e=[],t=[],n=[];let i=s;const r=s-Hr+1+_p.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);t.push(a);let c=1/a;o>s-Hr?c=_p[o-s+Hr-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,p=6,x=3,m=2,g=1,_=new Float32Array(x*p*d),v=new Float32Array(m*p*d),y=new Float32Array(g*p*d);for(let S=0;S<d;S++){const A=S%3*2/3-1,T=S>2?0:-1,M=[A,T,0,A+2/3,T,0,A+2/3,T+1,0,A,T,0,A+2/3,T+1,0,A,T+1,0];_.set(M,x*p*S),v.set(f,m*p*S);const b=[S,S,S,S,S,S];y.set(b,g*p*S)}const w=new Ve;w.setAttribute("position",new Pe(_,x)),w.setAttribute("uv",new Pe(v,m)),w.setAttribute("faceIndex",new Pe(y,g)),e.push(w),i>Hr&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function wp(s,e,t){const n=new dn(s,e,t);return n.texture.mapping=lo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function pc(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function FM(s,e,t){const n=new Float32Array(Fs),i=new I(0,1,0);return new _t({name:"SphericalGaussianBlur",defines:{n:Fs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:ud(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function Sp(){return new _t({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ud(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function Ap(){return new _t({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ud(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:mi,depthTest:!1,depthWrite:!1})}function ud(){return`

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
	`}function zM(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===fa||c===da,h=c===Hi||c===us;if(l||h){let u=e.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Tf(s)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return l&&d&&d.height>0||h&&d&&i(d)?(t===null&&(t=new Tf(s)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function OM(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&Go("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function BM(s,e,t,n){const i={},r=new WeakMap;function o(u){const f=u.target;f.index!==null&&e.remove(f.index);for(const p in f.attributes)e.remove(f.attributes[p]);for(const p in f.morphAttributes){const x=f.morphAttributes[p];for(let m=0,g=x.length;m<g;m++)e.remove(x[m])}f.removeEventListener("dispose",o),delete i[f.id];const d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,t.memory.geometries++),f}function c(u){const f=u.attributes;for(const p in f)e.update(f[p],s.ARRAY_BUFFER);const d=u.morphAttributes;for(const p in d){const x=d[p];for(let m=0,g=x.length;m<g;m++)e.update(x[m],s.ARRAY_BUFFER)}}function l(u){const f=[],d=u.index,p=u.attributes.position;let x=0;if(d!==null){const _=d.array;x=d.version;for(let v=0,y=_.length;v<y;v+=3){const w=_[v+0],S=_[v+1],A=_[v+2];f.push(w,S,S,A,A,w)}}else if(p!==void 0){const _=p.array;x=p.version;for(let v=0,y=_.length/3-1;v<y;v+=3){const w=v+0,S=v+1,A=v+2;f.push(w,S,S,A,A,w)}}else return;const m=new(_g(f)?hd:ld)(f,1);m.version=x;const g=r.get(u);g&&e.remove(g),r.set(u,m)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function kM(s,e,t){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){s.drawElements(n,d,r,f*o),t.update(d,n,1)}function l(f,d,p){p!==0&&(s.drawElementsInstanced(n,d,r,f*o,p),t.update(d,n,p))}function h(f,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,p);let m=0;for(let g=0;g<p;g++)m+=d[g];t.update(m,n,1)}function u(f,d,p,x){if(p===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<f.length;g++)l(f[g]/o,d[g],x[g]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,p);let g=0;for(let _=0;_<p;_++)g+=d[_]*x[_];t.update(g,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function VM(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function HM(s,e,t){const n=new WeakMap,i=new Je;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let M=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();const d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let v=0;d===!0&&(v=1),p===!0&&(v=2),x===!0&&(v=3);let y=a.attributes.position.count*v,w=1;y>e.maxTextureSize&&(w=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const S=new Float32Array(y*w*4*u),A=new Ch(S,y,w,u);A.type=fn,A.needsUpdate=!0;const T=v*4;for(let b=0;b<u;b++){const C=m[b],U=g[b],D=_[b],F=y*w*4*b;for(let O=0;O<C.count;O++){const z=O*T;d===!0&&(i.fromBufferAttribute(C,O),S[F+z+0]=i.x,S[F+z+1]=i.y,S[F+z+2]=i.z,S[F+z+3]=0),p===!0&&(i.fromBufferAttribute(U,O),S[F+z+4]=i.x,S[F+z+5]=i.y,S[F+z+6]=i.z,S[F+z+7]=0),x===!0&&(i.fromBufferAttribute(D,O),S[F+z+8]=i.x,S[F+z+9]=i.y,S[F+z+10]=i.z,S[F+z+11]=D.itemSize===4?i.w:1)}}f={count:u,texture:A,size:new ie(y,w)},n.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];const p=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(s,"morphTargetBaseInfluence",p),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function GM(s,e,t,n){let i=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=e.get(c,h);if(i.get(u)!==l&&(e.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;i.get(f)!==l&&(f.update(),i.set(f,l))}return u}function o(){i=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}class Ih extends wt{constructor(e,t,n,i,r,o,a,c,l,h=Zs){if(h!==Zs&&h!==tr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Zs&&(n=Gi),n===void 0&&h===tr&&(n=er),super(null,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:zt,this.minFilter=c!==void 0?c:zt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Ig=new wt,Tp=new Ih(1,1),Pg=new Ch,Lg=new cd,Dg=new Oa,Ep=[],Cp=[],Rp=new Float32Array(16),Ip=new Float32Array(9),Pp=new Float32Array(4);function po(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=Ep[i];if(r===void 0&&(r=new Float32Array(i),Ep[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function kt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Vt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Ph(s,e){let t=Cp[e];t===void 0&&(t=new Int32Array(e),Cp[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function WM(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function XM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;s.uniform2fv(this.addr,e),Vt(t,e)}}function qM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(kt(t,e))return;s.uniform3fv(this.addr,e),Vt(t,e)}}function YM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;s.uniform4fv(this.addr,e),Vt(t,e)}}function $M(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Vt(t,e)}else{if(kt(t,n))return;Pp.set(n),s.uniformMatrix2fv(this.addr,!1,Pp),Vt(t,n)}}function KM(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Vt(t,e)}else{if(kt(t,n))return;Ip.set(n),s.uniformMatrix3fv(this.addr,!1,Ip),Vt(t,n)}}function ZM(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Vt(t,e)}else{if(kt(t,n))return;Rp.set(n),s.uniformMatrix4fv(this.addr,!1,Rp),Vt(t,n)}}function jM(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function JM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;s.uniform2iv(this.addr,e),Vt(t,e)}}function QM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;s.uniform3iv(this.addr,e),Vt(t,e)}}function eb(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;s.uniform4iv(this.addr,e),Vt(t,e)}}function tb(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function nb(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;s.uniform2uiv(this.addr,e),Vt(t,e)}}function ib(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;s.uniform3uiv(this.addr,e),Vt(t,e)}}function sb(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;s.uniform4uiv(this.addr,e),Vt(t,e)}}function rb(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Tp.compareFunction=Eh,r=Tp):r=Ig,t.setTexture2D(e||r,i)}function ob(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Lg,i)}function ab(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Dg,i)}function cb(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Pg,i)}function lb(s){switch(s){case 5126:return WM;case 35664:return XM;case 35665:return qM;case 35666:return YM;case 35674:return $M;case 35675:return KM;case 35676:return ZM;case 5124:case 35670:return jM;case 35667:case 35671:return JM;case 35668:case 35672:return QM;case 35669:case 35673:return eb;case 5125:return tb;case 36294:return nb;case 36295:return ib;case 36296:return sb;case 35678:case 36198:case 36298:case 36306:case 35682:return rb;case 35679:case 36299:case 36307:return ob;case 35680:case 36300:case 36308:case 36293:return ab;case 36289:case 36303:case 36311:case 36292:return cb}}function hb(s,e){s.uniform1fv(this.addr,e)}function ub(s,e){const t=po(e,this.size,2);s.uniform2fv(this.addr,t)}function fb(s,e){const t=po(e,this.size,3);s.uniform3fv(this.addr,t)}function db(s,e){const t=po(e,this.size,4);s.uniform4fv(this.addr,t)}function pb(s,e){const t=po(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function mb(s,e){const t=po(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function gb(s,e){const t=po(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function xb(s,e){s.uniform1iv(this.addr,e)}function vb(s,e){s.uniform2iv(this.addr,e)}function yb(s,e){s.uniform3iv(this.addr,e)}function _b(s,e){s.uniform4iv(this.addr,e)}function Mb(s,e){s.uniform1uiv(this.addr,e)}function bb(s,e){s.uniform2uiv(this.addr,e)}function wb(s,e){s.uniform3uiv(this.addr,e)}function Sb(s,e){s.uniform4uiv(this.addr,e)}function Ab(s,e,t){const n=this.cache,i=e.length,r=Ph(t,i);kt(n,r)||(s.uniform1iv(this.addr,r),Vt(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Ig,r[o])}function Tb(s,e,t){const n=this.cache,i=e.length,r=Ph(t,i);kt(n,r)||(s.uniform1iv(this.addr,r),Vt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Lg,r[o])}function Eb(s,e,t){const n=this.cache,i=e.length,r=Ph(t,i);kt(n,r)||(s.uniform1iv(this.addr,r),Vt(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Dg,r[o])}function Cb(s,e,t){const n=this.cache,i=e.length,r=Ph(t,i);kt(n,r)||(s.uniform1iv(this.addr,r),Vt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Pg,r[o])}function Rb(s){switch(s){case 5126:return hb;case 35664:return ub;case 35665:return fb;case 35666:return db;case 35674:return pb;case 35675:return mb;case 35676:return gb;case 5124:case 35670:return xb;case 35667:case 35671:return vb;case 35668:case 35672:return yb;case 35669:case 35673:return _b;case 5125:return Mb;case 36294:return bb;case 36295:return wb;case 36296:return Sb;case 35678:case 36198:case 36298:case 36306:case 35682:return Ab;case 35679:case 36299:case 36307:return Tb;case 35680:case 36300:case 36308:case 36293:return Eb;case 36289:case 36303:case 36311:case 36292:return Cb}}class Ib{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=lb(t.type)}}class Pb{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Rb(t.type)}}class Lb{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(e,t[a.id],n)}}}const Iu=/(\w+)(\])?(\[|\.)?/g;function Lp(s,e){s.seq.push(e),s.map[e.id]=e}function Db(s,e,t){const n=s.name,i=n.length;for(Iu.lastIndex=0;;){const r=Iu.exec(n),o=Iu.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Lp(t,l===void 0?new Ib(a,s,e):new Pb(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new Lb(a),Lp(t,u)),t=u}}}class dl{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);Db(r,o,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){const a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const o=e[i];o.id in t&&n.push(o)}return n}}function Dp(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const Ub=37297;let Nb=0;function Fb(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const Up=new qe;function zb(s){et._getMatrix(Up,et.workingColorSpace,s);const e=`mat3( ${Up.elements.map(t=>t.toFixed(4))} )`;switch(et.getTransfer(s)){case za:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Np(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+Fb(s.getShaderSource(e),o)}else return i}function Ob(s,e){const t=zb(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Bb(s,e){let t;switch(e){case J0:t="Linear";break;case Q0:t="Reinhard";break;case eg:t="Cineon";break;case tg:t="ACESFilmic";break;case ig:t="AgX";break;case sg:t="Neutral";break;case ng:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const mc=new I;function kb(){et.getLuminanceCoefficients(mc);const s=mc.x.toFixed(4),e=mc.y.toFixed(4),t=mc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Vb(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xo).join(`
`)}function Hb(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Gb(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Xo(s){return s!==""}function Fp(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function zp(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Wb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ef(s){return s.replace(Wb,qb)}const Xb=new Map;function qb(s,e){let t=je[e];if(t===void 0){const n=Xb.get(e);if(n!==void 0)t=je[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ef(t)}const Yb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Op(s){return s.replace(Yb,$b)}function $b(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Bp(s){let e=`precision ${s.precision} float;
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
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Kb(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Yf?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===U0?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===li&&(e="SHADOWMAP_TYPE_VSM"),e}function Zb(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Hi:case us:e="ENVMAP_TYPE_CUBE";break;case lo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function jb(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case us:e="ENVMAP_MODE_REFRACTION";break}return e}function Jb(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Ua:e="ENVMAP_BLENDING_MULTIPLY";break;case Z0:e="ENVMAP_BLENDING_MIX";break;case j0:e="ENVMAP_BLENDING_ADD";break}return e}function Qb(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function ew(s,e,t,n){const i=s.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=Kb(t),l=Zb(t),h=jb(t),u=Jb(t),f=Qb(t),d=Vb(t),p=Hb(r),x=i.createProgram();let m,g,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Xo).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Xo).join(`
`),g.length>0&&(g+=`
`)):(m=[Bp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xo).join(`
`),g=[Bp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Oi?"#define TONE_MAPPING":"",t.toneMapping!==Oi?je.tonemapping_pars_fragment:"",t.toneMapping!==Oi?Bb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,Ob("linearToOutputTexel",t.outputColorSpace),kb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Xo).join(`
`)),o=Ef(o),o=Fp(o,t),o=zp(o,t),a=Ef(a),a=Fp(a,t),a=zp(a,t),o=Op(o),a=Op(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",t.glslVersion===Af?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Af?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const v=_+m+o,y=_+g+a,w=Dp(i,i.VERTEX_SHADER,v),S=Dp(i,i.FRAGMENT_SHADER,y);i.attachShader(x,w),i.attachShader(x,S),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function A(C){if(s.debug.checkShaderErrors){const U=i.getProgramInfoLog(x).trim(),D=i.getShaderInfoLog(w).trim(),F=i.getShaderInfoLog(S).trim();let O=!0,z=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(O=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,w,S);else{const B=Np(i,w,"vertex"),N=Np(i,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+U+`
`+B+`
`+N)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(D===""||F==="")&&(z=!1);z&&(C.diagnostics={runnable:O,programLog:U,vertexShader:{log:D,prefix:m},fragmentShader:{log:F,prefix:g}})}i.deleteShader(w),i.deleteShader(S),T=new dl(i,x),M=Gb(i,x)}let T;this.getUniforms=function(){return T===void 0&&A(this),T};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=i.getProgramParameter(x,Ub)),b},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Nb++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=S,this}let tw=0;class nw{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new iw(e),t.set(e,n)),n}}class iw{constructor(e){this.id=tw++,this.code=e,this.usedTimes=0}}function sw(s,e,t,n,i,r,o){const a=new Rh,c=new nw,l=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures;let d=i.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,b,C,U,D){const F=U.fog,O=D.geometry,z=M.isMeshStandardMaterial?U.environment:null,B=(M.isMeshStandardMaterial?t:e).get(M.envMap||z),N=B&&B.mapping===lo?B.image.height:null,W=p[M.type];M.precision!==null&&(d=i.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));const K=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,Q=K!==void 0?K.length:0;let le=0;O.morphAttributes.position!==void 0&&(le=1),O.morphAttributes.normal!==void 0&&(le=2),O.morphAttributes.color!==void 0&&(le=3);let ge,X,ee,ue;if(W){const dt=jn[W];ge=dt.vertexShader,X=dt.fragmentShader}else ge=M.vertexShader,X=M.fragmentShader,c.update(M),ee=c.getVertexShaderID(M),ue=c.getFragmentShaderID(M);const ae=s.getRenderTarget(),Re=s.state.buffers.depth.getReversed(),Ie=D.isInstancedMesh===!0,Ue=D.isBatchedMesh===!0,Y=!!M.map,k=!!M.matcap,q=!!B,L=!!M.aoMap,de=!!M.lightMap,se=!!M.bumpMap,Me=!!M.normalMap,me=!!M.displacementMap,ke=!!M.emissiveMap,Te=!!M.metalnessMap,P=!!M.roughnessMap,E=M.anisotropy>0,$=M.clearcoat>0,te=M.dispersion>0,oe=M.iridescence>0,ne=M.sheen>0,Ne=M.transmission>0,ye=E&&!!M.anisotropyMap,Ee=$&&!!M.clearcoatMap,nt=$&&!!M.clearcoatNormalMap,he=$&&!!M.clearcoatRoughnessMap,Le=oe&&!!M.iridescenceMap,He=oe&&!!M.iridescenceThicknessMap,We=ne&&!!M.sheenColorMap,De=ne&&!!M.sheenRoughnessMap,ot=!!M.specularMap,Qe=!!M.specularColorMap,mt=!!M.specularIntensityMap,V=Ne&&!!M.transmissionMap,_e=Ne&&!!M.thicknessMap,J=!!M.gradientMap,re=!!M.alphaMap,Se=M.alphaTest>0,be=!!M.alphaHash,Ke=!!M.extensions;let Tt=Oi;M.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(Tt=s.toneMapping);const Zt={shaderID:W,shaderType:M.type,shaderName:M.name,vertexShader:ge,fragmentShader:X,defines:M.defines,customVertexShaderID:ee,customFragmentShaderID:ue,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:Ue,batchingColor:Ue&&D._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&D.instanceColor!==null,instancingMorph:Ie&&D.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ae===null?s.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:Kt,alphaToCoverage:!!M.alphaToCoverage,map:Y,matcap:k,envMap:q,envMapMode:q&&B.mapping,envMapCubeUVHeight:N,aoMap:L,lightMap:de,bumpMap:se,normalMap:Me,displacementMap:f&&me,emissiveMap:ke,normalMapObjectSpace:Me&&M.normalMapType===fg,normalMapTangentSpace:Me&&M.normalMapType===ps,metalnessMap:Te,roughnessMap:P,anisotropy:E,anisotropyMap:ye,clearcoat:$,clearcoatMap:Ee,clearcoatNormalMap:nt,clearcoatRoughnessMap:he,dispersion:te,iridescence:oe,iridescenceMap:Le,iridescenceThicknessMap:He,sheen:ne,sheenColorMap:We,sheenRoughnessMap:De,specularMap:ot,specularColorMap:Qe,specularIntensityMap:mt,transmission:Ne,transmissionMap:V,thicknessMap:_e,gradientMap:J,opaque:M.transparent===!1&&M.blending===Ks&&M.alphaToCoverage===!1,alphaMap:re,alphaTest:Se,alphaHash:be,combine:M.combine,mapUv:Y&&x(M.map.channel),aoMapUv:L&&x(M.aoMap.channel),lightMapUv:de&&x(M.lightMap.channel),bumpMapUv:se&&x(M.bumpMap.channel),normalMapUv:Me&&x(M.normalMap.channel),displacementMapUv:me&&x(M.displacementMap.channel),emissiveMapUv:ke&&x(M.emissiveMap.channel),metalnessMapUv:Te&&x(M.metalnessMap.channel),roughnessMapUv:P&&x(M.roughnessMap.channel),anisotropyMapUv:ye&&x(M.anisotropyMap.channel),clearcoatMapUv:Ee&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:nt&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:he&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Le&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:He&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:We&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:De&&x(M.sheenRoughnessMap.channel),specularMapUv:ot&&x(M.specularMap.channel),specularColorMapUv:Qe&&x(M.specularColorMap.channel),specularIntensityMapUv:mt&&x(M.specularIntensityMap.channel),transmissionMapUv:V&&x(M.transmissionMap.channel),thicknessMapUv:_e&&x(M.thicknessMap.channel),alphaMapUv:re&&x(M.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Me||E),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!O.attributes.uv&&(Y||re),fog:!!F,useFog:M.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Re,skinning:D.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:le,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:Tt,decodeVideoTexture:Y&&M.map.isVideoTexture===!0&&et.getTransfer(M.map.colorSpace)===pt,decodeVideoTextureEmissive:ke&&M.emissiveMap.isVideoTexture===!0&&et.getTransfer(M.emissiveMap.colorSpace)===pt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Wt,flipSided:M.side===nn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ke&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ke&&M.extensions.multiDraw===!0||Ue)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Zt.vertexUv1s=l.has(1),Zt.vertexUv2s=l.has(2),Zt.vertexUv3s=l.has(3),l.clear(),Zt}function g(M){const b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(const C in M.defines)b.push(C),b.push(M.defines[C]);return M.isRawShaderMaterial===!1&&(_(b,M),v(b,M),b.push(s.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function _(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function v(M,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),M.push(a.mask)}function y(M){const b=p[M.type];let C;if(b){const U=jn[b];C=Tg.clone(U.uniforms)}else C=M.uniforms;return C}function w(M,b){let C;for(let U=0,D=h.length;U<D;U++){const F=h[U];if(F.cacheKey===b){C=F,++C.usedTimes;break}}return C===void 0&&(C=new ew(s,b,M,r),h.push(C)),C}function S(M){if(--M.usedTimes===0){const b=h.indexOf(M);h[b]=h[h.length-1],h.pop(),M.destroy()}}function A(M){c.remove(M)}function T(){c.dispose()}return{getParameters:m,getProgramCacheKey:g,getUniforms:y,acquireProgram:w,releaseProgram:S,releaseShaderCache:A,programs:h,dispose:T}}function rw(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function ow(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function kp(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Vp(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(u,f,d,p,x,m){let g=s[e];return g===void 0?(g={id:u.id,object:u,geometry:f,material:d,groupOrder:p,renderOrder:u.renderOrder,z:x,group:m},s[e]=g):(g.id=u.id,g.object=u,g.geometry=f,g.material=d,g.groupOrder=p,g.renderOrder=u.renderOrder,g.z=x,g.group=m),e++,g}function a(u,f,d,p,x,m){const g=o(u,f,d,p,x,m);d.transmission>0?n.push(g):d.transparent===!0?i.push(g):t.push(g)}function c(u,f,d,p,x,m){const g=o(u,f,d,p,x,m);d.transmission>0?n.unshift(g):d.transparent===!0?i.unshift(g):t.unshift(g)}function l(u,f){t.length>1&&t.sort(u||ow),n.length>1&&n.sort(f||kp),i.length>1&&i.sort(f||kp)}function h(){for(let u=e,f=s.length;u<f;u++){const d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function aw(){let s=new WeakMap;function e(n,i){const r=s.get(n);let o;return r===void 0?(o=new Vp,s.set(n,[o])):i>=r.length?(o=new Vp,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function cw(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new pe};break;case"SpotLight":t={position:new I,direction:new I,color:new pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new pe,groundColor:new pe};break;case"RectAreaLight":t={color:new pe,position:new I,halfWidth:new I,halfHeight:new I};break}return s[e.id]=t,t}}}function lw(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let hw=0;function uw(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function fw(s){const e=new cw,t=lw(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new I);const i=new I,r=new Ae,o=new Ae;function a(l){let h=0,u=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,p=0,x=0,m=0,g=0,_=0,v=0,y=0,w=0,S=0,A=0;l.sort(uw);for(let M=0,b=l.length;M<b;M++){const C=l[M],U=C.color,D=C.intensity,F=C.distance,O=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=U.r*D,u+=U.g*D,f+=U.b*D;else if(C.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(C.sh.coefficients[z],D);A++}else if(C.isDirectionalLight){const z=e.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const B=C.shadow,N=t.get(C);N.shadowIntensity=B.intensity,N.shadowBias=B.bias,N.shadowNormalBias=B.normalBias,N.shadowRadius=B.radius,N.shadowMapSize=B.mapSize,n.directionalShadow[d]=N,n.directionalShadowMap[d]=O,n.directionalShadowMatrix[d]=C.shadow.matrix,_++}n.directional[d]=z,d++}else if(C.isSpotLight){const z=e.get(C);z.position.setFromMatrixPosition(C.matrixWorld),z.color.copy(U).multiplyScalar(D),z.distance=F,z.coneCos=Math.cos(C.angle),z.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),z.decay=C.decay,n.spot[x]=z;const B=C.shadow;if(C.map&&(n.spotLightMap[w]=C.map,w++,B.updateMatrices(C),C.castShadow&&S++),n.spotLightMatrix[x]=B.matrix,C.castShadow){const N=t.get(C);N.shadowIntensity=B.intensity,N.shadowBias=B.bias,N.shadowNormalBias=B.normalBias,N.shadowRadius=B.radius,N.shadowMapSize=B.mapSize,n.spotShadow[x]=N,n.spotShadowMap[x]=O,y++}x++}else if(C.isRectAreaLight){const z=e.get(C);z.color.copy(U).multiplyScalar(D),z.halfWidth.set(C.width*.5,0,0),z.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=z,m++}else if(C.isPointLight){const z=e.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),z.distance=C.distance,z.decay=C.decay,C.castShadow){const B=C.shadow,N=t.get(C);N.shadowIntensity=B.intensity,N.shadowBias=B.bias,N.shadowNormalBias=B.normalBias,N.shadowRadius=B.radius,N.shadowMapSize=B.mapSize,N.shadowCameraNear=B.camera.near,N.shadowCameraFar=B.camera.far,n.pointShadow[p]=N,n.pointShadowMap[p]=O,n.pointShadowMatrix[p]=C.shadow.matrix,v++}n.point[p]=z,p++}else if(C.isHemisphereLight){const z=e.get(C);z.skyColor.copy(C.color).multiplyScalar(D),z.groundColor.copy(C.groundColor).multiplyScalar(D),n.hemi[g]=z,g++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ve.LTC_FLOAT_1,n.rectAreaLTC2=ve.LTC_FLOAT_2):(n.rectAreaLTC1=ve.LTC_HALF_1,n.rectAreaLTC2=ve.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const T=n.hash;(T.directionalLength!==d||T.pointLength!==p||T.spotLength!==x||T.rectAreaLength!==m||T.hemiLength!==g||T.numDirectionalShadows!==_||T.numPointShadows!==v||T.numSpotShadows!==y||T.numSpotMaps!==w||T.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=p,n.hemi.length=g,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=y+w-S,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=A,T.directionalLength=d,T.pointLength=p,T.spotLength=x,T.rectAreaLength=m,T.hemiLength=g,T.numDirectionalShadows=_,T.numPointShadows=v,T.numSpotShadows=y,T.numSpotMaps=w,T.numLightProbes=A,n.version=hw++)}function c(l,h){let u=0,f=0,d=0,p=0,x=0;const m=h.matrixWorldInverse;for(let g=0,_=l.length;g<_;g++){const v=l[g];if(v.isDirectionalLight){const y=n.directional[u];y.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),u++}else if(v.isSpotLight){const y=n.spot[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),d++}else if(v.isRectAreaLight){const y=n.rectArea[p];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),p++}else if(v.isPointLight){const y=n.point[f];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){const y=n.hemi[x];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function Hp(s){const e=new fw(s),t=[],n=[];function i(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function dw(s){let e=new WeakMap;function t(i,r=0){const o=e.get(i);let a;return o===void 0?(a=new Hp(s),e.set(i,[a])):r>=o.length?(a=new Hp(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}class fd extends Bt{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=hg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class dd extends Bt{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const pw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mw=`uniform sampler2D shadow_pass;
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
}`;function gw(s,e,t){let n=new uo;const i=new ie,r=new ie,o=new Je,a=new fd({depthPacking:ug}),c=new dd,l={},h=t.maxTextureSize,u={[Gn]:nn,[nn]:Gn,[Wt]:Wt},f=new _t({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ie},radius:{value:4}},vertexShader:pw,fragmentShader:mw}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const p=new Ve;p.setAttribute("position",new Pe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new st(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yf;let g=this.type;this.render=function(S,A,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;const M=s.getRenderTarget(),b=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),U=s.state;U.setBlending(mi),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const D=g!==li&&this.type===li,F=g===li&&this.type!==li;for(let O=0,z=S.length;O<z;O++){const B=S[O],N=B.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",B,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;i.copy(N.mapSize);const W=N.getFrameExtents();if(i.multiply(W),r.copy(N.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/W.x),i.x=r.x*W.x,N.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/W.y),i.y=r.y*W.y,N.mapSize.y=r.y)),N.map===null||D===!0||F===!0){const Q=this.type!==li?{minFilter:zt,magFilter:zt}:{};N.map!==null&&N.map.dispose(),N.map=new dn(i.x,i.y,Q),N.map.texture.name=B.name+".shadowMap",N.camera.updateProjectionMatrix()}s.setRenderTarget(N.map),s.clear();const K=N.getViewportCount();for(let Q=0;Q<K;Q++){const le=N.getViewport(Q);o.set(r.x*le.x,r.y*le.y,r.x*le.z,r.y*le.w),U.viewport(o),N.updateMatrices(B,Q),n=N.getFrustum(),y(A,T,N.camera,B,this.type)}N.isPointLightShadow!==!0&&this.type===li&&_(N,T),N.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(M,b,C)};function _(S,A){const T=e.update(x);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new dn(i.x,i.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(A,null,T,f,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(A,null,T,d,x,null)}function v(S,A,T,M){let b=null;const C=T.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)b=C;else if(b=T.isPointLight===!0?c:a,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const U=b.uuid,D=A.uuid;let F=l[U];F===void 0&&(F={},l[U]=F);let O=F[D];O===void 0&&(O=b.clone(),F[D]=O,A.addEventListener("dispose",w)),b=O}if(b.visible=A.visible,b.wireframe=A.wireframe,M===li?b.side=A.shadowSide!==null?A.shadowSide:A.side:b.side=A.shadowSide!==null?A.shadowSide:u[A.side],b.alphaMap=A.alphaMap,b.alphaTest=A.alphaTest,b.map=A.map,b.clipShadows=A.clipShadows,b.clippingPlanes=A.clippingPlanes,b.clipIntersection=A.clipIntersection,b.displacementMap=A.displacementMap,b.displacementScale=A.displacementScale,b.displacementBias=A.displacementBias,b.wireframeLinewidth=A.wireframeLinewidth,b.linewidth=A.linewidth,T.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const U=s.properties.get(b);U.light=T}return b}function y(S,A,T,M,b){if(S.visible===!1)return;if(S.layers.test(A.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&b===li)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,S.matrixWorld);const D=e.update(S),F=S.material;if(Array.isArray(F)){const O=D.groups;for(let z=0,B=O.length;z<B;z++){const N=O[z],W=F[N.materialIndex];if(W&&W.visible){const K=v(S,W,M,b);S.onBeforeShadow(s,S,A,T,D,K,N),s.renderBufferDirect(T,null,D,K,S,N),S.onAfterShadow(s,S,A,T,D,K,N)}}}else if(F.visible){const O=v(S,F,M,b);S.onBeforeShadow(s,S,A,T,D,O,null),s.renderBufferDirect(T,null,D,O,S,null),S.onAfterShadow(s,S,A,T,D,O,null)}}const U=S.children;for(let D=0,F=U.length;D<F;D++)y(U[D],A,T,M,b)}function w(S){S.target.removeEventListener("dispose",w);for(const T in l){const M=l[T],b=S.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}const xw={[wl]:Sl,[Al]:Cl,[Tl]:Rl,[Qs]:El,[Sl]:wl,[Cl]:Al,[Rl]:Tl,[El]:Qs};function vw(s,e){function t(){let V=!1;const _e=new Je;let J=null;const re=new Je(0,0,0,0);return{setMask:function(Se){J!==Se&&!V&&(s.colorMask(Se,Se,Se,Se),J=Se)},setLocked:function(Se){V=Se},setClear:function(Se,be,Ke,Tt,Zt){Zt===!0&&(Se*=Tt,be*=Tt,Ke*=Tt),_e.set(Se,be,Ke,Tt),re.equals(_e)===!1&&(s.clearColor(Se,be,Ke,Tt),re.copy(_e))},reset:function(){V=!1,J=null,re.set(-1,0,0,0)}}}function n(){let V=!1,_e=!1,J=null,re=null,Se=null;return{setReversed:function(be){if(_e!==be){const Ke=e.get("EXT_clip_control");_e?Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.ZERO_TO_ONE_EXT):Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.NEGATIVE_ONE_TO_ONE_EXT);const Tt=Se;Se=null,this.setClear(Tt)}_e=be},getReversed:function(){return _e},setTest:function(be){be?ae(s.DEPTH_TEST):Re(s.DEPTH_TEST)},setMask:function(be){J!==be&&!V&&(s.depthMask(be),J=be)},setFunc:function(be){if(_e&&(be=xw[be]),re!==be){switch(be){case wl:s.depthFunc(s.NEVER);break;case Sl:s.depthFunc(s.ALWAYS);break;case Al:s.depthFunc(s.LESS);break;case Qs:s.depthFunc(s.LEQUAL);break;case Tl:s.depthFunc(s.EQUAL);break;case El:s.depthFunc(s.GEQUAL);break;case Cl:s.depthFunc(s.GREATER);break;case Rl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}re=be}},setLocked:function(be){V=be},setClear:function(be){Se!==be&&(_e&&(be=1-be),s.clearDepth(be),Se=be)},reset:function(){V=!1,J=null,re=null,Se=null,_e=!1}}}function i(){let V=!1,_e=null,J=null,re=null,Se=null,be=null,Ke=null,Tt=null,Zt=null;return{setTest:function(dt){V||(dt?ae(s.STENCIL_TEST):Re(s.STENCIL_TEST))},setMask:function(dt){_e!==dt&&!V&&(s.stencilMask(dt),_e=dt)},setFunc:function(dt,qn,Si){(J!==dt||re!==qn||Se!==Si)&&(s.stencilFunc(dt,qn,Si),J=dt,re=qn,Se=Si)},setOp:function(dt,qn,Si){(be!==dt||Ke!==qn||Tt!==Si)&&(s.stencilOp(dt,qn,Si),be=dt,Ke=qn,Tt=Si)},setLocked:function(dt){V=dt},setClear:function(dt){Zt!==dt&&(s.clearStencil(dt),Zt=dt)},reset:function(){V=!1,_e=null,J=null,re=null,Se=null,be=null,Ke=null,Tt=null,Zt=null}}}const r=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap;let h={},u={},f=new WeakMap,d=[],p=null,x=!1,m=null,g=null,_=null,v=null,y=null,w=null,S=null,A=new pe(0,0,0),T=0,M=!1,b=null,C=null,U=null,D=null,F=null;const O=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,B=0;const N=s.getParameter(s.VERSION);N.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(N)[1]),z=B>=1):N.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),z=B>=2);let W=null,K={};const Q=s.getParameter(s.SCISSOR_BOX),le=s.getParameter(s.VIEWPORT),ge=new Je().fromArray(Q),X=new Je().fromArray(le);function ee(V,_e,J,re){const Se=new Uint8Array(4),be=s.createTexture();s.bindTexture(V,be),s.texParameteri(V,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(V,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ke=0;Ke<J;Ke++)V===s.TEXTURE_3D||V===s.TEXTURE_2D_ARRAY?s.texImage3D(_e,0,s.RGBA,1,1,re,0,s.RGBA,s.UNSIGNED_BYTE,Se):s.texImage2D(_e+Ke,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Se);return be}const ue={};ue[s.TEXTURE_2D]=ee(s.TEXTURE_2D,s.TEXTURE_2D,1),ue[s.TEXTURE_CUBE_MAP]=ee(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[s.TEXTURE_2D_ARRAY]=ee(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ue[s.TEXTURE_3D]=ee(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ae(s.DEPTH_TEST),o.setFunc(Qs),se(!1),Me(_f),ae(s.CULL_FACE),L(mi);function ae(V){h[V]!==!0&&(s.enable(V),h[V]=!0)}function Re(V){h[V]!==!1&&(s.disable(V),h[V]=!1)}function Ie(V,_e){return u[V]!==_e?(s.bindFramebuffer(V,_e),u[V]=_e,V===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=_e),V===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=_e),!0):!1}function Ue(V,_e){let J=d,re=!1;if(V){J=f.get(_e),J===void 0&&(J=[],f.set(_e,J));const Se=V.textures;if(J.length!==Se.length||J[0]!==s.COLOR_ATTACHMENT0){for(let be=0,Ke=Se.length;be<Ke;be++)J[be]=s.COLOR_ATTACHMENT0+be;J.length=Se.length,re=!0}}else J[0]!==s.BACK&&(J[0]=s.BACK,re=!0);re&&s.drawBuffers(J)}function Y(V){return p!==V?(s.useProgram(V),p=V,!0):!1}const k={[ss]:s.FUNC_ADD,[N0]:s.FUNC_SUBTRACT,[F0]:s.FUNC_REVERSE_SUBTRACT};k[z0]=s.MIN,k[O0]=s.MAX;const q={[Kf]:s.ZERO,[Ml]:s.ONE,[B0]:s.SRC_COLOR,[ua]:s.SRC_ALPHA,[X0]:s.SRC_ALPHA_SATURATE,[G0]:s.DST_COLOR,[V0]:s.DST_ALPHA,[k0]:s.ONE_MINUS_SRC_COLOR,[bl]:s.ONE_MINUS_SRC_ALPHA,[W0]:s.ONE_MINUS_DST_COLOR,[H0]:s.ONE_MINUS_DST_ALPHA,[q0]:s.CONSTANT_COLOR,[Y0]:s.ONE_MINUS_CONSTANT_COLOR,[$0]:s.CONSTANT_ALPHA,[K0]:s.ONE_MINUS_CONSTANT_ALPHA};function L(V,_e,J,re,Se,be,Ke,Tt,Zt,dt){if(V===mi){x===!0&&(Re(s.BLEND),x=!1);return}if(x===!1&&(ae(s.BLEND),x=!0),V!==$f){if(V!==m||dt!==M){if((g!==ss||y!==ss)&&(s.blendEquation(s.FUNC_ADD),g=ss,y=ss),dt)switch(V){case Ks:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case vi:s.blendFunc(s.ONE,s.ONE);break;case Mf:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case bf:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case Ks:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case vi:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Mf:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case bf:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}_=null,v=null,w=null,S=null,A.set(0,0,0),T=0,m=V,M=dt}return}Se=Se||_e,be=be||J,Ke=Ke||re,(_e!==g||Se!==y)&&(s.blendEquationSeparate(k[_e],k[Se]),g=_e,y=Se),(J!==_||re!==v||be!==w||Ke!==S)&&(s.blendFuncSeparate(q[J],q[re],q[be],q[Ke]),_=J,v=re,w=be,S=Ke),(Tt.equals(A)===!1||Zt!==T)&&(s.blendColor(Tt.r,Tt.g,Tt.b,Zt),A.copy(Tt),T=Zt),m=V,M=!1}function de(V,_e){V.side===Wt?Re(s.CULL_FACE):ae(s.CULL_FACE);let J=V.side===nn;_e&&(J=!J),se(J),V.blending===Ks&&V.transparent===!1?L(mi):L(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);const re=V.stencilWrite;a.setTest(re),re&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),ke(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?ae(s.SAMPLE_ALPHA_TO_COVERAGE):Re(s.SAMPLE_ALPHA_TO_COVERAGE)}function se(V){b!==V&&(V?s.frontFace(s.CW):s.frontFace(s.CCW),b=V)}function Me(V){V!==L0?(ae(s.CULL_FACE),V!==C&&(V===_f?s.cullFace(s.BACK):V===D0?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Re(s.CULL_FACE),C=V}function me(V){V!==U&&(z&&s.lineWidth(V),U=V)}function ke(V,_e,J){V?(ae(s.POLYGON_OFFSET_FILL),(D!==_e||F!==J)&&(s.polygonOffset(_e,J),D=_e,F=J)):Re(s.POLYGON_OFFSET_FILL)}function Te(V){V?ae(s.SCISSOR_TEST):Re(s.SCISSOR_TEST)}function P(V){V===void 0&&(V=s.TEXTURE0+O-1),W!==V&&(s.activeTexture(V),W=V)}function E(V,_e,J){J===void 0&&(W===null?J=s.TEXTURE0+O-1:J=W);let re=K[J];re===void 0&&(re={type:void 0,texture:void 0},K[J]=re),(re.type!==V||re.texture!==_e)&&(W!==J&&(s.activeTexture(J),W=J),s.bindTexture(V,_e||ue[V]),re.type=V,re.texture=_e)}function $(){const V=K[W];V!==void 0&&V.type!==void 0&&(s.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function te(){try{s.compressedTexImage2D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function oe(){try{s.compressedTexImage3D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ne(){try{s.texSubImage2D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ne(){try{s.texSubImage3D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ye(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ee(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function nt(){try{s.texStorage2D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function he(){try{s.texStorage3D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Le(){try{s.texImage2D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function He(){try{s.texImage3D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function We(V){ge.equals(V)===!1&&(s.scissor(V.x,V.y,V.z,V.w),ge.copy(V))}function De(V){X.equals(V)===!1&&(s.viewport(V.x,V.y,V.z,V.w),X.copy(V))}function ot(V,_e){let J=l.get(_e);J===void 0&&(J=new WeakMap,l.set(_e,J));let re=J.get(V);re===void 0&&(re=s.getUniformBlockIndex(_e,V.name),J.set(V,re))}function Qe(V,_e){const re=l.get(_e).get(V);c.get(_e)!==re&&(s.uniformBlockBinding(_e,re,V.__bindingPointIndex),c.set(_e,re))}function mt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},W=null,K={},u={},f=new WeakMap,d=[],p=null,x=!1,m=null,g=null,_=null,v=null,y=null,w=null,S=null,A=new pe(0,0,0),T=0,M=!1,b=null,C=null,U=null,D=null,F=null,ge.set(0,0,s.canvas.width,s.canvas.height),X.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ae,disable:Re,bindFramebuffer:Ie,drawBuffers:Ue,useProgram:Y,setBlending:L,setMaterial:de,setFlipSided:se,setCullFace:Me,setLineWidth:me,setPolygonOffset:ke,setScissorTest:Te,activeTexture:P,bindTexture:E,unbindTexture:$,compressedTexImage2D:te,compressedTexImage3D:oe,texImage2D:Le,texImage3D:He,updateUBOMapping:ot,uniformBlockBinding:Qe,texStorage2D:nt,texStorage3D:he,texSubImage2D:ne,texSubImage3D:Ne,compressedTexSubImage2D:ye,compressedTexSubImage3D:Ee,scissor:We,viewport:De,reset:mt}}function yw(s,e){const t=s.image&&s.image.width?s.image.width/s.image.height:1;return t>e?(s.repeat.x=1,s.repeat.y=t/e,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2):(s.repeat.x=e/t,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0),s}function _w(s,e){const t=s.image&&s.image.width?s.image.width/s.image.height:1;return t>e?(s.repeat.x=e/t,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0):(s.repeat.x=1,s.repeat.y=t/e,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2),s}function Mw(s){return s.repeat.x=1,s.repeat.y=1,s.offset.x=0,s.offset.y=0,s}function Cf(s,e,t,n){const i=bw(n);switch(t){case Qf:return s*e;case td:return s*e;case nd:return s*e*2;case Na:return s*e/i.components*i.byteLength;case Fa:return s*e/i.components*i.byteLength;case id:return s*e*2/i.components*i.byteLength;case Sh:return s*e*2/i.components*i.byteLength;case ed:return s*e*3/i.components*i.byteLength;case qt:return s*e*4/i.components*i.byteLength;case Ah:return s*e*4/i.components*i.byteLength;case Qo:case ea:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ta:case na:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Pl:case Dl:return Math.max(s,16)*Math.max(e,8)/4;case Il:case Ll:return Math.max(s,8)*Math.max(e,8)/2;case Ul:case Nl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Fl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case zl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ol:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Bl:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case kl:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Vl:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Hl:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Gl:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Wl:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Xl:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case ql:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Yl:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case $l:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Kl:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Zl:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case ia:case jl:case Jl:return Math.ceil(s/4)*Math.ceil(e/4)*16;case sd:case Ql:return Math.ceil(s/4)*Math.ceil(e/4)*8;case eh:case th:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function bw(s){switch(s){case Wn:case Zf:return{byteLength:1,components:1};case no:case jf:case ds:return{byteLength:2,components:1};case bh:case wh:return{byteLength:2,components:4};case Gi:case Mh:case fn:return{byteLength:4,components:1};case Jf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}const ww={contain:yw,cover:_w,fill:Mw,getByteLength:Cf};function Sw(s,e,t,n,i,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ie,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(P,E){return d?new OffscreenCanvas(P,E):xa("canvas")}function x(P,E,$){let te=1;const oe=Te(P);if((oe.width>$||oe.height>$)&&(te=$/Math.max(oe.width,oe.height)),te<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const ne=Math.floor(te*oe.width),Ne=Math.floor(te*oe.height);u===void 0&&(u=p(ne,Ne));const ye=E?p(ne,Ne):u;return ye.width=ne,ye.height=Ne,ye.getContext("2d").drawImage(P,0,0,ne,Ne),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+ne+"x"+Ne+")."),ye}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),P;return P}function m(P){return P.generateMipmaps}function g(P){s.generateMipmap(P)}function _(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function v(P,E,$,te,oe=!1){if(P!==null){if(s[P]!==void 0)return s[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ne=E;if(E===s.RED&&($===s.FLOAT&&(ne=s.R32F),$===s.HALF_FLOAT&&(ne=s.R16F),$===s.UNSIGNED_BYTE&&(ne=s.R8)),E===s.RED_INTEGER&&($===s.UNSIGNED_BYTE&&(ne=s.R8UI),$===s.UNSIGNED_SHORT&&(ne=s.R16UI),$===s.UNSIGNED_INT&&(ne=s.R32UI),$===s.BYTE&&(ne=s.R8I),$===s.SHORT&&(ne=s.R16I),$===s.INT&&(ne=s.R32I)),E===s.RG&&($===s.FLOAT&&(ne=s.RG32F),$===s.HALF_FLOAT&&(ne=s.RG16F),$===s.UNSIGNED_BYTE&&(ne=s.RG8)),E===s.RG_INTEGER&&($===s.UNSIGNED_BYTE&&(ne=s.RG8UI),$===s.UNSIGNED_SHORT&&(ne=s.RG16UI),$===s.UNSIGNED_INT&&(ne=s.RG32UI),$===s.BYTE&&(ne=s.RG8I),$===s.SHORT&&(ne=s.RG16I),$===s.INT&&(ne=s.RG32I)),E===s.RGB_INTEGER&&($===s.UNSIGNED_BYTE&&(ne=s.RGB8UI),$===s.UNSIGNED_SHORT&&(ne=s.RGB16UI),$===s.UNSIGNED_INT&&(ne=s.RGB32UI),$===s.BYTE&&(ne=s.RGB8I),$===s.SHORT&&(ne=s.RGB16I),$===s.INT&&(ne=s.RGB32I)),E===s.RGBA_INTEGER&&($===s.UNSIGNED_BYTE&&(ne=s.RGBA8UI),$===s.UNSIGNED_SHORT&&(ne=s.RGBA16UI),$===s.UNSIGNED_INT&&(ne=s.RGBA32UI),$===s.BYTE&&(ne=s.RGBA8I),$===s.SHORT&&(ne=s.RGBA16I),$===s.INT&&(ne=s.RGBA32I)),E===s.RGB&&$===s.UNSIGNED_INT_5_9_9_9_REV&&(ne=s.RGB9_E5),E===s.RGBA){const Ne=oe?za:et.getTransfer(te);$===s.FLOAT&&(ne=s.RGBA32F),$===s.HALF_FLOAT&&(ne=s.RGBA16F),$===s.UNSIGNED_BYTE&&(ne=Ne===pt?s.SRGB8_ALPHA8:s.RGBA8),$===s.UNSIGNED_SHORT_4_4_4_4&&(ne=s.RGBA4),$===s.UNSIGNED_SHORT_5_5_5_1&&(ne=s.RGB5_A1)}return(ne===s.R16F||ne===s.R32F||ne===s.RG16F||ne===s.RG32F||ne===s.RGBA16F||ne===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function y(P,E){let $;return P?E===null||E===Gi||E===er?$=s.DEPTH24_STENCIL8:E===fn?$=s.DEPTH32F_STENCIL8:E===no&&($=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Gi||E===er?$=s.DEPTH_COMPONENT24:E===fn?$=s.DEPTH_COMPONENT32F:E===no&&($=s.DEPTH_COMPONENT16),$}function w(P,E){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==zt&&P.minFilter!==bt?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function S(P){const E=P.target;E.removeEventListener("dispose",S),T(E),E.isVideoTexture&&h.delete(E)}function A(P){const E=P.target;E.removeEventListener("dispose",A),b(E)}function T(P){const E=n.get(P);if(E.__webglInit===void 0)return;const $=P.source,te=f.get($);if(te){const oe=te[E.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&M(P),Object.keys(te).length===0&&f.delete($)}n.remove(P)}function M(P){const E=n.get(P);s.deleteTexture(E.__webglTexture);const $=P.source,te=f.get($);delete te[E.__cacheKey],o.memory.textures--}function b(P){const E=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(E.__webglFramebuffer[te]))for(let oe=0;oe<E.__webglFramebuffer[te].length;oe++)s.deleteFramebuffer(E.__webglFramebuffer[te][oe]);else s.deleteFramebuffer(E.__webglFramebuffer[te]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[te])}else{if(Array.isArray(E.__webglFramebuffer))for(let te=0;te<E.__webglFramebuffer.length;te++)s.deleteFramebuffer(E.__webglFramebuffer[te]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let te=0;te<E.__webglColorRenderbuffer.length;te++)E.__webglColorRenderbuffer[te]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[te]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const $=P.textures;for(let te=0,oe=$.length;te<oe;te++){const ne=n.get($[te]);ne.__webglTexture&&(s.deleteTexture(ne.__webglTexture),o.memory.textures--),n.remove($[te])}n.remove(P)}let C=0;function U(){C=0}function D(){const P=C;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),C+=1,P}function F(P){const E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function O(P,E){const $=n.get(P);if(P.isVideoTexture&&me(P),P.isRenderTargetTexture===!1&&P.version>0&&$.__version!==P.version){const te=P.image;if(te===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X($,P,E);return}}t.bindTexture(s.TEXTURE_2D,$.__webglTexture,s.TEXTURE0+E)}function z(P,E){const $=n.get(P);if(P.version>0&&$.__version!==P.version){X($,P,E);return}t.bindTexture(s.TEXTURE_2D_ARRAY,$.__webglTexture,s.TEXTURE0+E)}function B(P,E){const $=n.get(P);if(P.version>0&&$.__version!==P.version){X($,P,E);return}t.bindTexture(s.TEXTURE_3D,$.__webglTexture,s.TEXTURE0+E)}function N(P,E){const $=n.get(P);if(P.version>0&&$.__version!==P.version){ee($,P,E);return}t.bindTexture(s.TEXTURE_CUBE_MAP,$.__webglTexture,s.TEXTURE0+E)}const W={[yi]:s.REPEAT,[Cn]:s.CLAMP_TO_EDGE,[to]:s.MIRRORED_REPEAT},K={[zt]:s.NEAREST,[_h]:s.NEAREST_MIPMAP_NEAREST,[ks]:s.NEAREST_MIPMAP_LINEAR,[bt]:s.LINEAR,[Xr]:s.LINEAR_MIPMAP_NEAREST,[Rn]:s.LINEAR_MIPMAP_LINEAR},Q={[dg]:s.NEVER,[yg]:s.ALWAYS,[pg]:s.LESS,[Eh]:s.LEQUAL,[mg]:s.EQUAL,[vg]:s.GEQUAL,[gg]:s.GREATER,[xg]:s.NOTEQUAL};function le(P,E){if(E.type===fn&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===bt||E.magFilter===Xr||E.magFilter===ks||E.magFilter===Rn||E.minFilter===bt||E.minFilter===Xr||E.minFilter===ks||E.minFilter===Rn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(P,s.TEXTURE_WRAP_S,W[E.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,W[E.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,W[E.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,K[E.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,K[E.minFilter]),E.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,Q[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===zt||E.minFilter!==ks&&E.minFilter!==Rn||E.type===fn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const $=e.get("EXT_texture_filter_anisotropic");s.texParameterf(P,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function ge(P,E){let $=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",S));const te=E.source;let oe=f.get(te);oe===void 0&&(oe={},f.set(te,oe));const ne=F(E);if(ne!==P.__cacheKey){oe[ne]===void 0&&(oe[ne]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,$=!0),oe[ne].usedTimes++;const Ne=oe[P.__cacheKey];Ne!==void 0&&(oe[P.__cacheKey].usedTimes--,Ne.usedTimes===0&&M(E)),P.__cacheKey=ne,P.__webglTexture=oe[ne].texture}return $}function X(P,E,$){let te=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(te=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(te=s.TEXTURE_3D);const oe=ge(P,E),ne=E.source;t.bindTexture(te,P.__webglTexture,s.TEXTURE0+$);const Ne=n.get(ne);if(ne.version!==Ne.__version||oe===!0){t.activeTexture(s.TEXTURE0+$);const ye=et.getPrimaries(et.workingColorSpace),Ee=E.colorSpace===Vn?null:et.getPrimaries(E.colorSpace),nt=E.colorSpace===Vn||ye===Ee?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let he=x(E.image,!1,i.maxTextureSize);he=ke(E,he);const Le=r.convert(E.format,E.colorSpace),He=r.convert(E.type);let We=v(E.internalFormat,Le,He,E.colorSpace,E.isVideoTexture);le(te,E);let De;const ot=E.mipmaps,Qe=E.isVideoTexture!==!0,mt=Ne.__version===void 0||oe===!0,V=ne.dataReady,_e=w(E,he);if(E.isDepthTexture)We=y(E.format===tr,E.type),mt&&(Qe?t.texStorage2D(s.TEXTURE_2D,1,We,he.width,he.height):t.texImage2D(s.TEXTURE_2D,0,We,he.width,he.height,0,Le,He,null));else if(E.isDataTexture)if(ot.length>0){Qe&&mt&&t.texStorage2D(s.TEXTURE_2D,_e,We,ot[0].width,ot[0].height);for(let J=0,re=ot.length;J<re;J++)De=ot[J],Qe?V&&t.texSubImage2D(s.TEXTURE_2D,J,0,0,De.width,De.height,Le,He,De.data):t.texImage2D(s.TEXTURE_2D,J,We,De.width,De.height,0,Le,He,De.data);E.generateMipmaps=!1}else Qe?(mt&&t.texStorage2D(s.TEXTURE_2D,_e,We,he.width,he.height),V&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,he.width,he.height,Le,He,he.data)):t.texImage2D(s.TEXTURE_2D,0,We,he.width,he.height,0,Le,He,he.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Qe&&mt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,_e,We,ot[0].width,ot[0].height,he.depth);for(let J=0,re=ot.length;J<re;J++)if(De=ot[J],E.format!==qt)if(Le!==null)if(Qe){if(V)if(E.layerUpdates.size>0){const Se=Cf(De.width,De.height,E.format,E.type);for(const be of E.layerUpdates){const Ke=De.data.subarray(be*Se/De.data.BYTES_PER_ELEMENT,(be+1)*Se/De.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,J,0,0,be,De.width,De.height,1,Le,Ke)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,J,0,0,0,De.width,De.height,he.depth,Le,De.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,J,We,De.width,De.height,he.depth,0,De.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Qe?V&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,J,0,0,0,De.width,De.height,he.depth,Le,He,De.data):t.texImage3D(s.TEXTURE_2D_ARRAY,J,We,De.width,De.height,he.depth,0,Le,He,De.data)}else{Qe&&mt&&t.texStorage2D(s.TEXTURE_2D,_e,We,ot[0].width,ot[0].height);for(let J=0,re=ot.length;J<re;J++)De=ot[J],E.format!==qt?Le!==null?Qe?V&&t.compressedTexSubImage2D(s.TEXTURE_2D,J,0,0,De.width,De.height,Le,De.data):t.compressedTexImage2D(s.TEXTURE_2D,J,We,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Qe?V&&t.texSubImage2D(s.TEXTURE_2D,J,0,0,De.width,De.height,Le,He,De.data):t.texImage2D(s.TEXTURE_2D,J,We,De.width,De.height,0,Le,He,De.data)}else if(E.isDataArrayTexture)if(Qe){if(mt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,_e,We,he.width,he.height,he.depth),V)if(E.layerUpdates.size>0){const J=Cf(he.width,he.height,E.format,E.type);for(const re of E.layerUpdates){const Se=he.data.subarray(re*J/he.data.BYTES_PER_ELEMENT,(re+1)*J/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,re,he.width,he.height,1,Le,He,Se)}E.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,Le,He,he.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,We,he.width,he.height,he.depth,0,Le,He,he.data);else if(E.isData3DTexture)Qe?(mt&&t.texStorage3D(s.TEXTURE_3D,_e,We,he.width,he.height,he.depth),V&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,Le,He,he.data)):t.texImage3D(s.TEXTURE_3D,0,We,he.width,he.height,he.depth,0,Le,He,he.data);else if(E.isFramebufferTexture){if(mt)if(Qe)t.texStorage2D(s.TEXTURE_2D,_e,We,he.width,he.height);else{let J=he.width,re=he.height;for(let Se=0;Se<_e;Se++)t.texImage2D(s.TEXTURE_2D,Se,We,J,re,0,Le,He,null),J>>=1,re>>=1}}else if(ot.length>0){if(Qe&&mt){const J=Te(ot[0]);t.texStorage2D(s.TEXTURE_2D,_e,We,J.width,J.height)}for(let J=0,re=ot.length;J<re;J++)De=ot[J],Qe?V&&t.texSubImage2D(s.TEXTURE_2D,J,0,0,Le,He,De):t.texImage2D(s.TEXTURE_2D,J,We,Le,He,De);E.generateMipmaps=!1}else if(Qe){if(mt){const J=Te(he);t.texStorage2D(s.TEXTURE_2D,_e,We,J.width,J.height)}V&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Le,He,he)}else t.texImage2D(s.TEXTURE_2D,0,We,Le,He,he);m(E)&&g(te),Ne.__version=ne.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function ee(P,E,$){if(E.image.length!==6)return;const te=ge(P,E),oe=E.source;t.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+$);const ne=n.get(oe);if(oe.version!==ne.__version||te===!0){t.activeTexture(s.TEXTURE0+$);const Ne=et.getPrimaries(et.workingColorSpace),ye=E.colorSpace===Vn?null:et.getPrimaries(E.colorSpace),Ee=E.colorSpace===Vn||Ne===ye?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);const nt=E.isCompressedTexture||E.image[0].isCompressedTexture,he=E.image[0]&&E.image[0].isDataTexture,Le=[];for(let re=0;re<6;re++)!nt&&!he?Le[re]=x(E.image[re],!0,i.maxCubemapSize):Le[re]=he?E.image[re].image:E.image[re],Le[re]=ke(E,Le[re]);const He=Le[0],We=r.convert(E.format,E.colorSpace),De=r.convert(E.type),ot=v(E.internalFormat,We,De,E.colorSpace),Qe=E.isVideoTexture!==!0,mt=ne.__version===void 0||te===!0,V=oe.dataReady;let _e=w(E,He);le(s.TEXTURE_CUBE_MAP,E);let J;if(nt){Qe&&mt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,_e,ot,He.width,He.height);for(let re=0;re<6;re++){J=Le[re].mipmaps;for(let Se=0;Se<J.length;Se++){const be=J[Se];E.format!==qt?We!==null?Qe?V&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,Se,0,0,be.width,be.height,We,be.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,Se,ot,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qe?V&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,Se,0,0,be.width,be.height,We,De,be.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,Se,ot,be.width,be.height,0,We,De,be.data)}}}else{if(J=E.mipmaps,Qe&&mt){J.length>0&&_e++;const re=Te(Le[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,_e,ot,re.width,re.height)}for(let re=0;re<6;re++)if(he){Qe?V&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,Le[re].width,Le[re].height,We,De,Le[re].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,ot,Le[re].width,Le[re].height,0,We,De,Le[re].data);for(let Se=0;Se<J.length;Se++){const Ke=J[Se].image[re].image;Qe?V&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,Se+1,0,0,Ke.width,Ke.height,We,De,Ke.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,Se+1,ot,Ke.width,Ke.height,0,We,De,Ke.data)}}else{Qe?V&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,We,De,Le[re]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,ot,We,De,Le[re]);for(let Se=0;Se<J.length;Se++){const be=J[Se];Qe?V&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,Se+1,0,0,We,De,be.image[re]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,Se+1,ot,We,De,be.image[re])}}}m(E)&&g(s.TEXTURE_CUBE_MAP),ne.__version=oe.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function ue(P,E,$,te,oe,ne){const Ne=r.convert($.format,$.colorSpace),ye=r.convert($.type),Ee=v($.internalFormat,Ne,ye,$.colorSpace),nt=n.get(E),he=n.get($);if(he.__renderTarget=E,!nt.__hasExternalTextures){const Le=Math.max(1,E.width>>ne),He=Math.max(1,E.height>>ne);oe===s.TEXTURE_3D||oe===s.TEXTURE_2D_ARRAY?t.texImage3D(oe,ne,Ee,Le,He,E.depth,0,Ne,ye,null):t.texImage2D(oe,ne,Ee,Le,He,0,Ne,ye,null)}t.bindFramebuffer(s.FRAMEBUFFER,P),Me(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,te,oe,he.__webglTexture,0,se(E)):(oe===s.TEXTURE_2D||oe>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,te,oe,he.__webglTexture,ne),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ae(P,E,$){if(s.bindRenderbuffer(s.RENDERBUFFER,P),E.depthBuffer){const te=E.depthTexture,oe=te&&te.isDepthTexture?te.type:null,ne=y(E.stencilBuffer,oe),Ne=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ye=se(E);Me(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ye,ne,E.width,E.height):$?s.renderbufferStorageMultisample(s.RENDERBUFFER,ye,ne,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,ne,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ne,s.RENDERBUFFER,P)}else{const te=E.textures;for(let oe=0;oe<te.length;oe++){const ne=te[oe],Ne=r.convert(ne.format,ne.colorSpace),ye=r.convert(ne.type),Ee=v(ne.internalFormat,Ne,ye,ne.colorSpace),nt=se(E);$&&Me(E)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,nt,Ee,E.width,E.height):Me(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,nt,Ee,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,Ee,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Re(P,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const te=n.get(E.depthTexture);te.__renderTarget=E,(!te.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),O(E.depthTexture,0);const oe=te.__webglTexture,ne=se(E);if(E.depthTexture.format===Zs)Me(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,oe,0,ne):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,oe,0);else if(E.depthTexture.format===tr)Me(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,oe,0,ne):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,oe,0);else throw new Error("Unknown depthTexture format")}function Ie(P){const E=n.get(P),$=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){const te=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),te){const oe=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,te.removeEventListener("dispose",oe)};te.addEventListener("dispose",oe),E.__depthDisposeCallback=oe}E.__boundDepthTexture=te}if(P.depthTexture&&!E.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");Re(E.__webglFramebuffer,P)}else if($){E.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[te]),E.__webglDepthbuffer[te]===void 0)E.__webglDepthbuffer[te]=s.createRenderbuffer(),ae(E.__webglDepthbuffer[te],P,!1);else{const oe=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ne=E.__webglDepthbuffer[te];s.bindRenderbuffer(s.RENDERBUFFER,ne),s.framebufferRenderbuffer(s.FRAMEBUFFER,oe,s.RENDERBUFFER,ne)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),ae(E.__webglDepthbuffer,P,!1);else{const te=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,oe=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,oe),s.framebufferRenderbuffer(s.FRAMEBUFFER,te,s.RENDERBUFFER,oe)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ue(P,E,$){const te=n.get(P);E!==void 0&&ue(te.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),$!==void 0&&Ie(P)}function Y(P){const E=P.texture,$=n.get(P),te=n.get(E);P.addEventListener("dispose",A);const oe=P.textures,ne=P.isWebGLCubeRenderTarget===!0,Ne=oe.length>1;if(Ne||(te.__webglTexture===void 0&&(te.__webglTexture=s.createTexture()),te.__version=E.version,o.memory.textures++),ne){$.__webglFramebuffer=[];for(let ye=0;ye<6;ye++)if(E.mipmaps&&E.mipmaps.length>0){$.__webglFramebuffer[ye]=[];for(let Ee=0;Ee<E.mipmaps.length;Ee++)$.__webglFramebuffer[ye][Ee]=s.createFramebuffer()}else $.__webglFramebuffer[ye]=s.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){$.__webglFramebuffer=[];for(let ye=0;ye<E.mipmaps.length;ye++)$.__webglFramebuffer[ye]=s.createFramebuffer()}else $.__webglFramebuffer=s.createFramebuffer();if(Ne)for(let ye=0,Ee=oe.length;ye<Ee;ye++){const nt=n.get(oe[ye]);nt.__webglTexture===void 0&&(nt.__webglTexture=s.createTexture(),o.memory.textures++)}if(P.samples>0&&Me(P)===!1){$.__webglMultisampledFramebuffer=s.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let ye=0;ye<oe.length;ye++){const Ee=oe[ye];$.__webglColorRenderbuffer[ye]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,$.__webglColorRenderbuffer[ye]);const nt=r.convert(Ee.format,Ee.colorSpace),he=r.convert(Ee.type),Le=v(Ee.internalFormat,nt,he,Ee.colorSpace,P.isXRRenderTarget===!0),He=se(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,He,Le,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ye,s.RENDERBUFFER,$.__webglColorRenderbuffer[ye])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&($.__webglDepthRenderbuffer=s.createRenderbuffer(),ae($.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ne){t.bindTexture(s.TEXTURE_CUBE_MAP,te.__webglTexture),le(s.TEXTURE_CUBE_MAP,E);for(let ye=0;ye<6;ye++)if(E.mipmaps&&E.mipmaps.length>0)for(let Ee=0;Ee<E.mipmaps.length;Ee++)ue($.__webglFramebuffer[ye][Ee],P,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ee);else ue($.__webglFramebuffer[ye],P,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0);m(E)&&g(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ne){for(let ye=0,Ee=oe.length;ye<Ee;ye++){const nt=oe[ye],he=n.get(nt);t.bindTexture(s.TEXTURE_2D,he.__webglTexture),le(s.TEXTURE_2D,nt),ue($.__webglFramebuffer,P,nt,s.COLOR_ATTACHMENT0+ye,s.TEXTURE_2D,0),m(nt)&&g(s.TEXTURE_2D)}t.unbindTexture()}else{let ye=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ye=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ye,te.__webglTexture),le(ye,E),E.mipmaps&&E.mipmaps.length>0)for(let Ee=0;Ee<E.mipmaps.length;Ee++)ue($.__webglFramebuffer[Ee],P,E,s.COLOR_ATTACHMENT0,ye,Ee);else ue($.__webglFramebuffer,P,E,s.COLOR_ATTACHMENT0,ye,0);m(E)&&g(ye),t.unbindTexture()}P.depthBuffer&&Ie(P)}function k(P){const E=P.textures;for(let $=0,te=E.length;$<te;$++){const oe=E[$];if(m(oe)){const ne=_(P),Ne=n.get(oe).__webglTexture;t.bindTexture(ne,Ne),g(ne),t.unbindTexture()}}}const q=[],L=[];function de(P){if(P.samples>0){if(Me(P)===!1){const E=P.textures,$=P.width,te=P.height;let oe=s.COLOR_BUFFER_BIT;const ne=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ne=n.get(P),ye=E.length>1;if(ye)for(let Ee=0;Ee<E.length;Ee++)t.bindFramebuffer(s.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ee,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ne.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ee,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let Ee=0;Ee<E.length;Ee++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(oe|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(oe|=s.STENCIL_BUFFER_BIT)),ye){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ne.__webglColorRenderbuffer[Ee]);const nt=n.get(E[Ee]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,nt,0)}s.blitFramebuffer(0,0,$,te,0,0,$,te,oe,s.NEAREST),c===!0&&(q.length=0,L.length=0,q.push(s.COLOR_ATTACHMENT0+Ee),P.depthBuffer&&P.resolveDepthBuffer===!1&&(q.push(ne),L.push(ne),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,L)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,q))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ye)for(let Ee=0;Ee<E.length;Ee++){t.bindFramebuffer(s.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ee,s.RENDERBUFFER,Ne.__webglColorRenderbuffer[Ee]);const nt=n.get(E[Ee]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ne.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ee,s.TEXTURE_2D,nt,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){const E=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function se(P){return Math.min(i.maxSamples,P.samples)}function Me(P){const E=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function me(P){const E=o.render.frame;h.get(P)!==E&&(h.set(P,E),P.update())}function ke(P,E){const $=P.colorSpace,te=P.format,oe=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||$!==Kt&&$!==Vn&&(et.getTransfer($)===pt?(te!==qt||oe!==Wn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),E}function Te(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=U,this.setTexture2D=O,this.setTexture2DArray=z,this.setTexture3D=B,this.setTextureCube=N,this.rebindTextures=Ue,this.setupRenderTarget=Y,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=de,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=Me}function Ug(s,e){function t(n,i=Vn){let r;const o=et.getTransfer(i);if(n===Wn)return s.UNSIGNED_BYTE;if(n===bh)return s.UNSIGNED_SHORT_4_4_4_4;if(n===wh)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Jf)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Zf)return s.BYTE;if(n===jf)return s.SHORT;if(n===no)return s.UNSIGNED_SHORT;if(n===Mh)return s.INT;if(n===Gi)return s.UNSIGNED_INT;if(n===fn)return s.FLOAT;if(n===ds)return s.HALF_FLOAT;if(n===Qf)return s.ALPHA;if(n===ed)return s.RGB;if(n===qt)return s.RGBA;if(n===td)return s.LUMINANCE;if(n===nd)return s.LUMINANCE_ALPHA;if(n===Zs)return s.DEPTH_COMPONENT;if(n===tr)return s.DEPTH_STENCIL;if(n===Na)return s.RED;if(n===Fa)return s.RED_INTEGER;if(n===id)return s.RG;if(n===Sh)return s.RG_INTEGER;if(n===Ah)return s.RGBA_INTEGER;if(n===Qo||n===ea||n===ta||n===na)if(o===pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Qo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Qo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ta)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===na)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Il||n===Pl||n===Ll||n===Dl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Il)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Pl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ll)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Dl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ul||n===Nl||n===Fl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ul||n===Nl)return o===pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Fl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===zl||n===Ol||n===Bl||n===kl||n===Vl||n===Hl||n===Gl||n===Wl||n===Xl||n===ql||n===Yl||n===$l||n===Kl||n===Zl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===zl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ol)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Bl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===kl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Vl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Hl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Gl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Wl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Xl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ql)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Yl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===$l)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Kl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Zl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ia||n===jl||n===Jl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ia)return o===pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===jl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Jl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===sd||n===Ql||n===eh||n===th)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ia)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ql)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===eh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===th)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===er?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}class Ng extends Nt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class di extends rt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Aw={type:"move"};class Pu{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new di,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new di,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new di,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const x of e.hand.values()){const m=t.getJointPose(x,n),g=this._getHandJoint(l,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;l.inputState.pinching&&f>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Aw)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new di;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Tw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ew=`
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

}`;class Cw{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new wt,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new _t({vertexShader:Tw,fragmentShader:Ew,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new st(new si(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Rw extends Mi{constructor(e,t){super();const n=this;let i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,p=null;const x=new Cw,m=t.getContextAttributes();let g=null,_=null;const v=[],y=[],w=new ie;let S=null;const A=new Nt;A.viewport=new Je;const T=new Nt;T.viewport=new Je;const M=[A,T],b=new Ng;let C=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let ee=v[X];return ee===void 0&&(ee=new Pu,v[X]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(X){let ee=v[X];return ee===void 0&&(ee=new Pu,v[X]=ee),ee.getGripSpace()},this.getHand=function(X){let ee=v[X];return ee===void 0&&(ee=new Pu,v[X]=ee),ee.getHandSpace()};function D(X){const ee=y.indexOf(X.inputSource);if(ee===-1)return;const ue=v[ee];ue!==void 0&&(ue.update(X.inputSource,X.frame,l||o),ue.dispatchEvent({type:X.type,data:X.inputSource}))}function F(){i.removeEventListener("select",D),i.removeEventListener("selectstart",D),i.removeEventListener("selectend",D),i.removeEventListener("squeeze",D),i.removeEventListener("squeezestart",D),i.removeEventListener("squeezeend",D),i.removeEventListener("end",F),i.removeEventListener("inputsourceschange",O);for(let X=0;X<v.length;X++){const ee=y[X];ee!==null&&(y[X]=null,v[X].disconnect(ee))}C=null,U=null,x.reset(),e.setRenderTarget(g),d=null,f=null,u=null,i=null,_=null,ge.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(X){if(i=X,i!==null){if(g=e.getRenderTarget(),i.addEventListener("select",D),i.addEventListener("selectstart",D),i.addEventListener("selectend",D),i.addEventListener("squeeze",D),i.addEventListener("squeezestart",D),i.addEventListener("squeezeend",D),i.addEventListener("end",F),i.addEventListener("inputsourceschange",O),m.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(w),i.renderState.layers===void 0){const ee={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,ee),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new dn(d.framebufferWidth,d.framebufferHeight,{format:qt,type:Wn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let ee=null,ue=null,ae=null;m.depth&&(ae=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=m.stencil?tr:Zs,ue=m.stencil?er:Gi);const Re={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:r};u=new XRWebGLBinding(i,t),f=u.createProjectionLayer(Re),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new dn(f.textureWidth,f.textureHeight,{format:qt,type:Wn,depthTexture:new Ih(f.textureWidth,f.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),ge.setContext(i),ge.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function O(X){for(let ee=0;ee<X.removed.length;ee++){const ue=X.removed[ee],ae=y.indexOf(ue);ae>=0&&(y[ae]=null,v[ae].disconnect(ue))}for(let ee=0;ee<X.added.length;ee++){const ue=X.added[ee];let ae=y.indexOf(ue);if(ae===-1){for(let Ie=0;Ie<v.length;Ie++)if(Ie>=y.length){y.push(ue),ae=Ie;break}else if(y[Ie]===null){y[Ie]=ue,ae=Ie;break}if(ae===-1)break}const Re=v[ae];Re&&Re.connect(ue)}}const z=new I,B=new I;function N(X,ee,ue){z.setFromMatrixPosition(ee.matrixWorld),B.setFromMatrixPosition(ue.matrixWorld);const ae=z.distanceTo(B),Re=ee.projectionMatrix.elements,Ie=ue.projectionMatrix.elements,Ue=Re[14]/(Re[10]-1),Y=Re[14]/(Re[10]+1),k=(Re[9]+1)/Re[5],q=(Re[9]-1)/Re[5],L=(Re[8]-1)/Re[0],de=(Ie[8]+1)/Ie[0],se=Ue*L,Me=Ue*de,me=ae/(-L+de),ke=me*-L;if(ee.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(ke),X.translateZ(me),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Re[10]===-1)X.projectionMatrix.copy(ee.projectionMatrix),X.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{const Te=Ue+me,P=Y+me,E=se-ke,$=Me+(ae-ke),te=k*Y/P*Te,oe=q*Y/P*Te;X.projectionMatrix.makePerspective(E,$,te,oe,Te,P),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function W(X,ee){ee===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(ee.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(i===null)return;let ee=X.near,ue=X.far;x.texture!==null&&(x.depthNear>0&&(ee=x.depthNear),x.depthFar>0&&(ue=x.depthFar)),b.near=T.near=A.near=ee,b.far=T.far=A.far=ue,(C!==b.near||U!==b.far)&&(i.updateRenderState({depthNear:b.near,depthFar:b.far}),C=b.near,U=b.far),A.layers.mask=X.layers.mask|2,T.layers.mask=X.layers.mask|4,b.layers.mask=A.layers.mask|T.layers.mask;const ae=X.parent,Re=b.cameras;W(b,ae);for(let Ie=0;Ie<Re.length;Ie++)W(Re[Ie],ae);Re.length===2?N(b,A,T):b.projectionMatrix.copy(A.projectionMatrix),K(X,b,ae)};function K(X,ee,ue){ue===null?X.matrix.copy(ee.matrixWorld):(X.matrix.copy(ue.matrixWorld),X.matrix.invert(),X.matrix.multiply(ee.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(ee.projectionMatrix),X.projectionMatrixInverse.copy(ee.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=ro*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(X){c=X,f!==null&&(f.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(b)};let Q=null;function le(X,ee){if(h=ee.getViewerPose(l||o),p=ee,h!==null){const ue=h.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let ae=!1;ue.length!==b.cameras.length&&(b.cameras.length=0,ae=!0);for(let Ie=0;Ie<ue.length;Ie++){const Ue=ue[Ie];let Y=null;if(d!==null)Y=d.getViewport(Ue);else{const q=u.getViewSubImage(f,Ue);Y=q.viewport,Ie===0&&(e.setRenderTargetTextures(_,q.colorTexture,f.ignoreDepthValues?void 0:q.depthStencilTexture),e.setRenderTarget(_))}let k=M[Ie];k===void 0&&(k=new Nt,k.layers.enable(Ie),k.viewport=new Je,M[Ie]=k),k.matrix.fromArray(Ue.transform.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale),k.projectionMatrix.fromArray(Ue.projectionMatrix),k.projectionMatrixInverse.copy(k.projectionMatrix).invert(),k.viewport.set(Y.x,Y.y,Y.width,Y.height),Ie===0&&(b.matrix.copy(k.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),ae===!0&&b.cameras.push(k)}const Re=i.enabledFeatures;if(Re&&Re.includes("depth-sensing")){const Ie=u.getDepthInformation(ue[0]);Ie&&Ie.isValid&&Ie.texture&&x.init(e,Ie,i.renderState)}}for(let ue=0;ue<v.length;ue++){const ae=y[ue],Re=v[ue];ae!==null&&Re!==void 0&&Re.update(ae,ee,l||o)}Q&&Q(X,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),p=null}const ge=new Rg;ge.setAnimationLoop(le),this.setAnimationLoop=function(X){Q=X},this.dispose=function(){}}}const Ss=new sn,Iw=new Ae;function Pw(s,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Ag(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,_,v,y){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(m,g):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?c(m,g,_,v):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===nn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===nn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const _=e.get(g),v=_.envMap,y=_.envMapRotation;v&&(m.envMap.value=v,Ss.copy(y),Ss.x*=-1,Ss.y*=-1,Ss.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ss.y*=-1,Ss.z*=-1),m.envMapRotation.value.setFromMatrix4(Iw.makeRotationFromEuler(Ss)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,_,v){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=v*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,_){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===nn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){const _=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Lw(s,e,t,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,v){const y=v.program;n.uniformBlockBinding(_,y)}function l(_,v){let y=i[_.id];y===void 0&&(p(_),y=h(_),i[_.id]=y,_.addEventListener("dispose",m));const w=v.program;n.updateUBOMapping(_,w);const S=e.render.frame;r[_.id]!==S&&(f(_),r[_.id]=S)}function h(_){const v=u();_.__bindingPointIndex=v;const y=s.createBuffer(),w=_.__size,S=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,w,S),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,v,y),y}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){const v=i[_.id],y=_.uniforms,w=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let S=0,A=y.length;S<A;S++){const T=Array.isArray(y[S])?y[S]:[y[S]];for(let M=0,b=T.length;M<b;M++){const C=T[M];if(d(C,S,M,w)===!0){const U=C.__offset,D=Array.isArray(C.value)?C.value:[C.value];let F=0;for(let O=0;O<D.length;O++){const z=D[O],B=x(z);typeof z=="number"||typeof z=="boolean"?(C.__data[0]=z,s.bufferSubData(s.UNIFORM_BUFFER,U+F,C.__data)):z.isMatrix3?(C.__data[0]=z.elements[0],C.__data[1]=z.elements[1],C.__data[2]=z.elements[2],C.__data[3]=0,C.__data[4]=z.elements[3],C.__data[5]=z.elements[4],C.__data[6]=z.elements[5],C.__data[7]=0,C.__data[8]=z.elements[6],C.__data[9]=z.elements[7],C.__data[10]=z.elements[8],C.__data[11]=0):(z.toArray(C.__data,F),F+=B.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,U,C.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(_,v,y,w){const S=_.value,A=v+"_"+y;if(w[A]===void 0)return typeof S=="number"||typeof S=="boolean"?w[A]=S:w[A]=S.clone(),!0;{const T=w[A];if(typeof S=="number"||typeof S=="boolean"){if(T!==S)return w[A]=S,!0}else if(T.equals(S)===!1)return T.copy(S),!0}return!1}function p(_){const v=_.uniforms;let y=0;const w=16;for(let A=0,T=v.length;A<T;A++){const M=Array.isArray(v[A])?v[A]:[v[A]];for(let b=0,C=M.length;b<C;b++){const U=M[b],D=Array.isArray(U.value)?U.value:[U.value];for(let F=0,O=D.length;F<O;F++){const z=D[F],B=x(z),N=y%w,W=N%B.boundary,K=N+W;y+=W,K!==0&&w-K<B.storage&&(y+=w-K),U.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=y,y+=B.storage}}}const S=y%w;return S>0&&(y+=w-S),_.__size=y,_.__cache={},this}function x(_){const v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=48,v.storage=48):_.isMatrix4?(v.boundary=64,v.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),v}function m(_){const v=_.target;v.removeEventListener("dispose",m);const y=o.indexOf(v.__bindingPointIndex);o.splice(y,1),s.deleteBuffer(i[v.id]),delete i[v.id],delete r[v.id]}function g(){for(const _ in i)s.deleteBuffer(i[_]);o=[],i={},r={}}return{bind:c,update:l,dispose:g}}class Fg{constructor(e={}){const{canvas:t=Mg(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const p=new Uint32Array(4),x=new Int32Array(4);let m=null,g=null;const _=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ft,this.toneMapping=Oi,this.toneMappingExposure=1;const y=this;let w=!1,S=0,A=0,T=null,M=-1,b=null;const C=new Je,U=new Je;let D=null;const F=new pe(0);let O=0,z=t.width,B=t.height,N=1,W=null,K=null;const Q=new Je(0,0,z,B),le=new Je(0,0,z,B);let ge=!1;const X=new uo;let ee=!1,ue=!1;const ae=new Ae,Re=new Ae,Ie=new I,Ue=new Je,Y={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let k=!1;function q(){return T===null?N:1}let L=n;function de(R,H){return t.getContext(R,H)}try{const R={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${vh}`),t.addEventListener("webglcontextlost",re,!1),t.addEventListener("webglcontextrestored",Se,!1),t.addEventListener("webglcontextcreationerror",be,!1),L===null){const H="webgl2";if(L=de(H,R),L===null)throw de(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let se,Me,me,ke,Te,P,E,$,te,oe,ne,Ne,ye,Ee,nt,he,Le,He,We,De,ot,Qe,mt,V;function _e(){se=new OM(L),se.init(),Qe=new Ug(L,se),Me=new LM(L,se,e,Qe),me=new vw(L,se),Me.reverseDepthBuffer&&f&&me.buffers.depth.setReversed(!0),ke=new VM(L),Te=new rw,P=new Sw(L,se,me,Te,Me,Qe,ke),E=new UM(y),$=new zM(y),te=new $y(L),mt=new IM(L,te),oe=new BM(L,te,ke,mt),ne=new GM(L,oe,te,ke),We=new HM(L,Me,P),he=new DM(Te),Ne=new sw(y,E,$,se,Me,mt,he),ye=new Pw(y,Te),Ee=new aw,nt=new dw(se),He=new RM(y,E,$,me,ne,d,c),Le=new gw(y,ne,Me),V=new Lw(L,ke,Me,me),De=new PM(L,se,ke),ot=new kM(L,se,ke),ke.programs=Ne.programs,y.capabilities=Me,y.extensions=se,y.properties=Te,y.renderLists=Ee,y.shadowMap=Le,y.state=me,y.info=ke}_e();const J=new Rw(y,L);this.xr=J,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const R=se.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=se.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(R){R!==void 0&&(N=R,this.setSize(z,B,!1))},this.getSize=function(R){return R.set(z,B)},this.setSize=function(R,H,Z=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=R,B=H,t.width=Math.floor(R*N),t.height=Math.floor(H*N),Z===!0&&(t.style.width=R+"px",t.style.height=H+"px"),this.setViewport(0,0,R,H)},this.getDrawingBufferSize=function(R){return R.set(z*N,B*N).floor()},this.setDrawingBufferSize=function(R,H,Z){z=R,B=H,N=Z,t.width=Math.floor(R*Z),t.height=Math.floor(H*Z),this.setViewport(0,0,R,H)},this.getCurrentViewport=function(R){return R.copy(C)},this.getViewport=function(R){return R.copy(Q)},this.setViewport=function(R,H,Z,j){R.isVector4?Q.set(R.x,R.y,R.z,R.w):Q.set(R,H,Z,j),me.viewport(C.copy(Q).multiplyScalar(N).round())},this.getScissor=function(R){return R.copy(le)},this.setScissor=function(R,H,Z,j){R.isVector4?le.set(R.x,R.y,R.z,R.w):le.set(R,H,Z,j),me.scissor(U.copy(le).multiplyScalar(N).round())},this.getScissorTest=function(){return ge},this.setScissorTest=function(R){me.setScissorTest(ge=R)},this.setOpaqueSort=function(R){W=R},this.setTransparentSort=function(R){K=R},this.getClearColor=function(R){return R.copy(He.getClearColor())},this.setClearColor=function(){He.setClearColor.apply(He,arguments)},this.getClearAlpha=function(){return He.getClearAlpha()},this.setClearAlpha=function(){He.setClearAlpha.apply(He,arguments)},this.clear=function(R=!0,H=!0,Z=!0){let j=0;if(R){let G=!1;if(T!==null){const fe=T.texture.format;G=fe===Ah||fe===Sh||fe===Fa}if(G){const fe=T.texture.type,we=fe===Wn||fe===Gi||fe===no||fe===er||fe===bh||fe===wh,Fe=He.getClearColor(),ze=He.getClearAlpha(),Xe=Fe.r,Ze=Fe.g,Oe=Fe.b;we?(p[0]=Xe,p[1]=Ze,p[2]=Oe,p[3]=ze,L.clearBufferuiv(L.COLOR,0,p)):(x[0]=Xe,x[1]=Ze,x[2]=Oe,x[3]=ze,L.clearBufferiv(L.COLOR,0,x))}else j|=L.COLOR_BUFFER_BIT}H&&(j|=L.DEPTH_BUFFER_BIT),Z&&(j|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",re,!1),t.removeEventListener("webglcontextrestored",Se,!1),t.removeEventListener("webglcontextcreationerror",be,!1),Ee.dispose(),nt.dispose(),Te.dispose(),E.dispose(),$.dispose(),ne.dispose(),mt.dispose(),V.dispose(),Ne.dispose(),J.dispose(),J.removeEventListener("sessionstart",Gd),J.removeEventListener("sessionend",Wd),vs.stop()};function re(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function Se(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const R=ke.autoReset,H=Le.enabled,Z=Le.autoUpdate,j=Le.needsUpdate,G=Le.type;_e(),ke.autoReset=R,Le.enabled=H,Le.autoUpdate=Z,Le.needsUpdate=j,Le.type=G}function be(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Ke(R){const H=R.target;H.removeEventListener("dispose",Ke),Tt(H)}function Tt(R){Zt(R),Te.remove(R)}function Zt(R){const H=Te.get(R).programs;H!==void 0&&(H.forEach(function(Z){Ne.releaseProgram(Z)}),R.isShaderMaterial&&Ne.releaseShaderCache(R))}this.renderBufferDirect=function(R,H,Z,j,G,fe){H===null&&(H=Y);const we=G.isMesh&&G.matrixWorld.determinant()<0,Fe=gv(R,H,Z,j,G);me.setMaterial(j,we);let ze=Z.index,Xe=1;if(j.wireframe===!0){if(ze=oe.getWireframeAttribute(Z),ze===void 0)return;Xe=2}const Ze=Z.drawRange,Oe=Z.attributes.position;let ct=Ze.start*Xe,gt=(Ze.start+Ze.count)*Xe;fe!==null&&(ct=Math.max(ct,fe.start*Xe),gt=Math.min(gt,(fe.start+fe.count)*Xe)),ze!==null?(ct=Math.max(ct,0),gt=Math.min(gt,ze.count)):Oe!=null&&(ct=Math.max(ct,0),gt=Math.min(gt,Oe.count));const xt=gt-ct;if(xt<0||xt===1/0)return;mt.setup(G,j,Fe,Z,ze);let mn,ut=De;if(ze!==null&&(mn=te.get(ze),ut=ot,ut.setIndex(mn)),G.isMesh)j.wireframe===!0?(me.setLineWidth(j.wireframeLinewidth*q()),ut.setMode(L.LINES)):ut.setMode(L.TRIANGLES);else if(G.isLine){let Be=j.linewidth;Be===void 0&&(Be=1),me.setLineWidth(Be*q()),G.isLineSegments?ut.setMode(L.LINES):G.isLineLoop?ut.setMode(L.LINE_LOOP):ut.setMode(L.LINE_STRIP)}else G.isPoints?ut.setMode(L.POINTS):G.isSprite&&ut.setMode(L.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)ut.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(se.get("WEBGL_multi_draw"))ut.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const Be=G._multiDrawStarts,Ai=G._multiDrawCounts,ft=G._multiDrawCount,Yn=ze?te.get(ze).bytesPerElement:1,hr=Te.get(j).currentProgram.getUniforms();for(let wn=0;wn<ft;wn++)hr.setValue(L,"_gl_DrawID",wn),ut.render(Be[wn]/Yn,Ai[wn])}else if(G.isInstancedMesh)ut.renderInstances(ct,xt,G.count);else if(Z.isInstancedBufferGeometry){const Be=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ai=Math.min(Z.instanceCount,Be);ut.renderInstances(ct,xt,Ai)}else ut.render(ct,xt)};function dt(R,H,Z){R.transparent===!0&&R.side===Wt&&R.forceSinglePass===!1?(R.side=nn,R.needsUpdate=!0,$a(R,H,Z),R.side=Gn,R.needsUpdate=!0,$a(R,H,Z),R.side=Wt):$a(R,H,Z)}this.compile=function(R,H,Z=null){Z===null&&(Z=R),g=nt.get(Z),g.init(H),v.push(g),Z.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(g.pushLight(G),G.castShadow&&g.pushShadow(G))}),R!==Z&&R.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(g.pushLight(G),G.castShadow&&g.pushShadow(G))}),g.setupLights();const j=new Set;return R.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const fe=G.material;if(fe)if(Array.isArray(fe))for(let we=0;we<fe.length;we++){const Fe=fe[we];dt(Fe,Z,G),j.add(Fe)}else dt(fe,Z,G),j.add(fe)}),v.pop(),g=null,j},this.compileAsync=function(R,H,Z=null){const j=this.compile(R,H,Z);return new Promise(G=>{function fe(){if(j.forEach(function(we){Te.get(we).currentProgram.isReady()&&j.delete(we)}),j.size===0){G(R);return}setTimeout(fe,10)}se.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let qn=null;function Si(R){qn&&qn(R)}function Gd(){vs.stop()}function Wd(){vs.start()}const vs=new Rg;vs.setAnimationLoop(Si),typeof self<"u"&&vs.setContext(self),this.setAnimationLoop=function(R){qn=R,J.setAnimationLoop(R),R===null?vs.stop():vs.start()},J.addEventListener("sessionstart",Gd),J.addEventListener("sessionend",Wd),this.render=function(R,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(H),H=J.getCamera()),R.isScene===!0&&R.onBeforeRender(y,R,H,T),g=nt.get(R,v.length),g.init(H),v.push(g),Re.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),X.setFromProjectionMatrix(Re),ue=this.localClippingEnabled,ee=he.init(this.clippingPlanes,ue),m=Ee.get(R,_.length),m.init(),_.push(m),J.enabled===!0&&J.isPresenting===!0){const fe=y.xr.getDepthSensingMesh();fe!==null&&iu(fe,H,-1/0,y.sortObjects)}iu(R,H,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(W,K),k=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,k&&He.addToRenderList(m,R),this.info.render.frame++,ee===!0&&he.beginShadows();const Z=g.state.shadowsArray;Le.render(Z,R,H),ee===!0&&he.endShadows(),this.info.autoReset===!0&&this.info.reset();const j=m.opaque,G=m.transmissive;if(g.setupLights(),H.isArrayCamera){const fe=H.cameras;if(G.length>0)for(let we=0,Fe=fe.length;we<Fe;we++){const ze=fe[we];qd(j,G,R,ze)}k&&He.render(R);for(let we=0,Fe=fe.length;we<Fe;we++){const ze=fe[we];Xd(m,R,ze,ze.viewport)}}else G.length>0&&qd(j,G,R,H),k&&He.render(R),Xd(m,R,H);T!==null&&(P.updateMultisampleRenderTarget(T),P.updateRenderTargetMipmap(T)),R.isScene===!0&&R.onAfterRender(y,R,H),mt.resetDefaultState(),M=-1,b=null,v.pop(),v.length>0?(g=v[v.length-1],ee===!0&&he.setGlobalState(y.clippingPlanes,g.state.camera)):g=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function iu(R,H,Z,j){if(R.visible===!1)return;if(R.layers.test(H.layers)){if(R.isGroup)Z=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(H);else if(R.isLight)g.pushLight(R),R.castShadow&&g.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||X.intersectsSprite(R)){j&&Ue.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Re);const we=ne.update(R),Fe=R.material;Fe.visible&&m.push(R,we,Fe,Z,Ue.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||X.intersectsObject(R))){const we=ne.update(R),Fe=R.material;if(j&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ue.copy(R.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),Ue.copy(we.boundingSphere.center)),Ue.applyMatrix4(R.matrixWorld).applyMatrix4(Re)),Array.isArray(Fe)){const ze=we.groups;for(let Xe=0,Ze=ze.length;Xe<Ze;Xe++){const Oe=ze[Xe],ct=Fe[Oe.materialIndex];ct&&ct.visible&&m.push(R,we,ct,Z,Ue.z,Oe)}}else Fe.visible&&m.push(R,we,Fe,Z,Ue.z,null)}}const fe=R.children;for(let we=0,Fe=fe.length;we<Fe;we++)iu(fe[we],H,Z,j)}function Xd(R,H,Z,j){const G=R.opaque,fe=R.transmissive,we=R.transparent;g.setupLightsView(Z),ee===!0&&he.setGlobalState(y.clippingPlanes,Z),j&&me.viewport(C.copy(j)),G.length>0&&Ya(G,H,Z),fe.length>0&&Ya(fe,H,Z),we.length>0&&Ya(we,H,Z),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function qd(R,H,Z,j){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[j.id]===void 0&&(g.state.transmissionRenderTarget[j.id]=new dn(1,1,{generateMipmaps:!0,type:se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float")?ds:Wn,minFilter:Rn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:et.workingColorSpace}));const fe=g.state.transmissionRenderTarget[j.id],we=j.viewport||C;fe.setSize(we.z,we.w);const Fe=y.getRenderTarget();y.setRenderTarget(fe),y.getClearColor(F),O=y.getClearAlpha(),O<1&&y.setClearColor(16777215,.5),y.clear(),k&&He.render(Z);const ze=y.toneMapping;y.toneMapping=Oi;const Xe=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),g.setupLightsView(j),ee===!0&&he.setGlobalState(y.clippingPlanes,j),Ya(R,Z,j),P.updateMultisampleRenderTarget(fe),P.updateRenderTargetMipmap(fe),se.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let Oe=0,ct=H.length;Oe<ct;Oe++){const gt=H[Oe],xt=gt.object,mn=gt.geometry,ut=gt.material,Be=gt.group;if(ut.side===Wt&&xt.layers.test(j.layers)){const Ai=ut.side;ut.side=nn,ut.needsUpdate=!0,Yd(xt,Z,j,mn,ut,Be),ut.side=Ai,ut.needsUpdate=!0,Ze=!0}}Ze===!0&&(P.updateMultisampleRenderTarget(fe),P.updateRenderTargetMipmap(fe))}y.setRenderTarget(Fe),y.setClearColor(F,O),Xe!==void 0&&(j.viewport=Xe),y.toneMapping=ze}function Ya(R,H,Z){const j=H.isScene===!0?H.overrideMaterial:null;for(let G=0,fe=R.length;G<fe;G++){const we=R[G],Fe=we.object,ze=we.geometry,Xe=j===null?we.material:j,Ze=we.group;Fe.layers.test(Z.layers)&&Yd(Fe,H,Z,ze,Xe,Ze)}}function Yd(R,H,Z,j,G,fe){R.onBeforeRender(y,H,Z,j,G,fe),R.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),G.onBeforeRender(y,H,Z,j,R,fe),G.transparent===!0&&G.side===Wt&&G.forceSinglePass===!1?(G.side=nn,G.needsUpdate=!0,y.renderBufferDirect(Z,H,j,G,R,fe),G.side=Gn,G.needsUpdate=!0,y.renderBufferDirect(Z,H,j,G,R,fe),G.side=Wt):y.renderBufferDirect(Z,H,j,G,R,fe),R.onAfterRender(y,H,Z,j,G,fe)}function $a(R,H,Z){H.isScene!==!0&&(H=Y);const j=Te.get(R),G=g.state.lights,fe=g.state.shadowsArray,we=G.state.version,Fe=Ne.getParameters(R,G.state,fe,H,Z),ze=Ne.getProgramCacheKey(Fe);let Xe=j.programs;j.environment=R.isMeshStandardMaterial?H.environment:null,j.fog=H.fog,j.envMap=(R.isMeshStandardMaterial?$:E).get(R.envMap||j.environment),j.envMapRotation=j.environment!==null&&R.envMap===null?H.environmentRotation:R.envMapRotation,Xe===void 0&&(R.addEventListener("dispose",Ke),Xe=new Map,j.programs=Xe);let Ze=Xe.get(ze);if(Ze!==void 0){if(j.currentProgram===Ze&&j.lightsStateVersion===we)return Kd(R,Fe),Ze}else Fe.uniforms=Ne.getUniforms(R),R.onBeforeCompile(Fe,y),Ze=Ne.acquireProgram(Fe,ze),Xe.set(ze,Ze),j.uniforms=Fe.uniforms;const Oe=j.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Oe.clippingPlanes=he.uniform),Kd(R,Fe),j.needsLights=vv(R),j.lightsStateVersion=we,j.needsLights&&(Oe.ambientLightColor.value=G.state.ambient,Oe.lightProbe.value=G.state.probe,Oe.directionalLights.value=G.state.directional,Oe.directionalLightShadows.value=G.state.directionalShadow,Oe.spotLights.value=G.state.spot,Oe.spotLightShadows.value=G.state.spotShadow,Oe.rectAreaLights.value=G.state.rectArea,Oe.ltc_1.value=G.state.rectAreaLTC1,Oe.ltc_2.value=G.state.rectAreaLTC2,Oe.pointLights.value=G.state.point,Oe.pointLightShadows.value=G.state.pointShadow,Oe.hemisphereLights.value=G.state.hemi,Oe.directionalShadowMap.value=G.state.directionalShadowMap,Oe.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Oe.spotShadowMap.value=G.state.spotShadowMap,Oe.spotLightMatrix.value=G.state.spotLightMatrix,Oe.spotLightMap.value=G.state.spotLightMap,Oe.pointShadowMap.value=G.state.pointShadowMap,Oe.pointShadowMatrix.value=G.state.pointShadowMatrix),j.currentProgram=Ze,j.uniformsList=null,Ze}function $d(R){if(R.uniformsList===null){const H=R.currentProgram.getUniforms();R.uniformsList=dl.seqWithValue(H.seq,R.uniforms)}return R.uniformsList}function Kd(R,H){const Z=Te.get(R);Z.outputColorSpace=H.outputColorSpace,Z.batching=H.batching,Z.batchingColor=H.batchingColor,Z.instancing=H.instancing,Z.instancingColor=H.instancingColor,Z.instancingMorph=H.instancingMorph,Z.skinning=H.skinning,Z.morphTargets=H.morphTargets,Z.morphNormals=H.morphNormals,Z.morphColors=H.morphColors,Z.morphTargetsCount=H.morphTargetsCount,Z.numClippingPlanes=H.numClippingPlanes,Z.numIntersection=H.numClipIntersection,Z.vertexAlphas=H.vertexAlphas,Z.vertexTangents=H.vertexTangents,Z.toneMapping=H.toneMapping}function gv(R,H,Z,j,G){H.isScene!==!0&&(H=Y),P.resetTextureUnits();const fe=H.fog,we=j.isMeshStandardMaterial?H.environment:null,Fe=T===null?y.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Kt,ze=(j.isMeshStandardMaterial?$:E).get(j.envMap||we),Xe=j.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Ze=!!Z.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Oe=!!Z.morphAttributes.position,ct=!!Z.morphAttributes.normal,gt=!!Z.morphAttributes.color;let xt=Oi;j.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(xt=y.toneMapping);const mn=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,ut=mn!==void 0?mn.length:0,Be=Te.get(j),Ai=g.state.lights;if(ee===!0&&(ue===!0||R!==b)){const Un=R===b&&j.id===M;he.setState(j,R,Un)}let ft=!1;j.version===Be.__version?(Be.needsLights&&Be.lightsStateVersion!==Ai.state.version||Be.outputColorSpace!==Fe||G.isBatchedMesh&&Be.batching===!1||!G.isBatchedMesh&&Be.batching===!0||G.isBatchedMesh&&Be.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Be.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Be.instancing===!1||!G.isInstancedMesh&&Be.instancing===!0||G.isSkinnedMesh&&Be.skinning===!1||!G.isSkinnedMesh&&Be.skinning===!0||G.isInstancedMesh&&Be.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Be.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Be.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Be.instancingMorph===!1&&G.morphTexture!==null||Be.envMap!==ze||j.fog===!0&&Be.fog!==fe||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==he.numPlanes||Be.numIntersection!==he.numIntersection)||Be.vertexAlphas!==Xe||Be.vertexTangents!==Ze||Be.morphTargets!==Oe||Be.morphNormals!==ct||Be.morphColors!==gt||Be.toneMapping!==xt||Be.morphTargetsCount!==ut)&&(ft=!0):(ft=!0,Be.__version=j.version);let Yn=Be.currentProgram;ft===!0&&(Yn=$a(j,H,G));let hr=!1,wn=!1,xo=!1;const vt=Yn.getUniforms(),ci=Be.uniforms;if(me.useProgram(Yn.program)&&(hr=!0,wn=!0,xo=!0),j.id!==M&&(M=j.id,wn=!0),hr||b!==R){me.buffers.depth.getReversed()?(ae.copy(R.projectionMatrix),yy(ae),_y(ae),vt.setValue(L,"projectionMatrix",ae)):vt.setValue(L,"projectionMatrix",R.projectionMatrix),vt.setValue(L,"viewMatrix",R.matrixWorldInverse);const Xi=vt.map.cameraPosition;Xi!==void 0&&Xi.setValue(L,Ie.setFromMatrixPosition(R.matrixWorld)),Me.logarithmicDepthBuffer&&vt.setValue(L,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&vt.setValue(L,"isOrthographic",R.isOrthographicCamera===!0),b!==R&&(b=R,wn=!0,xo=!0)}if(G.isSkinnedMesh){vt.setOptional(L,G,"bindMatrix"),vt.setOptional(L,G,"bindMatrixInverse");const Un=G.skeleton;Un&&(Un.boneTexture===null&&Un.computeBoneTexture(),vt.setValue(L,"boneTexture",Un.boneTexture,P))}G.isBatchedMesh&&(vt.setOptional(L,G,"batchingTexture"),vt.setValue(L,"batchingTexture",G._matricesTexture,P),vt.setOptional(L,G,"batchingIdTexture"),vt.setValue(L,"batchingIdTexture",G._indirectTexture,P),vt.setOptional(L,G,"batchingColorTexture"),G._colorsTexture!==null&&vt.setValue(L,"batchingColorTexture",G._colorsTexture,P));const vo=Z.morphAttributes;if((vo.position!==void 0||vo.normal!==void 0||vo.color!==void 0)&&We.update(G,Z,Yn),(wn||Be.receiveShadow!==G.receiveShadow)&&(Be.receiveShadow=G.receiveShadow,vt.setValue(L,"receiveShadow",G.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(ci.envMap.value=ze,ci.flipEnvMap.value=ze.isCubeTexture&&ze.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&H.environment!==null&&(ci.envMapIntensity.value=H.environmentIntensity),wn&&(vt.setValue(L,"toneMappingExposure",y.toneMappingExposure),Be.needsLights&&xv(ci,xo),fe&&j.fog===!0&&ye.refreshFogUniforms(ci,fe),ye.refreshMaterialUniforms(ci,j,N,B,g.state.transmissionRenderTarget[R.id]),dl.upload(L,$d(Be),ci,P)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(dl.upload(L,$d(Be),ci,P),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&vt.setValue(L,"center",G.center),vt.setValue(L,"modelViewMatrix",G.modelViewMatrix),vt.setValue(L,"normalMatrix",G.normalMatrix),vt.setValue(L,"modelMatrix",G.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){const Un=j.uniformsGroups;for(let Xi=0,qi=Un.length;Xi<qi;Xi++){const Zd=Un[Xi];V.update(Zd,Yn),V.bind(Zd,Yn)}}return Yn}function xv(R,H){R.ambientLightColor.needsUpdate=H,R.lightProbe.needsUpdate=H,R.directionalLights.needsUpdate=H,R.directionalLightShadows.needsUpdate=H,R.pointLights.needsUpdate=H,R.pointLightShadows.needsUpdate=H,R.spotLights.needsUpdate=H,R.spotLightShadows.needsUpdate=H,R.rectAreaLights.needsUpdate=H,R.hemisphereLights.needsUpdate=H}function vv(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(R,H,Z){Te.get(R.texture).__webglTexture=H,Te.get(R.depthTexture).__webglTexture=Z;const j=Te.get(R);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=Z===void 0,j.__autoAllocateDepthBuffer||se.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,H){const Z=Te.get(R);Z.__webglFramebuffer=H,Z.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(R,H=0,Z=0){T=R,S=H,A=Z;let j=!0,G=null,fe=!1,we=!1;if(R){const ze=Te.get(R);if(ze.__useDefaultFramebuffer!==void 0)me.bindFramebuffer(L.FRAMEBUFFER,null),j=!1;else if(ze.__webglFramebuffer===void 0)P.setupRenderTarget(R);else if(ze.__hasExternalTextures)P.rebindTextures(R,Te.get(R.texture).__webglTexture,Te.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Oe=R.depthTexture;if(ze.__boundDepthTexture!==Oe){if(Oe!==null&&Te.has(Oe)&&(R.width!==Oe.image.width||R.height!==Oe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(R)}}const Xe=R.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(we=!0);const Ze=Te.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ze[H])?G=Ze[H][Z]:G=Ze[H],fe=!0):R.samples>0&&P.useMultisampledRTT(R)===!1?G=Te.get(R).__webglMultisampledFramebuffer:Array.isArray(Ze)?G=Ze[Z]:G=Ze,C.copy(R.viewport),U.copy(R.scissor),D=R.scissorTest}else C.copy(Q).multiplyScalar(N).floor(),U.copy(le).multiplyScalar(N).floor(),D=ge;if(me.bindFramebuffer(L.FRAMEBUFFER,G)&&j&&me.drawBuffers(R,G),me.viewport(C),me.scissor(U),me.setScissorTest(D),fe){const ze=Te.get(R.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+H,ze.__webglTexture,Z)}else if(we){const ze=Te.get(R.texture),Xe=H||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,ze.__webglTexture,Z||0,Xe)}M=-1},this.readRenderTargetPixels=function(R,H,Z,j,G,fe,we){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=Te.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&we!==void 0&&(Fe=Fe[we]),Fe){me.bindFramebuffer(L.FRAMEBUFFER,Fe);try{const ze=R.texture,Xe=ze.format,Ze=ze.type;if(!Me.textureFormatReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Me.textureTypeReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=R.width-j&&Z>=0&&Z<=R.height-G&&L.readPixels(H,Z,j,G,Qe.convert(Xe),Qe.convert(Ze),fe)}finally{const ze=T!==null?Te.get(T).__webglFramebuffer:null;me.bindFramebuffer(L.FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(R,H,Z,j,G,fe,we){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=Te.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&we!==void 0&&(Fe=Fe[we]),Fe){const ze=R.texture,Xe=ze.format,Ze=ze.type;if(!Me.textureFormatReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Me.textureTypeReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(H>=0&&H<=R.width-j&&Z>=0&&Z<=R.height-G){me.bindFramebuffer(L.FRAMEBUFFER,Fe);const Oe=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Oe),L.bufferData(L.PIXEL_PACK_BUFFER,fe.byteLength,L.STREAM_READ),L.readPixels(H,Z,j,G,Qe.convert(Xe),Qe.convert(Ze),0);const ct=T!==null?Te.get(T).__webglFramebuffer:null;me.bindFramebuffer(L.FRAMEBUFFER,ct);const gt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await vy(L,gt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Oe),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,fe),L.deleteBuffer(Oe),L.deleteSync(gt),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,H=null,Z=0){R.isTexture!==!0&&(Go("WebGLRenderer: copyFramebufferToTexture function signature has changed."),H=arguments[0]||null,R=arguments[1]);const j=Math.pow(2,-Z),G=Math.floor(R.image.width*j),fe=Math.floor(R.image.height*j),we=H!==null?H.x:0,Fe=H!==null?H.y:0;P.setTexture2D(R,0),L.copyTexSubImage2D(L.TEXTURE_2D,Z,0,0,we,Fe,G,fe),me.unbindTexture()},this.copyTextureToTexture=function(R,H,Z=null,j=null,G=0){R.isTexture!==!0&&(Go("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,R=arguments[1],H=arguments[2],G=arguments[3]||0,Z=null);let fe,we,Fe,ze,Xe,Ze,Oe,ct,gt;const xt=R.isCompressedTexture?R.mipmaps[G]:R.image;Z!==null?(fe=Z.max.x-Z.min.x,we=Z.max.y-Z.min.y,Fe=Z.isBox3?Z.max.z-Z.min.z:1,ze=Z.min.x,Xe=Z.min.y,Ze=Z.isBox3?Z.min.z:0):(fe=xt.width,we=xt.height,Fe=xt.depth||1,ze=0,Xe=0,Ze=0),j!==null?(Oe=j.x,ct=j.y,gt=j.z):(Oe=0,ct=0,gt=0);const mn=Qe.convert(H.format),ut=Qe.convert(H.type);let Be;H.isData3DTexture?(P.setTexture3D(H,0),Be=L.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(P.setTexture2DArray(H,0),Be=L.TEXTURE_2D_ARRAY):(P.setTexture2D(H,0),Be=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,H.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,H.unpackAlignment);const Ai=L.getParameter(L.UNPACK_ROW_LENGTH),ft=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Yn=L.getParameter(L.UNPACK_SKIP_PIXELS),hr=L.getParameter(L.UNPACK_SKIP_ROWS),wn=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,xt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,xt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,ze),L.pixelStorei(L.UNPACK_SKIP_ROWS,Xe),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ze);const xo=R.isDataArrayTexture||R.isData3DTexture,vt=H.isDataArrayTexture||H.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){const ci=Te.get(R),vo=Te.get(H),Un=Te.get(ci.__renderTarget),Xi=Te.get(vo.__renderTarget);me.bindFramebuffer(L.READ_FRAMEBUFFER,Un.__webglFramebuffer),me.bindFramebuffer(L.DRAW_FRAMEBUFFER,Xi.__webglFramebuffer);for(let qi=0;qi<Fe;qi++)xo&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Te.get(R).__webglTexture,G,Ze+qi),R.isDepthTexture?(vt&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Te.get(H).__webglTexture,G,gt+qi),L.blitFramebuffer(ze,Xe,fe,we,Oe,ct,fe,we,L.DEPTH_BUFFER_BIT,L.NEAREST)):vt?L.copyTexSubImage3D(Be,G,Oe,ct,gt+qi,ze,Xe,fe,we):L.copyTexSubImage2D(Be,G,Oe,ct,gt+qi,ze,Xe,fe,we);me.bindFramebuffer(L.READ_FRAMEBUFFER,null),me.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else vt?R.isDataTexture||R.isData3DTexture?L.texSubImage3D(Be,G,Oe,ct,gt,fe,we,Fe,mn,ut,xt.data):H.isCompressedArrayTexture?L.compressedTexSubImage3D(Be,G,Oe,ct,gt,fe,we,Fe,mn,xt.data):L.texSubImage3D(Be,G,Oe,ct,gt,fe,we,Fe,mn,ut,xt):R.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,G,Oe,ct,fe,we,mn,ut,xt.data):R.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,G,Oe,ct,xt.width,xt.height,mn,xt.data):L.texSubImage2D(L.TEXTURE_2D,G,Oe,ct,fe,we,mn,ut,xt);L.pixelStorei(L.UNPACK_ROW_LENGTH,Ai),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ft),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Yn),L.pixelStorei(L.UNPACK_SKIP_ROWS,hr),L.pixelStorei(L.UNPACK_SKIP_IMAGES,wn),G===0&&H.generateMipmaps&&L.generateMipmap(Be),me.unbindTexture()},this.copyTextureToTexture3D=function(R,H,Z=null,j=null,G=0){return R.isTexture!==!0&&(Go("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Z=arguments[0]||null,j=arguments[1]||null,R=arguments[2],H=arguments[3],G=arguments[4]||0),Go('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,H,Z,j,G)},this.initRenderTarget=function(R){Te.get(R).__webglFramebuffer===void 0&&P.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?P.setTextureCube(R,0):R.isData3DTexture?P.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?P.setTexture2DArray(R,0):P.setTexture2D(R,0),me.unbindTexture()},this.resetState=function(){S=0,A=0,T=null,me.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=et._getDrawingBufferColorSpace(e),t.unpackColorSpace=et._getUnpackColorSpace()}}class Lh{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new pe(e),this.density=t}clone(){return new Lh(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Dh{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new pe(e),this.near=t,this.far=n}clone(){return new Dh(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Uh extends rt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new sn,this.environmentIntensity=1,this.environmentRotation=new sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Ba{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ma,this.updateRanges=[],this.version=0,this.uuid=Ln()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ln()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ln()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const on=new I;class _i{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix4(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyNormalMatrix(e),this.setXYZ(t,on.x,on.y,on.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.transformDirection(e),this.setXYZ(t,on.x,on.y,on.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=un(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=$e(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=$e(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=$e(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=$e(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=$e(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=un(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=un(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=un(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=un(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=$e(t,this.array),n=$e(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=$e(t,this.array),n=$e(n,this.array),i=$e(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=$e(t,this.array),n=$e(n,this.array),i=$e(i,this.array),r=$e(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Pe(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new _i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class pd extends Bt{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new pe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Sr;const wo=new I,Ar=new I,Tr=new I,Er=new ie,So=new ie,zg=new Ae,gc=new I,Ao=new I,xc=new I,Gp=new ie,Lu=new ie,Wp=new ie;class Og extends rt{constructor(e=new pd){if(super(),this.isSprite=!0,this.type="Sprite",Sr===void 0){Sr=new Ve;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ba(t,5);Sr.setIndex([0,1,2,0,2,3]),Sr.setAttribute("position",new _i(n,3,0,!1)),Sr.setAttribute("uv",new _i(n,2,3,!1))}this.geometry=Sr,this.material=e,this.center=new ie(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ar.setFromMatrixScale(this.matrixWorld),zg.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Tr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ar.multiplyScalar(-Tr.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const o=this.center;vc(gc.set(-.5,-.5,0),Tr,o,Ar,i,r),vc(Ao.set(.5,-.5,0),Tr,o,Ar,i,r),vc(xc.set(.5,.5,0),Tr,o,Ar,i,r),Gp.set(0,0),Lu.set(1,0),Wp.set(1,1);let a=e.ray.intersectTriangle(gc,Ao,xc,!1,wo);if(a===null&&(vc(Ao.set(-.5,.5,0),Tr,o,Ar,i,r),Lu.set(0,1),a=e.ray.intersectTriangle(gc,xc,Ao,!1,wo),a===null))return;const c=e.ray.origin.distanceTo(wo);c<e.near||c>e.far||t.push({distance:c,point:wo.clone(),uv:bn.getInterpolation(wo,gc,Ao,xc,Gp,Lu,Wp,new ie),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function vc(s,e,t,n,i,r){Er.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(So.x=r*Er.x-i*Er.y,So.y=i*Er.x+r*Er.y):So.copy(Er),s.copy(e),s.x+=So.x,s.y+=So.y,s.applyMatrix4(zg)}const yc=new I,Xp=new I;class Bg extends rt{constructor(){super(),this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]},isLOD:{value:!0}}),this.autoUpdate=!0}copy(e){super.copy(e,!1);const t=e.levels;for(let n=0,i=t.length;n<i;n++){const r=t[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=e.autoUpdate,this}addLevel(e,t=0,n=0){t=Math.abs(t);const i=this.levels;let r;for(r=0;r<i.length&&!(t<i[r].distance);r++);return i.splice(r,0,{distance:t,hysteresis:n,object:e}),this.add(e),this}removeLevel(e){const t=this.levels;for(let n=0;n<t.length;n++)if(t[n].distance===e){const i=t.splice(n,1);return this.remove(i[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(e){const t=this.levels;if(t.length>0){let n,i;for(n=1,i=t.length;n<i;n++){let r=t[n].distance;if(t[n].object.visible&&(r-=r*t[n].hysteresis),e<r)break}return t[n-1].object}return null}raycast(e,t){if(this.levels.length>0){yc.setFromMatrixPosition(this.matrixWorld);const i=e.ray.origin.distanceTo(yc);this.getObjectForDistance(i).raycast(e,t)}}update(e){const t=this.levels;if(t.length>1){yc.setFromMatrixPosition(e.matrixWorld),Xp.setFromMatrixPosition(this.matrixWorld);const n=yc.distanceTo(Xp)/e.zoom;t[0].object.visible=!0;let i,r;for(i=1,r=t.length;i<r;i++){let o=t[i].distance;if(t[i].object.visible&&(o-=o*t[i].hysteresis),n>=o)t[i-1].object.visible=!1,t[i].object.visible=!0;else break}for(this._currentLevel=i-1;i<r;i++)t[i].object.visible=!1}}toJSON(e){const t=super.toJSON(e);this.autoUpdate===!1&&(t.object.autoUpdate=!1),t.object.levels=[];const n=this.levels;for(let i=0,r=n.length;i<r;i++){const o=n[i];t.object.levels.push({object:o.object.uuid,distance:o.distance,hysteresis:o.hysteresis})}return t}}const qp=new I,Yp=new Je,$p=new Je,Dw=new I,Kp=new Ae,_c=new I,Du=new Ot,Zp=new Ae,Uu=new ho;class md extends st{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=wf,this.bindMatrix=new Ae,this.bindMatrixInverse=new Ae,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new $t),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,_c),this.boundingBox.expandByPoint(_c)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ot),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,_c),this.boundingSphere.expandByPoint(_c)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Du.copy(this.boundingSphere),Du.applyMatrix4(i),e.ray.intersectsSphere(Du)!==!1&&(Zp.copy(i).invert(),Uu.copy(e.ray).applyMatrix4(Zp),!(this.boundingBox!==null&&Uu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Uu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new Je,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===wf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===rg?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;Yp.fromBufferAttribute(i.attributes.skinIndex,e),$p.fromBufferAttribute(i.attributes.skinWeight,e),qp.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const o=$p.getComponent(r);if(o!==0){const a=Yp.getComponent(r);Kp.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Dw.copy(qp).applyMatrix4(Kp),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Nh extends rt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Hn extends wt{constructor(e=null,t=1,n=1,i,r,o,a,c,l=zt,h=zt,u,f){super(null,o,a,c,l,h,i,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const jp=new Ae,Uw=new Ae;class ka{constructor(e=[],t=[]){this.uuid=Ln(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ae)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Ae;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){const a=e[r]?e[r].matrixWorld:Uw;jp.multiplyMatrices(a,t[r]),jp.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new ka(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Hn(t,e,e,qt,fn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const r=e.bones[n];let o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Nh),this.bones.push(o),this.boneInverses.push(new Ae().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){const o=t[i];e.bones.push(o.uuid);const a=n[i];e.boneInverses.push(a.toArray())}return e}}class ni extends Pe{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Cr=new Ae,Jp=new Ae,Mc=[],Qp=new $t,Nw=new Ae,To=new st,Eo=new Ot;class Dn extends st{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ni(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Nw)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new $t),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Cr),Qp.copy(e.boundingBox).applyMatrix4(Cr),this.boundingBox.union(Qp)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ot),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Cr),Eo.copy(e.boundingSphere).applyMatrix4(Cr),this.boundingSphere.union(Eo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(To.geometry=this.geometry,To.material=this.material,To.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Eo.copy(this.boundingSphere),Eo.applyMatrix4(n),e.ray.intersectsSphere(Eo)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Cr),Jp.multiplyMatrices(n,Cr),To.matrixWorld=Jp,To.raycast(e,Mc);for(let o=0,a=Mc.length;o<a;o++){const c=Mc[o];c.instanceId=r,c.object=this,t.push(c)}Mc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ni(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Hn(new Float32Array(i*this.count),i,this.count,Na,fn));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}function Nu(s,e){return s-e}function Fw(s,e){return s.z-e.z}function zw(s,e){return e.z-s.z}class Ow{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,i){const r=this.pool,o=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});const a=r[this.index];o.push(a),this.index++,a.start=e,a.count=t,a.z=n,a.index=i}reset(){this.list.length=0,this.index=0}}const gn=new Ae,Bw=new pe(1,1,1),Fu=new uo,bc=new $t,As=new Ot,Co=new I,em=new I,kw=new I,zu=new Ow,Qt=new st,wc=[];function Vw(s,e,t=0){const n=e.itemSize;if(s.isInterleavedBufferAttribute||s.array.constructor!==e.array.constructor){const i=s.count;for(let r=0;r<i;r++)for(let o=0;o<n;o++)e.setComponent(r+t,o,s.getComponent(r,o))}else e.array.set(s.array,t*n);e.needsUpdate=!0}function Ts(s,e){if(s.constructor!==e.constructor){const t=Math.min(s.length,e.length);for(let n=0;n<t;n++)e[n]=s[n]}else{const t=Math.min(s.length,e.length);e.set(new s.constructor(s.buffer,0,t))}}class kg extends st{get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}constructor(e,t,n=t*2,i){super(new Ve,i),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawInstances=null,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4),n=new Hn(t,e,e,qt,fn);this._matricesTexture=n}_initIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);const t=new Uint32Array(e*e),n=new Hn(t,e,e,Fa,Gi);this._indirectTexture=n}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);const t=new Float32Array(e*e*4).fill(1),n=new Hn(t,e,e,qt,fn);n.colorSpace=et.workingColorSpace,this._colorsTexture=n}_initializeGeometry(e){const t=this.geometry,n=this._maxVertexCount,i=this._maxIndexCount;if(this._geometryInitialized===!1){for(const r in e.attributes){const o=e.getAttribute(r),{array:a,itemSize:c,normalized:l}=o,h=new a.constructor(n*c),u=new Pe(h,c,l);t.setAttribute(r,u)}if(e.getIndex()!==null){const r=n>65535?new Uint32Array(i):new Uint16Array(i);t.setIndex(new Pe(r,1))}this._geometryInitialized=!0}}_validateGeometry(e){const t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('BatchedMesh: All geometries must consistently have "index".');for(const n in t.attributes){if(!e.hasAttribute(n))throw new Error(`BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);const i=e.getAttribute(n),r=t.getAttribute(n);if(i.itemSize!==r.itemSize||i.normalized!==r.normalized)throw new Error("BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $t);const e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let n=0,i=t.length;n<i;n++){if(t[n].active===!1)continue;const r=t[n].geometryIndex;this.getMatrixAt(n,gn),this.getBoundingBoxAt(r,bc).applyMatrix4(gn),e.union(bc)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ot);const e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let n=0,i=t.length;n<i;n++){if(t[n].active===!1)continue;const r=t[n].geometryIndex;this.getMatrixAt(n,gn),this.getBoundingSphereAt(r,As).applyMatrix4(gn),e.union(As)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("BatchedMesh: Maximum item count reached.");const n={visible:!0,active:!0,geometryIndex:e};let i=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(Nu),i=this._availableInstanceIds.shift(),this._instanceInfo[i]=n):(i=this._instanceInfo.length,this._instanceInfo.push(n));const r=this._matricesTexture;gn.identity().toArray(r.image.data,i*16),r.needsUpdate=!0;const o=this._colorsTexture;return o&&(Bw.toArray(o.image.data,i*4),o.needsUpdate=!0),this._visibilityChanged=!0,i}addGeometry(e,t=-1,n=-1){this._initializeGeometry(e),this._validateGeometry(e);const i={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;i.vertexStart=this._nextVertexStart,i.reservedVertexCount=t===-1?e.getAttribute("position").count:t;const o=e.getIndex();if(o!==null&&(i.indexStart=this._nextIndexStart,i.reservedIndexCount=n===-1?o.count:n),i.indexStart!==-1&&i.indexStart+i.reservedIndexCount>this._maxIndexCount||i.vertexStart+i.reservedVertexCount>this._maxVertexCount)throw new Error("BatchedMesh: Reserved space request exceeds the maximum buffer size.");let c;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(Nu),c=this._availableGeometryIds.shift(),r[c]=i):(c=this._geometryCount,this._geometryCount++,r.push(i)),this.setGeometryAt(c,e),this._nextIndexStart=i.indexStart+i.reservedIndexCount,this._nextVertexStart=i.vertexStart+i.reservedVertexCount,c}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);const n=this.geometry,i=n.getIndex()!==null,r=n.getIndex(),o=t.getIndex(),a=this._geometryInfo[e];if(i&&o.count>a.reservedIndexCount||t.attributes.position.count>a.reservedVertexCount)throw new Error("BatchedMesh: Reserved space not large enough for provided geometry.");const c=a.vertexStart,l=a.reservedVertexCount;a.vertexCount=t.getAttribute("position").count;for(const h in n.attributes){const u=t.getAttribute(h),f=n.getAttribute(h);Vw(u,f,c);const d=u.itemSize;for(let p=u.count,x=l;p<x;p++){const m=c+p;for(let g=0;g<d;g++)f.setComponent(m,g,0)}f.needsUpdate=!0,f.addUpdateRange(c*d,l*d)}if(i){const h=a.indexStart,u=a.reservedIndexCount;a.indexCount=t.getIndex().count;for(let f=0;f<o.count;f++)r.setX(h+f,c+o.getX(f));for(let f=o.count,d=u;f<d;f++)r.setX(h+f,c);r.needsUpdate=!0,r.addUpdateRange(h,a.reservedIndexCount)}return a.start=i?a.indexStart:a.vertexStart,a.count=i?a.indexCount:a.vertexCount,a.boundingBox=null,t.boundingBox!==null&&(a.boundingBox=t.boundingBox.clone()),a.boundingSphere=null,t.boundingSphere!==null&&(a.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){const t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;const n=this._instanceInfo;for(let i=0,r=n.length;i<r;i++)n[i].geometryIndex===e&&this.deleteInstance(i);return t[e].active=!1,this._availableGeometryIds.push(e),this._visibilityChanged=!0,this}deleteInstance(e){const t=this._instanceInfo;return e>=t.length||t[e].active===!1?this:(t[e].active=!1,this._availableInstanceIds.push(e),this._visibilityChanged=!0,this)}optimize(){let e=0,t=0;const n=this._geometryInfo,i=n.map((o,a)=>a).sort((o,a)=>n[o].vertexStart-n[a].vertexStart),r=this.geometry;for(let o=0,a=n.length;o<a;o++){const c=i[o],l=n[c];if(l.active!==!1){if(r.index!==null){if(l.indexStart!==t){const{indexStart:h,vertexStart:u,reservedIndexCount:f}=l,d=r.index,p=d.array,x=e-u;for(let m=h;m<h+f;m++)p[m]=p[m]+x;d.array.copyWithin(t,h,h+f),d.addUpdateRange(t,f),l.indexStart=t}t+=l.reservedIndexCount}if(l.vertexStart!==e){const{vertexStart:h,reservedVertexCount:u}=l,f=r.attributes;for(const d in f){const p=f[d],{array:x,itemSize:m}=p;x.copyWithin(e*m,h*m,(h+u)*m),p.addUpdateRange(e*m,u*m)}l.vertexStart=e}e+=l.reservedVertexCount,l.start=r.index?l.indexStart:l.vertexStart,this._nextIndexStart=r.index?l.indexStart+l.reservedIndexCount:0,this._nextVertexStart=l.vertexStart+l.reservedVertexCount}}return this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;const n=this.geometry,i=this._geometryInfo[e];if(i.boundingBox===null){const r=new $t,o=n.index,a=n.attributes.position;for(let c=i.start,l=i.start+i.count;c<l;c++){let h=c;o&&(h=o.getX(h)),r.expandByPoint(Co.fromBufferAttribute(a,h))}i.boundingBox=r}return t.copy(i.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;const n=this.geometry,i=this._geometryInfo[e];if(i.boundingSphere===null){const r=new Ot;this.getBoundingBoxAt(e,bc),bc.getCenter(r.center);const o=n.index,a=n.attributes.position;let c=0;for(let l=i.start,h=i.start+i.count;l<h;l++){let u=l;o&&(u=o.getX(u)),Co.fromBufferAttribute(a,u),c=Math.max(c,r.center.distanceToSquared(Co))}r.radius=Math.sqrt(c),i.boundingSphere=r}return t.copy(i.boundingSphere),t}setMatrixAt(e,t){const n=this._instanceInfo,i=this._matricesTexture,r=this._matricesTexture.image.data;return e>=n.length||n[e].active===!1?this:(t.toArray(r,e*16),i.needsUpdate=!0,this)}getMatrixAt(e,t){const n=this._instanceInfo,i=this._matricesTexture.image.data;return e>=n.length||n[e].active===!1?null:t.fromArray(i,e*16)}setColorAt(e,t){this._colorsTexture===null&&this._initColorsTexture();const n=this._colorsTexture,i=this._colorsTexture.image.data,r=this._instanceInfo;return e>=r.length||r[e].active===!1?this:(t.toArray(i,e*4),n.needsUpdate=!0,this)}getColorAt(e,t){const n=this._colorsTexture.image.data,i=this._instanceInfo;return e>=i.length||i[e].active===!1?null:t.fromArray(n,e*4)}setVisibleAt(e,t){const n=this._instanceInfo;return e>=n.length||n[e].active===!1||n[e].visible===t?this:(n[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){const t=this._instanceInfo;return e>=t.length||t[e].active===!1?!1:t[e].visible}setGeometryIdAt(e,t){const n=this._instanceInfo,i=this._geometryInfo;return e>=n.length||n[e].active===!1||t>=i.length||i[t].active===!1?null:(n[e].geometryIndex=t,this)}getGeometryIdAt(e){const t=this._instanceInfo;return e>=t.length||t[e].active===!1?-1:t[e].geometryIndex}getGeometryRangeAt(e,t={}){if(e<0||e>=this._geometryCount)return null;const n=this._geometryInfo[e];return t.vertexStart=n.vertexStart,t.vertexCount=n.vertexCount,t.reservedVertexCount=n.reservedVertexCount,t.indexStart=n.indexStart,t.indexCount=n.indexCount,t.reservedIndexCount=n.reservedIndexCount,t.start=n.start,t.count=n.count,t}setInstanceCount(e){const t=this._availableInstanceIds,n=this._instanceInfo;for(t.sort(Nu);t[t.length-1]===n.length;)n.pop(),t.pop();if(e<n.length)throw new Error(`BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);const i=new Int32Array(e),r=new Int32Array(e);Ts(this._multiDrawCounts,i),Ts(this._multiDrawStarts,r),this._multiDrawCounts=i,this._multiDrawStarts=r,this._maxInstanceCount=e;const o=this._indirectTexture,a=this._matricesTexture,c=this._colorsTexture;o.dispose(),this._initIndirectTexture(),Ts(o.image.data,this._indirectTexture.image.data),a.dispose(),this._initMatricesTexture(),Ts(a.image.data,this._matricesTexture.image.data),c&&(c.dispose(),this._initColorsTexture(),Ts(c.image.data,this._colorsTexture.image.data))}setGeometrySize(e,t){const n=[...this._geometryInfo].filter(a=>a.active);if(Math.max(...n.map(a=>a.vertexStart+a.reservedVertexCount))>e)throw new Error(`BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(c=>c.indexStart+c.reservedIndexCount))>t)throw new Error(`BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);const r=this.geometry;r.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new Ve,this._initializeGeometry(r));const o=this.geometry;r.index&&Ts(r.index.array,o.index.array);for(const a in r.attributes)Ts(r.attributes[a].array,o.attributes[a].array)}raycast(e,t){const n=this._instanceInfo,i=this._geometryInfo,r=this.matrixWorld,o=this.geometry;Qt.material=this.material,Qt.geometry.index=o.index,Qt.geometry.attributes=o.attributes,Qt.geometry.boundingBox===null&&(Qt.geometry.boundingBox=new $t),Qt.geometry.boundingSphere===null&&(Qt.geometry.boundingSphere=new Ot);for(let a=0,c=n.length;a<c;a++){if(!n[a].visible||!n[a].active)continue;const l=n[a].geometryIndex,h=i[l];Qt.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(a,Qt.matrixWorld).premultiply(r),this.getBoundingBoxAt(l,Qt.geometry.boundingBox),this.getBoundingSphereAt(l,Qt.geometry.boundingSphere),Qt.raycast(e,wc);for(let u=0,f=wc.length;u<f;u++){const d=wc[u];d.object=this,d.batchId=a,t.push(d)}wc.length=0}Qt.material=null,Qt.geometry.index=null,Qt.geometry.attributes={},Qt.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this._geometryInfo=e._geometryInfo.map(t=>({...t,boundingBox:t.boundingBox!==null?t.boundingBox.clone():null,boundingSphere:t.boundingSphere!==null?t.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(t=>({...t})),this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._geometryCount=e._geometryCount,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){return this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this}onBeforeRender(e,t,n,i,r){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;const o=i.getIndex(),a=o===null?1:o.array.BYTES_PER_ELEMENT,c=this._instanceInfo,l=this._multiDrawStarts,h=this._multiDrawCounts,u=this._geometryInfo,f=this.perObjectFrustumCulled,d=this._indirectTexture,p=d.image.data;f&&(gn.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(this.matrixWorld),Fu.setFromProjectionMatrix(gn,e.coordinateSystem));let x=0;if(this.sortObjects){gn.copy(this.matrixWorld).invert(),Co.setFromMatrixPosition(n.matrixWorld).applyMatrix4(gn),em.set(0,0,-1).transformDirection(n.matrixWorld).transformDirection(gn);for(let _=0,v=c.length;_<v;_++)if(c[_].visible&&c[_].active){const y=c[_].geometryIndex;this.getMatrixAt(_,gn),this.getBoundingSphereAt(y,As).applyMatrix4(gn);let w=!1;if(f&&(w=!Fu.intersectsSphere(As)),!w){const S=u[y],A=kw.subVectors(As.center,Co).dot(em);zu.push(S.start,S.count,A,_)}}const m=zu.list,g=this.customSort;g===null?m.sort(r.transparent?zw:Fw):g.call(this,m,n);for(let _=0,v=m.length;_<v;_++){const y=m[_];l[x]=y.start*a,h[x]=y.count,p[x]=y.index,x++}zu.reset()}else for(let m=0,g=c.length;m<g;m++)if(c[m].visible&&c[m].active){const _=c[m].geometryIndex;let v=!1;if(f&&(this.getMatrixAt(m,gn),this.getBoundingSphereAt(_,As).applyMatrix4(gn),v=!Fu.intersectsSphere(As)),!v){const y=u[_];l[x]=y.start*a,h[x]=y.count,p[x]=m,x++}}d.needsUpdate=!0,this._multiDrawCount=x,this._visibilityChanged=!1}onBeforeShadow(e,t,n,i,r,o){this.onBeforeRender(e,null,i,r,o)}}class rn extends Bt{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ih=new I,sh=new I,tm=new Ae,Ro=new ho,Sc=new Ot,Ou=new I,nm=new I;class Wi extends rt{constructor(e=new Ve,t=new rn){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)ih.fromBufferAttribute(t,i-1),sh.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=ih.distanceTo(sh);e.setAttribute("lineDistance",new Ce(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sc.copy(n.boundingSphere),Sc.applyMatrix4(i),Sc.radius+=r,e.ray.intersectsSphere(Sc)===!1)return;tm.copy(i).invert(),Ro.copy(e.ray).applyMatrix4(tm);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=d,m=p-1;x<m;x+=l){const g=h.getX(x),_=h.getX(x+1),v=Ac(this,e,Ro,c,g,_);v&&t.push(v)}if(this.isLineLoop){const x=h.getX(p-1),m=h.getX(d),g=Ac(this,e,Ro,c,x,m);g&&t.push(g)}}else{const d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let x=d,m=p-1;x<m;x+=l){const g=Ac(this,e,Ro,c,x,x+1);g&&t.push(g)}if(this.isLineLoop){const x=Ac(this,e,Ro,c,p-1,d);x&&t.push(x)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Ac(s,e,t,n,i,r){const o=s.geometry.attributes.position;if(ih.fromBufferAttribute(o,i),sh.fromBufferAttribute(o,r),t.distanceSqToSegment(ih,sh,Ou,nm)>n)return;Ou.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(Ou);if(!(c<e.near||c>e.far))return{distance:c,point:nm.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}const im=new I,sm=new I;class ri extends Wi{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)im.fromBufferAttribute(t,i),sm.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+im.distanceTo(sm);e.setAttribute("lineDistance",new Ce(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class gd extends Wi{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Fh extends Bt{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const rm=new Ae,Rf=new ho,Tc=new Ot,Ec=new I;class zh extends rt{constructor(e=new Ve,t=new Fh){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Tc.copy(n.boundingSphere),Tc.applyMatrix4(i),Tc.radius+=r,e.ray.intersectsSphere(Tc)===!1)return;rm.copy(i).invert(),Rf.copy(e.ray).applyMatrix4(rm);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){const f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let p=f,x=d;p<x;p++){const m=l.getX(p);Ec.fromBufferAttribute(u,m),om(Ec,m,c,i,e,t,this)}}else{const f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,x=d;p<x;p++)Ec.fromBufferAttribute(u,p),om(Ec,p,c,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function om(s,e,t,n,i,r,o){const a=Rf.distanceSqToPoint(s);if(a<t){const c=new I;Rf.closestPointToPoint(s,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Hw extends wt{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isVideoTexture=!0,this.minFilter=o!==void 0?o:bt,this.magFilter=r!==void 0?r:bt,this.generateMipmaps=!1;const h=this;function u(){h.needsUpdate=!0,e.requestVideoFrameCallback(u)}"requestVideoFrameCallback"in e&&e.requestVideoFrameCallback(u)}clone(){return new this.constructor(this.image).copy(this)}update(){const e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}}class Gw extends wt{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=zt,this.minFilter=zt,this.generateMipmaps=!1,this.needsUpdate=!0}}class Oh extends wt{constructor(e,t,n,i,r,o,a,c,l,h,u,f){super(null,o,a,c,l,h,i,r,u,f),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}}class Ww extends Oh{constructor(e,t,n,i,r,o){super(e,t,n,r,o),this.isCompressedArrayTexture=!0,this.image.depth=i,this.wrapR=Cn,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Xw extends Oh{constructor(e,t,n){super(void 0,e[0].width,e[0].height,t,n,Hi),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=e}}class qw extends wt{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class oi{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let i=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);const h=n[i],f=n[i+1]-h,d=(o-h)/f;return(i+d)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),c=t||(o.isVector2?new ie:new I);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new I,i=[],r=[],o=[],a=new I,c=new Ae;for(let d=0;d<=e;d++){const p=d/e;i[d]=this.getTangentAt(p,new I)}r[0]=new I,o[0]=new I;let l=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(Ct(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,p))}o[d].crossVectors(i[d],r[d])}if(t===!0){let d=Math.acos(Ct(r[0].dot(r[e]),-1,1));d/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(c.makeRotationAxis(i[p],d*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Bh extends oi{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new ie){const n=t,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Vg extends Bh{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function xd(){let s=0,e=0,t=0,n=0;function i(r,o,a,c){s=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,i(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return s+e*r+t*o+n*a}}}const Cc=new I,Bu=new xd,ku=new xd,Vu=new xd;class Hg extends oi{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new I){const n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%r]:(Cc.subVectors(i[0],i[1]).add(i[0]),l=Cc);const u=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Cc.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Cc),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Bu.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,p,x,m),ku.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,p,x,m),Vu.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(Bu.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),ku.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Vu.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(Bu.calc(c),ku.calc(c),Vu.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new I().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function am(s,e,t,n,i){const r=(n-e)*.5,o=(i-t)*.5,a=s*s,c=s*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*s+t}function Yw(s,e){const t=1-s;return t*t*e}function $w(s,e){return 2*(1-s)*s*e}function Kw(s,e){return s*s*e}function ra(s,e,t,n){return Yw(s,e)+$w(s,t)+Kw(s,n)}function Zw(s,e){const t=1-s;return t*t*t*e}function jw(s,e){const t=1-s;return 3*t*t*s*e}function Jw(s,e){return 3*(1-s)*s*s*e}function Qw(s,e){return s*s*s*e}function oa(s,e,t,n,i){return Zw(s,e)+jw(s,t)+Jw(s,n)+Qw(s,i)}class vd extends oi{constructor(e=new ie,t=new ie,n=new ie,i=new ie){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ie){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(oa(e,i.x,r.x,o.x,a.x),oa(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Gg extends oi{constructor(e=new I,t=new I,n=new I,i=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new I){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(oa(e,i.x,r.x,o.x,a.x),oa(e,i.y,r.y,o.y,a.y),oa(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class yd extends oi{constructor(e=new ie,t=new ie){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ie){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ie){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Wg extends oi{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class _d extends oi{constructor(e=new ie,t=new ie,n=new ie){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ie){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(ra(e,i.x,r.x,o.x),ra(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Md extends oi{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(ra(e,i.x,r.x,o.x),ra(e,i.y,r.y,o.y),ra(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class bd extends oi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ie){const n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(am(a,c.x,l.x,h.x,u.x),am(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new ie().fromArray(i))}return this}}var rh=Object.freeze({__proto__:null,ArcCurve:Vg,CatmullRomCurve3:Hg,CubicBezierCurve:vd,CubicBezierCurve3:Gg,EllipseCurve:Bh,LineCurve:yd,LineCurve3:Wg,QuadraticBezierCurve:_d,QuadraticBezierCurve3:Md,SplineCurve:bd});class Xg extends oi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new rh[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new rh[i.type]().fromJSON(i))}return this}}class va extends Xg{constructor(e){super(),this.type="Path",this.currentPoint=new ie,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new yd(this.currentPoint.clone(),new ie(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const r=new _d(this.currentPoint.clone(),new ie(e,t),new ie(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){const a=new vd(this.currentPoint.clone(),new ie(e,t),new ie(n,i),new ie(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new bd(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,i,r,o,a,c),this}absellipse(e,t,n,i,r,o,a,c){const l=new Bh(e,t,n,i,r,o,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Va extends Ve{constructor(e=[new ie(0,-.5),new ie(.5,0),new ie(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Ct(i,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],h=1/t,u=new I,f=new ie,d=new I,p=new I,x=new I;let m=0,g=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:m=e[_+1].x-e[_].x,g=e[_+1].y-e[_].y,d.x=g*1,d.y=-m,d.z=g*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:m=e[_+1].x-e[_].x,g=e[_+1].y-e[_].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(p)}for(let _=0;_<=t;_++){const v=n+_*h*i,y=Math.sin(v),w=Math.cos(v);for(let S=0;S<=e.length-1;S++){u.x=e[S].x*y,u.y=e[S].y,u.z=e[S].x*w,o.push(u.x,u.y,u.z),f.x=_/t,f.y=S/(e.length-1),a.push(f.x,f.y);const A=c[3*S+0]*y,T=c[3*S+1],M=c[3*S+0]*w;l.push(A,T,M)}}for(let _=0;_<t;_++)for(let v=0;v<e.length-1;v++){const y=v+_*e.length,w=y,S=y+e.length,A=y+e.length+1,T=y+1;r.push(w,S,T),r.push(A,T,S)}this.setIndex(r),this.setAttribute("position",new Ce(o,3)),this.setAttribute("uv",new Ce(a,2)),this.setAttribute("normal",new Ce(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Va(e.points,e.segments,e.phiStart,e.phiLength)}}class kh extends Va{constructor(e=1,t=1,n=4,i=8){const r=new va;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new kh(e.radius,e.length,e.capSegments,e.radialSegments)}}class Vh extends Ve{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const r=[],o=[],a=[],c=[],l=new I,h=new ie;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){const d=n+u/t*i;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ce(o,3)),this.setAttribute("normal",new Ce(a,3)),this.setAttribute("uv",new Ce(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vh(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class wi extends Ve{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],f=[],d=[];let p=0;const x=[],m=n/2;let g=0;_(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Ce(u,3)),this.setAttribute("normal",new Ce(f,3)),this.setAttribute("uv",new Ce(d,2));function _(){const y=new I,w=new I;let S=0;const A=(t-e)/n;for(let T=0;T<=r;T++){const M=[],b=T/r,C=b*(t-e)+e;for(let U=0;U<=i;U++){const D=U/i,F=D*c+a,O=Math.sin(F),z=Math.cos(F);w.x=C*O,w.y=-b*n+m,w.z=C*z,u.push(w.x,w.y,w.z),y.set(O,A,z).normalize(),f.push(y.x,y.y,y.z),d.push(D,1-b),M.push(p++)}x.push(M)}for(let T=0;T<i;T++)for(let M=0;M<r;M++){const b=x[M][T],C=x[M+1][T],U=x[M+1][T+1],D=x[M][T+1];(e>0||M!==0)&&(h.push(b,C,D),S+=3),(t>0||M!==r-1)&&(h.push(C,U,D),S+=3)}l.addGroup(g,S,0),g+=S}function v(y){const w=p,S=new ie,A=new I;let T=0;const M=y===!0?e:t,b=y===!0?1:-1;for(let U=1;U<=i;U++)u.push(0,m*b,0),f.push(0,b,0),d.push(.5,.5),p++;const C=p;for(let U=0;U<=i;U++){const F=U/i*c+a,O=Math.cos(F),z=Math.sin(F);A.x=M*z,A.y=m*b,A.z=M*O,u.push(A.x,A.y,A.z),f.push(0,b,0),S.x=O*.5+.5,S.y=z*.5*b+.5,d.push(S.x,S.y),p++}for(let U=0;U<i;U++){const D=w+U,F=C+U;y===!0?h.push(F,F+1,D):h.push(F+1,F,D),T+=3}l.addGroup(g,T,y===!0?1:2),g+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wi(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ha extends wi{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Ha(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ms extends Ve{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const r=[],o=[];a(i),l(n),h(),this.setAttribute("position",new Ce(r,3)),this.setAttribute("normal",new Ce(r.slice(),3)),this.setAttribute("uv",new Ce(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(_){const v=new I,y=new I,w=new I;for(let S=0;S<t.length;S+=3)d(t[S+0],v),d(t[S+1],y),d(t[S+2],w),c(v,y,w,_)}function c(_,v,y,w){const S=w+1,A=[];for(let T=0;T<=S;T++){A[T]=[];const M=_.clone().lerp(y,T/S),b=v.clone().lerp(y,T/S),C=S-T;for(let U=0;U<=C;U++)U===0&&T===S?A[T][U]=M:A[T][U]=M.clone().lerp(b,U/C)}for(let T=0;T<S;T++)for(let M=0;M<2*(S-T)-1;M++){const b=Math.floor(M/2);M%2===0?(f(A[T][b+1]),f(A[T+1][b]),f(A[T][b])):(f(A[T][b+1]),f(A[T+1][b+1]),f(A[T+1][b]))}}function l(_){const v=new I;for(let y=0;y<r.length;y+=3)v.x=r[y+0],v.y=r[y+1],v.z=r[y+2],v.normalize().multiplyScalar(_),r[y+0]=v.x,r[y+1]=v.y,r[y+2]=v.z}function h(){const _=new I;for(let v=0;v<r.length;v+=3){_.x=r[v+0],_.y=r[v+1],_.z=r[v+2];const y=m(_)/2/Math.PI+.5,w=g(_)/Math.PI+.5;o.push(y,1-w)}p(),u()}function u(){for(let _=0;_<o.length;_+=6){const v=o[_+0],y=o[_+2],w=o[_+4],S=Math.max(v,y,w),A=Math.min(v,y,w);S>.9&&A<.1&&(v<.2&&(o[_+0]+=1),y<.2&&(o[_+2]+=1),w<.2&&(o[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,v){const y=_*3;v.x=e[y+0],v.y=e[y+1],v.z=e[y+2]}function p(){const _=new I,v=new I,y=new I,w=new I,S=new ie,A=new ie,T=new ie;for(let M=0,b=0;M<r.length;M+=9,b+=6){_.set(r[M+0],r[M+1],r[M+2]),v.set(r[M+3],r[M+4],r[M+5]),y.set(r[M+6],r[M+7],r[M+8]),S.set(o[b+0],o[b+1]),A.set(o[b+2],o[b+3]),T.set(o[b+4],o[b+5]),w.copy(_).add(v).add(y).divideScalar(3);const C=m(w);x(S,b+0,_,C),x(A,b+2,v,C),x(T,b+4,y,C)}}function x(_,v,y,w){w<0&&_.x===1&&(o[v]=_.x-1),y.x===0&&y.z===0&&(o[v]=w/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ms(e.vertices,e.indices,e.radius,e.details)}}class Hh extends ms{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Hh(e.radius,e.detail)}}const Rc=new I,Ic=new I,Hu=new I,Pc=new bn;class qg extends Ve{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const i=Math.pow(10,4),r=Math.cos(js*t),o=e.getIndex(),a=e.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],h=["a","b","c"],u=new Array(3),f={},d=[];for(let p=0;p<c;p+=3){o?(l[0]=o.getX(p),l[1]=o.getX(p+1),l[2]=o.getX(p+2)):(l[0]=p,l[1]=p+1,l[2]=p+2);const{a:x,b:m,c:g}=Pc;if(x.fromBufferAttribute(a,l[0]),m.fromBufferAttribute(a,l[1]),g.fromBufferAttribute(a,l[2]),Pc.getNormal(Hu),u[0]=`${Math.round(x.x*i)},${Math.round(x.y*i)},${Math.round(x.z*i)}`,u[1]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,u[2]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let _=0;_<3;_++){const v=(_+1)%3,y=u[_],w=u[v],S=Pc[h[_]],A=Pc[h[v]],T=`${y}_${w}`,M=`${w}_${y}`;M in f&&f[M]?(Hu.dot(f[M].normal)<=r&&(d.push(S.x,S.y,S.z),d.push(A.x,A.y,A.z)),f[M]=null):T in f||(f[T]={index0:l[_],index1:l[v],normal:Hu.clone()})}}for(const p in f)if(f[p]){const{index0:x,index1:m}=f[p];Rc.fromBufferAttribute(a,x),Ic.fromBufferAttribute(a,m),d.push(Rc.x,Rc.y,Rc.z),d.push(Ic.x,Ic.y,Ic.z)}this.setAttribute("position",new Ce(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class Js extends va{constructor(e){super(e),this.uuid=Ln(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new va().fromJSON(i))}return this}}const eS={triangulate:function(s,e,t=2){const n=e&&e.length,i=n?e[0]*t:s.length;let r=Yg(s,0,i,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,u,f,d;if(n&&(r=rS(s,e,r,t)),s.length>80*t){a=l=s[0],c=h=s[1];for(let p=t;p<i;p+=t)u=s[p],f=s[p+1],u<a&&(a=u),f<c&&(c=f),u>l&&(l=u),f>h&&(h=f);d=Math.max(l-a,h-c),d=d!==0?32767/d:0}return ya(r,o,t,a,c,d,0),o}};function Yg(s,e,t,n,i){let r,o;if(i===gS(s,e,t,n)>0)for(r=e;r<t;r+=n)o=cm(r,s[r],s[r+1],o);else for(r=t-n;r>=e;r-=n)o=cm(r,s[r],s[r+1],o);return o&&Gh(o,o.next)&&(Ma(o),o=o.next),o}function nr(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Gh(t,t.next)||St(t.prev,t,t.next)===0)){if(Ma(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ya(s,e,t,n,i,r,o){if(!s)return;!o&&r&&hS(s,n,i,r);let a=s,c,l;for(;s.prev!==s.next;){if(c=s.prev,l=s.next,r?nS(s,n,i,r):tS(s)){e.push(c.i/t|0),e.push(s.i/t|0),e.push(l.i/t|0),Ma(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=iS(nr(s),e,t),ya(s,e,t,n,i,r,2)):o===2&&sS(s,e,t,n,i,r):ya(nr(s),e,t,n,i,r,1);break}}}function tS(s){const e=s.prev,t=s,n=s.next;if(St(e,t,n)>=0)return!1;const i=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=i<r?i<o?i:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,f=i>r?i>o?i:o:r>o?r:o,d=a>c?a>l?a:l:c>l?c:l;let p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&Gr(i,a,r,c,o,l,p.x,p.y)&&St(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function nS(s,e,t,n){const i=s.prev,r=s,o=s.next;if(St(i,r,o)>=0)return!1;const a=i.x,c=r.x,l=o.x,h=i.y,u=r.y,f=o.y,d=a<c?a<l?a:l:c<l?c:l,p=h<u?h<f?h:f:u<f?u:f,x=a>c?a>l?a:l:c>l?c:l,m=h>u?h>f?h:f:u>f?u:f,g=If(d,p,e,t,n),_=If(x,m,e,t,n);let v=s.prevZ,y=s.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=d&&v.x<=x&&v.y>=p&&v.y<=m&&v!==i&&v!==o&&Gr(a,h,c,u,l,f,v.x,v.y)&&St(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=d&&y.x<=x&&y.y>=p&&y.y<=m&&y!==i&&y!==o&&Gr(a,h,c,u,l,f,y.x,y.y)&&St(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=d&&v.x<=x&&v.y>=p&&v.y<=m&&v!==i&&v!==o&&Gr(a,h,c,u,l,f,v.x,v.y)&&St(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=d&&y.x<=x&&y.y>=p&&y.y<=m&&y!==i&&y!==o&&Gr(a,h,c,u,l,f,y.x,y.y)&&St(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function iS(s,e,t){let n=s;do{const i=n.prev,r=n.next.next;!Gh(i,r)&&$g(i,n,n.next,r)&&_a(i,r)&&_a(r,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Ma(n),Ma(n.next),n=s=r),n=n.next}while(n!==s);return nr(n)}function sS(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&dS(o,a)){let c=Kg(o,a);o=nr(o,o.next),c=nr(c,c.next),ya(o,e,t,n,i,r,0),ya(c,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function rS(s,e,t,n){const i=[];let r,o,a,c,l;for(r=0,o=e.length;r<o;r++)a=e[r]*n,c=r<o-1?e[r+1]*n:s.length,l=Yg(s,a,c,n,!1),l===l.next&&(l.steiner=!0),i.push(fS(l));for(i.sort(oS),r=0;r<i.length;r++)t=aS(i[r],t);return t}function oS(s,e){return s.x-e.x}function aS(s,e){const t=cS(s,e);if(!t)return e;const n=Kg(t,s);return nr(n,n.next),nr(t,t.next)}function cS(s,e){let t=e,n=-1/0,i;const r=s.x,o=s.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){const f=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>n&&(n=f,i=t.x<t.next.x?t:t.next,f===r))return i}t=t.next}while(t!==e);if(!i)return null;const a=i,c=i.x,l=i.y;let h=1/0,u;t=i;do r>=t.x&&t.x>=c&&r!==t.x&&Gr(o<l?r:n,o,c,l,o<l?n:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),_a(t,s)&&(u<h||u===h&&(t.x>i.x||t.x===i.x&&lS(i,t)))&&(i=t,h=u)),t=t.next;while(t!==a);return i}function lS(s,e){return St(s.prev,s,e.prev)<0&&St(e.next,s,s.next)<0}function hS(s,e,t,n){let i=s;do i.z===0&&(i.z=If(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,uS(i)}function uS(s){let e,t,n,i,r,o,a,c,l=1;do{for(t=s,s=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<l&&(a++,n=n.nextZ,!!n);e++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,a--):(i=n,n=n.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;t=n}r.nextZ=null,l*=2}while(o>1);return s}function If(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function fS(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Gr(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function dS(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!pS(s,e)&&(_a(s,e)&&_a(e,s)&&mS(s,e)&&(St(s.prev,s,e.prev)||St(s,e.prev,e))||Gh(s,e)&&St(s.prev,s,s.next)>0&&St(e.prev,e,e.next)>0)}function St(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Gh(s,e){return s.x===e.x&&s.y===e.y}function $g(s,e,t,n){const i=Dc(St(s,e,t)),r=Dc(St(s,e,n)),o=Dc(St(t,n,s)),a=Dc(St(t,n,e));return!!(i!==r&&o!==a||i===0&&Lc(s,t,e)||r===0&&Lc(s,n,e)||o===0&&Lc(t,s,n)||a===0&&Lc(t,e,n))}function Lc(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Dc(s){return s>0?1:s<0?-1:0}function pS(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&$g(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function _a(s,e){return St(s.prev,s,s.next)<0?St(s,e,s.next)>=0&&St(s,s.prev,e)>=0:St(s,e,s.prev)<0||St(s,s.next,e)<0}function mS(s,e){let t=s,n=!1;const i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Kg(s,e){const t=new Pf(s.i,s.x,s.y),n=new Pf(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function cm(s,e,t,n){const i=new Pf(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ma(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Pf(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function gS(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class gi{static area(e){const t=e.length;let n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return gi.area(e)<0}static triangulateShape(e,t){const n=[],i=[],r=[];lm(e),hm(n,e);let o=e.length;t.forEach(lm);for(let c=0;c<t.length;c++)i.push(o),o+=t[c].length,hm(n,t[c]);const a=eS.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function lm(s){const e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function hm(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}class Wh extends Ve{constructor(e=new Js([new ie(.5,.5),new ie(-.5,.5),new ie(-.5,-.5),new ie(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,i=[],r=[];for(let a=0,c=e.length;a<c;a++){const l=e[a];o(l)}this.setAttribute("position",new Ce(i,3)),this.setAttribute("uv",new Ce(r,2)),this.computeVertexNormals();function o(a){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const g=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:xS;let v,y=!1,w,S,A,T;g&&(v=g.getSpacedPoints(h),y=!0,f=!1,w=g.computeFrenetFrames(h,!1),S=new I,A=new I,T=new I),f||(m=0,d=0,p=0,x=0);const M=a.extractPoints(l);let b=M.shape;const C=M.holes;if(!gi.isClockWise(b)){b=b.reverse();for(let k=0,q=C.length;k<q;k++){const L=C[k];gi.isClockWise(L)&&(C[k]=L.reverse())}}const D=gi.triangulateShape(b,C),F=b;for(let k=0,q=C.length;k<q;k++){const L=C[k];b=b.concat(L)}function O(k,q,L){return q||console.error("THREE.ExtrudeGeometry: vec does not exist"),k.clone().addScaledVector(q,L)}const z=b.length,B=D.length;function N(k,q,L){let de,se,Me;const me=k.x-q.x,ke=k.y-q.y,Te=L.x-k.x,P=L.y-k.y,E=me*me+ke*ke,$=me*P-ke*Te;if(Math.abs($)>Number.EPSILON){const te=Math.sqrt(E),oe=Math.sqrt(Te*Te+P*P),ne=q.x-ke/te,Ne=q.y+me/te,ye=L.x-P/oe,Ee=L.y+Te/oe,nt=((ye-ne)*P-(Ee-Ne)*Te)/(me*P-ke*Te);de=ne+me*nt-k.x,se=Ne+ke*nt-k.y;const he=de*de+se*se;if(he<=2)return new ie(de,se);Me=Math.sqrt(he/2)}else{let te=!1;me>Number.EPSILON?Te>Number.EPSILON&&(te=!0):me<-Number.EPSILON?Te<-Number.EPSILON&&(te=!0):Math.sign(ke)===Math.sign(P)&&(te=!0),te?(de=-ke,se=me,Me=Math.sqrt(E)):(de=me,se=ke,Me=Math.sqrt(E/2))}return new ie(de/Me,se/Me)}const W=[];for(let k=0,q=F.length,L=q-1,de=k+1;k<q;k++,L++,de++)L===q&&(L=0),de===q&&(de=0),W[k]=N(F[k],F[L],F[de]);const K=[];let Q,le=W.concat();for(let k=0,q=C.length;k<q;k++){const L=C[k];Q=[];for(let de=0,se=L.length,Me=se-1,me=de+1;de<se;de++,Me++,me++)Me===se&&(Me=0),me===se&&(me=0),Q[de]=N(L[de],L[Me],L[me]);K.push(Q),le=le.concat(Q)}for(let k=0;k<m;k++){const q=k/m,L=d*Math.cos(q*Math.PI/2),de=p*Math.sin(q*Math.PI/2)+x;for(let se=0,Me=F.length;se<Me;se++){const me=O(F[se],W[se],de);ae(me.x,me.y,-L)}for(let se=0,Me=C.length;se<Me;se++){const me=C[se];Q=K[se];for(let ke=0,Te=me.length;ke<Te;ke++){const P=O(me[ke],Q[ke],de);ae(P.x,P.y,-L)}}}const ge=p+x;for(let k=0;k<z;k++){const q=f?O(b[k],le[k],ge):b[k];y?(A.copy(w.normals[0]).multiplyScalar(q.x),S.copy(w.binormals[0]).multiplyScalar(q.y),T.copy(v[0]).add(A).add(S),ae(T.x,T.y,T.z)):ae(q.x,q.y,0)}for(let k=1;k<=h;k++)for(let q=0;q<z;q++){const L=f?O(b[q],le[q],ge):b[q];y?(A.copy(w.normals[k]).multiplyScalar(L.x),S.copy(w.binormals[k]).multiplyScalar(L.y),T.copy(v[k]).add(A).add(S),ae(T.x,T.y,T.z)):ae(L.x,L.y,u/h*k)}for(let k=m-1;k>=0;k--){const q=k/m,L=d*Math.cos(q*Math.PI/2),de=p*Math.sin(q*Math.PI/2)+x;for(let se=0,Me=F.length;se<Me;se++){const me=O(F[se],W[se],de);ae(me.x,me.y,u+L)}for(let se=0,Me=C.length;se<Me;se++){const me=C[se];Q=K[se];for(let ke=0,Te=me.length;ke<Te;ke++){const P=O(me[ke],Q[ke],de);y?ae(P.x,P.y+v[h-1].y,v[h-1].x+L):ae(P.x,P.y,u+L)}}}X(),ee();function X(){const k=i.length/3;if(f){let q=0,L=z*q;for(let de=0;de<B;de++){const se=D[de];Re(se[2]+L,se[1]+L,se[0]+L)}q=h+m*2,L=z*q;for(let de=0;de<B;de++){const se=D[de];Re(se[0]+L,se[1]+L,se[2]+L)}}else{for(let q=0;q<B;q++){const L=D[q];Re(L[2],L[1],L[0])}for(let q=0;q<B;q++){const L=D[q];Re(L[0]+z*h,L[1]+z*h,L[2]+z*h)}}n.addGroup(k,i.length/3-k,0)}function ee(){const k=i.length/3;let q=0;ue(F,q),q+=F.length;for(let L=0,de=C.length;L<de;L++){const se=C[L];ue(se,q),q+=se.length}n.addGroup(k,i.length/3-k,1)}function ue(k,q){let L=k.length;for(;--L>=0;){const de=L;let se=L-1;se<0&&(se=k.length-1);for(let Me=0,me=h+m*2;Me<me;Me++){const ke=z*Me,Te=z*(Me+1),P=q+de+ke,E=q+se+ke,$=q+se+Te,te=q+de+Te;Ie(P,E,$,te)}}}function ae(k,q,L){c.push(k),c.push(q),c.push(L)}function Re(k,q,L){Ue(k),Ue(q),Ue(L);const de=i.length/3,se=_.generateTopUV(n,i,de-3,de-2,de-1);Y(se[0]),Y(se[1]),Y(se[2])}function Ie(k,q,L,de){Ue(k),Ue(q),Ue(de),Ue(q),Ue(L),Ue(de);const se=i.length/3,Me=_.generateSideWallUV(n,i,se-6,se-3,se-2,se-1);Y(Me[0]),Y(Me[1]),Y(Me[3]),Y(Me[1]),Y(Me[2]),Y(Me[3])}function Ue(k){i.push(c[k*3+0]),i.push(c[k*3+1]),i.push(c[k*3+2])}function Y(k){r.push(k.x),r.push(k.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return vS(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new rh[i.type]().fromJSON(i)),new Wh(n,e.options)}}const xS={generateTopUV:function(s,e,t,n,i){const r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[i*3],h=e[i*3+1];return[new ie(r,o),new ie(a,c),new ie(l,h)]},generateSideWallUV:function(s,e,t,n,i,r){const o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[i*3],d=e[i*3+1],p=e[i*3+2],x=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new ie(o,1-c),new ie(l,1-u),new ie(f,1-p),new ie(x,1-g)]:[new ie(a,1-c),new ie(h,1-u),new ie(d,1-p),new ie(m,1-g)]}};function vS(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class mo extends ms{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new mo(e.radius,e.detail)}}class Ga extends ms{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ga(e.radius,e.detail)}}class Xh extends Ve{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],c=[],l=[],h=[];let u=e;const f=(t-e)/i,d=new I,p=new ie;for(let x=0;x<=i;x++){for(let m=0;m<=n;m++){const g=r+m/n*o;d.x=u*Math.cos(g),d.y=u*Math.sin(g),c.push(d.x,d.y,d.z),l.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,h.push(p.x,p.y)}u+=f}for(let x=0;x<i;x++){const m=x*(n+1);for(let g=0;g<n;g++){const _=g+m,v=_,y=_+n+1,w=_+n+2,S=_+1;a.push(v,y,S),a.push(y,w,S)}}this.setIndex(a),this.setAttribute("position",new Ce(c,3)),this.setAttribute("normal",new Ce(l,3)),this.setAttribute("uv",new Ce(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xh(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class qh extends Ve{constructor(e=new Js([new ie(0,.5),new ie(-.5,-.5),new ie(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],i=[],r=[],o=[];let a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Ce(i,3)),this.setAttribute("normal",new Ce(r,3)),this.setAttribute("uv",new Ce(o,2));function l(h){const u=i.length/3,f=h.extractPoints(t);let d=f.shape;const p=f.holes;gi.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=p.length;m<g;m++){const _=p[m];gi.isClockWise(_)===!0&&(p[m]=_.reverse())}const x=gi.triangulateShape(d,p);for(let m=0,g=p.length;m<g;m++){const _=p[m];d=d.concat(_)}for(let m=0,g=d.length;m<g;m++){const _=d[m];i.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let m=0,g=x.length;m<g;m++){const _=x[m],v=_[0]+u,y=_[1]+u,w=_[2]+u;n.push(v,y,w),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return yS(t,e)}static fromJSON(e,t){const n=[];for(let i=0,r=e.shapes.length;i<r;i++){const o=t[e.shapes[i]];n.push(o)}return new qh(n,e.curveSegments)}}function yS(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){const i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}class fs extends Ve{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],u=new I,f=new I,d=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){const _=[],v=g/n;let y=0;g===0&&o===0?y=.5/t:g===n&&c===Math.PI&&(y=-.5/t);for(let w=0;w<=t;w++){const S=w/t;u.x=-e*Math.cos(i+S*r)*Math.sin(o+v*a),u.y=e*Math.cos(o+v*a),u.z=e*Math.sin(i+S*r)*Math.sin(o+v*a),p.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(S+y,1-v),_.push(l++)}h.push(_)}for(let g=0;g<n;g++)for(let _=0;_<t;_++){const v=h[g][_+1],y=h[g][_],w=h[g+1][_],S=h[g+1][_+1];(g!==0||o>0)&&d.push(v,y,S),(g!==n-1||c<Math.PI)&&d.push(y,w,S)}this.setIndex(d),this.setAttribute("position",new Ce(p,3)),this.setAttribute("normal",new Ce(x,3)),this.setAttribute("uv",new Ce(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fs(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Yh extends ms{constructor(e=1,t=0){const n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],i=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,i,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Yh(e.radius,e.detail)}}class $h extends Ve{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],c=[],l=[],h=new I,u=new I,f=new I;for(let d=0;d<=n;d++)for(let p=0;p<=i;p++){const x=p/i*r,m=d/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(x),u.y=(e+t*Math.cos(m))*Math.sin(x),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(p/i),l.push(d/n)}for(let d=1;d<=n;d++)for(let p=1;p<=i;p++){const x=(i+1)*d+p-1,m=(i+1)*(d-1)+p-1,g=(i+1)*(d-1)+p,_=(i+1)*d+p;o.push(x,m,_),o.push(m,g,_)}this.setIndex(o),this.setAttribute("position",new Ce(a,3)),this.setAttribute("normal",new Ce(c,3)),this.setAttribute("uv",new Ce(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $h(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Kh extends Ve{constructor(e=1,t=.4,n=64,i=8,r=2,o=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:r,q:o},n=Math.floor(n),i=Math.floor(i);const a=[],c=[],l=[],h=[],u=new I,f=new I,d=new I,p=new I,x=new I,m=new I,g=new I;for(let v=0;v<=n;++v){const y=v/n*r*Math.PI*2;_(y,r,o,e,d),_(y+.01,r,o,e,p),m.subVectors(p,d),g.addVectors(p,d),x.crossVectors(m,g),g.crossVectors(x,m),x.normalize(),g.normalize();for(let w=0;w<=i;++w){const S=w/i*Math.PI*2,A=-t*Math.cos(S),T=t*Math.sin(S);u.x=d.x+(A*g.x+T*x.x),u.y=d.y+(A*g.y+T*x.y),u.z=d.z+(A*g.z+T*x.z),c.push(u.x,u.y,u.z),f.subVectors(u,d).normalize(),l.push(f.x,f.y,f.z),h.push(v/n),h.push(w/i)}}for(let v=1;v<=n;v++)for(let y=1;y<=i;y++){const w=(i+1)*(v-1)+(y-1),S=(i+1)*v+(y-1),A=(i+1)*v+y,T=(i+1)*(v-1)+y;a.push(w,S,T),a.push(S,A,T)}this.setIndex(a),this.setAttribute("position",new Ce(c,3)),this.setAttribute("normal",new Ce(l,3)),this.setAttribute("uv",new Ce(h,2));function _(v,y,w,S,A){const T=Math.cos(v),M=Math.sin(v),b=w/y*v,C=Math.cos(b);A.x=S*(2+C)*.5*T,A.y=S*(2+C)*M*.5,A.z=S*Math.sin(b)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Kh(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}}class Zh extends Ve{constructor(e=new Md(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};const o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new I,c=new I,l=new ie;let h=new I;const u=[],f=[],d=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Ce(u,3)),this.setAttribute("normal",new Ce(f,3)),this.setAttribute("uv",new Ce(d,2));function x(){for(let v=0;v<t;v++)m(v);m(r===!1?t:0),_(),g()}function m(v){h=e.getPointAt(v/t,h);const y=o.normals[v],w=o.binormals[v];for(let S=0;S<=i;S++){const A=S/i*Math.PI*2,T=Math.sin(A),M=-Math.cos(A);c.x=M*y.x+T*w.x,c.y=M*y.y+T*w.y,c.z=M*y.z+T*w.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function g(){for(let v=1;v<=t;v++)for(let y=1;y<=i;y++){const w=(i+1)*(v-1)+(y-1),S=(i+1)*v+(y-1),A=(i+1)*v+y,T=(i+1)*(v-1)+y;p.push(w,S,T),p.push(S,A,T)}}function _(){for(let v=0;v<=t;v++)for(let y=0;y<=i;y++)l.x=v/t,l.y=y/i,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Zh(new rh[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class Zg extends Ve{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){const t=[],n=new Set,i=new I,r=new I;if(e.index!==null){const o=e.attributes.position,a=e.index;let c=e.groups;c.length===0&&(c=[{start:0,count:a.count,materialIndex:0}]);for(let l=0,h=c.length;l<h;++l){const u=c[l],f=u.start,d=u.count;for(let p=f,x=f+d;p<x;p+=3)for(let m=0;m<3;m++){const g=a.getX(p+m),_=a.getX(p+(m+1)%3);i.fromBufferAttribute(o,g),r.fromBufferAttribute(o,_),um(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}}else{const o=e.attributes.position;for(let a=0,c=o.count/3;a<c;a++)for(let l=0;l<3;l++){const h=3*a+l,u=3*a+(l+1)%3;i.fromBufferAttribute(o,h),r.fromBufferAttribute(o,u),um(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new Ce(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}function um(s,e,t){const n=`${s.x},${s.y},${s.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${s.x},${s.y},${s.z}`;return t.has(n)===!0||t.has(i)===!0?!1:(t.add(n),t.add(i),!0)}var fm=Object.freeze({__proto__:null,BoxGeometry:bi,CapsuleGeometry:kh,CircleGeometry:Vh,ConeGeometry:Ha,CylinderGeometry:wi,DodecahedronGeometry:Hh,EdgesGeometry:qg,ExtrudeGeometry:Wh,IcosahedronGeometry:mo,LatheGeometry:Va,OctahedronGeometry:Ga,PlaneGeometry:si,PolyhedronGeometry:ms,RingGeometry:Xh,ShapeGeometry:qh,SphereGeometry:fs,TetrahedronGeometry:Yh,TorusGeometry:$h,TorusKnotGeometry:Kh,TubeGeometry:Zh,WireframeGeometry:Zg});class jg extends Bt{static get type(){return"ShadowMaterial"}constructor(e){super(),this.isShadowMaterial=!0,this.color=new pe(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}}class Jg extends _t{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}}class Wa extends Bt{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ps,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Xn extends Wa{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ie(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ct(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new pe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new pe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new pe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Qg extends Bt{static get type(){return"MeshPhongMaterial"}constructor(e){super(),this.isMeshPhongMaterial=!0,this.color=new pe(16777215),this.specular=new pe(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ps,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=Ua,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ex extends Bt{static get type(){return"MeshToonMaterial"}constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.color=new pe(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ps,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class tx extends Bt{static get type(){return"MeshNormalMaterial"}constructor(e){super(),this.isMeshNormalMaterial=!0,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ps,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}}class nx extends Bt{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ps,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=Ua,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ix extends Bt{static get type(){return"MeshMatcapMaterial"}constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.color=new pe(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ps,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.flatShading=e.flatShading,this.fog=e.fog,this}}class sx extends rn{static get type(){return"LineDashedMaterial"}constructor(e){super(),this.isLineDashedMaterial=!0,this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}}function Ws(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function rx(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function ox(s){function e(i,r){return s[i]-s[r]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Lf(s,e,t){const n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){const a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function wd(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}function _S(s,e,t,n,i=30){const r=s.clone();r.name=e;const o=[];for(let c=0;c<r.tracks.length;++c){const l=r.tracks[c],h=l.getValueSize(),u=[],f=[];for(let d=0;d<l.times.length;++d){const p=l.times[d]*i;if(!(p<t||p>=n)){u.push(l.times[d]);for(let x=0;x<h;++x)f.push(l.values[d*h+x])}}u.length!==0&&(l.times=Ws(u,l.times.constructor),l.values=Ws(f,l.values.constructor),o.push(l))}r.tracks=o;let a=1/0;for(let c=0;c<r.tracks.length;++c)a>r.tracks[c].times[0]&&(a=r.tracks[c].times[0]);for(let c=0;c<r.tracks.length;++c)r.tracks[c].shift(-1*a);return r.resetDuration(),r}function MS(s,e=0,t=s,n=30){n<=0&&(n=30);const i=t.tracks.length,r=e/n;for(let o=0;o<i;++o){const a=t.tracks[o],c=a.ValueTypeName;if(c==="bool"||c==="string")continue;const l=s.tracks.find(function(g){return g.name===a.name&&g.ValueTypeName===c});if(l===void 0)continue;let h=0;const u=a.getValueSize();a.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=u/3);let f=0;const d=l.getValueSize();l.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(f=d/3);const p=a.times.length-1;let x;if(r<=a.times[0]){const g=h,_=u-h;x=a.values.slice(g,_)}else if(r>=a.times[p]){const g=p*u+h,_=g+u-h;x=a.values.slice(g,_)}else{const g=a.createInterpolant(),_=h,v=u-h;g.evaluate(r),x=g.resultBuffer.slice(_,v)}c==="quaternion"&&new yt().fromArray(x).normalize().conjugate().toArray(x);const m=l.times.length;for(let g=0;g<m;++g){const _=g*d+f;if(c==="quaternion")yt.multiplyQuaternionsFlat(l.values,_,x,0,l.values,_);else{const v=d-f*2;for(let y=0;y<v;++y)l.values[_+y]-=x[y]}}}return s.blendMode=rd,s}const bS={convertArray:Ws,isTypedArray:rx,getKeyframeOrder:ox,sortedArray:Lf,flattenJSON:wd,subclip:_S,makeClipAdditive:MS};class go{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=r)){const a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class ax extends go{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vs,endingEnd:Vs}}intervalChanged_(e,t,n){const i=this.parameterPositions;let r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Hs:r=e,a=2*t-n;break;case pa:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Hs:o=e,c=2*n-t;break;case pa:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}const l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(i-t),x=p*p,m=x*p,g=-f*m+2*f*x-f*p,_=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*p+1,v=(-1-d)*m+(1.5+d)*x+.5*p,y=d*m-d*x;for(let w=0;w!==a;++w)r[w]=g*o[h+w]+_*o[l+w]+v*o[c+w]+y*o[u+w];return r}}class Sd extends go{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(i-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}}class cx extends go{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class ai{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ws(t,this.TimeBufferType),this.values=Ws(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ws(e.times,Array),values:Ws(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new cx(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Sd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ax(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case io:t=this.InterpolantFactoryMethodDiscrete;break;case so:t=this.InterpolantFactoryMethodLinear;break;case fl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return io;case this.InterpolantFactoryMethodLinear:return so;case this.InterpolantFactoryMethodSmooth:return fl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&rx(i))for(let a=0,c=i.length;a!==c;++a){const l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===fl,r=e.length-1;let o=1;for(let a=1;a<r;++a){let c=!1;const l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(i)c=!0;else{const u=a*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){const x=t[u+p];if(x!==t[f+p]||x!==t[d+p]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];const u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}ai.prototype.TimeBufferType=Float32Array;ai.prototype.ValueBufferType=Float32Array;ai.prototype.DefaultInterpolation=so;class cr extends ai{constructor(e,t,n){super(e,t,n)}}cr.prototype.ValueTypeName="bool";cr.prototype.ValueBufferType=Array;cr.prototype.DefaultInterpolation=io;cr.prototype.InterpolantFactoryMethodLinear=void 0;cr.prototype.InterpolantFactoryMethodSmooth=void 0;class Ad extends ai{}Ad.prototype.ValueTypeName="color";class ir extends ai{}ir.prototype.ValueTypeName="number";class lx extends go{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t);let l=e*a;for(let h=l+a;l!==h;l+=4)yt.slerpFlat(r,0,o,l-a,o,l,c);return r}}class sr extends ai{InterpolantFactoryMethodLinear(e){return new lx(this.times,this.values,this.getValueSize(),e)}}sr.prototype.ValueTypeName="quaternion";sr.prototype.InterpolantFactoryMethodSmooth=void 0;class lr extends ai{constructor(e,t,n){super(e,t,n)}}lr.prototype.ValueTypeName="string";lr.prototype.ValueBufferType=Array;lr.prototype.DefaultInterpolation=io;lr.prototype.InterpolantFactoryMethodLinear=void 0;lr.prototype.InterpolantFactoryMethodSmooth=void 0;class rr extends ai{}rr.prototype.ValueTypeName="vector";class co{constructor(e="",t=-1,n=[],i=Th){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Ln(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(SS(n[o]).scale(i));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(ai.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);const h=ox(c);c=Lf(c,1,h),l=Lf(l,1,h),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new ir(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){const l=e[a],h=l.name.match(r);if(h&&h.length>1){const u=h[1];let f=i[u];f||(i[u]=f=[]),f.push(l)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,f,d,p,x){if(d.length!==0){const m=[],g=[];wd(d,m,g,p),m.length!==0&&x.push(new u(f,m,g))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let u=0;u<l.length;u++){const f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){const d={};let p;for(p=0;p<f.length;p++)if(f[p].morphTargets)for(let x=0;x<f[p].morphTargets.length;x++)d[f[p].morphTargets[x]]=-1;for(const x in d){const m=[],g=[];for(let _=0;_!==f[p].morphTargets.length;++_){const v=f[p];m.push(v.time),g.push(v.morphTarget===x?1:0)}i.push(new ir(".morphTargetInfluence["+x+"]",m,g))}c=d.length*o}else{const d=".bones["+t[u].name+"]";n(rr,d+".position",f,"pos",i),n(sr,d+".quaternion",f,"rot",i),n(rr,d+".scale",f,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function wS(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ir;case"vector":case"vector2":case"vector3":case"vector4":return rr;case"color":return Ad;case"quaternion":return sr;case"bool":case"boolean":return cr;case"string":return lr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function SS(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=wS(s.type);if(s.times===void 0){const t=[],n=[];wd(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}const Fi={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class Td{constructor(e,t,n){const i=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){const u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){const d=l[u],p=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null}}}const hx=new Td;class pn{constructor(e){this.manager=e!==void 0?e:hx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}pn.DEFAULT_MATERIAL_NAME="__DEFAULT";const Pi={};class AS extends Error{constructor(e,t){super(e),this.response=t}}class ii extends pn{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=Fi.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Pi[e]!==void 0){Pi[e].push({onLoad:t,onProgress:n,onError:i});return}Pi[e]=[],Pi[e].push({onLoad:t,onProgress:n,onError:i});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const h=Pi[e],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0;let x=0;const m=new ReadableStream({start(g){_();function _(){u.read().then(({done:v,value:y})=>{if(v)g.close();else{x+=y.byteLength;const w=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:d});for(let S=0,A=h.length;S<A;S++){const T=h[S];T.onProgress&&T.onProgress(w)}g.enqueue(y),_()}},v=>{g.error(v)})}}});return new Response(m)}else throw new AS(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a===void 0)return l.text();{const u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(p=>d.decode(p))}}}).then(l=>{Fi.add(e,l);const h=Pi[e];delete Pi[e];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{const h=Pi[e];if(h===void 0)throw this.manager.itemError(e),l;delete Pi[e];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class TS extends pn{constructor(e){super(e)}load(e,t,n,i){const r=this,o=new ii(this.manager);o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(a){try{t(r.parse(JSON.parse(a)))}catch(c){i?i(c):console.error(c),r.manager.itemError(e)}},n,i)}parse(e){const t=[];for(let n=0;n<e.length;n++){const i=co.parse(e[n]);t.push(i)}return t}}class ES extends pn{constructor(e){super(e)}load(e,t,n,i){const r=this,o=[],a=new Oh,c=new ii(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(r.withCredentials);let l=0;function h(u){c.load(e[u],function(f){const d=r.parse(f,!0);o[u]={width:d.width,height:d.height,format:d.format,mipmaps:d.mipmaps},l+=1,l===6&&(d.mipmapCount===1&&(a.minFilter=bt),a.image=o,a.format=d.format,a.needsUpdate=!0,t&&t(a))},n,i)}if(Array.isArray(e))for(let u=0,f=e.length;u<f;++u)h(u);else c.load(e,function(u){const f=r.parse(u,!0);if(f.isCubemap){const d=f.mipmaps.length/f.mipmapCount;for(let p=0;p<d;p++){o[p]={mipmaps:[]};for(let x=0;x<f.mipmapCount;x++)o[p].mipmaps.push(f.mipmaps[p*f.mipmapCount+x]),o[p].format=f.format,o[p].width=f.width,o[p].height=f.height}a.image=o}else a.image.width=f.width,a.image.height=f.height,a.mipmaps=f.mipmaps;f.mipmapCount===1&&(a.minFilter=bt),a.format=f.format,a.needsUpdate=!0,t&&t(a)},n,i);return a}}class ba extends pn{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=Fi.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;const a=xa("img");function c(){h(),Fi.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(u){h(),i&&i(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}}class CS extends pn{constructor(e){super(e)}load(e,t,n,i){const r=new Oa;r.colorSpace=Ft;const o=new ba(this.manager);o.setCrossOrigin(this.crossOrigin),o.setPath(this.path);let a=0;function c(l){o.load(e[l],function(h){r.images[l]=h,a++,a===6&&(r.needsUpdate=!0,t&&t(r))},void 0,i)}for(let l=0;l<e.length;++l)c(l);return r}}class RS extends pn{constructor(e){super(e)}load(e,t,n,i){const r=this,o=new Hn,a=new ii(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(r.withCredentials),a.load(e,function(c){let l;try{l=r.parse(c)}catch(h){if(i!==void 0)i(h);else{console.error(h);return}}l.image!==void 0?o.image=l.image:l.data!==void 0&&(o.image.width=l.width,o.image.height=l.height,o.image.data=l.data),o.wrapS=l.wrapS!==void 0?l.wrapS:Cn,o.wrapT=l.wrapT!==void 0?l.wrapT:Cn,o.magFilter=l.magFilter!==void 0?l.magFilter:bt,o.minFilter=l.minFilter!==void 0?l.minFilter:bt,o.anisotropy=l.anisotropy!==void 0?l.anisotropy:1,l.colorSpace!==void 0&&(o.colorSpace=l.colorSpace),l.flipY!==void 0&&(o.flipY=l.flipY),l.format!==void 0&&(o.format=l.format),l.type!==void 0&&(o.type=l.type),l.mipmaps!==void 0&&(o.mipmaps=l.mipmaps,o.minFilter=Rn),l.mipmapCount===1&&(o.minFilter=bt),l.generateMipmaps!==void 0&&(o.generateMipmaps=l.generateMipmaps),o.needsUpdate=!0,t&&t(o,l)},n,i),o}}class Ed extends pn{constructor(e){super(e)}load(e,t,n,i){const r=new wt,o=new ba(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class gs extends rt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new pe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class ux extends gs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(rt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Gu=new Ae,dm=new I,pm=new I;class Cd{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ie(512,512),this.map=null,this.mapPass=null,this.matrix=new Ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new uo,this._frameExtents=new ie(1,1),this._viewportCount=1,this._viewports=[new Je(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;dm.setFromMatrixPosition(e.matrixWorld),t.position.copy(dm),pm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(pm),t.updateMatrixWorld(),Gu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gu),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Gu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class IS extends Cd{constructor(){super(new Nt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=ro*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class Rd extends gs{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(rt.DEFAULT_UP),this.updateMatrix(),this.target=new rt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new IS}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const mm=new Ae,Io=new I,Wu=new I;class PS extends Cd{constructor(){super(new Nt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ie(4,2),this._viewportCount=6,this._viewports=[new Je(2,1,1,1),new Je(0,1,1,1),new Je(3,1,1,1),new Je(1,1,1,1),new Je(3,0,1,1),new Je(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Io.setFromMatrixPosition(e.matrixWorld),n.position.copy(Io),Wu.copy(n.position),Wu.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Wu),n.updateMatrixWorld(),i.makeTranslation(-Io.x,-Io.y,-Io.z),mm.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(mm)}}class Id extends gs{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new PS}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class LS extends Cd{constructor(){super(new fo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Pd extends gs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(rt.DEFAULT_UP),this.updateMatrix(),this.target=new rt,this.shadow=new LS}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class fx extends gs{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class dx extends gs{constructor(e,t,n=10,i=10){super(e,t),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=i}get power(){return this.intensity*this.width*this.height*Math.PI}set power(e){this.intensity=e/(this.width*this.height*Math.PI)}copy(e){return super.copy(e),this.width=e.width,this.height=e.height,this}toJSON(e){const t=super.toJSON(e);return t.object.width=this.width,t.object.height=this.height,t}}class px{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let e=0;e<9;e++)this.coefficients.push(new I)}set(e){for(let t=0;t<9;t++)this.coefficients[t].copy(e[t]);return this}zero(){for(let e=0;e<9;e++)this.coefficients[e].set(0,0,0);return this}getAt(e,t){const n=e.x,i=e.y,r=e.z,o=this.coefficients;return t.copy(o[0]).multiplyScalar(.282095),t.addScaledVector(o[1],.488603*i),t.addScaledVector(o[2],.488603*r),t.addScaledVector(o[3],.488603*n),t.addScaledVector(o[4],1.092548*(n*i)),t.addScaledVector(o[5],1.092548*(i*r)),t.addScaledVector(o[6],.315392*(3*r*r-1)),t.addScaledVector(o[7],1.092548*(n*r)),t.addScaledVector(o[8],.546274*(n*n-i*i)),t}getIrradianceAt(e,t){const n=e.x,i=e.y,r=e.z,o=this.coefficients;return t.copy(o[0]).multiplyScalar(.886227),t.addScaledVector(o[1],2*.511664*i),t.addScaledVector(o[2],2*.511664*r),t.addScaledVector(o[3],2*.511664*n),t.addScaledVector(o[4],2*.429043*n*i),t.addScaledVector(o[5],2*.429043*i*r),t.addScaledVector(o[6],.743125*r*r-.247708),t.addScaledVector(o[7],2*.429043*n*r),t.addScaledVector(o[8],.429043*(n*n-i*i)),t}add(e){for(let t=0;t<9;t++)this.coefficients[t].add(e.coefficients[t]);return this}addScaledSH(e,t){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(e.coefficients[n],t);return this}scale(e){for(let t=0;t<9;t++)this.coefficients[t].multiplyScalar(e);return this}lerp(e,t){for(let n=0;n<9;n++)this.coefficients[n].lerp(e.coefficients[n],t);return this}equals(e){for(let t=0;t<9;t++)if(!this.coefficients[t].equals(e.coefficients[t]))return!1;return!0}copy(e){return this.set(e.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(e,t=0){const n=this.coefficients;for(let i=0;i<9;i++)n[i].fromArray(e,t+i*3);return this}toArray(e=[],t=0){const n=this.coefficients;for(let i=0;i<9;i++)n[i].toArray(e,t+i*3);return e}static getBasisAt(e,t){const n=e.x,i=e.y,r=e.z;t[0]=.282095,t[1]=.488603*i,t[2]=.488603*r,t[3]=.488603*n,t[4]=1.092548*n*i,t[5]=1.092548*i*r,t[6]=.315392*(3*r*r-1),t[7]=1.092548*n*r,t[8]=.546274*(n*n-i*i)}}class mx extends gs{constructor(e=new px,t=1){super(void 0,t),this.isLightProbe=!0,this.sh=e}copy(e){return super.copy(e),this.sh.copy(e.sh),this}fromJSON(e){return this.intensity=e.intensity,this.sh.fromArray(e.sh),this}toJSON(e){const t=super.toJSON(e);return t.object.sh=this.sh.toArray(),t}}class jh extends pn{constructor(e){super(e),this.textures={}}load(e,t,n,i){const r=this,o=new ii(r.manager);o.setPath(r.path),o.setRequestHeader(r.requestHeader),o.setWithCredentials(r.withCredentials),o.load(e,function(a){try{t(r.parse(JSON.parse(a)))}catch(c){i?i(c):console.error(c),r.manager.itemError(e)}},n,i)}parse(e){const t=this.textures;function n(r){return t[r]===void 0&&console.warn("THREE.MaterialLoader: Undefined texture",r),t[r]}const i=this.createMaterialFromType(e.type);if(e.uuid!==void 0&&(i.uuid=e.uuid),e.name!==void 0&&(i.name=e.name),e.color!==void 0&&i.color!==void 0&&i.color.setHex(e.color),e.roughness!==void 0&&(i.roughness=e.roughness),e.metalness!==void 0&&(i.metalness=e.metalness),e.sheen!==void 0&&(i.sheen=e.sheen),e.sheenColor!==void 0&&(i.sheenColor=new pe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(i.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&i.emissive!==void 0&&i.emissive.setHex(e.emissive),e.specular!==void 0&&i.specular!==void 0&&i.specular.setHex(e.specular),e.specularIntensity!==void 0&&(i.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&i.specularColor!==void 0&&i.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(i.shininess=e.shininess),e.clearcoat!==void 0&&(i.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(i.dispersion=e.dispersion),e.iridescence!==void 0&&(i.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(i.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(i.transmission=e.transmission),e.thickness!==void 0&&(i.thickness=e.thickness),e.attenuationDistance!==void 0&&(i.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&i.attenuationColor!==void 0&&i.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(i.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(i.fog=e.fog),e.flatShading!==void 0&&(i.flatShading=e.flatShading),e.blending!==void 0&&(i.blending=e.blending),e.combine!==void 0&&(i.combine=e.combine),e.side!==void 0&&(i.side=e.side),e.shadowSide!==void 0&&(i.shadowSide=e.shadowSide),e.opacity!==void 0&&(i.opacity=e.opacity),e.transparent!==void 0&&(i.transparent=e.transparent),e.alphaTest!==void 0&&(i.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(i.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(i.depthFunc=e.depthFunc),e.depthTest!==void 0&&(i.depthTest=e.depthTest),e.depthWrite!==void 0&&(i.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(i.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(i.blendSrc=e.blendSrc),e.blendDst!==void 0&&(i.blendDst=e.blendDst),e.blendEquation!==void 0&&(i.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(i.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(i.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(i.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&i.blendColor!==void 0&&i.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(i.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(i.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(i.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(i.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(i.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(i.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(i.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(i.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(i.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(i.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(i.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(i.rotation=e.rotation),e.linewidth!==void 0&&(i.linewidth=e.linewidth),e.dashSize!==void 0&&(i.dashSize=e.dashSize),e.gapSize!==void 0&&(i.gapSize=e.gapSize),e.scale!==void 0&&(i.scale=e.scale),e.polygonOffset!==void 0&&(i.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(i.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(i.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(i.dithering=e.dithering),e.alphaToCoverage!==void 0&&(i.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(i.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(i.forceSinglePass=e.forceSinglePass),e.visible!==void 0&&(i.visible=e.visible),e.toneMapped!==void 0&&(i.toneMapped=e.toneMapped),e.userData!==void 0&&(i.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?i.vertexColors=e.vertexColors>0:i.vertexColors=e.vertexColors),e.uniforms!==void 0)for(const r in e.uniforms){const o=e.uniforms[r];switch(i.uniforms[r]={},o.type){case"t":i.uniforms[r].value=n(o.value);break;case"c":i.uniforms[r].value=new pe().setHex(o.value);break;case"v2":i.uniforms[r].value=new ie().fromArray(o.value);break;case"v3":i.uniforms[r].value=new I().fromArray(o.value);break;case"v4":i.uniforms[r].value=new Je().fromArray(o.value);break;case"m3":i.uniforms[r].value=new qe().fromArray(o.value);break;case"m4":i.uniforms[r].value=new Ae().fromArray(o.value);break;default:i.uniforms[r].value=o.value}}if(e.defines!==void 0&&(i.defines=e.defines),e.vertexShader!==void 0&&(i.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(i.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(i.glslVersion=e.glslVersion),e.extensions!==void 0)for(const r in e.extensions)i.extensions[r]=e.extensions[r];if(e.lights!==void 0&&(i.lights=e.lights),e.clipping!==void 0&&(i.clipping=e.clipping),e.size!==void 0&&(i.size=e.size),e.sizeAttenuation!==void 0&&(i.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(i.map=n(e.map)),e.matcap!==void 0&&(i.matcap=n(e.matcap)),e.alphaMap!==void 0&&(i.alphaMap=n(e.alphaMap)),e.bumpMap!==void 0&&(i.bumpMap=n(e.bumpMap)),e.bumpScale!==void 0&&(i.bumpScale=e.bumpScale),e.normalMap!==void 0&&(i.normalMap=n(e.normalMap)),e.normalMapType!==void 0&&(i.normalMapType=e.normalMapType),e.normalScale!==void 0){let r=e.normalScale;Array.isArray(r)===!1&&(r=[r,r]),i.normalScale=new ie().fromArray(r)}return e.displacementMap!==void 0&&(i.displacementMap=n(e.displacementMap)),e.displacementScale!==void 0&&(i.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(i.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(i.roughnessMap=n(e.roughnessMap)),e.metalnessMap!==void 0&&(i.metalnessMap=n(e.metalnessMap)),e.emissiveMap!==void 0&&(i.emissiveMap=n(e.emissiveMap)),e.emissiveIntensity!==void 0&&(i.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(i.specularMap=n(e.specularMap)),e.specularIntensityMap!==void 0&&(i.specularIntensityMap=n(e.specularIntensityMap)),e.specularColorMap!==void 0&&(i.specularColorMap=n(e.specularColorMap)),e.envMap!==void 0&&(i.envMap=n(e.envMap)),e.envMapRotation!==void 0&&i.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(i.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(i.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(i.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(i.lightMap=n(e.lightMap)),e.lightMapIntensity!==void 0&&(i.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(i.aoMap=n(e.aoMap)),e.aoMapIntensity!==void 0&&(i.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(i.gradientMap=n(e.gradientMap)),e.clearcoatMap!==void 0&&(i.clearcoatMap=n(e.clearcoatMap)),e.clearcoatRoughnessMap!==void 0&&(i.clearcoatRoughnessMap=n(e.clearcoatRoughnessMap)),e.clearcoatNormalMap!==void 0&&(i.clearcoatNormalMap=n(e.clearcoatNormalMap)),e.clearcoatNormalScale!==void 0&&(i.clearcoatNormalScale=new ie().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(i.iridescenceMap=n(e.iridescenceMap)),e.iridescenceThicknessMap!==void 0&&(i.iridescenceThicknessMap=n(e.iridescenceThicknessMap)),e.transmissionMap!==void 0&&(i.transmissionMap=n(e.transmissionMap)),e.thicknessMap!==void 0&&(i.thicknessMap=n(e.thicknessMap)),e.anisotropyMap!==void 0&&(i.anisotropyMap=n(e.anisotropyMap)),e.sheenColorMap!==void 0&&(i.sheenColorMap=n(e.sheenColorMap)),e.sheenRoughnessMap!==void 0&&(i.sheenRoughnessMap=n(e.sheenRoughnessMap)),i}setTextures(e){return this.textures=e,this}createMaterialFromType(e){return jh.createMaterialFromType(e)}static createMaterialFromType(e){const t={ShadowMaterial:jg,SpriteMaterial:pd,RawShaderMaterial:Jg,ShaderMaterial:_t,PointsMaterial:Fh,MeshPhysicalMaterial:Xn,MeshStandardMaterial:Wa,MeshPhongMaterial:Qg,MeshToonMaterial:ex,MeshNormalMaterial:tx,MeshLambertMaterial:nx,MeshDepthMaterial:fd,MeshDistanceMaterial:dd,MeshBasicMaterial:Yt,MeshMatcapMaterial:ix,LineDashedMaterial:sx,LineBasicMaterial:rn,Material:Bt};return new t[e]}}class ls{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class Jh extends Ve{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class gx extends pn{constructor(e){super(e)}load(e,t,n,i){const r=this,o=new ii(r.manager);o.setPath(r.path),o.setRequestHeader(r.requestHeader),o.setWithCredentials(r.withCredentials),o.load(e,function(a){try{t(r.parse(JSON.parse(a)))}catch(c){i?i(c):console.error(c),r.manager.itemError(e)}},n,i)}parse(e){const t={},n={};function i(d,p){if(t[p]!==void 0)return t[p];const m=d.interleavedBuffers[p],g=r(d,m.buffer),_=Vr(m.type,g),v=new Ba(_,m.stride);return v.uuid=m.uuid,t[p]=v,v}function r(d,p){if(n[p]!==void 0)return n[p];const m=d.arrayBuffers[p],g=new Uint32Array(m).buffer;return n[p]=g,g}const o=e.isInstancedBufferGeometry?new Jh:new Ve,a=e.data.index;if(a!==void 0){const d=Vr(a.type,a.array);o.setIndex(new Pe(d,1))}const c=e.data.attributes;for(const d in c){const p=c[d];let x;if(p.isInterleavedBufferAttribute){const m=i(e.data,p.data);x=new _i(m,p.itemSize,p.offset,p.normalized)}else{const m=Vr(p.type,p.array),g=p.isInstancedBufferAttribute?ni:Pe;x=new g(m,p.itemSize,p.normalized)}p.name!==void 0&&(x.name=p.name),p.usage!==void 0&&x.setUsage(p.usage),o.setAttribute(d,x)}const l=e.data.morphAttributes;if(l)for(const d in l){const p=l[d],x=[];for(let m=0,g=p.length;m<g;m++){const _=p[m];let v;if(_.isInterleavedBufferAttribute){const y=i(e.data,_.data);v=new _i(y,_.itemSize,_.offset,_.normalized)}else{const y=Vr(_.type,_.array);v=new Pe(y,_.itemSize,_.normalized)}_.name!==void 0&&(v.name=_.name),x.push(v)}o.morphAttributes[d]=x}e.data.morphTargetsRelative&&(o.morphTargetsRelative=!0);const u=e.data.groups||e.data.drawcalls||e.data.offsets;if(u!==void 0)for(let d=0,p=u.length;d!==p;++d){const x=u[d];o.addGroup(x.start,x.count,x.materialIndex)}const f=e.data.boundingSphere;if(f!==void 0){const d=new I;f.center!==void 0&&d.fromArray(f.center),o.boundingSphere=new Ot(d,f.radius)}return e.name&&(o.name=e.name),e.userData&&(o.userData=e.userData),o}}class DS extends pn{constructor(e){super(e)}load(e,t,n,i){const r=this,o=this.path===""?ls.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||o;const a=new ii(this.manager);a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(c){let l=null;try{l=JSON.parse(c)}catch(u){i!==void 0&&i(u),console.error("THREE:ObjectLoader: Can't parse "+e+".",u.message);return}const h=l.metadata;if(h===void 0||h.type===void 0||h.type.toLowerCase()==="geometry"){i!==void 0&&i(new Error("THREE.ObjectLoader: Can't load "+e)),console.error("THREE.ObjectLoader: Can't load "+e);return}r.parse(l,t)},n,i)}async loadAsync(e,t){const n=this,i=this.path===""?ls.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||i;const r=new ii(this.manager);r.setPath(this.path),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials);const o=await r.loadAsync(e,t),a=JSON.parse(o),c=a.metadata;if(c===void 0||c.type===void 0||c.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+e);return await n.parseAsync(a)}parse(e,t){const n=this.parseAnimations(e.animations),i=this.parseShapes(e.shapes),r=this.parseGeometries(e.geometries,i),o=this.parseImages(e.images,function(){t!==void 0&&t(l)}),a=this.parseTextures(e.textures,o),c=this.parseMaterials(e.materials,a),l=this.parseObject(e.object,r,c,a,n),h=this.parseSkeletons(e.skeletons,l);if(this.bindSkeletons(l,h),this.bindLightTargets(l),t!==void 0){let u=!1;for(const f in o)if(o[f].data instanceof HTMLImageElement){u=!0;break}u===!1&&t(l)}return l}async parseAsync(e){const t=this.parseAnimations(e.animations),n=this.parseShapes(e.shapes),i=this.parseGeometries(e.geometries,n),r=await this.parseImagesAsync(e.images),o=this.parseTextures(e.textures,r),a=this.parseMaterials(e.materials,o),c=this.parseObject(e.object,i,a,o,t),l=this.parseSkeletons(e.skeletons,c);return this.bindSkeletons(c,l),this.bindLightTargets(c),c}parseShapes(e){const t={};if(e!==void 0)for(let n=0,i=e.length;n<i;n++){const r=new Js().fromJSON(e[n]);t[r.uuid]=r}return t}parseSkeletons(e,t){const n={},i={};if(t.traverse(function(r){r.isBone&&(i[r.uuid]=r)}),e!==void 0)for(let r=0,o=e.length;r<o;r++){const a=new ka().fromJSON(e[r],i);n[a.uuid]=a}return n}parseGeometries(e,t){const n={};if(e!==void 0){const i=new gx;for(let r=0,o=e.length;r<o;r++){let a;const c=e[r];switch(c.type){case"BufferGeometry":case"InstancedBufferGeometry":a=i.parse(c);break;default:c.type in fm?a=fm[c.type].fromJSON(c,t):console.warn(`THREE.ObjectLoader: Unsupported geometry type "${c.type}"`)}a.uuid=c.uuid,c.name!==void 0&&(a.name=c.name),c.userData!==void 0&&(a.userData=c.userData),n[c.uuid]=a}}return n}parseMaterials(e,t){const n={},i={};if(e!==void 0){const r=new jh;r.setTextures(t);for(let o=0,a=e.length;o<a;o++){const c=e[o];n[c.uuid]===void 0&&(n[c.uuid]=r.parse(c)),i[c.uuid]=n[c.uuid]}}return i}parseAnimations(e){const t={};if(e!==void 0)for(let n=0;n<e.length;n++){const i=e[n],r=co.parse(i);t[r.uuid]=r}return t}parseImages(e,t){const n=this,i={};let r;function o(c){return n.manager.itemStart(c),r.load(c,function(){n.manager.itemEnd(c)},void 0,function(){n.manager.itemError(c),n.manager.itemEnd(c)})}function a(c){if(typeof c=="string"){const l=c,h=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(l)?l:n.resourcePath+l;return o(h)}else return c.data?{data:Vr(c.type,c.data),width:c.width,height:c.height}:null}if(e!==void 0&&e.length>0){const c=new Td(t);r=new ba(c),r.setCrossOrigin(this.crossOrigin);for(let l=0,h=e.length;l<h;l++){const u=e[l],f=u.url;if(Array.isArray(f)){const d=[];for(let p=0,x=f.length;p<x;p++){const m=f[p],g=a(m);g!==null&&(g instanceof HTMLImageElement?d.push(g):d.push(new Hn(g.data,g.width,g.height)))}i[u.uuid]=new Gs(d)}else{const d=a(u.url);i[u.uuid]=new Gs(d)}}}return i}async parseImagesAsync(e){const t=this,n={};let i;async function r(o){if(typeof o=="string"){const a=o,c=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(a)?a:t.resourcePath+a;return await i.loadAsync(c)}else return o.data?{data:Vr(o.type,o.data),width:o.width,height:o.height}:null}if(e!==void 0&&e.length>0){i=new ba(this.manager),i.setCrossOrigin(this.crossOrigin);for(let o=0,a=e.length;o<a;o++){const c=e[o],l=c.url;if(Array.isArray(l)){const h=[];for(let u=0,f=l.length;u<f;u++){const d=l[u],p=await r(d);p!==null&&(p instanceof HTMLImageElement?h.push(p):h.push(new Hn(p.data,p.width,p.height)))}n[c.uuid]=new Gs(h)}else{const h=await r(c.url);n[c.uuid]=new Gs(h)}}}return n}parseTextures(e,t){function n(r,o){return typeof r=="number"?r:(console.warn("THREE.ObjectLoader.parseTexture: Constant should be in numeric form.",r),o[r])}const i={};if(e!==void 0)for(let r=0,o=e.length;r<o;r++){const a=e[r];a.image===void 0&&console.warn('THREE.ObjectLoader: No "image" specified for',a.uuid),t[a.image]===void 0&&console.warn("THREE.ObjectLoader: Undefined image",a.image);const c=t[a.image],l=c.data;let h;Array.isArray(l)?(h=new Oa,l.length===6&&(h.needsUpdate=!0)):(l&&l.data?h=new Hn:h=new wt,l&&(h.needsUpdate=!0)),h.source=c,h.uuid=a.uuid,a.name!==void 0&&(h.name=a.name),a.mapping!==void 0&&(h.mapping=n(a.mapping,US)),a.channel!==void 0&&(h.channel=a.channel),a.offset!==void 0&&h.offset.fromArray(a.offset),a.repeat!==void 0&&h.repeat.fromArray(a.repeat),a.center!==void 0&&h.center.fromArray(a.center),a.rotation!==void 0&&(h.rotation=a.rotation),a.wrap!==void 0&&(h.wrapS=n(a.wrap[0],gm),h.wrapT=n(a.wrap[1],gm)),a.format!==void 0&&(h.format=a.format),a.internalFormat!==void 0&&(h.internalFormat=a.internalFormat),a.type!==void 0&&(h.type=a.type),a.colorSpace!==void 0&&(h.colorSpace=a.colorSpace),a.minFilter!==void 0&&(h.minFilter=n(a.minFilter,xm)),a.magFilter!==void 0&&(h.magFilter=n(a.magFilter,xm)),a.anisotropy!==void 0&&(h.anisotropy=a.anisotropy),a.flipY!==void 0&&(h.flipY=a.flipY),a.generateMipmaps!==void 0&&(h.generateMipmaps=a.generateMipmaps),a.premultiplyAlpha!==void 0&&(h.premultiplyAlpha=a.premultiplyAlpha),a.unpackAlignment!==void 0&&(h.unpackAlignment=a.unpackAlignment),a.compareFunction!==void 0&&(h.compareFunction=a.compareFunction),a.userData!==void 0&&(h.userData=a.userData),i[a.uuid]=h}return i}parseObject(e,t,n,i,r){let o;function a(f){return t[f]===void 0&&console.warn("THREE.ObjectLoader: Undefined geometry",f),t[f]}function c(f){if(f!==void 0){if(Array.isArray(f)){const d=[];for(let p=0,x=f.length;p<x;p++){const m=f[p];n[m]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",m),d.push(n[m])}return d}return n[f]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",f),n[f]}}function l(f){return i[f]===void 0&&console.warn("THREE.ObjectLoader: Undefined texture",f),i[f]}let h,u;switch(e.type){case"Scene":o=new Uh,e.background!==void 0&&(Number.isInteger(e.background)?o.background=new pe(e.background):o.background=l(e.background)),e.environment!==void 0&&(o.environment=l(e.environment)),e.fog!==void 0&&(e.fog.type==="Fog"?o.fog=new Dh(e.fog.color,e.fog.near,e.fog.far):e.fog.type==="FogExp2"&&(o.fog=new Lh(e.fog.color,e.fog.density)),e.fog.name!==""&&(o.fog.name=e.fog.name)),e.backgroundBlurriness!==void 0&&(o.backgroundBlurriness=e.backgroundBlurriness),e.backgroundIntensity!==void 0&&(o.backgroundIntensity=e.backgroundIntensity),e.backgroundRotation!==void 0&&o.backgroundRotation.fromArray(e.backgroundRotation),e.environmentIntensity!==void 0&&(o.environmentIntensity=e.environmentIntensity),e.environmentRotation!==void 0&&o.environmentRotation.fromArray(e.environmentRotation);break;case"PerspectiveCamera":o=new Nt(e.fov,e.aspect,e.near,e.far),e.focus!==void 0&&(o.focus=e.focus),e.zoom!==void 0&&(o.zoom=e.zoom),e.filmGauge!==void 0&&(o.filmGauge=e.filmGauge),e.filmOffset!==void 0&&(o.filmOffset=e.filmOffset),e.view!==void 0&&(o.view=Object.assign({},e.view));break;case"OrthographicCamera":o=new fo(e.left,e.right,e.top,e.bottom,e.near,e.far),e.zoom!==void 0&&(o.zoom=e.zoom),e.view!==void 0&&(o.view=Object.assign({},e.view));break;case"AmbientLight":o=new fx(e.color,e.intensity);break;case"DirectionalLight":o=new Pd(e.color,e.intensity),o.target=e.target||"";break;case"PointLight":o=new Id(e.color,e.intensity,e.distance,e.decay);break;case"RectAreaLight":o=new dx(e.color,e.intensity,e.width,e.height);break;case"SpotLight":o=new Rd(e.color,e.intensity,e.distance,e.angle,e.penumbra,e.decay),o.target=e.target||"";break;case"HemisphereLight":o=new ux(e.color,e.groundColor,e.intensity);break;case"LightProbe":o=new mx().fromJSON(e);break;case"SkinnedMesh":h=a(e.geometry),u=c(e.material),o=new md(h,u),e.bindMode!==void 0&&(o.bindMode=e.bindMode),e.bindMatrix!==void 0&&o.bindMatrix.fromArray(e.bindMatrix),e.skeleton!==void 0&&(o.skeleton=e.skeleton);break;case"Mesh":h=a(e.geometry),u=c(e.material),o=new st(h,u);break;case"InstancedMesh":h=a(e.geometry),u=c(e.material);const f=e.count,d=e.instanceMatrix,p=e.instanceColor;o=new Dn(h,u,f),o.instanceMatrix=new ni(new Float32Array(d.array),16),p!==void 0&&(o.instanceColor=new ni(new Float32Array(p.array),p.itemSize));break;case"BatchedMesh":h=a(e.geometry),u=c(e.material),o=new kg(e.maxInstanceCount,e.maxVertexCount,e.maxIndexCount,u),o.geometry=h,o.perObjectFrustumCulled=e.perObjectFrustumCulled,o.sortObjects=e.sortObjects,o._drawRanges=e.drawRanges,o._reservedRanges=e.reservedRanges,o._visibility=e.visibility,o._active=e.active,o._bounds=e.bounds.map(x=>{const m=new $t;m.min.fromArray(x.boxMin),m.max.fromArray(x.boxMax);const g=new Ot;return g.radius=x.sphereRadius,g.center.fromArray(x.sphereCenter),{boxInitialized:x.boxInitialized,box:m,sphereInitialized:x.sphereInitialized,sphere:g}}),o._maxInstanceCount=e.maxInstanceCount,o._maxVertexCount=e.maxVertexCount,o._maxIndexCount=e.maxIndexCount,o._geometryInitialized=e.geometryInitialized,o._geometryCount=e.geometryCount,o._matricesTexture=l(e.matricesTexture.uuid),e.colorsTexture!==void 0&&(o._colorsTexture=l(e.colorsTexture.uuid));break;case"LOD":o=new Bg;break;case"Line":o=new Wi(a(e.geometry),c(e.material));break;case"LineLoop":o=new gd(a(e.geometry),c(e.material));break;case"LineSegments":o=new ri(a(e.geometry),c(e.material));break;case"PointCloud":case"Points":o=new zh(a(e.geometry),c(e.material));break;case"Sprite":o=new Og(c(e.material));break;case"Group":o=new di;break;case"Bone":o=new Nh;break;default:o=new rt}if(o.uuid=e.uuid,e.name!==void 0&&(o.name=e.name),e.matrix!==void 0?(o.matrix.fromArray(e.matrix),e.matrixAutoUpdate!==void 0&&(o.matrixAutoUpdate=e.matrixAutoUpdate),o.matrixAutoUpdate&&o.matrix.decompose(o.position,o.quaternion,o.scale)):(e.position!==void 0&&o.position.fromArray(e.position),e.rotation!==void 0&&o.rotation.fromArray(e.rotation),e.quaternion!==void 0&&o.quaternion.fromArray(e.quaternion),e.scale!==void 0&&o.scale.fromArray(e.scale)),e.up!==void 0&&o.up.fromArray(e.up),e.castShadow!==void 0&&(o.castShadow=e.castShadow),e.receiveShadow!==void 0&&(o.receiveShadow=e.receiveShadow),e.shadow&&(e.shadow.intensity!==void 0&&(o.shadow.intensity=e.shadow.intensity),e.shadow.bias!==void 0&&(o.shadow.bias=e.shadow.bias),e.shadow.normalBias!==void 0&&(o.shadow.normalBias=e.shadow.normalBias),e.shadow.radius!==void 0&&(o.shadow.radius=e.shadow.radius),e.shadow.mapSize!==void 0&&o.shadow.mapSize.fromArray(e.shadow.mapSize),e.shadow.camera!==void 0&&(o.shadow.camera=this.parseObject(e.shadow.camera))),e.visible!==void 0&&(o.visible=e.visible),e.frustumCulled!==void 0&&(o.frustumCulled=e.frustumCulled),e.renderOrder!==void 0&&(o.renderOrder=e.renderOrder),e.userData!==void 0&&(o.userData=e.userData),e.layers!==void 0&&(o.layers.mask=e.layers),e.children!==void 0){const f=e.children;for(let d=0;d<f.length;d++)o.add(this.parseObject(f[d],t,n,i,r))}if(e.animations!==void 0){const f=e.animations;for(let d=0;d<f.length;d++){const p=f[d];o.animations.push(r[p])}}if(e.type==="LOD"){e.autoUpdate!==void 0&&(o.autoUpdate=e.autoUpdate);const f=e.levels;for(let d=0;d<f.length;d++){const p=f[d],x=o.getObjectByProperty("uuid",p.object);x!==void 0&&o.addLevel(x,p.distance,p.hysteresis)}}return o}bindSkeletons(e,t){Object.keys(t).length!==0&&e.traverse(function(n){if(n.isSkinnedMesh===!0&&n.skeleton!==void 0){const i=t[n.skeleton];i===void 0?console.warn("THREE.ObjectLoader: No skeleton found with UUID:",n.skeleton):n.bind(i,n.bindMatrix)}})}bindLightTargets(e){e.traverse(function(t){if(t.isDirectionalLight||t.isSpotLight){const n=t.target,i=e.getObjectByProperty("uuid",n);i!==void 0?t.target=i:t.target=new rt}})}}const US={UVMapping:yh,CubeReflectionMapping:Hi,CubeRefractionMapping:us,EquirectangularReflectionMapping:fa,EquirectangularRefractionMapping:da,CubeUVReflectionMapping:lo},gm={RepeatWrapping:yi,ClampToEdgeWrapping:Cn,MirroredRepeatWrapping:to},xm={NearestFilter:zt,NearestMipmapNearestFilter:_h,NearestMipmapLinearFilter:ks,LinearFilter:bt,LinearMipmapNearestFilter:Xr,LinearMipmapLinearFilter:Rn};class xx extends pn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=Fi.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Fi.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),Fi.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Fi.add(e,c),r.manager.itemStart(e)}}let Uc;class Ld{static getContext(){return Uc===void 0&&(Uc=new(window.AudioContext||window.webkitAudioContext)),Uc}static setContext(e){Uc=e}}class NS extends pn{constructor(e){super(e)}load(e,t,n,i){const r=this,o=new ii(this.manager);o.setResponseType("arraybuffer"),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(c){try{const l=c.slice(0);Ld.getContext().decodeAudioData(l,function(u){t(u)}).catch(a)}catch(l){a(l)}},n,i);function a(c){i?i(c):console.error(c),r.manager.itemError(e)}}}const vm=new Ae,ym=new Ae,Es=new Ae;class FS{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new Nt,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new Nt,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(e){const t=this._cache;if(t.focus!==e.focus||t.fov!==e.fov||t.aspect!==e.aspect*this.aspect||t.near!==e.near||t.far!==e.far||t.zoom!==e.zoom||t.eyeSep!==this.eyeSep){t.focus=e.focus,t.fov=e.fov,t.aspect=e.aspect*this.aspect,t.near=e.near,t.far=e.far,t.zoom=e.zoom,t.eyeSep=this.eyeSep,Es.copy(e.projectionMatrix);const i=t.eyeSep/2,r=i*t.near/t.focus,o=t.near*Math.tan(js*t.fov*.5)/t.zoom;let a,c;ym.elements[12]=-i,vm.elements[12]=i,a=-o*t.aspect+r,c=o*t.aspect+r,Es.elements[0]=2*t.near/(c-a),Es.elements[8]=(c+a)/(c-a),this.cameraL.projectionMatrix.copy(Es),a=-o*t.aspect-r,c=o*t.aspect-r,Es.elements[0]=2*t.near/(c-a),Es.elements[8]=(c+a)/(c-a),this.cameraR.projectionMatrix.copy(Es)}this.cameraL.matrixWorld.copy(e.matrixWorld).multiply(ym),this.cameraR.matrixWorld.copy(e.matrixWorld).multiply(vm)}}class Dd{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=_m(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=_m();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function _m(){return performance.now()}const Cs=new I,Mm=new yt,zS=new I,Rs=new I;class OS extends rt{constructor(){super(),this.type="AudioListener",this.context=Ld.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._clock=new Dd}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(e){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=e,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}updateMatrixWorld(e){super.updateMatrixWorld(e);const t=this.context.listener,n=this.up;if(this.timeDelta=this._clock.getDelta(),this.matrixWorld.decompose(Cs,Mm,zS),Rs.set(0,0,-1).applyQuaternion(Mm),t.positionX){const i=this.context.currentTime+this.timeDelta;t.positionX.linearRampToValueAtTime(Cs.x,i),t.positionY.linearRampToValueAtTime(Cs.y,i),t.positionZ.linearRampToValueAtTime(Cs.z,i),t.forwardX.linearRampToValueAtTime(Rs.x,i),t.forwardY.linearRampToValueAtTime(Rs.y,i),t.forwardZ.linearRampToValueAtTime(Rs.z,i),t.upX.linearRampToValueAtTime(n.x,i),t.upY.linearRampToValueAtTime(n.y,i),t.upZ.linearRampToValueAtTime(n.z,i)}else t.setPosition(Cs.x,Cs.y,Cs.z),t.setOrientation(Rs.x,Rs.y,Rs.z,n.x,n.y,n.z)}}class vx extends rt{constructor(e){super(),this.type="Audio",this.listener=e,this.context=e.context,this.gain=this.context.createGain(),this.gain.connect(e.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(e){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=e,this.connect(),this}setMediaElementSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(e),this.connect(),this}setMediaStreamSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(e),this.connect(),this}setBuffer(e){return this.buffer=e,this.sourceType="buffer",this.autoplay&&this.play(),this}play(e=0){if(this.isPlaying===!0){console.warn("THREE.Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+e;const t=this.context.createBufferSource();return t.buffer=this.buffer,t.loop=this.loop,t.loopStart=this.loopStart,t.loopEnd=this.loopEnd,t.onended=this.onEnded.bind(this),t.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=t,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(e=0){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+e),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].connect(this.filters[e]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].disconnect(this.filters[e]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(e){return e||(e=[]),this._connected===!0?(this.disconnect(),this.filters=e.slice(),this.connect()):this.filters=e.slice(),this}setDetune(e){return this.detune=e,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(e){return this.setFilters(e?[e]:[])}setPlaybackRate(e){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.playbackRate=e,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1}getLoop(){return this.hasPlaybackControl===!1?(console.warn("THREE.Audio: this Audio has no playback control."),!1):this.loop}setLoop(e){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.loop=e,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(e){return this.loopStart=e,this}setLoopEnd(e){return this.loopEnd=e,this}getVolume(){return this.gain.gain.value}setVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}}const Is=new I,bm=new yt,BS=new I,Ps=new I;class kS extends vx{constructor(e){super(e),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){super.connect(),this.panner.connect(this.gain)}disconnect(){super.disconnect(),this.panner.disconnect(this.gain)}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(e){return this.panner.refDistance=e,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(e){return this.panner.rolloffFactor=e,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(e){return this.panner.distanceModel=e,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(e){return this.panner.maxDistance=e,this}setDirectionalCone(e,t,n){return this.panner.coneInnerAngle=e,this.panner.coneOuterAngle=t,this.panner.coneOuterGain=n,this}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(Is,bm,BS),Ps.set(0,0,1).applyQuaternion(bm);const t=this.panner;if(t.positionX){const n=this.context.currentTime+this.listener.timeDelta;t.positionX.linearRampToValueAtTime(Is.x,n),t.positionY.linearRampToValueAtTime(Is.y,n),t.positionZ.linearRampToValueAtTime(Is.z,n),t.orientationX.linearRampToValueAtTime(Ps.x,n),t.orientationY.linearRampToValueAtTime(Ps.y,n),t.orientationZ.linearRampToValueAtTime(Ps.z,n)}else t.setPosition(Is.x,Is.y,Is.z),t.setOrientation(Ps.x,Ps.y,Ps.z)}}class VS{constructor(e,t=2048){this.analyser=e.context.createAnalyser(),this.analyser.fftSize=t,this.data=new Uint8Array(this.analyser.frequencyBinCount),e.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let e=0;const t=this.getFrequencyData();for(let n=0;n<t.length;n++)e+=t[n];return e/t.length}}class yx{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,o;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const n=this.buffer,i=this.valueSize,r=e*i+i;let o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[r+a]=n[a];o=t}else{o+=t;const a=t/o;this._mixBufferRegion(n,r,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(e){const t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){const c=t*this._origIndex;this._mixBufferRegion(n,i,c,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){a.setValue(n,i);break}}saveOriginalState(){const e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,o=i;r!==o;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,i){yt.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){const o=this._workIndex*r;yt.multiplyQuaternionsFlat(e,o,e,t,e,n),yt.slerpFlat(e,t,e,t,e,o,i)}_lerp(e,t,n,i,r){const o=1-i;for(let a=0;a!==r;++a){const c=t+a;e[c]=e[c]*o+e[n+a]*i}}_lerpAdditive(e,t,n,i,r){for(let o=0;o!==r;++o){const a=t+o;e[a]=e[a]+e[n+o]*i}}}const Ud="\\[\\]\\.:\\/",HS=new RegExp("["+Ud+"]","g"),Nd="[^"+Ud+"]",GS="[^"+Ud.replace("\\.","")+"]",WS=/((?:WC+[\/:])*)/.source.replace("WC",Nd),XS=/(WCOD+)?/.source.replace("WCOD",GS),qS=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nd),YS=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nd),$S=new RegExp("^"+WS+XS+qS+YS+"$"),KS=["material","materials","bones","map"];class ZS{constructor(e,t,n){const i=n||at.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class at{constructor(e,t,n){this.path=t,this.parsedPath=n||at.parseTrackName(t),this.node=at.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new at.Composite(e,t,n):new at(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(HS,"")}static parseTrackName(e){const t=$S.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);KS.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let r=t.propertyIndex;if(e||(e=at.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const o=e[i];if(o===void 0){const l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}at.Composite=ZS;at.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};at.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};at.prototype.GetterByBindingType=[at.prototype._getValue_direct,at.prototype._getValue_array,at.prototype._getValue_arrayElement,at.prototype._getValue_toArray];at.prototype.SetterByBindingTypeAndVersioning=[[at.prototype._setValue_direct,at.prototype._setValue_direct_setNeedsUpdate,at.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[at.prototype._setValue_array,at.prototype._setValue_array_setNeedsUpdate,at.prototype._setValue_array_setMatrixWorldNeedsUpdate],[at.prototype._setValue_arrayElement,at.prototype._setValue_arrayElement_setNeedsUpdate,at.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[at.prototype._setValue_fromArray,at.prototype._setValue_fromArray_setNeedsUpdate,at.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class jS{constructor(){this.isAnimationObjectGroup=!0,this.uuid=Ln(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;const e={};this._indicesByUUID=e;for(let n=0,i=arguments.length;n!==i;++n)e[arguments[n].uuid]=n;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};const t=this;this.stats={objects:{get total(){return t._objects.length},get inUse(){return this.total-t.nCachedObjects_}},get bindingsPerObject(){return t._bindings.length}}}add(){const e=this._objects,t=this._indicesByUUID,n=this._paths,i=this._parsedPaths,r=this._bindings,o=r.length;let a,c=e.length,l=this.nCachedObjects_;for(let h=0,u=arguments.length;h!==u;++h){const f=arguments[h],d=f.uuid;let p=t[d];if(p===void 0){p=c++,t[d]=p,e.push(f);for(let x=0,m=o;x!==m;++x)r[x].push(new at(f,n[x],i[x]))}else if(p<l){a=e[p];const x=--l,m=e[x];t[m.uuid]=p,e[p]=m,t[d]=x,e[x]=f;for(let g=0,_=o;g!==_;++g){const v=r[g],y=v[x];let w=v[p];v[p]=y,w===void 0&&(w=new at(f,n[g],i[g])),v[x]=w}}else e[p]!==a&&console.error("THREE.AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=l}remove(){const e=this._objects,t=this._indicesByUUID,n=this._bindings,i=n.length;let r=this.nCachedObjects_;for(let o=0,a=arguments.length;o!==a;++o){const c=arguments[o],l=c.uuid,h=t[l];if(h!==void 0&&h>=r){const u=r++,f=e[u];t[f.uuid]=h,e[h]=f,t[l]=u,e[u]=c;for(let d=0,p=i;d!==p;++d){const x=n[d],m=x[u],g=x[h];x[h]=m,x[u]=g}}}this.nCachedObjects_=r}uncache(){const e=this._objects,t=this._indicesByUUID,n=this._bindings,i=n.length;let r=this.nCachedObjects_,o=e.length;for(let a=0,c=arguments.length;a!==c;++a){const l=arguments[a],h=l.uuid,u=t[h];if(u!==void 0)if(delete t[h],u<r){const f=--r,d=e[f],p=--o,x=e[p];t[d.uuid]=u,e[u]=d,t[x.uuid]=f,e[f]=x,e.pop();for(let m=0,g=i;m!==g;++m){const _=n[m],v=_[f],y=_[p];_[u]=v,_[f]=y,_.pop()}}else{const f=--o,d=e[f];f>0&&(t[d.uuid]=u),e[u]=d,e.pop();for(let p=0,x=i;p!==x;++p){const m=n[p];m[u]=m[f],m.pop()}}}this.nCachedObjects_=r}subscribe_(e,t){const n=this._bindingsIndicesByPath;let i=n[e];const r=this._bindings;if(i!==void 0)return r[i];const o=this._paths,a=this._parsedPaths,c=this._objects,l=c.length,h=this.nCachedObjects_,u=new Array(l);i=r.length,n[e]=i,o.push(e),a.push(t),r.push(u);for(let f=h,d=c.length;f!==d;++f){const p=c[f];u[f]=new at(p,e,t)}return u}unsubscribe_(e){const t=this._bindingsIndicesByPath,n=t[e];if(n!==void 0){const i=this._paths,r=this._parsedPaths,o=this._bindings,a=o.length-1,c=o[a],l=e[a];t[l]=n,o[n]=c,o.pop(),r[n]=r[a],r.pop(),i[n]=i[a],i.pop()}}}class _x{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;const r=t.tracks,o=r.length,a=new Array(o),c={endingStart:Vs,endingEnd:Vs};for(let l=0;l!==o;++l){const h=r[l].createInterpolant(null);a[l]=h,h.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=ag,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n){if(e.fadeOut(t),this.fadeIn(t),n){const i=this._clip.duration,r=e._clip.duration,o=r/i,a=i/r;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n){return e.crossFadeFrom(this,t,n)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){const i=this._mixer,r=i.time,o=this.timeScale;let a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);const c=a.parameterPositions,l=a.sampleValues;return c[0]=r,c[1]=r+n,l[0]=e/o,l[1]=t/o,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}const r=this._startTime;if(r!==null){const c=(e-r)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);const o=this._updateTime(t),a=this._updateWeight(e);if(a>0){const c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case rd:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(o),l[h].accumulateAdditive(a);break;case Th:default:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(o),l[h].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const n=this._weightInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,n=this.loop;let i=this.time+e,r=this._loopCount;const o=n===cg;if(e===0)return r===-1?i:o&&(r&1)===1?t-i:i;if(n===og){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=t||i<0){const a=Math.floor(i/t);i-=t*a,r+=Math.abs(a);const c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){const l=e<0;this._setEndings(l,!l,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){const i=this._interpolantSettings;n?(i.endingStart=Hs,i.endingEnd=Hs):(e?i.endingStart=this.zeroSlopeAtStart?Hs:Vs:i.endingStart=pa,t?i.endingEnd=this.zeroSlopeAtEnd?Hs:Vs:i.endingEnd=pa)}_scheduleFading(e,t,n){const i=this._mixer,r=i.time;let o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);const a=o.parameterPositions,c=o.sampleValues;return a[0]=r,c[0]=t,a[1]=r+e,c[1]=n,this}}const JS=new Float32Array(1);class Mx extends Mi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){const n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,o=e._propertyBindings,a=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName;let h=l[c];h===void 0&&(h={},l[c]=h);for(let u=0;u!==r;++u){const f=i[u],d=f.name;let p=h[d];if(p!==void 0)++p.referenceCount,o[u]=p;else{if(p=o[u],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,c,d));continue}const x=t&&t._propertyBindings[u].binding.parsedPath;p=new yx(at.create(n,d,x),f.ValueTypeName,f.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,c,d),o[u]=p}a[u].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip[i];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){const i=this._actions,r=this._actionsByClip;let o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{const a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){const t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;const r=e._clip.uuid,o=this._actionsByClip,a=o[r],c=a.knownActions,l=c[c.length-1],h=e._byClipCacheIndex;l._byClipCacheIndex=h,c[h]=l,c.pop(),e._byClipCacheIndex=null;const u=a.actionByRoot,f=(e._localRoot||this._root).uuid;delete u[f],c.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){const t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){const t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){const i=this._bindingsByRootAndName,r=this._bindings;let o=i[t];o===void 0&&(o={},i[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){const t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[i],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[i]}_lendBinding(e){const t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){const t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let n=e[t];return n===void 0&&(n=new Sd(new Float32Array(2),new Float32Array(2),1,JS),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){const t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){const i=t||this._root,r=i.uuid;let o=typeof e=="string"?co.findByName(i,e):e;const a=o!==null?o.uuid:e,c=this._actionsByClip[a];let l=null;if(n===void 0&&(o!==null?n=o.blendMode:n=Th),c!==void 0){const u=c.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;l=c.knownActions[0],o===null&&(o=l._clip)}if(o===null)return null;const h=new _x(this,o,t,n);return this._bindAction(h,l),this._addInactiveAction(h,a,r),h}existingAction(e,t){const n=t||this._root,i=n.uuid,r=typeof e=="string"?co.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;const t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(i,e,r,o);const a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,n=e.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){const o=r.knownActions;for(let a=0,c=o.length;a!==c;++a){const l=o[a];this._deactivateAction(l);const h=l._cacheIndex,u=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(l)}delete i[n]}}uncacheRoot(e){const t=e.uuid,n=this._actionsByClip;for(const o in n){const a=n[o].actionByRoot,c=a[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}const i=this._bindingsByRootAndName,r=i[t];if(r!==void 0)for(const o in r){const a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){const n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}class Fd{constructor(e){this.value=e}clone(){return new Fd(this.value.clone===void 0?this.value:this.value.clone())}}let QS=0;class eA extends Mi{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:QS++}),this.name="",this.usage=ma,this.uniforms=[]}add(e){return this.uniforms.push(e),this}remove(e){const t=this.uniforms.indexOf(e);return t!==-1&&this.uniforms.splice(t,1),this}setName(e){return this.name=e,this}setUsage(e){return this.usage=e,this}dispose(){return this.dispatchEvent({type:"dispose"}),this}copy(e){this.name=e.name,this.usage=e.usage;const t=e.uniforms;this.uniforms.length=0;for(let n=0,i=t.length;n<i;n++){const r=Array.isArray(t[n])?t[n]:[t[n]];for(let o=0;o<r.length;o++)this.uniforms.push(r[o].clone())}return this}clone(){return new this.constructor().copy(this)}}class bx extends Ba{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){const t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){const t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}}class tA{constructor(e,t,n,i,r){this.isGLBufferAttribute=!0,this.name="",this.buffer=e,this.type=t,this.itemSize=n,this.elementSize=i,this.count=r,this.version=0}set needsUpdate(e){e===!0&&this.version++}setBuffer(e){return this.buffer=e,this}setType(e,t){return this.type=e,this.elementSize=t,this}setItemSize(e){return this.itemSize=e,this}setCount(e){return this.count=e,this}}const wm=new Ae;class nA{constructor(e,t,n=0,i=1/0){this.ray=new ho(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Rh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return wm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(wm),this}intersectObject(e,t=!0,n=[]){return Df(e,this,n,t),n.sort(Sm),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Df(e[i],this,n,t);return n.sort(Sm),n}}function Sm(s,e){return s.distance-e.distance}function Df(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let o=0,a=r.length;o<a;o++)Df(r[o],e,t,!0)}}class iA{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Ct(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class sA{constructor(e=1,t=0,n=0){return this.radius=e,this.theta=t,this.y=n,this}set(e,t,n){return this.radius=e,this.theta=t,this.y=n,this}copy(e){return this.radius=e.radius,this.theta=e.theta,this.y=e.y,this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+n*n),this.theta=Math.atan2(e,n),this.y=t,this}clone(){return new this.constructor().copy(this)}}class zd{constructor(e,t,n,i){zd.prototype.isMatrix2=!0,this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){const r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}}const Am=new ie;class rA{constructor(e=new ie(1/0,1/0),t=new ie(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Am.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Am).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Tm=new I,Nc=new I;class oA{constructor(e=new I,t=new I){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Tm.subVectors(e,this.start),Nc.subVectors(this.end,this.start);const n=Nc.dot(Nc);let r=Nc.dot(Tm)/n;return t&&(r=Ct(r,0,1)),r}closestPointToPoint(e,t,n){const i=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(i).add(this.start)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}const Em=new I;class aA extends rt{constructor(e,t){super(),this.light=e,this.matrixAutoUpdate=!1,this.color=t,this.type="SpotLightHelper";const n=new Ve,i=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let o=0,a=1,c=32;o<c;o++,a++){const l=o/c*Math.PI*2,h=a/c*Math.PI*2;i.push(Math.cos(l),Math.sin(l),1,Math.cos(h),Math.sin(h),1)}n.setAttribute("position",new Ce(i,3));const r=new rn({fog:!1,toneMapped:!1});this.cone=new ri(n,r),this.add(this.cone),this.update()}dispose(){this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorld.copy(this.light.matrixWorld);const e=this.light.distance?this.light.distance:1e3,t=e*Math.tan(this.light.angle);this.cone.scale.set(t,t,e),Em.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(Em),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}}const Qi=new I,Fc=new Ae,Xu=new Ae;class cA extends ri{constructor(e){const t=wx(e),n=new Ve,i=[],r=[],o=new pe(0,0,1),a=new pe(0,1,0);for(let l=0;l<t.length;l++){const h=t[l];h.parent&&h.parent.isBone&&(i.push(0,0,0),i.push(0,0,0),r.push(o.r,o.g,o.b),r.push(a.r,a.g,a.b))}n.setAttribute("position",new Ce(i,3)),n.setAttribute("color",new Ce(r,3));const c=new rn({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,c),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=e,this.bones=t,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1}updateMatrixWorld(e){const t=this.bones,n=this.geometry,i=n.getAttribute("position");Xu.copy(this.root.matrixWorld).invert();for(let r=0,o=0;r<t.length;r++){const a=t[r];a.parent&&a.parent.isBone&&(Fc.multiplyMatrices(Xu,a.matrixWorld),Qi.setFromMatrixPosition(Fc),i.setXYZ(o,Qi.x,Qi.y,Qi.z),Fc.multiplyMatrices(Xu,a.parent.matrixWorld),Qi.setFromMatrixPosition(Fc),i.setXYZ(o+1,Qi.x,Qi.y,Qi.z),o+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(e)}dispose(){this.geometry.dispose(),this.material.dispose()}}function wx(s){const e=[];s.isBone===!0&&e.push(s);for(let t=0;t<s.children.length;t++)e.push.apply(e,wx(s.children[t]));return e}class lA extends st{constructor(e,t,n){const i=new fs(t,4,2),r=new Yt({wireframe:!0,fog:!1,toneMapped:!1});super(i,r),this.light=e,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){this.geometry.dispose(),this.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}}const hA=new I,Cm=new pe,Rm=new pe;class uA extends rt{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";const i=new Ga(t);i.rotateY(Math.PI*.5),this.material=new Yt({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);const r=i.getAttribute("position"),o=new Float32Array(r.count*3);i.setAttribute("color",new Pe(o,3)),this.add(new st(i,this.material)),this.update()}dispose(){this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){const e=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{const t=e.geometry.getAttribute("color");Cm.copy(this.light.color),Rm.copy(this.light.groundColor);for(let n=0,i=t.count;n<i;n++){const r=n<i/2?Cm:Rm;t.setXYZ(n,r.r,r.g,r.b)}t.needsUpdate=!0}this.light.updateWorldMatrix(!0,!1),e.lookAt(hA.setFromMatrixPosition(this.light.matrixWorld).negate())}}class fA extends ri{constructor(e=10,t=10,n=4473924,i=8947848){n=new pe(n),i=new pe(i);const r=t/2,o=e/t,a=e/2,c=[],l=[];for(let f=0,d=0,p=-a;f<=t;f++,p+=o){c.push(-a,0,p,a,0,p),c.push(p,0,-a,p,0,a);const x=f===r?n:i;x.toArray(l,d),d+=3,x.toArray(l,d),d+=3,x.toArray(l,d),d+=3,x.toArray(l,d),d+=3}const h=new Ve;h.setAttribute("position",new Ce(c,3)),h.setAttribute("color",new Ce(l,3));const u=new rn({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class dA extends ri{constructor(e=10,t=16,n=8,i=64,r=4473924,o=8947848){r=new pe(r),o=new pe(o);const a=[],c=[];if(t>1)for(let u=0;u<t;u++){const f=u/t*(Math.PI*2),d=Math.sin(f)*e,p=Math.cos(f)*e;a.push(0,0,0),a.push(d,0,p);const x=u&1?r:o;c.push(x.r,x.g,x.b),c.push(x.r,x.g,x.b)}for(let u=0;u<n;u++){const f=u&1?r:o,d=e-e/n*u;for(let p=0;p<i;p++){let x=p/i*(Math.PI*2),m=Math.sin(x)*d,g=Math.cos(x)*d;a.push(m,0,g),c.push(f.r,f.g,f.b),x=(p+1)/i*(Math.PI*2),m=Math.sin(x)*d,g=Math.cos(x)*d,a.push(m,0,g),c.push(f.r,f.g,f.b)}}const l=new Ve;l.setAttribute("position",new Ce(a,3)),l.setAttribute("color",new Ce(c,3));const h=new rn({vertexColors:!0,toneMapped:!1});super(l,h),this.type="PolarGridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}const Im=new I,zc=new I,Pm=new I;class pA extends rt{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",t===void 0&&(t=1);let i=new Ve;i.setAttribute("position",new Ce([-t,t,0,t,t,0,t,-t,0,-t,-t,0,-t,t,0],3));const r=new rn({fog:!1,toneMapped:!1});this.lightPlane=new Wi(i,r),this.add(this.lightPlane),i=new Ve,i.setAttribute("position",new Ce([0,0,0,0,0,1],3)),this.targetLine=new Wi(i,r),this.add(this.targetLine),this.update()}dispose(){this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),Im.setFromMatrixPosition(this.light.matrixWorld),zc.setFromMatrixPosition(this.light.target.matrixWorld),Pm.subVectors(zc,Im),this.lightPlane.lookAt(zc),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(zc),this.targetLine.scale.z=Pm.length()}}const Oc=new I,Et=new ar;class mA extends ri{constructor(e){const t=new Ve,n=new rn({color:16777215,vertexColors:!0,toneMapped:!1}),i=[],r=[],o={};a("n1","n2"),a("n2","n4"),a("n4","n3"),a("n3","n1"),a("f1","f2"),a("f2","f4"),a("f4","f3"),a("f3","f1"),a("n1","f1"),a("n2","f2"),a("n3","f3"),a("n4","f4"),a("p","n1"),a("p","n2"),a("p","n3"),a("p","n4"),a("u1","u2"),a("u2","u3"),a("u3","u1"),a("c","t"),a("p","c"),a("cn1","cn2"),a("cn3","cn4"),a("cf1","cf2"),a("cf3","cf4");function a(p,x){c(p),c(x)}function c(p){i.push(0,0,0),r.push(0,0,0),o[p]===void 0&&(o[p]=[]),o[p].push(i.length/3-1)}t.setAttribute("position",new Ce(i,3)),t.setAttribute("color",new Ce(r,3)),super(t,n),this.type="CameraHelper",this.camera=e,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=o,this.update();const l=new pe(16755200),h=new pe(16711680),u=new pe(43775),f=new pe(16777215),d=new pe(3355443);this.setColors(l,h,u,f,d)}setColors(e,t,n,i,r){const a=this.geometry.getAttribute("color");a.setXYZ(0,e.r,e.g,e.b),a.setXYZ(1,e.r,e.g,e.b),a.setXYZ(2,e.r,e.g,e.b),a.setXYZ(3,e.r,e.g,e.b),a.setXYZ(4,e.r,e.g,e.b),a.setXYZ(5,e.r,e.g,e.b),a.setXYZ(6,e.r,e.g,e.b),a.setXYZ(7,e.r,e.g,e.b),a.setXYZ(8,e.r,e.g,e.b),a.setXYZ(9,e.r,e.g,e.b),a.setXYZ(10,e.r,e.g,e.b),a.setXYZ(11,e.r,e.g,e.b),a.setXYZ(12,e.r,e.g,e.b),a.setXYZ(13,e.r,e.g,e.b),a.setXYZ(14,e.r,e.g,e.b),a.setXYZ(15,e.r,e.g,e.b),a.setXYZ(16,e.r,e.g,e.b),a.setXYZ(17,e.r,e.g,e.b),a.setXYZ(18,e.r,e.g,e.b),a.setXYZ(19,e.r,e.g,e.b),a.setXYZ(20,e.r,e.g,e.b),a.setXYZ(21,e.r,e.g,e.b),a.setXYZ(22,e.r,e.g,e.b),a.setXYZ(23,e.r,e.g,e.b),a.setXYZ(24,t.r,t.g,t.b),a.setXYZ(25,t.r,t.g,t.b),a.setXYZ(26,t.r,t.g,t.b),a.setXYZ(27,t.r,t.g,t.b),a.setXYZ(28,t.r,t.g,t.b),a.setXYZ(29,t.r,t.g,t.b),a.setXYZ(30,t.r,t.g,t.b),a.setXYZ(31,t.r,t.g,t.b),a.setXYZ(32,n.r,n.g,n.b),a.setXYZ(33,n.r,n.g,n.b),a.setXYZ(34,n.r,n.g,n.b),a.setXYZ(35,n.r,n.g,n.b),a.setXYZ(36,n.r,n.g,n.b),a.setXYZ(37,n.r,n.g,n.b),a.setXYZ(38,i.r,i.g,i.b),a.setXYZ(39,i.r,i.g,i.b),a.setXYZ(40,r.r,r.g,r.b),a.setXYZ(41,r.r,r.g,r.b),a.setXYZ(42,r.r,r.g,r.b),a.setXYZ(43,r.r,r.g,r.b),a.setXYZ(44,r.r,r.g,r.b),a.setXYZ(45,r.r,r.g,r.b),a.setXYZ(46,r.r,r.g,r.b),a.setXYZ(47,r.r,r.g,r.b),a.setXYZ(48,r.r,r.g,r.b),a.setXYZ(49,r.r,r.g,r.b),a.needsUpdate=!0}update(){const e=this.geometry,t=this.pointMap,n=1,i=1;Et.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),Rt("c",t,e,Et,0,0,-1),Rt("t",t,e,Et,0,0,1),Rt("n1",t,e,Et,-n,-i,-1),Rt("n2",t,e,Et,n,-i,-1),Rt("n3",t,e,Et,-n,i,-1),Rt("n4",t,e,Et,n,i,-1),Rt("f1",t,e,Et,-n,-i,1),Rt("f2",t,e,Et,n,-i,1),Rt("f3",t,e,Et,-n,i,1),Rt("f4",t,e,Et,n,i,1),Rt("u1",t,e,Et,n*.7,i*1.1,-1),Rt("u2",t,e,Et,-n*.7,i*1.1,-1),Rt("u3",t,e,Et,0,i*2,-1),Rt("cf1",t,e,Et,-n,0,1),Rt("cf2",t,e,Et,n,0,1),Rt("cf3",t,e,Et,0,-i,1),Rt("cf4",t,e,Et,0,i,1),Rt("cn1",t,e,Et,-n,0,-1),Rt("cn2",t,e,Et,n,0,-1),Rt("cn3",t,e,Et,0,-i,-1),Rt("cn4",t,e,Et,0,i,-1),e.getAttribute("position").needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}}function Rt(s,e,t,n,i,r,o){Oc.set(i,r,o).unproject(n);const a=e[s];if(a!==void 0){const c=t.getAttribute("position");for(let l=0,h=a.length;l<h;l++)c.setXYZ(a[l],Oc.x,Oc.y,Oc.z)}}const Bc=new $t;class gA extends ri{constructor(e,t=16776960){const n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=new Float32Array(8*3),r=new Ve;r.setIndex(new Pe(n,1)),r.setAttribute("position",new Pe(i,3)),super(r,new rn({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(e){if(e!==void 0&&console.warn("THREE.BoxHelper: .update() has no longer arguments."),this.object!==void 0&&Bc.setFromObject(this.object),Bc.isEmpty())return;const t=Bc.min,n=Bc.max,i=this.geometry.attributes.position,r=i.array;r[0]=n.x,r[1]=n.y,r[2]=n.z,r[3]=t.x,r[4]=n.y,r[5]=n.z,r[6]=t.x,r[7]=t.y,r[8]=n.z,r[9]=n.x,r[10]=t.y,r[11]=n.z,r[12]=n.x,r[13]=n.y,r[14]=t.z,r[15]=t.x,r[16]=n.y,r[17]=t.z,r[18]=t.x,r[19]=t.y,r[20]=t.z,r[21]=n.x,r[22]=t.y,r[23]=t.z,i.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}}class xA extends ri{constructor(e,t=16776960){const n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new Ve;r.setIndex(new Pe(n,1)),r.setAttribute("position",new Ce(i,3)),super(r,new rn({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){const t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){this.geometry.dispose(),this.material.dispose()}}class vA extends Wi{constructor(e,t=1,n=16776960){const i=n,r=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],o=new Ve;o.setAttribute("position",new Ce(r,3)),o.computeBoundingSphere(),super(o,new rn({color:i,toneMapped:!1})),this.type="PlaneHelper",this.plane=e,this.size=t;const a=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],c=new Ve;c.setAttribute("position",new Ce(a,3)),c.computeBoundingSphere(),this.add(new st(c,new Yt({color:i,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(e){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(e)}dispose(){this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}}const Lm=new I;let kc,qu;class yA extends rt{constructor(e=new I(0,0,1),t=new I(0,0,0),n=1,i=16776960,r=n*.2,o=r*.2){super(),this.type="ArrowHelper",kc===void 0&&(kc=new Ve,kc.setAttribute("position",new Ce([0,0,0,0,1,0],3)),qu=new wi(0,.5,1,5,1),qu.translate(0,-.5,0)),this.position.copy(t),this.line=new Wi(kc,new rn({color:i,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new st(qu,new Yt({color:i,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(n,r,o)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{Lm.set(e.z,0,-e.x).normalize();const t=Math.acos(e.y);this.quaternion.setFromAxisAngle(Lm,t)}}setLength(e,t=e*.2,n=t*.2){this.line.scale.set(1,Math.max(1e-4,e-t),1),this.line.updateMatrix(),this.cone.scale.set(n,t,n),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}}class _A extends ri{constructor(e=1){const t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],i=new Ve;i.setAttribute("position",new Ce(t,3)),i.setAttribute("color",new Ce(n,3));const r=new rn({vertexColors:!0,toneMapped:!1});super(i,r),this.type="AxesHelper"}setColors(e,t,n){const i=new pe,r=this.geometry.attributes.color.array;return i.set(e),i.toArray(r,0),i.toArray(r,3),i.set(t),i.toArray(r,6),i.toArray(r,9),i.set(n),i.toArray(r,12),i.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}}class MA{constructor(){this.type="ShapePath",this.color=new pe,this.subPaths=[],this.currentPath=null}moveTo(e,t){return this.currentPath=new va,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,i){return this.currentPath.quadraticCurveTo(e,t,n,i),this}bezierCurveTo(e,t,n,i,r,o){return this.currentPath.bezierCurveTo(e,t,n,i,r,o),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(e){function t(g){const _=[];for(let v=0,y=g.length;v<y;v++){const w=g[v],S=new Js;S.curves=w.curves,_.push(S)}return _}function n(g,_){const v=_.length;let y=!1;for(let w=v-1,S=0;S<v;w=S++){let A=_[w],T=_[S],M=T.x-A.x,b=T.y-A.y;if(Math.abs(b)>Number.EPSILON){if(b<0&&(A=_[S],M=-M,T=_[w],b=-b),g.y<A.y||g.y>T.y)continue;if(g.y===A.y){if(g.x===A.x)return!0}else{const C=b*(g.x-A.x)-M*(g.y-A.y);if(C===0)return!0;if(C<0)continue;y=!y}}else{if(g.y!==A.y)continue;if(T.x<=g.x&&g.x<=A.x||A.x<=g.x&&g.x<=T.x)return!0}}return y}const i=gi.isClockWise,r=this.subPaths;if(r.length===0)return[];let o,a,c;const l=[];if(r.length===1)return a=r[0],c=new Js,c.curves=a.curves,l.push(c),l;let h=!i(r[0].getPoints());h=e?!h:h;const u=[],f=[];let d=[],p=0,x;f[p]=void 0,d[p]=[];for(let g=0,_=r.length;g<_;g++)a=r[g],x=a.getPoints(),o=i(x),o=e?!o:o,o?(!h&&f[p]&&p++,f[p]={s:new Js,p:x},f[p].s.curves=a.curves,h&&p++,d[p]=[]):d[p].push({h:a,p:x[0]});if(!f[0])return t(r);if(f.length>1){let g=!1,_=0;for(let v=0,y=f.length;v<y;v++)u[v]=[];for(let v=0,y=f.length;v<y;v++){const w=d[v];for(let S=0;S<w.length;S++){const A=w[S];let T=!0;for(let M=0;M<f.length;M++)n(A.p,f[M].p)&&(v!==M&&_++,T?(T=!1,u[M].push(A)):g=!0);T&&u[v].push(A)}}_>0&&g===!1&&(d=u)}let m;for(let g=0,_=f.length;g<_;g++){c=f[g].s,l.push(c),m=d[g];for(let v=0,y=m.length;v<y;v++)c.holes.push(m[v].h)}return l}}class bA extends Mi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}class wA extends dn{constructor(e=1,t=1,n=1,i={}){console.warn('THREE.WebGLMultipleRenderTargets has been deprecated and will be removed in r172. Use THREE.WebGLRenderTarget and set the "count" parameter to enable MRT.'),super(e,t,{...i,count:n}),this.isWebGLMultipleRenderTargets=!0}get texture(){return this.textures}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:vh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=vh);const SA=Object.freeze(Object.defineProperty({__proto__:null,ACESFilmicToneMapping:tg,AddEquation:ss,AddOperation:j0,AdditiveAnimationBlendMode:rd,AdditiveBlending:vi,AgXToneMapping:ig,AlphaFormat:Qf,AlwaysCompare:yg,AlwaysDepth:Sl,AlwaysStencilFunc:Sf,AmbientLight:fx,AnimationAction:_x,AnimationClip:co,AnimationLoader:TS,AnimationMixer:Mx,AnimationObjectGroup:jS,AnimationUtils:bS,ArcCurve:Vg,ArrayCamera:Ng,ArrowHelper:yA,AttachedBindMode:wf,Audio:vx,AudioAnalyser:VS,AudioContext:Ld,AudioListener:OS,AudioLoader:NS,AxesHelper:_A,BackSide:nn,BasicDepthPacking:hg,BasicShadowMap:Av,BatchedMesh:kg,Bone:Nh,BooleanKeyframeTrack:cr,Box2:rA,Box3:$t,Box3Helper:xA,BoxGeometry:bi,BoxHelper:gA,BufferAttribute:Pe,BufferGeometry:Ve,BufferGeometryLoader:gx,ByteType:Zf,Cache:Fi,Camera:ar,CameraHelper:mA,CanvasTexture:qw,CapsuleGeometry:kh,CatmullRomCurve3:Hg,CineonToneMapping:eg,CircleGeometry:Vh,ClampToEdgeWrapping:Cn,Clock:Dd,Color:pe,ColorKeyframeTrack:Ad,ColorManagement:et,CompressedArrayTexture:Ww,CompressedCubeTexture:Xw,CompressedTexture:Oh,CompressedTextureLoader:ES,ConeGeometry:Ha,ConstantAlphaFactor:$0,ConstantColorFactor:q0,Controls:bA,CubeCamera:Eg,CubeReflectionMapping:Hi,CubeRefractionMapping:us,CubeTexture:Oa,CubeTextureLoader:CS,CubeUVReflectionMapping:lo,CubicBezierCurve:vd,CubicBezierCurve3:Gg,CubicInterpolant:ax,CullFaceBack:_f,CullFaceFront:D0,CullFaceFrontBack:Sv,CullFaceNone:L0,Curve:oi,CurvePath:Xg,CustomBlending:$f,CustomToneMapping:ng,CylinderGeometry:wi,Cylindrical:sA,Data3DTexture:cd,DataArrayTexture:Ch,DataTexture:Hn,DataTextureLoader:RS,DataUtils:Uy,DecrementStencilOp:Fv,DecrementWrapStencilOp:Ov,DefaultLoadingManager:hx,DepthFormat:Zs,DepthStencilFormat:tr,DepthTexture:Ih,DetachedBindMode:rg,DirectionalLight:Pd,DirectionalLightHelper:pA,DiscreteInterpolant:cx,DodecahedronGeometry:Hh,DoubleSide:Wt,DstAlphaFactor:V0,DstColorFactor:G0,DynamicCopyUsage:Jv,DynamicDrawUsage:Jn,DynamicReadUsage:Kv,EdgesGeometry:qg,EllipseCurve:Bh,EqualCompare:mg,EqualDepth:Tl,EqualStencilFunc:Hv,EquirectangularReflectionMapping:fa,EquirectangularRefractionMapping:da,Euler:sn,EventDispatcher:Mi,ExtrudeGeometry:Wh,FileLoader:ii,Float16BufferAttribute:ky,Float32BufferAttribute:Ce,FloatType:fn,Fog:Dh,FogExp2:Lh,FramebufferTexture:Gw,FrontSide:Gn,Frustum:uo,GLBufferAttribute:tA,GLSL1:ey,GLSL3:Af,GreaterCompare:gg,GreaterDepth:Cl,GreaterEqualCompare:vg,GreaterEqualDepth:El,GreaterEqualStencilFunc:qv,GreaterStencilFunc:Wv,GridHelper:fA,Group:di,HalfFloatType:ds,HemisphereLight:ux,HemisphereLightHelper:uA,IcosahedronGeometry:mo,ImageBitmapLoader:xx,ImageLoader:ba,ImageUtils:bg,IncrementStencilOp:Nv,IncrementWrapStencilOp:zv,InstancedBufferAttribute:ni,InstancedBufferGeometry:Jh,InstancedInterleavedBuffer:bx,InstancedMesh:Dn,Int16BufferAttribute:Oy,Int32BufferAttribute:By,Int8BufferAttribute:Ny,IntType:Mh,InterleavedBuffer:Ba,InterleavedBufferAttribute:_i,Interpolant:go,InterpolateDiscrete:io,InterpolateLinear:so,InterpolateSmooth:fl,InvertStencilOp:Bv,KeepStencilOp:Us,KeyframeTrack:ai,LOD:Bg,LatheGeometry:Va,Layers:Rh,LessCompare:pg,LessDepth:Al,LessEqualCompare:Eh,LessEqualDepth:Qs,LessEqualStencilFunc:Gv,LessStencilFunc:Vv,Light:gs,LightProbe:mx,Line:Wi,Line3:oA,LineBasicMaterial:rn,LineCurve:yd,LineCurve3:Wg,LineDashedMaterial:sx,LineLoop:gd,LineSegments:ri,LinearFilter:bt,LinearInterpolant:Sd,LinearMipMapLinearFilter:Rv,LinearMipMapNearestFilter:Cv,LinearMipmapLinearFilter:Rn,LinearMipmapNearestFilter:Xr,LinearSRGBColorSpace:Kt,LinearToneMapping:J0,LinearTransfer:za,Loader:pn,LoaderUtils:ls,LoadingManager:Td,LoopOnce:og,LoopPingPong:cg,LoopRepeat:ag,LuminanceAlphaFormat:nd,LuminanceFormat:td,MOUSE:bv,Material:Bt,MaterialLoader:jh,MathUtils:oo,Matrix2:zd,Matrix3:qe,Matrix4:Ae,MaxEquation:O0,Mesh:st,MeshBasicMaterial:Yt,MeshDepthMaterial:fd,MeshDistanceMaterial:dd,MeshLambertMaterial:nx,MeshMatcapMaterial:ix,MeshNormalMaterial:tx,MeshPhongMaterial:Qg,MeshPhysicalMaterial:Xn,MeshStandardMaterial:Wa,MeshToonMaterial:ex,MinEquation:z0,MirroredRepeatWrapping:to,MixOperation:Z0,MultiplyBlending:bf,MultiplyOperation:Ua,NearestFilter:zt,NearestMipMapLinearFilter:Ev,NearestMipMapNearestFilter:Tv,NearestMipmapLinearFilter:ks,NearestMipmapNearestFilter:_h,NeutralToneMapping:sg,NeverCompare:dg,NeverDepth:wl,NeverStencilFunc:kv,NoBlending:mi,NoColorSpace:Vn,NoToneMapping:Oi,NormalAnimationBlendMode:Th,NormalBlending:Ks,NotEqualCompare:xg,NotEqualDepth:Rl,NotEqualStencilFunc:Xv,NumberKeyframeTrack:ir,Object3D:rt,ObjectLoader:DS,ObjectSpaceNormalMap:fg,OctahedronGeometry:Ga,OneFactor:Ml,OneMinusConstantAlphaFactor:K0,OneMinusConstantColorFactor:Y0,OneMinusDstAlphaFactor:H0,OneMinusDstColorFactor:W0,OneMinusSrcAlphaFactor:bl,OneMinusSrcColorFactor:k0,OrthographicCamera:fo,PCFShadowMap:Yf,PCFSoftShadowMap:U0,PMREMGenerator:Tf,Path:va,PerspectiveCamera:Nt,Plane:is,PlaneGeometry:si,PlaneHelper:vA,PointLight:Id,PointLightHelper:lA,Points:zh,PointsMaterial:Fh,PolarGridHelper:dA,PolyhedronGeometry:ms,PositionalAudio:kS,PropertyBinding:at,PropertyMixer:yx,QuadraticBezierCurve:_d,QuadraticBezierCurve3:Md,Quaternion:yt,QuaternionKeyframeTrack:sr,QuaternionLinearInterpolant:lx,RED_GREEN_RGTC2_Format:eh,RED_RGTC1_Format:sd,REVISION:vh,RGBADepthPacking:ug,RGBAFormat:qt,RGBAIntegerFormat:Ah,RGBA_ASTC_10x10_Format:$l,RGBA_ASTC_10x5_Format:Xl,RGBA_ASTC_10x6_Format:ql,RGBA_ASTC_10x8_Format:Yl,RGBA_ASTC_12x10_Format:Kl,RGBA_ASTC_12x12_Format:Zl,RGBA_ASTC_4x4_Format:zl,RGBA_ASTC_5x4_Format:Ol,RGBA_ASTC_5x5_Format:Bl,RGBA_ASTC_6x5_Format:kl,RGBA_ASTC_6x6_Format:Vl,RGBA_ASTC_8x5_Format:Hl,RGBA_ASTC_8x6_Format:Gl,RGBA_ASTC_8x8_Format:Wl,RGBA_BPTC_Format:ia,RGBA_ETC2_EAC_Format:Fl,RGBA_PVRTC_2BPPV1_Format:Dl,RGBA_PVRTC_4BPPV1_Format:Ll,RGBA_S3TC_DXT1_Format:ea,RGBA_S3TC_DXT3_Format:ta,RGBA_S3TC_DXT5_Format:na,RGBDepthPacking:Pv,RGBFormat:ed,RGBIntegerFormat:Iv,RGB_BPTC_SIGNED_Format:jl,RGB_BPTC_UNSIGNED_Format:Jl,RGB_ETC1_Format:Ul,RGB_ETC2_Format:Nl,RGB_PVRTC_2BPPV1_Format:Pl,RGB_PVRTC_4BPPV1_Format:Il,RGB_S3TC_DXT1_Format:Qo,RGDepthPacking:Lv,RGFormat:id,RGIntegerFormat:Sh,RawShaderMaterial:Jg,Ray:ho,Raycaster:nA,RectAreaLight:dx,RedFormat:Na,RedIntegerFormat:Fa,ReinhardToneMapping:Q0,RenderTarget:wg,RepeatWrapping:yi,ReplaceStencilOp:Uv,ReverseSubtractEquation:F0,RingGeometry:Xh,SIGNED_RED_GREEN_RGTC2_Format:th,SIGNED_RED_RGTC1_Format:Ql,SRGBColorSpace:Ft,SRGBTransfer:pt,Scene:Uh,ShaderChunk:je,ShaderLib:jn,ShaderMaterial:_t,ShadowMaterial:jg,Shape:Js,ShapeGeometry:qh,ShapePath:MA,ShapeUtils:gi,ShortType:jf,Skeleton:ka,SkeletonHelper:cA,SkinnedMesh:md,Source:Gs,Sphere:Ot,SphereGeometry:fs,Spherical:iA,SphericalHarmonics3:px,SplineCurve:bd,SpotLight:Rd,SpotLightHelper:aA,Sprite:Og,SpriteMaterial:pd,SrcAlphaFactor:ua,SrcAlphaSaturateFactor:X0,SrcColorFactor:B0,StaticCopyUsage:jv,StaticDrawUsage:ma,StaticReadUsage:$v,StereoCamera:FS,StreamCopyUsage:Qv,StreamDrawUsage:Yv,StreamReadUsage:Zv,StringKeyframeTrack:lr,SubtractEquation:N0,SubtractiveBlending:Mf,TOUCH:wv,TangentSpaceNormalMap:ps,TetrahedronGeometry:Yh,Texture:wt,TextureLoader:Ed,TextureUtils:ww,TorusGeometry:$h,TorusKnotGeometry:Kh,Triangle:bn,TriangleFanDrawMode:nh,TriangleStripDrawMode:od,TrianglesDrawMode:lg,TubeGeometry:Zh,UVMapping:yh,Uint16BufferAttribute:ld,Uint32BufferAttribute:hd,Uint8BufferAttribute:Fy,Uint8ClampedBufferAttribute:zy,Uniform:Fd,UniformsGroup:eA,UniformsLib:ve,UniformsUtils:Tg,UnsignedByteType:Wn,UnsignedInt248Type:er,UnsignedInt5999Type:Jf,UnsignedIntType:Gi,UnsignedShort4444Type:bh,UnsignedShort5551Type:wh,UnsignedShortType:no,VSMShadowMap:li,Vector2:ie,Vector3:I,Vector4:Je,VectorKeyframeTrack:rr,VideoTexture:Hw,WebGL3DRenderTarget:Sy,WebGLArrayRenderTarget:wy,WebGLCoordinateSystem:fi,WebGLCubeRenderTarget:Cg,WebGLMultipleRenderTargets:wA,WebGLRenderTarget:dn,WebGLRenderer:Fg,WebGLUtils:Ug,WebGPUCoordinateSystem:ga,WireframeGeometry:Zg,WrapAroundEnding:pa,ZeroCurvatureEnding:Vs,ZeroFactor:Kf,ZeroSlopeEnding:Hs,ZeroStencilOp:Dv,createCanvasElement:Mg},Symbol.toStringTag,{value:"Module"}));function Qh(s){return new URL("./"+s.replace(/^\/+/,""),document.baseURI).href}async function Xa(s,e={}){const t=await fetch(s,{signal:AbortSignal.timeout(15e3),...e});if(!t.ok)throw new Error(`资源加载失败：${t.status} ${new URL(s,location.href).pathname}`);return t}async function Uf(s,e){const t=await Xa(e);return s.parseAsync(await t.arrayBuffer(),new URL(".",e).href)}async function AA(s,e){const t=await Xa(e),n=URL.createObjectURL(await t.blob());try{return await s.loadAsync(n)}finally{URL.revokeObjectURL(n)}}const Tn=(s,e,t)=>new I(s,e,t),En={sunDir:Tn(-.38,.7,.6).normalize(),sun:Tn(.8,.73,.62),sky:Tn(.5,.56,.66),gnd:Tn(.34,.33,.32),fog:Tn(.76,.84,.93),zenith:Tn(.2,.43,.8)},Rr={sunDir:Tn(.42,.55,-.72).normalize(),sun:Tn(.07,.09,.15),sky:Tn(.05,.06,.1),gnd:Tn(.11,.085,.06),fog:Tn(.082,.07,.088),zenith:Tn(.012,.018,.05)},Ge={uSunDir:{value:En.sunDir.clone()},uSunCol:{value:En.sun.clone()},uSkyCol:{value:En.sky.clone()},uGndCol:{value:En.gnd.clone()},uFogCol:{value:En.fog.clone()},uZenith:{value:En.zenith.clone()},uFogDensity:{value:19e-5},uNight:{value:0},uTime:{value:0},uShadowMap:{value:null},uShadowMatrix:{value:new Ae},uShadowInfo:{value:new Je(0,0,700,0)},uWaves:{value:[0,1,2,3].map(()=>new Je(0,0,-1e3,0))},uShowPalette:{value:1}},TA=En.sunDir,Sx=16,Ax=new dn(2048,2048,{depthBuffer:!1,generateMipmaps:!0,minFilter:Rn,magFilter:bt,wrapS:yi,wrapT:yi});Ge.uClouds={value:Ax.texture};function EA(s){const e=new _t({depthTest:!1,depthWrite:!1,vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }`,fragmentShader:`
      varying vec2 vUv;
      float hash21(vec2 p) {
        p = fract(p * vec2(123.34, 456.21));
        p += dot(p, p + 45.32);
        return fract(p.x * p.y);
      }
      // smooth noise that repeats every 'period' units, so the texture tiles without a seam
      float vnoise(vec2 p, float period) {
        vec2 i = floor(p), f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        float a = hash21(mod(i, period)), b = hash21(mod(i + vec2(1.0, 0.0), period));
        float c = hash21(mod(i + vec2(0.0, 1.0), period)), d = hash21(mod(i + vec2(1.0, 1.0), period));
        return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
      }
      float fbm(vec2 p, float period) {
        float a = 0.5, s = 0.0;
        for (int i = 0; i < 4; i++) {
          s += a * vnoise(p, period);
          p = p * 2.0 + 17.0;
          period *= 2.0;
          a *= 0.5;
        }
        return s;
      }
      void main() {
        const float P = ${Sx.toFixed(1)};
        vec2 p = vUv * P;
        float amount = fbm(p, P) * 0.8 + 0.2 * fbm(p * 3.0 + 9.0, P * 3.0);
        float body = fbm(p * 2.0 + 5.0, P * 2.0);
        gl_FragColor = vec4(amount, body, 0.0, 1.0);
      }`}),t=new st(new si(2,2),e);t.frustumCulled=!1;const n=s.getRenderTarget();s.setRenderTarget(Ax),s.render(t,new ar),s.setRenderTarget(n),e.dispose(),t.geometry.dispose()}function Tx(s){Ge.uNight.value=s,Ge.uSunDir.value.lerpVectors(En.sunDir,Rr.sunDir,s).normalize(),Ge.uSunCol.value.lerpVectors(En.sun,Rr.sun,s),Ge.uSkyCol.value.lerpVectors(En.sky,Rr.sky,s),Ge.uGndCol.value.lerpVectors(En.gnd,Rr.gnd,s),Ge.uFogCol.value.lerpVectors(En.fog,Rr.fog,s),Ge.uZenith.value.lerpVectors(En.zenith,Rr.zenith,s)}const xs=`
uniform vec3 uSunDir, uSunCol, uSkyCol, uGndCol, uFogCol;
uniform float uFogDensity, uNight, uTime;
uniform highp sampler2DShadow uShadowMap; // compared and filtered by the GPU
uniform mat4 uShadowMatrix;
uniform vec4 uShadowInfo; // centre x, centre z, radius covered (m), strength 0..1
uniform vec4 uWaves[4];
uniform float uShowPalette;
uniform sampler2D uStreet;
uniform vec4 uStreetBox;
vec3 applyFog(vec3 col, float dist) {
  float f = dist * uFogDensity;
  return mix(col, uFogCol, 1.0 - exp(-f * f));
}
// 1 where the sun reaches this point, 0 where a building or tree is in the way (see shadows.js)
float sunShadow(vec3 wp, vec3 n) {
  if (uShadowInfo.w <= 0.0) return 1.0;
  float r = uShadowInfo.z;
  vec3 sc = (uShadowMatrix * vec4(wp + n * (0.6 * r / 700.0), 1.0)).xyz;
  if (sc.x < 0.0 || sc.x > 1.0 || sc.y < 0.0 || sc.y > 1.0 || sc.z > 1.0) return 1.0;
  float depth = sc.z - 0.7 / (2.0 * r + 450.0);
  float lit = 0.0;
  for (int i = -1; i <= 1; i++)
    for (int j = -1; j <= 1; j++)
      lit += texture(uShadowMap, vec3(sc.xy + vec2(float(i), float(j)) * (1.0 / 4096.0), depth));
  lit /= 9.0;
  float edge = smoothstep(0.8, 1.0, distance(wp.xz, uShadowInfo.xy) / r);
  return mix(1.0, mix(lit, 1.0, edge), uShadowInfo.w);
}
// Light show: x = how strongly a shock front is passing this spot, y = how switched-on the spot is behind it.
vec2 showAt(vec2 xz) {
  float front = 0.0, on = 0.0;
  for (int i = 0; i < 4; i++) {
    float age = uTime - uWaves[i].z;
    if (age < 0.0 || age > 42.0) continue;
    float d = distance(xz, uWaves[i].xy), r = age * 230.0;
    front = max(front, (1.0 - smoothstep(0.0, 34.0, abs(d - r))) * exp(-age * 0.1));
    on = max(on, step(d, r) * (1.0 - smoothstep(28.0, 42.0, age)));
  }
  return vec2(front, on);
}
// Light from street lamps, signs and screens at night (bakeStreetLight). It comes from lamp height: full on
// the ground, fading up the walls, weaker on faces that do not look up.
vec3 streetLight(vec3 wp, vec3 n) {
  if (uNight <= 0.001) return vec3(0.0);
  vec2 streetUv = (wp.xz - uStreetBox.xy) * uStreetBox.zw;
  if (any(lessThan(streetUv, vec2(0.0))) || any(greaterThan(streetUv, vec2(1.0)))) return vec3(0.0);
  vec3 l = texture2D(uStreet, streetUv).rgb;
  l /= 1.0 + 0.55 * max(l.r, max(l.g, l.b)); // where many lamps overlap (junctions, Times Square) the eye has adapted: no burnt-out patches
  return l * (uNight * exp(-max(wp.y - 5.0, 0.0) / 7.0) * (0.5 + 0.5 * n.y));
}
vec3 lambert(vec3 n, vec3 wp) {
  float sun = max(dot(n, uSunDir), 0.0);
  if (sun > 0.0) sun *= sunShadow(wp, n);
  return mix(uGndCol, uSkyCol, n.y * 0.5 + 0.5) + uSunCol * sun + streetLight(wp, n);
}
float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x), mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x), f.y);
}
float fbm(vec2 p) {
  float a = 0.5, s = 0.0;
  for (int i = 0; i < 4; i++) {
    s += a * vnoise(p);
    p = p * 2.03 + 17.1;
    a *= 0.5;
  }
  return s;
}
`,Ex=new dn(2048,2048,{type:ds,depthBuffer:!1});Ge.uStreet={value:Ex.texture};Ge.uStreetBox={value:new Je(0,0,1,1)};function CA(s,e,t){const n=t.length/6,i=80,r=e.x0-i,o=e.z0-i,a=e.x1-e.x0+2*i,c=e.z1-e.z0+2*i;Ge.uStreetBox.value.set(r,o,1/a,1/c);const l=new Jh;l.setAttribute("position",new Pe(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),l.setIndex([0,1,2,0,2,3]);const h=new bx(new Float32Array(t),6);l.setAttribute("aPlace",new _i(h,3,0)),l.setAttribute("aColour",new _i(h,3,3)),l.instanceCount=n;const u=new _t({depthTest:!1,depthWrite:!1,blending:vi,transparent:!0,uniforms:{uBox:{value:new Je(r,o,1/a,1/c)}},vertexShader:`
      attribute vec3 aPlace, aColour;
      uniform vec4 uBox;
      varying vec2 vAt;
      varying vec3 vColour;
      void main() {
        vAt = position.xy * 6.0;                       // in lamp heights from the foot of the lamp
        vColour = aColour;
        vec2 xz = aPlace.xy + vAt * aPlace.z;
        gl_Position = vec4((xz - uBox.xy) * uBox.zw * 2.0 - 1.0, 0.0, 1.0);
      }`,fragmentShader:`
      varying vec2 vAt;
      varying vec3 vColour;
      void main() {
        float d2 = dot(vAt, vAt);
        float edge = max(1.0 - d2 / 36.0, 0.0);
        gl_FragColor = vec4(vColour * pow(1.0 + d2, -1.5) * edge * edge, 1.0);
      }`}),f=new st(l,u);f.frustumCulled=!1;const d=s.getRenderTarget(),p=s.getClearColor(new pe),x=s.getClearAlpha();s.setRenderTarget(Ex),s.setClearColor(0,1),s.clear(),s.render(f,new ar),s.setClearColor(p,x),s.setRenderTarget(d),l.dispose(),u.dispose()}const Cx=`
uniform vec3 uZenith;
uniform sampler2D uClouds; // the cloud layer, drawn once (bakeClouds)
// The sky in direction d: the gradient, the glow round the sun or moon, and a drifting layer of
// fair-weather cloud that thins and flattens towards the horizon. (The discs and the stars are
// added by the dome itself.)
vec3 skyAt(vec3 d) {
  vec3 col = mix(uFogCol, uZenith, pow(clamp(d.y, 0.0, 1.0), 0.5));
  float sd = max(dot(d, uSunDir), 0.0);
  col += mix(vec3(1.0, 0.93, 0.78) * pow(sd, 12.0) * 0.16, vec3(0.85, 0.9, 1.0) * pow(sd, 80.0) * 0.07, uNight);
  vec2 p = d.xz / (d.y + 0.14) * 2.1 + vec2(uTime * 0.0035, uTime * 0.0012);
  vec2 cloud = texture2D(uClouds, p / ${Sx.toFixed(1)}).rg;
  float cover = smoothstep(0.5, 0.7, cloud.r) * smoothstep(0.015, 0.2, d.y);
  float body = cloud.g;
  vec3 lit = mix(vec3(1.0, 0.98, 0.94) * (0.86 + 0.24 * pow(sd, 3.0)), vec3(0.17, 0.145, 0.15), uNight);
  vec3 shade = mix(vec3(0.66, 0.71, 0.8), vec3(0.06, 0.06, 0.085), uNight);
  return mix(col, mix(lit, shade, body * 0.75), cover * 0.94);
}
`;function Rx(){return new _t({uniforms:{...Ge},vertexShader:`
      attribute vec3 aColor;
      attribute vec4 aUv;    // x: bays along the wall, y: height above ground (m), z, w: this tier's base and top (m)
      attribute vec4 aInfo;  // x: per-building seed, y: 1 = roof, z: 1 = glass facade, w: style (+8 plant-floor screen, +16 Times Square screens), over 255
      attribute vec2 aB;     // x: the whole building's top (m), y: width of one bay (m)
      varying vec3 vWorld, vNormal, vColor;
      varying vec4 vUv4, vInfo;
      varying vec2 vB;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorld = wp.xyz; vNormal = normal; vColor = aColor; vUv4 = aUv; vInfo = aInfo; vB = aB;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }`,fragmentShader:`
      ${xs}
      ${Cx}
      varying vec3 vWorld, vNormal, vColor;
      varying vec4 vUv4, vInfo;
      varying vec2 vB;

      // 1 inside the rectangle lo..hi, with edges softened by aa
      float box(vec2 p, vec2 lo, vec2 hi, vec2 aa) {
        vec2 m = smoothstep(lo - aa, lo + aa, p) * (1.0 - smoothstep(hi - aa, hi + aa, p));
        return m.x * m.y;
      }
      // a line of half-width w at x = at
      float line(float x, float at, float w, float aa) {
        return 1.0 - smoothstep(w - aa, w + aa, abs(x - at));
      }
      vec3 hue(float h) {
        return clamp(abs(mod(h * 6.0 + vec3(0.0, 4.0, 2.0), 6.0) - 3.0) - 1.0, 0.0, 1.0);
      }

      // What a pane mirrors: the sky above; near and below the horizon, other buildings.
      vec3 mirrored(vec3 r, float seed) {
        float level = max(length(r.xz), 1e-3), elev = r.y / level;
        vec3 sky = skyAt(normalize(vec3(r.x, max(r.y, 0.03 * level), r.z)));
        float az = atan(r.z, r.x) * 7.0 + seed * 40.0;
        float blockId = floor(az), inBlock = fract(az);
        float tall = 0.03 + 0.55 * pow(hash21(vec2(blockId, 3.0 + floor(seed * 9.0))), 2.4);
        float there = (1.0 - smoothstep(tall - 0.012, tall + 0.012, elev)) * step(0.06, inBlock);
        float shadeSide = hash21(vec2(blockId, 11.0));
        vec3 wall = mix(vec3(0.34, 0.33, 0.33), vec3(0.62, 0.58, 0.52), shadeSide) * (uSkyCol * 1.05 + uSunCol * 0.55 * shadeSide);
        // their windows: a faint grid by day, scattered lights at night
        vec2 g = vec2(az * 9.0, elev * 60.0);
        float pane = step(0.35, fract(g.x)) * step(0.4, fract(g.y));
        wall *= 1.0 - 0.28 * pane * (1.0 - uNight);
        wall += vec3(1.0, 0.8, 0.5) * pane * step(0.72, hash21(floor(g) + blockId)) * uNight * 0.55;
        wall *= smoothstep(-1.2, 0.05, elev) * 0.5 + 0.5; // darker towards the street
        return mix(sky, wall, there);
      }

      // A room behind a window. p: where the view ray crosses the glass, 0..1 across the pane.
      // vt: direction to the eye in the wall's own frame (x along the wall, y up, z out of it).
      // Returns the room's colour: x, y, z, and in w how lit it is (for the glow at night).
      vec4 room(vec2 p, vec3 vt, vec2 id, float seed, float lit, vec3 tone, float office) {
        vec3 rd = -vt;
        rd.z = min(rd.z, -0.12);
        vec3 ro = vec3(p * 2.0 - 1.0, 0.0);
        const float deep = 2.4, wide = 1.5;
        vec3 inv = 1.0 / (rd + vec3(1e-4, 1e-4, 0.0));
        float tx = (sign(rd.x) * wide - ro.x) * inv.x;
        float ty = (sign(rd.y) - ro.y) * inv.y;
        float tz = -deep * inv.z;
        float t = min(tz, min(tx, ty));
        vec3 q = ro + rd * t;
        float pick = hash21(id + seed * 7.0 + 0.7);
        vec3 wallCol = mix(vec3(0.78, 0.74, 0.68), vec3(0.6, 0.66, 0.72), pick);
        vec3 c;
        float glow = 0.55;
        if (t == tz) {
          // the far wall, with something dark standing against it: shelves, a doorway, a desk
          c = wallCol * 0.82;
          float thing = step(0.45, hash21(floor(vec2(q.x * 1.5 + 9.0, 0.0)) + id * 3.1));
          c *= 1.0 - 0.45 * thing * step(q.y, -0.1 + 0.5 * hash21(id + floor(q.x * 1.5)));
        } else if (t == ty) {
          if (rd.y > 0.0) {
            // the ceiling: bright, with rows of fittings in offices
            c = wallCol;
            glow = 1.0;
            float fit = step(0.72, fract(q.z * 1.6)) * step(0.3, fract(q.x * 1.1));
            c += vec3(0.5) * fit * office;
          } else {
            c = vec3(0.3, 0.26, 0.22);
            glow = 0.3;
          }
        } else {
          c = wallCol * 0.7;
          glow = 0.45;
        }
        float fall = 1.0 - 0.3 * clamp(-q.z / deep, 0.0, 1.0);
        vec3 dayCol = c * 0.2 * fall;                       // by day a room is a dim place behind the glass
        vec3 nightCol = c * tone * glow * fall * lit * 2.3; // at night it is the light source
        return vec4(mix(dayCol, nightCol, uNight), lit * glow);
      }

      void main() {
        vec3 n = normalize(vNormal);
        vec3 toCam = cameraPosition - vWorld;
        float dist = length(toCam);
        vec3 view = toCam / dist;
        float seed = vInfo.x, roof = vInfo.y, glass = vInfo.z;
        float code = floor(vInfo.w * 255.0 + 0.5);
        float screens = step(15.5, code);
        code -= 16.0 * screens;
        float plant = step(7.5, code), style = code - 8.0 * plant;
        float sunFace = max(dot(n, uSunDir), 0.0);
        float lit0 = sunFace > 0.0 ? sunShadow(vWorld, n) : 0.0;
        vec3 ambient = mix(uGndCol, uSkyCol, n.y * 0.5 + 0.5);
        vec3 light = ambient + uSunCol * sunFace * lit0 + streetLight(vWorld, n);
        vec3 col;
        float win = 0.0; // how much of this pixel is window: the light show plays on it
        if (roof > 0.5) {
          // roofing felt and gravel, in a few greys, a little stained; the grain shows up close only
          float tone = 0.86 + 0.24 * hash21(vec2(seed * 61.0, 4.0));
          float stain = vnoise(vWorld.xz * 0.11 + seed * 20.0);
          float grain = hash21(floor(vWorld.xz * 2.0)) - 0.5;
          col = vColor * tone * (0.9 + 0.16 * stain + 0.07 * grain * clamp(1.0 - dist / 200.0, 0.0, 1.0)) * light;
          col += vec3(0.45, 0.8, 1.0) * showAt(vWorld.xz).x * 0.45;
        } else {
          float u = vUv4.x, y = vUv4.y, base = vUv4.z, top = vUv4.w, crownY = vB.x, bayM = max(vB.y, 0.5);
          vec3 T = vec3(-n.z, 0.0, n.x);
          vec3 vt = vec3(dot(view, T), view.y, max(dot(view, n), 0.05));
          // the building's own numbers
          float fh = style < 0.5 ? 3.3 : style < 1.5 ? 3.0 : style < 2.5 ? 3.5 : style < 3.5 ? 4.0 : style < 4.5 ? 3.6 : 3.8;
          float gf = style < 1.5 ? 4.3 : 5.8;
          float recess = style < 0.5 ? 0.26 : style < 1.5 ? 0.2 : style < 2.5 ? 0.3 : style < 3.5 ? 0.04 : style < 4.5 ? 0.12 : 0.14;
          float masonry = 1.0 - step(2.5, style);
          vec2 cell = vec2(u, (y - gf) / fh);
          vec2 id = floor(cell), f = fract(cell);
          vec2 fw = fwidth(cell), aa = fw * 0.75 + 0.0015;
          float lod = clamp((max(fw.x, fw.y) - 0.3) * 2.5, 0.0, 1.0);
          float near = 1.0 - lod;
          float r1 = hash21(id + seed * 91.7), r2 = hash21(vec2(id.y, seed * 173.3) + 3.1), r3 = hash21(id * 1.7 + seed * 37.1 + 11.0);

          // ---- the wall's own material
          float ao = mix(0.62, 1.0, smoothstep(0.0, 30.0, y));
          float blotch = vnoise(vec2(u * bayM * 0.11, y * 0.07) + seed * 23.0);
          vec3 wallCol = vColor * (0.93 + 0.14 * blotch);
          // brick courses or stone joints, close up
          float fine = clamp(1.0 - dist / 70.0, 0.0, 1.0);
          if (fine > 0.0 && masonry > 0.5) {
            float brick = step(1.5, style) < 0.5 && vColor.r > vColor.g * 1.2 ? 1.0 : 0.0;
            vec2 bs = brick > 0.5 ? vec2(0.215, 0.075) : vec2(0.9, 0.45);
            vec2 bc = vec2(u * bayM, y) / bs;
            bc.x += 0.5 * mod(floor(bc.y), 2.0);
            vec2 bf = fract(bc), bw = fwidth(bc) + 0.02;
            float joint = max(1.0 - smoothstep(0.0, bw.x * 1.5, min(bf.x, 1.0 - bf.x)), 1.0 - smoothstep(0.0, bw.y * 1.5, min(bf.y, 1.0 - bf.y)));
            joint *= clamp(1.0 - max(fwidth(bc.x), fwidth(bc.y)) * 1.6, 0.0, 1.0);
            wallCol *= 1.0 - fine * (0.16 * joint - 0.07 * (hash21(floor(bc) + seed * 3.0) - 0.5));
          }
          // rain streaks under the top of masonry walls
          wallCol *= 1.0 - 0.1 * masonry * vnoise(vec2(u * bayM * 1.3, y * 0.05) + seed * 5.0) * smoothstep(top - 14.0, top, y);

          // ---- where the openings are, by style
          vec2 lo = vec2(0.27, 0.2), hi = vec2(0.73, 0.8);
          float pierX = 0.0;
          if (style > 0.5 && style < 1.5) { lo = vec2(0.3, 0.22); hi = vec2(0.7, 0.78); }
          else if (style > 1.5 && style < 2.5) { lo = vec2(0.24, 0.3); hi = vec2(0.76, 1.02); pierX = 1.0; }
          else if (style > 2.5 && style < 3.5) { lo = vec2(0.035, 0.03); hi = vec2(0.965, 0.985); }
          else if (style > 3.5 && style < 4.5) { lo = vec2(0.03, 0.36); hi = vec2(0.97, 0.86); }
          else if (style > 4.5) { lo = vec2(0.1, 0.22); hi = vec2(0.9, 0.96); }
          // the glass sits back from the face of the wall: seen from the side the reveal slides into view
          vec2 slide = vt.xy / vt.z * recess / vec2(bayM, fh) * near;
          vec2 fr = f - slide;
          float opening = box(f, lo, hi, aa);
          float pane = box(fr, lo, hi, aa);
          float body = step(y, top - 0.9) * step(gf, y) * (1.0 - plant);  // parapets, the ground floor and plant floors have none
          float cover = (hi.x - lo.x) * (min(hi.y, 1.0) - lo.y);
          win = mix(opening * pane, cover, lod) * body;
          float reveal = opening * (1.0 - pane) * body * near;

          // ---- the wall face around the openings
          vec3 face = wallCol;
          if (style < 1.5) {
            // sills and lintels of lighter stone
            float trim = box(f, vec2(lo.x - 0.05, lo.y - 0.075), vec2(hi.x + 0.05, lo.y), aa) + box(f, vec2(lo.x - 0.04, hi.y), vec2(hi.x + 0.04, hi.y + 0.07), aa);
            face = mix(face, mix(vColor, vec3(0.8, 0.77, 0.7), 0.6), min(trim, 1.0) * near * 0.85);
            // a band of stone between the storeys every few floors
            float course = line(f.y, 0.0, 0.035, aa.y) * step(mod(id.y, 4.0), 0.5);
            face = mix(face, face * 1.16, course * near);
          } else if (pierX > 0.5) {
            // piers running the full height, fluted; dark metal spandrels between the windows
            float flute = 0.94 + 0.1 * smoothstep(0.0, 0.5, abs(fract(f.x * 4.0 + 0.5) - 0.5) * 2.0);
            face *= mix(1.0, flute, near);
            float strip = box(vec2(f.x, 0.5), vec2(lo.x, 0.0), vec2(hi.x, 1.0), aa);
            float span = strip * (1.0 - step(lo.y, f.y));
            vec3 metal = mix(vec3(0.2, 0.2, 0.2), vColor * 0.45, 0.4) * (0.85 + 0.3 * line(f.y, 0.15, 0.03, aa.y));
            face = mix(face, metal, mix(span, strip * lo.y, lod));
          } else if (style > 3.5 && style < 4.5) {
            // panels with a joint at every bay
            face *= 1.0 - 0.14 * line(f.x, 0.0, 0.012, aa.x) * near - 0.05 * (hash21(vec2(id.x, seed * 5.0)) - 0.5);
          } else if (style > 4.5) {
            // the frame itself: mullions proud of the glass
            face = mix(face, face * 1.5 + 0.03, line(f.x, 0.0, 0.035, aa.x) * near);
          } else if (style > 2.5) {
            // aluminium mullions and transoms
            face = mix(vec3(0.5, 0.52, 0.55), vColor, 0.35);
          }
          face *= ao * light;
          // the cornice: a pale band catching the light, a line of shadow under it
          if (masonry > 0.5) {
            float edge = smoothstep(top - 1.25, top - 1.1, y);
            float under = smoothstep(top - 2.1, top - 1.9, y) * (1.0 - edge);
            face = mix(face, wallCol * 1.18 * light, edge);
            face *= 1.0 - 0.38 * under;
          }
          // the reveal: the side or underside of the opening, usually in shade
          vec3 rn = fr.y > hi.y ? vec3(0.0, -1.0, 0.0) : fr.y < lo.y ? vec3(0.0, 1.0, 0.0) : fr.x < lo.x ? T : -T;
          vec3 revealCol = wallCol * 0.8 * (mix(uGndCol, uSkyCol, rn.y * 0.5 + 0.5) * 0.75 + uSunCol * max(dot(rn, uSunDir), 0.0) * lit0 * step(0.01, sunFace));

          // ---- the glass and what is behind it
          vec2 inPane = clamp((fr - lo) / (hi - lo), 0.0, 1.0);
          // no two panes are quite in one plane: each mirrors a slightly different piece of sky
          vec3 gn = normalize(n + (T * (r1 - 0.5) + vec3(0.0, r3 - 0.5, 0.0)) * (0.02 + 0.03 * glass) * near);
          vec3 refl = mirrored(reflect(-view, gn), seed);
          float fres = pow(1.0 - max(dot(gn, view), 0.0), 5.0);
          float mirror = clamp(mix(0.13, 0.4, glass) + 0.9 * fres, 0.0, 1.0);
          // rooms: some lit at night, the odd whole floor burning late
          float frac = 0.16 + 0.4 * fract(seed * 13.7);
          float lit = max(step(1.0 - frac, r1), step(0.9, r2));
          vec3 tone = mix(vec3(1.0, 0.77, 0.45), vec3(0.82, 0.9, 1.0), step(0.62, fract(seed * 5.1 + r2 * 0.37))) * (0.6 + 0.5 * hash21(id + 7.7));
          vec3 flatRoom = mix(vec3(0.045, 0.05, 0.055), tone * 1.25 * min(frac + 0.1, 1.0), uNight);
          vec3 point = mix(vec3(0.045, 0.05, 0.055), tone * lit * 1.5, uNight);
          float far = clamp((max(fw.x, fw.y) - 0.08) * 6.0, 0.0, 1.0); // rooms too small to see into
          vec3 inside = point;
          if (far < 1.0) inside = room(inPane, vt, id, seed, lit, tone, step(1.5, style)).rgb;
          vec3 behind = mix(mix(inside, point, far), flatRoom, lod);
          // blinds drawn to different heights (by day they are what you see of most offices)
          float blind = step(0.42, r3) * step(1.0 - (0.15 + 0.6 * fract(r3 * 7.0)), inPane.y);
          vec3 blindCol = vec3(0.62, 0.6, 0.55) * (ambient * 0.9 + uSunCol * sunFace * lit0 * 0.6) * (0.9 + 0.1 * step(0.5, fract(inPane.y * 22.0)));
          blindCol = mix(blindCol, blindCol * 0.25 + tone * 0.55 * lit, uNight);
          behind = mix(behind, blindCol, blind * near * (1.0 - glass * 0.6));
          vec3 tint = mix(vec3(1.0), mix(vec3(0.62, 0.74, 0.8), vColor * 1.25, 0.5), glass);
          vec3 glassCol = mix(behind * tint, refl * mix(vec3(1.0), tint, 0.5), mirror * mix(1.0, 0.75, uNight));
          // spandrel glass on curtain walls: the opaque band at each floor
          if (style > 2.5 && style < 3.5) {
            float band = 1.0 - smoothstep(0.24, 0.27, fr.y);
            glassCol = mix(glassCol, refl * tint * 0.55 + vColor * 0.16 * light, band * 0.75);
            // a louvred plant floor every twenty storeys or so
            float mech = step(mod(id.y + floor(seed * 20.0), 23.0), 0.5) * step(9.5, id.y);
            glassCol = mix(glassCol, vec3(0.12, 0.13, 0.14) * (0.7 + 0.6 * step(0.5, fract(y * 3.0))) * light, mech);
          }
          // glazing bars: a sash in old windows, thin mullions in ribbon windows
          float bars = 0.0;
          if (style < 1.5) bars = max(line(inPane.y, 0.5, 0.03, aa.y / max(hi.y - lo.y, 0.1)), line(inPane.x, 0.5, 0.02, aa.x / max(hi.x - lo.x, 0.1)) * step(0.5, r3));
          else if (style > 1.5 && style < 2.5) bars = line(inPane.x, 0.5, 0.03, aa.x * 2.0);
          glassCol = mix(glassCol, face * 0.55 + 0.02, bars * near * 0.9);
          // sunlight flashing off the glass
          float spec = pow(max(dot(reflect(-uSunDir, gn), view), 0.0), 90.0);
          glassCol += uSunCol * spec * (0.5 + 1.6 * glass) * lit0 * (1.0 - uNight);

          col = mix(face, revealCol, reveal);
          col = mix(col, glassCol, win);

          // ---- plant floors at the top of modern towers: louvres, and a wash of light at night
          if (plant > 0.5) {
            float slat = step(0.45, fract(y * 2.6));
            col = mix(vec3(0.32, 0.34, 0.36), vColor * 0.5, 0.4) * (0.62 + 0.38 * mix(slat, 0.55, clamp(fwidth(y * 2.6), 0.0, 1.0))) * light;
          }

          // ---- Times Square: the lower floors are covered in giant screens, each playing its own loop
          if (screens > 0.5 && y > gf && y < gf + 20.0 + 34.0 * hash21(vec2(seed * 13.0, 6.0)) && plant < 0.5) {
            float pw = 3.0 + floor(hash21(vec2(seed * 11.0, 1.0)) * 4.0), ph = 8.0 + 10.0 * hash21(vec2(seed * 17.0, 2.0));
            vec2 pc = vec2(u / pw, (y - gf) / ph), pid = floor(pc), pf = fract(pc), pa = fwidth(pc) + 0.002;
            // which wall this is (where it starts and which line it stands on), so that no two walls show the same programme
            pid += floor(vec2(dot(vWorld.xz, T.xz) - u * bayM, dot(vWorld.xz, n.xz)) / 2.0 + 0.5) * vec2(3.0, 7.0);
            float on = step(0.2, hash21(pid + seed * 3.3));
            float lit2 = box(pf, vec2(0.025, 0.04), vec2(0.975, 0.96), pa) * on;
            float kind = hash21(pid * 1.3 + 5.0 + seed);
            // each screen cuts to its next picture every few seconds
            float cut = floor(uTime * (0.1 + 0.16 * hash21(pid + 9.0)) + hash21(pid + 4.0) * 7.0);
            float h0 = hash21(pid + cut * 0.37 + 1.0), h1 = hash21(pid + cut * 0.61 + 2.0);
            vec3 ca = mix(vec3(1.0), hue(h0), 0.84), cb = mix(vec3(1.0), hue(h0 + 0.07 + 0.35 * step(0.6, h1)), 0.72), ad;
            float shape = pw * bayM / ph;                    // how much wider than tall the screen is
            vec2 q = (pf - 0.5) * vec2(shape, 1.0);
            if (kind < 0.42) {
              // moving pictures, too far off to make out: slow fields of related colour, something bright passing through
              float n1 = vnoise(pf * vec2(2.0 * shape, 2.6) + vec2(uTime * 0.12, cut * 3.1) + pid);
              float n2 = vnoise(pf * vec2(3.4 * shape, 4.2) - vec2(uTime * 0.08, cut * 1.7) + pid * 2.3);
              ad = mix(ca * 0.22, cb * 0.9, smoothstep(0.25, 0.8, n1));
              ad = mix(ad, vec3(1.0, 0.95, 0.88), smoothstep(0.6, 0.88, n2) * 0.85);
              ad *= 1.0 - 0.55 * dot(pf - 0.5, pf - 0.5) * 2.0;
            } else if (kind < 0.72) {
              // a brand's card: a white mark on a deep colour, a line of type under it
              vec3 ground = ca * (0.3 + 0.35 * h1);
              float r = length(q - vec2(0.0, 0.07)), which = hash21(pid + cut * 1.3 + 6.0), soft = pa.y * 1.5 + 0.004;
              float mark = which < 0.4 ? smoothstep(0.2 + soft, 0.2 - soft, r) * smoothstep(0.11 - soft, 0.11 + soft, r)
                : which < 0.7 ? smoothstep(0.17 + soft, 0.17 - soft, r)
                : box(q, vec2(-0.26, 0.0), vec2(0.26, 0.15), vec2(soft));
              float type = box(pf, vec2(0.22, 0.17), vec2(0.78, 0.25), pa) * step(0.35, hash21(vec2(floor(pf.x * 26.0), pid.x + cut)));
              ad = mix(ground, vec3(1.0), max(mark, type * 0.9));
            } else if (kind < 0.9) {
              // rows of type crawling across a dark ground
              float rowAt = pf.y * 4.0, row = floor(rowAt);
              float x = pf.x * shape * 3.0 + uTime * (0.2 + 0.25 * hash21(vec2(row, pid.x))) * (mod(row, 2.0) * 2.0 - 1.0);
              float letter = step(0.3, hash21(vec2(floor(x * 5.0), row + pid.y * 7.0))) * step(0.12, fract(x * 5.0)) * step(0.22, fract(rowAt)) * step(fract(rowAt), 0.76);
              ad = mix(vec3(0.02, 0.02, 0.04), mix(vec3(1.0), ca, step(1.5, row) * 0.9), letter);
            } else {
              // bold diagonal bands, white and one colour, sliding
              ad = mix(ca * 0.8, vec3(0.97), step(0.5, fract((q.x + pf.y) * 1.6 - uTime * 0.2)));
            }
            // from far away a screen is its average colour; up close it is made of points of light
            ad = mix(ad, mix(ca, cb, 0.5) * 0.55 + 0.1, clamp((max(pa.x * shape, pa.y) - 0.03) * 12.0, 0.0, 1.0) * 0.8);
            vec2 led = fract(vec2(u * bayM, y) * 14.0);
            ad *= mix(1.0, 0.72 + 0.5 * step(0.22, led.x) * step(0.22, led.y), clamp(1.0 - fwidth(y * 14.0) * 2.5, 0.0, 1.0));
            vec3 screenCol = (ad * 0.92 + 0.04) * mix(0.85, 1.5, uNight);
            col = mix(col, mix(vec3(0.03), screenCol, box(pf, vec2(0.04, 0.06), vec2(0.96, 0.94), pa)), lit2);
            win *= 1.0 - lit2;
          }

          // ---- the ground floor: shop fronts, signs, doors, lobbies
          if (y < gf && base < 0.5) {
            float yy = y / gf;
            float unit = u * 0.5, sid = floor(unit), sf = fract(unit);
            vec2 sa = vec2(fwidth(unit), fwidth(yy)) * 0.75 + 0.0015;
            float h1 = hash21(vec2(sid, seed * 71.0)), h2 = hash21(vec2(sid + 13.0, seed * 29.0));
            float lobby = step(0.78, h1);
            vec3 stone = mix(wallCol, vec3(0.3, 0.29, 0.28), 0.35 * masonry + 0.5 * (1.0 - masonry)) * ao * light;
            float shopGlass = box(vec2(sf, yy), vec2(0.07, 0.09), vec2(0.93, mix(0.66, 0.8, lobby)), sa);
            float door = box(vec2(sf, yy), vec2(0.4, 0.02), vec2(0.6, 0.58), sa);
            // a sign board or an awning over each shop, in the shop's own colour
            float board = box(vec2(sf, yy), vec2(0.07, 0.7), vec2(0.93, 0.9), sa) * (1.0 - lobby);
            float pickC = hash21(vec2(sid, 5.0));
            vec3 brand = pickC < 0.2 ? vec3(0.09, 0.1, 0.11) : pickC < 0.36 ? vec3(0.1, 0.24, 0.16) : pickC < 0.5 ? vec3(0.4, 0.09, 0.1) : pickC < 0.62 ? vec3(0.1, 0.15, 0.32) : pickC < 0.76 ? vec3(0.78, 0.76, 0.7) : pickC < 0.88 ? vec3(0.55, 0.36, 0.12) : mix(vec3(0.3), hue(h2), 0.55);
            float stripes = step(0.5, h2) * step(0.5, fract(sf * 14.0)) * 0.25;
            vec3 boardCol = brand * (1.0 - stripes) * (ambient + uSunCol * sunFace * lit0);
            boardCol += (brand * 0.9 + 0.12) * uNight * 1.3 * step(0.3, h2);     // lit signs
            // inside the shop: bright at night, a dim interior with goods by day
            vec3 shopRefl = mirrored(reflect(-view, n), seed);
            vec4 shop = room(vec2(sf, yy / 0.7), vt, vec2(sid, -1.0), seed, 1.0, mix(vec3(1.0, 0.9, 0.72), vec3(0.9, 0.95, 1.0), step(0.5, h2)), 0.0);
            float goods = step(0.5, hash21(floor(vec2(sf * 9.0, yy * 5.0)) + sid)) * step(yy, 0.4);
            vec3 inShop = shop.rgb * (1.0 + 0.9 * uNight) + mix(vec3(0.04), mix(vec3(0.3, 0.27, 0.22), hue(h2 + 0.3), 0.3) * 0.5, goods) * (0.35 + 0.65 * uNight);
            float shopFres = pow(1.0 - max(dot(n, view), 0.0), 5.0);
            vec3 shopCol = mix(inShop, shopRefl, clamp(0.1 + shopFres, 0.0, 1.0) * mix(1.0, 0.4, uNight));
            shopCol = mix(shopCol, shopCol * 0.6, door * (1.0 - box(vec2(sf, yy), vec2(0.42, 0.04), vec2(0.58, 0.56), sa)));
            float frame = max(line(sf, 0.5, 0.012, sa.x) * step(0.6, h2), line(yy, 0.52, 0.012, sa.y) * lobby);
            shopCol = mix(shopCol, vec3(0.08), frame * 0.8);
            vec3 ground = mix(stone, shopCol, shopGlass);
            ground = mix(ground, boardCol, board);
            // a line of shadow under the first-floor band
            ground *= 1.0 - 0.3 * smoothstep(0.9, 0.97, yy);
            float lodG = clamp((max(sa.x, sa.y) - 0.12) * 6.0, 0.0, 1.0);
            vec3 flatGround = mix(stone, mix(vec3(0.1), vec3(1.0, 0.86, 0.62) * 0.9, uNight), 0.5);
            col = mix(ground, flatGround, lodG);
            win = 0.0;
          }

          // ---- the glow at the crown of tall towers at night
          float crown = smoothstep(crownY - max(crownY * 0.07, 6.0), crownY, y) * step(110.0, crownY) * step(0.45, fract(seed * 3.3));
          vec3 crownCol = mix(vec3(1.0, 0.92, 0.75), hue(fract(seed * 11.0)) * 0.7 + 0.3, step(0.7, fract(seed * 17.0)));
          col += crownCol * crown * uNight * (0.35 + 0.5 * plant) * (1.0 - win * 0.6);

          // light show: behind the shock front every window joins in, each building with its own colour and rhythm
          vec2 show = showAt(vWorld.xz);
          if (show.x + show.y > 0.001) {
            float drift = fract(seed * 7.31 + uTime * 0.05);
            float city = fract(seed * 5.3) < 0.12 ? 0.11 : 0.53 + 0.4 * abs(2.0 * drift - 1.0);
            vec3 rgb = mix(vec3(1.0), hue(mix(fract(seed * 7.31 + uTime * 0.07), city, uShowPalette)), 0.85);
            float kind = fract(seed * 3.7), fl = (y - gf) / fh, beat;
            if (kind < 0.34) beat = 0.55 + 0.45 * sin(uTime * 4.0 + seed * 40.0);                       // whole tower pulsing
            else if (kind < 0.67) beat = smoothstep(0.3, 0.7, fract(fl / 14.0 - uTime * 0.6 + seed));   // bands climbing
            else beat = step(y / max(top, 3.4), 0.2 + 0.8 * abs(sin(uTime * (1.2 + 2.0 * hash21(vec2(id.x, seed * 9.0))) + id.x))); // equaliser bars
            float screen = max(win, plant * 0.8);
            col += (rgb * beat * show.y + vec3(0.8, 0.95, 1.0) * show.x * 1.6) * screen * 1.15 + rgb * show.x * 0.22;
          }
        }
        gl_FragColor = vec4(applyFog(col, dist), 1.0);
      }`})}function kn({emissive:s=[0,0,0],decal:e=!1,doubleSide:t=!1,offset:n=!1,marks:i=!1,surface:r=0}={}){return new _t({defines:{...i?{MARKS:1}:{},SURFACE:r},uniforms:{...Ge,uEmissive:{value:Tn(...s)}},side:t?Wt:Gn,depthTest:!e,depthWrite:!e,polygonOffset:n,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:`
      attribute vec3 aColor;
      varying vec3 vWorld, vNormal, vColor;
      #ifdef MARKS
        attribute vec4 aMarkA, aMarkB;
        varying vec4 vMarkA, vMarkB;
      #endif
      void main() {
        vec3 p = position, n = normal, c = aColor;
        #ifdef MARKS
          vMarkA = aMarkA; vMarkB = aMarkB;
        #endif
        #ifdef USE_INSTANCING
          p = (instanceMatrix * vec4(p, 1.0)).xyz;
          n = mat3(instanceMatrix) * n;
        #endif
        #ifdef USE_INSTANCING_COLOR
          c *= instanceColor;
        #endif
        vec4 wp = modelMatrix * vec4(p, 1.0);
        vWorld = wp.xyz; vNormal = n; vColor = c;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }`,fragmentShader:`
      ${xs}
      uniform vec3 uEmissive;
      varying vec3 vWorld, vNormal, vColor;
      #ifdef MARKS
        varying vec4 vMarkA; // across (m, + = right of the drawing direction), along (m), stretch length (m), lane width (m)
        varying vec4 vMarkB; // lanes per direction, flags (1 one-way, 2 junction at start, 4 junction at end), parking line offset, kind (2 = crossing)
      #endif
      void main() {
        vec3 n = normalize(vNormal);
        if (!gl_FrontFacing) n = -n;
        vec3 base = vColor;
        #if SURFACE > 0
        {
          // what the ground is made of shows only on level ground and near enough to matter
          float eye = length(cameraPosition - vWorld);
          float level = step(0.9, abs(n.y));
          // across and along the street grid, which lies 29 degrees off north
          vec2 g = vec2(vWorld.x * 0.8746 + vWorld.z * 0.4848, vWorld.x * 0.4848 - vWorld.z * 0.8746);
          #if SURFACE == 1 || SURFACE == 4
            // flags of concrete (or larger stone pavers): a grid of joints, each flag its own shade
            float cellSize = SURFACE == 1 ? 1.5 : 3.0;
            vec2 c = g / cellSize, cf = fract(c), cw = fwidth(c);
            float joint = max(1.0 - smoothstep(0.0, cw.x * 1.5 + 0.012, min(cf.x, 1.0 - cf.x)), 1.0 - smoothstep(0.0, cw.y * 1.5 + 0.012, min(cf.y, 1.0 - cf.y)));
            float sharp = clamp(1.0 - max(cw.x, cw.y) * 2.2, 0.0, 1.0);
            base *= 1.0 - level * sharp * (0.15 * joint - 0.07 * (hash21(floor(c)) - 0.5));
            base *= 0.95 + 0.1 * vnoise(vWorld.xz * 0.08);                    // stains and wear, at any distance
          #elif SURFACE == 2
            // grass: mottled, faintly striped by the mower, coarse blades up close
            float mottle = fbm(vWorld.xz * 0.035);
            float stripe = step(0.5, fract(g.x / 5.0)) * clamp(1.0 - fwidth(g.x / 5.0) * 2.0, 0.0, 1.0);
            float blades = (vnoise(vWorld.xz * 23.0) - 0.5) * clamp(1.0 - eye / 14.0, 0.0, 1.0);
            base *= 0.84 + 0.34 * mottle + 0.03 * stripe + 0.22 * blades;
            base = mix(base, base * vec3(1.12, 1.06, 0.78), smoothstep(0.55, 0.8, fbm(vWorld.xz * 0.012 + 7.0)) * 0.5); // drier patches
          #elif SURFACE == 3
            // asphalt: grain, darker and lighter patches, a few sealed cracks
            float grain = (vnoise(vWorld.xz * 31.0) - 0.5) * clamp(1.0 - eye / 22.0, 0.0, 1.0);
            float patches = vnoise(g * vec2(0.5, 0.07)) * 0.6 + vnoise(vWorld.xz * 0.045) * 0.4;
            base *= 0.9 + 0.2 * patches + 0.14 * grain;
            // long cracks, sealed with tar, running with the grain of the grid
            float crack = 1.0 - smoothstep(0.0, 0.008, abs(vnoise(g * vec2(0.55, 0.035) + 3.0) - 0.5));
            base *= 1.0 - 0.1 * crack * clamp(1.0 - eye / 40.0, 0.0, 1.0) * level;
          #elif SURFACE == 5
            // a made path: fine gravel in the surface
            float grit = (vnoise(vWorld.xz * 27.0) - 0.5) * clamp(1.0 - eye / 22.0, 0.0, 1.0);
            base *= 0.93 + 0.12 * vnoise(vWorld.xz * 0.12) + 0.13 * grit;
          #endif
        }
        #endif
        #ifdef MARKS
        {
          float across = vMarkA.x, along = vMarkA.y, len = vMarkA.z, lw = vMarkA.w;
          float lanes = vMarkB.x, flags = vMarkB.y, park = vMarkB.z;
          float ax = fwidth(across) + 0.001, ay = fwidth(along) + 0.001;
          float paint = 0.0;
          vec3 paintCol = vec3(0.86, 0.86, 0.83);
          if (vMarkB.w > 1.5) {
            // zebra crossing: bars across the direction people walk
            float s = fract(along / 1.3);
            paint = smoothstep(0.0, ay / 1.3, s) * (1.0 - smoothstep(0.5, 0.5 + ay / 1.3, s));
          } else if (lanes > 0.5) {
            float oneWay = mod(flags, 2.0);
            float j0 = mod(floor(flags / 2.0), 2.0), j1 = mod(floor(flags / 4.0), 2.0);
            // nothing is painted inside a junction
            float open = smoothstep(8.5, 9.5, min(mix(1000.0, along, j0), mix(1000.0, len - along, j1)));
            // dashed dividers between lanes going the same way
            float u = oneWay > 0.5 ? across / lw + lanes * 0.5 : abs(across) / lw;
            float k = floor(u + 0.5);
            float divider = 1.0 - smoothstep(0.07, 0.07 + ax, abs(u - k) * lw);
            divider *= step(0.5, k) * step(k, lanes - 0.5);
            divider *= 1.0 - smoothstep(0.33, 0.33 + ay / 9.0, fract(along / 9.0));
            // solid edge of the kerbside parking lane
            float edge = park > 0.0 ? 0.8 * (1.0 - smoothstep(0.06, 0.06 + ax, abs(abs(across) - park))) : 0.0;
            paint = max(divider, edge) * open;
            // double yellow centre line on two-way streets
            float centre = (1.0 - oneWay) * open * (1.0 - smoothstep(0.06, 0.06 + ax, abs(abs(across) - 0.17)));
            if (centre > paint) { paint = centre; paintCol = vec3(0.86, 0.67, 0.2); }
            // stop lines just short of a junction, on the half of the road driving towards it
            float inLanes = step(abs(across), oneWay > 0.5 ? lanes * lw * 0.5 : lanes * lw);
            float stopEnd = j1 * (1.0 - smoothstep(0.25, 0.25 + ay, abs(len - along - 9.3))) * max(oneWay, step(0.0, across));
            float stopStart = (1.0 - oneWay) * j0 * (1.0 - smoothstep(0.25, 0.25 + ay, abs(along - 9.3))) * step(across, 0.0);
            float stop = max(stopEnd, stopStart) * inLanes;
            if (stop > paint) { paint = stop; paintCol = vec3(0.86, 0.86, 0.83); }
          }
          // once a line is thinner than a pixel, fade it out rather than let it shimmer
          paint *= clamp(1.5 - max(ax, ay) * 3.0, 0.0, 1.0);
          base = mix(base, paintCol, paint * 0.9);
        }
        #endif
        vec3 col = base * lambert(n, vWorld) + uEmissive * uNight;
        col += vec3(0.35, 0.7, 1.0) * showAt(vWorld.xz).x * 0.55;
        gl_FragColor = vec4(applyFog(col, length(cameraPosition - vWorld)), 1.0);
      }`})}function RA(){return new _t({uniforms:{...Ge},side:Wt,depthTest:!1,depthWrite:!1,vertexShader:`
      varying vec3 vWorld;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorld = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }`,fragmentShader:`
      ${xs}
      varying vec3 vWorld;
      void main() {
        vec3 toCam = cameraPosition - vWorld;
        float dist = length(toCam);
        vec3 view = toCam / dist;
        vec2 p = vWorld.xz;
        float near = clamp(1.0 - dist / 2200.0, 0.0, 1.0);
        float w = sin(p.x * 0.09 + uTime * 0.9) * sin(p.y * 0.12 - uTime * 0.7)
                + 0.5 * sin((p.x + p.y) * 0.33 + uTime * 1.6);
        vec3 deep = vec3(0.13, 0.27, 0.36), shallow = vec3(0.2, 0.37, 0.46);
        vec3 col = mix(deep, shallow, 0.5 + 0.22 * w * near) * (uSkyCol * 1.5 + uSunCol * 0.35);
        float fres = pow(1.0 - max(view.y, 0.0), 4.0);
        col = mix(col, uFogCol, fres * 0.55);
        vec3 nrm = normalize(vec3(0.05 * w * near, 1.0, 0.05 * w * near));
        float glint = pow(max(dot(reflect(-uSunDir, nrm), view), 0.0), 180.0);
        col += uSunCol * glint * 0.9;
        gl_FragColor = vec4(applyFog(col, dist), 1.0);
      }`})}function IA(){return new _t({uniforms:{...Ge,uScale:{value:600},uSize:{value:7}},transparent:!0,depthWrite:!1,blending:vi,vertexShader:`
      uniform float uScale, uSize, uFogDensity;
      varying float vFade;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mv;
        float d = max(-mv.z, 0.1);
        gl_PointSize = clamp(uSize * uScale / d, 2.4, 30.0);
        float f = d * uFogDensity;
        vFade = exp(-f * f);
      }`,fragmentShader:`
      uniform float uNight;
      varying float vFade;
      void main() {
        float r = length(gl_PointCoord - 0.5) * 2.0;
        float a = smoothstep(1.0, 0.0, r);
        gl_FragColor = vec4(vec3(1.0, 0.72, 0.4) * a * (0.35 + a) * uNight * vFade, 1.0);
      }`})}function Ix(s,e=.25,t=0){return new _t({uniforms:{...Ge,uMap:{value:s},uGloss:{value:e},uGlow:{value:t}},vertexShader:`
      varying vec3 vWorld, vNormal, vColor;
      varying vec2 vUv;
      void main() {
        vec3 p = position;
        vNormal = normal;
        #ifdef USE_INSTANCING
          p = (instanceMatrix * vec4(p, 1.0)).xyz;
          vNormal = mat3(instanceMatrix) * normal;
        #endif
        vColor = vec3(1.0);
        #ifdef USE_INSTANCING_COLOR
          vColor = instanceColor;
        #endif
        vUv = uv;
        vec4 wp = modelMatrix * vec4(p, 1.0);
        vWorld = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }`,fragmentShader:`
      ${xs}
      uniform sampler2D uMap;
      uniform float uGloss, uGlow;
      varying vec3 vWorld, vNormal, vColor;
      varying vec2 vUv;
      void main() {
        vec3 n = normalize(vNormal);
        vec3 toCam = cameraPosition - vWorld;
        float dist = length(toCam);
        vec3 albedo = texture2D(uMap, vUv).rgb * vColor;
        vec3 col = albedo * lambert(n, vWorld) + albedo * vec3(1.0, 0.9, 0.72) * (uGlow * uNight);
        // a touch of paint gloss from the sun (none for trees)
        float spec = pow(max(dot(reflect(-uSunDir, n), toCam / dist), 0.0), 40.0);
        col += uSunCol * spec * uGloss * (1.0 - uNight);
        gl_FragColor = vec4(applyFog(col, dist), 1.0);
      }`})}function PA(){return new _t({uniforms:{...Ge},vertexShader:`
      attribute vec3 aColor;
      attribute vec3 aPart; // x: 0 body, 1 left leg, 2 right leg, 3 left arm, 4 right arm; y: height of the joint it swings from; z: 1 if the clothing tint applies
      attribute vec3 aAnim; // per person: walk phase (radians), swing amount 0..1, unused
      varying vec3 vWorld, vNormal, vColor;
      void main() {
        float swing = sin(aAnim.x) * aAnim.y * 0.62;
        float id = aPart.x;
        // left leg and right arm go forward together, and the other pair opposite
        float ang = (id > 0.5 && id < 1.5) || id > 3.5 ? swing : (id > 1.5 && id < 3.5 ? -swing : 0.0);
        float c = cos(ang), s = sin(ang);
        vec3 p = position, n = normal;
        p.y -= aPart.y;
        p.yz = vec2(c * p.y - s * p.z, s * p.y + c * p.z);
        n.yz = vec2(c * n.y - s * n.z, s * n.y + c * n.z);
        p.y += aPart.y + abs(sin(aAnim.x)) * 0.03 * aAnim.y;
        vec3 tint = vec3(1.0);
        #ifdef USE_INSTANCING_COLOR
          tint = instanceColor;
        #endif
        vColor = aColor * mix(vec3(1.0), tint, aPart.z);
        vec4 wp = modelMatrix * instanceMatrix * vec4(p, 1.0);
        vWorld = wp.xyz;
        vNormal = mat3(instanceMatrix) * n;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }`,fragmentShader:`
      ${xs}
      varying vec3 vWorld, vNormal, vColor;
      void main() {
        vec3 n = normalize(vNormal);
        vec3 col = vColor * lambert(n, vWorld);
        gl_FragColor = vec4(applyFog(col, length(cameraPosition - vWorld)), 1.0);
      }`})}function LA(s,e,t,n,i){return new _t({uniforms:{...Ge,uMap:{value:s},uPosTex:{value:e},uNorTex:{value:t},uVerts:{value:n},uWidth:{value:i}},vertexShader:`
      uniform highp sampler2D uPosTex;
      uniform highp sampler2D uNorTex;
      uniform int uVerts, uWidth;
      attribute vec3 aAnim; // first frame of the clip, number of frames in it, position within it 0..1
      varying vec3 vWorld, vNormal, vColor;
      varying vec2 vUv;
      ivec2 cell(int frame) {
        int i = frame * uVerts + gl_VertexID;
        return ivec2(i % uWidth, i / uWidth);
      }
      void main() {
        int count = max(int(aAnim.y), 1), first = int(aAnim.x);
        float f = fract(aAnim.z) * float(count);
        int f0 = min(int(f), count - 1), f1 = (f0 + 1) % count;
        float k = fract(f);
        vec3 p = mix(texelFetch(uPosTex, cell(first + f0), 0).xyz, texelFetch(uPosTex, cell(first + f1), 0).xyz, k);
        vec3 n = mix(texelFetch(uNorTex, cell(first + f0), 0).xyz, texelFetch(uNorTex, cell(first + f1), 0).xyz, k) * 2.0 - 1.0;
        vColor = vec3(1.0);
        #ifdef USE_INSTANCING_COLOR
          vColor = instanceColor;
        #endif
        vUv = uv;
        vec4 wp = modelMatrix * instanceMatrix * vec4(p, 1.0);
        vWorld = wp.xyz;
        vNormal = mat3(instanceMatrix) * n;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }`,fragmentShader:`
      ${xs}
      uniform sampler2D uMap;
      varying vec3 vWorld, vNormal, vColor;
      varying vec2 vUv;
      void main() {
        vec3 n = normalize(vNormal);
        vec3 col = texture2D(uMap, vUv).rgb * vColor * lambert(n, vWorld);
        gl_FragColor = vec4(applyFog(col, length(cameraPosition - vWorld)), 1.0);
      }`})}function DA(){return new _t({uniforms:{...Ge},side:Wt,transparent:!0,depthWrite:!1,blending:vi,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:`
      attribute vec3 aColor;
      varying vec3 vColor;
      varying float vDist;
      void main() {
        vec4 mv = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
        vColor = aColor;
        vDist = -mv.z;
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      ${xs}
      varying vec3 vColor;
      varying float vDist;
      void main() {
        float f = vDist * uFogDensity;
        gl_FragColor = vec4(vColor * (exp(-f * f) * uNight), 1.0);
      }`})}function UA(){return new _t({uniforms:{...Ge},side:nn,depthTest:!1,depthWrite:!1,vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = position;
        gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.0);
      }`,fragmentShader:`
      ${xs}
      ${Cx}
      varying vec3 vDir;
      void main() {
        vec3 d = normalize(vDir);
        vec3 col = skyAt(d);
        float sd = max(dot(d, uSunDir), 0.0);
        col += mix(vec3(1.0, 0.93, 0.78) * pow(sd, 900.0) * 3.0, vec3(0.9, 0.93, 1.0) * (smoothstep(0.99982, 0.9999, sd) * (0.95 + 0.5 * vnoise(d.xz * 70.0 + d.y * 31.0)) + pow(sd, 700.0) * 0.1), uNight);
        vec3 g = floor(d * 420.0);
        float s = fract(sin(dot(g, vec3(12.9898, 78.233, 37.719))) * 43758.5453);
        col += vec3(0.9, 0.95, 1.0) * step(0.9985, s) * smoothstep(0.06, 0.35, d.y) * uNight * (0.4 + 0.6 * fract(s * 91.0));
        gl_FragColor = vec4(col, 1.0);
      }`})}const Px={triangulate:function(s,e,t=2){const n=e&&e.length,i=n?e[0]*t:s.length;let r=Lx(s,0,i,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,u,f,d;if(n&&(r=BA(s,e,r,t)),s.length>80*t){a=l=s[0],c=h=s[1];for(let p=t;p<i;p+=t)u=s[p],f=s[p+1],u<a&&(a=u),f<c&&(c=f),u>l&&(l=u),f>h&&(h=f);d=Math.max(l-a,h-c),d=d!==0?32767/d:0}return wa(r,o,t,a,c,d,0),o}};function Lx(s,e,t,n,i){let r,o;if(i===ZA(s,e,t,n)>0)for(r=e;r<t;r+=n)o=Dm(r,s[r],s[r+1],o);else for(r=t-n;r>=e;r-=n)o=Dm(r,s[r],s[r+1],o);return o&&eu(o,o.next)&&(Aa(o),o=o.next),o}function or(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(eu(t,t.next)||At(t.prev,t,t.next)===0)){if(Aa(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function wa(s,e,t,n,i,r,o){if(!s)return;!o&&r&&WA(s,n,i,r);let a=s,c,l;for(;s.prev!==s.next;){if(c=s.prev,l=s.next,r?FA(s,n,i,r):NA(s)){e.push(c.i/t|0),e.push(s.i/t|0),e.push(l.i/t|0),Aa(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=zA(or(s),e,t),wa(s,e,t,n,i,r,2)):o===2&&OA(s,e,t,n,i,r):wa(or(s),e,t,n,i,r,1);break}}}function NA(s){const e=s.prev,t=s,n=s.next;if(At(e,t,n)>=0)return!1;const i=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=i<r?i<o?i:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,f=i>r?i>o?i:o:r>o?r:o,d=a>c?a>l?a:l:c>l?c:l;let p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&Wr(i,a,r,c,o,l,p.x,p.y)&&At(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function FA(s,e,t,n){const i=s.prev,r=s,o=s.next;if(At(i,r,o)>=0)return!1;const a=i.x,c=r.x,l=o.x,h=i.y,u=r.y,f=o.y,d=a<c?a<l?a:l:c<l?c:l,p=h<u?h<f?h:f:u<f?u:f,x=a>c?a>l?a:l:c>l?c:l,m=h>u?h>f?h:f:u>f?u:f,g=Nf(d,p,e,t,n),_=Nf(x,m,e,t,n);let v=s.prevZ,y=s.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=d&&v.x<=x&&v.y>=p&&v.y<=m&&v!==i&&v!==o&&Wr(a,h,c,u,l,f,v.x,v.y)&&At(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=d&&y.x<=x&&y.y>=p&&y.y<=m&&y!==i&&y!==o&&Wr(a,h,c,u,l,f,y.x,y.y)&&At(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=d&&v.x<=x&&v.y>=p&&v.y<=m&&v!==i&&v!==o&&Wr(a,h,c,u,l,f,v.x,v.y)&&At(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=d&&y.x<=x&&y.y>=p&&y.y<=m&&y!==i&&y!==o&&Wr(a,h,c,u,l,f,y.x,y.y)&&At(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function zA(s,e,t){let n=s;do{const i=n.prev,r=n.next.next;!eu(i,r)&&Dx(i,n,n.next,r)&&Sa(i,r)&&Sa(r,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Aa(n),Aa(n.next),n=s=r),n=n.next}while(n!==s);return or(n)}function OA(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&YA(o,a)){let c=Ux(o,a);o=or(o,o.next),c=or(c,c.next),wa(o,e,t,n,i,r,0),wa(c,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function BA(s,e,t,n){const i=[];let r,o,a,c,l;for(r=0,o=e.length;r<o;r++)a=e[r]*n,c=r<o-1?e[r+1]*n:s.length,l=Lx(s,a,c,n,!1),l===l.next&&(l.steiner=!0),i.push(qA(l));for(i.sort(kA),r=0;r<i.length;r++)t=VA(i[r],t);return t}function kA(s,e){return s.x-e.x}function VA(s,e){const t=HA(s,e);if(!t)return e;const n=Ux(t,s);return or(n,n.next),or(t,t.next)}function HA(s,e){let t=e,n=-1/0,i;const r=s.x,o=s.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){const f=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>n&&(n=f,i=t.x<t.next.x?t:t.next,f===r))return i}t=t.next}while(t!==e);if(!i)return null;const a=i,c=i.x,l=i.y;let h=1/0,u;t=i;do r>=t.x&&t.x>=c&&r!==t.x&&Wr(o<l?r:n,o,c,l,o<l?n:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),Sa(t,s)&&(u<h||u===h&&(t.x>i.x||t.x===i.x&&GA(i,t)))&&(i=t,h=u)),t=t.next;while(t!==a);return i}function GA(s,e){return At(s.prev,s,e.prev)<0&&At(e.next,s,s.next)<0}function WA(s,e,t,n){let i=s;do i.z===0&&(i.z=Nf(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,XA(i)}function XA(s){let e,t,n,i,r,o,a,c,l=1;do{for(t=s,s=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<l&&(a++,n=n.nextZ,!!n);e++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,a--):(i=n,n=n.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;t=n}r.nextZ=null,l*=2}while(o>1);return s}function Nf(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function qA(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Wr(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function YA(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!$A(s,e)&&(Sa(s,e)&&Sa(e,s)&&KA(s,e)&&(At(s.prev,s,e.prev)||At(s,e.prev,e))||eu(s,e)&&At(s.prev,s,s.next)>0&&At(e.prev,e,e.next)>0)}function At(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function eu(s,e){return s.x===e.x&&s.y===e.y}function Dx(s,e,t,n){const i=Hc(At(s,e,t)),r=Hc(At(s,e,n)),o=Hc(At(t,n,s)),a=Hc(At(t,n,e));return!!(i!==r&&o!==a||i===0&&Vc(s,t,e)||r===0&&Vc(s,n,e)||o===0&&Vc(t,s,n)||a===0&&Vc(t,e,n))}function Vc(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Hc(s){return s>0?1:s<0?-1:0}function $A(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Dx(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Sa(s,e){return At(s.prev,s,s.next)<0?At(s,e,s.next)>=0&&At(s,s.prev,e)>=0:At(s,e,s.prev)<0||At(s,s.next,e)<0}function KA(s,e){let t=s,n=!1;const i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Ux(s,e){const t=new Ff(s.i,s.x,s.y),n=new Ff(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Dm(s,e,t,n){const i=new Ff(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Aa(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Ff(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function ZA(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}const Um=500,Yu=()=>new Promise(s=>setTimeout(s));function Nm(s){let e=0;for(let t=0,n=s.length-2;t<s.length;n=t,t+=2)e+=s[n]*s[t+1]-s[t]*s[n+1];return e/2}function Fm(s){const e=s.length/2,t=new Array(s.length);for(let n=0;n<e;n++)t[2*n]=s[2*(e-1-n)],t[2*n+1]=s[2*(e-1-n)+1];return t}function jA(s){let e=0,t=0,n=0;for(let i=0,r=s.length-2;i<s.length;r=i,i+=2){const o=s[r]*s[i+1]-s[i]*s[r+1];e+=(s[r]+s[i])*o,t+=(s[r+1]+s[i+1])*o,n+=o}return Math.abs(n)<1e-6?[s[0],s[1]]:[e/(3*n),t/(3*n)]}function Nx(s,e){const t=Nm(s.p)<0?Fm(s.p):s.p,n=(s.o||[]).map(M=>Nm(M)>0?Fm(M):M),i=s.m||0,r=s.r&&!n.length?s.r:0,o=s.h-r,a=Math.round(s.s/1e3*255),c=s.g?255:0,l=s.c>>16&255,h=s.c>>8&255,u=s.c&255,f=s.rc!=null?s.rc:null,d=f!=null?f>>16&255:Math.round(l*.35+78),p=f!=null?f>>8&255:Math.round(h*.35+77),x=f!=null?f&255:Math.round(u*.35+75),m=s.st||0,g=[3.2,2.7,3,1.6,3,1.8][m]*(.9+.2*(s.s/1e3*7.3%1)),_=m+(s.cr?8:0)+(s.ts?16:0),v=s.t||s.h,y=M=>{const b=M.length/2;for(let C=0;C<b;C++){const U=(C+1)%b,D=M[2*C],F=M[2*C+1],O=M[2*U],z=M[2*U+1],B=O-D,N=z-F,W=Math.hypot(B,N);if(W<.05)continue;const K=Math.round(N/W*127),Q=Math.round(-B/W*127),le=W<1.4?0:Math.max(1,Math.round(W/g)),ge=e.pos.length/3;e.pos.push(D,i,F,O,i,z,O,o,z,D,o,F),e.uv.push(0,i,i,o,le,i,i,o,le,o,i,o,0,o,i,o);for(let X=0;X<4;X++)e.nor.push(K,0,Q),e.col.push(l,h,u),e.info.push(a,0,c,_),e.b.push(v,le?W/le:W);e.idx.push(ge,ge+2,ge+1,ge,ge+3,ge+2)}};y(t);for(const M of n)y(M);const w=n.length?t.concat(...n):t;let S=null;if(n.length){S=[];let M=t.length/2;for(const b of n)S.push(M),M+=b.length/2}const A=Px.triangulate(w,S,2),T=(M,b,C,U,D,F)=>{const O=e.pos.length/3;for(let z=0;z<w.length;z+=2)e.pos.push(w[z],M,w[z+1]),e.nor.push(0,b?127:-127,0),e.col.push(C,U,D),e.info.push(a,F,c,_),e.uv.push(0,M,M,M),e.b.push(v,1);for(let z=0;z<A.length;z+=3){const B=A[z],N=A[z+1],W=A[z+2];(w[2*N]-w[2*B])*(w[2*W+1]-w[2*B+1])-(w[2*N+1]-w[2*B+1])*(w[2*W]-w[2*B])>0===b?e.idx.push(O+B,O+W,O+N):e.idx.push(O+B,O+N,O+W)}};if(r||T(o,!0,d,p,x,255),i>.5&&T(i,!1,Math.round(l*.6),Math.round(h*.6),Math.round(u*.6),255),r){const[M,b]=jA(t),C=t.length/2;for(let U=0;U<C;U++){const D=(U+1)%C,F=t[2*U],O=t[2*U+1],z=t[2*D],B=t[2*D+1],N=M-F,W=r,K=b-O,Q=z-F,le=B-O;let ge=W*le,X=K*Q-N*le,ee=-W*Q;const ue=Math.hypot(ge,X,ee)||1,ae=X<0,Re=(ae?-127:127)/ue,Ie=e.pos.length/3;e.pos.push(F,o,O,M,s.h,b,z,o,B);for(let Ue=0;Ue<3;Ue++)e.nor.push(Math.round(ge*Re),Math.round(X*Re),Math.round(ee*Re)),e.col.push(d,p,x),e.info.push(a,255,c,_),e.uv.push(0,o,o,o),e.b.push(v,1);ae?e.idx.push(Ie,Ie+2,Ie+1):e.idx.push(Ie,Ie+1,Ie+2)}}}function JA(s,e){const t={pos:[],nor:[],col:[],uv:[],info:[],b:[],idx:[]};for(const n of s)Nx(n,t);return new st(Fx(t),e)}function Fx(s){const e=new Ve;e.setAttribute("position",new Pe(new Float32Array(s.pos),3)),e.setAttribute("normal",new Pe(new Int8Array(s.nor),3,!0)),e.setAttribute("aColor",new Pe(new Uint8Array(s.col),3,!0)),e.setAttribute("aUv",new Pe(new Float32Array(s.uv),4)),e.setAttribute("aInfo",new Pe(new Uint8Array(s.info),4,!0)),e.setAttribute("aB",new Pe(new Float32Array(s.b),2));const t=s.pos.length/3;return e.setIndex(new Pe(t>65535?new Uint32Array(s.idx):new Uint16Array(s.idx),1)),e.computeBoundingSphere(),e}const Gc=()=>({pos:[],col:[],idx:[]});function zm(s,e=!0){const t=new Ve,n=s.pos.length/3;t.setAttribute("position",new Pe(new Float32Array(s.pos),3));const i=new Int8Array(n*3);for(let r=0;r<n;r++)i[3*r+1]=127;return t.setAttribute("normal",new Pe(i,3,!0)),e&&t.setAttribute("aColor",new Pe(new Uint8Array(s.col),3,!0)),s.ma&&(t.setAttribute("aMarkA",new Pe(new Float32Array(s.ma),4)),t.setAttribute("aMarkB",new Pe(new Float32Array(s.mb),4))),t.setIndex(new Pe(n>65535?new Uint32Array(s.idx):new Uint16Array(s.idx),1)),t.computeBoundingSphere(),t}function $u(s,e,t,n=0){let i=e.p,r=null;if(e.o){r=[];let c=e.p.length/2;i=e.p.slice();for(const l of e.o){r.push(c),c+=l.length/2;for(const h of l)i.push(h)}}const o=Px.triangulate(i,r,2),a=s.pos.length/3;for(let c=0;c<i.length;c+=2)s.pos.push(i[c],n,i[c+1]),s.col.push(t[0],t[1],t[2]);for(let c=0;c<o.length;c+=3){const l=o[c],h=o[c+1],u=o[c+2];(i[2*h]-i[2*l])*(i[2*u+1]-i[2*l+1])-(i[2*h+1]-i[2*l+1])*(i[2*u]-i[2*l])>0?s.idx.push(a+l,a+u,a+h):s.idx.push(a+l,a+h,a+u)}}const Ku=()=>({pos:[],col:[],idx:[],ma:[],mb:[]}),QA={lw:0,lanes:0,flags:0,park:0,kind:0},eT={lw:0,lanes:0,flags:0,park:0,kind:2},Om=(s,e)=>Math.round(s*10)*100003+Math.round(e*10);function Wc(s,e,t,n,i,r,o=QA,a=0,c=e.length/2-1){if(c-a<1)return;const l=t/2,h=s.pos.length/3;let u=0,f=0;const d=n?[]:null;if(s.ma)for(let p=a;p<c;p++)u+=Math.hypot(e[2*p+2]-e[2*p],e[2*p+3]-e[2*p+1]);for(let p=a;p<=c;p++){const x=e[2*p],m=e[2*p+1];let g=0,_=0,v=0,y=0;if(p>a){g=x-e[2*p-2],_=m-e[2*p-1];const b=Math.hypot(g,_)||1;f+=b,g/=b,_/=b}if(p<c){v=e[2*p+2]-x,y=e[2*p+3]-m;const b=Math.hypot(v,y)||1;v/=b,y/=b}p===a&&(g=v,_=y),p===c&&(v=g,y=_);let w=g+v,S=_+y;const A=Math.hypot(w,S);A<1e-4?(w=v,S=y):(w/=A,S/=A);const T=Math.min(1/Math.max(w*v+S*y,.4),2.2)*l,M=(n?n[p]:0)+i;if(s.pos.push(x-S*T,M,m+w*T,x+S*T,M,m-w*T),s.col.push(r[0],r[1],r[2],r[0],r[1],r[2]),d&&d.push(x-S*T,m+w*T,x+S*T,m-w*T,M,f),s.ma&&(s.ma.push(l,f,u,o.lw,-l,f,u,o.lw),s.mb.push(o.lanes,o.flags,o.park,o.kind,o.lanes,o.flags,o.park,o.kind)),p<c){const b=h+2*(p-a);s.idx.push(b,b+2,b+1,b+1,b+2,b+3)}}d&&nT(s,d,u,o.flags)}const tT=[46,48,52],Bm=[128,126,120];function nT(s,e,t,n){const i=e.length/6,r=a=>{const c=6*a,l=e[c+4],h=e[c+5],u=Math.min(n&2?h:1e3,n&4?t-h:1e3),f=Math.min(.9,Math.max(0,l-.3))*Math.min(1,Math.max(0,(u-10)/8));return{rx:e[c],rz:e[c+1],lx:e[c+2],lz:e[c+3],top:l+f,under:Math.max(.02,l-.9)}},o=(a,c)=>{const l=s.pos.length/3;for(let h=0;h<i;h++)if(s.pos.push(...c(r(h))),s.col.push(...a,...a),s.ma&&(s.ma.push(0,0,0,0,0,0,0,0),s.mb.push(0,0,0,0,0,0,0,0)),h<i-1){const u=l+2*h;s.idx.push(u,u+2,u+1,u+1,u+2,u+3)}};o(tT,a=>[a.rx,a.under,a.rz,a.lx,a.under,a.lz]),o(Bm,a=>[a.rx,a.top,a.rz,a.rx,a.under,a.rz]),o(Bm,a=>[a.lx,a.top,a.lz,a.lx,a.under,a.lz])}function iT(s,e,t){const n=s.c===0?0:2.25;let i,r,o;return s.o?(i=s.l,r=Math.min(3.4,(s.w-2*n)/i),o=i*r/2):(i=Math.max(1,Math.floor(s.l/2)),r=Math.min(3.4,(s.w/2-n)/i),o=i*r),(s.c!==1||s.w/2-o<1.6)&&(o=0),{lw:r,lanes:i,flags:(s.o?1:0)+(e?2:0)+(t?4:0),park:o,kind:0}}const Zu={park:[108,143,84],grass:[120,155,92],garden:[102,145,87],wood:[77,117,69],pitch:[92,153,97],play:[184,163,128],pier:[148,145,138],plaza:[176,173,166]},Xc=[[74,76,81],[171,168,160],[192,191,186]],sT=[150,149,145];async function rT(s,e,t=()=>{},n=new Set){const i={triangles:0,buildings:s.buildings.length,roads:s.roads.length,trees:s.trees.length/3};{const v=new si(6e4,6e4);v.rotateX(-Math.PI/2);const y=new Uint8Array(4*3);for(let S=0;S<4;S++)y.set(sT,S*3);v.setAttribute("aColor",new Pe(y,3,!0));const w=new st(v,kn({surface:1}));w.renderOrder=-50,w.frustumCulled=!1,e.add(w)}t("铺设公园与河道…");const r=Gc(),o=Gc(),a=Gc();for(const v of s.areas)if(v.k==="water")$u(o,v,[0,0,0]);else if(v.k==="pier"||v.k==="plaza")$u(a,v,Zu[v.k]);else{const y=Zu[v.k]||Zu.grass,w=(Math.abs(v.p[0]*13.1+v.p[1]*7.7)%1-.5)*14;$u(r,v,[y[0]+w,y[1]+w,y[2]+w*.6])}const c=(v,y,w)=>{if(!v.pos.length)return null;const S=new st(zm(v),w);return S.renderOrder=y,S.frustumCulled=!1,e.add(S),i.triangles+=v.idx.length/3,S};c(r,-49,kn({decal:!0,doubleSide:!0,surface:2})),c(o,-48,RA()),c(a,-47,kn({decal:!0,doubleSide:!0,surface:4})),await Yu(),t("铺设路网…");const l=[Ku(),Gc(),Ku()],h=Ku(),u=[],f=new Map;for(const v of s.roads)if(!(v.k!==0||v.c>2))for(let y=0;y<v.p.length;y+=2){const w=Om(v.p[y],v.p[y+1]);f.set(w,(f.get(w)||0)+(y===0||y===v.p.length-2?1:2))}const d=(v,y)=>f.get(Om(v.p[2*y],v.p[2*y+1]))>=3;for(const v of s.roads){const y=v.y&&v.y.some(C=>C>.3),w=y?h:l[v.k],S=y?v.y:null,A=y?.15:0;if(v.k===1)Wc(w,v.p,v.w,S,A,Xc[1]);else if(v.k===2)Wc(w,v.p,v.w,S,A,Xc[0],eT);else if(v.c>2)Wc(w,v.p,v.w,S,A,Xc[0]);else{const C=v.p.length/2-1;let U=0;for(let D=1;D<=C;D++)D<C&&!d(v,D)||(Wc(w,v.p,v.w,S,A,Xc[0],iT(v,d(v,U),d(v,D)),U,D),U=D)}const T=v.k===1&&!y;if(!T&&(v.k!==0||v.w<7))continue;let M=20,b=1;for(let C=0;C+3<v.p.length;C+=2){const U=v.p[C],D=v.p[C+1],F=v.p[C+2],O=v.p[C+3],z=Math.hypot(F-U,O-D);if(z<.01)continue;const B=-(O-D)/z,N=(F-U)/z;for(;M<z;){const W=M/z,K=v.y?v.y[C/2]+(v.y[C/2+1]-v.y[C/2])*W:0,Q=(v.w/2+.8)*b;u.push(U+(F-U)*W+B*Q,K+(T?4:8),D+(O-D)*W+N*Q),T||(b=-b),M+=T?32:40}M-=z}}if(c(l[1],-46,kn({decal:!0,doubleSide:!0,emissive:[.008,.007,.005],surface:5})),c(l[0],-45,kn({decal:!0,doubleSide:!0,marks:!0,emissive:[.012,.01,.008],surface:3})),c(l[2],-44,kn({decal:!0,doubleSide:!0,marks:!0,emissive:[.012,.01,.008],surface:3})),h.pos.length){const v=new st(zm(h),kn({doubleSide:!0,offset:!0,marks:!0,emissive:[.012,.01,.008],surface:3}));v.frustumCulled=!1,v.layers.enable(1),e.add(v),i.triangles+=h.idx.length/3}const p=new Ve;p.setAttribute("position",new Pe(new Float32Array(u),3));const x=new zh(p,IA());x.frustumCulled=!1,x.visible=!1,e.add(x),i.lamps=u.length/3,await Yu();const m=new Map;for(const v of s.buildings){if(v.lm!=null&&n.has(v.lm))continue;const y=Math.floor(v.p[0]/Um)*4096+Math.floor(v.p[1]/Um);let w=m.get(y);w||m.set(y,w=[]),w.push(v)}const g=Rx();let _=0;for(const v of m.values()){const y={pos:[],nor:[],col:[],uv:[],info:[],b:[],idx:[]};for(const S of v)Nx(S,y);const w=new st(Fx(y),g);w.layers.enable(1),e.add(w),i.triangles+=y.idx.length/3,_+=v.length,t(`建造楼宇 ${_.toLocaleString()} / ${s.buildings.length.toLocaleString()}`),await Yu()}return{stats:i,lights:x}}const Ir=40;function km(s,e,t){let n=!1;const i=t.length;for(let r=0,o=i-2;r<i;o=r,r+=2){const a=t[r],c=t[r+1],l=t[o],h=t[o+1];c>e!=h>e&&s<(l-a)*(e-c)/(h-c)+a&&(n=!n)}return n}class oT{constructor(e){this.items=[],this.grid=new Map;for(const t of e){let n=1/0,i=-1/0,r=1/0,o=-1/0;for(let c=0;c<t.p.length;c+=2){const l=t.p[c],h=t.p[c+1];l<n&&(n=l),l>i&&(i=l),h<r&&(r=h),h>o&&(o=h)}const a=this.items.length;this.items.push({p:t.p,o:t.o,y0:t.m||0,y1:t.h,x0:n,x1:i,z0:r,z1:o});for(let c=Math.floor(n/Ir);c<=Math.floor(i/Ir);c++)for(let l=Math.floor(r/Ir);l<=Math.floor(o/Ir);l++){const h=c*65536+l;let u=this.grid.get(h);u||this.grid.set(h,u=[]),u.push(a)}}}_cell(e,t){return this.grid.get(Math.floor(e/Ir)*65536+Math.floor(t/Ir))}_inside(e,t,n){if(t<e.x0||t>e.x1||n<e.z0||n>e.z1||!km(t,n,e.p))return!1;if(e.o){for(const i of e.o)if(km(t,n,i))return!1}return!0}hitPoint(e,t,n,i){const r=this._cell(e,t);if(!r)return!1;for(const o of r){const a=this.items[o];if(!(i<=a.y0||n>=a.y1)&&this._inside(a,e,t))return!0}return!1}hit(e,t,n,i,r){return this.hitPoint(e,t,n,i)||this.hitPoint(e+r,t,n,i)||this.hitPoint(e-r,t,n,i)||this.hitPoint(e,t+r,n,i)||this.hitPoint(e,t-r,n,i)}floor(e,t,n,i=.6){let r=0;const o=this._cell(e,t);if(!o)return r;for(const a of o){const c=this.items[a];c.y1<=r||c.y1>n+i||this._inside(c,e,t)&&(r=c.y1)}return r}}const Po=1.7,aT=55,cT=250,lT=4.2,hT=8.5,uT=28,fT=9,Vm=s=>s-Math.round(s/(2*Math.PI))*2*Math.PI;class dT{constructor(e,t,n,i){this.camera=e,this.colliders=t,this.bounds=i,this.pos=new I(n.x,n.y,n.z),this.yaw=(n.yaw||0)*Math.PI/180,this.pitch=-.16,this.vel=new I,this.mode="fly",this.onGround=!1,this.speed=0,this.keys=new Set,this.touchKeys=new Set,this.touchAxes={f:0,r:0},this.active=!1,this.thirdPerson=!0,this.figure={x:0,y:0,z:0,h:this.yaw,speed:0,phase:0,kind:-1,scale:1,tilt:0}}look(e,t){if(this.mode==="drive"){this.orbit+=e*.003,this.orbitPitch=Math.max(.04,Math.min(1.25,this.orbitPitch+t*.002)),this.orbitIdle=0;return}this.yaw+=e*.0022,this.pitch=Math.max(-1.55,Math.min(1.55,this.pitch-t*.0022))}enter(e){this.mode="drive",this.vehicle=e,e.dark=!1,this.camH=e.h,this.orbit=0,this.orbitPitch=.25,this.orbitIdle=9,this.vel.set(0,0,0)}exit(){const e=this.vehicle,t=Math.cos(e.h),n=Math.sin(e.h);for(const i of[-1,1,0]){const r=i?e.x+t*i*2.1:e.x-n*(e.len/2+1.2),o=i?e.z+n*i*2.1:e.z+t*(e.len/2+1.2);if(!this.colliders.hit(r,o,e.y+.7,e.y+1.85,.35))return e.vx=e.vz=0,e.dark=!0,this.vehicle=null,this.mode="walk",this.pos.set(r,e.y+Po,o),this.yaw=e.h,this.pitch=-.05,this.vel.set(0,0,0),this.onGround=!1,!0}return!1}_drive(e){const t=this.vehicle,{f:n,r:i,boost:r}=this._axes(),o=this.active&&this.key("Space");t.update(e,{f:n,r:i,handbrake:o,boost:r},this.colliders,this.solids?this.solids(t):[],this.bounds,this.surfaces),this.speed=Math.abs(t.speed),this.orbitIdle+=e,this.orbitIdle>1.2&&this.speed>2&&(this.orbit*=Math.exp(-e*2.5)),this.camH+=Vm(t.h-this.camH)*(1-Math.exp(-e*4.5));const a=this.camH+this.orbit,c=7.2+Math.min(this.speed,60)*.045+Math.max(0,t.len-5)*.9,l=t.x,h=t.y+1.35,u=t.z,f=Math.sin(a),d=-Math.cos(a),p=Math.cos(this.orbitPitch)*c,x=l-f*p,m=h+Math.sin(this.orbitPitch)*c,g=u-d*p;let _=1;for(let v=1;v<=12;v++){const y=v/12,w=h+(m-h)*y;if(this.colliders.hitPoint(l+(x-l)*y,u+(g-u)*y,w-.3,w+.3)){_=Math.max((v-1)/12,.2);break}}this.pos.set(l+(x-l)*_,h+(m-h)*_,u+(g-u)*_),this.camera.position.copy(this.pos),this.camera.lookAt(l+f*1.5,h,u+d*1.5)}toggleMode(){this.mode!=="drive"&&(this.mode=this.mode==="fly"?"walk":"fly",this.mode==="walk"?(this.vel.set(0,Math.min(this.vel.y,0),0),this.onGround=!1):this.vel.set(0,6,0))}key(e){return this.keys.has(e)||this.touchKeys.has(e)}update(e){if(this.mode==="drive"){this._drive(e);return}const t=this.pos.clone();this.mode==="fly"?this._fly(e):this._walk(e);const n=this.bounds,i=1800;this.pos.x=Math.max(n.x0-i,Math.min(n.x1+i,this.pos.x)),this.pos.z=Math.max(n.z0-i,Math.min(n.z1+i,this.pos.z)),this.speed=e>0?t.distanceTo(this.pos)/e:0;const r=this.figure,o=Math.hypot(this.vel.x,this.vel.z);if(this.mode==="walk"&&o>.4&&(r.h+=Vm(Math.atan2(this.vel.x,-this.vel.z)-r.h)*Math.min(1,e*10)),r.x=this.pos.x,r.y=this.pos.y-Po,r.z=this.pos.z,r.speed=this.onGround?o:0,r.air=this.mode==="walk"&&!this.onGround?(r.air||0)+e:0,r.phase+=o*e*(2*Math.PI/1.4),this.camera.rotation.set(this.pitch,-this.yaw,0,"YXZ"),this.mode!=="walk"||!this.thirdPerson){this.camera.position.copy(this.pos);return}const a=Math.cos(this.pitch),c=Math.sin(this.yaw)*a,l=Math.sin(this.pitch),h=-Math.cos(this.yaw)*a,u=this.pos.x,f=this.pos.y+.2,d=this.pos.z,p=4.6;let x=1;for(let m=1;m<=10;m++){const g=m/10,_=f-l*p*g+.45*g;if(_<r.y+.25||this.colliders.hitPoint(u-c*p*g,d-h*p*g,_-.25,_+.25)){x=Math.max((m-1)/10,.1);break}}this.camera.position.set(u-c*p*x,f-l*p*x+.45*x,d-h*p*x)}get visibleFigure(){return this.mode==="walk"&&this.thirdPerson?this.figure:null}_axes(){const e=this.active;return{f:e?Math.max(-1,Math.min(1,(this.key("KeyW")||this.key("ArrowUp")?1:0)-(this.key("KeyS")||this.key("ArrowDown")?1:0)+this.touchAxes.f)):0,r:e?Math.max(-1,Math.min(1,(this.key("KeyD")||this.key("ArrowRight")?1:0)-(this.key("KeyA")||this.key("ArrowLeft")?1:0)+this.touchAxes.r)):0,u:e?(this.key("Space")||this.key("KeyE")?1:0)-(this.key("KeyQ")||this.key("KeyC")?1:0):0,boost:e&&(this.key("ShiftLeft")||this.key("ShiftRight"))}}_fly(e){const{f:t,r:n,u:i,boost:r}=this._axes(),o=Math.cos(this.pitch),a=Math.sin(this.pitch),c=Math.sin(this.yaw),l=Math.cos(this.yaw),h=new I(c*o*t+l*n,a*t+i,-l*o*t+c*n);h.lengthSq()>1&&h.normalize(),h.multiplyScalar(r?cT:aT),this.vel.lerp(h,1-Math.exp(-e*5)),this.vel.lengthSq()<4e-4&&this.vel.set(0,0,0);const u=(f,d,p)=>d<1.2||this.colliders.hit(f,p,d-.9,d+.4,.4);this._sweep(this.vel.x*e,this.vel.y*e,this.vel.z*e,u),this.pos.y=Math.min(this.pos.y,2500)}_walk(e){const{f:t,r:n,boost:i}=this._axes(),r=Math.sin(this.yaw),o=Math.cos(this.yaw),a=new I(r*t+o*n,0,-o*t+r*n);a.lengthSq()>1&&a.normalize(),a.multiplyScalar(i?hT:lT);const c=1-Math.exp(-e*(this.onGround?12:2.5));this.vel.x+=(a.x-this.vel.x)*c,this.vel.z+=(a.z-this.vel.z)*c;const l=this.pos.y-Po,h=(p,x,m)=>this.colliders.hit(p,m,x-Po+.7,x+.15,.35);this._sweep(this.vel.x*e,0,this.vel.z*e,h),this.onGround&&this.active&&this.key("Space")&&(this.vel.y=fT,this.onGround=!1),this.vel.y=Math.max(this.vel.y-uT*e,-75);let u=l+this.vel.y*e;const f=this.surfaces?this.surfaces.heightAt(this.pos.x,this.pos.z,l,.6):0,d=Math.max(this.colliders.floor(this.pos.x,this.pos.z,l,.6),f);u<=d?(u=d,this.vel.y=0,this.onGround=!0):this.onGround=!1,this.pos.y=u+Po}_sweep(e,t,n,i){const r=Math.hypot(e,t,n);if(r<1e-6)return;const o=Math.min(Math.ceil(r/1.5),60),a=e/o,c=t/o,l=n/o,h=this.pos;for(let u=0;u<o;u++){if(i(h.x,h.y,h.z)||!i(h.x+a,h.y+c,h.z+l)){h.x+=a,h.y+=c,h.z+=l;continue}let f=!1;if(a&&(i(h.x+a,h.y,h.z)?this.vel.x*=.5:(h.x+=a,f=!0)),l&&(i(h.x,h.y,h.z+l)?this.vel.z*=.5:(h.z+=l,f=!0)),c&&(i(h.x,h.y+c,h.z)?this.vel.y*=.5:(h.y+=c,f=!0)),!f)break}}}function Od(s,e=!1){const t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new Ve;let l=0;for(let h=0;h<s.length;++h){const u=s[h];let f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(t){let h=0;const u=[];for(let f=0;f<s.length;++f){const d=s[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=s[f].attributes.position.count}c.setIndex(u)}for(const h in r){const u=Hm(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);const p=Hm(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}return c}function Hm(s){let e,t,n,i=-1,r=0;for(let l=0;l<s.length;++l){const h=s[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}const o=new e(r),a=new Pe(o,t,n);let c=0;for(let l=0;l<s.length;++l){const h=s[l];if(h.isInterleavedBufferAttribute){const u=c/t;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<t;p++){const x=h.getComponent(f,p);a.setComponent(f+u,p,x)}}else o.set(h.array,c);c+=h.count*t}return i!==void 0&&(a.gpuType=i),a}function Gm(s,e){if(e===lg)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===nh||e===od){let t=s.getIndex();if(t===null){const o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=t.count-2,i=[];if(e===nh)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}class zx extends pn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new vT(t)}),this.register(function(t){return new yT(t)}),this.register(function(t){return new CT(t)}),this.register(function(t){return new RT(t)}),this.register(function(t){return new IT(t)}),this.register(function(t){return new MT(t)}),this.register(function(t){return new bT(t)}),this.register(function(t){return new wT(t)}),this.register(function(t){return new ST(t)}),this.register(function(t){return new xT(t)}),this.register(function(t){return new AT(t)}),this.register(function(t){return new _T(t)}),this.register(function(t){return new ET(t)}),this.register(function(t){return new TT(t)}),this.register(function(t){return new mT(t)}),this.register(function(t){return new PT(t)}),this.register(function(t){return new LT(t)})}load(e,t,n,i){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const l=ls.extractUrlBase(e);o=ls.resolveURL(l,this.path)}else o=ls.extractUrlBase(e);this.manager.itemStart(e);const a=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new ii(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r;const o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Ox){try{o[tt.KHR_BINARY_GLTF]=new DT(e)}catch(u){i&&i(u);return}r=JSON.parse(o[tt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new qT(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case tt.KHR_MATERIALS_UNLIT:o[u]=new gT;break;case tt.KHR_DRACO_MESH_COMPRESSION:o[u]=new UT(r,this.dracoLoader);break;case tt.KHR_TEXTURE_TRANSFORM:o[u]=new NT;break;case tt.KHR_MESH_QUANTIZATION:o[u]=new FT;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}}function pT(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}const tt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class mT{constructor(e){this.parser=e,this.name=tt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let l;const h=new pe(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Kt);const u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Pd(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Id(h),l.distance=u;break;case"spot":l=new Rd(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,Di(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}}class gT{constructor(){this.name=tt.KHR_MATERIALS_UNLIT}getMaterialType(){return Yt}extendParams(e,t,n){const i=[];e.color=new pe(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Kt),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Ft))}return Promise.all(i)}}class xT{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class vT{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ie(a,a)}return Promise.all(r)}}class yT{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xn}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class _T{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}}class MT{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new pe(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Kt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Ft)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}}class bT{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}}class wT{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return t.attenuationColor=new pe().setRGB(a[0],a[1],a[2],Kt),Promise.all(r)}}class ST{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xn}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class AT{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return t.specularColor=new pe().setRGB(a[0],a[1],a[2],Kt),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Ft)),Promise.all(r)}}class TT{constructor(e){this.parser=e,this.name=tt.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}}class ET{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}}class CT{constructor(e){this.parser=e,this.name=tt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}}class RT{constructor(e){this.parser=e,this.name=tt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class IT{constructor(e){this.parser=e,this.name=tt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class PT{constructor(e){this.name=tt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){const d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,i.mode,i.filter),d})})}else return null}}class LT{constructor(e){this.name=tt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const l of i.primitives)if(l.mode!==Fn.TRIANGLES&&l.mode!==Fn.TRIANGLE_STRIP&&l.mode!==Fn.TRIANGLE_FAN&&l.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],c={};for(const l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{const h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,d=[];for(const p of u){const x=new Ae,m=new I,g=new yt,_=new I(1,1,1),v=new Dn(p.geometry,p.material,f);for(let y=0;y<f;y++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,y),c.ROTATION&&g.fromBufferAttribute(c.ROTATION,y),c.SCALE&&_.fromBufferAttribute(c.SCALE,y),v.setMatrixAt(y,x.compose(m,g,_));for(const y in c)if(y==="_COLOR_0"){const w=c[y];v.instanceColor=new ni(w.array,w.itemSize,w.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&p.geometry.setAttribute(y,c[y]);rt.prototype.copy.call(v,p),this.parser.assignFinalMaterial(v),d.push(v)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}}const Ox="glTF",Lo=12,Wm={JSON:1313821514,BIN:5130562};class DT{constructor(e){this.name=tt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Lo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Ox)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Lo,r=new DataView(e,Lo);let o=0;for(;o<i;){const a=r.getUint32(o,!0);o+=4;const c=r.getUint32(o,!0);if(o+=4,c===Wm.JSON){const l=new Uint8Array(e,Lo+o,a);this.content=n.decode(l)}else if(c===Wm.BIN){const l=Lo+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class UT{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=tt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(const h in o){const u=zf[h]||h.toLowerCase();a[u]=o[h]}for(const h in e.attributes){const u=zf[h]||h.toLowerCase();if(o[h]!==void 0){const f=n.accessors[e.attributes[h]],d=Yr[f.componentType];l[u]=d.name,c[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){i.decodeDracoFile(h,function(d){for(const p in d.attributes){const x=d.attributes[p],m=c[p];m!==void 0&&(x.normalized=m)}u(d)},a,l,Kt,f)})})}}class NT{constructor(){this.name=tt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class FT{constructor(){this.name=tt.KHR_MESH_QUANTIZATION}}class Bx extends go{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=i-t,u=(n-t)/h,f=u*u,d=f*u,p=e*l,x=p-l,m=-2*d+3*f,g=d-f,_=1-m,v=g-f+u;for(let y=0;y!==a;y++){const w=o[x+y+a],S=o[x+y+c]*h,A=o[p+y+a],T=o[p+y]*h;r[y]=_*w+v*S+m*A+g*T}return r}}const zT=new yt;class OT extends Bx{interpolate_(e,t,n,i){const r=super.interpolate_(e,t,n,i);return zT.fromArray(r).normalize().toArray(r),r}}const Fn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Yr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Xm={9728:zt,9729:bt,9984:_h,9985:Xr,9986:ks,9987:Rn},qm={33071:Cn,33648:to,10497:yi},ju={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},zf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},es={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},BT={CUBICSPLINE:void 0,LINEAR:so,STEP:io},Ju={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function kT(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Wa({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Gn})),s.DefaultMaterial}function Ls(s,e,t){for(const n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Di(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function VT(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,h=e.length;l<h;l++){const u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){const u=e[l];if(n){const f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;o.push(f)}if(i){const f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(f)}if(r){const f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){const h=l[0],u=l[1],f=l[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function HT(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function GT(s){let e;const t=s.extensions&&s.extensions[tt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Qu(t.attributes):e=s.indices+":"+Qu(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Qu(s.targets[n]);return e}function Qu(s){let e="";const t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Of(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function WT(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const XT=new Ae;class qT{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new pT,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new Ed(this.options.manager):this.textureLoader=new xx(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ii(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Ls(r,a,i),Di(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(const c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){const o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){const o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),r=(o,a)=>{const c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(const[l,h]of o.children.entries())r(h,a.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[tt.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,o){n.load(ls.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const o=ju[i.type],a=Yr[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new Pe(l,o,c))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],c=ju[i.type],l=Yr[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0;let x,m;if(d&&d!==u){const g=Math.floor(f/d),_="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+g+":"+i.count;let v=t.cache.get(_);v||(x=new l(a,g*d,i.count*d/h),v=new Ba(x,d/h),t.cache.add(_,v)),m=new _i(v,c,f%d/h,p)}else a===null?x=new l(i.count*c):x=new l(a,f,i.count*c),m=new Pe(x,c,p);if(i.sparse!==void 0){const g=ju.SCALAR,_=Yr[i.sparse.indices.componentType],v=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,w=new _(o[1],v,i.sparse.count*g),S=new l(o[2],y,i.sparse.count*c);a!==null&&(m=new Pe(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let A=0,T=w.length;A<T;A++){const M=w[A];if(m.setX(M,S[A*c]),c>=2&&m.setY(M,S[A*c+1]),c>=3&&m.setZ(M,S[A*c+2]),c>=4&&m.setW(M,S[A*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r];let a=this.textureLoader;if(o.uri){const c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){const i=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const f=(r.samplers||{})[o.sampler]||{};return h.magFilter=Xm[f.magFilter]||bt,h.minFilter=Xm[f.minFilter]||Rn,h.wrapS=qm[f.wrapS]||yi,h.wrapT=qm[f.wrapT]||yi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==zt&&h.minFilter!==bt,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());const o=i.images[e],a=self.URL||self.webkitURL;let c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;const f=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(c).then(function(u){return new Promise(function(f,d){let p=f;t.isImageBitmapLoader===!0&&(p=function(x){const m=new wt(x);m.needsUpdate=!0,f(m)}),t.load(ls.resolveURL(u,r.path),p,void 0,d)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),Di(u,o),u.userData.mimeType=o.mimeType||WT(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[tt.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[tt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const c=r.associations.get(o);o=r.extensions[tt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new Fh,Bt.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new rn,Bt.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Wa}loadMaterial(e){const t=this,n=this.json,i=this.extensions,r=n.materials[e];let o;const a={},c=r.extensions||{},l=[];if(c[tt.KHR_MATERIALS_UNLIT]){const u=i[tt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{const u=r.pbrMetallicRoughness||{};if(a.color=new pe(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){const f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Kt),a.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,Ft)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Wt);const h=r.alphaMode||Ju.OPAQUE;if(h===Ju.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Ju.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Yt&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ie(1,1),r.normalTexture.scale!==void 0)){const u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Yt&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Yt){const u=r.emissiveFactor;a.emissive=new pe().setRGB(u[0],u[1],u[2],Kt)}return r.emissiveTexture!==void 0&&o!==Yt&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Ft)),Promise.all(l).then(function(){const u=new o(a);return r.name&&(u.name=r.name),Di(u,r),t.associations.set(u,{materials:e}),r.extensions&&Ls(i,u,r),u})}createUniqueName(e){const t=at.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[tt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Ym(c,a,t)})}const o=[];for(let a=0,c=e.length;a<c;a++){const l=e[a],h=GT(l),u=i[h];if(u)o.push(u.promise);else{let f;l.extensions&&l.extensions[tt.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=Ym(new Ve,l,t),i[h]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){const h=o[c].material===void 0?kT(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){const l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let d=0,p=h.length;d<p;d++){const x=h[d],m=o[d];let g;const _=l[d];if(m.mode===Fn.TRIANGLES||m.mode===Fn.TRIANGLE_STRIP||m.mode===Fn.TRIANGLE_FAN||m.mode===void 0)g=r.isSkinnedMesh===!0?new md(x,_):new st(x,_),g.isSkinnedMesh===!0&&g.normalizeSkinWeights(),m.mode===Fn.TRIANGLE_STRIP?g.geometry=Gm(g.geometry,od):m.mode===Fn.TRIANGLE_FAN&&(g.geometry=Gm(g.geometry,nh));else if(m.mode===Fn.LINES)g=new ri(x,_);else if(m.mode===Fn.LINE_STRIP)g=new Wi(x,_);else if(m.mode===Fn.LINE_LOOP)g=new gd(x,_);else if(m.mode===Fn.POINTS)g=new zh(x,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&HT(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),Di(g,r),m.extensions&&Ls(i,g,m),t.assignFinalMaterial(g),u.push(g)}for(let d=0,p=u.length;d<p;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&Ls(i,u[0],r),u[0];const f=new di;r.extensions&&Ls(i,f,r),t.associations.set(f,{meshes:e});for(let d=0,p=u.length;d<p;d++)f.add(u[d]);return f})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Nt(oo.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new fo(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Di(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),o=i,a=[],c=[];for(let l=0,h=o.length;l<h;l++){const u=o[l];if(u){a.push(u);const f=new Ae;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new ka(a,c)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,f=i.channels.length;u<f;u++){const d=i.channels[u],p=i.samplers[d.sampler],x=d.target,m=x.node,g=i.parameters!==void 0?i.parameters[p.input]:p.input,_=i.parameters!==void 0?i.parameters[p.output]:p.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",g)),c.push(this.getDependency("accessor",_)),l.push(p),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){const f=u[0],d=u[1],p=u[2],x=u[3],m=u[4],g=[];for(let _=0,v=f.length;_<v;_++){const y=f[_],w=d[_],S=p[_],A=x[_],T=m[_];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();const M=n._createAnimationTracks(y,w,S,A,T);if(M)for(let b=0;b<M.length;b++)g.push(M[b])}return new co(r,void 0,g)})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));const c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){const h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,XT)});for(let d=0,p=u.length;d<p;d++)h.add(u[d]);return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new Nh:l.length>1?h=new di:l.length===1?h=l[0]:h=new rt,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Di(h,r),r.extensions&&Ls(n,h,r),r.matrix!==void 0){const u=new Ae;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,r=new di;n.name&&(r.name=i.createUniqueName(n.name)),Di(r,n),n.extensions&&Ls(t,r,n);const o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);const l=h=>{const u=new Map;for(const[f,d]of i.associations)(f instanceof Bt||f instanceof wt)&&u.set(f,d);return h.traverse(f=>{const d=i.associations.get(f);d!=null&&u.set(f,d)}),u};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){const o=[],a=e.name?e.name:e.uuid,c=[];es[r.path]===es.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(es[r.path]){case es.weights:l=ir;break;case es.rotation:l=sr;break;case es.position:case es.scale:l=rr;break;default:switch(n.itemSize){case 1:l=ir;break;case 2:case 3:default:l=rr;break}break}const h=i.interpolation!==void 0?BT[i.interpolation]:so,u=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){const p=new l(c[f]+"."+es[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),o.push(p)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Of(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof sr?OT:Bx;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function YT(s,e,t){const n=e.attributes,i=new $t;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new I(c[0],c[1],c[2]),new I(l[0],l[1],l[2])),a.normalized){const h=Of(Yr[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const a=new I,c=new I;for(let l=0,h=r.length;l<h;l++){const u=r[l];if(u.POSITION!==void 0){const f=t.json.accessors[u.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){const x=Of(Yr[f.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;const o=new Ot;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Ym(s,e,t){const n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(const o in n){const a=zf[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){const o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return et.workingColorSpace!==Kt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${et.workingColorSpace}" not supported.`),Di(s,e),YT(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?VT(s,e.targets,t):s})}const ui={sedan:{len:4.6,w:1.85,h:1.45},suv:{len:4.8,w:1.95,h:1.75},taxi:{len:4.7,w:1.85,h:1.5,tint:[.2,.65,.85]},van:{len:5.3,w:2,h:2.1},truck:{len:7.6,w:2.4,h:3.2},bus:{len:12,w:2.55,h:3.1,tint:[1,1,1]},pickup:{len:5.6,w:2,h:1.85,shape:"suv"},police:{len:4.9,w:1.9,h:1.5,shape:"sedan",tint:[.93,.95,1]},ambulance:{len:6.4,w:2.3,h:2.8,shape:"van",tint:[1,1,1]},firetruck:{len:9,w:2.5,h:3.2,shape:"truck",tint:[.8,.1,.08]},schoolbus:{len:10.5,w:2.5,h:3,shape:"bus",band:[236,236,236],tint:[1,.74,.1]}},Bf=[[22,[1,1,1]],[14,[.75,.77,.8]],[16,[.5,.52,.55]],[20,[.15,.15,.17]],[8,[.2,.28,.48]],[7,[.72,.16,.14]],[5,[.25,.45,.75]],[3,[.2,.36,.27]],[3,[.82,.76,.62]],[2,[.42,.3,.22]]],$T=Bf.reduce((s,e)=>s+e[0],0);function kx(s,e){if(ui[s].tint)return ui[s].tint;let t=e*(s==="truck"||s==="van"?52:$T);for(const[n,i]of Bf)if((t-=n)<0)return i;return Bf[0][1]}const Ds=[236,236,236],qc=[38,48,60],KT=[24,24,27],ZT=[40,84,152],jT=[150,152,156];function Do(s,e,t,n,i,r){const o=t[0]-e[0],a=t[1]-e[1],c=t[2]-e[2],l=i[0]-e[0],h=i[1]-e[1],u=i[2]-e[2];let f=a*u-c*h,d=c*l-o*u,p=o*h-a*l;const x=Math.hypot(f,d,p)||1;f/=x,d/=x,p/=x;const m=(e[0]+n[0])/2,g=(e[1]+n[1])/2-s.cy,_=(e[2]+n[2])/2-s.cz,v=f*(m-s.cx)+d*g+p*_<0;v&&(f=-f,d=-d,p=-p);const y=s.pos.length/3;s.pos.push(...e,...t,...n,...i);for(let w=0;w<4;w++)s.nor.push(Math.round(f*127),Math.round(d*127),Math.round(p*127)),s.col.push(...r);v?s.idx.push(y,y+2,y+1,y,y+3,y+2):s.idx.push(y,y+1,y+2,y,y+2,y+3)}function an(s,e,t,n,i,r,o,a,c=r,l=o){s.cx=(e+t)/2,s.cy=(n+i)/2,s.cz=(r+o)/2,Do(s,[e,n,r],[t,n,r],[t,i,c],[e,i,c],a),Do(s,[e,n,o],[t,n,o],[t,i,l],[e,i,l],a),Do(s,[e,n,r],[e,n,o],[e,i,l],[e,i,c],a),Do(s,[t,n,r],[t,n,o],[t,i,l],[t,i,c],a),Do(s,[e,i,c],[t,i,c],[t,i,l],[e,i,l],a)}function Yc(s,e,t){for(const n of t)for(const i of[-1,1]){const r=i*(e/2-.11);an(s,r-.13,r+.13,0,.66,n-.33,n+.33,KT)}}function $m(s,e){const{len:t,w:n,h:i,shape:r,band:o}=ui[s],a=r||s,c={pos:[],nor:[],col:[],idx:[],cx:0,cy:0,cz:0},l=-t/2,h=t/2,u=n/2;if(a==="bus")an(c,-u,u,.32,1.25,l,h,o||ZT),an(c,-u+.03,u-.03,1.25,2.3,l+.05,h-.05,qc),an(c,-u,u,2.3,i,l,h,Ds),e&&Yc(c,n,[l+2.2,h-2.6]);else if(a==="truck"){const d=l+t*.27;an(c,-u+.1,u-.1,.45,1.5,l,d,Ds),an(c,-u+.14,u-.14,1.5,2.45,l+.05,d,qc,l+.5,d),an(c,-u,u,.85,i,d+.15,h,Ds),an(c,-u+.3,u-.3,.45,.85,d,h-.2,jT),e&&Yc(c,n,[l+1.1,h-2.4,h-1.3])}else if(a==="van")an(c,-u,u,.3,1.05,l,h,Ds),an(c,-u+.05,u-.05,1.05,i,l+.75,l+2,qc,l+1.35,l+2),an(c,-u,u,1.05,i,l+2,h,Ds),e&&Yc(c,n,[l+.95,h-1.05]);else{const d=a==="suv",p=d?1:.82;an(c,-u,u,.28,p,l,h,Ds);const x=l+t*(d?.26:.3),m=h-t*(d?.06:.16);an(c,-u+.1,u-.1,p,i-.07,x,m,qc,x+.55,m-(d?.2:.5)),an(c,-u+.16,u-.16,i-.07,i,x+.55,m-(d?.2:.5),Ds),s==="taxi"&&e&&an(c,-.3,.3,i,i+.17,-.22,.02,[255,250,225]),e&&Yc(c,n,[l+t*.19,h-t*.2])}const f=new Ve;return f.setAttribute("position",new Pe(new Float32Array(c.pos),3)),f.setAttribute("normal",new Pe(new Int8Array(c.nor),3,!0)),f.setAttribute("aColor",new Pe(new Uint8Array(c.col),3,!0)),f.setIndex(c.idx),f}function JT(){const s=[],e=[],t=[],n=(c,l,h,u,f,d)=>{const p=s.length/3;s.push(c-u,l-f,h,c+u,l-f,h,c+u,l+f,h,c-u,l+f,h);for(let x=0;x<4;x++)e.push(...d);t.push(p,p+1,p+2,p,p+2,p+3)};n(-.33,.6,-.505,.085,.04,[2.1,2,1.7]),n(.33,.6,-.505,.085,.04,[2.1,2,1.7]),n(-.36,.68,.505,.07,.035,[3.2,.2,.1]),n(.36,.68,.505,.07,.035,[3.2,.2,.1]);const i=[[-.52,0],[-.95,.09],[-1.7,.07],[-2.8,.03],[-4,0]],r=[[-1,0],[-.5,.7],[0,1],[.5,.7],[1,0]],o=s.length/3;for(const[c,[l,h]]of i.entries())for(const[u,f]of r)s.push(u*(.75+.38*c),.03,l),e.push(h*f,h*f*.93,h*f*.76);for(let c=0;c+1<i.length;c++)for(let l=0;l+1<r.length;l++){const h=o+c*r.length+l;t.push(h,h+r.length,h+1,h+1,h+r.length,h+r.length+1)}const a=new Ve;return a.setAttribute("position",new Pe(new Float32Array(s),3)),a.setAttribute("aColor",new Pe(new Float32Array(e),3)),a.setIndex(t),a}function QT(s){s.updateMatrixWorld(!0);const e=[];let t=null;if(s.traverse(n=>{if(!n.isMesh)return;let i=n.geometry.clone().applyMatrix4(n.matrixWorld);i.index&&(i=i.toNonIndexed()),i.attributes.normal||i.computeVertexNormals(),i.attributes.uv||i.setAttribute("uv",new Pe(new Float32Array(i.attributes.position.count*2),2));for(const o of Object.keys(i.attributes))["position","normal","uv"].includes(o)||i.deleteAttribute(o);e.push(i);const r=Array.isArray(n.material)?n.material[0]:n.material;!t&&r&&r.map&&(t=r.map)}),!e.length)throw new Error("model has no meshes");return t&&(t.colorSpace=Vn,t.anisotropy=4,t.needsUpdate=!0),{geo:e.length===1?e[0]:Od(e),map:t}}function e2(s,e,t){const{geo:n,map:i}=QT(s);n.computeBoundingBox();const r=n.boundingBox.getSize(new I);r.x>r.z&&n.rotateY(Math.PI/2),t&&n.rotateY(Math.PI),n.computeBoundingBox();const o=n.boundingBox;n.translate(-(o.min.x+o.max.x)/2,-o.min.y,-(o.min.z+o.max.z)/2);const a=o.max.z-o.min.z,c=o.max.x-o.min.x,l=Math.min(e.len/a,e.w*1.06/c),h=Math.min(e.len/(a*l),1.12);return n.scale(l,l,l*h),{geo:n,map:i}}const Pr=250,Km=170,t2=120,n2=1500,$c=640,i2=[1,1,1],aa=new Ae,s2=new Ae,ef=new pe,r2=new Ae().makeScale(0,0,0),o2=new Ae,tf=s=>(aa.makeRotationY(-s.h),s.pitch&&aa.multiply(o2.makeRotationX(s.pitch)),aa.setPosition(s.x,s.y||0,s.z));class a2{constructor(e){this.scene=e,this.material=kn(),this.models={},this.dynamic={};for(const t of Object.keys(ui)){this.models[t]={hi:$m(t,!0),lo:$m(t,!1),material:this.material};const n={};for(const i of["hi","lo"]){const r=new Dn(this.models[t][i],this.material,$c);r.instanceMatrix.setUsage(Jn),r.setColorAt(0,ef.setRGB(1,1,1)),r.instanceColor.setUsage(Jn),r.count=0,r.frustumCulled=!1,e.add(r),n[i]=r}this.dynamic[t]=n}this.lights=new Dn(JT(),DA(),$c*2),this.lights.instanceMatrix.setUsage(Jn),this.lights.count=0,this.lights.frustumCulled=!1,e.add(this.lights),this.chunks=new Map,this.parkedCount=0,this.closeSet=new Set,this.closeList=[],this.tick=0}async loadModels(e=Qh("models/cars/")){let t;try{const r=await Xa(e+"manifest.json");if(!r.ok)return[];t=await r.json()}catch{return[]}const n=new zx,i=[];for(const[r,o]of Object.entries(t))if(ui[r])try{const a=await Uf(n,e+o.file),{geo:c,map:l}=e2(a.scene,ui[r],o.flip);if(!l)throw new Error("model has no colour texture");const h=this.models[r];h.hi=c,h.hiMaterial=Ix(l),h.ownColour=!!ui[r].tint,this.dynamic[r].hi.geometry=c,this.dynamic[r].hi.material=h.hiMaterial,i.push(r)}catch(a){console.warn(`car model "${r}" not used:`,a.message)}return i}buildParked(e){var n;const t=new Map;for(const i of e){const r=Math.floor(i.x/Pr)*4096+Math.floor(i.z/Pr);let o=t.get(r);o||t.set(r,o={x:0,z:0,n:0,types:{},cars:[]}),o.cars.push(i),o.x+=i.x,o.z+=i.z,o.n++}for(const[i,r]of t){r.x/=r.n,r.z/=r.n;const o={};for(const a of r.cars)(o[n=a.type]||(o[n]=[])).push(a);for(const[a,c]of Object.entries(o)){const l=new Dn(this.models[a].lo,this.material,c.length);c.forEach((h,u)=>{l.setMatrixAt(u,tf(h)),l.setColorAt(u,ef.setRGB(h.tint[0],h.tint[1],h.tint[2])),h.slot=u,h.chunk=r}),l.computeBoundingSphere(),l.visible=!1,this.scene.add(l),r.types[a]=l}this.chunks.set(i,r)}this.parkedCount=e.length}updateParked(e){for(const t of this.chunks.values()){const n=Math.hypot(t.x-e.x,e.y,t.z-e.z)<n2;for(const i of Object.values(t.types))i.visible=n}++this.tick%12===0&&this.refreshCloseUps(e)}refreshCloseUps(e){const t=e.y>160?[]:this.parkedNear(e.x,e.z,t2,[]),n=new Set(t);for(const i of this.closeSet)!n.has(i)&&!i.gone&&this._standIn(i,!0);for(const i of t)this.closeSet.has(i)||this._standIn(i,!1);this.closeSet=n,this.closeList=t}_standIn(e,t){const n=e.chunk.types[e.type];n.setMatrixAt(e.slot,t?tf(e):r2),n.instanceMatrix.needsUpdate=!0}parkedNear(e,t,n,i=[]){i.length=0;const r=Math.floor((e-n)/Pr),o=Math.floor((e+n)/Pr),a=Math.floor((t-n)/Pr),c=Math.floor((t+n)/Pr);for(let l=r;l<=o;l++)for(let h=a;h<=c;h++){const u=this.chunks.get(l*4096+h);if(u)for(const f of u.cars)!f.gone&&(f.x-e)**2+(f.z-t)**2<n*n&&i.push(f)}return i}removeParked(e){e.gone=!0,this._standIn(e,!1);const t=this.closeList.indexOf(e);t>=0&&this.closeList.splice(t,1),this.closeSet.delete(e)}drawDynamic(e,t,n){for(const r of Object.values(this.dynamic))r.hi.count=r.lo.count=0;let i=0;for(const r of this.closeList.length?e.concat(this.closeList):e){const a=(r.x-t.x)**2+(r.z-t.z)**2+t.y*t.y<Km*Km,c=this.dynamic[r.type][a?"hi":"lo"];if(c.count>=$c)continue;const l=a&&this.models[r.type].ownColour?i2:r.tint;if(tf(r),c.setMatrixAt(c.count,aa),c.setColorAt(c.count,ef.setRGB(l[0],l[1],l[2])),c.count++,n>.02&&!r.dark&&!this.closeSet.has(r)&&i<$c*2){const h=ui[r.type];this.lights.setMatrixAt(i++,aa.multiply(s2.makeScale(h.w,Math.min(h.h/1.45,1.5),h.len)))}}for(const r of Object.values(this.dynamic))for(const o of[r.hi,r.lo])o.instanceMatrix.needsUpdate=!0,o.instanceColor.needsUpdate=!0;this.lights.count=i,this.lights.visible=i>0,this.lights.instanceMatrix.needsUpdate=!0}}function c2(s,e=[],t=7){const n=Object.fromEntries(e.map(c=>[c,!0]));let i=t>>>0;const r=()=>{i=i+1831565813>>>0;let c=i;return c=Math.imul(c^c>>>15,c|1),c^=c+Math.imul(c^c>>>7,c|61),((c^c>>>14)>>>0)/4294967296},o=[],a={x:0,y:0,z:0,h:0};for(const c of s.edges){if(c.cls===0||c.elevated||c.len<34)continue;const l=c.cls===1?.5:.68;for(const h of[1,-1]){const u=h===1||c.oneway?c.fwd:c.rev,f=(h===1||!c.oneway?1:-1)*(c.w/2-1.12);for(let d=13+r()*3;d<c.len-13;d+=5.9+r()*.9){if(r()>l)continue;s.pose(u,d,f,a);const p=r(),x=p<.44?"sedan":p<.76?"suv":p<.86?"van":p<.92?"taxi":n.pickup?"pickup":"sedan";o.push({x:a.x,y:0,z:a.z,h:a.h+(r()-.5)*.04,type:x,tint:kx(x,r()),dark:!0})}}}return o}const nf=(s,e)=>Math.round(s*10)*100003+Math.round(e*10),oh=150,l2=2.25;class h2{constructor(e){const t=e.filter(o=>o.k===0&&o.c<=2&&o.p.length>=4),n=new Map;for(const o of t)for(let a=0;a<o.p.length;a+=2){const c=nf(o.p[a],o.p[a+1]);n.set(c,(n.get(c)||0)+(a===0||a===o.p.length-2?2:1))}this.nodes=[],this.edges=[],this.cells=new Map;const i=new Map,r=(o,a)=>{const c=nf(o,a);let l=i.get(c);return l||(i.set(c,l={id:this.nodes.length,x:o,z:a,out:[],adj:[],deg:0,phase:-1,until:0}),this.nodes.push(l)),l};for(const o of t){const a=o.p.length/2;let c=0;for(let l=1;l<a;l++)l<a-1&&n.get(nf(o.p[2*l],o.p[2*l+1]))<2||(this._edge(o,c,l,r),c=l)}}_edge(e,t,n,i){const r=n-t+1,o=new Float32Array(r*3),a=new Float32Array(r);let c=!1;for(let m=0;m<r;m++){const g=t+m;o[3*m]=e.p[2*g],o[3*m+1]=e.p[2*g+1],o[3*m+2]=e.y?e.y[g]:0,o[3*m+2]>.3&&(c=!0),m&&(a[m]=a[m-1]+Math.hypot(o[3*m]-o[3*m-3],o[3*m+1]-o[3*m-2]))}const l=a[r-1];if(l<1)return;const h=i(o[0],o[1]),u=i(o[3*r-3],o[3*r-2]),f={id:this.edges.length,pts:o,cum:a,len:l,w:e.w,cls:e.c,lanes:e.l||1,oneway:!!e.o,elevated:c,name:e.n};f.fwd={id:f.id*2,edge:f,forward:!0,from:h,to:u,cars:[]},h.out.push(f.fwd),f.oneway||(f.rev={id:f.id*2+1,edge:f,forward:!1,from:u,to:h,cars:[]},u.out.push(f.rev)),h.adj.push({edge:f,forward:!0,to:u}),u.adj.push({edge:f,forward:!1,to:h}),h.deg++,u.deg++,this.edges.push(f);const d=Math.floor(r/2)*3,p=Math.floor(o[d]/oh)*4096+Math.floor(o[d+1]/oh);let x=this.cells.get(p);x||this.cells.set(p,x=[]),x.push(f)}laneCount(e){return e.oneway?e.lanes:Math.max(1,Math.floor(e.lanes/2))}laneOffset(e,t){const n=e.cls===0?0:l2,i=this.laneCount(e);if(e.oneway){const o=Math.min(3.4,(e.w-2*n)/i);return(t-(i-1)/2)*o}const r=Math.min(3.4,(e.w/2-n)/i);return(t+.5)*r}pose(e,t,n,i){const r=e.edge,o=r.cum,a=r.pts,c=Math.max(0,Math.min(r.len,e.forward?t:r.len-t));let l=1;for(;l<o.length-1&&o[l]<c;)l++;const h=(c-o[l-1])/Math.max(o[l]-o[l-1],1e-6),u=3*(l-1),f=3*l;let d=a[f]-a[u],p=a[f+1]-a[u+1];const x=Math.hypot(d,p)||1;return d/=x,p/=x,e.forward||(d=-d,p=-p),i.x=a[u]+(a[f]-a[u])*h-p*n,i.z=a[u+1]+(a[f+1]-a[u+1])*h+d*n,i.y=a[u+2]+(a[f+2]-a[u+2])*h,i.h=Math.atan2(d,-p),i}}const Zm=[20,11.5,8.5],u2=[["sedan",34],["suv",24],["taxi",22],["van",9],["truck",6],["bus",5]],f2=[["pickup",8]],jm=s=>s-Math.round(s/(2*Math.PI))*2*Math.PI,xn={x:0,y:0,z:0,h:0};class d2{constructor(e,t=[]){this.graph=e,this.cars=[],this.time=0,this.filled=!1,this.mix=u2.concat(f2.filter(n=>t.includes(n[0]))),this.mixTotal=this.mix.reduce((n,i)=>n+i[1],0)}_pickType(){let e=Math.random()*this.mixTotal;for(const[t,n]of this.mix)if((e-=n)<0)return t;return"sedan"}update(e,t,n=[]){this.time+=e;const i=420+Math.min(t.y,500)*.8,r=Math.min(420,Math.round(130*(i/420)**2));for(let o=this.cars.length-1;o>=0;o--){const a=this.cars[o];((a.x-t.x)**2+(a.z-t.z)**2>(i+160)**2||a.done)&&(this._leave(a),this.cars[o]=this.cars[this.cars.length-1],this.cars.pop())}for(let o=this.filled?8:4e3;o>0&&this.cars.length<r;o--)this._spawn(t,i,!this.filled);this.filled=!0;for(const o of this.cars)this._drive(o,e,n)}_leave(e){const t=e.de.cars,n=t.indexOf(e);n>=0&&t.splice(n,1)}_spawn(e,t,n){const i=this.graph,r=Math.random()*Math.PI*2,o=t*(n?Math.sqrt(Math.random()):.62+.38*Math.random()),a=i.cells.get(Math.floor((e.x+Math.cos(r)*o)/oh)*4096+Math.floor((e.z+Math.sin(r)*o)/oh));if(!a)return;const c=a[Math.floor(Math.random()*a.length)];if(c.len<24)return;const l=c.rev&&Math.random()<.5?c.rev:c.fwd,h=Math.floor(Math.random()*i.laneCount(c)),u=9+Math.random()*(c.len-18);for(const p of l.cars)if(p.lane===h&&Math.abs(p.s-u)<14)return;const f=this._pickType(),d={type:f,tint:kx(f,Math.random()),half:ui[f].len/2,de:l,s:u,lane:h,lat:i.laneOffset(c,h),next:null,v:Zm[c.cls]*.7,pace:.82+Math.random()*.3,hit:0,stuck:0,done:!1,x:0,y:0,z:0,h:0};i.pose(l,u,d.lat,xn),d.x=xn.x,d.y=xn.y,d.z=xn.z,d.h=xn.h,l.cars.push(d),this.cars.push(d)}_next(e){const t=e.de.to;let n=t.out.filter(c=>c.edge!==e.de.edge);if(n.length||(n=t.out),!n.length)return null;this.graph.pose(e.de,e.de.edge.len,0,xn);const i=xn.h;let r=0;const o=n.map(c=>{this.graph.pose(c,0,0,xn);const l=Math.abs(jm(xn.h-i))<.6?6:1.4;return r+=l,l});let a=Math.random()*r;for(let c=0;c<n.length;c++)if((a-=o[c])<0)return n[c];return n[0]}_drive(e,t,n){const i=this.graph;if(e.hit>0){e.hit-=t,e.v=0;return}const r=e.de.edge,o=r.len-e.s;let a=1/0;for(const p of e.de.cars)p!==e&&p.lane===e.lane&&p.s>e.s&&(a=Math.min(a,p.s-e.s-p.half-e.half-2.6));if(o<12+e.v*2){e.next||(e.next=this._next(e));const p=e.de.to;if(!e.next)o<2&&(e.done=!0);else{const x=o-5-e.half;p.deg>=3&&o>4.5+e.half&&(p.phase===e.de.id&&this.time<p.until||(this.time>=p.until+1.1?(p.phase=e.de.id,p.until=this.time+5+Math.random()*3):a=Math.min(a,x)));const m=Math.min(e.lane,i.laneCount(e.next.edge)-1);for(const g of e.next.cars)g.lane===m&&g.s<g.half+e.half+4&&(a=Math.min(a,x))}}const c=Math.sin(e.h),l=Math.cos(e.h);for(const p of n){if(Math.abs((p.y||0)-e.y)>3)continue;const x=p.x-e.x,m=p.z-e.z,g=x*c-m*l,_=x*l+m*c;g>0&&g<16&&Math.abs(_)<2.1&&(a=Math.min(a,g-e.half-4.5))}const h=Zm[r.cls]*e.pace,u=a===1/0?h:Math.max(0,Math.min(h,a*.9));e.v+=Math.max(-10*t,Math.min(3.2*t,u-e.v)),a<=.1&&(e.v=0),e.stuck=e.v<.2?e.stuck+t:0,e.stuck>40&&(e.done=!0),e.s+=e.v*t,e.s>=r.len&&e.next&&(this._leave(e),e.s-=r.len,e.de=e.next,e.next=null,e.lane=Math.min(e.lane,i.laneCount(e.de.edge)-1),e.de.cars.push(e));const f=i.laneOffset(e.de.edge,e.lane);e.lat+=(f-e.lat)*Math.min(1,t*2),i.pose(e.de,e.s,e.lat,xn);const d=1-Math.exp(-t*7);e.x+=(xn.x-e.x)*d,e.z+=(xn.z-e.z)*d,e.y+=(xn.y-e.y)*d,e.h+=jm(xn.h-e.h)*(1-Math.exp(-t*5))}}const p2=2.7,m2=40,g2=62,x2=11;class ah{constructor(e,t,n,i,r){const o=ui[e];this.type=e,this.tint=t,this.len=o.len,this.radius=o.w/2+.15,this.x=n,this.y=0,this.z=i,this.h=r,this.vx=0,this.vz=0,this.vy=0,this.pitch=0,this.steer=0,this.speed=0,this.impact=0,this.dark=!0}update(e,t,n,i,r,o){const a=Math.sin(this.h),c=Math.cos(this.h);let l=this.vx*a-this.vz*c,h=this.vx*c+this.vz*a;const u=t.boost?g2:m2;t.f>0?l+=(l<0?24:(t.boost?15:10)*Math.max(0,1-l/u))*e:t.f<0?l-=(l>.5?26:7*Math.max(0,1+l/x2))*e:l-=Math.sign(l)*Math.min(Math.abs(l),1.6*e),l-=l*.12*e,t.handbrake&&(l-=Math.sign(l)*Math.min(Math.abs(l),13*e)),h*=Math.exp(-(t.handbrake?2:9)*e);const f=.6/(1+Math.abs(l)/13);this.steer+=(t.r*f-this.steer)*(1-Math.exp(-e*9)),this.h+=l*Math.tan(this.steer)/p2*(t.handbrake?1.3:1)*e,this.vx=a*l+c*h,this.vz=-c*l+a*h,this.speed=l,this.impact=0;const d=this.x+this.vx*e,p=this.z+this.vz*e;this._blocked(n,this.x,this.z)||!this._blocked(n,d,p)?(this.x=d,this.z=p):(this.impact=Math.hypot(this.vx,this.vz),this._blocked(n,d,this.z)?this._blocked(n,this.x,p)?(this.vx*=-.3,this.vz*=-.3):(this.z=p,this.vz*=.75,this.vx*=-.2):(this.x=d,this.vx*=.75,this.vz*=-.2));const x=Math.sin(this.h),m=Math.cos(this.h);for(const M of i)if(!(Math.abs((M.y||0)-this.y)>2.2))for(const b of[this.len*.27,-this.len*.27]){const C=this.x+x*b,U=this.z-m*b,D=C-M.x,F=U-M.z,O=Math.hypot(D,F),z=this.radius+M.r;if(O>=z||O<1e-4)continue;const B=D/O,N=F/O;this.x+=B*(z-O),this.z+=N*(z-O);const W=this.vx*B+this.vz*N;W<0&&(this.impact=Math.max(this.impact,-W),this.vx-=B*W*1.2,this.vz-=N*W*1.2,this.vx*=.85,this.vz*=.85,M.car&&-W>1.5&&(M.car.hit=2.5),!M.car&&-W>1.2&&(M.shove={vx:B*W*.75,vz:N*W*.75}))}this.x=Math.max(r.x0-200,Math.min(r.x1+200,this.x)),this.z=Math.max(r.z0-200,Math.min(r.z1+200,this.z));const g=(M,b)=>Math.max(0,o?o.heightAt(M,b,this.y,1.3):0),_=g(this.x,this.z);this.y>_+.03?(this.vy-=28*e,this.y+=this.vy*e,this.y<=_&&(this.vy<-7&&(this.impact=Math.max(this.impact,-this.vy)),this.y=_,this.vy=0)):(this.y=_,this.vy=0);const v=Math.sin(this.h),y=Math.cos(this.h),w=this.len*.3,S=g(this.x+v*w,this.z-y*w),A=g(this.x-v*w,this.z+y*w),T=this.y>_+.3?0:Math.atan2(S-A,w*2);this.pitch+=(T-this.pitch)*Math.min(1,e*8)}_blocked(e,t,n){const i=Math.sin(this.h),r=Math.cos(this.h);for(const o of[-this.len*.3,0,this.len*.3])if(e.hit(t+i*o,n-r*o,this.y+.3,this.y+1.5,this.radius))return!0;return!1}}const Dt=.4,Kc=400,v2={water:"#1b3c58",pier:"#3d434c",plaza:"#363c45"};class y2{constructor(e,t,n){this.city=e,this.graph=t,this.dest=null,this.route=null,this.routeAge=9,this.arrived=0,this.searching=!1,this.onOpen=()=>{},this.onClose=()=>{},this.canvas=document.getElementById("minimap");const i=Math.round(this.canvas.clientWidth*Math.min(window.devicePixelRatio||1,2))||380;this.canvas.width=this.canvas.height=i,this.ctx=this.canvas.getContext("2d"),this.frame=0,this._drawCityMap(),this._makeBeacon(n),this._wireSearch()}_drawCityMap(){const e=this.city.meta.bounds;this.x0=e.x0-Kc,this.z0=e.z0-Kc;const t=document.createElement("canvas");t.width=Math.ceil((e.x1-e.x0+2*Kc)*Dt),t.height=Math.ceil((e.z1-e.z0+2*Kc)*Dt);const n=t.getContext("2d");n.fillStyle="#2a2f37",n.fillRect(0,0,t.width,t.height);const i=o=>{n.moveTo((o[0]-this.x0)*Dt,(o[1]-this.z0)*Dt);for(let a=2;a<o.length;a+=2)n.lineTo((o[a]-this.x0)*Dt,(o[a+1]-this.z0)*Dt);n.closePath()},r=(o,a)=>{if(n.beginPath(),i(o),a)for(const c of a)i(c);n.fill("evenodd")};for(const o of this.city.areas)n.fillStyle=v2[o.k]||"#2b5236",r(o.p,o.o);n.fillStyle="#434b58";for(const o of this.city.buildings)o.m||r(o.p,o.o);n.lineCap=n.lineJoin="round";for(const o of[1,0]){n.strokeStyle=o?"rgba(170, 178, 190, 0.25)":"#a3adbd";for(const a of this.city.roads)if(!(a.k===0==!!o||a.k===2)){n.lineWidth=o?.7:Math.max(1.2,a.w*Dt*.75),n.beginPath(),n.moveTo((a.p[0]-this.x0)*Dt,(a.p[1]-this.z0)*Dt);for(let c=2;c<a.p.length;c+=2)n.lineTo((a.p[c]-this.x0)*Dt,(a.p[c+1]-this.z0)*Dt);n.stroke()}}this.map=t}_makeBeacon(e){const t=new wi(7,7,900,20,1,!0);t.translate(0,450,0);const n=new _t({uniforms:{uTime:Ge.uTime},transparent:!0,depthWrite:!1,side:Wt,blending:vi,vertexShader:`
        varying float vH;
        void main() {
          vH = position.y / 900.0;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }`,fragmentShader:`
        uniform float uTime;
        varying float vH;
        void main() {
          float pulse = 0.75 + 0.25 * sin(uTime * 3.0 - vH * 30.0);
          float a = (0.12 + 0.5 * pow(1.0 - vH, 2.0)) * pulse;
          gl_FragColor = vec4(vec3(1.0, 0.8, 0.3) * a, 1.0);
        }`});this.beacon=new st(t,n),this.beacon.visible=!1,this.beacon.frustumCulled=!1,e.add(this.beacon)}find(e){const t=e.trim().toLowerCase();if(!t)return[];const n=[];for(const i of this.city.places){const r=(i.n+" "+(i.en||"")).toLowerCase();let o=0;r.startsWith(t)?o=100:r.includes(t)&&(o=50),i.zh&&i.zh.includes(e.trim())&&(o=Math.max(o,i.zh.startsWith(e.trim())?100:60)),o&&n.push({p:i,score:o+(i.star||i.zh?45:0)+Math.min(i.h||0,450)/12-r.length*.15})}return n.sort((i,r)=>r.score-i.score),n.slice(0,8).map(i=>i.p)}_wireSearch(){this.box=document.getElementById("search");const e=this.input=document.getElementById("search-input"),t=this.list=document.getElementById("search-results");let n=[],i=0;const r=()=>{t.innerHTML="",n.forEach((o,a)=>{const c=document.createElement("li");a===i&&(c.className="on");const l=document.createElement("b");l.textContent=o.zh&&o.zh!==o.n?`${o.zh}  ${o.n}`:o.n;const h=document.createElement("span");h.textContent=o.h?`${Math.round(o.h)} m`:"",c.append(l,h),c.addEventListener("mousedown",u=>{u.preventDefault(),this.closeSearch(o)}),t.append(c)}),!n.length&&e.value.trim()&&(t.innerHTML='<li class="none">暂未找到这个地点。试试“平安”“市民中心”或“莲花山”。</li>')};e.addEventListener("input",()=>{n=this.find(e.value),i=0,r()}),e.addEventListener("keydown",o=>{o.stopPropagation(),o.key==="Escape"?this.closeSearch(null):o.key==="Enter"?this.closeSearch(n[i]||null):(o.key==="ArrowDown"||o.key==="ArrowUp")&&(o.preventDefault(),i=(i+(o.key==="ArrowDown"?1:-1)+n.length)%Math.max(n.length,1),r())}),e.addEventListener("keyup",o=>o.stopPropagation()),this._resetSearch=()=>{n=[],i=0,e.value="",r()}}openSearch(){this.searching||(this.searching=!0,this.onOpen(),this._resetSearch(),this.box.classList.add("show"),setTimeout(()=>this.input.focus(),0))}closeSearch(e){this.searching&&(this.searching=!1,this.box.classList.remove("show"),this.input.blur(),e&&this.setDestination(e),this.onClose())}setDestination(e){this.dest=e,this.route=null,this.routeAge=9,this.arrived=0,this.beacon.visible=!!e,e&&this.beacon.position.set(e.x,0,e.z)}_nearestNode(e,t){let n=null,i=1/0;for(const r of this.graph.nodes){const o=(r.x-e)**2+(r.z-t)**2;o<i&&(i=o,n=r)}return n}_route(e,t,n){const i=this.graph.nodes,r=i.length,o=this._nearestNode(e.x,e.z),a=this._nearestNode(t.x,t.z);if(!o||!a)return null;const c=new Float32Array(r).fill(1/0),l=new Uint8Array(r),h=new Array(r),u=new Int32Array(r).fill(-1);for(c[o.id]=0;;){let p=-1,x=1/0;for(let m=0;m<r;m++)!l[m]&&c[m]<x&&(x=c[m],p=m);if(p<0||p===a.id)break;l[p]=1;for(const m of n?i[p].out:i[p].adj){const g=m.to.id,_=x+m.edge.len;_<c[g]&&(c[g]=_,u[g]=p,h[g]=m)}}if(c[a.id]===1/0)return null;const f=[];for(let p=a.id;p!==o.id;p=u[p])f.push(h[p]);f.reverse();const d=[e.x,e.z];for(const p of f){const x=p.edge.pts,m=x.length/3;for(let g=0;g<m;g++){const _=p.forward?g:m-1-g;d.push(x[3*_],x[3*_+1])}}return d.push(t.x,t.z),{pts:d,length:c[a.id]}}update(e,t,n,i,r,o){if(this.dest){const a=Math.hypot(this.dest.x-t.x,this.dest.z-t.z);this.routeAge+=e,this.routeAge>2.5&&(this.routeAge=0,this.route=this._route(t,this.dest,r));const c=this.dest.zh||this.dest.n;o.row.hidden=!1,o.text.textContent=`${c} · ${a>=1e3?(a/1e3).toFixed(1)+" km":Math.round(a)+" m"}`,a<45&&(this.arrived=4,this.arrivedName=c,this.setDestination(null))}else this.arrived>0?(this.arrived-=e,o.row.hidden=!1,o.text.textContent=`已到达 ${this.arrivedName}`):o.row.hidden=!0;++this.frame%2===0&&this._drawMinimap(t,n,i)}_drawMinimap(e,t,n){const i=this.ctx,r=this.canvas.width,o=r/2,a=o-3,c=Math.min(1300,230+n*1.3),l=a/(c*Dt);if(i.clearRect(0,0,r,r),i.save(),i.beginPath(),i.arc(o,o,a,0,Math.PI*2),i.clip(),i.fillStyle="#2a2f37",i.fillRect(0,0,r,r),i.translate(o,o),i.rotate(-t),i.scale(l,l),i.drawImage(this.map,-(e.x-this.x0)*Dt,-(e.z-this.z0)*Dt),this.route){const f=this.route.pts;i.beginPath(),i.moveTo((f[0]-e.x)*Dt,(f[1]-e.z)*Dt);for(let d=2;d<f.length;d+=2)i.lineTo((f[d]-e.x)*Dt,(f[d+1]-e.z)*Dt);i.strokeStyle="#ffd76a",i.lineWidth=r/60/l,i.lineJoin=i.lineCap="round",i.stroke()}i.restore();const h=Math.cos(-t),u=Math.sin(-t);if(this.dest){const f=(this.dest.x-e.x)*Dt*l,d=(this.dest.z-e.z)*Dt*l;let p=f*h-d*u,x=f*u+d*h;const m=Math.hypot(p,x),g=a-r*.045;m>g&&(p*=g/m,x*=g/m),i.beginPath(),i.arc(o+p,o+x,r*.035,0,Math.PI*2),i.fillStyle="#ffd76a",i.fill(),i.lineWidth=r*.012,i.strokeStyle="#1a1f27",i.stroke()}i.font=`700 ${Math.round(r*.075)}px -apple-system, sans-serif`,i.textAlign="center",i.textBaseline="middle",i.fillStyle="#ff7a6a",i.fillText("N",o+u*(a-r*.07),o-h*(a-r*.07)),i.beginPath(),i.moveTo(o,o-r*.06),i.lineTo(o+r*.04,o+r*.045),i.lineTo(o,o+r*.022),i.lineTo(o-r*.04,o+r*.045),i.closePath(),i.fillStyle="#fff",i.fill(),i.lineWidth=r*.01,i.strokeStyle="#1a1f27",i.stroke(),i.beginPath(),i.arc(o,o,a,0,Math.PI*2),i.lineWidth=r*.014,i.strokeStyle="rgba(255, 255, 255, 0.35)",i.stroke()}}const cs=[{id:"plane",share:.3,height:12,width:.47,start:.29,habit:.05,curve:1.08,lean:.044,trunk:1,colour:[.37,.49,.235]},{id:"locust",share:.25,height:10,width:.43,start:.32,habit:.15,curve:1.38,lean:.06,trunk:.74,colour:[.4,.52,.255]},{id:"oak",share:.2,height:11,width:.52,start:.24,habit:-.045,curve:1.65,lean:.06,trunk:1.15,colour:[.32,.45,.205]},{id:"ginkgo",share:.12,height:9.5,width:.31,start:.25,habit:.2,curve:.8,lean:.023,trunk:.77,colour:[.45,.54,.255]},{id:"elm",share:.13,height:13,width:.49,start:.33,habit:-.02,curve:.61,lean:.048,trunk:.93,colour:[.34,.48,.23]}],Zc=8,Lr=4,Jm=128,_2=4,ch=.52,Vx=.75;function M2(s){return()=>{s=s+1831565813|0;let e=Math.imul(s^s>>>15,s|1);return e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}const ca=(s,e,t)=>new I(s,e,t),qo=ca(0,1,0),pl=Math.PI*2;function Qm(){const s=[],e=[],t=[],n=[],i=[],r=[];return{get count(){return s.length/3},vertex(o,a,c,l,h,u,f,d){s.push(o.x,o.y,o.z),e.push(a.x,a.y,a.z),t.push(c,l),n.push(h,u,f),i.push(d.x,d.y,d.z)},index:r,geometry(){const o=new Ve;return o.setAttribute("position",new Ce(s,3)),o.setAttribute("normal",new Ce(e,3)),o.setAttribute("uv",new Ce(t,2)),o.setAttribute("aSurface",new Ce(n,3)),o.setAttribute("aAnchor",new Ce(i,3)),o.setIndex(r),o}}}function sf(s,e,t,n,i,r){const o=s.count;let a=0;for(let c=0;c<e.length;c++){const l=e[c],h=e[Math.min(c+1,e.length-1)].clone().sub(e[Math.max(0,c-1)]).normalize(),u=ca(0,0,1).cross(h).normalize(),f=h.clone().cross(u);c&&(a+=l.distanceTo(e[c-1]));for(let d=0;d<=n;d++){const p=d/n*pl,x=u.clone().multiplyScalar(Math.cos(p)).addScaledVector(f,Math.sin(p)),m=t[c]*(1+.1*Math.sin(p*3+c*.72));if(s.vertex(l.clone().addScaledVector(x,m),x,d/n,a*.68,-1,i,.36*(l.y/r)**2,l),c&&d){const g=o+c*(n+1)+d,_=g-n-1;s.index.push(_-1,_,g-1,_,g,g-1)}}}}function e0(s,e,t,n,i,r,o,a,c,l){const h=t.clone().normalize(),u=h.clone().cross(qo).normalize().applyAxisAngle(h,c).multiplyScalar(i);h.multiplyScalar(i*r);const f=e.clone().sub(n).normalize(),d=s.count;for(const[p,x]of[[-1,-1],[1,-1],[1,1],[-1,1]]){const m=e.clone().addScaledVector(u,p).addScaledVector(h,x),g=f.clone().addScaledVector(u,p*.25).addScaledVector(h,x*.28).normalize();s.vertex(m,g,(p+1)/2,(x+1)/2,o,a,(.48+.16*(x+1))*(e.y/l)**2,e)}s.index.push(d,d+1,d+2,d,d+2,d+3)}function b2(s){const e=cs[s],t=M2(23072+s*281),n=e.height,i=n*e.width,r=Qm(),o=Qm(),a=d=>ca(n*e.lean*(Math.sin(d*4.5)+d*d),n*d,n*e.lean*(Math.cos(d*5.1)-1)),c=a(.56),l=[0,.028,.13,e.start,.47,.63,.79,.91].map(a),h=[.032,.025,.021,.017,.013,.008,.004,.001].map(d=>d*n*e.trunk);sf(r,l,h,8,.86,n);const u=[13,13,13,16,12][s],f=t()*pl;for(let d=0;d<u;d++){const p=d/(u-1),x=f+d*2.39996+(t()-.5)*.9,m=ca(Math.cos(x),0,Math.sin(x)),g=ca(-m.z,0,m.x),_=e.start+Math.pow(p,s===4?1.9:1.2)*(.7-e.start)+(t()-.5)*.06,v=a(_),y=Math.pow(Math.sin(Math.PI*(.36+p*.6)),s===3?1.15:.76),w=i*y*(.56+t()*.42),S=n*(.18+e.habit*.42+p*.075+t()*.08),A=(t()-.5)*w*.75,T=(t()-.5)*S*.66,M=C=>v.clone().addScaledVector(m,w*C).addScaledVector(g,A*Math.sin(C*4.4)*C).addScaledVector(qo,S*Math.pow(C,e.curve)+T*Math.sin(C*Math.PI)),b=n*(.011-.006*p)*(.66+.7*t())*e.trunk;sf(r,[v,M(.41),M(.73),M(1)],[b,b*.67,b*.37,b*.045],5,.77+t()*.22,n);for(let C=0;C<5;C++){const U=.4+C*.138,D=M(U),F=C%2?1:-1,O=n*(.086+t()*.061)*(1-.28*p),z=m.clone().multiplyScalar(.27+t()*.44).addScaledVector(g,F*(.42+t()*.6)).addScaledVector(qo,.32+t()*.59).normalize(),B=D.clone().addScaledVector(z,O);B.y=Math.min(B.y,n*(.88+t()*.065)),sf(o,[D,B],[b*.39,.007],3,.82,n);for(let W=0;W<3;W++){const K=D.clone().lerp(B,.41+.29*W);K.addScaledVector(g,(t()-.5)*n*.11),K.y+=(t()-.54)*n*.105,K.addScaledVector(m,(t()-.45)*n*.09);const Q=z.clone().addScaledVector(g,t()-.5).addScaledVector(qo,(t()-.65)*1.4),le=n*(.071+t()*.035)*(s===1?.9:1),ge=(.76+t()*.33)*(.91+.09*U);e0(r,K,Q,c,le,.76+t()*.22,Math.floor(t()*4),ge,t()*pl,n)}const N=D.clone().addScaledVector(z,.46*O).addScaledVector(qo,-n*.035);e0(o,N,z,c,n*(.04+t()*.02),.9,Math.floor(t()*4),.75+t()*.16,t()*pl,n)}}return{core:r.geometry(),detail:o.geometry()}}const lh=[42,69],Hx=[15,29],Gx=[3150,3550],w2=s=>Math.max(.65,Math.sqrt(s/11)),Ut=s=>Number.isInteger(s)?s+".0":String(s),t0=`
  attribute vec4 aPlace; // x, z, size, yaw (radians)
  attribute vec4 aTone; // brightness, yellow, seed, species
  uniform vec3 uPalette[${cs.length}];
  uniform float uHeight[${cs.length}];
  vec3 rotateY(vec3 p, vec2 turn) {
    return vec3(turn.x * p.x + turn.y * p.z, p.y, turn.x * p.z - turn.y * p.x);
  }
  vec3 treeTint(int kind) {
    return uPalette[kind] * aTone.x * vec3(1.0 + aTone.y * 0.20, 1.0 + aTone.y * 0.05, 1.0 - aTone.y * 0.32);
  }
  float lod(float d, float h, vec2 range) {
    return smoothstep(range.x, range.y, d / max(0.65, sqrt(h / 11.0)));
  }
`,n0=`
  vec3 foliage(vec3 base, vec3 n, float shadow, vec3 wp) {
    float incidence = dot(n, uSunDir);
    vec3 ambient = mix(uGndCol, uSkyCol, 0.5 + 0.5 * n.y);
    // Thin leaves transmit some sunlight at grazing and back-facing angles.
    vec3 transmission = uSunCol * vec3(0.64, 0.77, 0.36) * (0.12 + 0.26 * max(0.0, -incidence));
    // (street lamps at night reach the leaves from below and beside, whichever way they face)
    return base * (ambient + uSunCol * max(0.0, incidence) * shadow + transmission * (0.57 + 0.43 * shadow) + streetLight(wp, vec3(0.0, 0.3, 0.0)));
  }
  float coverage(float a) {
    return clamp((a - 0.38) / max(fwidth(a), 0.06) + 0.5, 0.0, 1.0);
  }
  vec3 bark(float shade) { return vec3(0.35, 0.305, 0.241) * shade; }

`,rf=`
  // The shared map already does a bilinear depth comparison in hardware. One tap is enough
  // at leaf scale; the full shared PCF remains on the larger bark surfaces.
  float leafShadow(vec3 world, vec3 n) {
    if (uShadowInfo.w <= 0.0) return 1.0;
    float radius = uShadowInfo.z;
    vec3 sc = (uShadowMatrix * vec4(world + n * (0.6 * radius / 700.0), 1.0)).xyz;
    if (any(lessThan(sc, vec3(0.0))) || any(greaterThan(sc, vec3(1.0)))) return 1.0;
    float lit = texture(uShadowMap, vec3(sc.xy, sc.z - 0.7 / (2.0 * radius + 450.0)));
    float edge = smoothstep(0.8, 1.0, distance(world.xz, uShadowInfo.xy) / radius);
    return 1.0 - (1.0 - lit) * uShadowInfo.w * (1.0 - edge);
  }
`;function of(s,e){const t=Ix(e,0),n=t.fragmentShader.split("uniform sampler2D uMap;")[0];if(t.uniforms.uPalette={value:cs.map(r=>new I(...r.colour))},t.uniforms.uHeight={value:cs.map(r=>r.height)},t.side=Wt,t.alphaToCoverage=!0,t.name="Trees "+s,s==="impostor")return t.side=Gn,t.vertexShader=`
      ${t0}
      uniform highp sampler2DShadow uShadowMap;
      uniform mat4 uShadowMatrix;
      uniform vec4 uShadowInfo;
      ${rf}
      varying vec3 vPlane;
      varying vec2 vUv, vTopUv;
      flat varying vec3 vTint;
      flat varying float vTopShadow;
      flat varying vec2 vTurn, vBlend;
      flat varying vec4 vCells;
      flat varying float vFade, vFar, vTop, vTopRow, vDistance;
      void main() {
        int kind = int(aTone.w);
        float h = uHeight[kind] * aPlace.z;
        vec3 origin = (modelMatrix * vec4(aPlace.x, h * ${Ut(ch)}, aPlace.y, 1.0)).xyz;
        vec3 eye = cameraPosition - origin;
        float d = length(eye);
        vFade = lod(d, h, vec2(${lh.map(Ut)}));
        vFar = smoothstep(${Gx.map(Ut)}, d);
        if (vFade <= 0.0 || vFar >= 1.0) {
          gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
          return;
        }
        vec3 view = eye / d;
        float horizontal = length(view.xz);
        vec3 right = horizontal > 0.00002 ? vec3(view.z, 0.0, -view.x) / horizontal : vec3(1.0, 0.0, 0.0);
        float angle = (horizontal > 0.00002 ? atan(view.x, view.z + 0.000001) : 0.0) - aPlace.w;
        vec2 viewIndex = vec2(mod(angle * ${Ut(Zc/(2*Math.PI))}, ${Ut(Zc)}),
          clamp(asin(view.y) * ${Ut((Lr-1)*2/Math.PI)}, 0.0, ${Ut(Lr-1)}));
        vec2 cell = floor(viewIndex);
        float row = aTone.w * ${Ut(Lr)};
        vCells = vec4(cell.x, mod(cell.x + 1.0, ${Ut(Zc)}),
          row + cell.y, row + min(cell.y + 1.0, ${Ut(Lr-1)}));
        vBlend = fract(viewIndex);
        vTurn = vec2(cos(aPlace.w), sin(aPlace.w));
        vTint = treeTint(kind);
        // A crown only a few pixels wide can use the tilted overhead projection from lower
        // angles. The richer side projections stay in the low flyover range.
        float small = smoothstep(165.0, 465.0, d);
        vTop = smoothstep(mix(0.80, 0.57, small), mix(0.91, 0.72, small), view.y);
        vTopRow = row + ${Ut(Lr-1)};
        vDistance = d;
        vTopShadow = vTop > 0.0
          ? leafShadow(origin + vec3(0.0, h * 0.31, 0.0), vec3(0.0, 1.0, 0.0)) : 1.0;
        // The vertical view needs only the crown footprint. The silhouette near the horizon
        // includes the trunk and needs the whole tile.
        vec2 p = position.xy * mix(1.0, 0.86, vTop);
        if (kind == 3) p *= mix(1.0, 0.79, vTop);
        float c = cos(angle), s = sin(angle);
        vTopUv = mat2(c, s, -s, c) * p;
        p.y *= mix(1.0, view.y, vTop);
        vUv = p;
        vPlane = origin + (right * p.x + cross(view, right) * p.y) * (h * ${Ut(Vx)});
        gl_Position = projectionMatrix * viewMatrix * vec4(vPlane, 1.0);
      }`,t.fragmentShader=n+n0+rf+`
      uniform sampler2D uMap;
      varying vec3 vPlane;
      varying vec2 vUv, vTopUv;
      flat varying vec3 vTint;
      flat varying float vTopShadow;
      flat varying vec2 vTurn, vBlend;
      flat varying vec4 vCells;
      flat varying float vFade, vFar, vTop, vTopRow, vDistance;
      const vec2 atlasSize = vec2(${Ut(Zc)}, ${Ut(Lr*cs.length)});
      vec4 viewAt(vec2 cell, vec2 uv, vec2 dx, vec2 dy) {
        vec2 p = clamp(uv, vec2(${Ut(.5/Jm)}), vec2(${Ut(1-.5/Jm)}));
        return textureGrad(uMap, (cell + p) / atlasSize, dx, dy);
      }
      vec3 unpack(vec2 oct) {
        oct = oct * 2.0 - 1.0;
        vec3 n = vec3(oct, 1.0 - abs(oct.x) - abs(oct.y));
        n.xy += mix(vec2(clamp(-n.z, 0.0, 1.0)), -vec2(clamp(-n.z, 0.0, 1.0)), step(0.0, n.xy));
        return n;
      }
      // Weight by coverage when blending so a transparent neighbouring view contributes no colour.
      vec4 combine(vec4 a, vec4 b, float t) {
        float alpha = mix(a.a, b.a, t);
        return vec4(mix(a.rgb * a.a, b.rgb * b.a, t) / max(alpha, 0.001), alpha);
      }
      void main() {
        vec2 uv = vUv * vec2(0.5, -0.5) + 0.5;
        vec2 topUv = vTopUv * vec2(0.5, -0.5) + 0.5;
        // Mip selection follows the projection rather than the locations of tiles in the atlas.
        vec2 dx = dFdx(uv) / atlasSize, dy = dFdy(uv) / atlasSize;
        vec2 topDx = dFdx(topUv) / atlasSize, topDy = dFdy(topUv) / atlasSize;
        vec4 sampleView;
        if (vTop >= 1.0) {
          // One vertical projection, rotated with the tree. No azimuth switches near the zenith.
          sampleView = viewAt(vec2(0.0, vTopRow), topUv, topDx, topDy);
        } else {
          vec4 a = viewAt(vCells.xz, uv, dx, dy), b = viewAt(vCells.yz, uv, dx, dy);
          sampleView = combine(a, b, vBlend.x);
          if (vBlend.y > 0.0001) {
            vec4 c = viewAt(vCells.xw, uv, dx, dy), d = viewAt(vCells.yw, uv, dx, dy);
            sampleView = combine(sampleView, combine(c, d, vBlend.x), vBlend.y);
          }
          if (vTop > 0.0)
            sampleView = combine(sampleView, viewAt(vec2(0.0, vTopRow), topUv, topDx, topDy), vTop);
        }
        // Overlap the coverage ramps so the silhouette stays filled through the handoff.
        float alpha = coverage(sampleView.a) * min(1.0, 1.75 * vFade) * (1.0 - vFar);
        if (alpha < 0.025) discard;
        vec3 n = normalize(unpack(sampleView.gb));
        n.xz = vec2(vTurn.x * n.x + vTurn.y * n.z, vTurn.x * n.z - vTurn.y * n.x);
        float shadow = vTopShadow;
        if (vTop < 1.0) shadow = mix(leafShadow(vPlane + n * 1.5, n), shadow, vTop);
        float tone = sampleView.r;
        vec3 lit = tone < 0.275 ? bark(tone * 255.0 / 43.0) * lambert(n, vPlane) :
          foliage(vTint * (tone * 255.0 / 143.0), n, shadow, vPlane);
        gl_FragColor = vec4(applyFog(lit, vDistance), alpha);
      }`,t;const i=s==="core"?lh:Hx;return t.vertexShader=`
    ${t0}
    uniform float uTime;
    uniform highp sampler2DShadow uShadowMap;
    uniform mat4 uShadowMatrix;
    uniform vec4 uShadowInfo;
    ${rf}
    attribute vec3 aSurface, aAnchor;
    varying vec3 vWorld, vNormal, vSurface;
    varying float vLeafShadow;
    varying vec2 vUv;
    flat varying vec3 vTint;
    flat varying float vLod, vKind;
    void main() {
      int kind = int(aTone.w);
      float h = uHeight[kind] * aPlace.z;
      vec3 origin = (modelMatrix * vec4(aPlace.x, 0.0, aPlace.y, 1.0)).xyz;
      float d = distance(cameraPosition, origin + vec3(0.0, h * ${Ut(ch)}, 0.0));
      vLod = lod(d, h, vec2(${i.map(Ut)}));
      if (vLod >= 1.0) {
        gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
        return;
      }
      vec2 turn = vec2(cos(aPlace.w), sin(aPlace.w));
      vec3 p = rotateY(position, turn) * aPlace.z;
      vec3 root = rotateY(aAnchor, turn) * aPlace.z;
      float gust = sin(uTime * 1.6 + dot(origin.xz + root.xz, vec2(0.125, 0.084)));
      float flutter = sin(uTime * 3.2 + aTone.z * 8.0 + dot(aAnchor, vec3(1.7, 0.8, -2.2)));
      p.xz += vec2(gust * 0.25 + flutter * 0.07, gust * 0.14 + flutter * 0.047) * aSurface.z * aPlace.z;
      vWorld = origin + p;
      vNormal = rotateY(normal, turn);
      vLeafShadow = aSurface.x >= 0.0 ? leafShadow(origin + root, vNormal) : 1.0;
      vSurface = aSurface;
      vTint = treeTint(kind);
      vKind = aTone.w;
      vUv = uv;
      gl_Position = projectionMatrix * viewMatrix * vec4(vWorld, 1.0);
    }`,t.fragmentShader=n+n0+`
    uniform sampler2D uMap;
    varying vec3 vWorld, vNormal, vSurface;
    varying float vLeafShadow;
    varying vec2 vUv;
    flat varying vec3 vTint;
    flat varying float vLod, vKind;
    void main() {
      vec3 n = normalize(vNormal);
      float alpha = 1.0;
      vec3 lit;
      if (vSurface.x >= 0.0) {
        vec2 uv = (vec2(vSurface.x, vKind) + vec2(vUv.x, 1.0 - vUv.y)) / vec2(${Ut(_2)}, ${Ut(cs.length)});
        vec4 leaf = texture2D(uMap, uv);
        alpha = coverage(leaf.a);
        if (alpha < 0.025) discard;
        lit = foliage(vTint * vSurface.y * (0.62 + 0.57 * leaf.r), n, vLeafShadow, vWorld);
      } else {
        float grain = vUv.x * 58.0 + sin(vUv.y * 3.3 + vUv.x * 16.0) * 0.8;
        float cracks = 0.54 + 0.46 * smoothstep(0.09, 0.39, fract(grain * 0.81));
        float flecks = hash21(floor(vec2(grain, vUv.y * 22.0)));
        float knots = sin(vUv.x * 18.85 + sin(vUv.y * 2.2)) * sin(vUv.y * 7.7 - vUv.x * 30.0);
        float detail = 0.78 + 0.34 * mix(cracks, flecks, 0.37) + 0.09 * knots;
        lit = bark(vSurface.y * detail) * lambert(n, vWorld);
      }
      alpha *= min(1.0, 1.75 * (1.0 - vLod));
      gl_FragColor = vec4(applyFog(lit, distance(cameraPosition, vWorld)), alpha);
    }`,t}const rs=cs,Uo=220,Dr=32,No=2;function S2(s){const e=s.length/3,t=new Uint8Array(e),n=new Float32Array(e);for(let i=0;i<e;i++){const r=s[3*i],o=s[3*i+1];let a=Math.abs(r*3.171+o*.917)*7.31%1,c=0;for(;c<rs.length-1&&(a-=rs[c].share)>=0;)c++;t[i]=c,n[i]=Math.abs(r*12.9898+o*78.233)%1}return{species:t,rand:n}}const A2=new si(2,2),i0=new yt,T2=new I(0,1,0),E2=new Ae,Fo=new I,jc=new I,af=(s,e)=>s+","+e;function s0(s,e){let t=Math.imul(s^e,73244475);return t=Math.imul(t^t>>>16,73244475),((t^t>>>16)>>>0)/4294967296}function cf(s,e,t=!1){const n=new Jh;n.setIndex(s.index);for(const[i,r]of Object.entries(s.attributes))n.setAttribute(i,r);for(const i of["aPlace","aTone"]){const r=new ni(new Float32Array(4*e),4);t&&r.setUsage(Jn),n.setAttribute(i,r)}return n.instanceCount=t?0:e,n}function C2(){const s=new mo(1);s.scale(1,.32,1),s.translate(0,.66,0);const e=new wi(.012,.048,.53,5,1,!0).toNonIndexed();e.translate(0,.265,0);const t=(i,r)=>{const o=new Uint8Array(i.attributes.position.count*3);for(let a=0;a<o.length;a+=3)o.set(r,a);i.setAttribute("aColor",new Pe(o,3,!0))};t(s,[88,117,58]),t(e,[88,73,53]);const n=Od([s,e]);return s.dispose(),e.dispose(),n}function Jc(){return Array.from({length:rs.length},()=>[])}class R2{constructor(e,t){this.scene=e,this.count=Math.floor(t.length/3),this.data=t;const n=S2(t);this.species=n.species,this.rand=n.rand,this.previous=new I(1/0,0,0),this.lastCore=Jc(),this.lastDetail=Jc(),this.visibleCore=Jc(),this.visibleDetail=Jc(),this.viewProjection=new Ae,this.lastProjection=new Ae().multiplyScalar(0),this.frustum=new uo,this.viewSphere=new Ot,this.viewDirty=!0}async loadModels(e=Qh("models/trees/")){const t=new Ed,n=await Promise.allSettled(["tree-sprays.png","tree-impostors.png"].map(i=>AA(t,e+i)));if(n.some(i=>i.status!=="fulfilled")){for(const i of n)i.status==="fulfilled"&&i.value.dispose();return console.warn("Tree atlases could not be loaded; using crown proxies."),[]}[this.sprays,this.impostors]=n.map(i=>i.value);for(const i of[this.sprays,this.impostors])i.flipY=!1,i.colorSpace=Vn,i.anisotropy=i===this.sprays?4:1;return rs.map(i=>i.id)}_write(e,t,n,i=0,r=0){const{data:o,rand:a,species:c}=this,l=n*3;e.attributes.aPlace.setXYZW(t,o[l]-i,o[l+1]-r,this.scales[n],a[n]*Math.PI*2),e.attributes.aTone.setXYZW(t,this.brightness[n],this.yellow[n],a[n],c[n])}build(){this.root=new di,this.root.name="Trees",this.scene.add(this.root),this.cells=new Map,this.chunks=[],this.scales=new Float32Array(this.count),this.heights=new Float32Array(this.count),this.rangeScale=new Float32Array(this.count),this.sortDistance=new Float32Array(this.count),this.brightness=new Float32Array(this.count),this.yellow=new Float32Array(this.count),this.maxCore=0,this.previous.set(1/0,0,0);const e=new Map,t=this.data;for(let o=0;o<this.count;o++){const a=t[3*o],c=t[3*o+1],l=rs[this.species[o]],h=this.rand[o],u=Math.max(0,t[3*o+2])*(.92+h*.2);if(!(u>0))continue;const f=l.height*u;this.scales[o]=u,this.heights[o]=f,this.rangeScale[o]=w2(f);const d=Math.imul(Math.round(a*103),73856093)^Math.imul(Math.round(c*103),19349663);this.brightness[o]=.86+s0(d,127)*.29,this.yellow[o]=(s0(d,5521)-.5)*1.08;const p=Math.floor(a/Uo),x=Math.floor(c/Uo),m=af(p,x);let g=e.get(m);if(g||(g={list:[],x:(p+.5)*Uo,z:(x+.5)*Uo,height:0},e.set(m,g)),g.list.push(o),g.height=Math.max(g.height,f),this.sprays){const _=af(Math.floor(a/Dr),Math.floor(c/Dr));let v=this.cells.get(_);v||this.cells.set(_,v=[]),v.push(o),this.maxCore=Math.max(this.maxCore,lh[1]*this.rangeScale[o])}}const n=C2(),i=kn(),r=this.impostors?of("impostor",this.impostors):null;for(const o of e.values()){const{list:a,x:c,z:l,height:h}=o,u=new Dn(n,i,a.length);u.position.set(c,0,l),u.layers.set(r?1:0),r||u.layers.enable(1),u.name=r?"Tree shadows":"Tree fallback";for(let x=0;x<a.length;x++){const m=a[x],g=rs[this.species[m]],_=this.heights[m];i0.setFromAxisAngle(T2,this.rand[m]*Math.PI*2),Fo.set(t[3*m]-c,0,t[3*m+1]-l),jc.set(_*(g.width+.013)*(r?.85:1),_,_*(g.width+.013)*(r?.85:1)),u.setMatrixAt(x,E2.compose(Fo,i0,jc))}if(u.computeBoundingSphere(),this.root.add(u),!r)continue;a.sort((x,m)=>this.heights[m]-this.heights[x]);const f=cf(A2,a.length),d=new $t;for(let x=0;x<a.length;x++){const m=a[x],g=this.heights[m];this._write(f,x,m,c,l);const _=Math.SQRT2*g*Vx;Fo.set(t[3*m]-c,g*ch,t[3*m+1]-l),d.expandByPoint(jc.copy(Fo).addScalar(-_)),d.expandByPoint(jc.copy(Fo).addScalar(_))}f.boundingSphere=d.getBoundingSphere(new Ot);const p=new st(f,r);p.name="Tree impostors",p.position.set(c,0,l),p.renderOrder=2,this.root.add(p),this.chunks.push({mesh:p,x:c,z:l,reach:Math.hypot(Uo*.71,h*.6)+h})}if(this.sprays){const o=of("core",this.sprays),a=of("detail",this.sprays);this.local=rs.map((c,l)=>{const{core:h,detail:u}=b2(l),f=(d,p,x)=>{const m=new st(cf(d,0,!0),p);return m.name=x,m.frustumCulled=!1,m.visible=!1,this.root.add(m),{source:d,mesh:m,capacity:0,instances:[]}};return{core:f(h,o,"Tree core"),detail:f(u,a,"Tree detail")}}),this.previousBeforeRender=this.scene.onBeforeRender,this.beforeRender=(c,l,h,u)=>{var f;(f=this.previousBeforeRender)==null||f.call(l,c,l,h,u),h.layers.isEnabled(0)&&(this.update(h.position),this._cullLocal(h))},this.scene.onBeforeRender=this.beforeRender}}_populate(e,t){const{mesh:n,instances:i}=e;if(i.length===t.length&&i.every((o,a)=>o===t[a]))return;i.length=t.length;for(let o=0;o<t.length;o++)i[o]=t[o];if(n.visible=t.length>0,!n.visible){n.geometry.instanceCount=0;return}t.length>e.capacity&&(e.capacity=Math.max(32,Math.ceil(t.length*1.25)),n.geometry.dispose(),n.geometry=cf(e.source,e.capacity,!0));const r=n.geometry;for(let o=0;o<t.length;o++)this._write(r,o,t[o]);r.instanceCount=t.length;for(const o of["aPlace","aTone"]){const a=r.attributes[o];a.clearUpdateRanges(),a.addUpdateRange(0,t.length*4),a.needsUpdate=!0}}update(e){if(!this.local||this.previous.distanceToSquared(e)<No**2)return;this.previous.copy(e),this.viewDirty=!0;for(const{mesh:u,x:f,z:d,reach:p}of this.chunks)u.visible=Math.hypot(e.x-f,e.z-d)<Gx[1]+p+No;const t=this.lastCore,n=this.lastDetail;for(const u of[...t,...n])u.length=0;const i=this.maxCore+No,r=Math.floor((e.x-i)/Dr),o=Math.floor((e.x+i)/Dr),a=Math.floor((e.z-i)/Dr),c=Math.floor((e.z+i)/Dr),l=this.data;for(let u=r;u<=o;u++)for(let f=a;f<=c;f++){const d=this.cells.get(af(u,f));if(d)for(const p of d){const x=l[3*p]-e.x,m=l[3*p+1]-e.z,g=this.heights[p]*ch-e.y,_=x*x+g*g+m*m,v=this.rangeScale[p],y=this.species[p];this.sortDistance[p]=_,_<(lh[1]*v+No)**2&&t[y].push(p),_<(Hx[1]*v+No)**2&&n[y].push(p)}}const h=(u,f)=>this.sortDistance[u]-this.sortDistance[f];for(const u of t)u.sort(h);for(const u of n)u.sort(h)}_cullLocal(e){const t=this.viewProjection.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse);if(!this.viewDirty&&t.equals(this.lastProjection))return;this.viewDirty=!1,this.lastProjection.copy(t),this.frustum.setFromProjectionMatrix(t);const n=this.viewSphere,i=this.data,r=(o,a)=>{a.length=0;for(const c of o){const l=this.heights[c];n.center.set(i[c*3],l*.53,i[c*3+1]),n.radius=l*.8+.4,this.frustum.intersectsSphere(n)&&a.push(c)}return a};for(let o=0;o<rs.length;o++)this._populate(this.local[o].core,r(this.lastCore[o],this.visibleCore[o])),this._populate(this.local[o].detail,r(this.lastDetail[o],this.visibleDetail[o]))}dispose(){var n,i;if(!this.root)return;this.scene.onBeforeRender===this.beforeRender&&(this.scene.onBeforeRender=this.previousBeforeRender);const e=new Set,t=new Set;this.root.traverse(r=>{r.isMesh&&(r.isInstancedMesh&&r.dispose(),e.add(r.geometry),t.add(r.material))}),this.root.removeFromParent();for(const r of e)r.dispose();for(const r of t)r.dispose();(n=this.sprays)==null||n.dispose(),(i=this.impostors)==null||i.dispose()}}const Qc=4096;class I2{constructor(e,t){this.renderer=e,this.scene=t;const n=new Ih(Qc,Qc);n.compareFunction=Eh,n.minFilter=n.magFilter=bt,this.target=new dn(Qc,Qc,{depthTexture:n,format:Na,type:Wn}),this.camera=new fo(-1,1,1,-1,1,2),this.camera.layers.set(1),this.material=new Yt({colorWrite:!1}),this.centre=new I(1e9,0,1e9),this.radius=0,this.toUv=new Ae().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),Ge.uShadowMap.value=n}update(e,t,n){Ge.uShadowInfo.value.w=.92*(1-n);const i=t<160?700:t<520?1300:2400,r=Math.max(Math.abs(e.x-this.centre.x),Math.abs(e.z-this.centre.z));if(i===this.radius&&r<i*.2)return;this.radius=i,this.centre.set(Math.round(e.x/20)*20,0,Math.round(e.z/20)*20);const o=this.camera,a=i*1.5+500;o.left=o.bottom=-i,o.right=o.top=i,o.near=i*.5+100,o.far=i*2.5+550,o.position.copy(this.centre).addScaledVector(TA,a),o.lookAt(this.centre),o.updateProjectionMatrix(),o.updateMatrixWorld(),Ge.uShadowMatrix.value.copy(this.toUv).multiply(o.projectionMatrix).multiply(o.matrixWorldInverse),Ge.uShadowInfo.value.set(this.centre.x,this.centre.z,i,Ge.uShadowInfo.value.w);const c=this.renderer,l=c.getRenderTarget();this.scene.overrideMaterial=this.material,c.setRenderTarget(this.target),c.clear(),c.render(this.scene,o),c.setRenderTarget(l),this.scene.overrideMaterial=null}}const P2=230,el=(s,e,t)=>{const n=Math.min(1,Math.max(0,(t-s)/(e-s)));return n*n*(3-2*n)},Yo=(s,e)=>{const t=Math.sin(s*127.1+e*311.7)*43758.5453;return t-Math.floor(t)},Wx=[[-140,443,891,[1,.25,.62],2],[460,427,390,[.3,.85,1],1],[730,319,542,[1,.74,.34],1],[-37,366,115,[.62,.42,1],1],[271,472,-1094,[.45,.9,1],2],[-1417,395,274,[1,.3,.7],1],[1025,426,-566,[.75,.85,1],1],[394,260,-279,[1,.78,.4],1]],Xx=4.2,qx=1.6,r0=Xx+qx,ml=9,o0=1500,L2=300,lf=Wx.reduce((s,e)=>s+e[4]*ml,0),kf=11;function D2(s,e,t,n=null){let i=0;const r=n?el(r0-2.5,r0,n.tau):0,o=(ml-1)/2;return Wx.forEach(([a,c,l,h,u],f)=>{let d=0,p=0;for(const[m,g,_]of s){const v=e-_;if(v<0||v>42)continue;const y=v-Math.hypot(a-m,l-g)/P2;if(y<0)continue;const w=el(0,1.2,y)*(1-el(28,42,v));w>d&&(d=w,p=y)}if(d<.01)return;const x=1.9*el(0,3,p)*(.78+.22*Math.sin(e*.9+f*2.1))/2;for(let m=0;m<u;m++){const g=f*1.3+e*.2*(f%2?1:-1)+m*Math.PI/2;let _=Math.sin(g),v=-Math.cos(g);const y=.3*Math.sin(e*.5+f+m*1.7);if(r>0){let[w,S]=n.plan.right;w*_+S*v<0&&(w=-w,S=-S),_+=(w-_)*r,v+=(S-v)*r;const A=Math.hypot(_,v)||1;_/=A,v/=A}for(let w=0;w<ml;w++){let S=(w/(ml-1)-.5)*2*x+y,A=1;if(r>0){const M=Math.sign(w-o),b=M*(1.26+.24*((Math.abs(w-o)-1)/(o-1)));S+=(b-S)*r,A=m>0||M===0?1-r:1-.15*r}if(A<.01)continue;const T=i*kf;t[T]=a,t[T+1]=c,t[T+2]=l,t[T+3]=_*Math.sin(S),t[T+4]=Math.cos(S),t[T+5]=v*Math.sin(S),t[T+6]=h[0],t[T+7]=h[1],t[T+8]=h[2],t[T+9]=d*A*(.72+.28*Math.sin(e*3.1+w*1.7+f)),t[T+10]=o0+(L2-o0)*r,i++}}}),i}const a0={A:"01110 10001 10001 11111 10001 10001 10001",B:"11110 10001 10001 11110 10001 10001 11110",C:"01110 10001 10000 10000 10000 10001 01110",D:"11110 10001 10001 10001 10001 10001 11110",E:"11111 10000 10000 11110 10000 10000 11111",F:"11111 10000 10000 11110 10000 10000 10000",G:"01110 10001 10000 10111 10001 10001 01111",H:"10001 10001 10001 11111 10001 10001 10001",I:"11111 00100 00100 00100 00100 00100 11111",J:"00111 00010 00010 00010 00010 10010 01100",K:"10001 10010 10100 11000 10100 10010 10001",L:"10000 10000 10000 10000 10000 10000 11111",M:"10001 11011 10101 10101 10001 10001 10001",N:"10001 11001 10101 10011 10001 10001 10001",O:"01110 10001 10001 10001 10001 10001 01110",P:"11110 10001 10001 11110 10000 10000 10000",Q:"01110 10001 10001 10001 10101 10010 01101",R:"11110 10001 10001 11110 10100 10010 10001",S:"01111 10000 10000 01110 00001 00001 11110",T:"11111 00100 00100 00100 00100 00100 00100",U:"10001 10001 10001 10001 10001 10001 01110",V:"10001 10001 10001 10001 10001 01010 00100",W:"10001 10001 10001 10101 10101 11011 10001",X:"10001 10001 01010 00100 01010 10001 10001",Y:"10001 10001 01010 00100 00100 00100 00100",Z:"11111 00001 00010 00100 01000 10000 11111",0:"01110 10001 10011 10101 11001 10001 01110",1:"00100 01100 00100 00100 00100 00100 01110",2:"01110 10001 00001 00010 00100 01000 11111",3:"11110 00001 00001 01110 00001 00001 11110",4:"00010 00110 01010 10010 11111 00010 00010",5:"11111 10000 11110 00001 00001 10001 01110",6:"00110 01000 10000 11110 10001 10001 01110",7:"11111 00001 00010 00100 01000 01000 01000",8:"01110 10001 10001 01110 10001 10001 01110",9:"01110 10001 10001 01111 00001 00010 01100"," ":"00000 00000 00000 00000 00000 00000 00000"};function U2({text:s="SHENZHEN",centre:e,yaw:t=0,width:n=1200,from:i}){const r=[...s.toUpperCase()].map(g=>(a0[g]||a0[" "]).split(" ")),o=r.length*6-1,a=n/o,c=Math.cos(t*Math.PI/180),l=Math.sin(t*Math.PI/180),h=[];r.forEach((g,_)=>{g.forEach((v,y)=>{[...v].forEach((w,S)=>{if(w==="1")for(const A of[-.25,.25])for(const T of[-.25,.25]){const M=(_*6+S+.5+A-o/2)*a,b=(3-y+T)*a;h.push(e[0]+c*M,e[1]+b,e[2]+l*M)}})})});const u=h.length/3,f=Math.ceil(Math.sqrt(u)),d=[],p=[],x=[],m=i||[e[0],e[2]];for(let g=0;g<u;g++){d.push(m[0]+(g%f-f/2)*3,1.5,m[1]+(Math.floor(g/f)-f/2)*3);const _=Yo(g,1)*Math.PI*2,v=60+160*Yo(g,2);p.push((m[0]+e[0])/2+Math.cos(_)*v,e[1]*(.45+.25*Yo(g,3)),(m[1]+e[2])/2+Math.sin(_)*v),x.push(qx*Yo(g,4))}return{count:u,ground:d,mid:p,target:h,delay:x,right:[c,l]}}function N2(s,e,t){if(!s||e<0)return 0;const{count:n,ground:i,mid:r,target:o,delay:a}=s;for(let c=0;c<n;c++){const l=Math.min(1,Math.max(0,(e-a[c])/Xx)),h=l*l*l*(l*(l*6-15)+10),u=(1-h)*(1-h),f=2*h*(1-h),d=h*h,p=l>=1?.5:0;for(let x=0;x<3;x++)t[c*3+x]=u*i[c*3+x]+f*r[c*3+x]+d*o[c*3+x]+p*Math.sin(e*(1.1+.4*Yo(c,5+x))+c*(x+1))}return n}const F2=240,z2=1800,c0=1.8,O2=2.6,tl=4e3,Yx=1e3,B2=s=>Math.min(3,Math.max(.22,s/Yx));function k2(){return new _t({transparent:!0,depthWrite:!1,blending:vi,side:Wt,vertexShader:`
      attribute vec4 aTint;
      varying vec4 vTint;
      varying float vAlong;
      varying vec3 vN, vV;
      void main() {
        vTint = aTint;
        vAlong = uv.y;
        vec4 mv = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
        vN = normalize(normalMatrix * mat3(instanceMatrix) * normal);
        vV = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      varying vec4 vTint;
      varying float vAlong;
      varying vec3 vN, vV;
      void main() {
        float core = pow(abs(dot(normalize(vN), normalize(vV))), 1.5);
        float fade = pow(1.0 - vAlong, 1.2);
        gl_FragColor = vec4(vTint.rgb * (vTint.a * core * fade * 1.3), 1.0);
      }`})}class V2{constructor(e,t){this.colliders=t,this.orbs=[],this.next=0;const n=new fs(1.4,14,10),i=new fs(5,14,10),r=new Yt({color:16777215}),o=new Yt({color:6737151,transparent:!0,opacity:.28,blending:vi,depthWrite:!1});for(let c=0;c<6;c++){const l=new st(n,r);l.add(new st(i,o)),l.visible=!1,e.add(l),this.orbs.push({mesh:l,dir:new I,live:!1,travelled:0})}const a=new wi(1,1,1,8,1,!0).translate(0,.5,0);this.beamTint=new ni(new Float32Array(lf*4),4),this.beamTint.setUsage(Jn),a.setAttribute("aTint",this.beamTint),this.beams=new Dn(a,k2(),lf),this.beams.frustumCulled=!1,this.beams.count=0,this.beams.renderOrder=5,e.add(this.beams),this.beamData=new Float32Array(lf*kf),this.droneMesh=new Dn(new mo(O2,1),new Yt({color:new pe(2.4,2.8,3.2),toneMapped:!1}),tl),this.droneMesh.frustumCulled=!1,this.droneMesh.count=0,e.add(this.droneMesh),this.dronePos=new Float32Array(tl*3),this.formation=null}startDrones(e,t=Ge.uTime.value){const n=U2(e);if(n.count>tl)throw new Error(`a formation of ${n.count} drones is more than ${tl}`);this.formation={plan:n,start:t}}reset(){for(const e of Ge.uWaves.value)e.z=-1e3;this.formation=null,this.beams.count=0,this.droneMesh.count=0}fire(e,t){const n=this.orbs.find(i=>!i.live);return n?(n.live=!0,n.travelled=0,n.dir.copy(t),n.mesh.position.copy(e).addScaledVector(t,4),n.mesh.visible=!0,!0):!1}burst(e,t){var n;Ge.uWaves.value[this.next].set(e,t,Ge.uTime.value,1),(n=this.onBurst)==null||n.call(this,e,t),this.next=(this.next+1)%Ge.uWaves.value.length}update(e,t){for(const n of this.orbs){if(!n.live)continue;const i=n.mesh.position;for(let r=F2*e;r>0&&n.live;r-=3){const o=Math.min(3,r);i.addScaledVector(n.dir,o),n.travelled+=o,(i.y<1||n.travelled>z2||this.colliders.hitPoint(i.x,i.z,i.y-.5,i.y+.5))&&(n.live=!1,n.mesh.visible=!1,this.burst(i.x,i.z))}n.mesh.scale.setScalar(1+.25*Math.sin(Ge.uTime.value*30))}this.drawSetPieces(Ge.uTime.value,t)}drawSetPieces(e,t){const n=this._m||(this._m=new Ae),i=this._q||(this._q=new yt),r=this._up||(this._up=new I(0,1,0)),o=this._dir||(this._dir=new I),a=this._at||(this._at=new I),c=this._size||(this._size=new I),l=Ge.uWaves.value.map(p=>[p.x,p.y,p.z]);this.formation&&e-this.formation.start>90&&(this.formation=null);const h=this.formation?e-this.formation.start:-1,u=D2(l,e,this.beamData,h>=0?{plan:this.formation.plan,tau:h}:null),f=this.beamData;for(let p=0;p<u;p++){const x=p*kf;i.setFromUnitVectors(r,o.set(f[x+3],f[x+4],f[x+5])),this.beams.setMatrixAt(p,n.compose(a.set(f[x],f[x+1],f[x+2]),i,c.set(c0,f[x+10],c0))),this.beamTint.setXYZW(p,f[x+6],f[x+7],f[x+8],f[x+9])}this.beams.count=u,u&&(this.beams.instanceMatrix.needsUpdate=!0,this.beamTint.needsUpdate=!0);const d=this.formation?N2(this.formation.plan,h,this.dronePos):0;i.identity();for(let p=0;p<d;p++)a.fromArray(this.dronePos,p*3),this.droneMesh.setMatrixAt(p,n.compose(a,i,c.setScalar(B2(t?a.distanceTo(t):Yx))));this.droneMesh.count=d,d&&(this.droneMesh.instanceMatrix.needsUpdate=!0)}}const l0=500;function h0(s,e,t){let n=!1;for(let i=0,r=t.length-2;i<t.length;r=i,i+=2){const o=t[i],a=t[i+1],c=t[r],l=t[r+1];a>e!=l>e&&s<(c-o)*(e-a)/(l-a)+o&&(n=!n)}return n}const H2=(s,e,t)=>h0(e,t,s.p)&&!(s.o&&s.o.some(n=>h0(e,t,n)));function gl(s,e){const t=s.index?s.toNonIndexed():s,n=t.attributes.position.count,i=new Uint8Array(n*3);for(let r=0;r<n;r++)i.set(e,r*3);return t.setAttribute("aColor",new Pe(i,3,!0)),t.deleteAttribute("uv"),t}function G2(){const s=new bi(1,1,1);return s.translate(0,.5,0),gl(s,[255,255,255])}function W2(){const s=new bi(2.3,2.4,2.3);s.translate(0,1.2,0);const e=new wi(1.75,1.75,3.1,10,1,!0);e.translate(0,3.95,0);const t=new Ha(1.95,1.1,10,1,!0);return t.translate(0,6.05,0),Od([gl(s,[58,54,50]),gl(e,[134,96,66]),gl(t,[70,66,62])])}function X2(s,e,t,n=new Set){const i=new Map,r=(_,v)=>{const y=Math.floor(_/l0)*4096+Math.floor(v/l0);let w=i.get(y);return w||i.set(y,w={boxes:[],towers:[]}),w};let o=0;e.forEach((_,v)=>{if(_.r||_.nr||_.cr||_.h<11||_.p.length<8||_.lm!=null&&n.has(_.lm))return;let y=0,w=1/0,S=-1/0,A=1/0,T=-1/0,M=0,b=1,C=0;const U=_.p.length/2;for(let K=0;K<U;K++){const Q=(K+1)%U,le=_.p[2*K],ge=_.p[2*K+1],X=_.p[2*Q],ee=_.p[2*Q+1];y+=le*ee-X*ge,w=Math.min(w,le),S=Math.max(S,le),A=Math.min(A,ge),T=Math.max(T,ge);const ue=Math.hypot(X-le,ee-ge);ue>M&&(M=ue,b=(X-le)/ue,C=(ee-ge)/ue)}if(y=Math.abs(y)/2,y<110)return;let D=_.s*7919+v*104729>>>0;const F=()=>(D=Math.imul(D,1664525)+1013904223>>>0)/4294967296,O=Math.atan2(-C,b),z=(K,Q,le,ge)=>{for(const[X,ee]of[[-1,-1],[1,-1],[1,1],[-1,1]]){const ue=K+b*X*le*.5-C*ee*ge*.5,ae=Q+C*X*le*.5+b*ee*ge*.5;if(!H2(_,ue,ae))return!1}return!t.hitPoint(K,Q,_.h+.4,_.h+3)},B=(K,Q,le=7)=>{for(let ge=0;ge<le;ge++){const X=w+(.15+.7*F())*(S-w),ee=A+(.15+.7*F())*(T-A);if(z(X,ee,K+1.6,Q+1.6))return[X,ee]}return null},N=Math.sqrt(y),W=Math.min(4,1+Math.floor(y/500+F()*1.4));for(let K=0;K<W;K++){const Q=Math.min(N*.42,2.4+F()*6),le=Math.min(N*.36,2+F()*4.5),ge=1.4+F()*(_.h>60?4.5:2.4),X=B(Q,le);if(!X)continue;const ee=.42+F()*.3;r(X[0],X[1]).boxes.push({x:X[0],y:_.h,z:X[1],w:Q,h:ge,d:le,angle:O,shade:ee}),o++}});const a=G2(),c=W2(),l=kn(),h=new Ae,u=new yt,f=new I(0,1,0),d=new I,p=new I,x=new pe;let m=0;const g=(_,v,y)=>{if(!v.length)return;const w=new Dn(_,l,v.length);v.forEach((S,A)=>{y(S),w.setMatrixAt(A,h.compose(d,u,p)),w.setColorAt(A,x)}),w.computeBoundingSphere(),w.layers.enable(1),s.add(w),m+=_.attributes.position.count/3*v.length};for(const _ of i.values())g(a,_.boxes,v=>{d.set(v.x,v.y,v.z),u.setFromAxisAngle(f,v.angle),p.set(v.w,v.h,v.d),x.setRGB(v.shade,v.shade,v.shade*1.03)}),g(c,_.towers,v=>{d.set(v.x,v.y,v.z),u.setFromAxisAngle(f,v.angle),p.setScalar(v.s),x.setRGB(1,1,1)});return{count:o,triangles:Math.round(m)}}function q2(s){const e=new si(36e3,36e3);e.rotateX(-Math.PI/2),e.translate(0,-.25,0);const t=new Float32Array(e.attributes.position.count*3);for(let n=0;n<t.length;n+=3)t.set([.44,.5,.43],n);e.setAttribute("aColor",new Pe(t,3)),s.add(new st(e,kn()))}const Ur=60;class Y2{constructor(e){this.segs=[],this.grid=new Map;for(const t of e){if(!t.y||!t.y.some(i=>i>.3))continue;const n=t.w/2+.3;for(let i=0;i+3<t.p.length;i+=2){const r={x0:t.p[i],z0:t.p[i+1],y0:t.y[i/2],x1:t.p[i+2],z1:t.p[i+3],y1:t.y[i/2+1],hw:n},o=this.segs.push(r)-1,a=Math.floor((Math.min(r.x0,r.x1)-n)/Ur),c=Math.floor((Math.max(r.x0,r.x1)+n)/Ur),l=Math.floor((Math.min(r.z0,r.z1)-n)/Ur),h=Math.floor((Math.max(r.z0,r.z1)+n)/Ur);for(let u=a;u<=c;u++)for(let f=l;f<=h;f++){const d=u*65536+f;let p=this.grid.get(d);p||this.grid.set(d,p=[]),p.push(o)}}}}heightAt(e,t,n,i=1){const r=this.grid.get(Math.floor(e/Ur)*65536+Math.floor(t/Ur));let o=-1/0;if(!r)return o;for(const a of r){const c=this.segs[a],l=c.x1-c.x0,h=c.z1-c.z0,u=l*l+h*h;let f=u>0?((e-c.x0)*l+(t-c.z0)*h)/u:0;f=f<0?0:f>1?1:f;const d=e-(c.x0+l*f),p=t-(c.z0+h*f);if(d*d+p*p>c.hw*c.hw)continue;const x=c.y0+(c.y1-c.y0)*f;x<=n+i&&x>o&&(o=x)}return o}}const $2=.5,zo=[0,8,16,25,35,47,64],u0=[293.66,440,659.25,739.99];function vn(s,e,t){return Math.min(t,Math.max(e,Number.isFinite(s)?s:0))}function _n(s,e){const t=s.createGain();return t.gain.value=0,t.connect(e),t}function ts(s,e,t,n,i=.707){const r=s.createBiquadFilter();return r.type=t,r.frequency.value=n,r.Q.value=i,r.connect(e),r}function Nr(s,e,t,n){const i=s.createOscillator();return i.type=t,i.frequency.value=n,i.connect(e),i}function nl(s,e,t,n,i){const r=e+i;s.cancelScheduledValues(e),s.setValueAtTime(0,e),s.linearRampToValueAtTime(n,e+t),s.exponentialRampToValueAtTime(n*.002,r-.012),s.linearRampToValueAtTime(0,r)}function K2(s){const e=s.createBuffer(2,4*s.sampleRate,s.sampleRate);for(let t=0;t<e.numberOfChannels;t++){const n=e.getChannelData(t);for(let i=0;i<n.length;i++)n[i]=Math.random()*2-1}return e}function Z2(s){const e=s.createWaveShaper(),t=new Float32Array(2049);for(let le=0;le<t.length;le++){const ge=le/1024-1,X=Math.abs(ge);t[le]=X<=.7?ge:Math.sign(ge)*(.7+.26*Math.tanh((X-.7)/.26))}e.curve=t,e.connect(s.destination);const n=s.createDynamicsCompressor();n.threshold.value=-17,n.knee.value=14,n.ratio.value=3,n.attack.value=.006,n.release.value=.2,n.connect(e);const i=_n(s,n),r=K2(s),o=s.createBufferSource();o.buffer=r,o.loop=!0;const a=s.createChannelSplitter(2);o.connect(a);const c=_n(s,i),l=ts(s,c,"lowpass",280),h=Nr(s,l,"triangle",34),u=_n(s,l),f=Nr(s,u,"sawtooth",37.4),d=_n(s,l);a.connect(d,0);const p=_n(s,i),x=ts(s,p,"bandpass",145,.65);a.connect(x,0);const m=_n(s,i),g=ts(s,m,"bandpass",850,4.5);a.connect(g,1);const _=_n(s,m),v=Nr(s,_,"triangle",850),y=_n(s,i),w=ts(s,y,"lowpass",620),S=ts(s,w,"highpass",65);o.connect(S);const A=_n(s,i),T=s.createChannelMerger(2);T.connect(A);const M=s.createBiquadFilter(),b=s.createBiquadFilter();M.type=b.type="bandpass",M.frequency.value=118,b.frequency.value=154,M.Q.value=b.Q.value=.62,a.connect(M,0),a.connect(b,1),M.connect(T,0,0),b.connect(T,0,1);const C=_n(s,i),U=ts(s,C,"bandpass",980,.58);o.connect(U);const D=_n(s,i),F=ts(s,D,"lowpass",760);a.connect(F,1);const O=Nr(s,D,"sine",92),z=_n(s,i),B=ts(s,z,"lowpass",800),N=Nr(s,B,"triangle",390),W=_n(s,B),K=Nr(s,W,"sine",580),Q=s.currentTime;return u.gain.setTargetAtTime(.28,Q,.02),d.gain.setTargetAtTime(.13,Q,.02),_.gain.setTargetAtTime(.22,Q,.02),W.gain.setTargetAtTime(.29,Q,.02),o.start(Q),h.start(Q),f.start(Q),v.start(Q),O.start(Q),N.start(Q),K.start(Q),{master:i,noiseBuffer:r,engineGain:c,engineFilter:l,engineBody:h,engineRasp:f,roadGain:p,roadFilter:x,tyreGain:m,tyreFilter:g,tyreTone:v,windGain:y,windLowpass:w,windHighpass:S,cityGain:A,airGain:C,stepGain:D,stepNoise:F,stepBody:O,distantGain:z,distantFilter:B,distantBody:N,distantOvertone:K}}var Pt,ln,jr,os,hi,Ra,hn,Jr,qs,Ia,Qr,it,xl,Vf,$x,Kx,Zx,jx,$o,Hf,Br,Ko;class j2{constructor(){Mt(this,it);Mt(this,Pt,null);Mt(this,ln,null);Mt(this,jr,!1);Mt(this,os,!1);Mt(this,hi,!1);Mt(this,Ra,0);Mt(this,hn,0);Mt(this,Jr,0);Mt(this,qs,0);Mt(this,Ia,0);Mt(this,Qr,0)}unlock(){if(!(xe(this,jr)||xe(this,os)))try{if(!xe(this,Pt)){const e=globalThis.AudioContext??globalThis.webkitAudioContext;if(!e){lt(this,jr,!0);return}const t=new e;lt(this,Pt,t),lt(this,ln,Z2(t)),lt(this,Qr,t.currentTime+8+Math.random()*10),ht(this,it,Vf).call(this)}xe(this,Pt).state==="closed"?ht(this,it,xl).call(this):xe(this,Pt).state!=="running"&&(lt(this,os,!0),xe(this,Pt).resume().then(()=>{lt(this,os,!1)},()=>ht(this,it,xl).call(this)))}catch{ht(this,it,xl).call(this)}}setMuted(e){e=!!e,e!==xe(this,hi)&&(lt(this,hi,e),xe(this,ln)&&xe(this,Pt).state!=="closed"&&ht(this,it,Vf).call(this))}get muted(){return xe(this,hi)}update(e,t){const n=xe(this,Pt);if(!xe(this,ln)||n.state!=="running"||!t)return;const i=n.currentTime,r=vn(t.speed,0,250),o=vn(t.altitude,0,2500),a=vn(t.night,0,1),c=1/(1+(o/95)**2);if(i>=xe(this,Ra)&&(lt(this,Ra,i+1/45),ht(this,it,$x).call(this,i,t,r,o,c,a)),!xe(this,hi)&&t.mode==="walk"&&t.onGround&&r>.65){const l=vn(r/14,0,1);lt(this,qs,xe(this,qs)+vn(e,0,.1)*(1.05+3.05*l)),xe(this,qs)>=1&&(lt(this,qs,xe(this,qs)-1),i>=xe(this,Ia)&&ht(this,it,Zx).call(this,i,l))}else lt(this,qs,.65);i>=xe(this,Qr)&&(lt(this,Qr,i+11+Math.random()*15+a*9),!xe(this,hi)&&c>.11&&ht(this,it,jx).call(this,i,c,a))}impact(e){if(!ht(this,it,$o).call(this)||(e=vn(e,0,40),e<=0))return;const t=(e/40)**.75,n=xe(this,Pt).currentTime+.012;ht(this,it,Br).call(this,n,"triangle",102-27*t,58-21*t,.1,.062+.23*t,.009,.15+.24*t,320),ht(this,it,Ko).call(this,n,"lowpass",610+4e3*t,230+440*t,.08+.43*t,.007,.13+.31*t)}door(){if(!ht(this,it,$o).call(this))return;const e=xe(this,Pt).currentTime+.012;ht(this,it,Br).call(this,e,"triangle",136,76,.073,.13,.008,.15,440),ht(this,it,Ko).call(this,e+.019,"lowpass",1200,330,.18,.007,.115)}fire(){if(!ht(this,it,$o).call(this))return;const e=xe(this,Pt).currentTime+.012;ht(this,it,Br).call(this,e,"triangle",235,1460,.19,.14,.048,.28,2800),ht(this,it,Ko).call(this,e,"bandpass",480,3650,.26,.078,.29)}burst(e){if(!ht(this,it,$o).call(this))return;e=vn(e,0,1800);const t=1/(1+(e/275)**1.27),n=1/(1+e/270),i=xe(this,Pt).currentTime+.012+Math.min(1.5,e/343);ht(this,it,Br).call(this,i,"sine",74,33,.29,.36*t,.023,.86),ht(this,it,Ko).call(this,i,"lowpass",170+1550*n,95+150*n,.48*t,.017,.65);const r=210+2550*n**1.6;for(let o=0;o<u0.length;o++){const a=u0[o],c=i+.028+o*.038,l=a*(o%2?1.013:.989);ht(this,it,Br).call(this,c,"triangle",l,a,.55,.072*t*.85**o,.06+o*.014,2.45-o*.18,r)}}}Pt=new WeakMap,ln=new WeakMap,jr=new WeakMap,os=new WeakMap,hi=new WeakMap,Ra=new WeakMap,hn=new WeakMap,Jr=new WeakMap,qs=new WeakMap,Ia=new WeakMap,Qr=new WeakMap,it=new WeakSet,xl=function(){const e=xe(this,Pt);lt(this,jr,!0),lt(this,os,!1),lt(this,ln,null),lt(this,Pt,null);try{e&&e.state!=="closed"&&e.close().catch(()=>{})}catch{}},Vf=function(){const e=xe(this,Pt).currentTime,t=xe(this,ln).master.gain;t.cancelScheduledValues(e),t.setTargetAtTime(xe(this,hi)?0:$2,e,.025)},$x=function(e,t,n,i,r,o){const a=xe(this,ln);t.mode==="drive"?ht(this,it,Kx).call(this,e,t,n):(lt(this,hn,0),lt(this,Jr,0),a.engineGain.gain.setTargetAtTime(0,e,.06),a.roadGain.gain.setTargetAtTime(0,e,.08),a.tyreGain.gain.setTargetAtTime(0,e,.05));const c=t.mode==="fly",h=c||t.mode==="walk"&&!t.onGround?vn(n/(c?250:75),0,1):0,u=i/(i+370);a.windGain.gain.setTargetAtTime(.35*h**.82*(1-.44*u),e,.11),a.windHighpass.frequency.setTargetAtTime(65+285*u,e,.14),a.windLowpass.frequency.setTargetAtTime(520+2850*h,e,.12),a.cityGain.gain.setTargetAtTime(.22*r*(1-.28*o),e,.25),a.airGain.gain.setTargetAtTime(.047*(1-r)*(1-.15*o),e,.25)},Kx=function(e,t,n){const i=xe(this,ln),r=vn(t.throttle,-1,1),o=r<0&&n>11?0:Math.abs(r),a=t.boost?1:0,c=xe(this,hn),l=zo.length-2;for(;xe(this,hn)<l&&n>=zo[xe(this,hn)+1];)Ka(this,hn)._++;for(;xe(this,hn)>0&&n<zo[xe(this,hn)]-1.6;)Ka(this,hn)._--;xe(this,hn)>c&&lt(this,Jr,e+.09);const h=zo[xe(this,hn)],u=zo[xe(this,hn)+1],f=vn((n-h)/(u-h),0,1),d=vn(n/62,0,1),p=(1-o)*d,x=(xe(this,hn)?57:34)+61*f+o*(5+7*a)-7*p,m=e<xe(this,Jr);i.engineBody.frequency.setTargetAtTime(x,e,m?.035:.065),i.engineRasp.frequency.setTargetAtTime(x*1.021+2.7,e,m?.035:.065),i.engineFilter.frequency.setTargetAtTime(245+660*o+290*f+520*a*o,e,.075);const g=.097+.097*o+.042*f+.025*p+.036*a*o;i.engineGain.gain.setTargetAtTime(g*(m?.62:1),e,.04),i.roadFilter.frequency.setTargetAtTime(145+470*d,e,.1),i.roadGain.gain.setTargetAtTime(.28*d**.85,e,.09);const _=vn((vn(t.slip,0,24)-.7)/10,0,1),v=t.handbrake?.52*vn((n-2)/16,0,1):0,y=Math.max(_,v),w=750+520*y+300*d;i.tyreTone.frequency.setTargetAtTime(w*1.023,e,.045),i.tyreFilter.frequency.setTargetAtTime(w,e,.055),i.tyreGain.gain.setTargetAtTime(.2*y,e,.055)},Zx=function(e,t){const n=xe(this,ln),i=e+.008,r=.135;lt(this,Ia,i+r);const o=Math.random();n.stepNoise.frequency.setTargetAtTime(620+440*t+300*o,e,.008),n.stepBody.frequency.setTargetAtTime(80+27*o,e,.008),nl(n.stepGain.gain,i,.012,.035+.028*t,r)},jx=function(e,t,n){const i=xe(this,ln),r=e+.015,o=.046*t*(1-.24*n),a=i.distantBody.frequency,c=i.distantOvertone.frequency;if(Math.random()<.62){const l=300+110*Math.random();a.setTargetAtTime(l,e,.015),c.setTargetAtTime(l*1.49,e,.015),i.distantFilter.frequency.setTargetAtTime(630,e,.025),nl(i.distantGain.gain,r,.11,o,.58)}else a.setValueAtTime(425,r),a.linearRampToValueAtTime(685,r+.7),a.linearRampToValueAtTime(385,r+1.65),c.setValueAtTime(850,r),c.linearRampToValueAtTime(1370,r+.7),c.linearRampToValueAtTime(770,r+1.65),i.distantFilter.frequency.setTargetAtTime(960,e,.025),nl(i.distantGain.gain,r,.61,o*.85,2.1)},$o=function(){return xe(this,ln)&&!xe(this,hi)&&(xe(this,Pt).state==="running"||xe(this,os))},Hf=function(e,t,n,i,r,o,a){const c=xe(this,Pt),l=_n(c,xe(this,ln).master);o&&o.connect(l),e.connect(o||l),nl(l.gain,t,i,n,r),e.onended=()=>{e.disconnect(),o&&o.disconnect(),l.disconnect(),e.onended=null},a===void 0?e.start(t):e.start(t,a),e.stop(t+r+.025)},Br=function(e,t,n,i,r,o,a,c,l=0){const h=xe(this,Pt),u=h.createOscillator();u.type=t,u.frequency.setValueAtTime(n,e),u.frequency.exponentialRampToValueAtTime(i,e+r);const f=l?h.createBiquadFilter():null;f&&(f.type="lowpass",f.frequency.value=l,f.Q.value=.707),ht(this,it,Hf).call(this,u,e,o,a,c,f)},Ko=function(e,t,n,i,r,o,a){const c=xe(this,Pt),l=c.createBufferSource();l.buffer=xe(this,ln).noiseBuffer;const h=c.createBiquadFilter();h.type=t,h.Q.value=.707,h.frequency.setValueAtTime(n,e),h.frequency.exponentialRampToValueAtTime(i,e+a*.8);const u=Math.random()*(l.buffer.duration-a-.03);ht(this,it,Hf).call(this,l,e,r,o,a,h,u)};const Fr=420,hf=-1,Oo=[[.2,.26,.42],[.82,.75,.62],[.72,.16,.14],[.93,.5,.13],[.45,.33,.25],[.18,.5,.82],[.3,.42,.3],[.85,.85,.84],[.25,.25,.28],[.6,.38,.6]],J2=[.36,.4,.24];function Q2(){const s=[],e=[],t=[],n=[],i=[],r=(f,d,p,x,m,g,_,v,y,w)=>{const S=[[[f,p,m],[d,p,m],[d,x,m],[f,x,m],[0,0,-1]],[[d,p,g],[f,p,g],[f,x,g],[d,x,g],[0,0,1]],[[f,p,g],[f,p,m],[f,x,m],[f,x,g],[-1,0,0]],[[d,p,m],[d,p,g],[d,x,g],[d,x,m],[1,0,0]],[[f,x,m],[d,x,m],[d,x,g],[f,x,g],[0,1,0]],[[f,p,g],[d,p,g],[d,p,m],[f,p,m],[0,-1,0]]];for(const[A,T,M,b,C]of S){const U=s.length/3;s.push(...A,...T,...M,...b);for(let K=0;K<4;K++)e.push(...C),t.push(..._),n.push(v,y,w?1:0);const D=T[0]-A[0],F=T[1]-A[1],O=T[2]-A[2],z=M[0]-A[0],B=M[1]-A[1],N=M[2]-A[2];(F*N-O*B)*C[0]+(O*z-D*N)*C[1]+(D*B-F*z)*C[2]>0?i.push(U,U+1,U+2,U,U+2,U+3):i.push(U,U+2,U+1,U,U+3,U+2)}},o=[224,180,152],a=[58,44,36],c=[52,56,72],l=[34,32,32],h=[240,240,240];r(-.19,-.03,.08,.9,-.09,.09,c,1,.9,!1),r(-.2,-.02,0,.08,-.16,.1,l,1,.9,!1),r(.03,.19,.08,.9,-.09,.09,c,2,.9,!1),r(.02,.2,0,.08,-.16,.1,l,2,.9,!1),r(-.22,.22,.88,1.46,-.12,.12,h,0,0,!0),r(-.33,-.23,.86,1.44,-.07,.07,h,3,1.42,!0),r(-.32,-.24,.78,.86,-.05,.05,o,3,1.42,!1),r(.23,.33,.86,1.44,-.07,.07,h,4,1.42,!0),r(.24,.32,.78,.86,-.05,.05,o,4,1.42,!1),r(-.06,.06,1.46,1.52,-.05,.05,o,0,0,!1),r(-.105,.105,1.5,1.7,-.115,.1,o,0,0,!1),r(-.115,.115,1.66,1.76,-.105,.125,a,0,0,!1);const u=new Ve;return u.setAttribute("position",new Pe(new Float32Array(s),3)),u.setAttribute("normal",new Pe(new Float32Array(e),3)),u.setAttribute("aColor",new Pe(new Uint8Array(t),3,!0)),u.setAttribute("aPart",new Pe(new Float32Array(n),3)),u.setIndex(i),u}const kr=2048,eE=24,tE=1.75,f0=75;function nE(s,e){const t=[];if(s.traverse(M=>M.isSkinnedMesh&&t.push(M)),!t.length)throw new Error("no skinned mesh in the model");s.updateMatrixWorld(!0);let n=0,i=null;const r=t.map(M=>{const b=n;n+=M.geometry.attributes.position.count;const C=Array.isArray(M.material)?M.material[0]:M.material;return!i&&C&&C.map&&(i=C.map),b}),o=new Float32Array(n*2),a=[];t.forEach((M,b)=>{const C=M.geometry,U=C.attributes.position.count,D=r[b];if(C.attributes.uv)for(let F=0;F<U;F++)o.set([C.attributes.uv.getX(F),C.attributes.uv.getY(F)],(D+F)*2);if(C.index)for(let F=0;F<C.index.count;F++)a.push(C.index.getX(F)+D);else for(let F=0;F<U;F++)a.push(F+D)});const c=t[0].skeleton.bones,l=c.find(M=>/hip|pelvis/i.test(M.name))||c[0],h=e.map(M=>Math.max(8,Math.min(40,Math.round(M.clip.duration*eE)))),u=h.reduce((M,b)=>M+b,0),f=Math.ceil(u*n/kr),d=new Float32Array(kr*f*4),p=new Uint8Array(kr*f*4),x=new Mx(s),m=new I,g={};let _=0,v=null;const y=new Float32Array(n*3);e.forEach(({name:M,clip:b},C)=>{const U=x.clipAction(b);U.reset().play(),g[M]={start:_,frames:h[C],duration:b.duration};for(let D=0;D<h[C];D++){x.setTime(b.duration*D/h[C]),s.updateMatrixWorld(!0);for(const B of t)B.skeleton.update();l.getWorldPosition(m);const F=m.x,O=m.z,z=(_+D)*n;if(!v){let B=1/0,N=-1/0;for(const W of t)for(let K=0;K<W.geometry.attributes.position.count;K++)W.getVertexPosition(K,m).applyMatrix4(W.matrixWorld),m.y<B&&(B=m.y),m.y>N&&(N=m.y);v={y0:B,s:tE/Math.max(N-B,.001)}}t.forEach((B,N)=>{const W=B.geometry.attributes.position.count;for(let K=0;K<W;K++){B.getVertexPosition(K,m).applyMatrix4(B.matrixWorld);const Q=(z+r[N]+K)*4;d[Q]=-(m.x-F)*v.s,d[Q+1]=(m.y-v.y0)*v.s,d[Q+2]=-(m.z-O)*v.s}}),y.fill(0);for(let B=0;B<a.length;B+=3){const N=(z+a[B])*4,W=(z+a[B+1])*4,K=(z+a[B+2])*4,Q=d[W]-d[N],le=d[W+1]-d[N+1],ge=d[W+2]-d[N+2],X=d[K]-d[N],ee=d[K+1]-d[N+1],ue=d[K+2]-d[N+2],ae=le*ue-ge*ee,Re=ge*X-Q*ue,Ie=Q*ee-le*X;for(const Ue of[a[B],a[B+1],a[B+2]])y[3*Ue]+=ae,y[3*Ue+1]+=Re,y[3*Ue+2]+=Ie}for(let B=0;B<n;B++){const N=Math.hypot(y[3*B],y[3*B+1],y[3*B+2])||1,W=(z+B)*4;p[W]=y[3*B]/N*127.5+127.5,p[W+1]=y[3*B+1]/N*127.5+127.5,p[W+2]=y[3*B+2]/N*127.5+127.5}}U.stop();{const D=_*n,F=h[C];let O=0,z=1/0;for(let Q=0;Q<n;Q++)d[(D+Q)*4+1]<z&&(z=d[(D+Q)*4+1],O=Q);let B=1/0,N=-1/0,W=0,K=0;for(let Q=0;Q<F;Q++){const le=d[((_+Q)*n+O)*4+2],ge=d[((_+(Q+1)%F)*n+O)*4+2];B=Math.min(B,le),N=Math.max(N,le);const X=Math.abs(ge-le)<.004?0:Math.sign(ge-le);X&&K&&X!==K&&W++,X&&(K=X)}g[M].metres=Math.max(1,W/2*2*(N-B)*(M==="run"?1.5:1))}_+=h[C]});const w=new Ve,S=new Float32Array(n*3);for(let M=0;M<n;M++)S.set([d[M*4],d[M*4+1],d[M*4+2]],M*3);w.setAttribute("position",new Pe(S,3)),w.setAttribute("uv",new Pe(o,2)),w.setIndex(a);const A=new Hn(d,kr,f,qt,fn),T=new Hn(p,kr,f,qt,Wn);return A.needsUpdate=T.needsUpdate=!0,i&&(i.colorSpace=Vn,i.needsUpdate=!0),{geo:w,posTex:A,norTex:T,verts:n,clips:g,map:i,triangles:a.length/3}}const ns=new Ae,d0=new Ae,p0=new Ae,uf=new pe;class iE{constructor(e){this.kinds=Oo.length;const t=Q2();this.anim=new ni(new Float32Array(Fr*3),3),this.anim.setUsage(Jn),t.setAttribute("aAnim",this.anim),this.standIn=new Dn(t,PA(),Fr),this.standIn.instanceMatrix.setUsage(Jn),this.standIn.setColorAt(0,uf.setRGB(1,1,1)),this.standIn.instanceColor.setUsage(Jn),this.standIn.count=0,this.standIn.frustumCulled=!1,e.add(this.standIn),this.scene=e,this.models=new Map,this.time=0}async loadModels(e=Qh("models/people/")){let t;try{const o=await Xa(e+"manifest.json");if(!o.ok)return[];t=await o.json()}catch{return[]}const n=new zx,i=[];let r=0;for(const[o,a]of Object.entries(t))try{const c=await Uf(n,e+a.base),l=[];for(const[d,p]of Object.entries(a.clips)){const x=p===a.base?c:await Uf(n,e+p),m=x.animations.find(g=>g.name.toLowerCase().includes(d))||x.animations[0];m&&l.push({name:d,clip:m})}if(!l.length)throw new Error("no animation in the model");const h=nE(c.scene,l);if(!h.map)throw new Error("no colour texture in the model");const u=new ni(new Float32Array(Fr*3),3);u.setUsage(Jn),h.geo.setAttribute("aAnim",u);const f=new Dn(h.geo,LA(h.map,h.posTex,h.norTex,h.verts,kr),Fr);f.instanceMatrix.setUsage(Jn),f.setColorAt(0,uf.setRGB(1,1,1)),f.count=0,f.frustumCulled=!1,this.scene.add(f),this.models.set(o==="player"?hf:r++,{mesh:f,anim:u,clips:h.clips,name:o}),i.push(o)}catch(c){console.warn(`character "${o}" not used:`,c.message)}return r>0&&(this.kinds=r),i}draw(e,t=0,n=null){this.time+=t;for(const a of this.models.values())a.mesh.count=0;const i=this.standIn,r=this.anim.array;let o=0;for(const a of e){const c=this.models.get(a.kind);if(c&&(a.kind===hf||!n||(a.x-n.x)**2+(a.z-n.z)**2<f0*f0)){this._drawModel(c,a);continue}if(o>=Fr)break;ns.makeRotationY(-a.h),a.tilt>0&&ns.multiply(d0.makeRotationX(a.tilt*Math.PI*.5));const l=a.scale||1;ns.multiply(p0.makeScale(l,l,l)).setPosition(a.x,a.y+(a.tilt>0?a.tilt*.13:0),a.z),i.setMatrixAt(o,ns);const h=a.kind===hf?J2:Oo[(a.kind%Oo.length+Oo.length)%Oo.length];i.setColorAt(o,uf.setRGB(h[0],h[1],h[2])),r[3*o]=a.phase,r[3*o+1]=a.tilt>0?0:Math.min(1.25,a.speed/1.6),o++}i.count=o,i.instanceMatrix.needsUpdate=!0,i.instanceColor.needsUpdate=!0,this.anim.needsUpdate=!0;for(const a of this.models.values())a.mesh.instanceMatrix.needsUpdate=!0,a.anim.needsUpdate=!0}_drawModel(e,t){const n=e.mesh,i=n.count;if(i>=Fr)return;ns.makeRotationY(-t.h),t.tilt>0&&ns.multiply(d0.makeRotationX(t.tilt*Math.PI*.5));const r=t.scale||1;ns.multiply(p0.makeScale(r,r,r)).setPosition(t.x,t.y+(t.tilt>0?t.tilt*.13:0),t.z),n.setMatrixAt(i,ns);const o=e.clips,a=t.phase/(2*Math.PI)*1.4;let c=o.walk||o.idle||o.run,l=a/c.metres;t.air>0&&o.jump?(c=o.jump,l=.27+Math.min(t.air/.64,1)*.3):t.speed<.25||t.tilt>0?(c=o.idle||c,l=o.idle?this.time/o.idle.duration+t.x*.37:0):t.speed>2.4&&o.run&&(c=o.run,l=a/c.metres);const h=e.anim.array;h[3*i]=c.start,h[3*i+1]=c.frames,h[3*i+2]=l-Math.floor(l),n.count=i+1}}const ff=(s,e)=>Math.round(s*10)*100003+Math.round(e*10),On=64,la=2*Math.PI,sE=1.4,Bo=14,Gf=s=>s-Math.round(s/la)*la,Jx=(s,e)=>s*4096+e;class rE{constructor(e){this.nodes=[],this.edges=[],this.cells=new Map,this.minX=this.minZ=1/0,this.maxX=this.maxZ=-1/0;const t=e.filter(o=>(o.k===1||o.k===2)&&o.p.length>=4),n=new Map;for(const{p:o}of t)for(let a=0;a<o.length;a+=2){const c=ff(o[a],o[a+1]);n.set(c,(n.get(c)||0)+(a===0||a===o.length-2?2:1))}const i=new Map,r=(o,a,c)=>{const l=ff(o,c);let h=i.get(l);h||i.set(l,h=[]);let u=h.find(f=>Math.abs(f.y-a)<=.5);return u||(u={y:a,out:[]},h.push(u),this.nodes.push(u)),u};for(const o of t){const a=o.p.length/2-1;let c=0;for(let l=1;l<=a;l++)l<a&&n.get(ff(o.p[2*l],o.p[2*l+1]))<2||(this._addEdge(o,c,l,r),c=l)}}_addEdge(e,t,n,i){const{p:r,y:o}=e,a=[];let c=0,l=1/0,h=1/0,u=-1/0,f=-1/0;for(let v=t;v<n;v++){const y=r[v*2],w=r[v*2+1],S=r[v*2+2],A=r[v*2+3],T=Math.hypot(S-y,A-w);if(!Number.isFinite(T))return;if(T<1e-6)continue;const M=Number.isFinite(o==null?void 0:o[v])?o[v]:0,b=Number.isFinite(o==null?void 0:o[v+1])?o[v+1]:0,C=(S-y)/T,U=(A-w)/T,D=Math.atan2(C,-U);a.push({x:y,y:M,z:w,x1:S,y1:b,z1:A,dx:C,dz:U,h:D,reverseH:Gf(D+Math.PI),length:T,start:c}),c+=T,l=Math.min(l,y,S),u=Math.max(u,y,S),h=Math.min(h,w,A),f=Math.max(f,w,A)}if(!c)return;const d=a[0],p=a[a.length-1],x=i(d.x,d.y,d.z),m=i(p.x1,p.y1,p.z1),g=Number.isFinite(e.w)&&e.w>0?e.w:2.4,_={segments:a,len:c,w:g,kind:e.k,minX:l,minZ:h,maxX:u,maxZ:f,checked:-1,blocked:!1};_.fwd={edge:_,forward:!0,to:m,startH:d.h,endH:p.h},_.rev={edge:_,forward:!1,to:x,startH:p.reverseH,endH:d.reverseH},x.out.push(_.fwd),m.out.push(_.rev),this.edges.push(_);for(const v of a){v.edge=_;const y=Math.floor(Math.min(v.x,v.x1)/On),w=Math.floor(Math.max(v.x,v.x1)/On),S=Math.floor(Math.min(v.z,v.z1)/On),A=Math.floor(Math.max(v.z,v.z1)/On);this.minX=Math.min(this.minX,y),this.maxX=Math.max(this.maxX,w),this.minZ=Math.min(this.minZ,S),this.maxZ=Math.max(this.maxZ,A);for(let T=y;T<=w;T++)for(let M=S;M<=A;M++){const b=Jx(T,M);let C=this.cells.get(b);C||this.cells.set(b,C=[]),C.push(v)}}}pose(e,t,n,i){const{edge:r,forward:o}=e,{segments:a,len:c}=r,l=o?t:c-t;let h=0,u=a.length-1;for(;h<u;){const w=h+u+1>>>1;a[w].start<=l?h=w:u=w-1}const f=a[h],d=Math.max(0,Math.min(f.length,l-f.start)),p=d/f.length;let x=f.dx,m=f.dz;const g=a[h-1],_=a[h+1],v=Math.min(1,f.length*.5);if(g){const w=Math.max(0,1-d/v)*.5;x+=(g.dx-f.dx)*w,m+=(g.dz-f.dz)*w}if(_){const w=Math.max(0,1-(f.length-d)/v)*.5;x+=(_.dx-f.dx)*w,m+=(_.dz-f.dz)*w}const y=Math.min(r.w*n,.85,t*.55,(c-t)*.55)*(o?1:-1);i.x=f.x+f.dx*d-m*y,i.z=f.z+f.dz*d+x*y,i.y=f.y+(f.y1-f.y)*p,i.h=o?f.h:f.reverseH}}class oE{constructor(e,{count:t=220,radius:n=170,kinds:i=1}={}){this.people=[],this._graph=new rE(e),this._count=Number.isFinite(t)?Math.max(0,Math.floor(t)):220,this._radius=Number.isFinite(n)?Math.max(0,n):170,this._motion=new WeakMap,this._pose={x:0,y:0,z:0,h:0},this._spawnCells=[],this._filled=!1,this._frame=0,this.setKinds(i)}setKinds(e){this._kinds=Number.isFinite(e)?Math.max(1,Math.floor(e)):1}update(e,t,n){const{people:i}=this;if(t.y>140){for(const h of i)this._motion.delete(h);i.length=0;return}const r=Number.isFinite(e)&&e>0?e:0,o=Math.min(r,.25),a=1-Math.exp(-14*o),c=1-Math.exp(-9*o),l=this._radius**2;this._frame++;for(let h=i.length-1;h>=0;h--){const u=i[h],f=this._motion.get(u);this._distance2(u,t)<=l&&(r>0&&(u.state==="down"?this._slide(u,f,r):this._walk(u,f,o,r,a,c,n)),f.life>0&&this._distance2(u,t)<=l)||(this._motion.delete(u),i[h]=i[i.length-1],i.pop())}i.length<this._count&&l>0&&this._refill(t,l,n)}knock(e,t,n){const i=this._motion.get(e);if(!i||e.state==="down")return;const r=Number.isFinite(t)?t*.35:0,o=Number.isFinite(n)?n*.35:0,a=Math.hypot(r,o);i.slideX=a>0?r/a:0,i.slideZ=a>0?o/a:0,e.speed=Math.min(a,8),i.life=Math.max(1/3,e.speed/6)+2.5+Math.random()*1.5,e.state="down",e.crossing=!1}_slide(e,t,n){if(t.life-=n,t.life<=0)return;const i=Math.min(n,e.speed/6),r=(e.speed-3*i)*i;e.x+=t.slideX*r,e.z+=t.slideZ*r,e.speed=Math.max(0,e.speed-6*i),e.tilt=Math.min(1,e.tilt+n*3)}_distance2(e,t){return(e.x-t.x)**2+(e.z-t.z)**2}_refill(e,t,n){const{_graph:i,_radius:r,_spawnCells:o}=this,a=Math.max(i.minX,Math.floor((e.x-r)/On)),c=Math.min(i.maxX,Math.floor((e.x+r)/On)),l=Math.max(i.minZ,Math.floor((e.z-r)/On)),h=Math.min(i.maxZ,Math.floor((e.z+r)/On)),u=this._filled?(r*.65)**2:0;o.length=0;for(let d=a;d<=c;d++){const p=Math.max(Math.abs(d*On-e.x),Math.abs((d+1)*On-e.x))+.85;for(let x=l;x<=h;x++){const m=Math.max(Math.abs(x*On-e.z),Math.abs((x+1)*On-e.z))+.85;if(p*p+m*m<u)continue;const g=i.cells.get(Jx(d,x));g&&o.push(g)}}if(!o.length)return;const f=this._filled?24:Math.max(400,this._count*10);for(let d=0;d<f&&this.people.length<this._count;d++){const p=o[Math.floor(Math.random()*o.length)],x=p[Math.floor(Math.random()*p.length)];this._spawn(x,e,u,t,n)}this.people.length&&(this._filled=!0)}_spawn(e,t,n,i,r){const o=t.x-e.x,a=t.z-e.z,c=o*e.dz-a*e.dx,l=i-c*c;if(l<=0)return;const h=o*e.dx+a*e.dz,u=Math.sqrt(l),f=Math.max(0,h-u),d=Math.min(e.length,h+u);if(d<=f)return;const p=e.edge,x=Math.random()<.5?p.fwd:p.rev,m=e.start+f+(d-f)*Math.random(),g=x.forward?m:p.len-m,_=.15+Math.random()*.15,v=this._pose;this._graph.pose(x,g,_,v);const y=this._distance2(v,t);if(y<n||y>i||p.kind===2&&this._carsNear(p,r))return;const w=(Math.random()<1/12?2.8:1.1)+Math.random()*.6,S={x:v.x,y:v.y,z:v.z,h:v.h,speed:w,phase:Math.random()*la,kind:Math.floor(Math.random()*this._kinds),scale:.92+Math.random()*.16,state:"walk",crossing:p.kind===2,tilt:0};this._motion.set(S,{route:x,s:g,lane:_,pace:w,next:null,wait:0,patience:1.5+Math.random()*2.5,life:1,slideX:0,slideZ:0}),this.people.push(S)}_next(e){const t=e.to.out,n=e.forward?e.edge.rev:e.edge.fwd;if(t.length===1)return n;let i=0,r=n;for(const o of t){if(o===n)continue;const a=1+.75*Math.max(0,Math.cos(o.startH-e.endH));i+=a,Math.random()*i<a&&(r=o)}return r}_walk(e,t,n,i,r,o,a){if(e.state==="wait"){if(t.wait-=i,t.wait>0&&this._carsNear(t.next.edge,a))return;t.route=t.next,t.next=null,t.s=0,e.state="walk"}let c=t.pace*n;for(;c>=t.route.edge.len-t.s;){c-=t.route.edge.len-t.s;const d=this._next(t.route);if(t.route.edge.kind!==2&&d.edge.kind===2&&this._carsNear(d.edge,a)){t.s=t.route.edge.len,t.next=d,t.wait=t.patience,e.state="wait";break}t.route=d,t.s=0}e.state==="walk"&&(t.s+=c);const l=this._pose;this._graph.pose(t.route,t.s,t.lane,l);const h=(l.x-e.x)*r,u=(l.y-e.y)*r,f=(l.z-e.z)*r;e.x+=h,e.y+=u,e.z+=f,e.h=Gf(e.h+Gf(l.h-e.h)*o),e.phase=(e.phase+Math.sqrt(h*h+u*u+f*f)*la/sE)%la,e.crossing=t.route.edge.kind===2,e.speed=e.state==="walk"?t.pace:0}_carsNear(e,t){if(e.checked===this._frame)return e.blocked;e.checked=this._frame,e.blocked=!1;for(const n of t)if(!(n.v<=2||n.x<e.minX-Bo||n.x>e.maxX+Bo||n.z<e.minZ-Bo||n.z>e.maxZ+Bo))for(const i of e.segments){const r=n.x-i.x,o=n.z-i.z,a=Math.max(0,Math.min(i.length,r*i.dx+o*i.dz)),c=i.y+(i.y1-i.y)*(a/i.length);if(!(Math.abs(n.y-c)>3)&&(r-a*i.dx)**2+(o-a*i.dz)**2<=Bo**2)return e.blocked=!0,!0}return!1}}function aE(s,e){const t=new Set,n=Rx();t.records=[];for(const[i,r]of e.landmarks.entries()){const o=[],a=(f,d,p=0,x=0,m=0)=>{const g=Math.min(f,d)*m;return(g?[[-f/2+g,-d/2],[f/2-g,-d/2],[f/2,-d/2+g],[f/2,d/2-g],[f/2-g,d/2],[-f/2+g,d/2],[-f/2,d/2-g],[-f/2,-d/2+g]]:[[-f/2,-d/2],[f/2,-d/2],[f/2,d/2],[-f/2,d/2]]).flatMap(([v,y])=>[r.x+(v+p)*Math.cos(r.a)-(y+x)*Math.sin(r.a),r.z+(v+p)*Math.sin(r.a)+(y+x)*Math.cos(r.a)])},c=(f,d,p,x,{c:m=9087929,g=1,dx:_=0,dz:v=0,chamfer:y=0,r:w=0}={})=>{o.push({p:a(f,d,_,v,y),m:p,h:p+x,c:m,g,st:g?3:4,s:i*133+37,...w?{r:w}:{}})},l=r.L,h=r.W;if(r.id==="pingan"){c(l,h,0,28,{c:10399413}),c(l*.9,h*.9,28,447,{chamfer:.19}),c(l*.85,h*.85,475,56,{chamfer:.2}),c(l*.74,h*.74,531,31,{chamfer:.22}),c(l*.67,h*.67,562,r.h-562,{chamfer:.22,r:r.h-562});for(const[f,d]of[[-.33,-.45],[.33,-.45],[-.33,.45],[.33,.45],[-.45,-.33],[.45,-.33],[-.45,.33],[.45,.33]])c(1.8,1.8,28,447,{dx:f*l,dz:d*h,g:0,c:13095379})}else if(r.id==="civic"){c(l*.35,h*.83,0,42,{dx:-l*.31,c:13024426,g:0}),c(l*.35,h*.83,0,42,{dx:l*.31,c:13024426,g:0}),c(l*.2,h*.47,0,77,{c:10897205,g:0});for(let f=0;f<34;f++){const d=(f/33-.5)*l,p=53+21*Math.pow(Math.abs(d)/(l/2),1.8);c(l/33+1,h*1.05,p,4,{dx:d,c:6323334,g:0})}}else if(r.id==="stock")c(l*.89,h*.83,36,35,{c:11582144,g:0}),c(l*.39,h*.52,0,245,{c:8561839});else if(r.id==="exhibition"){c(l*.98,h*.95,0,27,{c:12567231,g:0}),c(l*.21,h*.9,27,22,{c:9217715});for(let f=0;f<9;f++)c(l*.075,h*.83,27,8,{dx:(f-4)*l*.105,c:14737365,g:0})}else if(r.id==="library"){c(l,h*.9,0,34,{c:10271168}),c(l*.94,h*.97,34,8,{c:13555927,g:0});for(let f=0;f<12;f++)c(1.5,h*.99,4,36,{dx:(f/11-.5)*l*.94,c:14277588,g:0})}else if(r.id==="concert")c(l,h,0,24,{c:11373656,g:0}),c(l*.46,h*.75,24,16,{dx:-l*.24,c:13476964,g:0}),c(l*.4,h*.8,24,12,{dx:l*.25,c:13476964,g:0});else continue;const u=JA(o,n);u.name=`shenzhen-${r.id}`,u.layers.enable(1),s.add(u),t.add(i),t.records.push(...o)}return t}function cE({canvas:s,joystick:e,stick:t,buttons:n,player:i,onActivate:r,windowTarget:o=window,documentTarget:a=document}){let c=null,l=null;const h=new Map,u=[];i.touchAxes??(i.touchAxes={f:0,r:0}),i.touchKeys??(i.touchKeys=new Set);const f=(v,y,w)=>{v.addEventListener(y,w,{passive:!1}),u.push(()=>v.removeEventListener(y,w))},d=(v,y)=>{try{v.setPointerCapture(y)}catch{}},p=(v,y)=>{try{v.hasPointerCapture(y)&&v.releasePointerCapture(y)}catch{}},x=(v,y)=>{t.style.transform=`translate3d(${v}px, ${y}px, 0)`};function m(v){if(v.pointerId!==l)return;v.preventDefault();const y=e.getBoundingClientRect(),w=Math.max(20,Math.min(y.width,y.height)/2-26);let S=v.clientX-y.left-y.width/2,A=v.clientY-y.top-y.height/2;const T=Math.hypot(S,A),M=Math.min(1,w/(T||1));S*=M,A*=M;const b=Math.max(0,(Math.min(1,T/w)-.12)/.88);i.touchAxes.r=T?S/(Math.hypot(S,A)||1)*b:0,i.touchAxes.f=T?-A/(Math.hypot(S,A)||1)*b:0,x(S,A)}f(e,"pointerdown",v=>{l!==null||v.pointerType==="mouse"&&v.button!==0||(v.preventDefault(),r(v),l=v.pointerId,d(e,l),e.classList.add("engaged"),m(v))}),f(e,"pointermove",m),f(s,"pointerdown",v=>{!["touch","pen"].includes(v.pointerType)||c!==null||(v.preventDefault(),r(v),c={id:v.pointerId,x:v.clientX,y:v.clientY},d(s,c.id))}),f(s,"pointermove",v=>{if(v.pointerId!==(c==null?void 0:c.id))return;v.preventDefault();const y=s.getBoundingClientRect().width,w=2.4/(Math.max(320,y)*.0022);i.look((v.clientX-c.x)*w,(v.clientY-c.y)*w),c.x=v.clientX,c.y=v.clientY});for(const v of n)f(v,"pointerdown",y=>{v.disabled||y.pointerType==="mouse"&&y.button!==0||(y.preventDefault(),r(y),h.set(y.pointerId,{button:v,code:v.dataset.key}),i.touchKeys.add(v.dataset.key),v.classList.add("engaged"),d(v,y.pointerId))});function g(v){if(v.pointerId===l){const w=l;l=null,i.touchAxes.f=i.touchAxes.r=0,x(0,0),e.classList.remove("engaged"),p(e,w)}if(v.pointerId===(c==null?void 0:c.id)){const w=c.id;c=null,p(s,w)}const y=h.get(v.pointerId);y&&(h.delete(v.pointerId),[...h.values()].some(w=>w.code===y.code)||i.touchKeys.delete(y.code),[...h.values()].some(w=>w.button===y.button)||y.button.classList.remove("engaged"),p(y.button,v.pointerId))}for(const v of[s,e,...n])for(const y of["pointerup","pointercancel","lostpointercapture"])f(v,y,g);f(o,"pointerup",g),f(o,"pointercancel",g);function _(){const v=[...h.keys(),...c?[c.id]:[],...l!==null?[l]:[]];for(const y of v)g({pointerId:y});i.touchKeys.clear(),i.touchAxes.f=i.touchAxes.r=0,x(0,0)}return f(o,"blur",_),f(o,"orientationchange",_),f(a,"visibilitychange",()=>{a.hidden&&_()}),{reset:_,dispose(){_();for(const v of u)v()}}}const df={pingan:["平安金融中心","599.1 米的城市坐标。绕到另一面，看看福田的天际线。"],civic:["市民中心","从舒展的屋顶，望向深圳的城市中轴。"],exhibition:["深圳会展中心","沿着福田的街道，走近这座城市的会客厅。"],stock:["深圳证券交易所","悬浮裙楼与竖直塔身，构成另一种城市尺度。"],library:["深圳图书馆","从玻璃幕墙与开阔广场间，寻找城市的安静一面。"],concert:["深圳音乐厅","落在城市中轴上的一抹暖金色。"],lianhua:["莲花山公园","把镜头放慢，看看城市中轴线两旁的绿色。"]};function lE(s){const{city:e,player:t,camera:n,env:i,nav:r,cars:o,loose:a,Vehicle:c,overlay:l,audio:h}=s,u=O=>document.getElementById(O),f=matchMedia("(prefers-reduced-motion: reduce)").matches,d=Object.keys(df).map(O=>e.places.find(z=>z.id===O)).filter(Boolean);let p=!1,x=0,m=-1,g=0,_=0,v=null;const y=new I,w=O=>{u("toast").textContent=O,u("toast").classList.add("show"),clearTimeout(g),g=setTimeout(()=>u("toast").classList.remove("show"),3500)};function S(){var O;(O=document.exitPointerLock)==null||O.call(document),t.active=!1,t.keys.clear(),v==null||v.reset(),l.classList.add("hidden")}function A(){p=!1,u("tour-button").textContent="自动巡游",u("tour-button").setAttribute("aria-pressed","false")}function T(){t.vehicle&&(t.vehicle.vx=t.vehicle.vz=0,t.vehicle.dark=!0,t.vehicle=null),t.mode="fly",t.vel.set(0,0,0)}function M(O){if(!O)return;const[z,B]=df[O.id]||[O.zh||O.n,"在深圳，换一个角度。"];u("view-name").textContent=z,u("view-detail").textContent=B,document.querySelectorAll("[data-place]").forEach(N=>N.classList.toggle("selected",N.dataset.place===O.id))}function b(O,z=0){const B=O.id==="pingan"?700:O.id==="lianhua"?820:600,N=O.id==="pingan"?390:O.id==="lianhua"?420:250,W=z+(O.id==="civic"?0:Math.PI*.68);return{x:O.x+Math.sin(W)*B,z:O.z+Math.cos(W)*B,y:N,targetY:O.id==="pingan"?280:Math.max(20,O.h*.4)}}function C(O){A(),S(),T(),M(O),r.setDestination(null);const z=b(O);t.pos.set(z.x,z.y,z.z),t.yaw=Math.atan2(O.x-z.x,z.z-O.z),t.pitch=Math.atan2(z.targetY-z.y,Math.hypot(O.x-z.x,O.z-z.z)),t.update(0),l.classList.add("hidden")}function U(){d.length&&(S(),T(),p=!0,x=0,m=-1,u("tour-button").textContent="暂停巡游",u("tour-button").setAttribute("aria-pressed","true"))}const D=u("landmark-list");for(const O of d){const z=document.createElement("button");z.dataset.place=O.id;const B=document.createElement("span");B.textContent=df[O.id][0];const N=document.createElement("small");N.textContent=O.id==="pingan"?"599.1 m":O.id==="lianhua"?"PARK":"LANDMARK",z.append(B,N),z.onclick=()=>C(O),D.append(z)}document.querySelectorAll("#toolbar button,#mode-switch button,#help button,#start-button,#intro-tour").forEach(O=>O.disabled=!1),u("intro-tour").onclick=O=>{O.stopPropagation(),U()},u("start-button").onclick=O=>{O.stopPropagation(),A(),s.start(O)},u("tour-button").onclick=()=>p?(A(),w("巡游已暂停，点击画面即可自由漫游。")):U(),u("time-button").onclick=()=>{s.setNight(s.getNight()?0:1)},u("search-button").onclick=()=>{A(),l.classList.add("hidden"),r.openSearch()},u("close-search").onclick=()=>r.closeSearch(),u("help-button").onclick=()=>{u("help").hidden=!u("help").hidden,u("help-button").setAttribute("aria-expanded",String(!u("help").hidden))},h.setMuted(!0),u("mute-button").onclick=()=>{h.unlock(),h.setMuted(!h.muted)},u("show-button").onclick=()=>{A(),l.classList.add("hidden"),t.active=!0,h.unlock(),s.fireLight(),t.active=!1,u("help").hidden=!0,w("灯光秀已启动 · 天空中的 SHENZHEN 正在集合")};function F(){var B;let O=null,z=1/0;for(const N of e.roads)if(!(N.k!==0||(B=N.y)!=null&&B.some(W=>W>1)))for(let W=0;W<N.p.length-2;W+=2){const K=(N.p[W]+N.p[W+2])/2,Q=(N.p[W+1]+N.p[W+3])/2,le=N.p[W+2]-N.p[W],ge=N.p[W+3]-N.p[W+1],X=Math.hypot(le,ge);if(X<8)continue;const ee=K-ge/X*(N.w/2+1.6),ue=Q+le/X*(N.w/2+1.6),ae=(ee-t.pos.x)**2+(ue-t.pos.z)**2;ae<z&&!t.colliders.hit(ee,ue,.7,2,.4)&&(z=ae,O={x:ee,z:ue,h:Math.atan2(le,-ge)})}return O}for(const O of document.querySelectorAll("[data-mode]"))O.onclick=()=>{A(),S();const z=O.dataset.mode;if(T(),z==="walk"){const B=F();if(!B)return w("附近暂时没有可落地的街道。");t.pos.set(B.x,1.7,B.z),t.yaw=B.h,t.pitch=-.08,t.mode="walk",w("已到街边。点击画面，用 W A S D 开始步行。")}else if(z==="drive"){const B=o.parkedNear(t.pos.x,t.pos.z,6e3,[]).filter(K=>!K.gone);B.sort((K,Q)=>(K.x-t.pos.x)**2+(K.z-t.pos.z)**2-((Q.x-t.pos.x)**2+(Q.z-t.pos.z)**2));const N=B[0];if(!N)return w("附近暂时没有可用车辆，请换个街区。");o.removeParked(N);const W=new c(N.type,N.tint,N.x,N.z,N.h);a.push(W),t.enter(W),t.pos.set(N.x,2,N.z),w("已上车。点击画面，W 油门，S 刹车。")}else t.pos.y=Math.max(t.pos.y,70),w("飞行模式。点击画面开始，Space 上升，Q 下降。");t.update(0)};return v=cE({canvas:u("scene"),joystick:u("touch-joystick"),stick:u("touch-stick"),buttons:[...document.querySelectorAll("#touch-controls [data-key]")],player:t,onActivate(){A(),l.classList.add("hidden"),t.active=!0,h.unlock(),u("mouse-hint").textContent="单指滑动画面转向，左侧摇杆移动"}}),window.addEventListener("keydown",O=>{["KeyW","KeyA","KeyS","KeyD","KeyV","Space","Escape"].includes(O.code)&&A()}),u("scene").addEventListener("mousedown",A),window.addEventListener("blur",()=>t.keys.clear()),M(d.find(O=>O.id==="pingan")),f&&w("已按系统设置减少巡游镜头运动。"),{update(O){if(_+=O,_>.3){_=0,u("touch-up").textContent=t.mode==="drive"?"手刹":t.mode==="walk"?"跳跃":"上升",u("touch-up").setAttribute("aria-label",u("touch-up").textContent),u("touch-down").hidden=t.mode!=="fly";for(const K of document.querySelectorAll("[data-mode]"))K.setAttribute("aria-pressed",String(K.dataset.mode===t.mode));const W=!!s.getNight();u("time-button").textContent=W?"切换白天":"切换夜景",u("time-button").setAttribute("aria-pressed",String(W)),u("mute-button").textContent=h.muted?"开启声音":"静音",u("mute-button").setAttribute("aria-pressed",String(h.muted))}if(!p)return;x+=O;const z=Math.floor(x/18)%d.length,B=d[z];z!==m&&(m=z,M(B),r.setDestination(null));const N=b(B,f?0:x%18*.018);y.set(N.x,N.y,N.z),n.position.lerp(y,1-Math.exp(-O*(f?9:.7))),n.lookAt(B.x,N.targetY,B.z),t.pos.copy(n.position),t.yaw=Math.atan2(B.x-t.pos.x,t.pos.z-B.z),t.pitch=Math.atan2(N.targetY-t.pos.y,Math.hypot(B.x-t.pos.x,B.z-t.pos.z))}}}const hE="Queensboro Bridge",Qx=.15-.9,uE=32,m0=13,il=48,tn=1e-6,ei=(s,e,t)=>s+(e-s)*t;class hh{constructor(){Jd(this,"cells",new Map)}add(e,t,n,i=t,r=n){this.visit(t,n,i,r,o=>{this.cells.has(o)||this.cells.set(o,[]),this.cells.get(o).push(e)})}near(e,t,n){const i=new Set;return this.visit(e-n,t-n,e+n,t+n,r=>{for(const o of this.cells.get(r)??[])i.add(o)}),i}visit(e,t,n,i,r){for(let o=Math.floor(t/il);o<=Math.floor(i/il);o++)for(let a=Math.floor(e/il);a<=Math.floor(n/il);a++)r(a+65536*o)}}function ev(s){var t,n;const e=[];for(let i=0;i+3<s.p.length;i+=2){const r=s.p[i],o=s.p[i+1],a=s.p[i+2],c=s.p[i+3],l=((t=s.y)==null?void 0:t[i/2])??0,h=((n=s.y)==null?void 0:n[i/2+1])??0,u=Math.hypot(a-r,c-o);u>tn&&e.push({x:r,z:o,y:l,ex:a,ez:c,ey:h,length:u,w:s.w,road:s})}return e}function tv(s,e,t){const{x:n,z:i,y:r,ex:o,ez:a,ey:c,length:l}=s,h=e?{x:n,z:i,y:r,ex:o,ez:a,ey:c}:{x:o,z:a,y:c,ex:n,ez:i,ey:r},u=e?1:-1;return{...s,...h,s:t,tx:u*(o-n)/l,tz:u*(a-i)/l}}function nv(s){const e=new Map,t=[],n=new Set;for(const r of s){const o=r.edges[0],a=r.edges.at(-1);r.keys=[`${o.x},${o.z},${o.y},${r.road.k}`,`${a.ex},${a.ez},${a.ey},${r.road.k}`];for(const c of r.keys)e.has(c)||e.set(c,[]),e.get(c).push(r)}function i(r,o){const a=[];let c=0;for(;r&&!n.has(r);){n.add(r);const l=r.keys[0]===o,h=f=>{a.push(tv(f,l,c)),c+=f.length};if(l)for(const f of r.edges)h(f);else for(let f=r.edges.length-1;f>=0;f--)h(r.edges[f]);o=r.keys[l?1:0];const u=e.get(o);r=u.length===2?u.find(f=>!n.has(f)):null}t.push({edges:a,length:c})}for(const[r,o]of e)if(o.length!==2)for(const a of o)n.has(a)||i(a,r);for(const r of s)n.has(r)||i(r,r.keys[0]);return t}function zs(s,e){let t=0,n=s.edges.length-1;for(;t<n;){const o=t+n+1>>1;s.edges[o].s<=e?t=o:n=o-1}const i=s.edges[t],r=(e-i.s)/i.length;return{x:ei(i.x,i.ex,r),z:ei(i.z,i.ez,r),y:ei(i.y,i.ey,r),tx:i.tx,tz:i.tz,w:i.w,road:i.road}}function uh(s,e){const t=[];for(const n of s.edges){if(Math.max(n.y,n.ey)<=e)continue;const i=n.y>e&&n.ey>e?0:n.length*(e-n.y)/(n.ey-n.y),r=n.s+(n.y>e?0:i),o=n.s+(n.ey>e?n.length:i),a=t.at(-1);a&&Math.abs(a[1]-r)<tn?a[1]=o:t.push([r,o])}return t}function Bd(s,e,t=0){s.add(e,Math.min(e.x,e.ex)-t,Math.min(e.z,e.ez)-t,Math.max(e.x,e.ex)+t,Math.max(e.z,e.ez)+t)}function Wf(s,e,t){if(Math.max(s.y,s.ey)<e||Math.min(s.y,s.ey)>t)return null;if(Math.min(s.y,s.ey)>=e&&Math.max(s.y,s.ey)<=t)return s;const n=(e-s.y)/(s.ey-s.y),i=(t-s.y)/(s.ey-s.y),r=Math.max(0,Math.min(n,i)),o=Math.min(1,Math.max(n,i));return{...s,x:ei(s.x,s.ex,r),z:ei(s.z,s.ez,r),ex:ei(s.x,s.ex,o),ez:ei(s.z,s.ez,o)}}function fE(s,e){for(const t of ev(e)){const n=Wf(t,-1/0,.3);n&&Bd(s,n,e.w/2+.25)}}function dE(s){let e=1/0,t=1/0,n=-1/0,i=-1/0;for(let r=0;r<s.length;r+=2)e=Math.min(e,s[r]),n=Math.max(n,s[r]),t=Math.min(t,s[r+1]),i=Math.max(i,s[r+1]);return{x0:e,z0:t,x1:n,z1:i}}function g0(s,e,t){let n=!1;for(let i=0,r=t.length-2;i<t.length;r=i,i+=2){const o=t[i+1],a=t[r+1];o>e!=a>e&&s<t[i]+(t[r]-t[i])*(e-o)/(a-o)&&(n=!n)}return n}function pf(s,e,t,n,i,r,o,a=0){const c=(n-s.x)*s.tx+(i-s.z)*s.tz,l=(i-s.z)*s.tx-(n-s.x)*s.tz,h=(r-s.x)*s.tx+(o-s.z)*s.tz,u=(o-s.z)*s.tx-(r-s.x)*s.tz,f=e+a,d=t+a;return Math.min(c,h)<=f&&Math.max(c,h)>=-f&&Math.min(l,u)<=d&&Math.max(l,u)>=-d&&Math.abs(c*u-l*h)<=f*Math.abs(u-l)+d*Math.abs(h-c)}function pE(s){const e=[],t=new hh;for(const i of s)if(!(i.k!=="water"||i.p.length<6)){e.push({...i,...dE(i.p)});for(const r of[i.p,...i.o??[]])for(let o=0,a=r.length-2;o<r.length;a=o,o+=2)Bd(t,{x:r[a],z:r[a+1],ex:r[o],ez:r[o+1]})}return{edges:t,contains:(i,r)=>e.some(o=>{var a;return i>=o.x0&&i<=o.x1&&r>=o.z0&&r<=o.z1&&g0(i,r,o.p)&&!((a=o.o)!=null&&a.some(c=>g0(i,r,c)))})}}function mE(s,e,t){const n=[e,s.length];for(const a of s.edges)if(!(a.s+a.length<=e))for(const c of t.edges.near((a.x+a.ex)/2,(a.z+a.ez)/2,a.length/2)){const l=c.ex-c.x,h=c.ez-c.z,u=a.tx*h-a.tz*l;if(Math.abs(u)<tn)continue;const f=c.x-a.x,d=c.z-a.z,p=(f*h-d*l)/u,x=(f*a.tz-d*a.tx)/u;p>=0&&p<=a.length&&x>=0&&x<=1&&a.s+p>e+tn&&a.s+p<s.length-tn&&n.push(a.s+p)}n.sort((a,c)=>a-c);const i=n.filter((a,c)=>!c||a-n[c-1]>tn),r=[];let o;for(let a=1;a<i.length;a++){const c=zs(s,(i[a-1]+i[a])/2),l=t.contains(c.x,c.z);a>1&&o!==l&&r.push(i[a-1]),o=l}return r}function iv(s,e){const t=e.x-s.x,n=e.z-s.z,i=e.ex-e.x,r=e.ez-e.z,o=i*s.tx+r*s.tz;if(Math.abs(o)<e.length*.92)return null;const a=-(t*s.tx+n*s.tz)/o;return a<-tn||a>1+tn?null:{y:ei(e.y,e.ey,a),offset:(n+r*a)*s.tx-(t+i*a)*s.tz}}function gE(s,e,t,n,i,r){const o=[],a=new hh;for(const p of e){const x=uh(p,.3);for(const[m,g]of uh(p,3)){const[_,v]=x.find(([T,M])=>T<=m+tn&&M>=g-tn),y=Math.max(m,zs(p,_).y<=.3+tn?_+7:_),w=Math.min(g,zs(p,v).y<=.3+tn?v-7:v);if(w-y<2)continue;const S=Math.max(1,Math.round((w-y)/uE)),A=(w-y)/S;for(let T=0;T<S;T++){const M=y+(T+.5)*A;o.push({path:p,s:M,slide:A/2-1,y:zs(p,M).y})}}}o.sort((p,x)=>x.y-p.y);const c=p=>[...a.near(p.x,p.z,m0)].some(x=>Math.hypot(p.x-x.x,p.z-x.z)<m0),l=(p,x,m)=>i.contains(p.x,p.z)||[...i.edges.near(p.x,p.z,Math.hypot(x,m))].some(g=>pf(p,x,m,g.x,g.z,g.ex,g.ez)),h=(p,x,m)=>[...n.near(p.x,p.z,Math.hypot(x,m))].some(g=>pf(p,x,m,g.x,g.z,g.ex,g.ez,g.w/2+.25)),u=p=>r.some(x=>Math.hypot(x.x-p.x,x.z-p.z)<21),f=(p,x,m,g)=>g.some(_=>pf(p,x,m,_.x,_.z,_.ex,_.ez,_.w/2+.25));let d=0;for(const{path:p,s:x,slide:m}of o){const g=zs(p,x);if(!c(g))for(const _ of[0,4,-4,8,-8,12,-12]){if(Math.abs(_)>m)continue;const v=_?zs(p,x+_):g;if(v.y<=3||c(v)||u(v)||i.contains(v.x,v.z))continue;const y=v.y+Qx,w=Math.min(1.35,.55+v.w*.045),S=y-w,A=v.w*.43;let T=-A,M=A;const b=[],C=[];for(const B of t.near(v.x,v.z,24)){if(B.road===v.road)continue;const N=iv(v,B);if(N&&Math.abs(N.y-v.y)<=.2&&Math.abs(N.offset)<=Math.min(13,(v.w+B.w)/2+2)&&(T=Math.min(T,Math.max(-14,N.offset-B.w*.43)),M=Math.max(M,Math.min(14,N.offset+B.w*.43))),B.road.k===0){const W=Wf(B,.3,v.y-.75);W&&b.push(W);const K=Wf(B,Math.max(.3,S-4.8-.15),v.y-.75);K&&C.push(K)}}const U=Math.max(.85,Math.min(10,(M-T)*.5)),D=Math.max(1.35,Math.min(3.6,v.w*.2)),F=D+.8,O=[[T,M]];(T<-A||M>A)&&O.push([-A,A]);let z=!1;for(const B of[0,2,-2,4,-4,6,-6,8,-8]){if(B&&(!b.length||Math.abs(B)>Math.max(4,v.w*.8)))continue;const N=B?Ta(v,0,B):v,W=D/2,K=U/2;if(!(c(N)||u(N)||l(N,W,K)||h(N,W,K)||f(N,W,K,b))){for(const[Q,le]of O){const ge=Math.min(Q,B-K-.15),X=Math.max(le,B+K+.15),ee=Ta(v,0,(ge+X)/2),ue=(X-ge)/2;if(!(l(ee,F/2,ue)||h(ee,F/2,ue)||f(ee,F/2,ue,C))){s.pier(N,ee,S,y,D,U,F,ue*2),a.add(N,N.x,N.z),B&&a.add(v,v.x,v.z),d++,z=!0;break}}if(z)break}}if(z)break}}return d}function Ta(s,e,t){return{...s,x:s.x+e*s.tx-t*s.tz,z:s.z+e*s.tz+t*s.tx}}function xE(s,e,t){let n=1/0,i=0;for(const r of s.edges){const o=Math.max(0,Math.min(r.length,(e-r.x)*r.tx+(t-r.z)*r.tz)),a=Math.hypot(e-r.x-o*r.tx,t-r.z-o*r.tz);a<n&&(n=a,i=r.s+o)}return{station:i,distance:n}}function vE(s,e){var x;if(!s.length)return null;const t=nv(s),n=m=>Math.max(m.edges[0].x,m.edges.at(-1).ex);t.sort((m,g)=>n(g)-n(m)||g.length-m.length);let i=t[0];i.edges[0].x>i.edges.at(-1).ex&&(i={...i,edges:i.edges.slice().reverse().map(m=>tv(m,!1,Math.max(0,i.length-m.s-m.length)))});const r=s.flatMap(m=>m.edges),o=[];for(const m of r)if(m.road.k===0)for(const[g,_,v]of[[m.x,m.z,m.y],[m.ex,m.ez,m.ey]]){const{station:y,distance:w}=xE(i,g,_);w<=22&&o.push({station:y,y:v})}const a=Math.max(...o.length?o.map(m=>m.y):i.edges.map(m=>Math.max(m.y,m.ey)));if(a<=3)return null;const c=o.length?Math.min(...o.filter(m=>m.y>=a-.25).map(m=>m.station)):uh(i,a-.25)[0][0],l=uh(i,3).find(([m,g])=>m<=c&&c<=g);if(!l||l[1]-c<2)return null;const h=((x=i.edges.find(m=>m.s>=c&&m.s<Math.min(c+8,l[1]-2)))==null?void 0:x.s)??c;i={...i,length:l[1]};const u=mE(i,h,e);function f(m){const g=zs(i,m);let _=g.y,v=g.y,y=13;for(const M of r){const b=iv(g,M);!b||b.y<=3||Math.abs(b.offset)>15||(_=Math.min(_,b.y),v=Math.max(v,b.y),y=Math.max(y,Math.abs(b.offset)+M.w/2+1.5))}const w=_+.15-.35,S=Math.max(v,Math.min(a,_+11))+8.5;let A=0;for(let M=0;M<u.length;M++){const b=u[M],C=M?(u[M-1]+b)/2:h,U=M+1<u.length?(b+u[M+1])/2:i.length,D=m<b?(m-C)/(b-C):(U-m)/(U-b);A=Math.max(A,D)}const T=S+Math.min(32,Math.max(14,_*1.3))*A**1.25;return{...g,s:m,bottom:w,top:T,lower:_,halfWidth:y}}const d=[h,...u,i.length];for(let m=1;m<u.length;m++)d.push((u[m-1]+u[m])/2);for(const m of i.edges)m.s>h&&m.s<i.length&&d.push(m.s);d.sort((m,g)=>m-g);const p=[f(h)];for(let m=1;m<d.length;m++){const g=d[m-1],_=d[m];if(_-g<tn)continue;const v=Math.ceil((_-g)/18);for(let y=1;y<=v;y++)p.push(f(ei(g,_,y/v)))}return{panels:p,towers:u.map(f)}}const vl=12628629,$r=11115908,sl=10261117,yl=(s,e)=>({...s,y:e});function yE(s,e){let t;for(const n of e){const i=[-1,1].map(c=>Ta(n,0,c*n.halfWidth)),r=i.map(c=>yl(c,n.top)),o=i.map(c=>yl(c,n.bottom));for(let c=0;c<2;c++)s.beam(o[c],r[c],.8,$r);s.beam(r[0],r[1],.88,vl);const a=i.map(c=>yl(c,n.lower-1));if(s.beam(a[0],a[1],.55,$r),t){for(let c=0;c<2;c++){s.beam(t.top[c],r[c],1.25,vl),s.beam(t.bottom[c],o[c],1.15,vl);const l=n.top>t.height;s.beam(l?t.bottom[c]:t.top[c],l?r[c]:o[c],.84,$r)}s.beam(t.top[0],r[1],.48,sl),s.beam(t.top[1],r[0],.48,sl),s.beam(t.floor[0],a[1],.42,sl),s.beam(t.floor[1],a[0],.42,sl)}t={top:r,bottom:o,floor:a,height:n.top}}}function _E(s,e){const t=e.lower+Qx,n=Math.min(1.6,t*.22),i=2*e.halfWidth;s.tower(e,0,n,12.5,i+8,8748653),s.tower(e,n,t-.65,10,i+6,10787720),s.tower(e,t-.65,t,11,i+7,12103063);for(const r of[-1,1]){const o=Ta(e,0,r*e.halfWidth);s.tower(o,t,t+.45,5.9,5.9,12103063);const a=h=>{const u=ei(2.3,1.25,h),f=ei(t+.45,e.top,h);return[[-u,-u],[u,-u],[u,u],[-u,u]].map(([d,p])=>yl(Ta(o,d,p),f))},c=Math.max(1,Math.ceil((e.top-t)/7));let l=a(0);for(let h=1;h<=c;h++){const u=a(h/c);for(let f=0;f<4;f++){const d=(f+1)%4;s.beam(l[f],u[f],.78,vl),s.beam(u[f],u[d],.43,$r),s.beam(l[f],u[d],.41,$r),s.beam(l[d],u[f],.41,$r)}l=u}s.tower(o,e.top,e.top+.55,3.7,3.7,12628629),s.tower(o,e.top+.55,e.top+1.25,2.45,2.45,11971216),s.tower(o,e.top+1.25,e.top+2.55,1.1,1.1,12628629),s.tower(o,e.top+2.55,e.top+3.45,.42,.42,13812902)}}function ME(){const s=new Map,e=new I,t=new I,n=new I,i=new I,r=new I,o=new yt,a=new Ae,c=new Ae;let l=0;function h(f,d,p,x,m,g,_,v){s.has(f)||s.set(f,[]),s.get(f).push({matrix:c.compose(i.set(d,p,x),o,r.set(m,g,_)).clone(),colour:v})}function u(f,d,p,x,m,g,_){o.setFromAxisAngle(e.set(0,1,0),Math.atan2(-d.tz,d.tx)),h(f,d.x,(p+x)/2,d.z,m,x-p,g,_)}return{pier(f,d,p,x,m,g,_,v){const y=`Bridge piers ${Math.floor(f.x/500)},${Math.floor(f.z/500)}`;u(y,f,0,p,m,g,10459532),u(y,d,p,x,_,v,11709083)},tower:(...f)=>u("Queensboro tower masonry and trim",...f),beam(f,d,p,x){e.set(d.x-f.x,d.y-f.y,d.z-f.z);const m=e.length();m<=tn||(e.divideScalar(m),t.set(e.z,0,-e.x),t.lengthSq()<tn*tn?t.set(1,0,0):t.normalize(),n.crossVectors(t,e).normalize(),o.setFromRotationMatrix(a.makeBasis(t,e,n)),h("Queensboro steel",(f.x+d.x)/2,(f.y+d.y)/2,(f.z+d.z)/2,p,m,p,x),l++)},flush(f){if(!s.size)return{members:l,triangles:0};const d=new bi(1,1,1);d.deleteAttribute("uv");const p=new Uint8Array(d.attributes.position.count*3).fill(255);d.setAttribute("aColor",new Pe(p,3,!0));const x=kn(),m=new pe;let g=0;for(const[_,v]of s){const y=new Dn(d,x,v.length);y.name=_,v.forEach((w,S)=>{y.setMatrixAt(S,w.matrix),y.setColorAt(S,m.setHex(w.colour,Kt))}),y.layers.enable(1),y.computeBoundingSphere(),f.add(y),g+=v.length*d.index.count/3}return{members:l,triangles:g}}}}function bE(s,e){var d;const t=e.roads??[],n=[];for(const p of t){if(!((d=p.y)!=null&&d.some(m=>m>.3)))continue;const x=ev(p);x.length&&n.push({road:p,edges:x})}if(!n.length)return{piers:0,members:0,towers:0,triangles:0};const i=pE(e.areas??[]),r=vE(n.filter(p=>p.road.n===hE),i),o=new hh,a=new hh;for(const p of t)p.k===0&&fE(o,p);for(const p of n)for(const x of p.edges)Bd(a,x,x.w/2);const c=ME(),l=(r==null?void 0:r.towers)??[],h=gE(c,nv(n),a,o,i,l);if(r){yE(c,r.panels);for(const p of l)_E(c,p)}const{members:u,triangles:f}=c.flush(s);return{piers:h,members:u,towers:l.length,triangles:f}}const Xf=70,ha=32,x0=[0,.5384693101056831,-.5384693101056831,.906179845938664,-.906179845938664],wE=[.5688888888888889,.4786286704993665,.4786286704993665,.2369268850561891,.2369268850561891],SE=["yaw","pitch","roll","fov","time"],tu=(s,e,t)=>Math.max(e,Math.min(s,t)),Kr=(s,e=0)=>Number.isFinite(s)?s:e,AE=s=>tu(Kr(s),-1e100,1e100),sv=s=>typeof s=="number"&&!Number.isNaN(s)?tu(s,0,1):0,mf=s=>Math.max(0,Kr(s==null?void 0:s.duration)),Zr=s=>Number.isFinite(s)&&s>=0&&s<=1,v0=s=>Math.atan2(Math.sin(s),Math.cos(s));function y0(s,e){return s>=e||e-s<=8*Number.EPSILON*e}function TE(s,e){const t=sv(s);if(e==="in")return t**3;if(e==="out")return 1-(1-t)**3;if(e!=="inout")return t;const n=Math.min(t,1-t),i=n**3*(10+n*(-15+6*n));return t<=.5?i:1-i}function rv(s,e){let t=0,n=s.length-1;for(;n-t>1;){const i=t+n>>>1;e<s[i]?n=i:t=i}return t}function _0(s,e,t,n){const i=1-s;return s*(s*(3-2*s)*e+i*(i*t-s*n))}function M0(s,e,t,n){const i=[t?0:e[0]];for(let r=1;r<e.length;r++){const o=e[r-1],a=e[r];if(Math.sign(o)!==Math.sign(a)||o===0)i.push(0);else{const c=s[r-1]+2*s[r],l=2*s[r-1]+s[r];i.push((c+l)/(c/o+l/a))}}return i.push(n?0:e.at(-1)),i}function ov(s,e,t){const{cubic:n,quadratic:i,tangent:r}=s,o=(t-e)/2,a=e+o;let c=0;for(let l=0;l<x0.length;l++){const h=a+o*x0[l];c+=wE[l]*Math.hypot((3*n.x*h+2*i.x)*h+r.x,(3*n.y*h+2*i.y)*h+r.y,(3*n.z*h+2*i.z)*h+r.z)}return o*c}function EE(s){const e=s.slice(1).map((c,l)=>c.clone().sub(s[l])),t=e.map(c=>Math.hypot(c.x,c.y,c.z)),n=t.map(Math.sqrt),i=e.map((c,l)=>n[l]&&c.clone().divideScalar(n[l])),r=s.map((c,l)=>{if(!i[l-1]||!i[l])return i[l-1]||i[l];const h=n[l-1],u=n[l];return i[l-1].clone().multiplyScalar(u/(h+u)).addScaledVector(i[l],h/(h+u))}),o=r.map((c,l)=>!!(i[l-1]&&i[l]&&c.length()<=1e-12*Math.min(n[l-1],n[l])));return{segments:e.map((c,l)=>{const h=n[l];if(!h||e.length===1)return{length:t[l]};const u=r[l].clone().multiplyScalar(h),f=r[l+1].clone().multiplyScalar(h),d=c.clone().multiplyScalar(3).addScaledVector(u,-2).sub(f),x={cubic:c.clone().multiplyScalar(-2).add(u).add(f),quadratic:d,tangent:u,arc:[0]};for(let m=0;m<ha;m++)x.arc.push(x.arc[m]+ov(x,m/ha,(m+1)/ha));return x.length=x.arc.at(-1),x}),stops:o}}function CE(s,e,t,n,i){if(n<=0)return i.copy(s);if(n>=1)return i.copy(e);if(!t.arc)return i.copy(s).lerp(e,n);const r=n*t.length;if(r<=0)return i.copy(s);if(r>=t.length)return i.copy(e);const o=rv(t.arc,r),a=o/ha,c=t.arc[o],l=t.arc[o+1],h=r-c,u=l-c;let f=a,d=(o+1)/ha,p=f+(d-f)*(h/u);for(let x=0;x<32;x++){const m=ov(t,a,p)-h;if(Math.abs(m)<=u*1e-11)break;m<0?f=p:d=p,p=(f+d)/2}return i.copy(t.cubic).multiplyScalar(p).add(t.quadratic).multiplyScalar(p).add(t.tangent).multiplyScalar(p).add(s)}function RE(s,e){const t=s.length-1,n=1e-10/t,i=s[0].time,r=s[t].time,o=Zr(r)&&r>=t*n?r:1,c=[Zr(i)&&o-i>=t*n?i:0];let l=0;const h=e.filter(f=>f.length>0),u=h.length?h.reduce((f,d)=>f+d.length,0)/h.length:1;for(let f=1;f<=t;f++){const d=f===t?o:s[f].time;if(f!==t&&(!Zr(d)||d-c[l]<(f-l)*n||o-d<(t-f)*n))continue;const p=e.slice(l,f).map(g=>g.length||u),x=p.reduce((g,_)=>g+_,0);let m=0;for(let g=l+1;g<f;g++){m+=p[g-l-1];const _=c[l]+(d-c[l])*(m/x);c[g]=tu(_,c[g-1]+n,d-(f-g)*n)}c[f]=d,l=f}return c}function b0(s,e){const t=s.dot(e),n=e.clone().addScaledVector(s,-t),i=n.length();return i>1e-15?n.multiplyScalar(Math.atan2(i,t)/i):n.set(0,0,0,0)}function IE(s,e,t,n){const i=s.map((r,o)=>{const a=e[o-1]?b0(r,s[o-1]).multiplyScalar(-1/e[o-1]):null,c=e[o]?b0(r,s[o+1]).multiplyScalar(1/e[o]):null;if(!a)return t?new Je(0,0,0,0):c;if(!c)return n?new Je(0,0,0,0):a;const l=a.length(),h=c.length();if(!l||!h)return a.set(0,0,0,0);const u=e[o-1]+e[o],f=Math.min(u/(e[o]/l+e[o-1]/h),1.5*Math.min(l,h));return a.multiplyScalar(.5/l).addScaledVector(c,.5/h).multiplyScalar(f)});return e.map((r,o)=>[s[o].clone().addScaledVector(i[o],r/3),s[o+1].clone().addScaledVector(i[o+1],-r/3)])}function PE(s){const e=[],t=[],n=new sn,i=new yt,r=[],o=[];for(const g of s){const _=new I(...g.pos.map(AE)),v=Number.isFinite(g.fov)&&g.fov>0&&g.fov<180?g.fov:Xf;i.setFromEuler(n.set(Kr(g.pitch),-Kr(g.yaw),Kr(g.roll),"YXZ"));const y=new Je(i.x,i.y,i.z,i.w).normalize();r.length&&y.dot(r.at(-1))<0&&y.negate();const w=o.at(-1);if(w&&_.equals(e.at(-1))&&v===t.at(-1)&&y.equals(r.at(-1))&&(!Zr(w.time)||!Zr(g.time)||w.time===g.time)){Zr(g.time)&&(o[o.length-1]=g);continue}e.push(_),r.push(y),t.push(v),o.push(g)}if(o.length<2)return{positions:e,rotations:r,fovs:t};const{segments:a,stops:c}=EE(e),l=RE(o,a),h=l.slice(1).map((g,_)=>g-l[_]),u=l[0]>0,f=l.at(-1)<1,d=a.map((g,_)=>g.length/h[_]),p=M0(h,d,u,f);for(let g=0;g<c.length;g++)c[g]&&(p[g]=0);const x=M0(h,h.map((g,_)=>(t[_+1]-t[_])/g),u,f),m=IE(r,h,u,f);return{positions:e,rotations:r,fovs:t,segments:a,times:l,widths:h,speed:d,speedRates:p,fovRates:x,controls:m}}function LE(s){var e,t,n;return{pos:[(e=s==null?void 0:s.pos)==null?void 0:e[0],(t=s==null?void 0:s.pos)==null?void 0:t[1],(n=s==null?void 0:s.pos)==null?void 0:n[2]],yaw:s==null?void 0:s.yaw,pitch:s==null?void 0:s.pitch,roll:s==null?void 0:s.roll,fov:s==null?void 0:s.fov,time:s==null?void 0:s.time}}function DE(s,e){return s.length!==e.length?!1:s.every((t,n)=>{const i=e[n];return t.pos.every((r,o)=>{var a;return Object.is(r,(a=i==null?void 0:i.pos)==null?void 0:a[o])})&&SE.every(r=>Object.is(t[r],i==null?void 0:i[r]))})}var eo,Pa,gh,La,Ys,xh,$s,zn,as,Da,pi,Zo,qf;class kd{constructor(e){Mt(this,pi);Mt(this,eo);Mt(this,Pa,new WeakMap);Mt(this,gh,{pos:new I,quat:new yt,fov:Xf});Mt(this,La,new Je);Mt(this,Ys,new yt);Mt(this,xh,new I);Mt(this,$s,0);Mt(this,zn,0);Mt(this,as,0);Mt(this,Da,!1);lt(this,eo,e),this.shots=[],this.current=-1,this.playing=!1}newShot(e,t=8){return this.current=this.shots.push({name:e,duration:t,ease:"linear",keys:[]})-1,this.current}addKey(e){const t=this.shots[this.current];if(!t)return;const n=xe(this,eo),i=n.getWorldPosition(xe(this,xh)).toArray(),{x:r,y:o,z:a,w:c}=n.getWorldQuaternion(xe(this,Ys)).normalize(),l=Math.hypot(c+r,o-a),h=Math.hypot(c-r,o+a),u=2*Math.atan2(l-h,l+h),f=Math.atan2(o-a,c+r),d=Math.atan2(o+a,c-r),p=v0(l<1e-14?-2*d:h<1e-14?-2*f:-d-f),x=l<1e-14||h<1e-14?0:v0(d-f),m={pos:i,yaw:p,pitch:u,fov:n.fov};((e==null?void 0:e.roll)!==void 0||Math.abs(x)>1e-14)&&(m.roll=(e==null?void 0:e.roll)??x),(e==null?void 0:e.time)!==void 0&&(m.time=e.time),Array.isArray(t.keys)||(t.keys=[]),t.keys.push(m)}removeLastKey(){var t;const e=(t=this.shots[this.current])==null?void 0:t.keys;Array.isArray(e)&&e.pop()}sample(e,t){const n=xe(this,gh),i=Array.isArray(e==null?void 0:e.keys)?e.keys:[];if(!i.length)return n.pos.set(0,0,0),n.quat.identity(),n.fov=Xf,n;let r=xe(this,Pa).get(e);if(!r||!DE(r.snapshot,i)){const A=Array.from(i,LE);r={snapshot:A,path:PE(A)},xe(this,Pa).set(e,r)}const{positions:o,rotations:a,fovs:c,segments:l,times:h,widths:u,speed:f,speedRates:d,fovRates:p,controls:x}=r.path,m=TE(t,e.ease),g=o.length-1;if(g===0||m<=h[0]||m>=h[g]){const A=g===0||m<=h[0]?0:g;return n.pos.copy(o[A]),n.quat.copy(a[A]),n.fov=c[A],n}const _=rv(h,m),v=u[_],y=(m-h[_])/v,w=f[_]?sv(_0(y,1,d[_]/f[_],d[_+1]/f[_])):0;if(CE(o[_],o[_+1],l[_],w,n.pos),n.quat.copy(a[_]),g===1&&h[0]===0&&h[1]===1)n.quat.slerp(xe(this,Ys).copy(a[_+1]),y).normalize();else if(y>0){const[A,T]=x[_],M=1-y;xe(this,La).copy(a[_]).multiplyScalar(M**3).addScaledVector(A,3*M*M*y).addScaledVector(T,3*M*y*y).addScaledVector(a[_+1],y**3),n.quat.copy(xe(this,La)).normalize()}const S=c[_]+_0(y,c[_+1]-c[_],p[_]*v,p[_+1]*v);return n.fov=tu(S,Math.min(c[_],c[_+1]),Math.max(c[_],c[_+1])),n}play(e=this.current){ht(this,pi,qf).call(this,e,!1)}playAll(){ht(this,pi,qf).call(this,0,!0)}stop(){this.playing=!1}update(e){if(!this.playing)return!1;let t=this.shots[xe(this,$s)];if(!t)return this.stop(),!1;const n=Math.max(0,Kr(e))-xe(this,as),i=xe(this,zn)+n;lt(this,as,i-xe(this,zn)-n),lt(this,zn,i);let r=mf(t);for(;y0(xe(this,zn),r)&&xe(this,Da)&&this.shots[xe(this,$s)+1];)lt(this,zn,Math.max(0,xe(this,zn)-r-xe(this,as))),lt(this,as,0),t=this.shots[++Ka(this,$s)._],r=mf(t);return y0(xe(this,zn),r)?(ht(this,pi,Zo).call(this,t,1),this.stop()):ht(this,pi,Zo).call(this,t,xe(this,zn)/r),!0}seek(e,t){this.stop();const n=this.shots[e];n&&ht(this,pi,Zo).call(this,n,t)}toJSON(){return{version:1,shots:structuredClone(this.shots)}}fromJSON(e){this.stop(),this.shots=(e==null?void 0:e.version)===1&&Array.isArray(e.shots)?structuredClone(e.shots):[],this.current=this.shots.length?0:-1}bake(e=60){e=Number.isFinite(e)&&e>0?e:60;const t=[];return this.shots.forEach((n,i)=>{const r=mf(n),o=Math.round(r*e);if(Number.isSafeInteger(o))for(let a=0;a<o;a++){const{pos:c,quat:l,fov:h}=this.sample(n,a/e/r);t.push({shot:i,name:n==null?void 0:n.name,pos:c.toArray(),quat:l.toArray(),fov:h})}}),{fps:e,frames:t}}}eo=new WeakMap,Pa=new WeakMap,gh=new WeakMap,La=new WeakMap,Ys=new WeakMap,xh=new WeakMap,$s=new WeakMap,zn=new WeakMap,as=new WeakMap,Da=new WeakMap,pi=new WeakSet,Zo=function(e,t){const{pos:n,quat:i,fov:r}=this.sample(e,t),o=xe(this,eo);o.position.copy(n),o.quaternion.copy(i),o.parent&&(o.parent.worldToLocal(o.position),o.parent.getWorldQuaternion(xe(this,Ys)).invert(),o.quaternion.premultiply(xe(this,Ys))),o.fov=r,o.updateProjectionMatrix()},qf=function(e,t){this.stop();const n=this.shots[e];n&&(lt(this,$s,e),lt(this,zn,0),lt(this,as,0),lt(this,Da,t),this.playing=!0,ht(this,pi,Zo).call(this,n,0))};const w0="manhattan.director.v1",rl=["linear","in","out","inout"],ol=s=>Number.isFinite(s.duration)?Math.max(0,s.duration):0,S0=s=>Number.isFinite(s)&&s>0&&s<180,A0=s=>s!==null&&typeof s=="object"&&!Array.isArray(s);function T0(s){return(s==null?void 0:s.version)===1&&Array.isArray(s.shots)&&s.shots.every(e=>A0(e)&&Array.isArray(e.keys)&&e.keys.every(t=>A0(t)&&Array.isArray(t.pos)&&t.pos.length===3&&t.pos.every(Number.isFinite)))}const UE=`
  .director-panel, .director-time {
    position: fixed;
    z-index: 2;
    color: #fff;
    background: rgba(12, 18, 28, 0.82);
    border: 1px solid rgba(255, 255, 255, 0.18);
    border-radius: 10px;
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
    font: inherit;
    font-variant-numeric: tabular-nums;
  }
  .director-panel {
    top: 78px;
    left: 14px;
    width: min(360px, calc(100vw - 28px));
    max-height: calc(100vh - 92px);
    overflow: auto;
    padding: 8px 10px;
    overscroll-behavior: contain;
  }
  .director-panel[hidden], .director-time[hidden] { display: none; }
  .director-panel header { display: flex; align-items: center; gap: 8px; }
  .director-panel header strong { margin-right: auto; }
  .director-panel button {
    color: inherit;
    font: inherit;
    background: rgba(255, 255, 255, 0.08);
    border: 1px solid rgba(255, 255, 255, 0.18);
    border-radius: 4px;
    padding: 0 6px;
    cursor: pointer;
  }
  .director-panel ul {
    margin: 6px 0;
    padding: 0;
    list-style: none;
    max-height: 132px;
    overflow: auto;
    overscroll-behavior: contain;
  }
  .director-panel li {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto auto auto auto;
    align-items: center;
    gap: 6px;
    padding: 2px 4px;
    border-radius: 5px;
    font-size: 11px;
    color: rgba(255, 255, 255, 0.82);
  }
  .director-panel li[aria-current="true"] { background: rgba(255, 215, 106, 0.14); color: #ffd76a; }
  .director-panel input[type="text"] {
    width: 100%;
    min-width: 0;
    border: 1px solid transparent;
    border-radius: 4px;
    padding: 1px 3px;
    background: transparent;
    color: inherit;
    font: inherit;
    font-size: 12px;
    user-select: text;
  }
  .director-panel input[type="text"]:hover, .director-panel input[type="text"]:focus {
    border-color: rgba(255, 215, 106, 0.6);
    background: rgba(0, 0, 0, 0.22);
  }
  .director-panel label { display: flex; align-items: center; gap: 3px; cursor: pointer; }
  .director-panel input[type="checkbox"] { margin: 0; accent-color: #ffd76a; }
  .director-legend { display: grid; grid-template-columns: repeat(auto-fit, minmax(138px, 1fr)); gap: 2px 5px; }
  .director-legend span { display: flex; align-items: center; gap: 4px; font-size: 11px; }
  .director-legend kbd { padding: 0 3px; margin: 0; line-height: 15px; }
  .director-panel p { margin: 4px 0 0; font-size: 11px; }
  .director-panel [data-status], .director-panel a { color: #ffd76a; }
  .director-downloads:not([hidden]) { display: flex; gap: 10px; }
  .director-panel.is-drop-target { border-color: #ffd76a; }
  .director-time {
    top: 14px;
    left: 50%;
    transform: translateX(-50%);
    padding: 2px 8px;
    color: #ffd76a;
    font-size: 11px;
    pointer-events: none;
  }
  body:has(.director-time:not([hidden])) #overlay { visibility: hidden; }
`;function NE({director:s,camera:e,player:t,extras:n=[]}){const i=document.createElement("style");i.textContent=UE,document.head.append(i);const r=document.createElement("section");r.className="director-panel",r.setAttribute("aria-label","镜头设计"),r.hidden=!0,r.innerHTML=`
    <header>
      <strong>镜头设计</strong>
      <span data-summary></span>
      <button type="button" aria-label="关闭镜头设计">关闭</button>
    </header>
    <ul aria-label="Shots"></ul>
    <p data-empty hidden>No shots yet. Press N to create one.</p>
    <p data-view></p>
    <div class="director-legend" aria-label="Keyboard shortcuts"></div>
    <p>把 shots.json 拖到这里即可载入。按 Esc 释放鼠标。</p>
    <p data-status role="status" hidden></p>
    <p class="director-downloads" hidden><a download="shots.json">shots.json</a><a download="shots-baked.json">shots-baked.json</a></p>
  `;const o=document.createElement("div");o.className="director-time",o.hidden=!0,document.body.append(r,o);const a=r.querySelector("ul"),c=r.querySelector("[data-summary]"),l=r.querySelector("[data-empty]"),h=r.querySelector("[data-view]"),u=r.querySelector("[data-status]"),f=r.querySelector(".director-downloads");let d=-1,p=null,x=0;const m=()=>s.shots[s.current];function g(Y=""){u.textContent=Y,u.hidden=!Y}function _(Y){e.fov=Y,e.updateProjectionMatrix()}function v(){try{const Y={...s.toJSON(),current:s.current,fov:e.fov};localStorage.setItem(w0,JSON.stringify(Y))}catch{}}function y(Y=!1){for(const q of a.children){const L=Number(q.dataset.shot)===s.current;q.setAttribute("aria-current",String(L)),L&&Y&&q.scrollIntoView({block:"nearest"})}const k=d<0?"—":`${d+1} / ${m().keys.length}`;h.textContent=`视角 ${Number(e.fov.toFixed(1))}° · 关键帧 ${k}`}function w(){a.replaceChildren(...s.shots.map((k,q)=>{const L=document.createElement("li");L.dataset.shot=q,L.innerHTML=`
        <input type="text" autocomplete="off" spellcheck="false" placeholder="未命名">
        <span></span><span></span><span></span>
        <label><input type="checkbox">夜景</label>
      `;const de=L.firstElementChild;de.value=typeof k.name=="string"?k.name:"",de.setAttribute("aria-label",`Name of shot ${q+1}`);const[se,Me,me]=L.querySelectorAll("span");se.textContent=`${Number(ol(k).toFixed(2))} s`,Me.textContent=rl.includes(k.ease)?k.ease:"linear",me.textContent=`${k.keys.length} 个关键帧`;const ke=L.querySelector('input[type="checkbox"]');return ke.checked=k.night===!0,ke.setAttribute("aria-label",`镜头 ${q+1} 用夜景`),L}));const Y=s.shots.reduce((k,q)=>k+ol(q),0);c.textContent=`共 ${Number(Y.toFixed(2))} 秒`,l.hidden=s.shots.length>0,y()}function S(){X(),w(),v()}function A(Y,k=!1){!s.shots[Y]||Y===s.current||(s.current=Y,d=-1,y(k),v())}function T(){const Y=s.newShot(`Shot ${s.shots.length+1}`);s.shots[Y].night=!1,d=-1,S(),a.children[Y].scrollIntoView({block:"nearest"})}function M(){m()||T(),s.addKey(),S()}function b(){var Y;(Y=m())!=null&&Y.keys.length&&(s.removeLastKey(),d>=m().keys.length&&(d=-1),S())}function C(Y){const k=m();k&&(k.duration=Math.max(.5,ol(k)+Y),S())}function U(){const Y=m();Y&&(Y.ease=rl[(rl.indexOf(Y.ease)+1)%rl.length],S())}function D(Y){_(oo.clamp(e.fov+Y,1,179)),y(),v()}function F(Y){var se,Me;const k=(se=m())==null?void 0:se.keys;if(!(k!=null&&k.length))return;const q=k.length-1,L=d<0?Y<0?q+1:-1:d;d=oo.clamp(L+Y,0,q);const de=k[d];t.mode==="drive"&&t.vehicle&&(t.vehicle.dark=!0,t.vehicle=null),t.mode="fly",(Me=t.vel)==null||Me.set(0,0,0),t.pos.fromArray(de.pos),t.yaw=Number.isFinite(de.yaw)?de.yaw:0,t.pitch=Number.isFinite(de.pitch)?de.pitch:0,e.position.copy(t.pos),e.rotation.set(t.pitch,-t.yaw,0,"YXZ"),_(S0(de.fov)?de.fov:70),y(),v()}function O(){var q;const Y=(q=m())==null?void 0:q.keys[d];if(!Y)return g("先用 U / I 跳到一个关键帧，再替换它。");s.addKey();const k=m().keys.pop();Object.assign(Y,k),k.roll===void 0&&delete Y.roll,S()}function z(){const Y=m();Y&&(Y.night=Y.night!==!0,S())}function B(){const Y=document.activeElement;r.contains(Y)&&Y.blur()}function N(Y){Y||(B(),r.classList.remove("is-drop-target")),r.hidden=!Y,Y&&y(!0)}function W(){if(!p)return;const{engine:Y,fov:k,position:q,rotation:L,hadNoHud:de}=p;p=null,Y.stop(),document.removeEventListener("pointerlockchange",K),e.position.copy(q),e.quaternion.copy(L),_(k),document.body.classList.toggle("no-hud",de),o.hidden=!0,N(!0)}function K(){document.pointerLockElement||W()}function Q(){const{elapsed:Y,duration:k}=p,q=`${Math.min(Y,k).toFixed(1)} / ${k.toFixed(1)} s`;o.textContent!==q&&(o.textContent=q)}function le(Y){var L;const k=(Y?s.shots:[m()]).filter(de=>de==null?void 0:de.keys.length);if(!k.length)return g("先加一个关键帧再播放。");const q=Y&&k.length!==s.shots.length?new kd(e):s;q!==s&&(q.shots=k),p={engine:q,position:e.position.clone(),rotation:e.quaternion.clone(),fov:e.fov,hadNoHud:document.body.classList.contains("no-hud"),duration:k.reduce((de,se)=>de+ol(se),0),elapsed:0},(L=t.keys)==null||L.clear(),N(!1),document.body.classList.add("no-hud"),o.hidden=!1,Q(),document.addEventListener("pointerlockchange",K);try{Y?q.playAll():q.play()}catch{W(),g("这些镜头播放不了。")}}function ge(Y){if(!p)return!1;const{engine:k,position:q,rotation:L}=p;if(q.copy(e.position),L.copy(e.quaternion),!k.playing)return W(),!1;try{if(k.update(Y))return p.elapsed+=Number.isFinite(Y)?Math.max(0,Y):0,Q(),!0;W()}catch{W(),g("这些镜头播放不了。")}return!1}function X(){for(const Y of f.children)Y.hasAttribute("href")&&(URL.revokeObjectURL(Y.href),Y.removeAttribute("href"));f.hidden=!0}function ee(){const Y=[];try{const k=[s.toJSON(),s.bake(60)];for(const q of k){const L=new Blob([JSON.stringify(q)],{type:"application/json"});Y.push(URL.createObjectURL(L))}}catch{for(const k of Y)URL.revokeObjectURL(k);return g("这些镜头导出不了。")}X();for(const[k,q]of[...f.children].entries())q.href=Y[k];f.hidden=!1;for(const k of f.children)k.click()}function ue(Y){if(++x,!T0(Y)){g("载入不了这个文件，请选从这里导出的 shots.json。");return}W(),B(),s.fromJSON(Y),d=-1,a.scrollTop=0,g(),S()}const ae=[["KeyB","B","开关面板",()=>N(r.hidden)],["KeyN","N","新镜头",T],["KeyK","K","在当前视角加关键帧",M],["Backspace","⌫","删掉最后一个关键帧",b],["BracketLeft","[","上一个镜头",()=>A(s.current-1,!0)],["BracketRight","]","下一个镜头",()=>A(s.current+1,!0)],["Minus","−","缩短半秒",()=>C(-.5)],["Equal","=","加长半秒",()=>C(.5)],["KeyL","L","切换缓动",U],["Comma",",","收窄视角",()=>D(-5)],["Period",".","放宽视角",()=>D(5)],["KeyU","U","跳到上一个关键帧",()=>F(-1)],["KeyI","I","跳到下一个关键帧",()=>F(1)],["KeyR","R","用当前视角替换它",O],["KeyY","Y","夜景开关",z],["KeyP","P","播放当前镜头",()=>le(!1)],["KeyO","O","全部连播",()=>le(!0)],["KeyX","X","停止（任意键）",W],["KeyJ","J","下载 shots.json",ee]];ae.push(...n);const Re=new Map(ae.map(([Y,,,k])=>[Y,k]));r.querySelector(".director-legend").append(...ae.map(([,Y,k])=>{const q=document.createElement("span"),L=document.createElement("kbd");return L.textContent=Y,q.append(L,k),q}));function Ie(Y){if(p)return Y.preventDefault(),W(),!0;const k=document.activeElement;if(!r.hidden&&r.contains(k)&&k.matches('input[type="text"]'))return!Y.isComposing&&(Y.key==="Enter"||Y.key==="Escape")&&(Y.preventDefault(),k.blur()),!0;if(Y.altKey||Y.ctrlKey||Y.metaKey||Y.isComposing||r.hidden&&Y.code!=="KeyB")return!1;const q=Re.get(Y.code);return q?(Y.preventDefault(),Y.repeat||(g(),q()),!0):!1}const Ue=Y=>{var k;return Number((k=Y.closest("[data-shot]"))==null?void 0:k.dataset.shot)};r.querySelector("button").addEventListener("click",()=>N(!1)),a.addEventListener("click",Y=>A(Ue(Y.target))),a.addEventListener("focusin",Y=>{var k;A(Ue(Y.target)),Y.target.matches('input[type="text"]')&&((k=t.keys)==null||k.clear())}),a.addEventListener("input",Y=>{Y.target.matches('input[type="text"]')&&(s.shots[Ue(Y.target)].name=Y.target.value,X(),v())}),a.addEventListener("change",Y=>{Y.target.matches('input[type="checkbox"]')&&(s.shots[Ue(Y.target)].night=Y.target.checked,X(),v())}),r.addEventListener("dragover",Y=>{var k;(k=Y.dataTransfer)!=null&&k.types.includes("Files")&&(Y.preventDefault(),Y.dataTransfer.dropEffect="copy",r.classList.add("is-drop-target"))}),r.addEventListener("dragleave",Y=>{r.contains(Y.relatedTarget)||r.classList.remove("is-drop-target")}),r.addEventListener("drop",async Y=>{var L;Y.preventDefault(),r.classList.remove("is-drop-target");const k=(L=Y.dataTransfer)==null?void 0:L.files[0];if(!k)return;const q=++x;try{const de=JSON.parse(await k.text());q===x&&ue(de)}catch{q===x&&g("这个文件不是有效的 JSON。")}});try{const Y=JSON.parse(localStorage.getItem(w0));T0(Y)&&(s.fromJSON(Y),Number.isInteger(Y.current)&&s.shots[Y.current]&&(s.current=Y.current),S0(Y.fov)&&_(Y.fov))}catch{}return w(),{handleKey:Ie,update:ge,load:ue,get shots(){return s.shots},get open(){return!r.hidden}}}const FE=s=>String(s||"").normalize("NFKD").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,40)||"shot",E0=()=>new Promise(s=>{const e=new MessageChannel;e.port1.onmessage=s,e.port2.postMessage(0)});function zE({renderer:s,scene:e,camera:t,tick:n,viewport:i,night:r,lightShow:o,post:a}){const c=document.createElement("div");c.style.cssText="position:fixed;left:50%;top:18px;transform:translateX(-50%);z-index:50;padding:8px 14px;border-radius:10px;background:rgba(12,14,20,.82);color:#ffd76a;font:600 13px/1.4 system-ui,sans-serif;pointer-events:none;display:none",document.body.append(c);let l=0;const h=(d,p=0)=>{clearTimeout(l),c.textContent=d,c.style.display="block",p&&(l=setTimeout(()=>c.style.display="none",p*1e3))},u=async(d,p)=>{const x=await fetch(`/__capture/${d}`,{method:"POST",body:p}),m=await x.json().catch(()=>({}));if(!x.ok)throw new Error(m.error||`录制服务没有响应（HTTP ${x.status}）；录制只在开发服务器下可用`);return m},f={busy:!1,cancel(){f.cancelled=!0},async still(d,{width:p=1600,height:x=900,settle:m=1.5}={}){if(f.busy)throw new Error("正在录制");const g=oo.degToRad,_=new yt().setFromEuler(new sn(g(d.pitch||0),-g(d.yaw||0),0,"YXZ")),v={pos:d.pos,quat:_.toArray(),fov:d.fov||60};f.busy=!0;const y=r(),w=i(p,x);try{r(d.night?1:0),o.reset();const S=Math.round(m*60);d.drones&&o.startDrones(d.drones,Ge.uTime.value+m-(d.drones.ago||0));for(let A=S;A>0;A--){n(1/60,v);for(const T of d.bursts||[])Math.round(T[2]*60)===A&&o.burst(T[0],T[1])}return a.renderExposure(16,()=>{}),s.domElement.toDataURL("image/png")}finally{w(),r(y),f.busy=!1}},bench(d,{width:p=1920,height:x=1080,frames:m=120,samples:g=4,scale:_=1}={}){const v=oo.degToRad,y=new yt().setFromEuler(new sn(v(d.pitch||0),-v(d.yaw||0),0,"YXZ")),w={pos:d.pos,quat:y.toArray(),fov:d.fov||60};f.busy=!0;const S=r(),A=i(p,x),T=s.getContext(),M=new Uint8Array(4),b=[],C=[];try{r(d.night?1:0),a.samples=g,a.scale=_;for(let U=0;U<60;U++)n(1/60,w);for(let U=0;U<m+10;U++){const D=performance.now();n(1/60,w);const F=performance.now();a.render(),T.readPixels(0,0,1,1,T.RGBA,T.UNSIGNED_BYTE,M),U>=10&&(b.push(performance.now()-D),C.push(F-D))}}finally{A(),r(S),f.busy=!1}return b.sort((U,D)=>U-D),C.sort((U,D)=>U-D),{median:b[b.length>>1],update:C[C.length>>1],p95:b[Math.floor(b.length*.95)],calls:s.info.render.calls,triangles:s.info.render.triangles}},async record(d,p,{width:x=2560,height:m=1440,supersample:g=1,samples:_=16,shutter:v=.5,fps:y=60,lead:w=6,name:S}={}){var Y;if(f.busy)throw new Error("正在录制");const A=new kd(new Nt);A.fromJSON(d);const T=A.shots[p];if(!T||!((Y=T.keys)!=null&&Y.length))throw new Error("没有这个镜头，或者它还没有关键帧");const M=_>1?Math.max(_,Math.round(_/Math.min(Math.max(v,.05),1))):1,b=A.bake(y*M).frames.filter(k=>k.shot===p),C=b.filter((k,q)=>q%M===0),U=s.getContext(),D=U.getParameter(U.MAX_RENDERBUFFER_SIZE),F=Math.min(g,D/x,D/m),O=2*Math.floor(x*F/2),z=2*Math.floor(m*F/2),B=S||`${String(p+1).padStart(2,"0")}-${FE(T.name)}`,N=1/y,W=N/M,K=new I,Q=new I,le=(T.events||[]).map(k=>({...k,done:!1})),ge=k=>{for(const q of le)if(!(q.done||q.t>k+1e-6)){if(q.done=!0,q.burst)o.burst(q.burst[0],q.burst[1]);else if(q.drones)o.startDrones(q.drones);else if(q.fire){const L=q.from?Q.fromArray(q.from):t.position;Array.isArray(q.fire)?K.fromArray(q.fire).sub(L).normalize():t.getWorldDirection(K),o.fire(L,K)}}};f.busy=!0,f.cancelled=!1;const X=r(),ee=i(O,z),ue=new Uint8Array(O*z*4);let ae=!1,Re=0,Ie={};const Ue=performance.now();try{r(T.night?1:0),o.reset(),h(`准备录制「${T.name||B}」…`),await E0();const k=Math.max(w,...le.map(q=>.5-q.t));for(let q=Math.round(k*y);q>0&&!f.cancelled;q--)n(N,C[0]),ge(-q*N),q%60===0&&await E0();await u(`start?name=${B}&w=${O}&h=${z}&ow=${x}&oh=${m}&fps=${y}`),ae=!0;for(let q=0;q<C.length&&!f.cancelled;q++){if(M===1)n(N,C[q]),ge(q*N),a.render();else{const L=se=>b[Math.max(0,Math.min(b.length-1,(q-1)*M+se))],de=se=>{n(W,L(se),se<M),ge((q-1)*N+se*W)};for(let se=1;se<=M-_;se++)de(se);a.renderExposure(_,se=>de(M-_+1+se))}U.readPixels(0,0,O,z,U.RGBA,U.UNSIGNED_BYTE,ue),await u("frame",ue),Re++,q%6===5&&typeof globalThis.gc=="function"&&globalThis.gc(),q%10===0&&h(`录制中 ${q+1} / ${C.length} 帧 · ${x}×${m} · Esc 取消`)}}finally{ae&&(Ie=await u("end").catch(k=>({error:k.message}))),ee(),r(X),f.busy=!1}return Ie={...Ie,sent:Re,total:C.length,cancelled:f.cancelled,seconds:(performance.now()-Ue)/1e3,drawn:[O,z]},Ie.error?h(`录制失败：${Ie.error}`,12):h(f.cancelled?`已取消，录到第 ${Re} 帧：${Ie.file}`:`已保存 ${Ie.file}（${Re} 帧）`,10),Ie}};return f}const OE=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }`,ko=8,C0=[0,.5,.35,.4,.35,.4,.5,.5],BE=`
  uniform sampler2D tMap;
  uniform vec2 uTexel;
  uniform float uThreshold, uWeight;
  varying vec2 vUv;
  vec3 bright(vec2 at) {
    vec3 c = max(texture2D(tMap, at).rgb, 0.0);
    return c * smoothstep(uThreshold, uThreshold + 0.01, dot(c, vec3(0.2126, 0.7152, 0.0722)));
  }
  void main() {
    vec2 o = uTexel * 0.5;
    vec3 c = bright(vUv + vec2(-o.x, -o.y)) + bright(vUv + vec2(o.x, -o.y)) + bright(vUv + vec2(-o.x, o.y)) + bright(vUv + o);
    gl_FragColor = vec4(c * 0.25 * uWeight, 1.0);
  }`,kE=`
  uniform sampler2D tMap;
  uniform vec2 uTexel;
  varying vec2 vUv;
  vec3 at(float x, float y) {
    return texture2D(tMap, vUv + vec2(x, y) * uTexel).rgb;
  }
  void main() {
    vec3 c = at(0.0, 0.0) * 0.125;
    c += (at(-1.0, -1.0) + at(1.0, -1.0) + at(-1.0, 1.0) + at(1.0, 1.0)) * 0.125;
    c += (at(-2.0, 0.0) + at(2.0, 0.0) + at(0.0, -2.0) + at(0.0, 2.0)) * 0.0625;
    c += (at(-2.0, -2.0) + at(2.0, -2.0) + at(-2.0, 2.0) + at(2.0, 2.0)) * 0.03125;
    gl_FragColor = vec4(c, 1.0);
  }`,VE=`
  uniform sampler2D tMap;
  uniform vec2 uTexel;
  uniform float uGain, uKeep;
  varying vec2 vUv;
  vec3 at(float x, float y) {
    return texture2D(tMap, vUv + vec2(x, y) * uTexel).rgb;
  }
  void main() {
    vec3 c = at(0.0, 0.0) * 0.25;
    c += (at(-1.0, 0.0) + at(1.0, 0.0) + at(0.0, -1.0) + at(0.0, 1.0)) * 0.125;
    c += (at(-1.0, -1.0) + at(1.0, -1.0) + at(-1.0, 1.0) + at(1.0, 1.0)) * 0.0625;
    gl_FragColor = vec4(c * uGain, uKeep);
  }`,HE=`
  uniform sampler2D tMap;
  uniform float uWeight;
  varying vec2 vUv;
  void main() {
    gl_FragColor = vec4(texture2D(tMap, vUv).rgb * uWeight, 1.0);
  }`,GE=`
  uniform sampler2D tScene, tGlow;
  uniform vec2 uTexel;
  uniform float uStrength, uSharp, uNight, uTime, uAspect;
  varying vec2 vUv;
  void main() {
    vec3 c = max(texture2D(tScene, vUv).rgb, 0.0);
    if (uSharp > 0.0) {
      // the scene was drawn smaller than the picture: give back some of the crispness enlarging costs
      vec3 around = texture2D(tScene, vUv + vec2(uTexel.x, 0.0)).rgb + texture2D(tScene, vUv - vec2(uTexel.x, 0.0)).rgb
        + texture2D(tScene, vUv + vec2(0.0, uTexel.y)).rgb + texture2D(tScene, vUv - vec2(0.0, uTexel.y)).rgb;
      c = max(c + (c - max(around, 0.0) * 0.25) * uSharp, 0.0);
    }
    c += texture2D(tGlow, vUv).rgb * uStrength;
    // highlights: leave everything up to 0.8 alone, then ease towards white instead of clipping
    vec3 over = max(c - 0.8, 0.0);
    c = min(c, 0.8) + 0.2 * (1.0 - exp(-over * 3.2));
    // a little more contrast and colour than the raw frame
    float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
    c = mix(vec3(l), c, 1.1);
    c = mix(c, c * c * (3.0 - 2.0 * c), 0.22);
    // warm the lights and cool the shadows, more at night
    c *= mix(vec3(0.985, 0.995, 1.03), vec3(1.03, 1.0, 0.96), smoothstep(0.1, 0.75, l));
    // the corners fall off a little, as through a lens
    vec2 d = (vUv - 0.5) * vec2(uAspect, 1.0);
    c *= 1.0 - (0.2 + 0.1 * uNight) * smoothstep(0.35, 1.05, length(d));
    // fine grain hides banding in skies and night gradients
    float g = fract(sin(dot(vUv * 1000.0 + fract(uTime) * 61.0, vec2(12.9898, 78.233))) * 43758.5453) - 0.5;
    c += g * 0.012;
    gl_FragColor = vec4(c, 1.0);
  }`;function WE(s,e,t){const n=new ie,i=new ie;s.getDrawingBufferSize(n);let r=1,o=4;const a=(U,D,F)=>new dn(U,D,{type:ds,depthBuffer:!1,...F});let c=null,l=null,h=null,u=[];const f=()=>{for(const U of[c,l,h,...u])U&&U.dispose();i.set(Math.max(2,Math.round(n.x*r)),Math.max(2,Math.round(n.y*r))),c=a(i.x,i.y,{samples:o,depthBuffer:!0}),l=h=null,u=[];for(let U=0,D=i.x,F=i.y;U<ko;U++)D=Math.max(1,Math.round(D/2)),F=Math.max(1,Math.round(F/2)),u.push(a(D,F))};f();const d=(U,D,F)=>new _t({vertexShader:OE,fragmentShader:U,uniforms:D,depthTest:!1,depthWrite:!1,...F}),p=()=>({value:new ie}),x=d(BE,{tMap:{value:null},uTexel:p(),uThreshold:{value:1},uWeight:{value:1}}),m=d(kE,{tMap:{value:null},uTexel:p()}),g=d(VE,{tMap:{value:null},uTexel:p(),uGain:{value:1},uKeep:{value:1}},{blending:$f,blendSrc:Ml,blendDst:ua,blendSrcAlpha:Kf,blendDstAlpha:Ml}),_=d(HE,{tMap:{value:null},uWeight:{value:1}}),v=d(GE,{tScene:{value:null},tGlow:{value:null},uTexel:p(),uStrength:{value:0},uSharp:{value:0},uNight:Ge.uNight,uTime:Ge.uTime,uAspect:{value:16/9}}),y=new st(new si(2,2),_);y.frustumCulled=!1;const w=new Uh,S=new ar;w.add(y);const A=(U,D,F=!1)=>{U!==g&&(U.blending=F?vi:mi),y.material=U,s.setRenderTarget(D),s.render(w,S)},T=(U,D,F)=>{x.uniforms.tMap.value=U,x.uniforms.uTexel.value.set(1/i.x,1/i.y),x.uniforms.uThreshold.value=.97-.17*Ge.uNight.value,x.uniforms.uWeight.value=D,A(x,u[0],!F)},M=U=>{for(let D=1;D<ko;D++)m.uniforms.tMap.value=u[D-1].texture,m.uniforms.uTexel.value.set(1/u[D-1].width,1/u[D-1].height),A(m,u[D]);for(let D=ko-2;D>=0;D--)g.uniforms.tMap.value=u[D+1].texture,g.uniforms.uTexel.value.set(1/u[D+1].width,1/u[D+1].height),g.uniforms.uGain.value=D===ko-2?C0[ko-1]:1,g.uniforms.uKeep.value=C0[D],A(g,u[D]);v.uniforms.tScene.value=U,v.uniforms.tGlow.value=u[0].texture,v.uniforms.uTexel.value.set(1/i.x,1/i.y),v.uniforms.uStrength.value=.15+.24*Ge.uNight.value,v.uniforms.uSharp.value=r<.99?.6*Math.min(1,(1-r)*4):0,v.uniforms.uAspect.value=n.x/Math.max(n.y,1),A(v,null)},b=U=>{const D=s.autoClear;s.autoClear=!1;try{U()}finally{s.autoClear=D,s.setRenderTarget(null)}},C=(U,D)=>{let F=1,O=0;for(;U>0;)F/=D,O+=F*(U%D),U=Math.floor(U/D);return O};return{enabled:!0,setSize(U,D,F=r){U===n.x&&D===n.y&&F===r||(n.set(U,D),r=F,f())},get scale(){return r},set scale(U){this.setSize(n.x,n.y,U)},get samples(){return o},set samples(U){U!==o&&(o=U,f())},render(){if(!this.enabled){s.setRenderTarget(null),s.render(e,t);return}s.setRenderTarget(c),s.render(e,t),b(()=>{T(c.texture,1,!0),M(c.texture)})},renderExposure(U,D){l||(l=a(i.x,i.y,{depthBuffer:!0}),h=a(i.x,i.y));for(let F=0;F<U;F++)D(F),t.setViewOffset(i.x,i.y,C(F+1,2)-.5,C(F+1,3)-.5,i.x,i.y),s.setRenderTarget(l),s.render(e,t),b(()=>{_.uniforms.tMap.value=l.texture,_.uniforms.uWeight.value=1/U,A(_,h,F>0),T(l.texture,1/U,F===0)});t.clearViewOffset(),b(()=>M(h.texture))}}}const Gt=s=>document.getElementById(s),hs=Gt("scene"),Ea=Gt("overlay"),av=Gt("overlay-title"),Li=Gt("overlay-text"),Xt=new Fg({canvas:hs,antialias:!1,powerPreference:"high-performance"}),cv=Math.min(window.devicePixelRatio||1,2);Xt.setPixelRatio(cv);Xt.setSize(window.innerWidth,window.innerHeight);EA(Xt);const en=new Uh,Ye=new Nt(70,window.innerWidth/window.innerHeight,.4,2e4),In=WE(Xt,en,Ye),qa=new st(new fs(1,32,16),UA());qa.scale.setScalar(9e3);qa.renderOrder=-100;qa.frustumCulled=!1;en.add(qa);let _l=null,ti=null,ce=null,It=null,xi=0,fh=null,ki=null,Os=null,jo=null,lv=null,Jo=null;const al=[];let Bs=null;const cl=[],Vo=[],zr={x:0,y:0,z:0,h:0,v:0},ll={x:0,y:0,z:0},hl={x:0,y:0,z:0},Mn=new j2;let R0=0,zi=null;const gf=new I;function dh(){if(!(!zi||!ce.active)&&zi.fire(Ye.position,Ye.getWorldDirection(gf))&&(xi=1,Mn.fire(),!zi.formation)){const s=Math.atan2(gf.x,-gf.z),e=1100,t=[Ye.position.x+Math.sin(s)*e,Math.max(520,Ye.position.y+260),Ye.position.z-Math.cos(s)*e];zi.startDrones({centre:t,yaw:s*180/Math.PI,from:[t[0],t[2]]},Ge.uTime.value+5)}}let Qn=null,Xs=null;const Pn=[],hv=[];function uv(){const s=ce.pos,e=s.y-1.7;let t=null,n=4.6*4.6;for(const i of Pn){const r=(i.x-s.x)**2+(i.z-s.z)**2;r<n&&Math.abs(i.y-e)<2.5&&(n=r,t=i)}if(e<2.5)for(const i of Qn.parkedNear(s.x,s.z,4.6,hv)){const r=(i.x-s.x)**2+(i.z-s.z)**2;r<n&&(n=r,t=i)}return t}function fv(){if(ce.mode!=="walk")return;let s=uv();s&&(s instanceof ah||(Qn.removeParked(s),s=new ah(s.type,s.tint,s.x,s.z,s.h),Pn.push(s)),ce.enter(s))}const ph=[];function xf(s,e,t,n){const i=e*.26,r=Math.sin(s.h),o=Math.cos(s.h),a=s.y||0;ph.push({x:s.x+r*i,y:a,z:s.z-o*i,r:t,...n},{x:s.x-r*i,y:a,z:s.z+o*i,r:t,...n})}function XE(s){ph.length=0;for(const e of Xs.cars)(e.x-s.x)**2+(e.z-s.z)**2<900&&xf(e,e.half*2,e.half>3?1.4:1.1,{car:e});for(const e of Qn.parkedNear(s.x,s.z,14,hv))xf(e,4.6,1.1,{parked:e});for(const e of Pn)e!==s&&(e.x-s.x)**2+(e.z-s.z)**2<400&&xf(e,e.len,1.1,{loose:e});return ph}function qE(){for(const s of ph){if(!s.shove)continue;let e=s.loose;s.parked&&!s.parked.gone&&(Qn.removeParked(s.parked),e=new ah(s.parked.type,s.parked.tint,s.parked.x,s.parked.z,s.parked.h),Pn.push(e)),e&&(e.vx+=s.shove.vx,e.vz+=s.shove.vz)}for(;Pn.length>80;)Pn.splice(Pn[0]===ce.vehicle?1:0,1)}const YE={f:0,r:0,handbrake:!0,boost:!1},Vi=new ie;function Ca(){ti&&(ti.lights.material.uniforms.uScale.value=Xt.getDrawingBufferSize(Vi).y*In.scale/(2*Math.tan(Ye.fov*Math.PI/360)))}function dv(){ki&&ki.busy||(Xt.setSize(window.innerWidth,window.innerHeight),Ye.aspect=window.innerWidth/window.innerHeight,Ye.updateProjectionMatrix(),Xt.getDrawingBufferSize(Vi),In.setSize(Vi.x,Vi.y,Math.round(Ni.steps[Ni.step][1]*Ni.cap()*100)/100),Ca())}window.addEventListener("resize",dv);function $E(s,e){const t=Ye.fov;return Xt.setPixelRatio(1),Xt.setSize(s,e,!1),Ye.aspect=s/e,Ye.updateProjectionMatrix(),In.samples=4,In.setSize(s,e,1),Ca(),()=>{Xt.setPixelRatio(cv),Ye.fov=t,Xt.setSize(window.innerWidth,window.innerHeight),Ye.aspect=window.innerWidth/window.innerHeight,Ye.updateProjectionMatrix(),Xt.getDrawingBufferSize(Vi),In.samples=Ni.steps[Ni.step][0],In.setSize(Vi.x,Vi.y,Math.round(Ni.steps[Ni.step][1]*Ni.cap()*100)/100),Ca()}}const nu=()=>document.pointerLockElement===hs;let Vd=-1/0;hs.addEventListener("pointerdown",s=>{["touch","pen"].includes(s.pointerType)&&(Vd=performance.now())});function mh(s){var e,t,n;if(ce&&(ce.active=!0,Mn.unlock(),Ea.classList.add("hidden"),!(["touch","pen"].includes(s==null?void 0:s.pointerType)||matchMedia("(pointer: coarse)").matches)))try{(n=(t=(e=hs.requestPointerLock)==null?void 0:e.call(hs))==null?void 0:t.catch)==null||n.call(t,()=>Gt("mouse-hint").textContent="按住拖动转向")}catch{Gt("mouse-hint").textContent="按住拖动转向"}}Ea.addEventListener("click",mh);hs.addEventListener("click",s=>{["touch","pen"].includes(s.pointerType)||performance.now()-Vd<800||ce&&!nu()&&mh(s)});document.addEventListener("pointerlockchange",()=>{ce&&!nu()&&ce.active&&(av.textContent="已暂停",Li.textContent="点击画面继续",Ea.classList.remove("hidden"),ce.active=!1,ce.keys.clear())});let Hd=!1;hs.addEventListener("mousedown",()=>{performance.now()-Vd<800||(Hd=!0,nu()&&dh())});window.addEventListener("mouseup",()=>Hd=!1);window.addEventListener("mousemove",s=>{ce&&(nu()||Hd&&ce.active)&&ce.look(s.movementX,s.movementY)});window.addEventListener("keydown",s=>{if(!(!ce||s.metaKey||s.ctrlKey||s.altKey)){if(ki.busy){s.code==="Escape"&&ki.cancel(),s.preventDefault();return}if(!fh.handleKey(s)&&(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(s.code)&&s.preventDefault(),!s.repeat&&(ce.keys.add(s.code),!!ce.active))){if(s.code==="KeyF")return Os.openSearch();if(s.code==="KeyG"&&dh(),s.code==="KeyM"&&Mn.setMuted(!Mn.muted),s.code==="KeyC"&&ce.mode==="walk"&&(ce.thirdPerson=!ce.thirdPerson),s.code==="KeyV"&&ce.toggleMode(),s.code==="KeyE"){const e=ce.mode;e==="walk"?fv():e==="drive"&&ce.speed<3&&ce.exit(),ce.mode!==e&&Mn.door()}s.code==="KeyT"&&(xi=xi?0:1),s.code==="KeyH"&&document.body.classList.toggle("no-hud")}}});window.addEventListener("keyup",s=>ce==null?void 0:ce.keys.delete(s.code));window.addEventListener("blur",()=>ce==null?void 0:ce.keys.clear());const I0=Gt("prompt"),KE={row:Gt("row-dest"),text:Gt("s-dest")},Or={mode:Gt("s-mode"),pos:Gt("s-pos"),alt:Gt("s-alt"),speed:Gt("s-speed"),place:Gt("s-place"),fps:Gt("s-fps")};function ZE(s,e){let t=null,n=150*150;for(const i of It.places){const r=(i.x-s)**2+(i.z-e)**2;r<n&&(n=r,t=i)}return t}function jE(s){const e=It.meta,t=e.lat0-ce.pos.z/e.mz,n=e.lon0+ce.pos.x/e.mx;Or.mode.textContent=ce.mode==="drive"?"驾驶":ce.mode==="fly"?"飞行":ce.onGround?"步行":"下落中";const i=ce.mode==="walk"&&ce.active&&uv()?"按 E 上车":ce.mode==="drive"&&ce.speed<3?"按 E 下车":"";I0.textContent=i,I0.classList.toggle("show",!!i),Or.pos.textContent=`${t.toFixed(5)}°N  ${Math.abs(n).toFixed(5)}°${n>=0?"E":"W"}`,Or.alt.textContent=`${ce.mode==="drive"?0:Math.max(0,ce.pos.y-(ce.mode==="walk"?1.7:0)).toFixed(0)} m`,Or.speed.textContent=`${(ce.speed*3.6).toFixed(0)} km/h`;const r=ZE(ce.pos.x,ce.pos.z);Or.place.textContent=r?r.n:"—",Or.fps.textContent=`${s.toFixed(0)} fps`+(In.scale<.995?` · 画面 ${(In.scale*100).toFixed(0)}%`:"")}const JE=new Dd;let Bn=0,vf=0,yf=0,ul=0,P0=60;const Ho=new I,QE=new I;function eC(s){return s===void 0?xi:(Bn=xi=s?1:0,Tx(Bn),ti&&(ti.lights.visible=Bn>.02),Bn)}const Ni={steps:[[4,1],[2,1],[2,.88],[2,.78],[2,.69],[2,.61],[2,.54],[2,.48]],step:0,times:[],calm:0,patience:4,tried:-1,wait:0,cap:()=>Math.min(1,Math.sqrt(32e5/Math.max(1,Xt.getDrawingBufferSize(Vi).x*Vi.y))),apply(){const[s,e]=this.steps[this.step];In.samples=s,In.scale=Math.round(e*this.cap()*100)/100,Ca(),this.times.length=0,this.wait=4},frame(s){if(this.wait>0)return this.wait--;if(this.times.push(s),this.times.length<30)return;const e=this.times.slice().sort((i,r)=>i-r),t=e[15];this.times.length=0;const n=t*30/1e3;t>21.5&&this.step<this.steps.length-1?(this.tried===this.step&&(this.patience=Math.min(this.patience*2,60)),this.step=Math.min(this.step+(t>30?2:1),this.steps.length-1),this.tried=-1,this.calm=0,this.apply()):t<17.6?(this.calm+=n,this.calm>2&&(this.tried=-1),this.calm>this.patience&&this.step>0&&(this.step--,this.tried=this.step,this.calm=0,this.apply())):this.calm=0}};function pv(){requestAnimationFrame(pv);const s=JE.getDelta(),e=Math.min(s,.05);ki&&ki.busy||(ti&&s<.25&&!document.hidden&&Ni.frame(s*1e3),mv(e),_l==null||_l.update(e),In.render())}function mv(s,e,t=!1){if(Ge.uTime.value+=s,Bn!==xi){Bn+=Math.sign(xi-Bn)*s/1.6,Bn=Math.max(0,Math.min(1,Bn));const n=Bn*Bn*(3-2*Bn);Tx(n),ti&&(ti.lights.visible=n>.02)}if(ce){ce.update(s);let n=null;if(e){Ye.position.fromArray(e.pos),Ye.quaternion.fromArray(e.quat),Ye.fov!==e.fov&&(Ye.fov=e.fov,Ye.updateProjectionMatrix(),Ca()),Ye.updateMatrixWorld(),Ye.getWorldDirection(Ho);const r=Math.min(Ho.y<-.02?Ye.position.y/-Ho.y:1/0,450+Ye.position.y);n=QE.set(Ye.position.x+Ho.x*r,Ye.position.y,Ye.position.z+Ho.z*r)}else fh.update(s)&&(n=Ye.position);qa.position.copy(Ye.position);const i=ce.vehicle;i&&qE();for(const r of Pn)r!==i&&(r.vx||r.vz)&&(r.update(s,YE,ce.colliders,[],It.meta.bounds,ce.surfaces),Math.abs(r.vx)+Math.abs(r.vz)<.05&&(r.vx=r.vz=0));cl.length=0;for(const r of Xs.cars)cl.push(r);i&&(zr.x=i.x,zr.y=i.y,zr.z=i.z,zr.h=i.h,zr.v=Math.abs(i.speed),cl.push(zr)),hl.x=n?n.x:i?i.x:ce.pos.x,hl.z=n?n.z:i?i.z:ce.pos.z,hl.y=n?n.y:i?i.y:ce.mode==="fly"?ce.pos.y:ce.pos.y-1.7,Bs.update(s,hl,cl),Vo.length=0;for(const r of Pn)Vo.push(r);ce.mode==="walk"&&(ll.x=ce.pos.x,ll.y=ce.pos.y-1.7,ll.z=ce.pos.z,Vo.push(ll));for(const r of Bs.people)r.crossing&&Vo.push(r);if(Xs.update(s,n||(i?{x:i.x,y:0,z:i.z}:ce.pos),Vo),i&&Math.abs(i.speed)>3){const r=Math.sin(i.h),o=Math.cos(i.h),a=(i.radius+.35)**2;for(const c of Bs.people){if(c.state==="down"||Math.abs(c.y-i.y)>2)continue;const l=c.x-i.x,h=c.z-i.z;if(l*l+h*h>25)continue;const u=i.len*.27;((l-r*u)**2+(h+o*u)**2<a||(l+r*u)**2+(h-o*u)**2<a)&&(Bs.knock(c,i.vx,i.vz),Mn.impact(4))}}t||Qn.updateParked(Ye.position),Qn.drawDynamic(Pn.length?Xs.cars.concat(Pn):Xs.cars,Ye.position,Ge.uNight.value),t||(Os.update(s,i||ce.pos,i?ce.camH+ce.orbit:ce.yaw,ce.mode==="fly"?ce.pos.y:0,!!i,KE),jo.update(Ye.position)),zi.update(s,Ye.position),al.length=0,ce.visibleFigure&&al.push(ce.visibleFigure);for(const r of Bs.people)al.push(r);Jo.draw(al,s,Ye.position),i&&i.impact>1.5&&Ge.uTime.value-R0>.18&&(R0=Ge.uTime.value,Mn.impact(i.impact)),t||(Mn.update(s,{mode:ce.mode,speed:ce.speed,altitude:i?i.y:ce.mode==="fly"?ce.pos.y:Math.max(0,ce.pos.y-1.7),onGround:ce.onGround,throttle:i&&ce.active?(ce.key("KeyW")||ce.key("ArrowUp")?1:0)-(ce.key("KeyS")||ce.key("ArrowDown")?1:0):0,boost:ce.active&&(ce.key("ShiftLeft")||ce.key("ShiftRight")),handbrake:!!i&&ce.active&&ce.key("Space"),slip:i?Math.abs(i.vx*Math.cos(i.h)+i.vz*Math.sin(i.h)):0,night:Ge.uNight.value}),lv.update(n||ce.vehicle||ce.pos,n?n.y:ce.mode==="fly"?ce.pos.y:0,Ge.uNight.value)),yf++,ul+=s,vf+=s,ul>=.5&&(P0=yf/ul,yf=0,ul=0),vf>=.2&&(vf=0,jE(P0))}}async function tC(){Li.textContent="下载城市数据…";const s=await Xa(Qh("city.json"));if(!s.ok)throw new Error(`city.json: HTTP ${s.status}（先运行 npm run data 生成数据）`);It=await s.json(),Gt("area").textContent=It.meta.name,Li.textContent="安放地标…";const e=aE(en,It);ti=await rT(It,en,d=>Li.textContent=d,e);{const d=[],p=ti.lights.geometry.attributes.position,x=(m,g)=>Math.abs(Math.sin(m*127.1+g*311.7)*43758.5453)%1;for(let m=0;m<p.count;m++){const g=x(m,1)<.25;p.getY(m)<6?d.push(p.getX(m),p.getZ(m),7,1.1,.86,.56):d.push(p.getX(m),p.getZ(m),13,...g?[1.25,1.3,1.28]:[1.55,1.18,.76])}CA(Xt,It.meta.bounds,d)}const t=bE(en,It);Li.textContent="种树…",jo=new R2(en,It.trees);const n=await jo.loadModels();jo.build(),Li.textContent="计算碰撞…",await new Promise(d=>setTimeout(d));const i=new oT(It.buildings.filter(d=>d.lm==null||!e.has(d.lm)).concat(e.records));Li.textContent="布置屋顶…",await new Promise(d=>setTimeout(d));const r=X2(en,It.buildings,i,e);q2(en),Li.textContent="停车、发车…",await new Promise(d=>setTimeout(d));const o=new h2(It.roads);Qn=new a2(en);const a=await Qn.loadModels();Qn.buildParked(c2(o,a)),Xs=new d2(o,a),lv=new I2(Xt,en),Jo=new iE(en);const c=await Jo.loadModels();Bs=new oE(It.roads,{count:220,radius:170,kinds:Jo.kinds}),zi=new V2(en,i),zi.onBurst=(d,p)=>Mn.burst(Math.hypot(d-Ye.position.x,p-Ye.position.z)),Os=new y2(It,o,en),Os.onOpen=()=>{var d;ce.active=!1,ce.keys.clear(),(d=document.exitPointerLock)==null||d.call(document)},Os.onClose=mh;const l=new dT(Ye,i,It.meta.spawn,It.meta.bounds);l.solids=XE,l.surfaces=new Y2(It.roads),l.update(0);const h=new kd(Ye);ki=zE({renderer:Xt,scene:en,camera:Ye,tick:mv,viewport:$E,night:eC,lightShow:zi,post:In});const u=async(d,p,x)=>{const m=Mn.muted,g=l.active;Mn.setMuted(!0),l.active=!1,l.keys.clear();try{return await ki.record(d,p,x)}finally{Mn.setMuted(m),l.active=g}};fh=NE({director:h,camera:Ye,player:l,extras:[]}),ce=l,dv();const f=ti.stats;Gt("counts").textContent=`${f.buildings.toLocaleString()} 楼块 · ${f.roads.toLocaleString()} 段路 · ${It.landmarks.length} 座地标简模`,av.textContent="深圳",Li.textContent="从福田的街道，走进这座城市的天际线。",Ea.classList.add("ready"),_l=lE({city:It,player:ce,camera:Ye,scene:en,env:Ge,nav:Os,cars:Qn,loose:Pn,Vehicle:ah,start:mh,overlay:Ea,setNight:d=>xi=d,getNight:()=>xi,fireLight:dh,audio:Mn}),window.__game={THREE:SA,renderer:Xt,scene:en,camera:Ye,player:ce,env:Ge,world:ti,city:It,cars:Qn,traffic:Xs,graph:o,nav:Os,trees:jo,roofs:r,audio:Mn,people:Jo,peds:Bs,characters:c,landmarks:e,bridges:t,lightShow:zi,fireLight:dh,loose:Pn,directorUI:fh,director:h,recorder:ki,record:u,post:In,models:a,treeModels:n,enterCar:fv,setNight:d=>xi=d?1:0}}pv();tC().catch(s=>{console.error(s),Mv(String(s.message||s))});
