(()=>{var Up=Object.create;var pu=Object.defineProperty;var Fp=Object.getOwnPropertyDescriptor;var kp=Object.getOwnPropertyNames;var Op=Object.getPrototypeOf,Bp=Object.prototype.hasOwnProperty;var Hp=(s,t)=>()=>(t||s((t={exports:{}}).exports,t),t.exports);var Gp=(s,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of kp(t))!Bp.call(s,i)&&i!==e&&pu(s,i,{get:()=>t[i],enumerable:!(n=Fp(t,i))||n.enumerable});return s};var Vp=(s,t,e)=>(e=s!=null?Up(Op(s)):{},Gp(t||!s||!s.__esModule?pu(e,"default",{value:s,enumerable:!0}):e,s));var Pd=Hp((yM,dh)=>{"use strict";dh.exports=ec;dh.exports.default=ec;function ec(s,t,e){e=e||2;var n=t&&t.length,i=n?t[0]*e:s.length,r=Ad(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;var a,c,l,h,u,f,d;if(n&&(r=W1(s,t,r,e)),s.length>80*e){a=l=s[0],c=h=s[1];for(var p=e;p<i;p+=e)u=s[p],f=s[p+1],u<a&&(a=u),f<c&&(c=f),u>l&&(l=u),f>h&&(h=f);d=Math.max(l-a,h-c),d=d!==0?32767/d:0}return lo(r,o,e,a,c,d,0),o}function Ad(s,t,e,n,i){var r,o;if(i===fh(s,t,e,n)>0)for(r=t;r<e;r+=n)o=Td(r,s[r],s[r+1],o);else for(r=e-n;r>=t;r-=n)o=Td(r,s[r],s[r+1],o);return o&&nc(o,o.next)&&(uo(o),o=o.next),o}function ys(s,t){if(!s)return s;t||(t=s);var e=s,n;do if(n=!1,!e.steiner&&(nc(e,e.next)||$e(e.prev,e,e.next)===0)){if(uo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function lo(s,t,e,n,i,r,o){if(s){!o&&r&&K1(s,n,i,r);for(var a=s,c,l;s.prev!==s.next;){if(c=s.prev,l=s.next,r?H1(s,n,i,r):B1(s)){t.push(c.i/e|0),t.push(s.i/e|0),t.push(l.i/e|0),uo(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=G1(ys(s),t,e),lo(s,t,e,n,i,r,2)):o===2&&V1(s,t,e,n,i,r):lo(ys(s),t,e,n,i,r,1);break}}}}function B1(s){var t=s.prev,e=s,n=s.next;if($e(t,e,n)>=0)return!1;for(var i=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=i<r?i<o?i:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,f=i>r?i>o?i:o:r>o?r:o,d=a>c?a>l?a:l:c>l?c:l,p=n.next;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&gr(i,a,r,c,o,l,p.x,p.y)&&$e(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function H1(s,t,e,n){var i=s.prev,r=s,o=s.next;if($e(i,r,o)>=0)return!1;for(var a=i.x,c=r.x,l=o.x,h=i.y,u=r.y,f=o.y,d=a<c?a<l?a:l:c<l?c:l,p=h<u?h<f?h:f:u<f?u:f,v=a>c?a>l?a:l:c>l?c:l,g=h>u?h>f?h:f:u>f?u:f,m=hh(d,p,t,e,n),_=hh(v,g,t,e,n),x=s.prevZ,y=s.nextZ;x&&x.z>=m&&y&&y.z<=_;){if(x.x>=d&&x.x<=v&&x.y>=p&&x.y<=g&&x!==i&&x!==o&&gr(a,h,c,u,l,f,x.x,x.y)&&$e(x.prev,x,x.next)>=0||(x=x.prevZ,y.x>=d&&y.x<=v&&y.y>=p&&y.y<=g&&y!==i&&y!==o&&gr(a,h,c,u,l,f,y.x,y.y)&&$e(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;x&&x.z>=m;){if(x.x>=d&&x.x<=v&&x.y>=p&&x.y<=g&&x!==i&&x!==o&&gr(a,h,c,u,l,f,x.x,x.y)&&$e(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=_;){if(y.x>=d&&y.x<=v&&y.y>=p&&y.y<=g&&y!==i&&y!==o&&gr(a,h,c,u,l,f,y.x,y.y)&&$e(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function G1(s,t,e){var n=s;do{var i=n.prev,r=n.next.next;!nc(i,r)&&Rd(i,n,n.next,r)&&ho(i,r)&&ho(r,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),uo(n),uo(n.next),n=s=r),n=n.next}while(n!==s);return ys(n)}function V1(s,t,e,n,i,r){var o=s;do{for(var a=o.next.next;a!==o.prev;){if(o.i!==a.i&&$1(o,a)){var c=Cd(o,a);o=ys(o,o.next),c=ys(c,c.next),lo(o,t,e,n,i,r,0),lo(c,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function W1(s,t,e,n){var i=[],r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:s.length,l=Ad(s,a,c,n,!1),l===l.next&&(l.steiner=!0),i.push(J1(l));for(i.sort(X1),r=0;r<i.length;r++)e=q1(i[r],e);return e}function X1(s,t){return s.x-t.x}function q1(s,t){var e=Y1(s,t);if(!e)return t;var n=Cd(e,s);return ys(n,n.next),ys(e,e.next)}function Y1(s,t){var e=t,n=s.x,i=s.y,r=-1/0,o;do{if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){var a=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(a<=n&&a>r&&(r=a,o=e.x<e.next.x?e:e.next,a===n))return o}e=e.next}while(e!==t);if(!o)return null;var c=o,l=o.x,h=o.y,u=1/0,f;e=o;do n>=e.x&&e.x>=l&&n!==e.x&&gr(i<h?n:r,i,l,h,i<h?r:n,i,e.x,e.y)&&(f=Math.abs(i-e.y)/(n-e.x),ho(e,s)&&(f<u||f===u&&(e.x>o.x||e.x===o.x&&Z1(o,e)))&&(o=e,u=f)),e=e.next;while(e!==c);return o}function Z1(s,t){return $e(s.prev,s,t.prev)<0&&$e(t.next,s,s.next)<0}function K1(s,t,e,n){var i=s;do i.z===0&&(i.z=hh(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,j1(i)}function j1(s){var t,e,n,i,r,o,a,c,l=1;do{for(e=s,s=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;e=n}r.nextZ=null,l*=2}while(o>1);return s}function hh(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function J1(s){var t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function gr(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function $1(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Q1(s,t)&&(ho(s,t)&&ho(t,s)&&t_(s,t)&&($e(s.prev,s,t.prev)||$e(s,t.prev,t))||nc(s,t)&&$e(s.prev,s,s.next)>0&&$e(t.prev,t,t.next)>0)}function $e(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function nc(s,t){return s.x===t.x&&s.y===t.y}function Rd(s,t,e,n){var i=tc($e(s,t,e)),r=tc($e(s,t,n)),o=tc($e(e,n,s)),a=tc($e(e,n,t));return!!(i!==r&&o!==a||i===0&&Qa(s,e,t)||r===0&&Qa(s,n,t)||o===0&&Qa(e,s,n)||a===0&&Qa(e,t,n))}function Qa(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function tc(s){return s>0?1:s<0?-1:0}function Q1(s,t){var e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Rd(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function ho(s,t){return $e(s.prev,s,s.next)<0?$e(s,t,s.next)>=0&&$e(s,s.prev,t)>=0:$e(s,t,s.prev)<0||$e(s,s.next,t)<0}function t_(s,t){var e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Cd(s,t){var e=new uh(s.i,s.x,s.y),n=new uh(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Td(s,t,e,n){var i=new uh(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function uo(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function uh(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}ec.deviation=function(s,t,e,n){var i=t&&t.length,r=i?t[0]*e:s.length,o=Math.abs(fh(s,0,r,e));if(i)for(var a=0,c=t.length;a<c;a++){var l=t[a]*e,h=a<c-1?t[a+1]*e:s.length;o-=Math.abs(fh(s,l,h,e))}var u=0;for(a=0;a<n.length;a+=3){var f=n[a]*e,d=n[a+1]*e,p=n[a+2]*e;u+=Math.abs((s[f]-s[p])*(s[d+1]-s[f+1])-(s[f]-s[d])*(s[p+1]-s[f+1]))}return o===0&&u===0?0:Math.abs((u-o)/o)};function fh(s,t,e,n){for(var i=0,r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}ec.flatten=function(s){for(var t=s[0][0].length,e={vertices:[],holes:[],dimensions:t},n=0,i=0;i<s.length;i++){for(var r=0;r<s[i].length;r++)for(var o=0;o<t;o++)e.vertices.push(s[i][r][o]);i>0&&(n+=s[i-1].length,e.holes.push(n))}return e}});var Jl="160";var Wp=0,mu=1,Xp=2;var qa=1,$l=2,wi=3,di=0,mn=1,Ue=2;var Hi=0,Gi=1,ii=2,gu=3,xu=4,qp=5,cs=100,Yp=101,Zp=102,vu=103,yu=104,Kp=200,jp=201,Jp=202,$p=203,ol=204,al=205,Qp=206,t0=207,e0=208,n0=209,i0=210,s0=211,r0=212,o0=213,a0=214,c0=0,l0=1,h0=2,ca=3,u0=4,f0=5,d0=6,p0=7,Ql=0,m0=1,g0=2,Vi=0,x0=1,v0=2,y0=3,_0=4,M0=5,b0=6,_u="attached",w0="detached",ed=300,$s=301,Qs=302,cl=303,ll=304,Ya=306,ds=1e3,Un=1001,Vr=1002,en=1003,la=1004;var Dr=1005;var nn=1006,th=1007;var qn=1008;var fi=1009,S0=1010,E0=1011,eh=1012,nd=1013,Oi=1014,Ei=1015,ps=1016,id=1017,sd=1018,hs=1020,T0=1021,Wn=1023,A0=1024,R0=1025,us=1026,tr=1027,C0=1028,rd=1029,P0=1030,od=1031,ad=1033,Sc=33776,Ec=33777,Tc=33778,Ac=33779,Mu=35840,bu=35841,wu=35842,Su=35843,cd=36196,Eu=37492,Tu=37496,Au=37808,Ru=37809,Cu=37810,Pu=37811,Lu=37812,Iu=37813,zu=37814,Nu=37815,Du=37816,Uu=37817,Fu=37818,ku=37819,Ou=37820,Bu=37821,Rc=36492,Hu=36494,Gu=36495,L0=36283,Vu=36284,Wu=36285,Xu=36286,Za=2200,I0=2201,z0=2202,er=2300,ms=2301,Cc=2302,Ws=2400,Xs=2401,ha=2402,nh=2500,N0=2501,ld=0,Ka=1,ao=2,hd=3e3,fs=3001,D0=3200,U0=3201,ih=0,F0=1,An="",Ce="srgb",hn="srgb-linear",sh="display-p3",ja="display-p3-linear",ua="linear",qe="srgb",fa="rec709",da="p3";var As=7680;var qu=519,k0=512,O0=513,B0=514,ud=515,H0=516,G0=517,V0=518,W0=519,hl=35044,co=35048;var pa="300 es",ul=1035,Ti=2e3,ma=2001,Ai=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Yu=1234567,Ur=Math.PI/180,nr=180/Math.PI;function Xn(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Mn[s&255]+Mn[s>>8&255]+Mn[s>>16&255]+Mn[s>>24&255]+"-"+Mn[t&255]+Mn[t>>8&255]+"-"+Mn[t>>16&15|64]+Mn[t>>24&255]+"-"+Mn[e&63|128]+Mn[e>>8&255]+"-"+Mn[e>>16&255]+Mn[e>>24&255]+Mn[n&255]+Mn[n>>8&255]+Mn[n>>16&255]+Mn[n>>24&255]).toLowerCase()}function cn(s,t,e){return Math.max(t,Math.min(e,s))}function rh(s,t){return(s%t+t)%t}function X0(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function q0(s,t,e){return s!==t?(e-s)/(t-s):0}function Fr(s,t,e){return(1-e)*s+e*t}function Y0(s,t,e,n){return Fr(s,t,1-Math.exp(-e*n))}function Z0(s,t=1){return t-Math.abs(rh(s,t*2)-t)}function K0(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function j0(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function J0(s,t){return s+Math.floor(Math.random()*(t-s+1))}function $0(s,t){return s+Math.random()*(t-s)}function Q0(s){return s*(.5-Math.random())}function tm(s){s!==void 0&&(Yu=s);let t=Yu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function em(s){return s*Ur}function nm(s){return s*nr}function fl(s){return(s&s-1)===0&&s!==0}function im(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function ga(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function sm(s,t,e,n,i){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),p=o((n-t)/2);switch(i){case"XYX":s.set(a*h,c*u,c*f,a*l);break;case"YZY":s.set(c*f,a*h,c*u,a*l);break;case"ZXZ":s.set(c*u,c*f,a*h,a*l);break;case"XZX":s.set(a*h,c*p,c*d,a*l);break;case"YXY":s.set(c*d,a*h,c*p,a*l);break;case"ZYZ":s.set(c*p,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function ui(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Oe(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var fd={DEG2RAD:Ur,RAD2DEG:nr,generateUUID:Xn,clamp:cn,euclideanModulo:rh,mapLinear:X0,inverseLerp:q0,lerp:Fr,damp:Y0,pingpong:Z0,smoothstep:K0,smootherstep:j0,randInt:J0,randFloat:$0,randFloatSpread:Q0,seededRandom:tm,degToRad:em,radToDeg:nm,isPowerOfTwo:fl,ceilPowerOfTwo:im,floorPowerOfTwo:ga,setQuaternionFromProperEuler:sm,normalize:Oe,denormalize:ui},wt=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(cn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},be=class s{constructor(t,e,n,i,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l)}set(t,e,n,i,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],v=i[0],g=i[3],m=i[6],_=i[1],x=i[4],y=i[7],E=i[2],w=i[5],S=i[8];return r[0]=o*v+a*_+c*E,r[3]=o*g+a*x+c*w,r[6]=o*m+a*y+c*S,r[1]=l*v+h*_+u*E,r[4]=l*g+h*x+u*w,r[7]=l*m+h*y+u*S,r[2]=f*v+d*_+p*E,r[5]=f*g+d*x+p*w,r[8]=f*m+d*y+p*S,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,p=e*u+n*f+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=u*v,t[1]=(i*l-h*n)*v,t[2]=(a*n-i*o)*v,t[3]=f*v,t[4]=(h*e-i*c)*v,t[5]=(i*r-a*e)*v,t[6]=d*v,t[7]=(n*c-l*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-i*l,i*c,-i*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Pc.makeScale(t,e)),this}rotate(t){return this.premultiply(Pc.makeRotation(-t)),this}translate(t,e){return this.premultiply(Pc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Pc=new be;function dd(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Wr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function rm(){let s=Wr("canvas");return s.style.display="block",s}var Zu={};function kr(s){s in Zu||(Zu[s]=!0,console.warn(s))}var Ku=new be().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),ju=new be().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Lo={[hn]:{transfer:ua,primaries:fa,toReference:s=>s,fromReference:s=>s},[Ce]:{transfer:qe,primaries:fa,toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[ja]:{transfer:ua,primaries:da,toReference:s=>s.applyMatrix3(ju),fromReference:s=>s.applyMatrix3(Ku)},[sh]:{transfer:qe,primaries:da,toReference:s=>s.convertSRGBToLinear().applyMatrix3(ju),fromReference:s=>s.applyMatrix3(Ku).convertLinearToSRGB()}},om=new Set([hn,ja]),De={enabled:!0,_workingColorSpace:hn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!om.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,t,e){if(this.enabled===!1||t===e||!t||!e)return s;let n=Lo[t].toReference,i=Lo[e].fromReference;return i(n(s))},fromWorkingColorSpace:function(s,t){return this.convert(s,this._workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this._workingColorSpace)},getPrimaries:function(s){return Lo[s].primaries},getTransfer:function(s){return s===An?ua:Lo[s].transfer}};function js(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Lc(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Rs,xa=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Rs===void 0&&(Rs=Wr("canvas")),Rs.width=t.width,Rs.height=t.height;let n=Rs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Rs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Wr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=js(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(js(e[n]/255)*255):e[n]=js(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},am=0,va=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:am++}),this.uuid=Xn(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Ic(i[o].image)):r.push(Ic(i[o]))}else r=Ic(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ic(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?xa.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var cm=0,un=class s extends Ai{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Un,i=Un,r=nn,o=qn,a=Wn,c=fi,l=s.DEFAULT_ANISOTROPY,h=An){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cm++}),this.uuid=Xn(),this.name="",this.source=new va(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new wt(0,0),this.repeat=new wt(1,1),this.center=new wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new be,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(kr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===fs?Ce:An),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ed)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ds:t.x=t.x-Math.floor(t.x);break;case Un:t.x=t.x<0?0:1;break;case Vr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ds:t.y=t.y-Math.floor(t.y);break;case Un:t.y=t.y<0?0:1;break;case Vr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return kr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Ce?fs:hd}set encoding(t){kr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===fs?Ce:An}};un.DEFAULT_IMAGE=null;un.DEFAULT_MAPPING=ed;un.DEFAULT_ANISOTROPY=1;var Le=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],p=c[9],v=c[2],g=c[6],m=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(p+g)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(l+1)/2,y=(d+1)/2,E=(m+1)/2,w=(h+f)/4,S=(u+v)/4,P=(p+g)/4;return x>y&&x>E?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=w/n,r=S/n):y>E?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=w/i,r=P/i):E<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(E),n=S/r,i=P/r),this.set(n,i,r,e),this}let _=Math.sqrt((g-p)*(g-p)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(u-v)/_,this.z=(f-h)/_,this.w=Math.acos((l+d+m-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},dl=class extends Ai{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Le(0,0,t,e),this.scissorTest=!1,this.viewport=new Le(0,0,t,e);let i={width:t,height:e,depth:1};n.encoding!==void 0&&(kr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===fs?Ce:An),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new un(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new va(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},si=class extends dl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ya=class extends un{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=en,this.minFilter=en,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pl=class extends un{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=en,this.minFilter=en,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Je=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],f=r[o+0],d=r[o+1],p=r[o+2],v=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=p,t[e+3]=v;return}if(u!==v||c!==f||l!==d||h!==p){let g=1-a,m=c*f+l*d+h*p+u*v,_=m>=0?1:-1,x=1-m*m;if(x>Number.EPSILON){let E=Math.sqrt(x),w=Math.atan2(E,m*_);g=Math.sin(g*w)/E,a=Math.sin(a*w)/E}let y=a*_;if(c=c*g+f*y,l=l*g+d*y,h=h*g+p*y,u=u*g+v*y,g===1-a){let E=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=E,l*=E,h*=E,u*=E}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+h*u+c*d-l*f,t[e+1]=c*p+h*f+l*u-a*d,t[e+2]=l*p+h*d+a*f-c*u,t[e+3]=h*p-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(r/2),f=c(n/2),d=c(i/2),p=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"YZX":this._x=f*h*u+l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u-f*d*p;break;case"XZY":this._x=f*h*u-l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-i)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(cn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),i=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(i),n*Math.sin(r),n*Math.cos(r),e*Math.sin(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ju.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ju.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*i-a*n),h=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=i+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return zc.copy(this).projectOnVector(t),this.sub(zc)}reflect(t){return this.sub(zc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(cn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},zc=new k,Ju=new Je,sn=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ti.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ti.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ti.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ti):ti.fromBufferAttribute(r,o),ti.applyMatrix4(t.matrixWorld),this.expandByPoint(ti);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Io.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Io.copy(n.boundingBox)),Io.applyMatrix4(t.matrixWorld),this.union(Io)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,ti),ti.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Rr),zo.subVectors(this.max,Rr),Cs.subVectors(t.a,Rr),Ps.subVectors(t.b,Rr),Ls.subVectors(t.c,Rr),Ni.subVectors(Ps,Cs),Di.subVectors(Ls,Ps),is.subVectors(Cs,Ls);let e=[0,-Ni.z,Ni.y,0,-Di.z,Di.y,0,-is.z,is.y,Ni.z,0,-Ni.x,Di.z,0,-Di.x,is.z,0,-is.x,-Ni.y,Ni.x,0,-Di.y,Di.x,0,-is.y,is.x,0];return!Nc(e,Cs,Ps,Ls,zo)||(e=[1,0,0,0,1,0,0,0,1],!Nc(e,Cs,Ps,Ls,zo))?!1:(No.crossVectors(Ni,Di),e=[No.x,No.y,No.z],Nc(e,Cs,Ps,Ls,zo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ti).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ti).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(xi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},xi=[new k,new k,new k,new k,new k,new k,new k,new k],ti=new k,Io=new sn,Cs=new k,Ps=new k,Ls=new k,Ni=new k,Di=new k,is=new k,Rr=new k,zo=new k,No=new k,ss=new k;function Nc(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){ss.fromArray(s,r);let a=i.x*Math.abs(ss.x)+i.y*Math.abs(ss.y)+i.z*Math.abs(ss.z),c=t.dot(ss),l=e.dot(ss),h=n.dot(ss);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var lm=new sn,Cr=new k,Dc=new k,Fn=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):lm.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Cr.subVectors(t,this.center);let e=Cr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Cr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Dc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Cr.copy(t.center).add(Dc)),this.expandByPoint(Cr.copy(t.center).sub(Dc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},vi=new k,Uc=new k,Do=new k,Ui=new k,Fc=new k,Uo=new k,kc=new k,ir=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,vi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=vi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(vi.copy(this.origin).addScaledVector(this.direction,e),vi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Uc.copy(t).add(e).multiplyScalar(.5),Do.copy(e).sub(t).normalize(),Ui.copy(this.origin).sub(Uc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Do),a=Ui.dot(this.direction),c=-Ui.dot(Do),l=Ui.lengthSq(),h=Math.abs(1-o*o),u,f,d,p;if(h>0)if(u=o*c-a,f=o*a-c,p=r*h,u>=0)if(f>=-p)if(f<=p){let v=1/h;u*=v,f*=v,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=p?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Uc).addScaledVector(Do,f),d}intersectSphere(t,e){vi.subVectors(t.center,this.origin);let n=vi.dot(this.direction),i=vi.dot(vi)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,i=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,i=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,vi)!==null}intersectTriangle(t,e,n,i,r){Fc.subVectors(e,t),Uo.subVectors(n,t),kc.crossVectors(Fc,Uo);let o=this.direction.dot(kc),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ui.subVectors(this.origin,t);let c=a*this.direction.dot(Uo.crossVectors(Ui,Uo));if(c<0)return null;let l=a*this.direction.dot(Fc.cross(Ui));if(l<0||c+l>o)return null;let h=-a*Ui.dot(kc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},re=class s{constructor(t,e,n,i,r,o,a,c,l,h,u,f,d,p,v,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l,h,u,f,d,p,v,g)}set(t,e,n,i,r,o,a,c,l,h,u,f,d,p,v,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/Is.setFromMatrixColumn(t,0).length(),r=1/Is.setFromMatrixColumn(t,1).length(),o=1/Is.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,p=a*h,v=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+p*l,e[5]=f-v*l,e[9]=-a*c,e[2]=v-f*l,e[6]=p+d*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,p=l*h,v=l*u;e[0]=f+v*a,e[4]=p*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=v+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,p=l*h,v=l*u;e[0]=f-v*a,e[4]=-o*u,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=v-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,d=o*u,p=a*h,v=a*u;e[0]=c*h,e[4]=p*l-d,e[8]=f*l+v,e[1]=c*u,e[5]=v*l+f,e[9]=d*l-p,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,d=o*l,p=a*c,v=a*l;e[0]=c*h,e[4]=v-f*u,e[8]=p*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+p,e[10]=f-v*u}else if(t.order==="XZY"){let f=o*c,d=o*l,p=a*c,v=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+v,e[5]=o*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=a*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(hm,t,um)}lookAt(t,e,n){let i=this.elements;return Nn.subVectors(t,e),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),Fi.crossVectors(n,Nn),Fi.lengthSq()===0&&(Math.abs(n.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),Fi.crossVectors(n,Nn)),Fi.normalize(),Fo.crossVectors(Nn,Fi),i[0]=Fi.x,i[4]=Fo.x,i[8]=Nn.x,i[1]=Fi.y,i[5]=Fo.y,i[9]=Nn.y,i[2]=Fi.z,i[6]=Fo.z,i[10]=Nn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],v=n[6],g=n[10],m=n[14],_=n[3],x=n[7],y=n[11],E=n[15],w=i[0],S=i[4],P=i[8],M=i[12],b=i[1],C=i[5],L=i[9],D=i[13],R=i[2],z=i[6],U=i[10],F=i[14],O=i[3],q=i[7],B=i[11],V=i[15];return r[0]=o*w+a*b+c*R+l*O,r[4]=o*S+a*C+c*z+l*q,r[8]=o*P+a*L+c*U+l*B,r[12]=o*M+a*D+c*F+l*V,r[1]=h*w+u*b+f*R+d*O,r[5]=h*S+u*C+f*z+d*q,r[9]=h*P+u*L+f*U+d*B,r[13]=h*M+u*D+f*F+d*V,r[2]=p*w+v*b+g*R+m*O,r[6]=p*S+v*C+g*z+m*q,r[10]=p*P+v*L+g*U+m*B,r[14]=p*M+v*D+g*F+m*V,r[3]=_*w+x*b+y*R+E*O,r[7]=_*S+x*C+y*z+E*q,r[11]=_*P+x*L+y*U+E*B,r[15]=_*M+x*D+y*F+E*V,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],v=t[7],g=t[11],m=t[15];return p*(+r*c*u-i*l*u-r*a*f+n*l*f+i*a*d-n*c*d)+v*(+e*c*d-e*l*f+r*o*f-i*o*d+i*l*h-r*c*h)+g*(+e*l*u-e*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+m*(-i*a*h-e*c*u+e*a*f+i*o*u-n*o*f+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],v=t[13],g=t[14],m=t[15],_=u*g*l-v*f*l+v*c*d-a*g*d-u*c*m+a*f*m,x=p*f*l-h*g*l-p*c*d+o*g*d+h*c*m-o*f*m,y=h*v*l-p*u*l+p*a*d-o*v*d-h*a*m+o*u*m,E=p*u*c-h*v*c-p*a*f+o*v*f+h*a*g-o*u*g,w=e*_+n*x+i*y+r*E;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/w;return t[0]=_*S,t[1]=(v*f*r-u*g*r-v*i*d+n*g*d+u*i*m-n*f*m)*S,t[2]=(a*g*r-v*c*r+v*i*l-n*g*l-a*i*m+n*c*m)*S,t[3]=(u*c*r-a*f*r-u*i*l+n*f*l+a*i*d-n*c*d)*S,t[4]=x*S,t[5]=(h*g*r-p*f*r+p*i*d-e*g*d-h*i*m+e*f*m)*S,t[6]=(p*c*r-o*g*r-p*i*l+e*g*l+o*i*m-e*c*m)*S,t[7]=(o*f*r-h*c*r+h*i*l-e*f*l-o*i*d+e*c*d)*S,t[8]=y*S,t[9]=(p*u*r-h*v*r-p*n*d+e*v*d+h*n*m-e*u*m)*S,t[10]=(o*v*r-p*a*r+p*n*l-e*v*l-o*n*m+e*a*m)*S,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*d-e*a*d)*S,t[12]=E*S,t[13]=(h*v*i-p*u*i+p*n*f-e*v*f-h*n*g+e*u*g)*S,t[14]=(p*a*i-o*v*i-p*n*c+e*v*c+o*n*g-e*a*g)*S,t[15]=(o*u*i-h*a*i+h*n*c-e*u*c-o*n*f+e*a*f)*S,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,p=r*u,v=o*h,g=o*u,m=a*u,_=c*l,x=c*h,y=c*u,E=n.x,w=n.y,S=n.z;return i[0]=(1-(v+m))*E,i[1]=(d+y)*E,i[2]=(p-x)*E,i[3]=0,i[4]=(d-y)*w,i[5]=(1-(f+m))*w,i[6]=(g+_)*w,i[7]=0,i[8]=(p+x)*S,i[9]=(g-_)*S,i[10]=(1-(f+v))*S,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=Is.set(i[0],i[1],i[2]).length(),o=Is.set(i[4],i[5],i[6]).length(),a=Is.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],ei.copy(this);let l=1/r,h=1/o,u=1/a;return ei.elements[0]*=l,ei.elements[1]*=l,ei.elements[2]*=l,ei.elements[4]*=h,ei.elements[5]*=h,ei.elements[6]*=h,ei.elements[8]*=u,ei.elements[9]*=u,ei.elements[10]*=u,e.setFromRotationMatrix(ei),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=Ti){let c=this.elements,l=2*r/(e-t),h=2*r/(n-i),u=(e+t)/(e-t),f=(n+i)/(n-i),d,p;if(a===Ti)d=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===ma)d=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=Ti){let c=this.elements,l=1/(e-t),h=1/(n-i),u=1/(o-r),f=(e+t)*l,d=(n+i)*h,p,v;if(a===Ti)p=(o+r)*u,v=-2*u;else if(a===ma)p=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=v,c[14]=-p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Is=new k,ei=new re,hm=new k(0,0,0),um=new k(1,1,1),Fi=new k,Fo=new k,Nn=new k,$u=new re,Qu=new Je,_a=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(cn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-cn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(cn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-cn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(cn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-cn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return $u.makeRotationFromQuaternion(t),this.setFromRotationMatrix($u,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Qu.setFromEuler(this),this.setFromQuaternion(Qu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_a.DEFAULT_ORDER="XYZ";var Ma=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},fm=0,tf=new k,zs=new Je,yi=new re,ko=new k,Pr=new k,dm=new k,pm=new Je,ef=new k(1,0,0),nf=new k(0,1,0),sf=new k(0,0,1),mm={type:"added"},gm={type:"removed"},Ye=class s extends Ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fm++}),this.uuid=Xn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new k,e=new _a,n=new Je,i=new k(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new re},normalMatrix:{value:new be}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ma,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return zs.setFromAxisAngle(t,e),this.quaternion.multiply(zs),this}rotateOnWorldAxis(t,e){return zs.setFromAxisAngle(t,e),this.quaternion.premultiply(zs),this}rotateX(t){return this.rotateOnAxis(ef,t)}rotateY(t){return this.rotateOnAxis(nf,t)}rotateZ(t){return this.rotateOnAxis(sf,t)}translateOnAxis(t,e){return tf.copy(t).applyQuaternion(this.quaternion),this.position.add(tf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ef,t)}translateY(t){return this.translateOnAxis(nf,t)}translateZ(t){return this.translateOnAxis(sf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(yi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ko.copy(t):ko.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yi.lookAt(Pr,ko,this.up):yi.lookAt(ko,Pr,this.up),this.quaternion.setFromRotationMatrix(yi),i&&(yi.extractRotation(i.matrixWorld),zs.setFromRotationMatrix(yi),this.quaternion.premultiply(zs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(mm)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(gm)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),yi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),yi.multiply(t.parent.matrixWorld)),t.applyMatrix4(yi),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,t,dm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,pm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++){let a=i[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};Ye.DEFAULT_UP=new k(0,1,0);Ye.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ni=new k,_i=new k,Oc=new k,Mi=new k,Ns=new k,Ds=new k,rf=new k,Bc=new k,Hc=new k,Gc=new k,Oo=!1,qs=class s{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),ni.subVectors(t,e),i.cross(ni);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){ni.subVectors(i,e),_i.subVectors(n,e),Oc.subVectors(t,e);let o=ni.dot(ni),a=ni.dot(_i),c=ni.dot(Oc),l=_i.dot(_i),h=_i.dot(Oc),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,p=(o*h-a*c)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Mi)===null?!1:Mi.x>=0&&Mi.y>=0&&Mi.x+Mi.y<=1}static getUV(t,e,n,i,r,o,a,c){return Oo===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Oo=!0),this.getInterpolation(t,e,n,i,r,o,a,c)}static getInterpolation(t,e,n,i,r,o,a,c){return this.getBarycoord(t,e,n,i,Mi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Mi.x),c.addScaledVector(o,Mi.y),c.addScaledVector(a,Mi.z),c)}static isFrontFacing(t,e,n,i){return ni.subVectors(n,e),_i.subVectors(t,e),ni.cross(_i).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ni.subVectors(this.c,this.b),_i.subVectors(this.a,this.b),ni.cross(_i).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,i,r){return Oo===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Oo=!0),s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;Ns.subVectors(i,n),Ds.subVectors(r,n),Bc.subVectors(t,n);let c=Ns.dot(Bc),l=Ds.dot(Bc);if(c<=0&&l<=0)return e.copy(n);Hc.subVectors(t,i);let h=Ns.dot(Hc),u=Ds.dot(Hc);if(h>=0&&u<=h)return e.copy(i);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Ns,o);Gc.subVectors(t,r);let d=Ns.dot(Gc),p=Ds.dot(Gc);if(p>=0&&d<=p)return e.copy(r);let v=d*l-c*p;if(v<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(n).addScaledVector(Ds,a);let g=h*p-d*u;if(g<=0&&u-h>=0&&d-p>=0)return rf.subVectors(r,i),a=(u-h)/(u-h+(d-p)),e.copy(i).addScaledVector(rf,a);let m=1/(g+v+f);return o=v*m,a=f*m,e.copy(n).addScaledVector(Ns,o).addScaledVector(Ds,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},pd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ki={h:0,s:0,l:0},Bo={h:0,s:0,l:0};function Vc(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Ht=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ce){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,De.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=De.workingColorSpace){return this.r=t,this.g=e,this.b=n,De.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=De.workingColorSpace){if(t=rh(t,1),e=cn(e,0,1),n=cn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Vc(o,r,t+1/3),this.g=Vc(o,r,t),this.b=Vc(o,r,t-1/3)}return De.toWorkingColorSpace(this,i),this}setStyle(t,e=Ce){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ce){let n=pd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=js(t.r),this.g=js(t.g),this.b=js(t.b),this}copyLinearToSRGB(t){return this.r=Lc(t.r),this.g=Lc(t.g),this.b=Lc(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ce){return De.fromWorkingColorSpace(bn.copy(this),t),Math.round(cn(bn.r*255,0,255))*65536+Math.round(cn(bn.g*255,0,255))*256+Math.round(cn(bn.b*255,0,255))}getHexString(t=Ce){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=De.workingColorSpace){De.fromWorkingColorSpace(bn.copy(this),e);let n=bn.r,i=bn.g,r=bn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=De.workingColorSpace){return De.fromWorkingColorSpace(bn.copy(this),e),t.r=bn.r,t.g=bn.g,t.b=bn.b,t}getStyle(t=Ce){De.fromWorkingColorSpace(bn.copy(this),t);let e=bn.r,n=bn.g,i=bn.b;return t!==Ce?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ki),this.setHSL(ki.h+t,ki.s+e,ki.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ki),t.getHSL(Bo);let n=Fr(ki.h,Bo.h,e),i=Fr(ki.s,Bo.s,e),r=Fr(ki.l,Bo.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bn=new Ht;Ht.NAMES=pd;var xm=0,In=class extends Ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=Xn(),this.name="",this.type="Material",this.blending=Gi,this.side=di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ol,this.blendDst=al,this.blendEquation=cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ht(0,0,0),this.blendAlpha=0,this.depthFunc=ca,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=As,this.stencilZFail=As,this.stencilZPass=As,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Gi&&(n.blending=this.blending),this.side!==di&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ol&&(n.blendSrc=this.blendSrc),this.blendDst!==al&&(n.blendDst=this.blendDst),this.blendEquation!==cs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ca&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==qu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==As&&(n.stencilFail=this.stencilFail),this.stencilZFail!==As&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==As&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},tn=class extends In{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Ql,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var rn=new k,Ho=new wt,Se=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=hl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Ei,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ho.fromBufferAttribute(this,e),Ho.applyMatrix3(t),this.setXY(e,Ho.x,Ho.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix3(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix4(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyNormalMatrix(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.transformDirection(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ui(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Oe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ui(e,this.array)),e}setX(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ui(e,this.array)),e}setY(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ui(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ui(e,this.array)),e}setW(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array),i=Oe(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array),i=Oe(i,this.array),r=Oe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==hl&&(t.usage=this.usage),t}};var ba=class extends Se{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var wa=class extends Se{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var te=class extends Se{constructor(t,e,n){super(new Float32Array(t),e,n)}};var vm=0,Vn=new re,Wc=new Ye,Us=new k,Dn=new sn,Lr=new sn,pn=new k,ye=class s extends Ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=Xn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(dd(t)?wa:ba)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new be().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Vn.makeRotationFromQuaternion(t),this.applyMatrix4(Vn),this}rotateX(t){return Vn.makeRotationX(t),this.applyMatrix4(Vn),this}rotateY(t){return Vn.makeRotationY(t),this.applyMatrix4(Vn),this}rotateZ(t){return Vn.makeRotationZ(t),this.applyMatrix4(Vn),this}translate(t,e,n){return Vn.makeTranslation(t,e,n),this.applyMatrix4(Vn),this}scale(t,e,n){return Vn.makeScale(t,e,n),this.applyMatrix4(Vn),this}lookAt(t){return Wc.lookAt(t),Wc.updateMatrix(),this.applyMatrix4(Wc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Us).negate(),this.translate(Us.x,Us.y,Us.z),this}setFromPoints(t){let e=[];for(let n=0,i=t.length;n<i;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new te(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new sn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];Dn.setFromBufferAttribute(r),this.morphTargetsRelative?(pn.addVectors(this.boundingBox.min,Dn.min),this.boundingBox.expandByPoint(pn),pn.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(pn)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new k,1/0);return}if(t){let n=this.boundingSphere.center;if(Dn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Lr.setFromBufferAttribute(a),this.morphTargetsRelative?(pn.addVectors(Dn.min,Lr.min),Dn.expandByPoint(pn),pn.addVectors(Dn.max,Lr.max),Dn.expandByPoint(pn)):(Dn.expandByPoint(Lr.min),Dn.expandByPoint(Lr.max))}Dn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)pn.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(pn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)pn.fromBufferAttribute(a,l),c&&(Us.fromBufferAttribute(t,l),pn.add(Us)),i=Math.max(i,n.distanceToSquared(pn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.array,i=e.position.array,r=e.normal.array,o=e.uv.array,a=i.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Se(new Float32Array(4*a),4));let c=this.getAttribute("tangent").array,l=[],h=[];for(let b=0;b<a;b++)l[b]=new k,h[b]=new k;let u=new k,f=new k,d=new k,p=new wt,v=new wt,g=new wt,m=new k,_=new k;function x(b,C,L){u.fromArray(i,b*3),f.fromArray(i,C*3),d.fromArray(i,L*3),p.fromArray(o,b*2),v.fromArray(o,C*2),g.fromArray(o,L*2),f.sub(u),d.sub(u),v.sub(p),g.sub(p);let D=1/(v.x*g.y-g.x*v.y);isFinite(D)&&(m.copy(f).multiplyScalar(g.y).addScaledVector(d,-v.y).multiplyScalar(D),_.copy(d).multiplyScalar(v.x).addScaledVector(f,-g.x).multiplyScalar(D),l[b].add(m),l[C].add(m),l[L].add(m),h[b].add(_),h[C].add(_),h[L].add(_))}let y=this.groups;y.length===0&&(y=[{start:0,count:n.length}]);for(let b=0,C=y.length;b<C;++b){let L=y[b],D=L.start,R=L.count;for(let z=D,U=D+R;z<U;z+=3)x(n[z+0],n[z+1],n[z+2])}let E=new k,w=new k,S=new k,P=new k;function M(b){S.fromArray(r,b*3),P.copy(S);let C=l[b];E.copy(C),E.sub(S.multiplyScalar(S.dot(C))).normalize(),w.crossVectors(P,C);let D=w.dot(h[b])<0?-1:1;c[b*4]=E.x,c[b*4+1]=E.y,c[b*4+2]=E.z,c[b*4+3]=D}for(let b=0,C=y.length;b<C;++b){let L=y[b],D=L.start,R=L.count;for(let z=D,U=D+R;z<U;z+=3)M(n[z+0]),M(n[z+1]),M(n[z+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Se(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new k,r=new k,o=new k,a=new k,c=new k,l=new k,h=new k,u=new k;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),v=t.getX(f+1),g=t.getX(f+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)pn.fromBufferAttribute(t,e),pn.normalize(),t.setXYZ(e,pn.x,pn.y,pn.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,p=0;for(let v=0,g=c.length;v<g;v++){a.isInterleavedBufferAttribute?d=c[v]*a.data.stride+a.offset:d=c[v]*h;for(let m=0;m<h;m++)f[p++]=l[d++]}return new Se(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(i[c]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},of=new re,rs=new ir,Go=new Fn,af=new k,Fs=new k,ks=new k,Os=new k,Xc=new k,Vo=new k,Wo=new wt,Xo=new wt,qo=new wt,cf=new k,lf=new k,hf=new k,Yo=new k,Zo=new k,Pt=class extends Ye{constructor(t=new ye,e=new tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){Vo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Xc.fromBufferAttribute(u,t),o?Vo.addScaledVector(Xc,h):Vo.addScaledVector(Xc.sub(e),h))}e.add(Vo)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Go.copy(n.boundingSphere),Go.applyMatrix4(r),rs.copy(t.ray).recast(t.near),!(Go.containsPoint(rs.origin)===!1&&(rs.intersectSphere(Go,af)===null||rs.origin.distanceToSquared(af)>(t.far-t.near)**2))&&(of.copy(r).invert(),rs.copy(t.ray).applyMatrix4(of),!(n.boundingBox!==null&&rs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,rs)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=f.length;p<v;p++){let g=f[p],m=o[g.materialIndex],_=Math.max(g.start,d.start),x=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let y=_,E=x;y<E;y+=3){let w=a.getX(y),S=a.getX(y+1),P=a.getX(y+2);i=Ko(this,m,t,n,l,h,u,w,S,P),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){let _=a.getX(g),x=a.getX(g+1),y=a.getX(g+2);i=Ko(this,o,t,n,l,h,u,_,x,y),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,v=f.length;p<v;p++){let g=f[p],m=o[g.materialIndex],_=Math.max(g.start,d.start),x=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let y=_,E=x;y<E;y+=3){let w=y,S=y+1,P=y+2;i=Ko(this,m,t,n,l,h,u,w,S,P),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){let _=g,x=g+1,y=g+2;i=Ko(this,o,t,n,l,h,u,_,x,y),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function ym(s,t,e,n,i,r,o,a){let c;if(t.side===mn?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,t.side===di,a),c===null)return null;Zo.copy(a),Zo.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(Zo);return l<e.near||l>e.far?null:{distance:l,point:Zo.clone(),object:s}}function Ko(s,t,e,n,i,r,o,a,c,l){s.getVertexPosition(a,Fs),s.getVertexPosition(c,ks),s.getVertexPosition(l,Os);let h=ym(s,t,e,n,Fs,ks,Os,Yo);if(h){i&&(Wo.fromBufferAttribute(i,a),Xo.fromBufferAttribute(i,c),qo.fromBufferAttribute(i,l),h.uv=qs.getInterpolation(Yo,Fs,ks,Os,Wo,Xo,qo,new wt)),r&&(Wo.fromBufferAttribute(r,a),Xo.fromBufferAttribute(r,c),qo.fromBufferAttribute(r,l),h.uv1=qs.getInterpolation(Yo,Fs,ks,Os,Wo,Xo,qo,new wt),h.uv2=h.uv1),o&&(cf.fromBufferAttribute(o,a),lf.fromBufferAttribute(o,c),hf.fromBufferAttribute(o,l),h.normal=qs.getInterpolation(Yo,Fs,ks,Os,cf,lf,hf,new k),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new k,materialIndex:0};qs.getNormal(Fs,ks,Os,u.normal),h.face=u}return h}var Ve=class s extends ye{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,i,o,2),p("x","z","y",1,-1,t,n,-e,i,o,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new te(l,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(u,2));function p(v,g,m,_,x,y,E,w,S,P,M){let b=y/S,C=E/P,L=y/2,D=E/2,R=w/2,z=S+1,U=P+1,F=0,O=0,q=new k;for(let B=0;B<U;B++){let V=B*C-D;for(let Q=0;Q<z;Q++){let H=Q*b-L;q[v]=H*_,q[g]=V*x,q[m]=R,l.push(q.x,q.y,q.z),q[v]=0,q[g]=0,q[m]=w>0?1:-1,h.push(q.x,q.y,q.z),u.push(Q/S),u.push(1-B/P),F+=1}}for(let B=0;B<P;B++)for(let V=0;V<S;V++){let Q=f+V+z*B,H=f+V+z*(B+1),et=f+(V+1)+z*(B+1),lt=f+(V+1)+z*B;c.push(Q,H,lt),c.push(H,et,lt),O+=6}a.addGroup(d,O,M),d+=O,f+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function sr(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Tn(s){let t={};for(let e=0;e<s.length;e++){let n=sr(s[e]);for(let i in n)t[i]=n[i]}return t}function _m(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function md(s){return s.getRenderTarget()===null?s.outputColorSpace:De.workingColorSpace}var Mm={clone:sr,merge:Tn},bm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,vn=class extends In{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bm,this.fragmentShader=wm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=sr(t.uniforms),this.uniformsGroups=_m(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},rr=class extends Ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=Ti}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ln=class extends rr{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=nr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ur*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return nr*2*Math.atan(Math.tan(Ur*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ur*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,e-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Bs=-90,Hs=1,ml=class extends Ye{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new ln(Bs,Hs,t,e);i.layers=this.layers,this.add(i);let r=new ln(Bs,Hs,t,e);r.layers=this.layers,this.add(r);let o=new ln(Bs,Hs,t,e);o.layers=this.layers,this.add(o);let a=new ln(Bs,Hs,t,e);a.layers=this.layers,this.add(a);let c=new ln(Bs,Hs,t,e);c.layers=this.layers,this.add(c);let l=new ln(Bs,Hs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Ti)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ma)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Sa=class extends un{constructor(t,e,n,i,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:$s,super(t,e,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},gl=class extends si{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];e.encoding!==void 0&&(kr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===fs?Ce:An),this.texture=new Sa(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:nn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ve(5,5,5),r=new vn({name:"CubemapFromEquirect",uniforms:sr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:mn,blending:Hi});r.uniforms.tEquirect.value=e;let o=new Pt(i,r),a=e.minFilter;return e.minFilter===qn&&(e.minFilter=nn),new ml(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},qc=new k,Sm=new k,Em=new be,Si=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=qc.subVectors(n,e).cross(Sm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(qc),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Em.getNormalMatrix(t),i=this.coplanarPoint(qc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},os=new Fn,jo=new k,Xr=class{constructor(t=new Si,e=new Si,n=new Si,i=new Si,r=new Si,o=new Si){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ti){let n=this.planes,i=t.elements,r=i[0],o=i[1],a=i[2],c=i[3],l=i[4],h=i[5],u=i[6],f=i[7],d=i[8],p=i[9],v=i[10],g=i[11],m=i[12],_=i[13],x=i[14],y=i[15];if(n[0].setComponents(c-r,f-l,g-d,y-m).normalize(),n[1].setComponents(c+r,f+l,g+d,y+m).normalize(),n[2].setComponents(c+o,f+h,g+p,y+_).normalize(),n[3].setComponents(c-o,f-h,g-p,y-_).normalize(),n[4].setComponents(c-a,f-u,g-v,y-x).normalize(),e===Ti)n[5].setComponents(c+a,f+u,g+v,y+x).normalize();else if(e===ma)n[5].setComponents(a,u,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),os.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),os.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(os)}intersectsSprite(t){return os.center.set(0,0,0),os.radius=.7071067811865476,os.applyMatrix4(t.matrixWorld),this.intersectsSphere(os)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(jo.x=i.normal.x>0?t.max.x:t.min.x,jo.y=i.normal.y>0?t.max.y:t.min.y,jo.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(jo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function gd(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Tm(s,t){let e=t.isWebGL2,n=new WeakMap;function i(l,h){let u=l.array,f=l.usage,d=u.byteLength,p=s.createBuffer();s.bindBuffer(h,p),s.bufferData(h,u,f),l.onUploadCallback();let v;if(u instanceof Float32Array)v=s.FLOAT;else if(u instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(e)v=s.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else v=s.UNSIGNED_SHORT;else if(u instanceof Int16Array)v=s.SHORT;else if(u instanceof Uint32Array)v=s.UNSIGNED_INT;else if(u instanceof Int32Array)v=s.INT;else if(u instanceof Int8Array)v=s.BYTE;else if(u instanceof Uint8Array)v=s.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)v=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:v,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:d}}function r(l,h,u){let f=h.array,d=h._updateRange,p=h.updateRanges;if(s.bindBuffer(u,l),d.count===-1&&p.length===0&&s.bufferSubData(u,0,f),p.length!==0){for(let v=0,g=p.length;v<g;v++){let m=p[v];e?s.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count):s.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f.subarray(m.start,m.start+m.count))}h.clearUpdateRanges()}d.count!==-1&&(e?s.bufferSubData(u,d.offset*f.BYTES_PER_ELEMENT,f,d.offset,d.count):s.bufferSubData(u,d.offset*f.BYTES_PER_ELEMENT,f.subarray(d.offset,d.offset+d.count)),d.count=-1),h.onUploadCallback()}function o(l){return l.isInterleavedBufferAttribute&&(l=l.data),n.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=n.get(l);h&&(s.deleteBuffer(h.buffer),n.delete(l))}function c(l,h){if(l.isGLBufferAttribute){let f=n.get(l);(!f||f.version<l.version)&&n.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let u=n.get(l);if(u===void 0)n.set(l,i(l,h));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,l,h),u.version=l.version}}return{get:o,remove:a,update:c}}var ri=class s extends ye{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=t/a,f=e/c,d=[],p=[],v=[],g=[];for(let m=0;m<h;m++){let _=m*f-o;for(let x=0;x<l;x++){let y=x*u-r;p.push(y,-_,0),v.push(0,0,1),g.push(x/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let _=0;_<a;_++){let x=_+l*m,y=_+l*(m+1),E=_+1+l*(m+1),w=_+1+l*m;d.push(x,y,w),d.push(y,E,w)}this.setIndex(d),this.setAttribute("position",new te(p,3)),this.setAttribute("normal",new te(v,3)),this.setAttribute("uv",new te(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},Am=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rm=`#ifdef USE_ALPHAHASH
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
#endif`,Cm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Pm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Lm=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Im=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zm=`#ifdef USE_AOMAP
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
#endif`,Nm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dm=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,Um=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Fm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,km=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Om=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bm=`#ifdef USE_IRIDESCENCE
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
#endif`,Hm=`#ifdef USE_BUMPMAP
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
#endif`,Gm=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,Vm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ym=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Zm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Km=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,jm=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,Jm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,$m=`vec3 transformedNormal = objectNormal;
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
#endif`,Qm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,eg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ng=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ig="gl_FragColor = linearToOutputTexel( gl_FragColor );",sg=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,rg=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,og=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ag=`#ifdef USE_ENVMAP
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
#endif`,cg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lg=`#ifdef USE_ENVMAP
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
#endif`,hg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ug=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,pg=`#ifdef USE_GRADIENTMAP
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
}`,mg=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,gg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yg=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,_g=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,Mg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Eg=`PhysicalMaterial material;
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
#endif`,Tg=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,Ag=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,Rg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Cg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Pg=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Lg=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ig=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,zg=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Ng=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Dg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ug=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Fg=`#if defined( USE_POINTS_UV )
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
#endif`,kg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Og=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Bg=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Hg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,Gg=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,Vg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,Wg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Xg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Kg=`#ifdef USE_NORMALMAP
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
#endif`,jg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$g=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ex=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,nx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ix=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ox=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ax=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,lx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,hx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ux=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,fx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dx=`#ifdef USE_SKINNING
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
#endif`,px=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,mx=`#ifdef USE_SKINNING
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
#endif`,gx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,yx=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,_x=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Mx=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,bx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ex=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Tx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ax=`uniform sampler2D t2D;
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
}`,Rx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cx=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Px=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ix=`#include <common>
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
}`,zx=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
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
	#endif
}`,Nx=`#define DISTANCE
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
}`,Dx=`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Ux=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Fx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kx=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ox=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Bx=`#include <common>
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
}`,Hx=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Gx=`#define LAMBERT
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
}`,Vx=`#define LAMBERT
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Wx=`#define MATCAP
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
}`,Xx=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,qx=`#define NORMAL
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
}`,Yx=`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Zx=`#define PHONG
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
}`,Kx=`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,jx=`#define STANDARD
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
}`,Jx=`#define STANDARD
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,$x=`#define TOON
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
}`,Qx=`#define TOON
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,tv=`uniform float size;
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
}`,ev=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,nv=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,iv=`uniform vec3 color;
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
}`,sv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,rv=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,ve={alphahash_fragment:Am,alphahash_pars_fragment:Rm,alphamap_fragment:Cm,alphamap_pars_fragment:Pm,alphatest_fragment:Lm,alphatest_pars_fragment:Im,aomap_fragment:zm,aomap_pars_fragment:Nm,batching_pars_vertex:Dm,batching_vertex:Um,begin_vertex:Fm,beginnormal_vertex:km,bsdfs:Om,iridescence_fragment:Bm,bumpmap_pars_fragment:Hm,clipping_planes_fragment:Gm,clipping_planes_pars_fragment:Vm,clipping_planes_pars_vertex:Wm,clipping_planes_vertex:Xm,color_fragment:qm,color_pars_fragment:Ym,color_pars_vertex:Zm,color_vertex:Km,common:jm,cube_uv_reflection_fragment:Jm,defaultnormal_vertex:$m,displacementmap_pars_vertex:Qm,displacementmap_vertex:tg,emissivemap_fragment:eg,emissivemap_pars_fragment:ng,colorspace_fragment:ig,colorspace_pars_fragment:sg,envmap_fragment:rg,envmap_common_pars_fragment:og,envmap_pars_fragment:ag,envmap_pars_vertex:cg,envmap_physical_pars_fragment:_g,envmap_vertex:lg,fog_vertex:hg,fog_pars_vertex:ug,fog_fragment:fg,fog_pars_fragment:dg,gradientmap_pars_fragment:pg,lightmap_fragment:mg,lightmap_pars_fragment:gg,lights_lambert_fragment:xg,lights_lambert_pars_fragment:vg,lights_pars_begin:yg,lights_toon_fragment:Mg,lights_toon_pars_fragment:bg,lights_phong_fragment:wg,lights_phong_pars_fragment:Sg,lights_physical_fragment:Eg,lights_physical_pars_fragment:Tg,lights_fragment_begin:Ag,lights_fragment_maps:Rg,lights_fragment_end:Cg,logdepthbuf_fragment:Pg,logdepthbuf_pars_fragment:Lg,logdepthbuf_pars_vertex:Ig,logdepthbuf_vertex:zg,map_fragment:Ng,map_pars_fragment:Dg,map_particle_fragment:Ug,map_particle_pars_fragment:Fg,metalnessmap_fragment:kg,metalnessmap_pars_fragment:Og,morphcolor_vertex:Bg,morphnormal_vertex:Hg,morphtarget_pars_vertex:Gg,morphtarget_vertex:Vg,normal_fragment_begin:Wg,normal_fragment_maps:Xg,normal_pars_fragment:qg,normal_pars_vertex:Yg,normal_vertex:Zg,normalmap_pars_fragment:Kg,clearcoat_normal_fragment_begin:jg,clearcoat_normal_fragment_maps:Jg,clearcoat_pars_fragment:$g,iridescence_pars_fragment:Qg,opaque_fragment:tx,packing:ex,premultiplied_alpha_fragment:nx,project_vertex:ix,dithering_fragment:sx,dithering_pars_fragment:rx,roughnessmap_fragment:ox,roughnessmap_pars_fragment:ax,shadowmap_pars_fragment:cx,shadowmap_pars_vertex:lx,shadowmap_vertex:hx,shadowmask_pars_fragment:ux,skinbase_vertex:fx,skinning_pars_vertex:dx,skinning_vertex:px,skinnormal_vertex:mx,specularmap_fragment:gx,specularmap_pars_fragment:xx,tonemapping_fragment:vx,tonemapping_pars_fragment:yx,transmission_fragment:_x,transmission_pars_fragment:Mx,uv_pars_fragment:bx,uv_pars_vertex:wx,uv_vertex:Sx,worldpos_vertex:Ex,background_vert:Tx,background_frag:Ax,backgroundCube_vert:Rx,backgroundCube_frag:Cx,cube_vert:Px,cube_frag:Lx,depth_vert:Ix,depth_frag:zx,distanceRGBA_vert:Nx,distanceRGBA_frag:Dx,equirect_vert:Ux,equirect_frag:Fx,linedashed_vert:kx,linedashed_frag:Ox,meshbasic_vert:Bx,meshbasic_frag:Hx,meshlambert_vert:Gx,meshlambert_frag:Vx,meshmatcap_vert:Wx,meshmatcap_frag:Xx,meshnormal_vert:qx,meshnormal_frag:Yx,meshphong_vert:Zx,meshphong_frag:Kx,meshphysical_vert:jx,meshphysical_frag:Jx,meshtoon_vert:$x,meshtoon_frag:Qx,points_vert:tv,points_frag:ev,shadow_vert:nv,shadow_frag:iv,sprite_vert:sv,sprite_frag:rv},Ut={common:{diffuse:{value:new Ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new be},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new be}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new be},normalScale:{value:new wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0},uvTransform:{value:new be}},sprite:{diffuse:{value:new Ht(16777215)},opacity:{value:1},center:{value:new wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new be},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0}}},hi={basic:{uniforms:Tn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:ve.meshbasic_vert,fragmentShader:ve.meshbasic_frag},lambert:{uniforms:Tn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Ht(0)}}]),vertexShader:ve.meshlambert_vert,fragmentShader:ve.meshlambert_frag},phong:{uniforms:Tn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Ht(0)},specular:{value:new Ht(1118481)},shininess:{value:30}}]),vertexShader:ve.meshphong_vert,fragmentShader:ve.meshphong_frag},standard:{uniforms:Tn([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new Ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag},toon:{uniforms:Tn([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new Ht(0)}}]),vertexShader:ve.meshtoon_vert,fragmentShader:ve.meshtoon_frag},matcap:{uniforms:Tn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:ve.meshmatcap_vert,fragmentShader:ve.meshmatcap_frag},points:{uniforms:Tn([Ut.points,Ut.fog]),vertexShader:ve.points_vert,fragmentShader:ve.points_frag},dashed:{uniforms:Tn([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ve.linedashed_vert,fragmentShader:ve.linedashed_frag},depth:{uniforms:Tn([Ut.common,Ut.displacementmap]),vertexShader:ve.depth_vert,fragmentShader:ve.depth_frag},normal:{uniforms:Tn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:ve.meshnormal_vert,fragmentShader:ve.meshnormal_frag},sprite:{uniforms:Tn([Ut.sprite,Ut.fog]),vertexShader:ve.sprite_vert,fragmentShader:ve.sprite_frag},background:{uniforms:{uvTransform:{value:new be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ve.background_vert,fragmentShader:ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:ve.backgroundCube_vert,fragmentShader:ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ve.cube_vert,fragmentShader:ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ve.equirect_vert,fragmentShader:ve.equirect_frag},distanceRGBA:{uniforms:Tn([Ut.common,Ut.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ve.distanceRGBA_vert,fragmentShader:ve.distanceRGBA_frag},shadow:{uniforms:Tn([Ut.lights,Ut.fog,{color:{value:new Ht(0)},opacity:{value:1}}]),vertexShader:ve.shadow_vert,fragmentShader:ve.shadow_frag}};hi.physical={uniforms:Tn([hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new be},clearcoatNormalScale:{value:new wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new be},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new be},sheen:{value:0},sheenColor:{value:new Ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new be},transmissionSamplerSize:{value:new wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new be},attenuationDistance:{value:0},attenuationColor:{value:new Ht(0)},specularColor:{value:new Ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new be},anisotropyVector:{value:new wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new be}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag};var Jo={r:0,b:0,g:0};function ov(s,t,e,n,i,r,o){let a=new Ht(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function p(g,m){let _=!1,x=m.isScene===!0?m.background:null;x&&x.isTexture&&(x=(m.backgroundBlurriness>0?e:t).get(x)),x===null?v(a,c):x&&x.isColor&&(v(x,1),_=!0);let y=s.xr.getEnvironmentBlendMode();y==="additive"?n.buffers.color.setClear(0,0,0,1,o):y==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||_)&&s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil),x&&(x.isCubeTexture||x.mapping===Ya)?(h===void 0&&(h=new Pt(new Ve(1,1,1),new vn({name:"BackgroundCubeMaterial",uniforms:sr(hi.backgroundCube.uniforms),vertexShader:hi.backgroundCube.vertexShader,fragmentShader:hi.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,w,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,h.material.toneMapped=De.getTransfer(x.colorSpace)!==qe,(u!==x||f!==x.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=x,f=x.version,d=s.toneMapping),h.layers.enableAll(),g.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Pt(new ri(2,2),new vn({name:"BackgroundMaterial",uniforms:sr(hi.background.uniforms),vertexShader:hi.background.vertexShader,fragmentShader:hi.background.fragmentShader,side:di,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,l.material.toneMapped=De.getTransfer(x.colorSpace)!==qe,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||f!==x.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,u=x,f=x.version,d=s.toneMapping),l.layers.enableAll(),g.unshift(l,l.geometry,l.material,0,0,null))}function v(g,m){g.getRGB(Jo,md(s)),n.buffers.color.setClear(Jo.r,Jo.g,Jo.b,m,o)}return{getClearColor:function(){return a},setClearColor:function(g,m=1){a.set(g),c=m,v(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(g){c=g,v(a,c)},render:p}}function av(s,t,e,n){let i=s.getParameter(s.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},c=g(null),l=c,h=!1;function u(R,z,U,F,O){let q=!1;if(o){let B=v(F,U,z);l!==B&&(l=B,d(l.object)),q=m(R,F,U,O),q&&_(R,F,U,O)}else{let B=z.wireframe===!0;(l.geometry!==F.id||l.program!==U.id||l.wireframe!==B)&&(l.geometry=F.id,l.program=U.id,l.wireframe=B,q=!0)}O!==null&&e.update(O,s.ELEMENT_ARRAY_BUFFER),(q||h)&&(h=!1,P(R,z,U,F),O!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function f(){return n.isWebGL2?s.createVertexArray():r.createVertexArrayOES()}function d(R){return n.isWebGL2?s.bindVertexArray(R):r.bindVertexArrayOES(R)}function p(R){return n.isWebGL2?s.deleteVertexArray(R):r.deleteVertexArrayOES(R)}function v(R,z,U){let F=U.wireframe===!0,O=a[R.id];O===void 0&&(O={},a[R.id]=O);let q=O[z.id];q===void 0&&(q={},O[z.id]=q);let B=q[F];return B===void 0&&(B=g(f()),q[F]=B),B}function g(R){let z=[],U=[],F=[];for(let O=0;O<i;O++)z[O]=0,U[O]=0,F[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:U,attributeDivisors:F,object:R,attributes:{},index:null}}function m(R,z,U,F){let O=l.attributes,q=z.attributes,B=0,V=U.getAttributes();for(let Q in V)if(V[Q].location>=0){let et=O[Q],lt=q[Q];if(lt===void 0&&(Q==="instanceMatrix"&&R.instanceMatrix&&(lt=R.instanceMatrix),Q==="instanceColor"&&R.instanceColor&&(lt=R.instanceColor)),et===void 0||et.attribute!==lt||lt&&et.data!==lt.data)return!0;B++}return l.attributesNum!==B||l.index!==F}function _(R,z,U,F){let O={},q=z.attributes,B=0,V=U.getAttributes();for(let Q in V)if(V[Q].location>=0){let et=q[Q];et===void 0&&(Q==="instanceMatrix"&&R.instanceMatrix&&(et=R.instanceMatrix),Q==="instanceColor"&&R.instanceColor&&(et=R.instanceColor));let lt={};lt.attribute=et,et&&et.data&&(lt.data=et.data),O[Q]=lt,B++}l.attributes=O,l.attributesNum=B,l.index=F}function x(){let R=l.newAttributes;for(let z=0,U=R.length;z<U;z++)R[z]=0}function y(R){E(R,0)}function E(R,z){let U=l.newAttributes,F=l.enabledAttributes,O=l.attributeDivisors;U[R]=1,F[R]===0&&(s.enableVertexAttribArray(R),F[R]=1),O[R]!==z&&((n.isWebGL2?s:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](R,z),O[R]=z)}function w(){let R=l.newAttributes,z=l.enabledAttributes;for(let U=0,F=z.length;U<F;U++)z[U]!==R[U]&&(s.disableVertexAttribArray(U),z[U]=0)}function S(R,z,U,F,O,q,B){B===!0?s.vertexAttribIPointer(R,z,U,O,q):s.vertexAttribPointer(R,z,U,F,O,q)}function P(R,z,U,F){if(n.isWebGL2===!1&&(R.isInstancedMesh||F.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;x();let O=F.attributes,q=U.getAttributes(),B=z.defaultAttributeValues;for(let V in q){let Q=q[V];if(Q.location>=0){let H=O[V];if(H===void 0&&(V==="instanceMatrix"&&R.instanceMatrix&&(H=R.instanceMatrix),V==="instanceColor"&&R.instanceColor&&(H=R.instanceColor)),H!==void 0){let et=H.normalized,lt=H.itemSize,ot=e.get(H);if(ot===void 0)continue;let xt=ot.buffer,bt=ot.type,St=ot.bytesPerElement,ht=n.isWebGL2===!0&&(bt===s.INT||bt===s.UNSIGNED_INT||H.gpuType===nd);if(H.isInterleavedBufferAttribute){let $=H.data,N=$.stride,st=H.offset;if($.isInstancedInterleavedBuffer){for(let rt=0;rt<Q.locationSize;rt++)E(Q.location+rt,$.meshPerAttribute);R.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let rt=0;rt<Q.locationSize;rt++)y(Q.location+rt);s.bindBuffer(s.ARRAY_BUFFER,xt);for(let rt=0;rt<Q.locationSize;rt++)S(Q.location+rt,lt/Q.locationSize,bt,et,N*St,(st+lt/Q.locationSize*rt)*St,ht)}else{if(H.isInstancedBufferAttribute){for(let $=0;$<Q.locationSize;$++)E(Q.location+$,H.meshPerAttribute);R.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let $=0;$<Q.locationSize;$++)y(Q.location+$);s.bindBuffer(s.ARRAY_BUFFER,xt);for(let $=0;$<Q.locationSize;$++)S(Q.location+$,lt/Q.locationSize,bt,et,lt*St,lt/Q.locationSize*$*St,ht)}}else if(B!==void 0){let et=B[V];if(et!==void 0)switch(et.length){case 2:s.vertexAttrib2fv(Q.location,et);break;case 3:s.vertexAttrib3fv(Q.location,et);break;case 4:s.vertexAttrib4fv(Q.location,et);break;default:s.vertexAttrib1fv(Q.location,et)}}}}w()}function M(){L();for(let R in a){let z=a[R];for(let U in z){let F=z[U];for(let O in F)p(F[O].object),delete F[O];delete z[U]}delete a[R]}}function b(R){if(a[R.id]===void 0)return;let z=a[R.id];for(let U in z){let F=z[U];for(let O in F)p(F[O].object),delete F[O];delete z[U]}delete a[R.id]}function C(R){for(let z in a){let U=a[z];if(U[R.id]===void 0)continue;let F=U[R.id];for(let O in F)p(F[O].object),delete F[O];delete U[R.id]}}function L(){D(),h=!0,l!==c&&(l=c,d(l.object))}function D(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:u,reset:L,resetDefaultState:D,dispose:M,releaseStatesOfGeometry:b,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:y,disableUnusedAttributes:w}}function cv(s,t,e,n){let i=n.isWebGL2,r;function o(h){r=h}function a(h,u){s.drawArrays(r,h,u),e.update(u,r,1)}function c(h,u,f){if(f===0)return;let d,p;if(i)d=s,p="drawArraysInstanced";else if(d=t.get("ANGLE_instanced_arrays"),p="drawArraysInstancedANGLE",d===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[p](r,h,u,f),e.update(u,r,f)}function l(h,u,f){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<f;p++)this.render(h[p],u[p]);else{d.multiDrawArraysWEBGL(r,h,0,u,0,f);let p=0;for(let v=0;v<f;v++)p+=u[v];e.update(p,r,1)}}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=l}function lv(s,t,e){let n;function i(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let S=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(S){if(S==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&s.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",c=r(a);c!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",c,"instead."),a=c);let l=o||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),f=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),v=s.getParameter(s.MAX_VERTEX_ATTRIBS),g=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),m=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),x=f>0,y=o||t.has("OES_texture_float"),E=x&&y,w=o?s.getParameter(s.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:l,getMaxAnisotropy:i,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:f,maxTextureSize:d,maxCubemapSize:p,maxAttributes:v,maxVertexUniforms:g,maxVaryings:m,maxFragmentUniforms:_,vertexTextures:x,floatFragmentTextures:y,floatVertexTextures:E,maxSamples:w}}function hv(s){let t=this,e=null,n=0,i=!1,r=!1,o=new Si,a=new be,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,m=s.get(u);if(!i||p===null||p.length===0||r&&!g)r?h(null):l();else{let _=r?0:n,x=_*4,y=m.clippingState||null;c.value=y,y=h(p,f,x,d);for(let E=0;E!==x;++E)y[E]=e[E];m.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,p){let v=u!==null?u.length:0,g=null;if(v!==0){if(g=c.value,p!==!0||g===null){let m=d+v*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let x=0,y=d;x!==v;++x,y+=4)o.copy(u[x]).applyMatrix4(_,a),o.normal.toArray(g,y),g[y+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function uv(s){let t=new WeakMap;function e(o,a){return a===cl?o.mapping=$s:a===ll&&(o.mapping=Qs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===cl||a===ll)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new gl(c.height/2);return l.fromEquirectangularTexture(s,o),t.set(o,l),o.addEventListener("dispose",i),e(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var or=class extends rr{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ys=4,uf=[.125,.215,.35,.446,.526,.582],ls=20,Yc=new or,ff=new Ht,Zc=null,Kc=0,jc=0,as=(1+Math.sqrt(5))/2,Gs=1/as,df=[new k(1,1,1),new k(-1,1,1),new k(1,1,-1),new k(-1,1,-1),new k(0,as,Gs),new k(0,as,-Gs),new k(Gs,0,as),new k(-Gs,0,as),new k(as,Gs,0),new k(-as,Gs,0)],Ea=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Zc=this._renderer.getRenderTarget(),Kc=this._renderer.getActiveCubeFace(),jc=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Zc,Kc,jc),t.scissorTest=!1,$o(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===$s||t.mapping===Qs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Zc=this._renderer.getRenderTarget(),Kc=this._renderer.getActiveCubeFace(),jc=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:nn,minFilter:nn,generateMipmaps:!1,type:ps,format:Wn,colorSpace:hn,depthBuffer:!1},i=pf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=pf(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=fv(r)),this._blurMaterial=dv(r,t,e)}return i}_compileMaterial(t){let e=new Pt(this._lodPlanes[0],t);this._renderer.compile(e,Yc)}_sceneToCubeUV(t,e,n,i){let a=new ln(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(ff),h.toneMapping=Vi,h.autoClear=!1;let d=new tn({name:"PMREM.Background",side:mn,depthWrite:!1,depthTest:!1}),p=new Pt(new Ve,d),v=!1,g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,v=!0):(d.color.copy(ff),v=!0);for(let m=0;m<6;m++){let _=m%3;_===0?(a.up.set(0,c[m],0),a.lookAt(l[m],0,0)):_===1?(a.up.set(0,0,c[m]),a.lookAt(0,l[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,l[m]));let x=this._cubeSize;$o(i,_*x,m>2?x:0,x,x),h.setRenderTarget(i),v&&h.render(p,a),h.render(t,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===$s||t.mapping===Qs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=gf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=mf());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new Pt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;$o(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Yc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){let r=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),o=df[(i-1)%df.length];this._blur(t,i-1,i,r,o)}e.autoClear=n}_blur(t,e,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Pt(this._lodPlanes[i],l),f=l.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ls-1),v=r/p,g=isFinite(r)?1+Math.floor(h*v):ls;g>ls&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ls}`);let m=[],_=0;for(let S=0;S<ls;++S){let P=S/v,M=Math.exp(-P*P/2);m.push(M),S===0?_+=M:S<g&&(_+=2*M)}for(let S=0;S<m.length;S++)m[S]=m[S]/_;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:x}=this;f.dTheta.value=p,f.mipInt.value=x-n;let y=this._sizeLods[i],E=3*y*(i>x-Ys?i-x+Ys:0),w=4*(this._cubeSize-y);$o(e,E,w,3*y,2*y),c.setRenderTarget(e),c.render(u,Yc)}};function fv(s){let t=[],e=[],n=[],i=s,r=s-Ys+1+uf.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);e.push(a);let c=1/a;o>s-Ys?c=uf[o-s+Ys-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,p=6,v=3,g=2,m=1,_=new Float32Array(v*p*d),x=new Float32Array(g*p*d),y=new Float32Array(m*p*d);for(let w=0;w<d;w++){let S=w%3*2/3-1,P=w>2?0:-1,M=[S,P,0,S+2/3,P,0,S+2/3,P+1,0,S,P,0,S+2/3,P+1,0,S,P+1,0];_.set(M,v*p*w),x.set(f,g*p*w);let b=[w,w,w,w,w,w];y.set(b,m*p*w)}let E=new ye;E.setAttribute("position",new Se(_,v)),E.setAttribute("uv",new Se(x,g)),E.setAttribute("faceIndex",new Se(y,m)),t.push(E),i>Ys&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function pf(s,t,e){let n=new si(s,t,e);return n.texture.mapping=Ya,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function $o(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function dv(s,t,e){let n=new Float32Array(ls),i=new k(0,1,0);return new vn({name:"SphericalGaussianBlur",defines:{n:ls,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:oh(),fragmentShader:`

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
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function mf(){return new vn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:oh(),fragmentShader:`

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
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function gf(){return new vn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:oh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function oh(){return`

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
	`}function pv(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===cl||c===ll,h=c===$s||c===Qs;if(l||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=t.get(a);return e===null&&(e=new Ea(s)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),t.set(a,u),u.texture}else{if(t.has(a))return t.get(a).texture;{let u=a.image;if(l&&u&&u.height>0||h&&u&&i(u)){e===null&&(e=new Ea(s));let f=l?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,f),a.addEventListener("dispose",r),f.texture}else return null}}}return a}function i(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function mv(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let i=e(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function gv(s,t,e,n){let i={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let p in f.attributes)t.remove(f.attributes[p]);for(let p in f.morphAttributes){let v=f.morphAttributes[p];for(let g=0,m=v.length;g<m;g++)t.remove(v[g])}f.removeEventListener("dispose",o),delete i[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,e.memory.geometries++),f}function c(u){let f=u.attributes;for(let p in f)t.update(f[p],s.ARRAY_BUFFER);let d=u.morphAttributes;for(let p in d){let v=d[p];for(let g=0,m=v.length;g<m;g++)t.update(v[g],s.ARRAY_BUFFER)}}function l(u){let f=[],d=u.index,p=u.attributes.position,v=0;if(d!==null){let _=d.array;v=d.version;for(let x=0,y=_.length;x<y;x+=3){let E=_[x+0],w=_[x+1],S=_[x+2];f.push(E,w,w,S,S,E)}}else if(p!==void 0){let _=p.array;v=p.version;for(let x=0,y=_.length/3-1;x<y;x+=3){let E=x+0,w=x+1,S=x+2;f.push(E,w,w,S,S,E)}}else return;let g=new(dd(f)?wa:ba)(f,1);g.version=v;let m=r.get(u);m&&t.remove(m),r.set(u,g)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function xv(s,t,e,n){let i=n.isWebGL2,r;function o(d){r=d}let a,c;function l(d){a=d.type,c=d.bytesPerElement}function h(d,p){s.drawElements(r,p,a,d*c),e.update(p,r,1)}function u(d,p,v){if(v===0)return;let g,m;if(i)g=s,m="drawElementsInstanced";else if(g=t.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",g===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}g[m](r,p,a,d*c,v),e.update(p,r,v)}function f(d,p,v){if(v===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<v;m++)this.render(d[m]/c,p[m]);else{g.multiDrawElementsWEBGL(r,p,0,a,d,0,v);let m=0;for(let _=0;_<v;_++)m+=p[_];e.update(m,r,1)}}this.setMode=o,this.setIndex=l,this.render=h,this.renderInstances=u,this.renderMultiDraw=f}function vv(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function yv(s,t){return s[0]-t[0]}function _v(s,t){return Math.abs(t[1])-Math.abs(s[1])}function Mv(s,t,e){let n={},i=new Float32Array(8),r=new WeakMap,o=new Le,a=[];for(let l=0;l<8;l++)a[l]=[l,0];function c(l,h,u){let f=l.morphTargetInfluences;if(t.isWebGL2===!0){let d=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,p=d!==void 0?d.length:0,v=r.get(h);if(v===void 0||v.count!==p){let R=function(){L.dispose(),r.delete(h),h.removeEventListener("dispose",R)};v!==void 0&&v.texture.dispose();let _=h.morphAttributes.position!==void 0,x=h.morphAttributes.normal!==void 0,y=h.morphAttributes.color!==void 0,E=h.morphAttributes.position||[],w=h.morphAttributes.normal||[],S=h.morphAttributes.color||[],P=0;_===!0&&(P=1),x===!0&&(P=2),y===!0&&(P=3);let M=h.attributes.position.count*P,b=1;M>t.maxTextureSize&&(b=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let C=new Float32Array(M*b*4*p),L=new ya(C,M,b,p);L.type=Ei,L.needsUpdate=!0;let D=P*4;for(let z=0;z<p;z++){let U=E[z],F=w[z],O=S[z],q=M*b*4*z;for(let B=0;B<U.count;B++){let V=B*D;_===!0&&(o.fromBufferAttribute(U,B),C[q+V+0]=o.x,C[q+V+1]=o.y,C[q+V+2]=o.z,C[q+V+3]=0),x===!0&&(o.fromBufferAttribute(F,B),C[q+V+4]=o.x,C[q+V+5]=o.y,C[q+V+6]=o.z,C[q+V+7]=0),y===!0&&(o.fromBufferAttribute(O,B),C[q+V+8]=o.x,C[q+V+9]=o.y,C[q+V+10]=o.z,C[q+V+11]=O.itemSize===4?o.w:1)}}v={count:p,texture:L,size:new wt(M,b)},r.set(h,v),h.addEventListener("dispose",R)}let g=0;for(let _=0;_<f.length;_++)g+=f[_];let m=h.morphTargetsRelative?1:1-g;u.getUniforms().setValue(s,"morphTargetBaseInfluence",m),u.getUniforms().setValue(s,"morphTargetInfluences",f),u.getUniforms().setValue(s,"morphTargetsTexture",v.texture,e),u.getUniforms().setValue(s,"morphTargetsTextureSize",v.size)}else{let d=f===void 0?0:f.length,p=n[h.id];if(p===void 0||p.length!==d){p=[];for(let x=0;x<d;x++)p[x]=[x,0];n[h.id]=p}for(let x=0;x<d;x++){let y=p[x];y[0]=x,y[1]=f[x]}p.sort(_v);for(let x=0;x<8;x++)x<d&&p[x][1]?(a[x][0]=p[x][0],a[x][1]=p[x][1]):(a[x][0]=Number.MAX_SAFE_INTEGER,a[x][1]=0);a.sort(yv);let v=h.morphAttributes.position,g=h.morphAttributes.normal,m=0;for(let x=0;x<8;x++){let y=a[x],E=y[0],w=y[1];E!==Number.MAX_SAFE_INTEGER&&w?(v&&h.getAttribute("morphTarget"+x)!==v[E]&&h.setAttribute("morphTarget"+x,v[E]),g&&h.getAttribute("morphNormal"+x)!==g[E]&&h.setAttribute("morphNormal"+x,g[E]),i[x]=w,m+=w):(v&&h.hasAttribute("morphTarget"+x)===!0&&h.deleteAttribute("morphTarget"+x),g&&h.hasAttribute("morphNormal"+x)===!0&&h.deleteAttribute("morphNormal"+x),i[x]=0)}let _=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(s,"morphTargetBaseInfluence",_),u.getUniforms().setValue(s,"morphTargetInfluences",i)}}return{update:c}}function bv(s,t,e,n){let i=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(i.get(u)!==l&&(t.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;i.get(f)!==l&&(f.update(),i.set(f,l))}return u}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Ta=class extends un{constructor(t,e,n,i,r,o,a,c,l,h){if(h=h!==void 0?h:us,h!==us&&h!==tr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===us&&(n=Oi),n===void 0&&h===tr&&(n=hs),super(null,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:en,this.minFilter=c!==void 0?c:en,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},xd=new un,vd=new Ta(1,1);vd.compareFunction=ud;var yd=new ya,_d=new pl,Md=new Sa,xf=[],vf=[],yf=new Float32Array(16),_f=new Float32Array(9),Mf=new Float32Array(4);function mr(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=xf[i];if(r===void 0&&(r=new Float32Array(i),xf[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function fn(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function dn(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Ja(s,t){let e=vf[t];e===void 0&&(e=new Int32Array(t),vf[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function wv(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Sv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;s.uniform2fv(this.addr,t),dn(e,t)}}function Ev(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(fn(e,t))return;s.uniform3fv(this.addr,t),dn(e,t)}}function Tv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;s.uniform4fv(this.addr,t),dn(e,t)}}function Av(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(fn(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),dn(e,t)}else{if(fn(e,n))return;Mf.set(n),s.uniformMatrix2fv(this.addr,!1,Mf),dn(e,n)}}function Rv(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(fn(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),dn(e,t)}else{if(fn(e,n))return;_f.set(n),s.uniformMatrix3fv(this.addr,!1,_f),dn(e,n)}}function Cv(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(fn(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),dn(e,t)}else{if(fn(e,n))return;yf.set(n),s.uniformMatrix4fv(this.addr,!1,yf),dn(e,n)}}function Pv(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Lv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;s.uniform2iv(this.addr,t),dn(e,t)}}function Iv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fn(e,t))return;s.uniform3iv(this.addr,t),dn(e,t)}}function zv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;s.uniform4iv(this.addr,t),dn(e,t)}}function Nv(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Dv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;s.uniform2uiv(this.addr,t),dn(e,t)}}function Uv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fn(e,t))return;s.uniform3uiv(this.addr,t),dn(e,t)}}function Fv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;s.uniform4uiv(this.addr,t),dn(e,t)}}function kv(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r=this.type===s.SAMPLER_2D_SHADOW?vd:xd;e.setTexture2D(t||r,i)}function Ov(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||_d,i)}function Bv(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Md,i)}function Hv(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||yd,i)}function Gv(s){switch(s){case 5126:return wv;case 35664:return Sv;case 35665:return Ev;case 35666:return Tv;case 35674:return Av;case 35675:return Rv;case 35676:return Cv;case 5124:case 35670:return Pv;case 35667:case 35671:return Lv;case 35668:case 35672:return Iv;case 35669:case 35673:return zv;case 5125:return Nv;case 36294:return Dv;case 36295:return Uv;case 36296:return Fv;case 35678:case 36198:case 36298:case 36306:case 35682:return kv;case 35679:case 36299:case 36307:return Ov;case 35680:case 36300:case 36308:case 36293:return Bv;case 36289:case 36303:case 36311:case 36292:return Hv}}function Vv(s,t){s.uniform1fv(this.addr,t)}function Wv(s,t){let e=mr(t,this.size,2);s.uniform2fv(this.addr,e)}function Xv(s,t){let e=mr(t,this.size,3);s.uniform3fv(this.addr,e)}function qv(s,t){let e=mr(t,this.size,4);s.uniform4fv(this.addr,e)}function Yv(s,t){let e=mr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Zv(s,t){let e=mr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Kv(s,t){let e=mr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function jv(s,t){s.uniform1iv(this.addr,t)}function Jv(s,t){s.uniform2iv(this.addr,t)}function $v(s,t){s.uniform3iv(this.addr,t)}function Qv(s,t){s.uniform4iv(this.addr,t)}function ty(s,t){s.uniform1uiv(this.addr,t)}function ey(s,t){s.uniform2uiv(this.addr,t)}function ny(s,t){s.uniform3uiv(this.addr,t)}function iy(s,t){s.uniform4uiv(this.addr,t)}function sy(s,t,e){let n=this.cache,i=t.length,r=Ja(e,i);fn(n,r)||(s.uniform1iv(this.addr,r),dn(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||xd,r[o])}function ry(s,t,e){let n=this.cache,i=t.length,r=Ja(e,i);fn(n,r)||(s.uniform1iv(this.addr,r),dn(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||_d,r[o])}function oy(s,t,e){let n=this.cache,i=t.length,r=Ja(e,i);fn(n,r)||(s.uniform1iv(this.addr,r),dn(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||Md,r[o])}function ay(s,t,e){let n=this.cache,i=t.length,r=Ja(e,i);fn(n,r)||(s.uniform1iv(this.addr,r),dn(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||yd,r[o])}function cy(s){switch(s){case 5126:return Vv;case 35664:return Wv;case 35665:return Xv;case 35666:return qv;case 35674:return Yv;case 35675:return Zv;case 35676:return Kv;case 5124:case 35670:return jv;case 35667:case 35671:return Jv;case 35668:case 35672:return $v;case 35669:case 35673:return Qv;case 5125:return ty;case 36294:return ey;case 36295:return ny;case 36296:return iy;case 35678:case 36198:case 36298:case 36306:case 35682:return sy;case 35679:case 36299:case 36307:return ry;case 35680:case 36300:case 36308:case 36293:return oy;case 36289:case 36303:case 36311:case 36292:return ay}}var xl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Gv(e.type)}},vl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=cy(e.type)}},yl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},Jc=/(\w+)(\])?(\[|\.)?/g;function bf(s,t){s.seq.push(t),s.map[t.id]=t}function ly(s,t,e){let n=s.name,i=n.length;for(Jc.lastIndex=0;;){let r=Jc.exec(n),o=Jc.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){bf(e,l===void 0?new xl(a,s,t):new vl(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new yl(a),bf(e,u)),e=u}}}var Js=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);ly(r,o,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function wf(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var hy=37297,uy=0;function fy(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function dy(s){let t=De.getPrimaries(De.workingColorSpace),e=De.getPrimaries(s),n;switch(t===e?n="":t===da&&e===fa?n="LinearDisplayP3ToLinearSRGB":t===fa&&e===da&&(n="LinearSRGBToLinearDisplayP3"),s){case hn:case ja:return[n,"LinearTransferOETF"];case Ce:case sh:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[n,"LinearTransferOETF"]}}function Sf(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+fy(s.getShaderSource(t),o)}else return i}function py(s,t){let e=dy(t);return`vec4 ${s}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function my(s,t){let e;switch(t){case x0:e="Linear";break;case v0:e="Reinhard";break;case y0:e="OptimizedCineon";break;case _0:e="ACESFilmic";break;case b0:e="AgX";break;case M0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function gy(s){return[s.extensionDerivatives||s.envMapCubeUVHeight||s.bumpMap||s.normalMapTangentSpace||s.clearcoatNormalMap||s.flatShading||s.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(s.extensionFragDepth||s.logarithmicDepthBuffer)&&s.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",s.extensionDrawBuffers&&s.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(s.extensionShaderTextureLOD||s.envMap||s.transmission)&&s.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Zs).join(`
`)}function xy(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Zs).join(`
`)}function vy(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function yy(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Zs(s){return s!==""}function Ef(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Tf(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var _y=/^[ \t]*#include +<([\w\d./]+)>/gm;function _l(s){return s.replace(_y,by)}var My=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function by(s,t){let e=ve[t];if(e===void 0){let n=My.get(t);if(n!==void 0)e=ve[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return _l(e)}var wy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Af(s){return s.replace(wy,Sy)}function Sy(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Rf(s){let t="precision "+s.precision+` float;
precision `+s.precision+" int;";return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Ey(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===qa?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===$l?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===wi&&(t="SHADOWMAP_TYPE_VSM"),t}function Ty(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case $s:case Qs:t="ENVMAP_TYPE_CUBE";break;case Ya:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Ay(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Qs:t="ENVMAP_MODE_REFRACTION";break}return t}function Ry(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Ql:t="ENVMAP_BLENDING_MULTIPLY";break;case m0:t="ENVMAP_BLENDING_MIX";break;case g0:t="ENVMAP_BLENDING_ADD";break}return t}function Cy(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Py(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Ey(e),l=Ty(e),h=Ay(e),u=Ry(e),f=Cy(e),d=e.isWebGL2?"":gy(e),p=xy(e),v=vy(r),g=i.createProgram(),m,_,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Zs).join(`
`),m.length>0&&(m+=`
`),_=[d,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Zs).join(`
`),_.length>0&&(_+=`
`)):(m=[Rf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zs).join(`
`),_=[d,Rf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Vi?"#define TONE_MAPPING":"",e.toneMapping!==Vi?ve.tonemapping_pars_fragment:"",e.toneMapping!==Vi?my("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ve.colorspace_pars_fragment,py("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Zs).join(`
`)),o=_l(o),o=Ef(o,e),o=Tf(o,e),a=_l(a),a=Ef(a,e),a=Tf(a,e),o=Af(o),a=Af(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[p,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,_=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===pa?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===pa?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let y=x+m+o,E=x+_+a,w=wf(i,i.VERTEX_SHADER,y),S=wf(i,i.FRAGMENT_SHADER,E);i.attachShader(g,w),i.attachShader(g,S),e.index0AttributeName!==void 0?i.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function P(L){if(s.debug.checkShaderErrors){let D=i.getProgramInfoLog(g).trim(),R=i.getShaderInfoLog(w).trim(),z=i.getShaderInfoLog(S).trim(),U=!0,F=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(U=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,w,S);else{let O=Sf(i,w,"vertex"),q=Sf(i,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Program Info Log: `+D+`
`+O+`
`+q)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(R===""||z==="")&&(F=!1);F&&(L.diagnostics={runnable:U,programLog:D,vertexShader:{log:R,prefix:m},fragmentShader:{log:z,prefix:_}})}i.deleteShader(w),i.deleteShader(S),M=new Js(i,g),b=yy(i,g)}let M;this.getUniforms=function(){return M===void 0&&P(this),M};let b;this.getAttributes=function(){return b===void 0&&P(this),b};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=i.getProgramParameter(g,hy)),C},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=uy++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=w,this.fragmentShader=S,this}var Ly=0,Ml=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new bl(t),e.set(t,n)),n}},bl=class{constructor(t){this.id=Ly++,this.code=t,this.usedTimes=0}};function Iy(s,t,e,n,i,r,o){let a=new Ma,c=new Ml,l=[],h=i.isWebGL2,u=i.logarithmicDepthBuffer,f=i.vertexTextures,d=i.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return M===0?"uv":`uv${M}`}function g(M,b,C,L,D){let R=L.fog,z=D.geometry,U=M.isMeshStandardMaterial?L.environment:null,F=(M.isMeshStandardMaterial?e:t).get(M.envMap||U),O=F&&F.mapping===Ya?F.image.height:null,q=p[M.type];M.precision!==null&&(d=i.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let B=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,V=B!==void 0?B.length:0,Q=0;z.morphAttributes.position!==void 0&&(Q=1),z.morphAttributes.normal!==void 0&&(Q=2),z.morphAttributes.color!==void 0&&(Q=3);let H,et,lt,ot;if(q){let G=hi[q];H=G.vertexShader,et=G.fragmentShader}else H=M.vertexShader,et=M.fragmentShader,c.update(M),lt=c.getVertexShaderID(M),ot=c.getFragmentShaderID(M);let xt=s.getRenderTarget(),bt=D.isInstancedMesh===!0,St=D.isBatchedMesh===!0,ht=!!M.map,$=!!M.matcap,N=!!F,st=!!M.aoMap,rt=!!M.lightMap,mt=!!M.bumpMap,pt=!!M.normalMap,Vt=!!M.displacementMap,Nt=!!M.emissiveMap,I=!!M.metalnessMap,A=!!M.roughnessMap,Z=M.anisotropy>0,dt=M.clearcoat>0,yt=M.iridescence>0,vt=M.sheen>0,Gt=M.transmission>0,Ct=Z&&!!M.anisotropyMap,Wt=dt&&!!M.clearcoatMap,gt=dt&&!!M.clearcoatNormalMap,fe=dt&&!!M.clearcoatRoughnessMap,Mt=yt&&!!M.iridescenceMap,Pe=yt&&!!M.iridescenceThicknessMap,ge=vt&&!!M.sheenColorMap,le=vt&&!!M.sheenRoughnessMap,ie=!!M.specularMap,Kt=!!M.specularColorMap,me=!!M.specularIntensityMap,Ne=Gt&&!!M.transmissionMap,Ze=Gt&&!!M.thicknessMap,oe=!!M.gradientMap,At=!!M.alphaMap,K=M.alphaTest>0,Ft=!!M.alphaHash,kt=!!M.extensions,ce=!!z.attributes.uv1,W=!!z.attributes.uv2,nt=!!z.attributes.uv3,X=Vi;return M.toneMapped&&(xt===null||xt.isXRRenderTarget===!0)&&(X=s.toneMapping),{isWebGL2:h,shaderID:q,shaderType:M.type,shaderName:M.name,vertexShader:H,fragmentShader:et,defines:M.defines,customVertexShaderID:lt,customFragmentShaderID:ot,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:St,instancing:bt,instancingColor:bt&&D.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:xt===null?s.outputColorSpace:xt.isXRRenderTarget===!0?xt.texture.colorSpace:hn,map:ht,matcap:$,envMap:N,envMapMode:N&&F.mapping,envMapCubeUVHeight:O,aoMap:st,lightMap:rt,bumpMap:mt,normalMap:pt,displacementMap:f&&Vt,emissiveMap:Nt,normalMapObjectSpace:pt&&M.normalMapType===F0,normalMapTangentSpace:pt&&M.normalMapType===ih,metalnessMap:I,roughnessMap:A,anisotropy:Z,anisotropyMap:Ct,clearcoat:dt,clearcoatMap:Wt,clearcoatNormalMap:gt,clearcoatRoughnessMap:fe,iridescence:yt,iridescenceMap:Mt,iridescenceThicknessMap:Pe,sheen:vt,sheenColorMap:ge,sheenRoughnessMap:le,specularMap:ie,specularColorMap:Kt,specularIntensityMap:me,transmission:Gt,transmissionMap:Ne,thicknessMap:Ze,gradientMap:oe,opaque:M.transparent===!1&&M.blending===Gi,alphaMap:At,alphaTest:K,alphaHash:Ft,combine:M.combine,mapUv:ht&&v(M.map.channel),aoMapUv:st&&v(M.aoMap.channel),lightMapUv:rt&&v(M.lightMap.channel),bumpMapUv:mt&&v(M.bumpMap.channel),normalMapUv:pt&&v(M.normalMap.channel),displacementMapUv:Vt&&v(M.displacementMap.channel),emissiveMapUv:Nt&&v(M.emissiveMap.channel),metalnessMapUv:I&&v(M.metalnessMap.channel),roughnessMapUv:A&&v(M.roughnessMap.channel),anisotropyMapUv:Ct&&v(M.anisotropyMap.channel),clearcoatMapUv:Wt&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:gt&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:fe&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Mt&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:Pe&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:le&&v(M.sheenRoughnessMap.channel),specularMapUv:ie&&v(M.specularMap.channel),specularColorMapUv:Kt&&v(M.specularColorMap.channel),specularIntensityMapUv:me&&v(M.specularIntensityMap.channel),transmissionMapUv:Ne&&v(M.transmissionMap.channel),thicknessMapUv:Ze&&v(M.thicknessMap.channel),alphaMapUv:At&&v(M.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(pt||Z),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,vertexUv1s:ce,vertexUv2s:W,vertexUv3s:nt,pointsUvs:D.isPoints===!0&&!!z.attributes.uv&&(ht||At),fog:!!R,useFog:M.fog===!0,fogExp2:R&&R.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:D.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:Q,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:X,useLegacyLights:s._useLegacyLights,decodeVideoTexture:ht&&M.map.isVideoTexture===!0&&De.getTransfer(M.map.colorSpace)===qe,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Ue,flipSided:M.side===mn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionDerivatives:kt&&M.extensions.derivatives===!0,extensionFragDepth:kt&&M.extensions.fragDepth===!0,extensionDrawBuffers:kt&&M.extensions.drawBuffers===!0,extensionShaderTextureLOD:kt&&M.extensions.shaderTextureLOD===!0,extensionClipCullDistance:kt&&M.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()}}function m(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let C in M.defines)b.push(C),b.push(M.defines[C]);return M.isRawShaderMaterial===!1&&(_(b,M),x(b,M),b.push(s.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function _(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function x(M,b){a.disableAll(),b.isWebGL2&&a.enable(0),b.supportsVertexTextures&&a.enable(1),b.instancing&&a.enable(2),b.instancingColor&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),M.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.skinning&&a.enable(4),b.morphTargets&&a.enable(5),b.morphNormals&&a.enable(6),b.morphColors&&a.enable(7),b.premultipliedAlpha&&a.enable(8),b.shadowMapEnabled&&a.enable(9),b.useLegacyLights&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),M.push(a.mask)}function y(M){let b=p[M.type],C;if(b){let L=hi[b];C=Mm.clone(L.uniforms)}else C=M.uniforms;return C}function E(M,b){let C;for(let L=0,D=l.length;L<D;L++){let R=l[L];if(R.cacheKey===b){C=R,++C.usedTimes;break}}return C===void 0&&(C=new Py(s,b,M,r),l.push(C)),C}function w(M){if(--M.usedTimes===0){let b=l.indexOf(M);l[b]=l[l.length-1],l.pop(),M.destroy()}}function S(M){c.remove(M)}function P(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:y,acquireProgram:E,releaseProgram:w,releaseShaderCache:S,programs:l,dispose:P}}function zy(){let s=new WeakMap;function t(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function e(r){s.delete(r)}function n(r,o,a){s.get(r)[o]=a}function i(){s=new WeakMap}return{get:t,remove:e,update:n,dispose:i}}function Ny(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Cf(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Pf(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(u,f,d,p,v,g){let m=s[t];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:p,renderOrder:u.renderOrder,z:v,group:g},s[t]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=v,m.group=g),t++,m}function a(u,f,d,p,v,g){let m=o(u,f,d,p,v,g);d.transmission>0?n.push(m):d.transparent===!0?i.push(m):e.push(m)}function c(u,f,d,p,v,g){let m=o(u,f,d,p,v,g);d.transmission>0?n.unshift(m):d.transparent===!0?i.unshift(m):e.unshift(m)}function l(u,f){e.length>1&&e.sort(u||Ny),n.length>1&&n.sort(f||Cf),i.length>1&&i.sort(f||Cf)}function h(){for(let u=t,f=s.length;u<f;u++){let d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function Dy(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new Pf,s.set(n,[o])):i>=r.length?(o=new Pf,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function Uy(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new k,color:new Ht};break;case"SpotLight":e={position:new k,direction:new k,color:new Ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new Ht,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new Ht,groundColor:new Ht};break;case"RectAreaLight":e={color:new Ht,position:new k,halfWidth:new k,halfHeight:new k};break}return s[t.id]=e,e}}}function Fy(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var ky=0;function Oy(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function By(s,t){let e=new Uy,n=Fy(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new k);let r=new k,o=new re,a=new re;function c(h,u){let f=0,d=0,p=0;for(let L=0;L<9;L++)i.probe[L].set(0,0,0);let v=0,g=0,m=0,_=0,x=0,y=0,E=0,w=0,S=0,P=0,M=0;h.sort(Oy);let b=u===!0?Math.PI:1;for(let L=0,D=h.length;L<D;L++){let R=h[L],z=R.color,U=R.intensity,F=R.distance,O=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)f+=z.r*U*b,d+=z.g*U*b,p+=z.b*U*b;else if(R.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(R.sh.coefficients[q],U);M++}else if(R.isDirectionalLight){let q=e.get(R);if(q.color.copy(R.color).multiplyScalar(R.intensity*b),R.castShadow){let B=R.shadow,V=n.get(R);V.shadowBias=B.bias,V.shadowNormalBias=B.normalBias,V.shadowRadius=B.radius,V.shadowMapSize=B.mapSize,i.directionalShadow[v]=V,i.directionalShadowMap[v]=O,i.directionalShadowMatrix[v]=R.shadow.matrix,y++}i.directional[v]=q,v++}else if(R.isSpotLight){let q=e.get(R);q.position.setFromMatrixPosition(R.matrixWorld),q.color.copy(z).multiplyScalar(U*b),q.distance=F,q.coneCos=Math.cos(R.angle),q.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),q.decay=R.decay,i.spot[m]=q;let B=R.shadow;if(R.map&&(i.spotLightMap[S]=R.map,S++,B.updateMatrices(R),R.castShadow&&P++),i.spotLightMatrix[m]=B.matrix,R.castShadow){let V=n.get(R);V.shadowBias=B.bias,V.shadowNormalBias=B.normalBias,V.shadowRadius=B.radius,V.shadowMapSize=B.mapSize,i.spotShadow[m]=V,i.spotShadowMap[m]=O,w++}m++}else if(R.isRectAreaLight){let q=e.get(R);q.color.copy(z).multiplyScalar(U),q.halfWidth.set(R.width*.5,0,0),q.halfHeight.set(0,R.height*.5,0),i.rectArea[_]=q,_++}else if(R.isPointLight){let q=e.get(R);if(q.color.copy(R.color).multiplyScalar(R.intensity*b),q.distance=R.distance,q.decay=R.decay,R.castShadow){let B=R.shadow,V=n.get(R);V.shadowBias=B.bias,V.shadowNormalBias=B.normalBias,V.shadowRadius=B.radius,V.shadowMapSize=B.mapSize,V.shadowCameraNear=B.camera.near,V.shadowCameraFar=B.camera.far,i.pointShadow[g]=V,i.pointShadowMap[g]=O,i.pointShadowMatrix[g]=R.shadow.matrix,E++}i.point[g]=q,g++}else if(R.isHemisphereLight){let q=e.get(R);q.skyColor.copy(R.color).multiplyScalar(U*b),q.groundColor.copy(R.groundColor).multiplyScalar(U*b),i.hemi[x]=q,x++}}_>0&&(t.isWebGL2?s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ut.LTC_FLOAT_1,i.rectAreaLTC2=Ut.LTC_FLOAT_2):(i.rectAreaLTC1=Ut.LTC_HALF_1,i.rectAreaLTC2=Ut.LTC_HALF_2):s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ut.LTC_FLOAT_1,i.rectAreaLTC2=Ut.LTC_FLOAT_2):s.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=Ut.LTC_HALF_1,i.rectAreaLTC2=Ut.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=f,i.ambient[1]=d,i.ambient[2]=p;let C=i.hash;(C.directionalLength!==v||C.pointLength!==g||C.spotLength!==m||C.rectAreaLength!==_||C.hemiLength!==x||C.numDirectionalShadows!==y||C.numPointShadows!==E||C.numSpotShadows!==w||C.numSpotMaps!==S||C.numLightProbes!==M)&&(i.directional.length=v,i.spot.length=m,i.rectArea.length=_,i.point.length=g,i.hemi.length=x,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=E,i.pointShadowMap.length=E,i.spotShadow.length=w,i.spotShadowMap.length=w,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=E,i.spotLightMatrix.length=w+S-P,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=M,C.directionalLength=v,C.pointLength=g,C.spotLength=m,C.rectAreaLength=_,C.hemiLength=x,C.numDirectionalShadows=y,C.numPointShadows=E,C.numSpotShadows=w,C.numSpotMaps=S,C.numLightProbes=M,i.version=ky++)}function l(h,u){let f=0,d=0,p=0,v=0,g=0,m=u.matrixWorldInverse;for(let _=0,x=h.length;_<x;_++){let y=h[_];if(y.isDirectionalLight){let E=i.directional[f];E.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(m),f++}else if(y.isSpotLight){let E=i.spot[p];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(m),p++}else if(y.isRectAreaLight){let E=i.rectArea[v];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(m),a.identity(),o.copy(y.matrixWorld),o.premultiply(m),a.extractRotation(o),E.halfWidth.set(y.width*.5,0,0),E.halfHeight.set(0,y.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),v++}else if(y.isPointLight){let E=i.point[d];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let E=i.hemi[g];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(m),g++}}}return{setup:c,setupView:l,state:i}}function Lf(s,t){let e=new By(s,t),n=[],i=[];function r(){n.length=0,i.length=0}function o(u){n.push(u)}function a(u){i.push(u)}function c(u){e.setup(n,u)}function l(u){e.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:i,lights:e},setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function Hy(s,t){let e=new WeakMap;function n(r,o=0){let a=e.get(r),c;return a===void 0?(c=new Lf(s,t),e.set(r,[c])):o>=a.length?(c=new Lf(s,t),a.push(c)):c=a[o],c}function i(){e=new WeakMap}return{get:n,dispose:i}}var wl=class extends In{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=D0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Sl=class extends In{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Gy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Vy=`uniform sampler2D shadow_pass;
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
}`;function Wy(s,t,e){let n=new Xr,i=new wt,r=new wt,o=new Le,a=new wl({depthPacking:U0}),c=new Sl,l={},h=e.maxTextureSize,u={[di]:mn,[mn]:di,[Ue]:Ue},f=new vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new wt},radius:{value:4}},vertexShader:Gy,fragmentShader:Vy}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new ye;p.setAttribute("position",new Se(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Pt(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qa;let m=this.type;this.render=function(w,S,P){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;let M=s.getRenderTarget(),b=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),L=s.state;L.setBlending(Hi),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let D=m!==wi&&this.type===wi,R=m===wi&&this.type!==wi;for(let z=0,U=w.length;z<U;z++){let F=w[z],O=F.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",F,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;i.copy(O.mapSize);let q=O.getFrameExtents();if(i.multiply(q),r.copy(O.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/q.x),i.x=r.x*q.x,O.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/q.y),i.y=r.y*q.y,O.mapSize.y=r.y)),O.map===null||D===!0||R===!0){let V=this.type!==wi?{minFilter:en,magFilter:en}:{};O.map!==null&&O.map.dispose(),O.map=new si(i.x,i.y,V),O.map.texture.name=F.name+".shadowMap",O.camera.updateProjectionMatrix()}s.setRenderTarget(O.map),s.clear();let B=O.getViewportCount();for(let V=0;V<B;V++){let Q=O.getViewport(V);o.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),L.viewport(o),O.updateMatrices(F,V),n=O.getFrustum(),y(S,P,O.camera,F,this.type)}O.isPointLightShadow!==!0&&this.type===wi&&_(O,P),O.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(M,b,C)};function _(w,S){let P=t.update(v);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new si(i.x,i.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(S,null,P,f,v,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(S,null,P,d,v,null)}function x(w,S,P,M){let b=null,C=P.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)b=C;else if(b=P.isPointLight===!0?c:a,s.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let L=b.uuid,D=S.uuid,R=l[L];R===void 0&&(R={},l[L]=R);let z=R[D];z===void 0&&(z=b.clone(),R[D]=z,S.addEventListener("dispose",E)),b=z}if(b.visible=S.visible,b.wireframe=S.wireframe,M===wi?b.side=S.shadowSide!==null?S.shadowSide:S.side:b.side=S.shadowSide!==null?S.shadowSide:u[S.side],b.alphaMap=S.alphaMap,b.alphaTest=S.alphaTest,b.map=S.map,b.clipShadows=S.clipShadows,b.clippingPlanes=S.clippingPlanes,b.clipIntersection=S.clipIntersection,b.displacementMap=S.displacementMap,b.displacementScale=S.displacementScale,b.displacementBias=S.displacementBias,b.wireframeLinewidth=S.wireframeLinewidth,b.linewidth=S.linewidth,P.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let L=s.properties.get(b);L.light=P}return b}function y(w,S,P,M,b){if(w.visible===!1)return;if(w.layers.test(S.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&b===wi)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,w.matrixWorld);let D=t.update(w),R=w.material;if(Array.isArray(R)){let z=D.groups;for(let U=0,F=z.length;U<F;U++){let O=z[U],q=R[O.materialIndex];if(q&&q.visible){let B=x(w,q,M,b);w.onBeforeShadow(s,w,S,P,D,B,O),s.renderBufferDirect(P,null,D,B,w,O),w.onAfterShadow(s,w,S,P,D,B,O)}}}else if(R.visible){let z=x(w,R,M,b);w.onBeforeShadow(s,w,S,P,D,z,null),s.renderBufferDirect(P,null,D,z,w,null),w.onAfterShadow(s,w,S,P,D,z,null)}}let L=w.children;for(let D=0,R=L.length;D<R;D++)y(L[D],S,P,M,b)}function E(w){w.target.removeEventListener("dispose",E);for(let P in l){let M=l[P],b=w.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}function Xy(s,t,e){let n=e.isWebGL2;function i(){let K=!1,Ft=new Le,kt=null,ce=new Le(0,0,0,0);return{setMask:function(W){kt!==W&&!K&&(s.colorMask(W,W,W,W),kt=W)},setLocked:function(W){K=W},setClear:function(W,nt,X,at,G){G===!0&&(W*=at,nt*=at,X*=at),Ft.set(W,nt,X,at),ce.equals(Ft)===!1&&(s.clearColor(W,nt,X,at),ce.copy(Ft))},reset:function(){K=!1,kt=null,ce.set(-1,0,0,0)}}}function r(){let K=!1,Ft=null,kt=null,ce=null;return{setTest:function(W){W?St(s.DEPTH_TEST):ht(s.DEPTH_TEST)},setMask:function(W){Ft!==W&&!K&&(s.depthMask(W),Ft=W)},setFunc:function(W){if(kt!==W){switch(W){case c0:s.depthFunc(s.NEVER);break;case l0:s.depthFunc(s.ALWAYS);break;case h0:s.depthFunc(s.LESS);break;case ca:s.depthFunc(s.LEQUAL);break;case u0:s.depthFunc(s.EQUAL);break;case f0:s.depthFunc(s.GEQUAL);break;case d0:s.depthFunc(s.GREATER);break;case p0:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}kt=W}},setLocked:function(W){K=W},setClear:function(W){ce!==W&&(s.clearDepth(W),ce=W)},reset:function(){K=!1,Ft=null,kt=null,ce=null}}}function o(){let K=!1,Ft=null,kt=null,ce=null,W=null,nt=null,X=null,at=null,G=null;return{setTest:function(j){K||(j?St(s.STENCIL_TEST):ht(s.STENCIL_TEST))},setMask:function(j){Ft!==j&&!K&&(s.stencilMask(j),Ft=j)},setFunc:function(j,ut,_t){(kt!==j||ce!==ut||W!==_t)&&(s.stencilFunc(j,ut,_t),kt=j,ce=ut,W=_t)},setOp:function(j,ut,_t){(nt!==j||X!==ut||at!==_t)&&(s.stencilOp(j,ut,_t),nt=j,X=ut,at=_t)},setLocked:function(j){K=j},setClear:function(j){G!==j&&(s.clearStencil(j),G=j)},reset:function(){K=!1,Ft=null,kt=null,ce=null,W=null,nt=null,X=null,at=null,G=null}}}let a=new i,c=new r,l=new o,h=new WeakMap,u=new WeakMap,f={},d={},p=new WeakMap,v=[],g=null,m=!1,_=null,x=null,y=null,E=null,w=null,S=null,P=null,M=new Ht(0,0,0),b=0,C=!1,L=null,D=null,R=null,z=null,U=null,F=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,q=0,B=s.getParameter(s.VERSION);B.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(B)[1]),O=q>=1):B.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),O=q>=2);let V=null,Q={},H=s.getParameter(s.SCISSOR_BOX),et=s.getParameter(s.VIEWPORT),lt=new Le().fromArray(H),ot=new Le().fromArray(et);function xt(K,Ft,kt,ce){let W=new Uint8Array(4),nt=s.createTexture();s.bindTexture(K,nt),s.texParameteri(K,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(K,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let X=0;X<kt;X++)n&&(K===s.TEXTURE_3D||K===s.TEXTURE_2D_ARRAY)?s.texImage3D(Ft,0,s.RGBA,1,1,ce,0,s.RGBA,s.UNSIGNED_BYTE,W):s.texImage2D(Ft+X,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,W);return nt}let bt={};bt[s.TEXTURE_2D]=xt(s.TEXTURE_2D,s.TEXTURE_2D,1),bt[s.TEXTURE_CUBE_MAP]=xt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(bt[s.TEXTURE_2D_ARRAY]=xt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),bt[s.TEXTURE_3D]=xt(s.TEXTURE_3D,s.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),c.setClear(1),l.setClear(0),St(s.DEPTH_TEST),c.setFunc(ca),Nt(!1),I(mu),St(s.CULL_FACE),pt(Hi);function St(K){f[K]!==!0&&(s.enable(K),f[K]=!0)}function ht(K){f[K]!==!1&&(s.disable(K),f[K]=!1)}function $(K,Ft){return d[K]!==Ft?(s.bindFramebuffer(K,Ft),d[K]=Ft,n&&(K===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=Ft),K===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=Ft)),!0):!1}function N(K,Ft){let kt=v,ce=!1;if(K)if(kt=p.get(Ft),kt===void 0&&(kt=[],p.set(Ft,kt)),K.isWebGLMultipleRenderTargets){let W=K.texture;if(kt.length!==W.length||kt[0]!==s.COLOR_ATTACHMENT0){for(let nt=0,X=W.length;nt<X;nt++)kt[nt]=s.COLOR_ATTACHMENT0+nt;kt.length=W.length,ce=!0}}else kt[0]!==s.COLOR_ATTACHMENT0&&(kt[0]=s.COLOR_ATTACHMENT0,ce=!0);else kt[0]!==s.BACK&&(kt[0]=s.BACK,ce=!0);ce&&(e.isWebGL2?s.drawBuffers(kt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(kt))}function st(K){return g!==K?(s.useProgram(K),g=K,!0):!1}let rt={[cs]:s.FUNC_ADD,[Yp]:s.FUNC_SUBTRACT,[Zp]:s.FUNC_REVERSE_SUBTRACT};if(n)rt[vu]=s.MIN,rt[yu]=s.MAX;else{let K=t.get("EXT_blend_minmax");K!==null&&(rt[vu]=K.MIN_EXT,rt[yu]=K.MAX_EXT)}let mt={[Kp]:s.ZERO,[jp]:s.ONE,[Jp]:s.SRC_COLOR,[ol]:s.SRC_ALPHA,[i0]:s.SRC_ALPHA_SATURATE,[e0]:s.DST_COLOR,[Qp]:s.DST_ALPHA,[$p]:s.ONE_MINUS_SRC_COLOR,[al]:s.ONE_MINUS_SRC_ALPHA,[n0]:s.ONE_MINUS_DST_COLOR,[t0]:s.ONE_MINUS_DST_ALPHA,[s0]:s.CONSTANT_COLOR,[r0]:s.ONE_MINUS_CONSTANT_COLOR,[o0]:s.CONSTANT_ALPHA,[a0]:s.ONE_MINUS_CONSTANT_ALPHA};function pt(K,Ft,kt,ce,W,nt,X,at,G,j){if(K===Hi){m===!0&&(ht(s.BLEND),m=!1);return}if(m===!1&&(St(s.BLEND),m=!0),K!==qp){if(K!==_||j!==C){if((x!==cs||w!==cs)&&(s.blendEquation(s.FUNC_ADD),x=cs,w=cs),j)switch(K){case Gi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ii:s.blendFunc(s.ONE,s.ONE);break;case gu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case xu:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",K);break}else switch(K){case Gi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ii:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case gu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case xu:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",K);break}y=null,E=null,S=null,P=null,M.set(0,0,0),b=0,_=K,C=j}return}W=W||Ft,nt=nt||kt,X=X||ce,(Ft!==x||W!==w)&&(s.blendEquationSeparate(rt[Ft],rt[W]),x=Ft,w=W),(kt!==y||ce!==E||nt!==S||X!==P)&&(s.blendFuncSeparate(mt[kt],mt[ce],mt[nt],mt[X]),y=kt,E=ce,S=nt,P=X),(at.equals(M)===!1||G!==b)&&(s.blendColor(at.r,at.g,at.b,G),M.copy(at),b=G),_=K,C=!1}function Vt(K,Ft){K.side===Ue?ht(s.CULL_FACE):St(s.CULL_FACE);let kt=K.side===mn;Ft&&(kt=!kt),Nt(kt),K.blending===Gi&&K.transparent===!1?pt(Hi):pt(K.blending,K.blendEquation,K.blendSrc,K.blendDst,K.blendEquationAlpha,K.blendSrcAlpha,K.blendDstAlpha,K.blendColor,K.blendAlpha,K.premultipliedAlpha),c.setFunc(K.depthFunc),c.setTest(K.depthTest),c.setMask(K.depthWrite),a.setMask(K.colorWrite);let ce=K.stencilWrite;l.setTest(ce),ce&&(l.setMask(K.stencilWriteMask),l.setFunc(K.stencilFunc,K.stencilRef,K.stencilFuncMask),l.setOp(K.stencilFail,K.stencilZFail,K.stencilZPass)),Z(K.polygonOffset,K.polygonOffsetFactor,K.polygonOffsetUnits),K.alphaToCoverage===!0?St(s.SAMPLE_ALPHA_TO_COVERAGE):ht(s.SAMPLE_ALPHA_TO_COVERAGE)}function Nt(K){L!==K&&(K?s.frontFace(s.CW):s.frontFace(s.CCW),L=K)}function I(K){K!==Wp?(St(s.CULL_FACE),K!==D&&(K===mu?s.cullFace(s.BACK):K===Xp?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ht(s.CULL_FACE),D=K}function A(K){K!==R&&(O&&s.lineWidth(K),R=K)}function Z(K,Ft,kt){K?(St(s.POLYGON_OFFSET_FILL),(z!==Ft||U!==kt)&&(s.polygonOffset(Ft,kt),z=Ft,U=kt)):ht(s.POLYGON_OFFSET_FILL)}function dt(K){K?St(s.SCISSOR_TEST):ht(s.SCISSOR_TEST)}function yt(K){K===void 0&&(K=s.TEXTURE0+F-1),V!==K&&(s.activeTexture(K),V=K)}function vt(K,Ft,kt){kt===void 0&&(V===null?kt=s.TEXTURE0+F-1:kt=V);let ce=Q[kt];ce===void 0&&(ce={type:void 0,texture:void 0},Q[kt]=ce),(ce.type!==K||ce.texture!==Ft)&&(V!==kt&&(s.activeTexture(kt),V=kt),s.bindTexture(K,Ft||bt[K]),ce.type=K,ce.texture=Ft)}function Gt(){let K=Q[V];K!==void 0&&K.type!==void 0&&(s.bindTexture(K.type,null),K.type=void 0,K.texture=void 0)}function Ct(){try{s.compressedTexImage2D.apply(s,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Wt(){try{s.compressedTexImage3D.apply(s,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function gt(){try{s.texSubImage2D.apply(s,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function fe(){try{s.texSubImage3D.apply(s,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Mt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Pe(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function ge(){try{s.texStorage2D.apply(s,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function le(){try{s.texStorage3D.apply(s,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function ie(){try{s.texImage2D.apply(s,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Kt(){try{s.texImage3D.apply(s,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function me(K){lt.equals(K)===!1&&(s.scissor(K.x,K.y,K.z,K.w),lt.copy(K))}function Ne(K){ot.equals(K)===!1&&(s.viewport(K.x,K.y,K.z,K.w),ot.copy(K))}function Ze(K,Ft){let kt=u.get(Ft);kt===void 0&&(kt=new WeakMap,u.set(Ft,kt));let ce=kt.get(K);ce===void 0&&(ce=s.getUniformBlockIndex(Ft,K.name),kt.set(K,ce))}function oe(K,Ft){let ce=u.get(Ft).get(K);h.get(Ft)!==ce&&(s.uniformBlockBinding(Ft,ce,K.__bindingPointIndex),h.set(Ft,ce))}function At(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),n===!0&&(s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null)),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),f={},V=null,Q={},d={},p=new WeakMap,v=[],g=null,m=!1,_=null,x=null,y=null,E=null,w=null,S=null,P=null,M=new Ht(0,0,0),b=0,C=!1,L=null,D=null,R=null,z=null,U=null,lt.set(0,0,s.canvas.width,s.canvas.height),ot.set(0,0,s.canvas.width,s.canvas.height),a.reset(),c.reset(),l.reset()}return{buffers:{color:a,depth:c,stencil:l},enable:St,disable:ht,bindFramebuffer:$,drawBuffers:N,useProgram:st,setBlending:pt,setMaterial:Vt,setFlipSided:Nt,setCullFace:I,setLineWidth:A,setPolygonOffset:Z,setScissorTest:dt,activeTexture:yt,bindTexture:vt,unbindTexture:Gt,compressedTexImage2D:Ct,compressedTexImage3D:Wt,texImage2D:ie,texImage3D:Kt,updateUBOMapping:Ze,uniformBlockBinding:oe,texStorage2D:ge,texStorage3D:le,texSubImage2D:gt,texSubImage3D:fe,compressedTexSubImage2D:Mt,compressedTexSubImage3D:Pe,scissor:me,viewport:Ne,reset:At}}function qy(s,t,e,n,i,r,o){let a=i.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(I,A){return d?new OffscreenCanvas(I,A):Wr("canvas")}function v(I,A,Z,dt){let yt=1;if((I.width>dt||I.height>dt)&&(yt=dt/Math.max(I.width,I.height)),yt<1||A===!0)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap){let vt=A?ga:Math.floor,Gt=vt(yt*I.width),Ct=vt(yt*I.height);u===void 0&&(u=p(Gt,Ct));let Wt=Z?p(Gt,Ct):u;return Wt.width=Gt,Wt.height=Ct,Wt.getContext("2d").drawImage(I,0,0,Gt,Ct),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+I.width+"x"+I.height+") to ("+Gt+"x"+Ct+")."),Wt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+I.width+"x"+I.height+")."),I;return I}function g(I){return fl(I.width)&&fl(I.height)}function m(I){return a?!1:I.wrapS!==Un||I.wrapT!==Un||I.minFilter!==en&&I.minFilter!==nn}function _(I,A){return I.generateMipmaps&&A&&I.minFilter!==en&&I.minFilter!==nn}function x(I){s.generateMipmap(I)}function y(I,A,Z,dt,yt=!1){if(a===!1)return A;if(I!==null){if(s[I]!==void 0)return s[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let vt=A;if(A===s.RED&&(Z===s.FLOAT&&(vt=s.R32F),Z===s.HALF_FLOAT&&(vt=s.R16F),Z===s.UNSIGNED_BYTE&&(vt=s.R8)),A===s.RED_INTEGER&&(Z===s.UNSIGNED_BYTE&&(vt=s.R8UI),Z===s.UNSIGNED_SHORT&&(vt=s.R16UI),Z===s.UNSIGNED_INT&&(vt=s.R32UI),Z===s.BYTE&&(vt=s.R8I),Z===s.SHORT&&(vt=s.R16I),Z===s.INT&&(vt=s.R32I)),A===s.RG&&(Z===s.FLOAT&&(vt=s.RG32F),Z===s.HALF_FLOAT&&(vt=s.RG16F),Z===s.UNSIGNED_BYTE&&(vt=s.RG8)),A===s.RGBA){let Gt=yt?ua:De.getTransfer(dt);Z===s.FLOAT&&(vt=s.RGBA32F),Z===s.HALF_FLOAT&&(vt=s.RGBA16F),Z===s.UNSIGNED_BYTE&&(vt=Gt===qe?s.SRGB8_ALPHA8:s.RGBA8),Z===s.UNSIGNED_SHORT_4_4_4_4&&(vt=s.RGBA4),Z===s.UNSIGNED_SHORT_5_5_5_1&&(vt=s.RGB5_A1)}return(vt===s.R16F||vt===s.R32F||vt===s.RG16F||vt===s.RG32F||vt===s.RGBA16F||vt===s.RGBA32F)&&t.get("EXT_color_buffer_float"),vt}function E(I,A,Z){return _(I,Z)===!0||I.isFramebufferTexture&&I.minFilter!==en&&I.minFilter!==nn?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function w(I){return I===en||I===la||I===Dr?s.NEAREST:s.LINEAR}function S(I){let A=I.target;A.removeEventListener("dispose",S),M(A),A.isVideoTexture&&h.delete(A)}function P(I){let A=I.target;A.removeEventListener("dispose",P),C(A)}function M(I){let A=n.get(I);if(A.__webglInit===void 0)return;let Z=I.source,dt=f.get(Z);if(dt){let yt=dt[A.__cacheKey];yt.usedTimes--,yt.usedTimes===0&&b(I),Object.keys(dt).length===0&&f.delete(Z)}n.remove(I)}function b(I){let A=n.get(I);s.deleteTexture(A.__webglTexture);let Z=I.source,dt=f.get(Z);delete dt[A.__cacheKey],o.memory.textures--}function C(I){let A=I.texture,Z=n.get(I),dt=n.get(A);if(dt.__webglTexture!==void 0&&(s.deleteTexture(dt.__webglTexture),o.memory.textures--),I.depthTexture&&I.depthTexture.dispose(),I.isWebGLCubeRenderTarget)for(let yt=0;yt<6;yt++){if(Array.isArray(Z.__webglFramebuffer[yt]))for(let vt=0;vt<Z.__webglFramebuffer[yt].length;vt++)s.deleteFramebuffer(Z.__webglFramebuffer[yt][vt]);else s.deleteFramebuffer(Z.__webglFramebuffer[yt]);Z.__webglDepthbuffer&&s.deleteRenderbuffer(Z.__webglDepthbuffer[yt])}else{if(Array.isArray(Z.__webglFramebuffer))for(let yt=0;yt<Z.__webglFramebuffer.length;yt++)s.deleteFramebuffer(Z.__webglFramebuffer[yt]);else s.deleteFramebuffer(Z.__webglFramebuffer);if(Z.__webglDepthbuffer&&s.deleteRenderbuffer(Z.__webglDepthbuffer),Z.__webglMultisampledFramebuffer&&s.deleteFramebuffer(Z.__webglMultisampledFramebuffer),Z.__webglColorRenderbuffer)for(let yt=0;yt<Z.__webglColorRenderbuffer.length;yt++)Z.__webglColorRenderbuffer[yt]&&s.deleteRenderbuffer(Z.__webglColorRenderbuffer[yt]);Z.__webglDepthRenderbuffer&&s.deleteRenderbuffer(Z.__webglDepthRenderbuffer)}if(I.isWebGLMultipleRenderTargets)for(let yt=0,vt=A.length;yt<vt;yt++){let Gt=n.get(A[yt]);Gt.__webglTexture&&(s.deleteTexture(Gt.__webglTexture),o.memory.textures--),n.remove(A[yt])}n.remove(A),n.remove(I)}let L=0;function D(){L=0}function R(){let I=L;return I>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+i.maxTextures),L+=1,I}function z(I){let A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function U(I,A){let Z=n.get(I);if(I.isVideoTexture&&Vt(I),I.isRenderTargetTexture===!1&&I.version>0&&Z.__version!==I.version){let dt=I.image;if(dt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(dt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{lt(Z,I,A);return}}e.bindTexture(s.TEXTURE_2D,Z.__webglTexture,s.TEXTURE0+A)}function F(I,A){let Z=n.get(I);if(I.version>0&&Z.__version!==I.version){lt(Z,I,A);return}e.bindTexture(s.TEXTURE_2D_ARRAY,Z.__webglTexture,s.TEXTURE0+A)}function O(I,A){let Z=n.get(I);if(I.version>0&&Z.__version!==I.version){lt(Z,I,A);return}e.bindTexture(s.TEXTURE_3D,Z.__webglTexture,s.TEXTURE0+A)}function q(I,A){let Z=n.get(I);if(I.version>0&&Z.__version!==I.version){ot(Z,I,A);return}e.bindTexture(s.TEXTURE_CUBE_MAP,Z.__webglTexture,s.TEXTURE0+A)}let B={[ds]:s.REPEAT,[Un]:s.CLAMP_TO_EDGE,[Vr]:s.MIRRORED_REPEAT},V={[en]:s.NEAREST,[la]:s.NEAREST_MIPMAP_NEAREST,[Dr]:s.NEAREST_MIPMAP_LINEAR,[nn]:s.LINEAR,[th]:s.LINEAR_MIPMAP_NEAREST,[qn]:s.LINEAR_MIPMAP_LINEAR},Q={[k0]:s.NEVER,[W0]:s.ALWAYS,[O0]:s.LESS,[ud]:s.LEQUAL,[B0]:s.EQUAL,[V0]:s.GEQUAL,[H0]:s.GREATER,[G0]:s.NOTEQUAL};function H(I,A,Z){if(Z?(s.texParameteri(I,s.TEXTURE_WRAP_S,B[A.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,B[A.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,B[A.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,V[A.magFilter]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,V[A.minFilter])):(s.texParameteri(I,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(I,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,s.CLAMP_TO_EDGE),(A.wrapS!==Un||A.wrapT!==Un)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),s.texParameteri(I,s.TEXTURE_MAG_FILTER,w(A.magFilter)),s.texParameteri(I,s.TEXTURE_MIN_FILTER,w(A.minFilter)),A.minFilter!==en&&A.minFilter!==nn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),A.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,Q[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let dt=t.get("EXT_texture_filter_anisotropic");if(A.magFilter===en||A.minFilter!==Dr&&A.minFilter!==qn||A.type===Ei&&t.has("OES_texture_float_linear")===!1||a===!1&&A.type===ps&&t.has("OES_texture_half_float_linear")===!1)return;(A.anisotropy>1||n.get(A).__currentAnisotropy)&&(s.texParameterf(I,dt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,i.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy)}}function et(I,A){let Z=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",S));let dt=A.source,yt=f.get(dt);yt===void 0&&(yt={},f.set(dt,yt));let vt=z(A);if(vt!==I.__cacheKey){yt[vt]===void 0&&(yt[vt]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),yt[vt].usedTimes++;let Gt=yt[I.__cacheKey];Gt!==void 0&&(yt[I.__cacheKey].usedTimes--,Gt.usedTimes===0&&b(A)),I.__cacheKey=vt,I.__webglTexture=yt[vt].texture}return Z}function lt(I,A,Z){let dt=s.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(dt=s.TEXTURE_2D_ARRAY),A.isData3DTexture&&(dt=s.TEXTURE_3D);let yt=et(I,A),vt=A.source;e.bindTexture(dt,I.__webglTexture,s.TEXTURE0+Z);let Gt=n.get(vt);if(vt.version!==Gt.__version||yt===!0){e.activeTexture(s.TEXTURE0+Z);let Ct=De.getPrimaries(De.workingColorSpace),Wt=A.colorSpace===An?null:De.getPrimaries(A.colorSpace),gt=A.colorSpace===An||Ct===Wt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let fe=m(A)&&g(A.image)===!1,Mt=v(A.image,fe,!1,i.maxTextureSize);Mt=Nt(A,Mt);let Pe=g(Mt)||a,ge=r.convert(A.format,A.colorSpace),le=r.convert(A.type),ie=y(A.internalFormat,ge,le,A.colorSpace,A.isVideoTexture);H(dt,A,Pe);let Kt,me=A.mipmaps,Ne=a&&A.isVideoTexture!==!0&&ie!==cd,Ze=Gt.__version===void 0||yt===!0,oe=E(A,Mt,Pe);if(A.isDepthTexture)ie=s.DEPTH_COMPONENT,a?A.type===Ei?ie=s.DEPTH_COMPONENT32F:A.type===Oi?ie=s.DEPTH_COMPONENT24:A.type===hs?ie=s.DEPTH24_STENCIL8:ie=s.DEPTH_COMPONENT16:A.type===Ei&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),A.format===us&&ie===s.DEPTH_COMPONENT&&A.type!==eh&&A.type!==Oi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),A.type=Oi,le=r.convert(A.type)),A.format===tr&&ie===s.DEPTH_COMPONENT&&(ie=s.DEPTH_STENCIL,A.type!==hs&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),A.type=hs,le=r.convert(A.type))),Ze&&(Ne?e.texStorage2D(s.TEXTURE_2D,1,ie,Mt.width,Mt.height):e.texImage2D(s.TEXTURE_2D,0,ie,Mt.width,Mt.height,0,ge,le,null));else if(A.isDataTexture)if(me.length>0&&Pe){Ne&&Ze&&e.texStorage2D(s.TEXTURE_2D,oe,ie,me[0].width,me[0].height);for(let At=0,K=me.length;At<K;At++)Kt=me[At],Ne?e.texSubImage2D(s.TEXTURE_2D,At,0,0,Kt.width,Kt.height,ge,le,Kt.data):e.texImage2D(s.TEXTURE_2D,At,ie,Kt.width,Kt.height,0,ge,le,Kt.data);A.generateMipmaps=!1}else Ne?(Ze&&e.texStorage2D(s.TEXTURE_2D,oe,ie,Mt.width,Mt.height),e.texSubImage2D(s.TEXTURE_2D,0,0,0,Mt.width,Mt.height,ge,le,Mt.data)):e.texImage2D(s.TEXTURE_2D,0,ie,Mt.width,Mt.height,0,ge,le,Mt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Ne&&Ze&&e.texStorage3D(s.TEXTURE_2D_ARRAY,oe,ie,me[0].width,me[0].height,Mt.depth);for(let At=0,K=me.length;At<K;At++)Kt=me[At],A.format!==Wn?ge!==null?Ne?e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,At,0,0,0,Kt.width,Kt.height,Mt.depth,ge,Kt.data,0,0):e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,At,ie,Kt.width,Kt.height,Mt.depth,0,Kt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ne?e.texSubImage3D(s.TEXTURE_2D_ARRAY,At,0,0,0,Kt.width,Kt.height,Mt.depth,ge,le,Kt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,At,ie,Kt.width,Kt.height,Mt.depth,0,ge,le,Kt.data)}else{Ne&&Ze&&e.texStorage2D(s.TEXTURE_2D,oe,ie,me[0].width,me[0].height);for(let At=0,K=me.length;At<K;At++)Kt=me[At],A.format!==Wn?ge!==null?Ne?e.compressedTexSubImage2D(s.TEXTURE_2D,At,0,0,Kt.width,Kt.height,ge,Kt.data):e.compressedTexImage2D(s.TEXTURE_2D,At,ie,Kt.width,Kt.height,0,Kt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ne?e.texSubImage2D(s.TEXTURE_2D,At,0,0,Kt.width,Kt.height,ge,le,Kt.data):e.texImage2D(s.TEXTURE_2D,At,ie,Kt.width,Kt.height,0,ge,le,Kt.data)}else if(A.isDataArrayTexture)Ne?(Ze&&e.texStorage3D(s.TEXTURE_2D_ARRAY,oe,ie,Mt.width,Mt.height,Mt.depth),e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Mt.width,Mt.height,Mt.depth,ge,le,Mt.data)):e.texImage3D(s.TEXTURE_2D_ARRAY,0,ie,Mt.width,Mt.height,Mt.depth,0,ge,le,Mt.data);else if(A.isData3DTexture)Ne?(Ze&&e.texStorage3D(s.TEXTURE_3D,oe,ie,Mt.width,Mt.height,Mt.depth),e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Mt.width,Mt.height,Mt.depth,ge,le,Mt.data)):e.texImage3D(s.TEXTURE_3D,0,ie,Mt.width,Mt.height,Mt.depth,0,ge,le,Mt.data);else if(A.isFramebufferTexture){if(Ze)if(Ne)e.texStorage2D(s.TEXTURE_2D,oe,ie,Mt.width,Mt.height);else{let At=Mt.width,K=Mt.height;for(let Ft=0;Ft<oe;Ft++)e.texImage2D(s.TEXTURE_2D,Ft,ie,At,K,0,ge,le,null),At>>=1,K>>=1}}else if(me.length>0&&Pe){Ne&&Ze&&e.texStorage2D(s.TEXTURE_2D,oe,ie,me[0].width,me[0].height);for(let At=0,K=me.length;At<K;At++)Kt=me[At],Ne?e.texSubImage2D(s.TEXTURE_2D,At,0,0,ge,le,Kt):e.texImage2D(s.TEXTURE_2D,At,ie,ge,le,Kt);A.generateMipmaps=!1}else Ne?(Ze&&e.texStorage2D(s.TEXTURE_2D,oe,ie,Mt.width,Mt.height),e.texSubImage2D(s.TEXTURE_2D,0,0,0,ge,le,Mt)):e.texImage2D(s.TEXTURE_2D,0,ie,ge,le,Mt);_(A,Pe)&&x(dt),Gt.__version=vt.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function ot(I,A,Z){if(A.image.length!==6)return;let dt=et(I,A),yt=A.source;e.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+Z);let vt=n.get(yt);if(yt.version!==vt.__version||dt===!0){e.activeTexture(s.TEXTURE0+Z);let Gt=De.getPrimaries(De.workingColorSpace),Ct=A.colorSpace===An?null:De.getPrimaries(A.colorSpace),Wt=A.colorSpace===An||Gt===Ct?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt);let gt=A.isCompressedTexture||A.image[0].isCompressedTexture,fe=A.image[0]&&A.image[0].isDataTexture,Mt=[];for(let At=0;At<6;At++)!gt&&!fe?Mt[At]=v(A.image[At],!1,!0,i.maxCubemapSize):Mt[At]=fe?A.image[At].image:A.image[At],Mt[At]=Nt(A,Mt[At]);let Pe=Mt[0],ge=g(Pe)||a,le=r.convert(A.format,A.colorSpace),ie=r.convert(A.type),Kt=y(A.internalFormat,le,ie,A.colorSpace),me=a&&A.isVideoTexture!==!0,Ne=vt.__version===void 0||dt===!0,Ze=E(A,Pe,ge);H(s.TEXTURE_CUBE_MAP,A,ge);let oe;if(gt){me&&Ne&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Ze,Kt,Pe.width,Pe.height);for(let At=0;At<6;At++){oe=Mt[At].mipmaps;for(let K=0;K<oe.length;K++){let Ft=oe[K];A.format!==Wn?le!==null?me?e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+At,K,0,0,Ft.width,Ft.height,le,Ft.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+At,K,Kt,Ft.width,Ft.height,0,Ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):me?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+At,K,0,0,Ft.width,Ft.height,le,ie,Ft.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+At,K,Kt,Ft.width,Ft.height,0,le,ie,Ft.data)}}}else{oe=A.mipmaps,me&&Ne&&(oe.length>0&&Ze++,e.texStorage2D(s.TEXTURE_CUBE_MAP,Ze,Kt,Mt[0].width,Mt[0].height));for(let At=0;At<6;At++)if(fe){me?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,Mt[At].width,Mt[At].height,le,ie,Mt[At].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,Kt,Mt[At].width,Mt[At].height,0,le,ie,Mt[At].data);for(let K=0;K<oe.length;K++){let kt=oe[K].image[At].image;me?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+At,K+1,0,0,kt.width,kt.height,le,ie,kt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+At,K+1,Kt,kt.width,kt.height,0,le,ie,kt.data)}}else{me?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,le,ie,Mt[At]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,Kt,le,ie,Mt[At]);for(let K=0;K<oe.length;K++){let Ft=oe[K];me?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+At,K+1,0,0,le,ie,Ft.image[At]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+At,K+1,Kt,le,ie,Ft.image[At])}}}_(A,ge)&&x(s.TEXTURE_CUBE_MAP),vt.__version=yt.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function xt(I,A,Z,dt,yt,vt){let Gt=r.convert(Z.format,Z.colorSpace),Ct=r.convert(Z.type),Wt=y(Z.internalFormat,Gt,Ct,Z.colorSpace);if(!n.get(A).__hasExternalTextures){let fe=Math.max(1,A.width>>vt),Mt=Math.max(1,A.height>>vt);yt===s.TEXTURE_3D||yt===s.TEXTURE_2D_ARRAY?e.texImage3D(yt,vt,Wt,fe,Mt,A.depth,0,Gt,Ct,null):e.texImage2D(yt,vt,Wt,fe,Mt,0,Gt,Ct,null)}e.bindFramebuffer(s.FRAMEBUFFER,I),pt(A)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,dt,yt,n.get(Z).__webglTexture,0,mt(A)):(yt===s.TEXTURE_2D||yt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&yt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,dt,yt,n.get(Z).__webglTexture,vt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function bt(I,A,Z){if(s.bindRenderbuffer(s.RENDERBUFFER,I),A.depthBuffer&&!A.stencilBuffer){let dt=a===!0?s.DEPTH_COMPONENT24:s.DEPTH_COMPONENT16;if(Z||pt(A)){let yt=A.depthTexture;yt&&yt.isDepthTexture&&(yt.type===Ei?dt=s.DEPTH_COMPONENT32F:yt.type===Oi&&(dt=s.DEPTH_COMPONENT24));let vt=mt(A);pt(A)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,vt,dt,A.width,A.height):s.renderbufferStorageMultisample(s.RENDERBUFFER,vt,dt,A.width,A.height)}else s.renderbufferStorage(s.RENDERBUFFER,dt,A.width,A.height);s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.RENDERBUFFER,I)}else if(A.depthBuffer&&A.stencilBuffer){let dt=mt(A);Z&&pt(A)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,dt,s.DEPTH24_STENCIL8,A.width,A.height):pt(A)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,dt,s.DEPTH24_STENCIL8,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,s.DEPTH_STENCIL,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.RENDERBUFFER,I)}else{let dt=A.isWebGLMultipleRenderTargets===!0?A.texture:[A.texture];for(let yt=0;yt<dt.length;yt++){let vt=dt[yt],Gt=r.convert(vt.format,vt.colorSpace),Ct=r.convert(vt.type),Wt=y(vt.internalFormat,Gt,Ct,vt.colorSpace),gt=mt(A);Z&&pt(A)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,gt,Wt,A.width,A.height):pt(A)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,gt,Wt,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,Wt,A.width,A.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function St(I,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(A.depthTexture).__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),U(A.depthTexture,0);let dt=n.get(A.depthTexture).__webglTexture,yt=mt(A);if(A.depthTexture.format===us)pt(A)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,dt,0,yt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,dt,0);else if(A.depthTexture.format===tr)pt(A)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,dt,0,yt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,dt,0);else throw new Error("Unknown depthTexture format")}function ht(I){let A=n.get(I),Z=I.isWebGLCubeRenderTarget===!0;if(I.depthTexture&&!A.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");St(A.__webglFramebuffer,I)}else if(Z){A.__webglDepthbuffer=[];for(let dt=0;dt<6;dt++)e.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[dt]),A.__webglDepthbuffer[dt]=s.createRenderbuffer(),bt(A.__webglDepthbuffer[dt],I,!1)}else e.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer=s.createRenderbuffer(),bt(A.__webglDepthbuffer,I,!1);e.bindFramebuffer(s.FRAMEBUFFER,null)}function $(I,A,Z){let dt=n.get(I);A!==void 0&&xt(dt.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Z!==void 0&&ht(I)}function N(I){let A=I.texture,Z=n.get(I),dt=n.get(A);I.addEventListener("dispose",P),I.isWebGLMultipleRenderTargets!==!0&&(dt.__webglTexture===void 0&&(dt.__webglTexture=s.createTexture()),dt.__version=A.version,o.memory.textures++);let yt=I.isWebGLCubeRenderTarget===!0,vt=I.isWebGLMultipleRenderTargets===!0,Gt=g(I)||a;if(yt){Z.__webglFramebuffer=[];for(let Ct=0;Ct<6;Ct++)if(a&&A.mipmaps&&A.mipmaps.length>0){Z.__webglFramebuffer[Ct]=[];for(let Wt=0;Wt<A.mipmaps.length;Wt++)Z.__webglFramebuffer[Ct][Wt]=s.createFramebuffer()}else Z.__webglFramebuffer[Ct]=s.createFramebuffer()}else{if(a&&A.mipmaps&&A.mipmaps.length>0){Z.__webglFramebuffer=[];for(let Ct=0;Ct<A.mipmaps.length;Ct++)Z.__webglFramebuffer[Ct]=s.createFramebuffer()}else Z.__webglFramebuffer=s.createFramebuffer();if(vt)if(i.drawBuffers){let Ct=I.texture;for(let Wt=0,gt=Ct.length;Wt<gt;Wt++){let fe=n.get(Ct[Wt]);fe.__webglTexture===void 0&&(fe.__webglTexture=s.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&I.samples>0&&pt(I)===!1){let Ct=vt?A:[A];Z.__webglMultisampledFramebuffer=s.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let Wt=0;Wt<Ct.length;Wt++){let gt=Ct[Wt];Z.__webglColorRenderbuffer[Wt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Z.__webglColorRenderbuffer[Wt]);let fe=r.convert(gt.format,gt.colorSpace),Mt=r.convert(gt.type),Pe=y(gt.internalFormat,fe,Mt,gt.colorSpace,I.isXRRenderTarget===!0),ge=mt(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,ge,Pe,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Wt,s.RENDERBUFFER,Z.__webglColorRenderbuffer[Wt])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(Z.__webglDepthRenderbuffer=s.createRenderbuffer(),bt(Z.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(yt){e.bindTexture(s.TEXTURE_CUBE_MAP,dt.__webglTexture),H(s.TEXTURE_CUBE_MAP,A,Gt);for(let Ct=0;Ct<6;Ct++)if(a&&A.mipmaps&&A.mipmaps.length>0)for(let Wt=0;Wt<A.mipmaps.length;Wt++)xt(Z.__webglFramebuffer[Ct][Wt],I,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Wt);else xt(Z.__webglFramebuffer[Ct],I,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0);_(A,Gt)&&x(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(vt){let Ct=I.texture;for(let Wt=0,gt=Ct.length;Wt<gt;Wt++){let fe=Ct[Wt],Mt=n.get(fe);e.bindTexture(s.TEXTURE_2D,Mt.__webglTexture),H(s.TEXTURE_2D,fe,Gt),xt(Z.__webglFramebuffer,I,fe,s.COLOR_ATTACHMENT0+Wt,s.TEXTURE_2D,0),_(fe,Gt)&&x(s.TEXTURE_2D)}e.unbindTexture()}else{let Ct=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(a?Ct=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(Ct,dt.__webglTexture),H(Ct,A,Gt),a&&A.mipmaps&&A.mipmaps.length>0)for(let Wt=0;Wt<A.mipmaps.length;Wt++)xt(Z.__webglFramebuffer[Wt],I,A,s.COLOR_ATTACHMENT0,Ct,Wt);else xt(Z.__webglFramebuffer,I,A,s.COLOR_ATTACHMENT0,Ct,0);_(A,Gt)&&x(Ct),e.unbindTexture()}I.depthBuffer&&ht(I)}function st(I){let A=g(I)||a,Z=I.isWebGLMultipleRenderTargets===!0?I.texture:[I.texture];for(let dt=0,yt=Z.length;dt<yt;dt++){let vt=Z[dt];if(_(vt,A)){let Gt=I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,Ct=n.get(vt).__webglTexture;e.bindTexture(Gt,Ct),x(Gt),e.unbindTexture()}}}function rt(I){if(a&&I.samples>0&&pt(I)===!1){let A=I.isWebGLMultipleRenderTargets?I.texture:[I.texture],Z=I.width,dt=I.height,yt=s.COLOR_BUFFER_BIT,vt=[],Gt=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ct=n.get(I),Wt=I.isWebGLMultipleRenderTargets===!0;if(Wt)for(let gt=0;gt<A.length;gt++)e.bindFramebuffer(s.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Ct.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let gt=0;gt<A.length;gt++){vt.push(s.COLOR_ATTACHMENT0+gt),I.depthBuffer&&vt.push(Gt);let fe=Ct.__ignoreDepthValues!==void 0?Ct.__ignoreDepthValues:!1;if(fe===!1&&(I.depthBuffer&&(yt|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&(yt|=s.STENCIL_BUFFER_BIT)),Wt&&s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ct.__webglColorRenderbuffer[gt]),fe===!0&&(s.invalidateFramebuffer(s.READ_FRAMEBUFFER,[Gt]),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[Gt])),Wt){let Mt=n.get(A[gt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Mt,0)}s.blitFramebuffer(0,0,Z,dt,0,0,Z,dt,yt,s.NEAREST),l&&s.invalidateFramebuffer(s.READ_FRAMEBUFFER,vt)}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Wt)for(let gt=0;gt<A.length;gt++){e.bindFramebuffer(s.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.RENDERBUFFER,Ct.__webglColorRenderbuffer[gt]);let fe=n.get(A[gt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Ct.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.TEXTURE_2D,fe,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}}function mt(I){return Math.min(i.maxSamples,I.samples)}function pt(I){let A=n.get(I);return a&&I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Vt(I){let A=o.render.frame;h.get(I)!==A&&(h.set(I,A),I.update())}function Nt(I,A){let Z=I.colorSpace,dt=I.format,yt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||I.format===ul||Z!==hn&&Z!==An&&(De.getTransfer(Z)===qe?a===!1?t.has("EXT_sRGB")===!0&&dt===Wn?(I.format=ul,I.minFilter=nn,I.generateMipmaps=!1):A=xa.sRGBToLinear(A):(dt!==Wn||yt!==fi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),A}this.allocateTextureUnit=R,this.resetTextureUnits=D,this.setTexture2D=U,this.setTexture2DArray=F,this.setTexture3D=O,this.setTextureCube=q,this.rebindTextures=$,this.setupRenderTarget=N,this.updateRenderTargetMipmap=st,this.updateMultisampleRenderTarget=rt,this.setupDepthRenderbuffer=ht,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=pt}function Yy(s,t,e){let n=e.isWebGL2;function i(r,o=An){let a,c=De.getTransfer(o);if(r===fi)return s.UNSIGNED_BYTE;if(r===id)return s.UNSIGNED_SHORT_4_4_4_4;if(r===sd)return s.UNSIGNED_SHORT_5_5_5_1;if(r===S0)return s.BYTE;if(r===E0)return s.SHORT;if(r===eh)return s.UNSIGNED_SHORT;if(r===nd)return s.INT;if(r===Oi)return s.UNSIGNED_INT;if(r===Ei)return s.FLOAT;if(r===ps)return n?s.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===T0)return s.ALPHA;if(r===Wn)return s.RGBA;if(r===A0)return s.LUMINANCE;if(r===R0)return s.LUMINANCE_ALPHA;if(r===us)return s.DEPTH_COMPONENT;if(r===tr)return s.DEPTH_STENCIL;if(r===ul)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===C0)return s.RED;if(r===rd)return s.RED_INTEGER;if(r===P0)return s.RG;if(r===od)return s.RG_INTEGER;if(r===ad)return s.RGBA_INTEGER;if(r===Sc||r===Ec||r===Tc||r===Ac)if(c===qe)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===Sc)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Ec)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Tc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Ac)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===Sc)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Ec)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Tc)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Ac)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Mu||r===bu||r===wu||r===Su)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===Mu)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===bu)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===wu)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Su)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===cd)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Eu||r===Tu)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===Eu)return c===qe?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===Tu)return c===qe?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Au||r===Ru||r===Cu||r===Pu||r===Lu||r===Iu||r===zu||r===Nu||r===Du||r===Uu||r===Fu||r===ku||r===Ou||r===Bu)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===Au)return c===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Ru)return c===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Cu)return c===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Pu)return c===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Lu)return c===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Iu)return c===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===zu)return c===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Nu)return c===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Du)return c===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Uu)return c===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Fu)return c===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===ku)return c===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Ou)return c===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Bu)return c===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Rc||r===Hu||r===Gu)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===Rc)return c===qe?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Hu)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Gu)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===L0||r===Vu||r===Wu||r===Xu)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===Rc)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Vu)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Wu)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Xu)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===hs?n?s.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):s[r]!==void 0?s[r]:null}return{convert:i}}var El=class extends ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},ze=class extends Ye{constructor(){super(),this.isGroup=!0,this.type="Group"}},Zy={type:"move"},Or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ze,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ze,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ze,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,n),m=this._getHandJoint(l,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;l.inputState.pinching&&f>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Zy)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ze;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Tl=class extends Ai{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,p=null,v=e.getContextAttributes(),g=null,m=null,_=[],x=[],y=new wt,E=null,w=new ln;w.layers.enable(1),w.viewport=new Le;let S=new ln;S.layers.enable(2),S.viewport=new Le;let P=[w,S],M=new El;M.layers.enable(1),M.layers.enable(2);let b=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let et=_[H];return et===void 0&&(et=new Or,_[H]=et),et.getTargetRaySpace()},this.getControllerGrip=function(H){let et=_[H];return et===void 0&&(et=new Or,_[H]=et),et.getGripSpace()},this.getHand=function(H){let et=_[H];return et===void 0&&(et=new Or,_[H]=et),et.getHandSpace()};function L(H){let et=x.indexOf(H.inputSource);if(et===-1)return;let lt=_[et];lt!==void 0&&(lt.update(H.inputSource,H.frame,l||o),lt.dispatchEvent({type:H.type,data:H.inputSource}))}function D(){i.removeEventListener("select",L),i.removeEventListener("selectstart",L),i.removeEventListener("selectend",L),i.removeEventListener("squeeze",L),i.removeEventListener("squeezestart",L),i.removeEventListener("squeezeend",L),i.removeEventListener("end",D),i.removeEventListener("inputsourceschange",R);for(let H=0;H<_.length;H++){let et=x[H];et!==null&&(x[H]=null,_[H].disconnect(et))}b=null,C=null,t.setRenderTarget(g),d=null,f=null,u=null,i=null,m=null,Q.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(y.width,y.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(H){l=H},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(H){if(i=H,i!==null){if(g=t.getRenderTarget(),i.addEventListener("select",L),i.addEventListener("selectstart",L),i.addEventListener("selectend",L),i.addEventListener("squeeze",L),i.addEventListener("squeezestart",L),i.addEventListener("squeezeend",L),i.addEventListener("end",D),i.addEventListener("inputsourceschange",R),v.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(y),i.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let et={antialias:i.renderState.layers===void 0?v.antialias:!0,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,et),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),m=new si(d.framebufferWidth,d.framebufferHeight,{format:Wn,type:fi,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil})}else{let et=null,lt=null,ot=null;v.depth&&(ot=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=v.stencil?tr:us,lt=v.stencil?hs:Oi);let xt={colorFormat:e.RGBA8,depthFormat:ot,scaleFactor:r};u=new XRWebGLBinding(i,e),f=u.createProjectionLayer(xt),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),m=new si(f.textureWidth,f.textureHeight,{format:Wn,type:fi,depthTexture:new Ta(f.textureWidth,f.textureHeight,lt,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0});let bt=t.properties.get(m);bt.__ignoreDepthValues=f.ignoreDepthValues}m.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),Q.setContext(i),Q.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};function R(H){for(let et=0;et<H.removed.length;et++){let lt=H.removed[et],ot=x.indexOf(lt);ot>=0&&(x[ot]=null,_[ot].disconnect(lt))}for(let et=0;et<H.added.length;et++){let lt=H.added[et],ot=x.indexOf(lt);if(ot===-1){for(let bt=0;bt<_.length;bt++)if(bt>=x.length){x.push(lt),ot=bt;break}else if(x[bt]===null){x[bt]=lt,ot=bt;break}if(ot===-1)break}let xt=_[ot];xt&&xt.connect(lt)}}let z=new k,U=new k;function F(H,et,lt){z.setFromMatrixPosition(et.matrixWorld),U.setFromMatrixPosition(lt.matrixWorld);let ot=z.distanceTo(U),xt=et.projectionMatrix.elements,bt=lt.projectionMatrix.elements,St=xt[14]/(xt[10]-1),ht=xt[14]/(xt[10]+1),$=(xt[9]+1)/xt[5],N=(xt[9]-1)/xt[5],st=(xt[8]-1)/xt[0],rt=(bt[8]+1)/bt[0],mt=St*st,pt=St*rt,Vt=ot/(-st+rt),Nt=Vt*-st;et.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(Nt),H.translateZ(Vt),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert();let I=St+Vt,A=ht+Vt,Z=mt-Nt,dt=pt+(ot-Nt),yt=$*ht/A*I,vt=N*ht/A*I;H.projectionMatrix.makePerspective(Z,dt,yt,vt,I,A),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}function O(H,et){et===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(et.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(i===null)return;M.near=S.near=w.near=H.near,M.far=S.far=w.far=H.far,(b!==M.near||C!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),b=M.near,C=M.far);let et=H.parent,lt=M.cameras;O(M,et);for(let ot=0;ot<lt.length;ot++)O(lt[ot],et);lt.length===2?F(M,w,S):M.projectionMatrix.copy(w.projectionMatrix),q(H,M,et)};function q(H,et,lt){lt===null?H.matrix.copy(et.matrixWorld):(H.matrix.copy(lt.matrixWorld),H.matrix.invert(),H.matrix.multiply(et.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(et.projectionMatrix),H.projectionMatrixInverse.copy(et.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=nr*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(H){c=H,f!==null&&(f.fixedFoveation=H),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=H)};let B=null;function V(H,et){if(h=et.getViewerPose(l||o),p=et,h!==null){let lt=h.views;d!==null&&(t.setRenderTargetFramebuffer(m,d.framebuffer),t.setRenderTarget(m));let ot=!1;lt.length!==M.cameras.length&&(M.cameras.length=0,ot=!0);for(let xt=0;xt<lt.length;xt++){let bt=lt[xt],St=null;if(d!==null)St=d.getViewport(bt);else{let $=u.getViewSubImage(f,bt);St=$.viewport,xt===0&&(t.setRenderTargetTextures(m,$.colorTexture,f.ignoreDepthValues?void 0:$.depthStencilTexture),t.setRenderTarget(m))}let ht=P[xt];ht===void 0&&(ht=new ln,ht.layers.enable(xt),ht.viewport=new Le,P[xt]=ht),ht.matrix.fromArray(bt.transform.matrix),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.projectionMatrix.fromArray(bt.projectionMatrix),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert(),ht.viewport.set(St.x,St.y,St.width,St.height),xt===0&&(M.matrix.copy(ht.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ot===!0&&M.cameras.push(ht)}}for(let lt=0;lt<_.length;lt++){let ot=x[lt],xt=_[lt];ot!==null&&xt!==void 0&&xt.update(ot,et,l||o)}B&&B(H,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),p=null}let Q=new gd;Q.setAnimationLoop(V),this.setAnimationLoop=function(H){B=H},this.dispose=function(){}}};function Ky(s,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,md(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,_,x,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,_,x):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===mn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===mn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=t.get(m).envMap;if(_&&(g.envMap.value=_,g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap){g.lightMap.value=m.lightMap;let x=s._useLegacyLights===!0?Math.PI:1;g.lightMapIntensity.value=m.lightMapIntensity*x,e(m.lightMap,g.lightMapTransform)}m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,_,x){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=x*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),t.get(m).envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,_){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===mn&&g.clearcoatNormalScale.value.negate())),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){let _=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function jy(s,t,e,n){let i={},r={},o=[],a=e.isWebGL2?s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(_,x){let y=x.program;n.uniformBlockBinding(_,y)}function l(_,x){let y=i[_.id];y===void 0&&(p(_),y=h(_),i[_.id]=y,_.addEventListener("dispose",g));let E=x.program;n.updateUBOMapping(_,E);let w=t.render.frame;r[_.id]!==w&&(f(_),r[_.id]=w)}function h(_){let x=u();_.__bindingPointIndex=x;let y=s.createBuffer(),E=_.__size,w=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,E,w),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,y),y}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let x=i[_.id],y=_.uniforms,E=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let w=0,S=y.length;w<S;w++){let P=Array.isArray(y[w])?y[w]:[y[w]];for(let M=0,b=P.length;M<b;M++){let C=P[M];if(d(C,w,M,E)===!0){let L=C.__offset,D=Array.isArray(C.value)?C.value:[C.value],R=0;for(let z=0;z<D.length;z++){let U=D[z],F=v(U);typeof U=="number"||typeof U=="boolean"?(C.__data[0]=U,s.bufferSubData(s.UNIFORM_BUFFER,L+R,C.__data)):U.isMatrix3?(C.__data[0]=U.elements[0],C.__data[1]=U.elements[1],C.__data[2]=U.elements[2],C.__data[3]=0,C.__data[4]=U.elements[3],C.__data[5]=U.elements[4],C.__data[6]=U.elements[5],C.__data[7]=0,C.__data[8]=U.elements[6],C.__data[9]=U.elements[7],C.__data[10]=U.elements[8],C.__data[11]=0):(U.toArray(C.__data,R),R+=F.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,L,C.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(_,x,y,E){let w=_.value,S=x+"_"+y;if(E[S]===void 0)return typeof w=="number"||typeof w=="boolean"?E[S]=w:E[S]=w.clone(),!0;{let P=E[S];if(typeof w=="number"||typeof w=="boolean"){if(P!==w)return E[S]=w,!0}else if(P.equals(w)===!1)return P.copy(w),!0}return!1}function p(_){let x=_.uniforms,y=0,E=16;for(let S=0,P=x.length;S<P;S++){let M=Array.isArray(x[S])?x[S]:[x[S]];for(let b=0,C=M.length;b<C;b++){let L=M[b],D=Array.isArray(L.value)?L.value:[L.value];for(let R=0,z=D.length;R<z;R++){let U=D[R],F=v(U),O=y%E;O!==0&&E-O<F.boundary&&(y+=E-O),L.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=y,y+=F.storage}}}let w=y%E;return w>0&&(y+=E-w),_.__size=y,_.__cache={},this}function v(_){let x={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(x.boundary=4,x.storage=4):_.isVector2?(x.boundary=8,x.storage=8):_.isVector3||_.isColor?(x.boundary=16,x.storage=12):_.isVector4?(x.boundary=16,x.storage=16):_.isMatrix3?(x.boundary=48,x.storage=48):_.isMatrix4?(x.boundary=64,x.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),x}function g(_){let x=_.target;x.removeEventListener("dispose",g);let y=o.indexOf(x.__bindingPointIndex);o.splice(y,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete r[x.id]}function m(){for(let _ in i)s.deleteBuffer(i[_]);o=[],i={},r={}}return{bind:c,update:l,dispose:m}}var qr=class{constructor(t={}){let{canvas:e=rm(),context:n=null,depth:i=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let f;n!==null?f=n.getContextAttributes().alpha:f=o;let d=new Uint32Array(4),p=new Int32Array(4),v=null,g=null,m=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ce,this._useLegacyLights=!1,this.toneMapping=Vi,this.toneMappingExposure=1;let x=this,y=!1,E=0,w=0,S=null,P=-1,M=null,b=new Le,C=new Le,L=null,D=new Ht(0),R=0,z=e.width,U=e.height,F=1,O=null,q=null,B=new Le(0,0,z,U),V=new Le(0,0,z,U),Q=!1,H=new Xr,et=!1,lt=!1,ot=null,xt=new re,bt=new wt,St=new k,ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function $(){return S===null?F:1}let N=n;function st(T,Y){for(let J=0;J<T.length;J++){let it=T[J],tt=e.getContext(it,Y);if(tt!==null)return tt}return null}try{let T={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Jl}`),e.addEventListener("webglcontextlost",At,!1),e.addEventListener("webglcontextrestored",K,!1),e.addEventListener("webglcontextcreationerror",Ft,!1),N===null){let Y=["webgl2","webgl","experimental-webgl"];if(x.isWebGL1Renderer===!0&&Y.shift(),N=st(Y,T),N===null)throw st(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&N instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),N.getShaderPrecisionFormat===void 0&&(N.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let rt,mt,pt,Vt,Nt,I,A,Z,dt,yt,vt,Gt,Ct,Wt,gt,fe,Mt,Pe,ge,le,ie,Kt,me,Ne;function Ze(){rt=new mv(N),mt=new lv(N,rt,t),rt.init(mt),Kt=new Yy(N,rt,mt),pt=new Xy(N,rt,mt),Vt=new vv(N),Nt=new zy,I=new qy(N,rt,pt,Nt,mt,Kt,Vt),A=new uv(x),Z=new pv(x),dt=new Tm(N,mt),me=new av(N,rt,dt,mt),yt=new gv(N,dt,Vt,me),vt=new bv(N,yt,dt,Vt),ge=new Mv(N,mt,I),fe=new hv(Nt),Gt=new Iy(x,A,Z,rt,mt,me,fe),Ct=new Ky(x,Nt),Wt=new Dy,gt=new Hy(rt,mt),Pe=new ov(x,A,Z,pt,vt,f,c),Mt=new Wy(x,vt,mt),Ne=new jy(N,Vt,mt,pt),le=new cv(N,rt,Vt,mt),ie=new xv(N,rt,Vt,mt),Vt.programs=Gt.programs,x.capabilities=mt,x.extensions=rt,x.properties=Nt,x.renderLists=Wt,x.shadowMap=Mt,x.state=pt,x.info=Vt}Ze();let oe=new Tl(x,N);this.xr=oe,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let T=rt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=rt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(T){T!==void 0&&(F=T,this.setSize(z,U,!1))},this.getSize=function(T){return T.set(z,U)},this.setSize=function(T,Y,J=!0){if(oe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=T,U=Y,e.width=Math.floor(T*F),e.height=Math.floor(Y*F),J===!0&&(e.style.width=T+"px",e.style.height=Y+"px"),this.setViewport(0,0,T,Y)},this.getDrawingBufferSize=function(T){return T.set(z*F,U*F).floor()},this.setDrawingBufferSize=function(T,Y,J){z=T,U=Y,F=J,e.width=Math.floor(T*J),e.height=Math.floor(Y*J),this.setViewport(0,0,T,Y)},this.getCurrentViewport=function(T){return T.copy(b)},this.getViewport=function(T){return T.copy(B)},this.setViewport=function(T,Y,J,it){T.isVector4?B.set(T.x,T.y,T.z,T.w):B.set(T,Y,J,it),pt.viewport(b.copy(B).multiplyScalar(F).floor())},this.getScissor=function(T){return T.copy(V)},this.setScissor=function(T,Y,J,it){T.isVector4?V.set(T.x,T.y,T.z,T.w):V.set(T,Y,J,it),pt.scissor(C.copy(V).multiplyScalar(F).floor())},this.getScissorTest=function(){return Q},this.setScissorTest=function(T){pt.setScissorTest(Q=T)},this.setOpaqueSort=function(T){O=T},this.setTransparentSort=function(T){q=T},this.getClearColor=function(T){return T.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor.apply(Pe,arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha.apply(Pe,arguments)},this.clear=function(T=!0,Y=!0,J=!0){let it=0;if(T){let tt=!1;if(S!==null){let Et=S.texture.format;tt=Et===ad||Et===od||Et===rd}if(tt){let Et=S.texture.type,Ot=Et===fi||Et===Oi||Et===eh||Et===hs||Et===id||Et===sd,Yt=Pe.getClearColor(),$t=Pe.getClearAlpha(),ne=Yt.r,Tt=Yt.g,Xt=Yt.b;Ot?(d[0]=ne,d[1]=Tt,d[2]=Xt,d[3]=$t,N.clearBufferuiv(N.COLOR,0,d)):(p[0]=ne,p[1]=Tt,p[2]=Xt,p[3]=$t,N.clearBufferiv(N.COLOR,0,p))}else it|=N.COLOR_BUFFER_BIT}Y&&(it|=N.DEPTH_BUFFER_BIT),J&&(it|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(it)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",At,!1),e.removeEventListener("webglcontextrestored",K,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),Wt.dispose(),gt.dispose(),Nt.dispose(),A.dispose(),Z.dispose(),vt.dispose(),me.dispose(),Ne.dispose(),Gt.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",G),oe.removeEventListener("sessionend",j),ot&&(ot.dispose(),ot=null),ut.stop()};function At(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function K(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;let T=Vt.autoReset,Y=Mt.enabled,J=Mt.autoUpdate,it=Mt.needsUpdate,tt=Mt.type;Ze(),Vt.autoReset=T,Mt.enabled=Y,Mt.autoUpdate=J,Mt.needsUpdate=it,Mt.type=tt}function Ft(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function kt(T){let Y=T.target;Y.removeEventListener("dispose",kt),ce(Y)}function ce(T){W(T),Nt.remove(T)}function W(T){let Y=Nt.get(T).programs;Y!==void 0&&(Y.forEach(function(J){Gt.releaseProgram(J)}),T.isShaderMaterial&&Gt.releaseShaderCache(T))}this.renderBufferDirect=function(T,Y,J,it,tt,Et){Y===null&&(Y=ht);let Ot=tt.isMesh&&tt.matrixWorld.determinant()<0,Yt=Ae(T,Y,J,it,tt);pt.setMaterial(it,Ot);let $t=J.index,ne=1;if(it.wireframe===!0){if($t=yt.getWireframeAttribute(J),$t===void 0)return;ne=2}let Tt=J.drawRange,Xt=J.attributes.position,Qt=Tt.start*ne,de=(Tt.start+Tt.count)*ne;Et!==null&&(Qt=Math.max(Qt,Et.start*ne),de=Math.min(de,(Et.start+Et.count)*ne)),$t!==null?(Qt=Math.max(Qt,0),de=Math.min(de,$t.count)):Xt!=null&&(Qt=Math.max(Qt,0),de=Math.min(de,Xt.count));let Re=de-Qt;if(Re<0||Re===1/0)return;me.setup(tt,it,Yt,J,$t);let Hn,ke=le;if($t!==null&&(Hn=dt.get($t),ke=ie,ke.setIndex(Hn)),tt.isMesh)it.wireframe===!0?(pt.setLineWidth(it.wireframeLinewidth*$()),ke.setMode(N.LINES)):ke.setMode(N.TRIANGLES);else if(tt.isLine){let Me=it.linewidth;Me===void 0&&(Me=1),pt.setLineWidth(Me*$()),tt.isLineSegments?ke.setMode(N.LINES):tt.isLineLoop?ke.setMode(N.LINE_LOOP):ke.setMode(N.LINE_STRIP)}else tt.isPoints?ke.setMode(N.POINTS):tt.isSprite&&ke.setMode(N.TRIANGLES);if(tt.isBatchedMesh)ke.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else if(tt.isInstancedMesh)ke.renderInstances(Qt,Re,tt.count);else if(J.isInstancedBufferGeometry){let Me=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,_c=Math.min(J.instanceCount,Me);ke.renderInstances(Qt,Re,_c)}else ke.render(Qt,Re)};function nt(T,Y,J){T.transparent===!0&&T.side===Ue&&T.forceSinglePass===!1?(T.side=mn,T.needsUpdate=!0,se(T,Y,J),T.side=di,T.needsUpdate=!0,se(T,Y,J),T.side=Ue):se(T,Y,J)}this.compile=function(T,Y,J=null){J===null&&(J=T),g=gt.get(J),g.init(),_.push(g),J.traverseVisible(function(tt){tt.isLight&&tt.layers.test(Y.layers)&&(g.pushLight(tt),tt.castShadow&&g.pushShadow(tt))}),T!==J&&T.traverseVisible(function(tt){tt.isLight&&tt.layers.test(Y.layers)&&(g.pushLight(tt),tt.castShadow&&g.pushShadow(tt))}),g.setupLights(x._useLegacyLights);let it=new Set;return T.traverse(function(tt){let Et=tt.material;if(Et)if(Array.isArray(Et))for(let Ot=0;Ot<Et.length;Ot++){let Yt=Et[Ot];nt(Yt,J,tt),it.add(Yt)}else nt(Et,J,tt),it.add(Et)}),_.pop(),g=null,it},this.compileAsync=function(T,Y,J=null){let it=this.compile(T,Y,J);return new Promise(tt=>{function Et(){if(it.forEach(function(Ot){Nt.get(Ot).currentProgram.isReady()&&it.delete(Ot)}),it.size===0){tt(T);return}setTimeout(Et,10)}rt.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let X=null;function at(T){X&&X(T)}function G(){ut.stop()}function j(){ut.start()}let ut=new gd;ut.setAnimationLoop(at),typeof self<"u"&&ut.setContext(self),this.setAnimationLoop=function(T){X=T,oe.setAnimationLoop(T),T===null?ut.stop():ut.start()},oe.addEventListener("sessionstart",G),oe.addEventListener("sessionend",j),this.render=function(T,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(Y),Y=oe.getCamera()),T.isScene===!0&&T.onBeforeRender(x,T,Y,S),g=gt.get(T,_.length),g.init(),_.push(g),xt.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),H.setFromProjectionMatrix(xt),lt=this.localClippingEnabled,et=fe.init(this.clippingPlanes,lt),v=Wt.get(T,m.length),v.init(),m.push(v),_t(T,Y,0,x.sortObjects),v.finish(),x.sortObjects===!0&&v.sort(O,q),this.info.render.frame++,et===!0&&fe.beginShadows();let J=g.state.shadowsArray;if(Mt.render(J,T,Y),et===!0&&fe.endShadows(),this.info.autoReset===!0&&this.info.reset(),Pe.render(v,T),g.setupLights(x._useLegacyLights),Y.isArrayCamera){let it=Y.cameras;for(let tt=0,Et=it.length;tt<Et;tt++){let Ot=it[tt];Rt(v,T,Ot,Ot.viewport)}}else Rt(v,T,Y);S!==null&&(I.updateMultisampleRenderTarget(S),I.updateRenderTargetMipmap(S)),T.isScene===!0&&T.onAfterRender(x,T,Y),me.resetDefaultState(),P=-1,M=null,_.pop(),_.length>0?g=_[_.length-1]:g=null,m.pop(),m.length>0?v=m[m.length-1]:v=null};function _t(T,Y,J,it){if(T.visible===!1)return;if(T.layers.test(Y.layers)){if(T.isGroup)J=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(Y);else if(T.isLight)g.pushLight(T),T.castShadow&&g.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||H.intersectsSprite(T)){it&&St.setFromMatrixPosition(T.matrixWorld).applyMatrix4(xt);let Ot=vt.update(T),Yt=T.material;Yt.visible&&v.push(T,Ot,Yt,J,St.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||H.intersectsObject(T))){let Ot=vt.update(T),Yt=T.material;if(it&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),St.copy(T.boundingSphere.center)):(Ot.boundingSphere===null&&Ot.computeBoundingSphere(),St.copy(Ot.boundingSphere.center)),St.applyMatrix4(T.matrixWorld).applyMatrix4(xt)),Array.isArray(Yt)){let $t=Ot.groups;for(let ne=0,Tt=$t.length;ne<Tt;ne++){let Xt=$t[ne],Qt=Yt[Xt.materialIndex];Qt&&Qt.visible&&v.push(T,Ot,Qt,J,St.z,Xt)}}else Yt.visible&&v.push(T,Ot,Yt,J,St.z,null)}}let Et=T.children;for(let Ot=0,Yt=Et.length;Ot<Yt;Ot++)_t(Et[Ot],Y,J,it)}function Rt(T,Y,J,it){let tt=T.opaque,Et=T.transmissive,Ot=T.transparent;g.setupLightsView(J),et===!0&&fe.setGlobalState(x.clippingPlanes,J),Et.length>0&&Zt(tt,Et,Y,J),it&&pt.viewport(b.copy(it)),tt.length>0&&It(tt,Y,J),Et.length>0&&It(Et,Y,J),Ot.length>0&&It(Ot,Y,J),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function Zt(T,Y,J,it){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;let Et=mt.isWebGL2;ot===null&&(ot=new si(1,1,{generateMipmaps:!0,type:rt.has("EXT_color_buffer_half_float")?ps:fi,minFilter:qn,samples:Et?4:0})),x.getDrawingBufferSize(bt),Et?ot.setSize(bt.x,bt.y):ot.setSize(ga(bt.x),ga(bt.y));let Ot=x.getRenderTarget();x.setRenderTarget(ot),x.getClearColor(D),R=x.getClearAlpha(),R<1&&x.setClearColor(16777215,.5),x.clear();let Yt=x.toneMapping;x.toneMapping=Vi,It(T,J,it),I.updateMultisampleRenderTarget(ot),I.updateRenderTargetMipmap(ot);let $t=!1;for(let ne=0,Tt=Y.length;ne<Tt;ne++){let Xt=Y[ne],Qt=Xt.object,de=Xt.geometry,Re=Xt.material,Hn=Xt.group;if(Re.side===Ue&&Qt.layers.test(it.layers)){let ke=Re.side;Re.side=mn,Re.needsUpdate=!0,ee(Qt,J,it,de,Re,Hn),Re.side=ke,Re.needsUpdate=!0,$t=!0}}$t===!0&&(I.updateMultisampleRenderTarget(ot),I.updateRenderTargetMipmap(ot)),x.setRenderTarget(Ot),x.setClearColor(D,R),x.toneMapping=Yt}function It(T,Y,J){let it=Y.isScene===!0?Y.overrideMaterial:null;for(let tt=0,Et=T.length;tt<Et;tt++){let Ot=T[tt],Yt=Ot.object,$t=Ot.geometry,ne=it===null?Ot.material:it,Tt=Ot.group;Yt.layers.test(J.layers)&&ee(Yt,Y,J,$t,ne,Tt)}}function ee(T,Y,J,it,tt,Et){T.onBeforeRender(x,Y,J,it,tt,Et),T.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),tt.onBeforeRender(x,Y,J,it,T,Et),tt.transparent===!0&&tt.side===Ue&&tt.forceSinglePass===!1?(tt.side=mn,tt.needsUpdate=!0,x.renderBufferDirect(J,Y,it,tt,T,Et),tt.side=di,tt.needsUpdate=!0,x.renderBufferDirect(J,Y,it,tt,T,Et),tt.side=Ue):x.renderBufferDirect(J,Y,it,tt,T,Et),T.onAfterRender(x,Y,J,it,tt,Et)}function se(T,Y,J){Y.isScene!==!0&&(Y=ht);let it=Nt.get(T),tt=g.state.lights,Et=g.state.shadowsArray,Ot=tt.state.version,Yt=Gt.getParameters(T,tt.state,Et,Y,J),$t=Gt.getProgramCacheKey(Yt),ne=it.programs;it.environment=T.isMeshStandardMaterial?Y.environment:null,it.fog=Y.fog,it.envMap=(T.isMeshStandardMaterial?Z:A).get(T.envMap||it.environment),ne===void 0&&(T.addEventListener("dispose",kt),ne=new Map,it.programs=ne);let Tt=ne.get($t);if(Tt!==void 0){if(it.currentProgram===Tt&&it.lightsStateVersion===Ot)return ue(T,Yt),Tt}else Yt.uniforms=Gt.getUniforms(T),T.onBuild(J,Yt,x),T.onBeforeCompile(Yt,x),Tt=Gt.acquireProgram(Yt,$t),ne.set($t,Tt),it.uniforms=Yt.uniforms;let Xt=it.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Xt.clippingPlanes=fe.uniform),ue(T,Yt),it.needsLights=zt(T),it.lightsStateVersion=Ot,it.needsLights&&(Xt.ambientLightColor.value=tt.state.ambient,Xt.lightProbe.value=tt.state.probe,Xt.directionalLights.value=tt.state.directional,Xt.directionalLightShadows.value=tt.state.directionalShadow,Xt.spotLights.value=tt.state.spot,Xt.spotLightShadows.value=tt.state.spotShadow,Xt.rectAreaLights.value=tt.state.rectArea,Xt.ltc_1.value=tt.state.rectAreaLTC1,Xt.ltc_2.value=tt.state.rectAreaLTC2,Xt.pointLights.value=tt.state.point,Xt.pointLightShadows.value=tt.state.pointShadow,Xt.hemisphereLights.value=tt.state.hemi,Xt.directionalShadowMap.value=tt.state.directionalShadowMap,Xt.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,Xt.spotShadowMap.value=tt.state.spotShadowMap,Xt.spotLightMatrix.value=tt.state.spotLightMatrix,Xt.spotLightMap.value=tt.state.spotLightMap,Xt.pointShadowMap.value=tt.state.pointShadowMap,Xt.pointShadowMatrix.value=tt.state.pointShadowMatrix),it.currentProgram=Tt,it.uniformsList=null,Tt}function xe(T){if(T.uniformsList===null){let Y=T.currentProgram.getUniforms();T.uniformsList=Js.seqWithValue(Y.seq,T.uniforms)}return T.uniformsList}function ue(T,Y){let J=Nt.get(T);J.outputColorSpace=Y.outputColorSpace,J.batching=Y.batching,J.instancing=Y.instancing,J.instancingColor=Y.instancingColor,J.skinning=Y.skinning,J.morphTargets=Y.morphTargets,J.morphNormals=Y.morphNormals,J.morphColors=Y.morphColors,J.morphTargetsCount=Y.morphTargetsCount,J.numClippingPlanes=Y.numClippingPlanes,J.numIntersection=Y.numClipIntersection,J.vertexAlphas=Y.vertexAlphas,J.vertexTangents=Y.vertexTangents,J.toneMapping=Y.toneMapping}function Ae(T,Y,J,it,tt){Y.isScene!==!0&&(Y=ht),I.resetTextureUnits();let Et=Y.fog,Ot=it.isMeshStandardMaterial?Y.environment:null,Yt=S===null?x.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:hn,$t=(it.isMeshStandardMaterial?Z:A).get(it.envMap||Ot),ne=it.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Tt=!!J.attributes.tangent&&(!!it.normalMap||it.anisotropy>0),Xt=!!J.morphAttributes.position,Qt=!!J.morphAttributes.normal,de=!!J.morphAttributes.color,Re=Vi;it.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(Re=x.toneMapping);let Hn=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,ke=Hn!==void 0?Hn.length:0,Me=Nt.get(it),_c=g.state.lights;if(et===!0&&(lt===!0||T!==M)){let Gn=T===M&&it.id===P;fe.setState(it,T,Gn)}let Qe=!1;it.version===Me.__version?(Me.needsLights&&Me.lightsStateVersion!==_c.state.version||Me.outputColorSpace!==Yt||tt.isBatchedMesh&&Me.batching===!1||!tt.isBatchedMesh&&Me.batching===!0||tt.isInstancedMesh&&Me.instancing===!1||!tt.isInstancedMesh&&Me.instancing===!0||tt.isSkinnedMesh&&Me.skinning===!1||!tt.isSkinnedMesh&&Me.skinning===!0||tt.isInstancedMesh&&Me.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&Me.instancingColor===!1&&tt.instanceColor!==null||Me.envMap!==$t||it.fog===!0&&Me.fog!==Et||Me.numClippingPlanes!==void 0&&(Me.numClippingPlanes!==fe.numPlanes||Me.numIntersection!==fe.numIntersection)||Me.vertexAlphas!==ne||Me.vertexTangents!==Tt||Me.morphTargets!==Xt||Me.morphNormals!==Qt||Me.morphColors!==de||Me.toneMapping!==Re||mt.isWebGL2===!0&&Me.morphTargetsCount!==ke)&&(Qe=!0):(Qe=!0,Me.__version=it.version);let es=Me.currentProgram;Qe===!0&&(es=se(it,Y,tt));let fu=!1,Ar=!1,Mc=!1,_n=es.getUniforms(),ns=Me.uniforms;if(pt.useProgram(es.program)&&(fu=!0,Ar=!0,Mc=!0),it.id!==P&&(P=it.id,Ar=!0),fu||M!==T){_n.setValue(N,"projectionMatrix",T.projectionMatrix),_n.setValue(N,"viewMatrix",T.matrixWorldInverse);let Gn=_n.map.cameraPosition;Gn!==void 0&&Gn.setValue(N,St.setFromMatrixPosition(T.matrixWorld)),mt.logarithmicDepthBuffer&&_n.setValue(N,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(it.isMeshPhongMaterial||it.isMeshToonMaterial||it.isMeshLambertMaterial||it.isMeshBasicMaterial||it.isMeshStandardMaterial||it.isShaderMaterial)&&_n.setValue(N,"isOrthographic",T.isOrthographicCamera===!0),M!==T&&(M=T,Ar=!0,Mc=!0)}if(tt.isSkinnedMesh){_n.setOptional(N,tt,"bindMatrix"),_n.setOptional(N,tt,"bindMatrixInverse");let Gn=tt.skeleton;Gn&&(mt.floatVertexTextures?(Gn.boneTexture===null&&Gn.computeBoneTexture(),_n.setValue(N,"boneTexture",Gn.boneTexture,I)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}tt.isBatchedMesh&&(_n.setOptional(N,tt,"batchingTexture"),_n.setValue(N,"batchingTexture",tt._matricesTexture,I));let bc=J.morphAttributes;if((bc.position!==void 0||bc.normal!==void 0||bc.color!==void 0&&mt.isWebGL2===!0)&&ge.update(tt,J,es),(Ar||Me.receiveShadow!==tt.receiveShadow)&&(Me.receiveShadow=tt.receiveShadow,_n.setValue(N,"receiveShadow",tt.receiveShadow)),it.isMeshGouraudMaterial&&it.envMap!==null&&(ns.envMap.value=$t,ns.flipEnvMap.value=$t.isCubeTexture&&$t.isRenderTargetTexture===!1?-1:1),Ar&&(_n.setValue(N,"toneMappingExposure",x.toneMappingExposure),Me.needsLights&&Jt(ns,Mc),Et&&it.fog===!0&&Ct.refreshFogUniforms(ns,Et),Ct.refreshMaterialUniforms(ns,it,F,U,ot),Js.upload(N,xe(Me),ns,I)),it.isShaderMaterial&&it.uniformsNeedUpdate===!0&&(Js.upload(N,xe(Me),ns,I),it.uniformsNeedUpdate=!1),it.isSpriteMaterial&&_n.setValue(N,"center",tt.center),_n.setValue(N,"modelViewMatrix",tt.modelViewMatrix),_n.setValue(N,"normalMatrix",tt.normalMatrix),_n.setValue(N,"modelMatrix",tt.matrixWorld),it.isShaderMaterial||it.isRawShaderMaterial){let Gn=it.uniformsGroups;for(let wc=0,Dp=Gn.length;wc<Dp;wc++)if(mt.isWebGL2){let du=Gn[wc];Ne.update(du,es),Ne.bind(du,es)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return es}function Jt(T,Y){T.ambientLightColor.needsUpdate=Y,T.lightProbe.needsUpdate=Y,T.directionalLights.needsUpdate=Y,T.directionalLightShadows.needsUpdate=Y,T.pointLights.needsUpdate=Y,T.pointLightShadows.needsUpdate=Y,T.spotLights.needsUpdate=Y,T.spotLightShadows.needsUpdate=Y,T.rectAreaLights.needsUpdate=Y,T.hemisphereLights.needsUpdate=Y}function zt(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(T,Y,J){Nt.get(T.texture).__webglTexture=Y,Nt.get(T.depthTexture).__webglTexture=J;let it=Nt.get(T);it.__hasExternalTextures=!0,it.__hasExternalTextures&&(it.__autoAllocateDepthBuffer=J===void 0,it.__autoAllocateDepthBuffer||rt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),it.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(T,Y){let J=Nt.get(T);J.__webglFramebuffer=Y,J.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(T,Y=0,J=0){S=T,E=Y,w=J;let it=!0,tt=null,Et=!1,Ot=!1;if(T){let $t=Nt.get(T);$t.__useDefaultFramebuffer!==void 0?(pt.bindFramebuffer(N.FRAMEBUFFER,null),it=!1):$t.__webglFramebuffer===void 0?I.setupRenderTarget(T):$t.__hasExternalTextures&&I.rebindTextures(T,Nt.get(T.texture).__webglTexture,Nt.get(T.depthTexture).__webglTexture);let ne=T.texture;(ne.isData3DTexture||ne.isDataArrayTexture||ne.isCompressedArrayTexture)&&(Ot=!0);let Tt=Nt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Tt[Y])?tt=Tt[Y][J]:tt=Tt[Y],Et=!0):mt.isWebGL2&&T.samples>0&&I.useMultisampledRTT(T)===!1?tt=Nt.get(T).__webglMultisampledFramebuffer:Array.isArray(Tt)?tt=Tt[J]:tt=Tt,b.copy(T.viewport),C.copy(T.scissor),L=T.scissorTest}else b.copy(B).multiplyScalar(F).floor(),C.copy(V).multiplyScalar(F).floor(),L=Q;if(pt.bindFramebuffer(N.FRAMEBUFFER,tt)&&mt.drawBuffers&&it&&pt.drawBuffers(T,tt),pt.viewport(b),pt.scissor(C),pt.setScissorTest(L),Et){let $t=Nt.get(T.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+Y,$t.__webglTexture,J)}else if(Ot){let $t=Nt.get(T.texture),ne=Y||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,$t.__webglTexture,J||0,ne)}P=-1},this.readRenderTargetPixels=function(T,Y,J,it,tt,Et,Ot){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Yt=Nt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ot!==void 0&&(Yt=Yt[Ot]),Yt){pt.bindFramebuffer(N.FRAMEBUFFER,Yt);try{let $t=T.texture,ne=$t.format,Tt=$t.type;if(ne!==Wn&&Kt.convert(ne)!==N.getParameter(N.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Xt=Tt===ps&&(rt.has("EXT_color_buffer_half_float")||mt.isWebGL2&&rt.has("EXT_color_buffer_float"));if(Tt!==fi&&Kt.convert(Tt)!==N.getParameter(N.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Tt===Ei&&(mt.isWebGL2||rt.has("OES_texture_float")||rt.has("WEBGL_color_buffer_float")))&&!Xt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=T.width-it&&J>=0&&J<=T.height-tt&&N.readPixels(Y,J,it,tt,Kt.convert(ne),Kt.convert(Tt),Et)}finally{let $t=S!==null?Nt.get(S).__webglFramebuffer:null;pt.bindFramebuffer(N.FRAMEBUFFER,$t)}}},this.copyFramebufferToTexture=function(T,Y,J=0){let it=Math.pow(2,-J),tt=Math.floor(Y.image.width*it),Et=Math.floor(Y.image.height*it);I.setTexture2D(Y,0),N.copyTexSubImage2D(N.TEXTURE_2D,J,0,0,T.x,T.y,tt,Et),pt.unbindTexture()},this.copyTextureToTexture=function(T,Y,J,it=0){let tt=Y.image.width,Et=Y.image.height,Ot=Kt.convert(J.format),Yt=Kt.convert(J.type);I.setTexture2D(J,0),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,J.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,J.unpackAlignment),Y.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,it,T.x,T.y,tt,Et,Ot,Yt,Y.image.data):Y.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,it,T.x,T.y,Y.mipmaps[0].width,Y.mipmaps[0].height,Ot,Y.mipmaps[0].data):N.texSubImage2D(N.TEXTURE_2D,it,T.x,T.y,Ot,Yt,Y.image),it===0&&J.generateMipmaps&&N.generateMipmap(N.TEXTURE_2D),pt.unbindTexture()},this.copyTextureToTexture3D=function(T,Y,J,it,tt=0){if(x.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Et=T.max.x-T.min.x+1,Ot=T.max.y-T.min.y+1,Yt=T.max.z-T.min.z+1,$t=Kt.convert(it.format),ne=Kt.convert(it.type),Tt;if(it.isData3DTexture)I.setTexture3D(it,0),Tt=N.TEXTURE_3D;else if(it.isDataArrayTexture||it.isCompressedArrayTexture)I.setTexture2DArray(it,0),Tt=N.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,it.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,it.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,it.unpackAlignment);let Xt=N.getParameter(N.UNPACK_ROW_LENGTH),Qt=N.getParameter(N.UNPACK_IMAGE_HEIGHT),de=N.getParameter(N.UNPACK_SKIP_PIXELS),Re=N.getParameter(N.UNPACK_SKIP_ROWS),Hn=N.getParameter(N.UNPACK_SKIP_IMAGES),ke=J.isCompressedTexture?J.mipmaps[tt]:J.image;N.pixelStorei(N.UNPACK_ROW_LENGTH,ke.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ke.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,T.min.x),N.pixelStorei(N.UNPACK_SKIP_ROWS,T.min.y),N.pixelStorei(N.UNPACK_SKIP_IMAGES,T.min.z),J.isDataTexture||J.isData3DTexture?N.texSubImage3D(Tt,tt,Y.x,Y.y,Y.z,Et,Ot,Yt,$t,ne,ke.data):J.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),N.compressedTexSubImage3D(Tt,tt,Y.x,Y.y,Y.z,Et,Ot,Yt,$t,ke.data)):N.texSubImage3D(Tt,tt,Y.x,Y.y,Y.z,Et,Ot,Yt,$t,ne,ke),N.pixelStorei(N.UNPACK_ROW_LENGTH,Xt),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Qt),N.pixelStorei(N.UNPACK_SKIP_PIXELS,de),N.pixelStorei(N.UNPACK_SKIP_ROWS,Re),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Hn),tt===0&&it.generateMipmaps&&N.generateMipmap(Tt),pt.unbindTexture()},this.initTexture=function(T){T.isCubeTexture?I.setTextureCube(T,0):T.isData3DTexture?I.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?I.setTexture2DArray(T,0):I.setTexture2D(T,0),pt.unbindTexture()},this.resetState=function(){E=0,w=0,S=null,pt.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===sh?"display-p3":"srgb",e.unpackColorSpace=De.workingColorSpace===ja?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Ce?fs:hd}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===fs?Ce:hn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},Al=class extends qr{};Al.prototype.isWebGL1Renderer=!0;var Aa=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ht(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Wi=class extends Ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}},Yr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=hl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Xn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},En=new k,Zr=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)En.fromBufferAttribute(this,e),En.applyMatrix4(t),this.setXYZ(e,En.x,En.y,En.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)En.fromBufferAttribute(this,e),En.applyNormalMatrix(t),this.setXYZ(e,En.x,En.y,En.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)En.fromBufferAttribute(this,e),En.transformDirection(t),this.setXYZ(e,En.x,En.y,En.z);return this}setX(t,e){return this.normalized&&(e=Oe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ui(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ui(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ui(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ui(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array),i=Oe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array),i=Oe(i,this.array),r=Oe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new Se(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var If=new k,zf=new Le,Nf=new Le,Jy=new k,Df=new re,Qo=new k,$c=new Fn,Uf=new re,Qc=new ir,Ra=class extends Pt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=_u,this.bindMatrix=new re,this.bindMatrixInverse=new re,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new sn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Qo),this.boundingBox.expandByPoint(Qo)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Fn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Qo),this.boundingSphere.expandByPoint(Qo)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$c.copy(this.boundingSphere),$c.applyMatrix4(i),t.ray.intersectsSphere($c)!==!1&&(Uf.copy(i).invert(),Qc.copy(t.ray).applyMatrix4(Uf),!(this.boundingBox!==null&&Qc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Qc)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Le,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===_u?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===w0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;zf.fromBufferAttribute(i.attributes.skinIndex,t),Nf.fromBufferAttribute(i.attributes.skinWeight,t),If.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=Nf.getComponent(r);if(o!==0){let a=zf.getComponent(r);Df.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(Jy.copy(If).applyMatrix4(Df),o)}}return e.applyMatrix4(this.bindMatrixInverse)}boneTransform(t,e){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(t,e)}},Kr=class extends Ye{constructor(){super(),this.isBone=!0,this.type="Bone"}},jr=class extends un{constructor(t=null,e=1,n=1,i,r,o,a,c,l=en,h=en,u,f){super(null,o,a,c,l,h,i,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ff=new re,$y=new re,Ca=class s{constructor(t=[],e=[]){this.uuid=Xn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new re)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new re;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:$y;Ff.multiplyMatrices(a,e[r]),Ff.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new jr(e,t,t,Wn,Ei);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Kr),this.bones.push(o),this.boneInverses.push(new re().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){let o=e[i];t.bones.push(o.uuid);let a=n[i];t.boneInverses.push(a.toArray())}return t}},gs=class extends Se{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Vs=new re,kf=new re,ta=[],Of=new sn,Qy=new re,Ir=new Pt,zr=new Fn,on=class extends Pt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new gs(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Qy)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new sn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Vs),Of.copy(t.boundingBox).applyMatrix4(Vs),this.boundingBox.union(Of)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Vs),zr.copy(t.boundingSphere).applyMatrix4(Vs),this.boundingSphere.union(zr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Ir.geometry=this.geometry,Ir.material=this.material,Ir.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zr.copy(this.boundingSphere),zr.applyMatrix4(n),t.ray.intersectsSphere(zr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Vs),kf.multiplyMatrices(n,Vs),Ir.matrixWorld=kf,Ir.raycast(t,ta);for(let o=0,a=ta.length;o<a;o++){let c=ta[o];c.instanceId=r,c.object=this,e.push(c)}ta.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new gs(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Jr=class extends In{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ht(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Bf=new k,Hf=new k,Gf=new re,tl=new ir,ea=new Fn,ar=class extends Ye{constructor(t=new ye,e=new Jr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Bf.fromBufferAttribute(e,i-1),Hf.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Bf.distanceTo(Hf);t.setAttribute("lineDistance",new te(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ea.copy(n.boundingSphere),ea.applyMatrix4(i),ea.radius+=r,t.ray.intersectsSphere(ea)===!1)return;Gf.copy(i).invert(),tl.copy(t.ray).applyMatrix4(Gf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=new k,h=new k,u=new k,f=new k,d=this.isLineSegments?2:1,p=n.index,g=n.attributes.position;if(p!==null){let m=Math.max(0,o.start),_=Math.min(p.count,o.start+o.count);for(let x=m,y=_-1;x<y;x+=d){let E=p.getX(x),w=p.getX(x+1);if(l.fromBufferAttribute(g,E),h.fromBufferAttribute(g,w),tl.distanceSqToSegment(l,h,f,u)>c)continue;f.applyMatrix4(this.matrixWorld);let P=t.ray.origin.distanceTo(f);P<t.near||P>t.far||e.push({distance:P,point:u.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}else{let m=Math.max(0,o.start),_=Math.min(g.count,o.start+o.count);for(let x=m,y=_-1;x<y;x+=d){if(l.fromBufferAttribute(g,x),h.fromBufferAttribute(g,x+1),tl.distanceSqToSegment(l,h,f,u)>c)continue;f.applyMatrix4(this.matrixWorld);let w=t.ray.origin.distanceTo(f);w<t.near||w>t.far||e.push({distance:w,point:u.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}},Vf=new k,Wf=new k,Pa=class extends ar{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)Vf.fromBufferAttribute(e,i),Wf.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Vf.distanceTo(Wf);t.setAttribute("lineDistance",new te(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},La=class extends ar{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},$r=class extends In{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ht(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Xf=new re,Rl=new ir,na=new Fn,ia=new k,cr=class extends Ye{constructor(t=new ye,e=new $r){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),na.copy(n.boundingSphere),na.applyMatrix4(i),na.radius+=r,t.ray.intersectsSphere(na)===!1)return;Xf.copy(i).invert(),Rl.copy(t.ray).applyMatrix4(Xf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let p=f,v=d;p<v;p++){let g=l.getX(p);ia.fromBufferAttribute(u,g),qf(ia,g,c,i,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,v=d;p<v;p++)ia.fromBufferAttribute(u,p),qf(ia,p,c,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function qf(s,t,e,n,i,r,o){let a=Rl.distanceSqToPoint(s);if(a<e){let c=new k;Rl.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,object:o})}}var Yn=class extends un{constructor(t,e,n,i,r,o,a,c,l){super(t,e,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);let h=n[i],f=n[i+1]-h,d=(o-h)/f;return(i+d)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),c=e||(o.isVector2?new wt:new k);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new k,i=[],r=[],o=[],a=new k,c=new re;for(let d=0;d<=t;d++){let p=d/t;i[d]=this.getTangentAt(p,new k)}r[0]=new k,o[0]=new k;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(cn(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,p))}o[d].crossVectors(i[d],r[d])}if(e===!0){let d=Math.acos(cn(r[0].dot(r[t]),-1,1));d/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(i[p],d*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Qr=class extends Zn{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e){let n=e||new wt,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Cl=class extends Qr{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ah(){let s=0,t=0,e=0,n=0;function i(r,o,a,c){s=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,i(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var sa=new k,el=new ah,nl=new ah,il=new ah,Pl=class extends Zn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new k){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%r]:(sa.subVectors(i[0],i[1]).add(i[0]),l=sa);let u=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(sa.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=sa),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),el.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,p,v,g),nl.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,p,v,g),il.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,p,v,g)}else this.curveType==="catmullrom"&&(el.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),nl.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),il.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(el.calc(c),nl.calc(c),il.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new k().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Yf(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,c=s*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*s+e}function t1(s,t){let e=1-s;return e*e*t}function e1(s,t){return 2*(1-s)*s*t}function n1(s,t){return s*s*t}function Br(s,t,e,n){return t1(s,t)+e1(s,e)+n1(s,n)}function i1(s,t){let e=1-s;return e*e*e*t}function s1(s,t){let e=1-s;return 3*e*e*s*t}function r1(s,t){return 3*(1-s)*s*s*t}function o1(s,t){return s*s*s*t}function Hr(s,t,e,n,i){return i1(s,t)+s1(s,e)+r1(s,n)+o1(s,i)}var Ia=class extends Zn{constructor(t=new wt,e=new wt,n=new wt,i=new wt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new wt){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Hr(t,i.x,r.x,o.x,a.x),Hr(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ll=class extends Zn{constructor(t=new k,e=new k,n=new k,i=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new k){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Hr(t,i.x,r.x,o.x,a.x),Hr(t,i.y,r.y,o.y,a.y),Hr(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},za=class extends Zn{constructor(t=new wt,e=new wt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new wt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new wt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Il=class extends Zn{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Na=class extends Zn{constructor(t=new wt,e=new wt,n=new wt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new wt){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Br(t,i.x,r.x,o.x),Br(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zl=class extends Zn{constructor(t=new k,e=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new k){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Br(t,i.x,r.x,o.x),Br(t,i.y,r.y,o.y),Br(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Da=class extends Zn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new wt){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Yf(a,c.x,l.x,h.x,u.x),Yf(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new wt().fromArray(i))}return this}},Nl=Object.freeze({__proto__:null,ArcCurve:Cl,CatmullRomCurve3:Pl,CubicBezierCurve:Ia,CubicBezierCurve3:Ll,EllipseCurve:Qr,LineCurve:za,LineCurve3:Il,QuadraticBezierCurve:Na,QuadraticBezierCurve3:zl,SplineCurve:Da}),Dl=class extends Zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Nl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Nl[i.type]().fromJSON(i))}return this}},Ua=class extends Dl{constructor(t){super(),this.type="Path",this.currentPoint=new wt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new za(this.currentPoint.clone(),new wt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new Na(this.currentPoint.clone(),new wt(t,e),new wt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){let a=new Ia(this.currentPoint.clone(),new wt(t,e),new wt(n,i),new wt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Da(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,i,r,o,a,c),this}absellipse(t,e,n,i,r,o,a,c){let l=new Qr(t,e,n,i,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Xi=class s extends ye{constructor(t=[new wt(0,-.5),new wt(.5,0),new wt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=cn(i,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,u=new k,f=new wt,d=new k,p=new k,v=new k,g=0,m=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:g=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,d.x=m*1,d.y=-g,d.z=m*0,v.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(v.x,v.y,v.z);break;default:g=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,d.x=m*1,d.y=-g,d.z=m*0,p.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),c.push(d.x,d.y,d.z),v.copy(p)}for(let _=0;_<=e;_++){let x=n+_*h*i,y=Math.sin(x),E=Math.cos(x);for(let w=0;w<=t.length-1;w++){u.x=t[w].x*y,u.y=t[w].y,u.z=t[w].x*E,o.push(u.x,u.y,u.z),f.x=_/e,f.y=w/(t.length-1),a.push(f.x,f.y);let S=c[3*w+0]*y,P=c[3*w+1],M=c[3*w+0]*E;l.push(S,P,M)}}for(let _=0;_<e;_++)for(let x=0;x<t.length-1;x++){let y=x+_*t.length,E=y,w=y+t.length,S=y+t.length+1,P=y+1;r.push(E,w,P),r.push(S,P,w)}this.setIndex(r),this.setAttribute("position",new te(o,3)),this.setAttribute("uv",new te(a,2)),this.setAttribute("normal",new te(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}};var Be=class s extends ye{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,v=[],g=n/2,m=0;_(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new te(u,3)),this.setAttribute("normal",new te(f,3)),this.setAttribute("uv",new te(d,2));function _(){let y=new k,E=new k,w=0,S=(e-t)/n;for(let P=0;P<=r;P++){let M=[],b=P/r,C=b*(e-t)+t;for(let L=0;L<=i;L++){let D=L/i,R=D*c+a,z=Math.sin(R),U=Math.cos(R);E.x=C*z,E.y=-b*n+g,E.z=C*U,u.push(E.x,E.y,E.z),y.set(z,S,U).normalize(),f.push(y.x,y.y,y.z),d.push(D,1-b),M.push(p++)}v.push(M)}for(let P=0;P<i;P++)for(let M=0;M<r;M++){let b=v[M][P],C=v[M+1][P],L=v[M+1][P+1],D=v[M][P+1];h.push(b,C,D),h.push(C,L,D),w+=6}l.addGroup(m,w,0),m+=w}function x(y){let E=p,w=new wt,S=new k,P=0,M=y===!0?t:e,b=y===!0?1:-1;for(let L=1;L<=i;L++)u.push(0,g*b,0),f.push(0,b,0),d.push(.5,.5),p++;let C=p;for(let L=0;L<=i;L++){let R=L/i*c+a,z=Math.cos(R),U=Math.sin(R);S.x=M*U,S.y=g*b,S.z=M*z,u.push(S.x,S.y,S.z),f.push(0,b,0),w.x=z*.5+.5,w.y=U*.5*b+.5,d.push(w.x,w.y),p++}for(let L=0;L<i;L++){let D=E+L,R=C+L;y===!0?h.push(R,R+1,D):h.push(R+1,R,D),P+=3}l.addGroup(m,P,y===!0?1:2),m+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},to=class s extends Be{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ul=class s extends ye{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],o=[];a(i),l(n),h(),this.setAttribute("position",new te(r,3)),this.setAttribute("normal",new te(r.slice(),3)),this.setAttribute("uv",new te(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let x=new k,y=new k,E=new k;for(let w=0;w<e.length;w+=3)d(e[w+0],x),d(e[w+1],y),d(e[w+2],E),c(x,y,E,_)}function c(_,x,y,E){let w=E+1,S=[];for(let P=0;P<=w;P++){S[P]=[];let M=_.clone().lerp(y,P/w),b=x.clone().lerp(y,P/w),C=w-P;for(let L=0;L<=C;L++)L===0&&P===w?S[P][L]=M:S[P][L]=M.clone().lerp(b,L/C)}for(let P=0;P<w;P++)for(let M=0;M<2*(w-P)-1;M++){let b=Math.floor(M/2);M%2===0?(f(S[P][b+1]),f(S[P+1][b]),f(S[P][b])):(f(S[P][b+1]),f(S[P+1][b+1]),f(S[P+1][b]))}}function l(_){let x=new k;for(let y=0;y<r.length;y+=3)x.x=r[y+0],x.y=r[y+1],x.z=r[y+2],x.normalize().multiplyScalar(_),r[y+0]=x.x,r[y+1]=x.y,r[y+2]=x.z}function h(){let _=new k;for(let x=0;x<r.length;x+=3){_.x=r[x+0],_.y=r[x+1],_.z=r[x+2];let y=g(_)/2/Math.PI+.5,E=m(_)/Math.PI+.5;o.push(y,1-E)}p(),u()}function u(){for(let _=0;_<o.length;_+=6){let x=o[_+0],y=o[_+2],E=o[_+4],w=Math.max(x,y,E),S=Math.min(x,y,E);w>.9&&S<.1&&(x<.2&&(o[_+0]+=1),y<.2&&(o[_+2]+=1),E<.2&&(o[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,x){let y=_*3;x.x=t[y+0],x.y=t[y+1],x.z=t[y+2]}function p(){let _=new k,x=new k,y=new k,E=new k,w=new wt,S=new wt,P=new wt;for(let M=0,b=0;M<r.length;M+=9,b+=6){_.set(r[M+0],r[M+1],r[M+2]),x.set(r[M+3],r[M+4],r[M+5]),y.set(r[M+6],r[M+7],r[M+8]),w.set(o[b+0],o[b+1]),S.set(o[b+2],o[b+3]),P.set(o[b+4],o[b+5]),E.copy(_).add(x).add(y).divideScalar(3);let C=g(E);v(w,b+0,_,C),v(S,b+2,x,C),v(P,b+4,y,C)}}function v(_,x,y,E){E<0&&_.x===1&&(o[x]=_.x-1),y.x===0&&y.z===0&&(o[x]=E/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.details)}};var eo=class extends Ua{constructor(t){super(t),this.uuid=Xn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Ua().fromJSON(i))}return this}},a1={triangulate:function(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=bd(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,u,f,d;if(n&&(r=f1(s,t,r,e)),s.length>80*e){a=l=s[0],c=h=s[1];for(let p=e;p<i;p+=e)u=s[p],f=s[p+1],u<a&&(a=u),f<c&&(c=f),u>l&&(l=u),f>h&&(h=f);d=Math.max(l-a,h-c),d=d!==0?32767/d:0}return no(r,o,e,a,c,d,0),o}};function bd(s,t,e,n,i){let r,o;if(i===w1(s,t,e,n)>0)for(r=t;r<e;r+=n)o=Zf(r,s[r],s[r+1],o);else for(r=e-n;r>=t;r-=n)o=Zf(r,s[r],s[r+1],o);return o&&$a(o,o.next)&&(so(o),o=o.next),o}function xs(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&($a(e,e.next)||je(e.prev,e,e.next)===0)){if(so(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function no(s,t,e,n,i,r,o){if(!s)return;!o&&r&&x1(s,n,i,r);let a=s,c,l;for(;s.prev!==s.next;){if(c=s.prev,l=s.next,r?l1(s,n,i,r):c1(s)){t.push(c.i/e|0),t.push(s.i/e|0),t.push(l.i/e|0),so(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=h1(xs(s),t,e),no(s,t,e,n,i,r,2)):o===2&&u1(s,t,e,n,i,r):no(xs(s),t,e,n,i,r,1);break}}}function c1(s){let t=s.prev,e=s,n=s.next;if(je(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=i<r?i<o?i:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,f=i>r?i>o?i:o:r>o?r:o,d=a>c?a>l?a:l:c>l?c:l,p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&Ks(i,a,r,c,o,l,p.x,p.y)&&je(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function l1(s,t,e,n){let i=s.prev,r=s,o=s.next;if(je(i,r,o)>=0)return!1;let a=i.x,c=r.x,l=o.x,h=i.y,u=r.y,f=o.y,d=a<c?a<l?a:l:c<l?c:l,p=h<u?h<f?h:f:u<f?u:f,v=a>c?a>l?a:l:c>l?c:l,g=h>u?h>f?h:f:u>f?u:f,m=Fl(d,p,t,e,n),_=Fl(v,g,t,e,n),x=s.prevZ,y=s.nextZ;for(;x&&x.z>=m&&y&&y.z<=_;){if(x.x>=d&&x.x<=v&&x.y>=p&&x.y<=g&&x!==i&&x!==o&&Ks(a,h,c,u,l,f,x.x,x.y)&&je(x.prev,x,x.next)>=0||(x=x.prevZ,y.x>=d&&y.x<=v&&y.y>=p&&y.y<=g&&y!==i&&y!==o&&Ks(a,h,c,u,l,f,y.x,y.y)&&je(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;x&&x.z>=m;){if(x.x>=d&&x.x<=v&&x.y>=p&&x.y<=g&&x!==i&&x!==o&&Ks(a,h,c,u,l,f,x.x,x.y)&&je(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=_;){if(y.x>=d&&y.x<=v&&y.y>=p&&y.y<=g&&y!==i&&y!==o&&Ks(a,h,c,u,l,f,y.x,y.y)&&je(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function h1(s,t,e){let n=s;do{let i=n.prev,r=n.next.next;!$a(i,r)&&wd(i,n,n.next,r)&&io(i,r)&&io(r,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),so(n),so(n.next),n=s=r),n=n.next}while(n!==s);return xs(n)}function u1(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&_1(o,a)){let c=Sd(o,a);o=xs(o,o.next),c=xs(c,c.next),no(o,t,e,n,i,r,0),no(c,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function f1(s,t,e,n){let i=[],r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:s.length,l=bd(s,a,c,n,!1),l===l.next&&(l.steiner=!0),i.push(y1(l));for(i.sort(d1),r=0;r<i.length;r++)e=p1(i[r],e);return e}function d1(s,t){return s.x-t.x}function p1(s,t){let e=m1(s,t);if(!e)return t;let n=Sd(e,s);return xs(n,n.next),xs(e,e.next)}function m1(s,t){let e=t,n=-1/0,i,r=s.x,o=s.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,i=e.x<e.next.x?e:e.next,f===r))return i}e=e.next}while(e!==t);if(!i)return null;let a=i,c=i.x,l=i.y,h=1/0,u;e=i;do r>=e.x&&e.x>=c&&r!==e.x&&Ks(o<l?r:n,o,c,l,o<l?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),io(e,s)&&(u<h||u===h&&(e.x>i.x||e.x===i.x&&g1(i,e)))&&(i=e,h=u)),e=e.next;while(e!==a);return i}function g1(s,t){return je(s.prev,s,t.prev)<0&&je(t.next,s,s.next)<0}function x1(s,t,e,n){let i=s;do i.z===0&&(i.z=Fl(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,v1(i)}function v1(s){let t,e,n,i,r,o,a,c,l=1;do{for(e=s,s=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;e=n}r.nextZ=null,l*=2}while(o>1);return s}function Fl(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function y1(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Ks(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function _1(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!M1(s,t)&&(io(s,t)&&io(t,s)&&b1(s,t)&&(je(s.prev,s,t.prev)||je(s,t.prev,t))||$a(s,t)&&je(s.prev,s,s.next)>0&&je(t.prev,t,t.next)>0)}function je(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function $a(s,t){return s.x===t.x&&s.y===t.y}function wd(s,t,e,n){let i=oa(je(s,t,e)),r=oa(je(s,t,n)),o=oa(je(e,n,s)),a=oa(je(e,n,t));return!!(i!==r&&o!==a||i===0&&ra(s,e,t)||r===0&&ra(s,n,t)||o===0&&ra(e,s,n)||a===0&&ra(e,t,n))}function ra(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function oa(s){return s>0?1:s<0?-1:0}function M1(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&wd(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function io(s,t){return je(s.prev,s,s.next)<0?je(s,t,s.next)>=0&&je(s,s.prev,t)>=0:je(s,t,s.prev)<0||je(s,s.next,t)<0}function b1(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Sd(s,t){let e=new kl(s.i,s.x,s.y),n=new kl(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Zf(s,t,e,n){let i=new kl(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function so(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function kl(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function w1(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var Gr=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];Kf(t),jf(n,t);let o=t.length;e.forEach(Kf);for(let c=0;c<e.length;c++)i.push(o),o+=e[c].length,jf(n,e[c]);let a=a1.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Kf(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function jf(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var Fa=class s extends ye{constructor(t=new eo([new wt(.5,.5),new wt(-.5,.5),new wt(-.5,-.5),new wt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new te(i,3)),this.setAttribute("uv",new te(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:S1,x,y=!1,E,w,S,P;m&&(x=m.getSpacedPoints(h),y=!0,f=!1,E=m.computeFrenetFrames(h,!1),w=new k,S=new k,P=new k),f||(g=0,d=0,p=0,v=0);let M=a.extractPoints(l),b=M.shape,C=M.holes;if(!Gr.isClockWise(b)){b=b.reverse();for(let N=0,st=C.length;N<st;N++){let rt=C[N];Gr.isClockWise(rt)&&(C[N]=rt.reverse())}}let D=Gr.triangulateShape(b,C),R=b;for(let N=0,st=C.length;N<st;N++){let rt=C[N];b=b.concat(rt)}function z(N,st,rt){return st||console.error("THREE.ExtrudeGeometry: vec does not exist"),N.clone().addScaledVector(st,rt)}let U=b.length,F=D.length;function O(N,st,rt){let mt,pt,Vt,Nt=N.x-st.x,I=N.y-st.y,A=rt.x-N.x,Z=rt.y-N.y,dt=Nt*Nt+I*I,yt=Nt*Z-I*A;if(Math.abs(yt)>Number.EPSILON){let vt=Math.sqrt(dt),Gt=Math.sqrt(A*A+Z*Z),Ct=st.x-I/vt,Wt=st.y+Nt/vt,gt=rt.x-Z/Gt,fe=rt.y+A/Gt,Mt=((gt-Ct)*Z-(fe-Wt)*A)/(Nt*Z-I*A);mt=Ct+Nt*Mt-N.x,pt=Wt+I*Mt-N.y;let Pe=mt*mt+pt*pt;if(Pe<=2)return new wt(mt,pt);Vt=Math.sqrt(Pe/2)}else{let vt=!1;Nt>Number.EPSILON?A>Number.EPSILON&&(vt=!0):Nt<-Number.EPSILON?A<-Number.EPSILON&&(vt=!0):Math.sign(I)===Math.sign(Z)&&(vt=!0),vt?(mt=-I,pt=Nt,Vt=Math.sqrt(dt)):(mt=Nt,pt=I,Vt=Math.sqrt(dt/2))}return new wt(mt/Vt,pt/Vt)}let q=[];for(let N=0,st=R.length,rt=st-1,mt=N+1;N<st;N++,rt++,mt++)rt===st&&(rt=0),mt===st&&(mt=0),q[N]=O(R[N],R[rt],R[mt]);let B=[],V,Q=q.concat();for(let N=0,st=C.length;N<st;N++){let rt=C[N];V=[];for(let mt=0,pt=rt.length,Vt=pt-1,Nt=mt+1;mt<pt;mt++,Vt++,Nt++)Vt===pt&&(Vt=0),Nt===pt&&(Nt=0),V[mt]=O(rt[mt],rt[Vt],rt[Nt]);B.push(V),Q=Q.concat(V)}for(let N=0;N<g;N++){let st=N/g,rt=d*Math.cos(st*Math.PI/2),mt=p*Math.sin(st*Math.PI/2)+v;for(let pt=0,Vt=R.length;pt<Vt;pt++){let Nt=z(R[pt],q[pt],mt);xt(Nt.x,Nt.y,-rt)}for(let pt=0,Vt=C.length;pt<Vt;pt++){let Nt=C[pt];V=B[pt];for(let I=0,A=Nt.length;I<A;I++){let Z=z(Nt[I],V[I],mt);xt(Z.x,Z.y,-rt)}}}let H=p+v;for(let N=0;N<U;N++){let st=f?z(b[N],Q[N],H):b[N];y?(S.copy(E.normals[0]).multiplyScalar(st.x),w.copy(E.binormals[0]).multiplyScalar(st.y),P.copy(x[0]).add(S).add(w),xt(P.x,P.y,P.z)):xt(st.x,st.y,0)}for(let N=1;N<=h;N++)for(let st=0;st<U;st++){let rt=f?z(b[st],Q[st],H):b[st];y?(S.copy(E.normals[N]).multiplyScalar(rt.x),w.copy(E.binormals[N]).multiplyScalar(rt.y),P.copy(x[N]).add(S).add(w),xt(P.x,P.y,P.z)):xt(rt.x,rt.y,u/h*N)}for(let N=g-1;N>=0;N--){let st=N/g,rt=d*Math.cos(st*Math.PI/2),mt=p*Math.sin(st*Math.PI/2)+v;for(let pt=0,Vt=R.length;pt<Vt;pt++){let Nt=z(R[pt],q[pt],mt);xt(Nt.x,Nt.y,u+rt)}for(let pt=0,Vt=C.length;pt<Vt;pt++){let Nt=C[pt];V=B[pt];for(let I=0,A=Nt.length;I<A;I++){let Z=z(Nt[I],V[I],mt);y?xt(Z.x,Z.y+x[h-1].y,x[h-1].x+rt):xt(Z.x,Z.y,u+rt)}}}et(),lt();function et(){let N=i.length/3;if(f){let st=0,rt=U*st;for(let mt=0;mt<F;mt++){let pt=D[mt];bt(pt[2]+rt,pt[1]+rt,pt[0]+rt)}st=h+g*2,rt=U*st;for(let mt=0;mt<F;mt++){let pt=D[mt];bt(pt[0]+rt,pt[1]+rt,pt[2]+rt)}}else{for(let st=0;st<F;st++){let rt=D[st];bt(rt[2],rt[1],rt[0])}for(let st=0;st<F;st++){let rt=D[st];bt(rt[0]+U*h,rt[1]+U*h,rt[2]+U*h)}}n.addGroup(N,i.length/3-N,0)}function lt(){let N=i.length/3,st=0;ot(R,st),st+=R.length;for(let rt=0,mt=C.length;rt<mt;rt++){let pt=C[rt];ot(pt,st),st+=pt.length}n.addGroup(N,i.length/3-N,1)}function ot(N,st){let rt=N.length;for(;--rt>=0;){let mt=rt,pt=rt-1;pt<0&&(pt=N.length-1);for(let Vt=0,Nt=h+g*2;Vt<Nt;Vt++){let I=U*Vt,A=U*(Vt+1),Z=st+mt+I,dt=st+pt+I,yt=st+pt+A,vt=st+mt+A;St(Z,dt,yt,vt)}}}function xt(N,st,rt){c.push(N),c.push(st),c.push(rt)}function bt(N,st,rt){ht(N),ht(st),ht(rt);let mt=i.length/3,pt=_.generateTopUV(n,i,mt-3,mt-2,mt-1);$(pt[0]),$(pt[1]),$(pt[2])}function St(N,st,rt,mt){ht(N),ht(st),ht(mt),ht(st),ht(rt),ht(mt);let pt=i.length/3,Vt=_.generateSideWallUV(n,i,pt-6,pt-3,pt-2,pt-1);$(Vt[0]),$(Vt[1]),$(Vt[3]),$(Vt[1]),$(Vt[2]),$(Vt[3])}function ht(N){i.push(c[N*3+0]),i.push(c[N*3+1]),i.push(c[N*3+2])}function $(N){r.push(N.x),r.push(N.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return E1(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Nl[i.type]().fromJSON(i)),new s(n,t.options)}},S1={generateTopUV:function(s,t,e,n,i){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[i*3],h=t[i*3+1];return[new wt(r,o),new wt(a,c),new wt(l,h)]},generateSideWallUV:function(s,t,e,n,i,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[i*3],d=t[i*3+1],p=t[i*3+2],v=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new wt(o,1-c),new wt(l,1-u),new wt(f,1-p),new wt(v,1-m)]:[new wt(a,1-c),new wt(h,1-u),new wt(d,1-p),new wt(g,1-m)]}};function E1(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var lr=class s extends Ul{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var ka=class s extends ye{constructor(t=.5,e=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],c=[],l=[],h=[],u=t,f=(e-t)/i,d=new k,p=new wt;for(let v=0;v<=i;v++){for(let g=0;g<=n;g++){let m=r+g/n*o;d.x=u*Math.cos(m),d.y=u*Math.sin(m),c.push(d.x,d.y,d.z),l.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}u+=f}for(let v=0;v<i;v++){let g=v*(n+1);for(let m=0;m<n;m++){let _=m+g,x=_,y=_+n+1,E=_+n+2,w=_+1;a.push(x,y,w),a.push(y,E,w)}}this.setIndex(a),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(l,3)),this.setAttribute("uv",new te(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Kn=class s extends ye{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new k,f=new k,d=[],p=[],v=[],g=[];for(let m=0;m<=n;m++){let _=[],x=m/n,y=0;m===0&&o===0?y=.5/e:m===n&&c===Math.PI&&(y=-.5/e);for(let E=0;E<=e;E++){let w=E/e;u.x=-t*Math.cos(i+w*r)*Math.sin(o+x*a),u.y=t*Math.cos(o+x*a),u.z=t*Math.sin(i+w*r)*Math.sin(o+x*a),p.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),g.push(w+y,1-x),_.push(l++)}h.push(_)}for(let m=0;m<n;m++)for(let _=0;_<e;_++){let x=h[m][_+1],y=h[m][_],E=h[m+1][_],w=h[m+1][_+1];(m!==0||o>0)&&d.push(x,y,w),(m!==n-1||c<Math.PI)&&d.push(y,E,w)}this.setIndex(d),this.setAttribute("position",new te(p,3)),this.setAttribute("normal",new te(v,3)),this.setAttribute("uv",new te(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var vs=class s extends ye{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],c=[],l=[],h=new k,u=new k,f=new k;for(let d=0;d<=n;d++)for(let p=0;p<=i;p++){let v=p/i*r,g=d/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(v),u.y=(t+e*Math.cos(g))*Math.sin(v),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(p/i),l.push(d/n)}for(let d=1;d<=n;d++)for(let p=1;p<=i;p++){let v=(i+1)*d+p-1,g=(i+1)*(d-1)+p-1,m=(i+1)*(d-1)+p,_=(i+1)*d+p;o.push(v,g,_),o.push(g,m,_)}this.setIndex(o),this.setAttribute("position",new te(a,3)),this.setAttribute("normal",new te(c,3)),this.setAttribute("uv",new te(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Oa=class extends vn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},qi=class extends In{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ih,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},jn=class extends qi{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new wt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return cn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ht(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ht(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ht(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var jt=class extends In{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ih,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Ql,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function aa(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function T1(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function A1(s){function t(i,r){return s[i]-s[r]}let e=s.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function Jf(s,t,e){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=e[r]*t;for(let c=0;c!==t;++c)i[o++]=s[a+c]}return i}function Ed(s,t,e,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(t.push(r.time),e.push.apply(e,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(t.push(r.time),o.toArray(e,e.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(t.push(r.time),e.push(o)),r=s[i++];while(r!==void 0)}var Yi=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];t:{e:{let o;n:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break e}o=e.length;break n}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=e[--n-1],t>=r)break e}o=n,n=0;break n}break t}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ol=class extends Yi{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ws,endingEnd:Ws}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Xs:r=t,a=2*e-n;break;case ha:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Xs:o=t,c=2*n-e;break;case ha:o=1,c=n+i[1]-i[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(i-e),v=p*p,g=v*p,m=-f*g+2*f*v-f*p,_=(1+f)*g+(-1.5-2*f)*v+(-.5+f)*p+1,x=(-1-d)*g+(1.5+d)*v+.5*p,y=d*g-d*v;for(let E=0;E!==a;++E)r[E]=m*o[h+E]+_*o[l+E]+x*o[c+E]+y*o[u+E];return r}},Ba=class extends Yi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(i-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},Bl=class extends Yi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Jn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=aa(e,this.TimeBufferType),this.values=aa(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:aa(t.times,Array),values:aa(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Bl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ba(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ol(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case er:e=this.InterpolantFactoryMethodDiscrete;break;case ms:e=this.InterpolantFactoryMethodLinear;break;case Cc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return er;case this.InterpolantFactoryMethodLinear:return ms;case this.InterpolantFactoryMethodSmooth:return Cc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(i!==void 0&&T1(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Cc,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(i)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let v=e[u+p];if(v!==e[f+p]||v!==e[d+p]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};Jn.prototype.TimeBufferType=Float32Array;Jn.prototype.ValueBufferType=Float32Array;Jn.prototype.DefaultInterpolation=ms;var Zi=class extends Jn{};Zi.prototype.ValueTypeName="bool";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=er;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ha=class extends Jn{};Ha.prototype.ValueTypeName="color";var Ri=class extends Jn{};Ri.prototype.ValueTypeName="number";var Hl=class extends Yi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(i-e),l=t*a;for(let h=l+a;l!==h;l+=4)Je.slerpFlat(r,0,o,l-a,o,l,c);return r}},pi=class extends Jn{InterpolantFactoryMethodLinear(t){return new Hl(this.times,this.values,this.getValueSize(),t)}};pi.prototype.ValueTypeName="quaternion";pi.prototype.DefaultInterpolation=ms;pi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ki=class extends Jn{};Ki.prototype.ValueTypeName="string";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=er;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Ci=class extends Jn{};Ci.prototype.ValueTypeName="vector";var hr=class{constructor(t,e=-1,n,i=nh){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=Xn(),this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,i=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(C1(n[o]).scale(i));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r}static toJSON(t){let e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let r=0,o=n.length;r!==o;++r)e.push(Jn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(t,e,n,i){let r=e.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=A1(c);c=Jf(c,1,h),l=Jf(l,1,h),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Ri(".morphTargetInfluences["+e[a].name+"]",c,l).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=t.length;a<c;a++){let l=t[a],h=l.name.match(r);if(h&&h.length>1){let u=h[1],f=i[u];f||(i[u]=f=[]),f.push(l)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],e,n));return o}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,p,v){if(d.length!==0){let g=[],m=[];Ed(d,g,m,p),g.length!==0&&v.push(new u(f,g,m))}},i=[],r=t.name||"default",o=t.fps||30,a=t.blendMode,c=t.length||-1,l=t.hierarchy||[];for(let u=0;u<l.length;u++){let f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},p;for(p=0;p<f.length;p++)if(f[p].morphTargets)for(let v=0;v<f[p].morphTargets.length;v++)d[f[p].morphTargets[v]]=-1;for(let v in d){let g=[],m=[];for(let _=0;_!==f[p].morphTargets.length;++_){let x=f[p];g.push(x.time),m.push(x.morphTarget===v?1:0)}i.push(new Ri(".morphTargetInfluence["+v+"]",g,m))}c=d.length*o}else{let d=".bones["+e[u].name+"]";n(Ci,d+".position",f,"pos",i),n(pi,d+".quaternion",f,"rot",i),n(Ci,d+".scale",f,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){let t=this.tracks,e=0;for(let n=0,i=t.length;n!==i;++n){let r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function R1(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ri;case"vector":case"vector2":case"vector3":case"vector4":return Ci;case"color":return Ha;case"quaternion":return pi;case"bool":case"boolean":return Zi;case"string":return Ki}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function C1(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=R1(s.type);if(s.times===void 0){let e=[],n=[];Ed(s.keys,e,n,"value"),s.times=e,s.values=n}return t.parse!==void 0?t.parse(s):new t(s.name,s.times,s.values,s.interpolation)}var Bi={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},Gl=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],p=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null}}},P1=new Gl,Pi=class{constructor(t){this.manager=t!==void 0?t:P1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Pi.DEFAULT_MATERIAL_NAME="__DEFAULT";var bi={},Vl=class extends Error{constructor(t,e){super(t),this.response=e}},ro=class extends Pi{constructor(t){super(t)}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=Bi.get(t);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(bi[t]!==void 0){bi[t].push({onLoad:e,onProgress:n,onError:i});return}bi[t]=[],bi[t].push({onLoad:e,onProgress:n,onError:i});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=bi[t],u=l.body.getReader(),f=l.headers.get("Content-Length")||l.headers.get("X-File-Size"),d=f?parseInt(f):0,p=d!==0,v=0,g=new ReadableStream({start(m){_();function _(){u.read().then(({done:x,value:y})=>{if(x)m.close();else{v+=y.byteLength;let E=new ProgressEvent("progress",{lengthComputable:p,loaded:v,total:d});for(let w=0,S=h.length;w<S;w++){let P=h[w];P.onProgress&&P.onProgress(E)}m.enqueue(y),_()}})}}});return new Response(g)}else throw new Vl(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a===void 0)return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(p=>d.decode(p))}}}).then(l=>{Bi.add(t,l);let h=bi[t];delete bi[t];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=bi[t];if(h===void 0)throw this.manager.itemError(t),l;delete bi[t];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}};var Wl=class extends Pi{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Bi.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=Wr("img");function c(){h(),Bi.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(u){h(),i&&i(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var ur=class extends Pi{constructor(t){super(t)}load(t,e,n,i){let r=new un,o=new Wl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}},fr=class extends Ye{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ht(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},Ga=class extends fr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ht(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},sl=new re,$f=new k,Qf=new k,oo=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new wt(512,512),this.map=null,this.mapPass=null,this.matrix=new re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xr,this._frameExtents=new wt(1,1),this._viewportCount=1,this._viewports=[new Le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;$f.setFromMatrixPosition(t.matrixWorld),e.position.copy($f),Qf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Qf),e.updateMatrixWorld(),sl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(sl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Xl=class extends oo{constructor(){super(new ln(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=nr*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},dr=class extends fr{constructor(t,e,n=0,i=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.target=new Ye,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Xl}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},td=new re,Nr=new k,rl=new k,ql=class extends oo{constructor(){super(new ln(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new wt(4,2),this._viewportCount=6,this._viewports=[new Le(2,1,1,1),new Le(0,1,1,1),new Le(3,1,1,1),new Le(1,1,1,1),new Le(3,0,1,1),new Le(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Nr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Nr),rl.copy(n.position),rl.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(rl),n.updateMatrixWorld(),i.makeTranslation(-Nr.x,-Nr.y,-Nr.z),td.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(td)}},Va=class extends fr{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new ql}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Yl=class extends oo{constructor(){super(new or(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},pr=class extends fr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.target=new Ye,this.shadow=new Yl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ji=class{static decodeText(t){if(typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let n=0,i=t.length;n<i;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}};var Wa=class extends Pi{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Bi.get(t);if(o!==void 0){if(r.manager.itemStart(t),o.then){o.then(l=>{e&&e(l),r.manager.itemEnd(t)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let c=fetch(t,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Bi.add(t,l),e&&e(l),r.manager.itemEnd(t),l}).catch(function(l){i&&i(l),Bi.remove(t),r.manager.itemError(t),r.manager.itemEnd(t)});Bi.add(t,c),r.manager.itemStart(t)}};var Zl=class{constructor(t,e,n){this.binding=t,this.valueSize=n;let i,r,o;switch(e){case"quaternion":i=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){let n=this.buffer,i=this.valueSize,r=t*i+i,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[r+a]=n[a];o=e}else{o+=e;let a=e/o;this._mixBufferRegion(n,r,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(t){let e=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,i,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){let e=this.valueSize,n=this.buffer,i=t*e+e,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let c=e*this._origIndex;this._mixBufferRegion(n,i,c,1-r,e)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*e,1,e);for(let c=e,l=e+e;c!==l;++c)if(n[c]!==n[c+e]){a.setValue(n,i);break}}saveOriginalState(){let t=this.binding,e=this.buffer,n=this.valueSize,i=n*this._origIndex;t.getValue(e,i);for(let r=n,o=i;r!==o;++r)e[r]=e[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){let t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,i,r){if(i>=.5)for(let o=0;o!==r;++o)t[e+o]=t[n+o]}_slerp(t,e,n,i){Je.slerpFlat(t,e,t,e,t,n,i)}_slerpAdditive(t,e,n,i,r){let o=this._workIndex*r;Je.multiplyQuaternionsFlat(t,o,t,e,t,n),Je.slerpFlat(t,e,t,e,t,o,i)}_lerp(t,e,n,i,r){let o=1-i;for(let a=0;a!==r;++a){let c=e+a;t[c]=t[c]*o+t[n+a]*i}}_lerpAdditive(t,e,n,i,r){for(let o=0;o!==r;++o){let a=e+o;t[a]=t[a]+t[n+o]*i}}},ch="\\[\\]\\.:\\/",L1=new RegExp("["+ch+"]","g"),lh="[^"+ch+"]",I1="[^"+ch.replace("\\.","")+"]",z1=/((?:WC+[\/:])*)/.source.replace("WC",lh),N1=/(WCOD+)?/.source.replace("WCOD",I1),D1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",lh),U1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",lh),F1=new RegExp("^"+z1+N1+D1+U1+"$"),k1=["material","materials","bones","map"],Kl=class{constructor(t,e,n){let i=n||Ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ge=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(L1,"")}static parseTrackName(t){let e=F1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);k1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[i];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ge.Composite=Kl;Ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ge.prototype.GetterByBindingType=[Ge.prototype._getValue_direct,Ge.prototype._getValue_array,Ge.prototype._getValue_arrayElement,Ge.prototype._getValue_toArray];Ge.prototype.SetterByBindingTypeAndVersioning=[[Ge.prototype._setValue_direct,Ge.prototype._setValue_direct_setNeedsUpdate,Ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_array,Ge.prototype._setValue_array_setNeedsUpdate,Ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_arrayElement,Ge.prototype._setValue_arrayElement_setNeedsUpdate,Ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_fromArray,Ge.prototype._setValue_fromArray_setNeedsUpdate,Ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var jl=class{constructor(t,e,n=null,i=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=i;let r=e.tracks,o=r.length,a=new Array(o),c={endingStart:Ws,endingEnd:Ws};for(let l=0;l!==o;++l){let h=r[l].createInterpolant(null);a[l]=h,h.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=I0,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n){if(t.fadeOut(e),this.fadeIn(e),n){let i=this._clip.duration,r=t._clip.duration,o=r/i,a=i/r;t.warp(1,o,e),this.warp(a,1,e)}return this}crossFadeTo(t,e,n){return t.crossFadeFrom(this,e,n)}stopFading(){let t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){let i=this._mixer,r=i.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);let c=a.parameterPositions,l=a.sampleValues;return c[0]=r,c[1]=r+n,l[0]=t/o,l[1]=e/o,this}stopWarping(){let t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,i){if(!this.enabled){this._updateWeight(t);return}let r=this._startTime;if(r!==null){let c=(t-r)*n;c<0||n===0?e=0:(this._startTime=null,e=n*c)}e*=this._updateTimeScale(t);let o=this._updateTime(e),a=this._updateWeight(t);if(a>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case N0:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(o),l[h].accumulateAdditive(a);break;case nh:default:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(o),l[h].accumulate(i,a)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopWarping(),e===0?this.paused=!0:this.timeScale=e)}}return this._effectiveTimeScale=e,e}_updateTime(t){let e=this._clip.duration,n=this.loop,i=this.time+t,r=this._loopCount,o=n===z0;if(t===0)return r===-1?i:o&&(r&1)===1?e-i:i;if(n===Za){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(i>=e)i=e;else if(i<0)i=0;else{this.time=i;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(r===-1&&(t>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=e||i<0){let a=Math.floor(i/e);i-=e*a,r+=Math.abs(a);let c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=t>0?e:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(c===1){let l=t<0;this._setEndings(l,!l,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(r&1)===1)return e-i}return i}_setEndings(t,e,n){let i=this._interpolantSettings;n?(i.endingStart=Xs,i.endingEnd=Xs):(t?i.endingStart=this.zeroSlopeAtStart?Xs:Ws:i.endingStart=ha,e?i.endingEnd=this.zeroSlopeAtEnd?Xs:Ws:i.endingEnd=ha)}_scheduleFading(t,e,n){let i=this._mixer,r=i.time,o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,c=o.sampleValues;return a[0]=r,c[0]=e,a[1]=r+t,c[1]=n,this}},O1=new Float32Array(1),Xa=class extends Ai{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(t,e){let n=t._localRoot||this._root,i=t._clip.tracks,r=i.length,o=t._propertyBindings,a=t._interpolants,c=n.uuid,l=this._bindingsByRootAndName,h=l[c];h===void 0&&(h={},l[c]=h);for(let u=0;u!==r;++u){let f=i[u],d=f.name,p=h[d];if(p!==void 0)++p.referenceCount,o[u]=p;else{if(p=o[u],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,c,d));continue}let v=e&&e._propertyBindings[u].binding.parsedPath;p=new Zl(Ge.create(n,d,v),f.ValueTypeName,f.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,c,d),o[u]=p}a[u].resultBuffer=p.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){let n=(t._localRoot||this._root).uuid,i=t._clip.uuid,r=this._actionsByClip[i];this._bindAction(t,r&&r.knownActions[0]),this._addInactiveAction(t,i,n)}let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let r=e[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let r=e[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){let e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){let i=this._actions,r=this._actionsByClip,o=r[e];if(o===void 0)o={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,r[e]=o;else{let a=o.knownActions;t._byClipCacheIndex=a.length,a.push(t)}t._cacheIndex=i.length,i.push(t),o.actionByRoot[n]=t}_removeInactiveAction(t){let e=this._actions,n=e[e.length-1],i=t._cacheIndex;n._cacheIndex=i,e[i]=n,e.pop(),t._cacheIndex=null;let r=t._clip.uuid,o=this._actionsByClip,a=o[r],c=a.knownActions,l=c[c.length-1],h=t._byClipCacheIndex;l._byClipCacheIndex=h,c[h]=l,c.pop(),t._byClipCacheIndex=null;let u=a.actionByRoot,f=(t._localRoot||this._root).uuid;delete u[f],c.length===0&&delete o[r],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let r=e[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(t){let e=this._actions,n=t._cacheIndex,i=this._nActiveActions++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_takeBackAction(t){let e=this._actions,n=t._cacheIndex,i=--this._nActiveActions,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_addInactiveBinding(t,e,n){let i=this._bindingsByRootAndName,r=this._bindings,o=i[e];o===void 0&&(o={},i[e]=o),o[n]=t,t._cacheIndex=r.length,r.push(t)}_removeInactiveBinding(t){let e=this._bindings,n=t.binding,i=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[i],c=e[e.length-1],l=t._cacheIndex;c._cacheIndex=l,e[l]=c,e.pop(),delete a[r],Object.keys(a).length===0&&delete o[i]}_lendBinding(t){let e=this._bindings,n=t._cacheIndex,i=this._nActiveBindings++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_takeBackBinding(t){let e=this._bindings,n=t._cacheIndex,i=--this._nActiveBindings,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_lendControlInterpolant(){let t=this._controlInterpolants,e=this._nActiveControlInterpolants++,n=t[e];return n===void 0&&(n=new Ba(new Float32Array(2),new Float32Array(2),1,O1),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){let e=this._controlInterpolants,n=t.__cacheIndex,i=--this._nActiveControlInterpolants,r=e[i];t.__cacheIndex=i,e[i]=t,r.__cacheIndex=n,e[n]=r}clipAction(t,e,n){let i=e||this._root,r=i.uuid,o=typeof t=="string"?hr.findByName(i,t):t,a=o!==null?o.uuid:t,c=this._actionsByClip[a],l=null;if(n===void 0&&(o!==null?n=o.blendMode:n=nh),c!==void 0){let u=c.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;l=c.knownActions[0],o===null&&(o=l._clip)}if(o===null)return null;let h=new jl(this,o,e,n);return this._bindAction(h,l),this._addInactiveAction(h,a,r),h}existingAction(t,e){let n=e||this._root,i=n.uuid,r=typeof t=="string"?hr.findByName(n,t):t,o=r?r.uuid:t,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){let t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;let e=this._actions,n=this._nActiveActions,i=this.time+=t,r=Math.sign(t),o=this._accuIndex^=1;for(let l=0;l!==n;++l)e[l]._update(i,t,r,o);let a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(o);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){let e=this._actions,n=t.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){let o=r.knownActions;for(let a=0,c=o.length;a!==c;++a){let l=o[a];this._deactivateAction(l);let h=l._cacheIndex,u=e[e.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,u._cacheIndex=h,e[h]=u,e.pop(),this._removeInactiveBindingsForAction(l)}delete i[n]}}uncacheRoot(t){let e=t.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,c=a[e];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}let i=this._bindingsByRootAndName,r=i[e];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(t,e){let n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Jl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Jl);var mo=Vp(Pd(),1);var he=(s,t,e)=>s<t?t:s>e?e:s,we=(s,t,e)=>s+(t-s)*e,mh=s=>s*s*(3-2*s),oi=s=>{for(;s>Math.PI;)s-=Math.PI*2;for(;s<-Math.PI;)s+=Math.PI*2;return s};function yn(s){return s=s^61^s>>>16,s=s+(s<<3)|0,s=s^s>>>4,s=Math.imul(s,668265261),s=s^s>>>15,(s>>>0)/4294967296}var ph=12345,_e=()=>(ph=ph*1664525+1013904223>>>0,ph/4294967296),gn=s=>s[_e()*s.length|0];function Li(s,t,e,n,i,r,o){let a=i-e,c=r-n,l=a*a+c*c||1e-9,h=((s-e)*a+(t-n)*c)/l;return h=h<0?0:h>1?1:h,o.x=e+a*h,o.z=n+c*h,o.t=h,o}function fo(s,t,e){let n=!1;for(let i=0,r=e.length-1;i<e.length;r=i++){let o=e[i][0],a=e[i][1],c=e[r][0],l=e[r][1];a>t!=l>t&&s<(c-o)*(t-a)/(l-a)+o&&(n=!n)}return n}var Ld=`
      vec3 hdSky(vec3 d, vec3 sun, float night){
        float y = max(d.y, 0.0);
        float se = sun.y;
        vec3 dayTop = vec3(0.16,0.36,0.82), dayHor = vec3(0.66,0.80,0.98);
        vec3 setTop = vec3(0.17,0.20,0.46), setHor = vec3(1.25,0.58,0.26);
        vec3 nTop = vec3(0.004,0.007,0.022), nHor = vec3(0.028,0.036,0.07);
        float sunset = smoothstep(0.35, 0.02, se) * smoothstep(-0.2, 0.02, se);
        vec3 top = mix(mix(dayTop, setTop, sunset), nTop, night);
        vec3 hor = mix(mix(dayHor, setHor, sunset), nHor, night);
        vec3 c = mix(hor, top, pow(y, 0.5));
        float sd = max(dot(d, normalize(sun)), 0.0);
        c += vec3(1.0,0.55,0.25) * pow(sd, 8.0) * 0.6 * sunset;
        c += vec3(1.0,0.9,0.75) * pow(sd, 40.0) * 0.25 * (1.0-night);
        return c;
      }`,Id=`
          // staggered stone pattern: returns 0 in the joints, 1 on the stone; id = per-stone random
          float hdSetts(vec2 p, vec2 size, float joint, float aa, out float id){
            vec2 q = p / size; q.x += 0.5 * floor(q.y);
            vec2 c = floor(q); id = h21(c);
            vec2 f = fract(q); vec2 e = min(f, 1.0 - f) * size;
            return smoothstep(joint - aa, joint + aa, min(e.x, e.y));
          }`,gh=`{
          vec3 gm = texture2D(uGMask, vWP.xz / uWorld).rgb;
          float dist = length(vViewPosition);
          float det = 1.0 - smoothstep(22.0, 70.0, dist);      // fine detail fades with distance
          float aa = clamp(dist * 0.0016, 0.004, 0.2);
          float road = smoothstep(0.44, 0.56, gm.r);
          float kerb = smoothstep(0.16, 0.30, gm.r) * (1.0 - smoothstep(0.40, 0.48, gm.r));
          float grass = smoothstep(0.42, 0.58, gm.g) * (1.0 - road);
          float sett = smoothstep(0.42, 0.58, gm.b);
          float slope = 1.0 - smoothstep(0.80, 0.94, vWN.y);
          float nL = vnoise(vWP.xz * 0.11), nM = vnoise(vWP.xz * 0.9 + 3.0), nS = vnoise(vWP.xz * 9.0), nX = vnoise(vWP.xz * 38.0);

          // 1) asphalt
          vec3 asph = vec3(0.060, 0.062, 0.068) * (0.80 + 0.30 * nL + 0.14 * nM);
          asph *= 1.0 + det * (0.35 * (nX - 0.5) + 0.12 * (nS - 0.5));
          float patch_ = smoothstep(0.62, 0.66, vnoise(vWP.xz * 0.23 + 11.0));
          asph *= mix(1.0, 0.78, patch_ * 0.6);                       // repaired patches
          // tyre-polished wheel tracks are a touch lighter, oil stains darker
          asph *= 1.0 - 0.18 * smoothstep(0.72, 0.9, vnoise(vWP.xz * 1.9 + 23.0)) * det;

          // 2) cobbled carriageway (dark granite setts)
          float id1; float s1 = hdSetts(vWP.xz, vec2(0.20, 0.14), 0.012, aa, id1);
          vec3 cob = mix(vec3(0.115, 0.108, 0.100), vec3(0.21, 0.20, 0.185), id1) * (0.86 + 0.25 * nM);
          cob *= mix(1.0, mix(0.42, 1.0, s1), det);

          // 3) pedestrian-zone setts (lighter, bigger, warm) + slab bands
          float id2; float s2 = hdSetts(vWP.xz * mat2(0.94, -0.34, 0.34, 0.94), vec2(0.32, 0.20), 0.014, aa, id2);
          vec3 ped = mix(vec3(0.30, 0.275, 0.235), vec3(0.47, 0.44, 0.385), id2) * (0.88 + 0.22 * nM);
          ped = mix(ped, ped.ggg * vec3(1.02, 1.0, 0.97), 0.35 * step(0.7, id2));
          ped *= mix(1.0, mix(0.50, 1.0, s2), det);

          // 4) pavements / courtyards: concrete pavers
          float id3; float s3 = hdSetts(vWP.xz, vec2(0.40, 0.20), 0.008, aa, id3);
          vec3 pav = vec3(0.27, 0.255, 0.232) * (0.86 + 0.2 * id3) * (0.86 + 0.2 * nM + 0.14 * nL);
          pav *= mix(1.0, mix(0.62, 1.0, s3), det);
          vec3 dirt = mix(vec3(0.20, 0.165, 0.115), vec3(0.16, 0.20, 0.085), nM) * (0.8 + 0.4 * nS);
          pav = mix(pav, dirt, slope);

          // 5) grass
          vec3 gr = mix(vec3(0.060, 0.125, 0.030), vec3(0.135, 0.215, 0.050), nM * 0.6 + nL * 0.4);
          gr *= 0.80 + det * 0.45 * nX + 0.15 * nS;
          gr = mix(gr, vec3(0.20, 0.19, 0.08), 0.25 * smoothstep(0.55, 0.9, vnoise(vWP.xz * 0.05 + 9.0)));

          vec3 base = mix(pav, ped, sett);
          vec3 roadC = mix(asph, cob, sett);
          vec3 col = mix(base, gr, grass);
          col = mix(col, vec3(0.42, 0.41, 0.39) * (0.9 + 0.2 * nS), kerb * (1.0 - grass * 0.5)); // granite kerb
          col = mix(col, roadC, road);
          // gutter: slightly darker strip along the kerb on the road side
          col *= 1.0 - 0.22 * smoothstep(0.50, 0.62, gm.r) * (1.0 - smoothstep(0.80, 0.97, gm.r));
          // reliéf: kocky a dlaždice vystupujú, škáry sú zapustené (bump mapping, svetlo ich obkreslí)
          float relief = det * (road * sett * pow(s1, 0.6) * 0.035 + (1.0 - road) * (1.0 - grass) * (sett * pow(s2, 0.6) * 0.03 + (1.0 - sett) * s3 * 0.012) + road * (1.0 - sett) * (nX - 0.5) * 0.004);
          vec2 dH = vec2(dFdx(relief), dFdy(relief)) * 18.0;
          vec3 sp_ = -vViewPosition, sX = dFdx(sp_), sY = dFdy(sp_);
          vec3 R1 = cross(sY, normal), R2 = cross(normal, sX);
          float fD = dot(sX, R1);
          normal = normalize(abs(fD) * normal - sign(fD) * (dH.x * R1 + dH.y * R2));
          diffuseColor.rgb = col;
          vec3 lamp = lampAt(vWP);
          totalEmissiveRadiance += diffuseColor.rgb * lamp * uNight * 1.6;
        }`,zd=`
          float hdWave(vec2 p){
            float t = uTime;
            return vnoise(p * vec2(0.35, 0.9) + vec2(t * 0.55, t * 0.12)) * 0.6
                 + vnoise(p * vec2(1.3, 2.4) + vec2(-t * 0.8, t * 0.35)) * 0.3
                 + vnoise(p * 5.5 + vec2(t * 1.3, -t * 0.9)) * 0.1;
          }`,xh=`{
          vec2 p = vWP.xz;
          float dist = length(cameraPosition - vWP);
          float amp = (1.0 - smoothstep(25.0, 260.0, dist)) / (1.0 + 6.0 * fwidth(p.x) + 6.0 * fwidth(p.y));
          float e = 0.35;
          float h0 = hdWave(p), hx = hdWave(p + vec2(e, 0.0)), hz = hdWave(p + vec2(0.0, e));
          vec3 wn = normalize(vec3((h0 - hx) * 1.1 * amp, 1.0, (h0 - hz) * 1.1 * amp));
          vec3 V = normalize(cameraPosition - vWP);
          vec3 R = reflect(-V, wn); R.y = abs(R.y);
          float fres = 0.04 + 0.96 * pow(1.0 - max(dot(V, wn), 0.0), 5.0);
          vec3 deep = mix(vec3(0.030, 0.062, 0.050), vec3(0.055, 0.085, 0.060), h0);   // Danube: grey-green
          vec3 sky = hdSky(R, uSun, uNight);
          float glint = pow(max(dot(R, normalize(uSun)), 0.0), 220.0) * (1.0 - uNight) * step(0.0, uSun.y);
          diffuseColor.rgb = deep * (1.0 - fres);
          totalEmissiveRadiance += sky * fres * 0.9 + vec3(1.0, 0.85, 0.6) * glint * 6.0;
          // city lights dancing on the river at night
          totalEmissiveRadiance += vec3(1.0, 0.68, 0.34) * uNight * smoothstep(0.62, 0.9, hdWave(p * 0.7 + 9.0)) * 0.10;
        }`,Nd=`varying vec3 vF; varying vec4 vD;
          float hdBox(vec2 p, vec2 lo, vec2 hi, vec2 aa){
            vec2 a = smoothstep(lo - aa, lo + aa, p), b = 1.0 - smoothstep(hi - aa, hi + aa, p);
            return a.x * a.y * b.x * b.y;
          }
          float hdBand(float y, float lo, float hi, float aa){ return smoothstep(lo - aa, lo + aa, y) * (1.0 - smoothstep(hi - aa, hi + aa, y)); }`,vh=`{
          float floorH = floor(vD.x * 64.0 + 0.5) / 64.0, kid = floor(vD.y + 0.5), seed = floor(vD.z * 4096.0 + 0.5) / 4096.0, topH = floor(vD.w * 16.0 + 0.5) / 16.0;
          float bw = max(vF.z, 0.6);
          float hasBays = step(0.0, vF.x);
          float colI = floor(vF.x), wx = fract(vF.x);
          float fl = vF.y / floorH, fi = floor(fl), fy = fract(fl);
          vec2 q = vec2((wx - 0.5) * bw, fy * floorH);          // metres inside this bay / this floor
          vec2 aa = vec2(fwidth(vF.x) * bw, fwidth(vF.y)) * 0.7 + 0.003;
          float far = smoothstep(0.10, 0.60, max(aa.x, aa.y));    // 1 = far away, drop the tiny detail
          float rnd = h21(vec2(colI * 1.7 + seed * 13.0, fi * 3.1 + seed * 7.0));
          float rnd2 = h21(vec2(colI * 5.3 + seed * 3.0, fi * 1.3 + 2.0));
          float rndB = h21(vec2(colI + seed * 31.0, 5.0 + seed * 3.0));
          float nFloors = max(1.0, floor((topH - 0.7) / floorH));
          float above = step(0.0, vF.y);
          float isGround = step(fi, 0.5) * above;
          float body = above * step(fi, nFloors - 0.5) * hasBays;
          bool old = kid < 0.5, modern = kid > 0.5 && kid < 1.5, util = kid > 1.5 && kid < 2.5, church = kid > 2.5 && kid < 3.5, palace = kid > 3.5 && kid < 4.5;

          // ── plaster
          vec3 wall = diffuseColor.rgb;
          float pn = fbm(vec2(vF.x * bw * 0.3 + seed * 50.0, vF.y * 0.3));
          wall *= 0.88 + 0.22 * pn;
          wall *= 1.0 - 0.07 * vnoise(vec2(vF.x * bw * 2.6 + seed * 9.0, vF.y * 0.10)) * (1.0 - far);
          wall *= mix(0.78, 1.0, smoothstep(-0.2, 2.4, vF.y));                                  // street grime
          vec3 trim = mix(wall * 1.18 + 0.05, vec3(0.74, 0.72, 0.66), 0.4);
          vec3 col = wall;
          float glass = 0.0, lit = 0.0, shopGlass = 0.0;
          vec3 frameC = mix(vec3(0.82, 0.80, 0.74), vec3(0.16, 0.11, 0.08), step(0.62, fract(seed * 7.7)));

          if (old || palace) {
            float ww = min(palace ? 1.30 : 1.12, bw * 0.44), wh = clamp(floorH * 0.56, 1.25, palace ? 2.6 : 2.2);
            float y0 = floorH * 0.27;
            float gType = isGround * (old ? 1.0 : 0.0);
            float isDoor = isGround * step(rndB, 0.15);
            float isShop = gType * step(0.15, rndB) * step(rndB, 0.15 + 0.6 * step(fract(seed * 3.3), 0.7));
            float isWin = body * (1.0 - isDoor) * (1.0 - isShop);
            // rusticated ground floor of palaces
            if (palace) col *= 1.0 - 0.16 * isGround * (1.0 - hdBand(fract(vF.y / 0.46), 0.10, 0.90, aa.y / 0.46)) * (1.0 - far);
            // string course at every floor line + cornice under the roof
            float course = above * step(0.5, fi) * step(fi, nFloors + 0.5) * (1.0 - hdBand(q.y, 0.10, floorH - 0.03, aa.y));
            col = mix(col, trim, course * 0.9);
            col *= 1.0 - 0.22 * above * step(0.5, fi + 1.0) * hdBand(q.y, floorH - 0.16, floorH - 0.03, aa.y) * step(fi, nFloors - 0.5);
            // pilaster strips on some houses
            float pil = step(0.55, fract(seed * 5.7)) * body * (1.0 - hdBand(wx, 0.045, 0.955, aa.x / bw));
            col = mix(col, trim, pil * 0.7);
            // normal window
            vec2 wlo = vec2(-ww * 0.5, y0), whi = vec2(ww * 0.5, y0 + wh);
            float sur = hdBox(q, wlo - vec2(0.14, 0.0), whi + vec2(0.14, 0.14), aa);
            float lintel = hdBox(q, vec2(-ww * 0.5 - 0.24, y0 + wh + 0.14), vec2(ww * 0.5 + 0.24, y0 + wh + (palace ? 0.36 : 0.26)), aa) * step(0.35, fract(seed * 9.1) + (palace ? 1.0 : 0.0));
            float sill = hdBox(q, vec2(-ww * 0.5 - 0.20, y0 - 0.11), vec2(ww * 0.5 + 0.20, y0), aa);
            float under = hdBox(q, vec2(-ww * 0.5 - 0.20, y0 - 0.30), vec2(ww * 0.5 + 0.20, y0 - 0.11), aa);
            float hole = hdBox(q, wlo, whi, aa);
            float pane = hdBox(q, wlo + 0.07, whi - 0.07, aa);
            float bars = max(1.0 - hdBand(abs(q.x), 0.03, 9.0, aa.x), hdBand(q.y, y0 + wh * 0.68 - 0.03, y0 + wh * 0.68 + 0.03, aa.y));
            col = mix(col, trim, max(sur, max(lintel, sill)) * isWin);
            col *= 1.0 - 0.18 * under * isWin * (1.0 - far);
            col = mix(col, frameC, hole * isWin);
            float g1 = pane * (1.0 - bars * (1.0 - far)) * isWin;
            float recess = mix(0.5, 1.0, smoothstep(0.0, 0.22, (y0 + wh) - q.y)) ;
            col *= mix(1.0, recess, hole * isWin);
            glass = g1; lit = g1 * step(0.56, rnd);
            // door
            float dw = 0.62, dh = min(floorH - 0.55, 2.45);
            float dsur = hdBox(q, vec2(-dw - 0.16, -1.0), vec2(dw + 0.16, dh + 0.16), aa) * isDoor;
            float door = hdBox(q, vec2(-dw, -1.0), vec2(dw, dh), aa) * isDoor;
            vec3 doorC = mix(vec3(0.09, 0.055, 0.03), mix(vec3(0.04, 0.10, 0.07), vec3(0.05, 0.07, 0.14), step(0.5, rnd2)), step(0.5, rndB * 6.6));
            float panel = hdBox(vec2(abs(q.x), fract(q.y / 1.15) * 1.15), vec2(0.10, 0.12), vec2(dw - 0.08, 1.03), aa);
            col = mix(col, trim, dsur);
            col = mix(col, doorC * (0.75 + 0.5 * panel * (1.0 - far)), door);
            col *= mix(1.0, mix(0.55, 1.0, smoothstep(0.0, 0.3, dh - q.y)), door);
            // shop front: big pane, dark frame, coloured sign band
            float sTop = min(floorH - 0.85, 2.95), sw = bw * 0.41;
            float sFrame = hdBox(q, vec2(-sw - 0.08, 0.42), vec2(sw + 0.08, sTop + 0.08), aa) * isShop;
            float sPane = hdBox(q, vec2(-sw, 0.50), vec2(sw, sTop), aa) * isShop;
            float sMull = 1.0 - hdBand(abs(q.x), 0.025, 9.0, aa.x) * step(0.5, rnd2);
            float sign = hdBox(q, vec2(-sw - 0.08, sTop + 0.16), vec2(sw + 0.08, sTop + 0.58), aa) * isShop;
            vec3 signC = 0.5 + 0.5 * cos(6.2831 * (rndB * 7.0 + vec3(0.0, 0.33, 0.67)));
            signC = mix(vec3(0.05), signC * 0.55, step(0.35, rnd2));
            col = mix(col, vec3(0.045, 0.045, 0.05), sFrame);
            col = mix(col, signC, sign);
            // lettering hint on the sign
            col = mix(col, vec3(0.85), sign * step(0.62, vnoise(vec2(q.x * 9.0 + rndB * 40.0, 3.0))) * hdBand(q.y, sTop + 0.27, sTop + 0.47, aa.y) * (1.0 - far) * 0.8);
            shopGlass = sPane * sMull;
            col *= mix(1.0, mix(0.6, 1.0, smoothstep(0.0, 0.35, sTop - q.y)), sPane);
            glass = max(glass, shopGlass);
          } else if (modern) {
            float gl0 = isGround > 0.5 ? 0.25 : 0.90, gl1 = floorH - 0.55;
            float ribbon = hdBand(q.y, gl0, gl1, aa.y) * body;
            float mull = hdBand(abs(fract(wx * 2.0) - 0.5) * bw * 0.5, 0.035, 9.0, aa.x);
            float spJoint = hdBand(abs(fract(wx * 2.0) - 0.5) * bw * 0.5, 0.012, 9.0, aa.x);
            col = mix(col * (0.9 + 0.1 * spJoint), vec3(0.05, 0.055, 0.06), ribbon * (1.0 - mull));
            glass = ribbon * mull; lit = glass * step(0.42, rnd) * (1.0 - isGround);
            shopGlass = glass * isGround;
          } else if (util) {
            float on = step(0.5, h21(vec2(colI, fi + seed * 91.0)));
            float hole = hdBox(q, vec2(-0.5, floorH * 0.42), vec2(0.5, floorH * 0.42 + 1.05), aa) * body * on * (1.0 - isGround * step(rndB, 0.3));
            float pane = hdBox(q, vec2(-0.44, floorH * 0.42 + 0.06), vec2(0.44, floorH * 0.42 + 0.99), aa) * body * on;
            col = mix(col, vec3(0.55, 0.55, 0.53), hole);
            glass = pane * hole; lit = glass * step(0.7, rnd);
            float gar = hdBox(q, vec2(-1.25, -1.0), vec2(1.25, 2.35), aa) * isGround * step(rndB, 0.3) * hasBays;
            col = mix(col, vec3(0.30, 0.31, 0.33) * (0.8 + 0.2 * step(0.5, fract(q.y / 0.22))), gar);
            glass *= 1.0 - gar;
          } else if (church) {
            // tall arched windows, no floor lines
            float wTop = min(topH - 2.6, 10.5), wBot = 3.2, hw = min(0.62, bw * 0.16);
            vec2 p2 = vec2((wx - 0.5) * bw, vF.y);
            float arch = 1.0 - smoothstep(hw - aa.x, hw + aa.x, length(vec2(p2.x, max(p2.y - (wTop - hw), 0.0))));
            float lancet = arch * step(wBot, p2.y) * step(6.5, topH) * hasBays * above;
            float archS = 1.0 - smoothstep(hw + 0.16 - aa.x, hw + 0.16 + aa.x, length(vec2(p2.x, max(p2.y - (wTop - hw), 0.0))));
            col = mix(col, trim, archS * step(wBot - 0.16, p2.y) * step(6.5, topH) * hasBays * above);
            float lead = max(1.0 - hdBand(abs(p2.x), 0.025, 9.0, aa.x), 1.0 - hdBand(fract(p2.y / 0.9), 0.05, 0.95, aa.y / 0.9));
            col = mix(col, vec3(0.06, 0.06, 0.07), lancet);
            glass = lancet * (1.0 - lead * (1.0 - far)); lit = glass * 0.5;
            // stone base + buttress hint
            col *= 1.0 - 0.10 * (1.0 - hdBand(wx, 0.04, 0.96, aa.x / bw)) * hasBays;
          }
          // plinth and roof cornice for everything
          col *= mix(0.70, 1.0, smoothstep(0.55, 0.62, vF.y) + (1.0 - above));
          float corn = hdBand(vF.y, topH - 0.50, topH + 1.0, aa.y);
          col = mix(col, trim * 1.03, corn * (kid < 4.5 ? 1.0 : 0.0));
          col *= 1.0 - 0.28 * hdBand(vF.y, topH - 0.72, topH - 0.50, aa.y);

          // ── glass: dark room behind + reflection of the sky
          vec3 V = normalize(cameraPosition - vWP);
          vec3 N = normalize(vWN); N *= sign(dot(N, V) + 1e-4);
          vec3 R = reflect(-V, N);
          R.y = abs(R.y) * 0.85 + 0.06 + (rnd - 0.5) * 0.10; R.xz += (vec2(rnd2, rndB) - 0.5) * 0.14;
          float fres = 0.10 + 0.90 * pow(1.0 - max(dot(V, N), 0.0), 3.0);
          vec3 refl = hdSky(normalize(R), uSun, uNight);
          float curtain = step(0.45, rnd2) * (1.0 - shopGlass) * smoothstep(0.25, 0.0, abs(fract(q.x * 1.7 + rnd) - 0.5) - 0.18 - 0.2 * rnd);
          vec3 inside = mix(vec3(0.020, 0.024, 0.030), vec3(0.50, 0.47, 0.40), curtain * 0.55);
          inside = mix(inside, vec3(0.10, 0.085, 0.07) * (0.6 + 0.8 * vnoise(q * vec2(3.0, 1.5) + rndB * 20.0)), shopGlass * 0.8);  // goods in the shop window
          col = mix(col, inside, glass);
          diffuseColor.rgb = col;
          totalEmissiveRadiance += refl * fres * glass * (modern ? 0.85 : 0.6);
          float glint = pow(max(dot(normalize(reflect(-V, N)), normalize(uSun)), 0.0), 90.0) * (1.0 - uNight);
          totalEmissiveRadiance += vec3(1.0, 0.9, 0.7) * glint * glass * 2.5;

          // ── night: lit rooms and shop windows
          vec3 wl = mix(vec3(1.0, 0.70, 0.36), vec3(0.80, 0.88, 1.0), step(0.86, rnd2));
          float roomVar = 0.55 + 0.45 * vnoise(q * 1.6 + rnd * 30.0) + 0.25 * curtain;
          totalEmissiveRadiance += wl * lit * roomVar * 1.05 * uNight;
          totalEmissiveRadiance += vec3(1.0, 0.86, 0.66) * shopGlass * step(0.22, rnd2) * (0.5 + 0.7 * vnoise(q * vec2(2.5, 1.2) + rndB * 20.0)) * 1.25 * uNight;
          vec3 lamp = lampAt(vWP);
          totalEmissiveRadiance += diffuseColor.rgb * lamp * uNight * 1.3 * (1.0 - smoothstep(2.0, 9.0, vF.y));
        
          // ── kontaktný tieň pri päte steny a svetlo odrazené od rozsvietenej ulice (lacná náhrada globálneho osvetlenia)
          float aoG = mix(0.58, 1.0, smoothstep(0.0, 1.5, vF.y));
          diffuseColor.rgb *= aoG;
          float sunUp = clamp(uSun.y * 2.2, 0.0, 1.0) * (1.0 - uNight);
          totalEmissiveRadiance += diffuseColor.rgb * vec3(0.34, 0.30, 0.23) * sunUp * exp(-vF.y / 7.0) * 0.5;
        }`,Dd=`{
          vec3 fn = normalize(cross(dFdx(vWP), dFdy(vWP))); if (fn.y < 0.0) fn = -fn;
          float steep = sqrt(max(1.0 - fn.y * fn.y, 0.0));
          float dist = length(vViewPosition);
          float det = 1.0 - smoothstep(35.0, 130.0, dist);
          diffuseColor.rgb *= 0.86 + 0.26 * vnoise(vWP.xz * 0.22) ;
          if (steep > 0.14) {
            vec2 hd = normalize(vec2(-fn.z, fn.x) + 1e-5);
            float u = dot(vWP.xz, hd), v = vWP.y / max(steep, 0.25);
            float row = v / 0.36, ri = floor(row), rf = fract(row);
            float cc = u / 0.26 + 0.5 * mod(ri, 2.0), cf = fract(cc);
            float id = h21(vec2(floor(cc), ri));
            float sh = mix(0.62, 1.0, smoothstep(0.0, 0.30, rf)) * mix(0.86, 1.0, smoothstep(0.0, 0.14, cf) * (1.0 - smoothstep(0.86, 1.0, cf)));
            diffuseColor.rgb *= mix(0.86, sh * (0.84 + 0.32 * id), det);
            diffuseColor.rgb *= 1.0 - 0.25 * smoothstep(0.75, 1.0, vnoise(vWP.xz * 0.6 + 5.0));   // moss / soot
          } else {
            float seam = smoothstep(0.0, 0.03, abs(fract(vWP.x * 0.5 + vWP.z * 0.13) - 0.5));
            diffuseColor.rgb *= (0.82 + 0.3 * vnoise(vWP.xz * 2.5)) * mix(1.0, mix(0.8, 1.0, seam), det);
          }
        }`,Ud=`varying vec3 vD; uniform vec3 uSun; uniform float uNight; uniform float uTime;
      float h(vec3 p){ return fract(sin(dot(p, vec3(12.9898,78.233,45.164)))*43758.5453); }
      float h2(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
      float n2(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
        return mix(mix(h2(i),h2(i+vec2(1,0)),f.x), mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x), f.y); }
      void main(){
        vec3 d = normalize(vD); float y = max(d.y, 0.0);
        float se = uSun.y;
        vec3 dayTop = vec3(0.22,0.42,0.85), dayHor = vec3(0.75,0.85,1.0);
        vec3 setTop = vec3(0.18,0.2,0.45), setHor = vec3(1.25,0.55,0.22);
        vec3 nTop = vec3(0.004,0.008,0.025), nHor = vec3(0.03,0.04,0.08);
        float sunset = smoothstep(0.35, 0.02, se) * smoothstep(-0.2, 0.02, se);
        vec3 top = mix(mix(dayTop, setTop, sunset), nTop, uNight);
        vec3 hor = mix(mix(dayHor, setHor, sunset), nHor, uNight);
        vec3 c = mix(hor, top, pow(y, 0.42));
        float sd = max(dot(d, normalize(uSun)), 0.0);
        c += vec3(1.6,1.0,0.6) * pow(sd, 400.0) * 6.0 * (1.0-uNight);
        c += vec3(1.0,0.55,0.25) * pow(sd, 8.0) * 0.6 * sunset;
        // clouds: a flat layer high above, lit by the sun, thinning out towards the horizon
        if (d.y > 0.015) {
          vec2 cp = d.xz / (d.y + 0.16) * 1.35 + vec2(uTime * 0.006, uTime * 0.0025);
          float cn = n2(cp) * 0.5 + n2(cp * 2.1 + 3.7) * 0.27 + n2(cp * 4.3 + 9.1) * 0.15 + n2(cp * 8.7 + 1.3) * 0.08;
          float cov = smoothstep(0.50, 0.78, cn) * smoothstep(0.015, 0.16, d.y);
          float thick = smoothstep(0.55, 0.95, cn);
          vec3 cDay = mix(vec3(1.0, 0.99, 0.97), vec3(0.62, 0.66, 0.74), thick * 0.75);
          vec3 cSet = mix(vec3(1.25, 0.72, 0.45), vec3(0.38, 0.30, 0.40), thick * 0.8) * (0.6 + 0.6 * pow(sd, 3.0));
          vec3 cNight = vec3(0.035, 0.04, 0.06);
          vec3 cc = mix(mix(cDay, cSet, sunset), cNight, uNight);
          c = mix(c, cc, cov * 0.92);
        }
        // stars
        vec3 sp = floor(d*220.0);
        float st = step(0.9965, h(sp)) * uNight * smoothstep(0.05, 0.3, d.y);
        c += vec3(st) * (0.6 + 0.4*sin(uTime*3.0 + h(sp)*40.0));
        // city glow at horizon at night
        c += vec3(0.45,0.25,0.12) * uNight * pow(1.0 - y, 8.0) * 0.5;
        gl_FragColor = vec4(c, 0.0);
      }`;var Fe={uNight:{value:0},uTime:{value:0},uLamp:{value:null},uLampRect:{value:new Le(0,0,1,0)},uFar:{value:null},uWorld:{value:new wt(1,1)},uSun:{value:new k(0,1,0)}},mi=class{constructor(t){this.cell=t,this.m=new Map,this.stamp=0}add(t,e,n,i,r,o){let a=this.cell,c=Math.floor(Math.min(e,i)/a),l=Math.floor(Math.max(e,i)/a),h=Math.floor(Math.min(n,r)/a),u=Math.floor(Math.max(n,r)/a);for(let f=h;f<=u;f++)for(let d=c;d<=l;d++){let p=f*8192+d,v=this.m.get(p);v||this.m.set(p,v=[]),v.push(t),o&&o.add(p)}}query(t,e,n,i){i.length=0;let r=this.cell,o=++this.stamp,a=Math.floor((t-n)/r),c=Math.floor((t+n)/r),l=Math.floor((e-n)/r),h=Math.floor((e+n)/r);for(let u=l;u<=h;u++)for(let f=a;f<=c;f++){let d=this.m.get(u*8192+f);if(d)for(let p=0;p<d.length;p++){let v=d[p];v._st!==o&&(v._st=o,i.push(v))}}return i}removeTag(t,e){for(let n of e){let i=this.m.get(n);if(!i)continue;let r=i.filter(o=>o.tag!==t);r.length?this.m.set(n,r):this.m.delete(n)}}};function ai(s,t="",e="",n=""){s.uniforms.uNight=Fe.uNight,s.uniforms.uTime=Fe.uTime,s.uniforms.uLamp=Fe.uLamp,s.uniforms.uLampRect=Fe.uLampRect,s.uniforms.uFar=Fe.uFar,s.uniforms.uWorld=Fe.uWorld,s.uniforms.uSun=Fe.uSun,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;
varying vec3 vWN;
`+t.split("//MAIN")[0]).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
      vec4 wpp = vec4(transformed, 1.0);
      vec3 wnn = objectNormal;
      #ifdef USE_INSTANCING
      wpp = instanceMatrix * wpp;
      wnn = mat3(instanceMatrix) * wnn;
      #endif
      vWP = (modelMatrix * wpp).xyz;
      vWN = normalize(mat3(modelMatrix) * wnn);
      ${t.split("//MAIN")[1]||""}`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
      varying vec3 vWP;
      varying vec3 vWN;
      uniform float uNight; uniform float uTime; uniform sampler2D uLamp; uniform vec4 uLampRect; uniform sampler2D uFar; uniform vec2 uWorld; uniform vec3 uSun;
      float h21(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
      float vnoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
        return mix(mix(h21(i),h21(i+vec2(1,0)),f.x), mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x), f.y); }
      vec3 lampAt(vec3 wp){ vec2 uv = (wp.xz - uLampRect.xy)/uLampRect.z; vec2 e = min(uv, 1.0-uv);
        float f = clamp(min(e.x, e.y)*10.0, 0.0, 1.0); return texture2D(uLamp, clamp(uv, 0.0, 1.0)).rgb * f; }
      float fbm(vec2 p){ return vnoise(p)*0.5 + vnoise(p*2.03+7.1)*0.3 + vnoise(p*4.1+3.7)*0.2; }
      ${Ld}
      ${e}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+n)}var Fd=["#e9dcb8","#e8cf9a","#f0e6d0","#d9b99a","#e6c3a8","#cfd6c4","#e2d3a0","#f2ead8","#c9b79a","#ddc6c0","#e8d8b0","#d7c7a4","#bfc9c9","#efd9b8"],kd=["#b8bcc0","#9aa4ac","#c8c4bc","#a9b3b5","#d0ccc4"],Od=["#f1ead8","#ece0c2","#e9d6a8","#f4f1ea","#dfd3bd","#e6c9a0","#d9dccf","#efe2cf","#e0b58f","#cfd3d6"],Bd=["#c9c4b8","#bdb7aa","#d4cdbd","#b3b6b4","#cbbfa8","#c2c7c4"],Hd=["#9a4a32","#a85a3a","#8a3e2c","#7d4434","#b0603f","#94503a","#53565c","#5c5450"],e_={old:0,modern:1,util:2,church:3,castle:4,roof:5,ruin:2,panel:6,house:7,block:8,clad:9,glass:10,mall:11},n_=[{n:"Grand Hotel River Park",k:"glass",c:"#dcd5c6",rc:"#6c6f72"},{box:[585,1500,1060,1665],only:"modern",k:"glass",c:"#eceeec",rc:"#6c6f72"},{n:"Nivy Tower",k:"glass",c:"#a9b8bf",rc:"#cfcfca"},{n:"Nivy",k:"mall",c:"#e2d9c6",rc:"#5d7f45"},{box:[3480,1748,3510,1776],only:"modern",k:"glass",c:"#f5f5f1",rc:"#d6d6d2"}],yh=0;function Gd(s,t){if(s._st)return;s._st=1;let e=0,n=0;for(let i of t)e+=i[0],n+=i[1];e/=t.length,n/=t.length,n-=yh;for(let i of n_)if(!(i.n?s.n!==i.n:!(e>=i.box[0]&&n>=i.box[1]&&e<=i.box[2]&&n<=i.box[3]&&(!i.only||s.k===i.only)))){s.k=i.k,s.c=i.c,s.rc=i.rc,s.r=0,s.s="f";return}}function i_(){let t=document.createElement("canvas");t.width=t.height=256;let e=t.getContext("2d"),n=9,i=()=>(n=n*16807%2147483647)/2147483647;for(let o=0;o<300;o++){let a=i()*6.283,c=Math.pow(i(),.6)*256*.43,l=256/2+Math.cos(a)*c,h=256/2+Math.sin(a)*c*.92,u=13+i()*14,f=a+(i()-.5)*1.6,d=.7+i()*.4-c/256*.25;e.save(),e.translate(l,h),e.rotate(f),e.fillStyle=`rgb(${Math.round(190*d)},${Math.round(235*d)},${Math.round(150*d)})`,e.beginPath(),e.ellipse(0,0,u,u*.42,0,0,Math.PI*2),e.fill(),e.strokeStyle="rgba(60,80,40,0.5)",e.lineWidth=1,e.beginPath(),e.moveTo(-u,0),e.lineTo(u,0),e.stroke(),e.restore()}let r=new Yn(t);return r.colorSpace=Ce,r.anisotropy=4,r.generateMipmaps=!0,r}function s_(s){let t=1234,e=()=>(t=t*16807%2147483647)/2147483647,n={p:[],n:[]},i={p:[],n:[],uv:[]},r=k,o=new r(0,1,0),a=(d,p,v,g,m)=>{let _=p.clone().sub(d).normalize(),x=Math.abs(_.y)>.9?new r(1,0,0):o.clone(),y=new r().crossVectors(_,x).normalize(),E=new r().crossVectors(_,y),w=(S,P,M)=>{let b=M/m*6.283,C=y.clone().multiplyScalar(Math.cos(b)).addScaledVector(E,Math.sin(b));return[S.clone().addScaledVector(C,P),C]};for(let S=0;S<m;S++){let[P,M]=w(d,v,S),[b,C]=w(d,v,S+1),[L]=w(p,g,S),[D]=w(p,g,S+1);for(let[R,z]of[[P,M],[L,M],[D,C],[P,M],[D,C],[b,C]])n.p.push(R.x,R.y,R.z),n.n.push(z.x,z.y,z.z)}},c=new r(0,5,0),l=(d,p,v)=>{for(let g=0;g<v;g++){let m=e()*3.14,_=(e()-.5)*1.1,x=new r(Math.cos(m),_*.3,Math.sin(m)).normalize(),y=new r(-Math.sin(m)*_,1,Math.cos(m)*_).normalize(),E=p*(.8+e()*.4),w=[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]];for(let[S,P]of w){let M=d.clone().addScaledVector(x,S*E).addScaledVector(y,P*E),b=M.clone().sub(c).normalize().lerp(o,.25).normalize();i.p.push(M.x,M.y,M.z),i.n.push(b.x,b.y,b.z),i.uv.push((S+1)/2,(P+1)/2)}}},h=s?2:3,u=(d,p,v,g,m)=>{let _=d.clone().addScaledVector(p,v);if(a(d,_,g,g*.68,m===h?s?5:6:s?3:4),m===0){l(_,s?1.8:1.4,s?2:3);return}let x=m===h?3:2+(e()<.45?1:0),y=e()*6.283;for(let E=0;E<x;E++){let w=y+E/x*6.283+(e()-.5)*.6,S=.45+e()*.35,P=p.clone().multiplyScalar(Math.cos(S)).add(new r(Math.cos(w),0,Math.sin(w)).multiplyScalar(Math.sin(S))).add(new r(0,.25,0)).normalize();u(_,P,v*(.62+e()*.12),g*.62,m-1)}m===1&&!s&&l(_.clone().addScaledVector(p,.4),1.55,2)};u(new r(0,0,0),o,2.9,.27,h);let f=(d,p)=>{let v=new ye;return v.setAttribute("position",new te(d.p,3)),v.setAttribute("normal",new te(d.n,3)),p&&v.setAttribute("uv",new te(p,2)),v.computeBoundingSphere(),v};return{wood:f(n),leaves:f(i,i.uv)}}var r_=new Set(["Starý most","Most Apollo","Prístavný most"]),o_=[[2334.6,1209.5,19]],po={bld:[],green:[],water:[],parea:[],walls:[],trees:[],lamps:[]},xr=new Ht;function Vd(s){let t=atob(s),e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return new Int16Array(e.buffer)}function Wd(s,t,e,n,i,r){let o=i/n,a=r/n;o=o<0?0:o>t-1.001?t-1.001:o,a=a<0?0:a>e-1.001?e-1.001:a;let c=o|0,l=a|0,h=o-c,u=a-l,f=l*t+c,d=s[f],p=s[f+1],v=s[f+t],g=s[f+t+1];return h+u<=1?d+(p-d)*h+(v-d)*u:g+(v-g)*(1-h)+(p-g)*(1-u)}var xn=class{constructor(t,e,n={}){this.d=t,this.base=e,this.mobile=!!n.mobile;let i=t.meta;this.W=i.w,this.H=i.h,this.water=i.water,this.dz=i.dz||0,yh=this.dz,this.T=i.tile,this.ntx=i.ntx,this.ntz=i.ntz;let r=100,o=Vd(t.hf),a=Vd(t.hc);this.hf=new Float32Array(o.length);for(let c=0;c<o.length;c++)this.hf[c]=o[c]/r;this.hc=new Float32Array(a.length);for(let c=0;c<a.length;c++)this.hc[c]=a[c]/r;this.fs=i.fs,this.fn=i.fn,this.fx=i.fx,this.fz=i.fz,this.fw=(i.fn-1)*i.fs,this.cs=i.cs,this.cnx=i.cnx,this.cnz=i.cnz,t.hf=t.hc=null,Fe.uWorld.value.set(this.W,this.H),this.group=new ze,this.colliders=new mi(8),this.decks=new mi(16),this.names=new mi(24),this.edgeGrid=new mi(24),this.pedGrid=new mi(30),this._tmp=[],this._c={x:0,z:0,t:0},this.gates=[],this.tiles=[];for(let c=0;c<this.ntz;c++)for(let l=0;l<this.ntx;l++)this.tiles.push({i:l,j:c,k:c*this.ntx+l,has:t.have[c*this.ntx+l]==="1",state:0,data:null,objs:[],keys:new Set,lod:null,terr:null,tex:null,lampPts:[],x0:l*this.T,z0:c*this.T,fine:!1});for(let c of this.tiles)c.fine=c.x0<this.fx+this.fw&&c.x0+this.T>this.fx&&c.z0<this.fz+this.fw&&c.z0+this.T>this.fz;this.Rb=this.mobile?640:1e3,this.Rt=this.mobile?1700:2300,this.Rn=this.mobile?330:420,this.texRes=this.mobile?768:1024,this.fountains=[],this.gen=null,this.genTile=null,this.tick=0,this.lampDirty=!0,this.lampC=[-1e9,-1e9],this.lampT=0,this.makeMaterials()}hAt(t,e){let n=t-this.fx,i=e-this.fz;return n>=0&&i>=0&&n<=this.fw&&i<=this.fw?Wd(this.hf,this.fn,this.fn,this.fs,n,i):Wd(this.hc,this.cnx,this.cnz,this.cs,t,e)}surfaceY(t,e,n=1e9){let i=this.hAt(t,e),r=this.decks.query(t,e,1,this._tmp);for(let o=0;o<r.length;o++){let a=r[o],c=Li(t,e,a.ax,a.az,a.bx,a.bz,this._c);if(Math.hypot(t-c.x,e-c.z)>a.hw)continue;let l=a.ya+(a.yb-a.ya)*c.t;l>i&&n>l-2.2&&(i=l)}return i}onDeck(t,e,n){return this.surfaceY(t,e,n)>this.hAt(t,e)+.5}streetAt(t,e){let n=this.names.query(t,e,30,this._tmp),i=null,r=30;for(let o of n){let a=Li(t,e,o.ax,o.az,o.bx,o.bz,this._c),c=Math.hypot(t-a.x,e-a.z)-o.hw;c<r&&(r=c,i=o.n)}return i}async init(t){let e=new Image;await new Promise(o=>{e.onload=o,e.onerror=o,e.src=this.base+"far.jpg"}),this.farImg=e;let n=new un(e);n.colorSpace=Ce,n.flipY=!1,n.anisotropy=4,n.needsUpdate=!0,Fe.uFar.value=n;let i=document.createElement("canvas");i.width=i.height=512,this.lampCv=i;let r=new Yn(i);return r.colorSpace=An,r.minFilter=nn,r.generateMipmaps=!1,r.flipY=!1,Fe.uLamp.value=r,t&&t(.2),this.indexLines(),this.buildBridges(),this.buildBridgeMeshes(),this.buildWater(),t&&t(.5),this.buildRoadGraph(),this.buildPedGraph(),t&&t(.8),this.buildPylon(),this.buildLod(),t&&t(1),this}indexLines(){let t=this.T,e=()=>this.tiles.map(()=>[]);this.ix={road:e(),foot:e(),cross:e(),steps:e(),tram:e(),rail:e()};let n=(i,r,o,a)=>{let c=1e9,l=1e9,h=-1e9,u=-1e9;for(let f of o)f[0]<c&&(c=f[0]),f[0]>h&&(h=f[0]),f[1]<l&&(l=f[1]),f[1]>u&&(u=f[1]);c=c/10-a,h=h/10+a,l=l/10-a,u=u/10+a;for(let f=Math.max(0,Math.floor(l/t));f<=Math.min(this.ntz-1,Math.floor(u/t));f++)for(let d=Math.max(0,Math.floor(c/t));d<=Math.min(this.ntx-1,Math.floor(h/t));d++)i[f*this.ntx+d].push(r)};for(let i of this.d.road)n(this.ix.road,i,i.p,14);for(let i of this.d.foot)n(this.ix.foot,i,i.p,4);for(let i of this.d.cross)n(this.ix.cross,i,i,4);for(let i of this.d.steps)n(this.ix.steps,i,i,4);for(let i of this.d.tram)n(this.ix.tram,i,i.p,4);for(let i of this.d.rail)n(this.ix.rail,i,i,4)}makeMaterials(){this.farMat=new jt({color:16777215,side:Ue}),this.farMat.onBeforeCompile=r=>ai(r,"","",`{
      diffuseColor.rgb = texture2D(uFar, vWP.xz/uWorld).rgb;
      diffuseColor.rgb *= 0.80 + 0.22*vnoise(vWP.xz*0.11) + 0.16*vnoise(vWP.xz*0.9+3.0);
      totalEmissiveRadiance += diffuseColor.rgb * lampAt(vWP) * uNight * 1.6;
    }`),this.farMat.customProgramCacheKey=()=>"terrFar";let t=this.Rn;if(this.groundHead=Id,this.groundBody=gh.replace("texture2D(uGMask, vWP.xz / uWorld).rgb","texture2D(map, vMapUv).rgb").replace("diffuseColor.rgb = col;",`vec3 farC = texture2D(uFar, vWP.xz/uWorld).rgb * (0.80 + 0.22*nL + 0.16*nM);
          diffuseColor.rgb = mix(col, farC, smoothstep(${(t*.55).toFixed(1)}, ${(t*.95).toFixed(1)}, dist));`),this.groundBody===gh)throw new Error("ground shader patch failed");this.wallMat=new jt({vertexColors:!0,side:Ue});let n=vh.replace("bool old = kid < 0.5,","bool panel = kid > 5.5 && kid < 6.5; bool clad = kid > 8.5 && kid < 9.5; bool glassW = kid > 9.5 && kid < 10.5; bool mall = kid > 10.5; bool old = kid < 0.5 || (kid > 6.5 && kid < 8.5),").replace("col = mix(col, inside, glass);","inside = mix(inside, vec3(0.04, 0.085, 0.10), (kid > 9.5 && kid < 10.5) ? 0.75 : 0.0); col = mix(col, inside, glass);").replace("(modern ? 0.85 : 0.6)","(modern || kid > 9.5 ? 0.9 : 0.6)").replace("float gType = isGround * (old ? 1.0 : 0.0);","float gType = isGround * (kid < 0.5 ? 1.0 : 0.0);").replace("} else if (util) {",`} else if (panel) {
            float ww = min(1.5, bw * 0.55), y0 = floorH * 0.32, wh = floorH * 0.46;
            float joint = 1.0 - hdBand(q.y, 0.04, floorH + 1.0, aa.y);
            float vj = 1.0 - hdBand(wx, 0.012, 0.988, aa.x / bw);
            col *= 1.0 - 0.20 * max(joint, vj) * (1.0 - far) * above;
            float logg = step(0.62, h21(vec2(colI + seed * 17.0, 1.0))) * body * (1.0 - isGround);
            float hole = hdBox(q, vec2(-ww * 0.5, y0), vec2(ww * 0.5, y0 + wh), aa) * body;
            float pane = hdBox(q, vec2(-ww * 0.5 + 0.06, y0 + 0.06), vec2(ww * 0.5 - 0.06, y0 + wh - 0.06), aa) * body;
            float lg = hdBox(q, vec2(-bw * 0.42, 0.10), vec2(bw * 0.42, floorH - 0.25), aa) * logg;
            col = mix(col, col * 0.55, lg);
            float rail = hdBox(q, vec2(-bw * 0.42, 0.10), vec2(bw * 0.42, 1.05), aa) * logg;
            col = mix(col, mix(vec3(0.70), wall * 1.1, 0.5), rail);
            col = mix(col, vec3(0.84, 0.84, 0.82), hole * (1.0 - logg));
            float mull = hdBand(abs(q.x), 0.03, 9.0, aa.x);
            glass = pane * mix(1.0, mull, 1.0 - far) * (1.0 - logg);
            glass = max(glass, lg * hdBox(q, vec2(-ww * 0.5, 1.05), vec2(ww * 0.5, floorH - 0.45), aa) * (1.0 - rail));
            lit = glass * step(0.5, rnd);
          } else if (clad) {
            // stone cladding of a 1960s department store: blank panelled walls, glass ground floor
            vec2 pm = vec2(vF.x * bw / 1.25, vF.y / 0.95);
            vec2 pf = fract(pm), pa = vec2(aa.x / 1.25, aa.y / 0.95);
            float jn = max(1.0 - hdBand(pf.x, 0.035, 0.965, pa.x), 1.0 - hdBand(pf.y, 0.05, 0.95, pa.y));
            col *= 0.90 + 0.18 * h21(floor(pm) + seed * 7.0);
            col *= 1.0 - 0.26 * jn * (1.0 - far) * above;
            col *= 0.93 + 0.07 * smoothstep(0.15, 0.5, pf.y) * (1.0 - far);
            float gl = isGround * hdBox(q, vec2(-bw * 0.47, 0.22), vec2(bw * 0.47, floorH - 0.55), aa);
            float fr = isGround * hdBox(q, vec2(-bw * 0.5, 0.0), vec2(bw * 0.5, floorH - 0.3), aa);
            col = mix(col, vec3(0.10, 0.10, 0.11), fr * (1.0 - gl));
            glass = gl; lit = gl * step(0.18, rnd);
          } else if (glassW) {
            // sklenená obvodová stena: priebežné sklo, tenké stĺpiky, svetlý pás pri každej podlahe
            float dm = (0.5 - abs(fract(wx * 2.0) - 0.5)) * bw * 0.5;
            float mul = 1.0 - smoothstep(0.05 - aa.x, 0.05 + aa.x, dm);
            float spd = (1.0 - isGround) * (1.0 - smoothstep(0.95 - aa.y, 0.95 + aa.y, q.y));
            float gl = body * (1.0 - spd);
            col = mix(col, vec3(0.20, 0.22, 0.24), gl * mul * (1.0 - far));
            glass = gl * (1.0 - mul * (1.0 - far)); lit = glass * step(0.5, rnd) * (1.0 - isGround);
            shopGlass = glass * isGround;
          } else if (mall) {
            // Nivy: svetlé zvislé lamely, zelené steny z rastlín, presklené prízemie
            float fin = fract(vF.x * bw / 0.9);
            float finS = smoothstep(0.0, 0.3, fin) * (1.0 - smoothstep(0.7, 1.0, fin));
            col *= mix(1.0, 0.80 + 0.22 * finS, above * (1.0 - far) * (1.0 - isGround));
            float grn = step(0.70, rndB) * above * (1.0 - isGround) * hasBays;
            vec3 leafC = vec3(0.17, 0.33, 0.13) * (0.65 + 0.7 * vnoise(vec2(vF.x * bw * 2.5, vF.y * 2.5)));
            col = mix(col, leafC, grn);
            float stripe = step(0.45, rndB) * step(rndB, 0.70) * hdBox(q, vec2(-bw * 0.45, floorH * 0.25), vec2(bw * 0.45, floorH * 0.75), aa) * body * (1.0 - isGround);
            float gl = isGround * hasBays * hdBox(q, vec2(-bw * 0.47, 0.25), vec2(bw * 0.47, floorH - 0.6), aa);
            col = mix(col, vec3(0.12, 0.12, 0.13), isGround * hasBays * (1.0 - gl));
            glass = max(gl, stripe); shopGlass = gl; lit = glass;
          } else if (util) {`);if(n.length<vh.length+3500)throw new Error("facade shader patch failed");this.wallMat.onBeforeCompile=r=>ai(r,"attribute vec3 fuv; attribute vec4 fdat; varying vec3 vF; varying vec4 vD; //MAIN vF = fuv; vD = fdat;",Nd,n),this.roofMat=new jt({vertexColors:!0,side:Ue,flatShading:!0}),this.roofMat.onBeforeCompile=r=>ai(r,"","",Dd),this.stoneMat=new jt({vertexColors:!0,side:Ue,flatShading:!0}),this.stoneMat.onBeforeCompile=r=>ai(r,"","","{ diffuseColor.rgb *= 0.85 + 0.3*vnoise(vWP.xz*2.0+vWP.y); totalEmissiveRadiance += diffuseColor.rgb * lampAt(vWP) * uNight; }");let i=s_(this.mobile);this.trunkGeo=i.wood,this.crownGeo=i.leaves,this.postGeo=new Be(.07,.1,4.6,5),this.postGeo.translate(0,2.3,0),this.headGeo=new Kn(.28,6,4),this.headGeo.translate(0,4.7,0);for(let r of[this.trunkGeo,this.crownGeo,this.postGeo,this.headGeo])r.userData.shared=!0;this.trunkMat=new jt({color:5915954}),this.trunkMat.onBeforeCompile=r=>ai(r,"","","{ float rr = vnoise(vec2(atan(vWN.z, vWN.x) * 3.0, vWP.y * 0.9)); diffuseColor.rgb *= 0.62 + 0.5 * rr * (0.7 + 0.3 * vnoise(vWP.xz * 4.0 + vWP.y)); totalEmissiveRadiance += diffuseColor.rgb * lampAt(vWP) * uNight * 0.6; }"),this.crownMat=new jt({color:16777215,map:i_(),alphaTest:.42,side:Ue}),this.crownMat.onBeforeCompile=r=>{ai(r,"uniform float uTime;","","{ diffuseColor.rgb *= 0.78 + 0.42*vnoise(vWP.xz*1.3 + vWP.y*2.0); totalEmissiveRadiance += diffuseColor.rgb * lampAt(vWP) * uNight * 0.8; }"),r.vertexShader=r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        #ifdef USE_INSTANCING
        float ph = instanceMatrix[3].x * 0.21 + instanceMatrix[3].z * 0.17;
        #else
        float ph = 0.0;
        #endif
        float sw = max(position.y - 2.2, 0.0) * 0.035;
        transformed.x += sin(uTime * 1.3 + ph) * sw + sin(uTime * 3.7 + ph * 2.0 + position.y) * sw * 0.25;
        transformed.z += cos(uTime * 1.1 + ph * 1.3) * sw * 0.7;`)},this.postMat=new jt({color:2895408}),this.lampHeadMat=new tn({color:16767392}),this.gateMat=new jt({color:14209212})}tdist(t,e,n){let i=Math.max(t.x0-e,0,e-(t.x0+this.T)),r=Math.max(t.z0-n,0,n-(t.z0+this.T));return Math.hypot(i,r)}fetchTile(t){return t.state=1,t.has?fetch(this.base+"t/"+t.i+"_"+t.j+".json").then(e=>e.ok?e.json():po).catch(()=>po).then(e=>{t.state===1&&(t.data=e,t.state=2)}):(t.data=po,t.state=2,Promise.resolve())}unloadTile(t){this.genTile===t&&(this.gen=null,this.genTile=null);for(let e of t.objs)this.group.remove(e),e.traverse(n=>{n.isInstancedMesh?n.dispose():n.isMesh&&n.geometry&&!n.geometry.userData.shared&&n.geometry.dispose()});t.objs.length=0,this.colliders.removeTag(t,t.keys),t.keys.clear(),this.gates=this.gates.filter(e=>e.tile!==t),this.fountains=this.fountains.filter(e=>e.tile!==t),t.data=null,t.state=0,t.lampPts=[],t.lod&&(t.lod.visible=!0),this.dropTex(t),this.lampDirty=!0}dropTex(t){t.tex&&(t.tex.dispose(),t.tex=null,t.cv=null,t.nearMat&&(t.nearMat.dispose(),t.nearMat=null),t.terr&&(t.terr.material=this.farMat))}runGen(t){let e=performance.now();for(;this.gen&&(this.gen.next().done&&(this.gen=null,this.genTile=null),!(performance.now()-e>t)););}update(t,e,n=5){if(this.tick++%8===0){let i=null,r=1e9,o=null,a=1e9;for(let c of this.tiles){let l=this.tdist(c,t,e);l<this.Rt?c.terr||this.makeTerrain(c):l>this.Rt+400&&c.terr&&(this.group.remove(c.terr),c.terr.geometry.dispose(),c.terr=null),l<this.Rb?c.state===0?this.fetchTile(c):c.state===2&&l<r&&(r=l,i=c):l>this.Rb+320&&c.state>=1&&this.unloadTile(c),l<this.Rn&&c.state===4&&!c.tex&&l<a?(a=l,o=c):l>this.Rn+260&&c.tex&&this.dropTex(c)}!this.gen&&i?(this.genTile=i,i.state=3,this.gen=this.buildTile(i)):!this.gen&&o&&this.paintTile(o)}this.gen&&this.runGen(n),this.lampT-=1,(this.lampDirty&&this.lampT<=0||Math.hypot(t-this.lampC[0],e-this.lampC[1])>190)&&this.paintLamps(t,e)}async prime(t,e){let n=this.tiles.filter(i=>this.tdist(i,t,e)<this.Rb);await Promise.all(n.filter(i=>i.state===0).map(i=>this.fetchTile(i)));for(let i of this.tiles)this.tdist(i,t,e)<this.Rt&&!i.terr&&this.makeTerrain(i);this.gen&&this.runGen(1e9);for(let i of n)i.state===2&&(i.state=3,this.genTile=i,this.gen=this.buildTile(i),this.runGen(1e9));for(let i of n)i.state===4&&!i.tex&&this.tdist(i,t,e)<this.Rn&&this.paintTile(i);this.paintLamps(t,e)}makeTerrain(t){let e=t.fine?this.fs:this.cs,n=Math.round(this.T/e)+1,i=n*n+4*n,r=new Float32Array(i*3),o=new Float32Array(i*3),a=new Float32Array(i*2);for(let p=0;p<n;p++)for(let v=0;v<n;v++){let g=p*n+v,m=t.x0+v*e,_=t.z0+p*e;r[g*3]=m,r[g*3+1]=this.hAt(m,_),r[g*3+2]=_;let x=this.hAt(m-e,_)-this.hAt(m+e,_),y=this.hAt(m,_-e)-this.hAt(m,_+e),E=Math.hypot(x,2*e,y);o[g*3]=x/E,o[g*3+1]=2*e/E,o[g*3+2]=y/E,a[g*2]=v*e/this.T,a[g*2+1]=p*e/this.T}let c=new Uint16Array((n-1)*(n-1)*6+4*(n-1)*6),l=0;for(let p=0;p<n-1;p++)for(let v=0;v<n-1;v++){let g=p*n+v,m=g+1,_=g+n,x=_+1;c[l++]=g,c[l++]=_,c[l++]=m,c[l++]=m,c[l++]=_,c[l++]=x}let h=n*n,u=p=>{let v=h;for(let g=0;g<n;g++){let m=p(g);if(r[h*3]=r[m*3],r[h*3+1]=r[m*3+1]-5,r[h*3+2]=r[m*3+2],o[h*3]=o[m*3],o[h*3+1]=o[m*3+1],o[h*3+2]=o[m*3+2],a[h*2]=a[m*2],a[h*2+1]=a[m*2+1],g){let _=p(g-1),x=v+g-1,y=v+g;c[l++]=_,c[l++]=x,c[l++]=m,c[l++]=m,c[l++]=x,c[l++]=y}h++}};u(p=>p),u(p=>(n-1)*n+p),u(p=>p*n),u(p=>p*n+n-1);let f=new ye;f.setAttribute("position",new Se(r,3)),f.setAttribute("normal",new Se(o,3)),f.setAttribute("uv",new Se(a,2)),f.setIndex(new Se(c,1)),f.computeBoundingSphere();let d=new Pt(f,t.nearMat||this.farMat);d.receiveShadow=!0,t.terr=d,this.group.add(d)}buildWater(){let t=new ri(this.W+3e3,this.H+3e3,1,1);t.rotateX(-Math.PI/2),t.translate(this.W/2,this.water,this.H/2);let e=new jt({color:16777215}),n=xh.replace("vec3(0.030, 0.062, 0.050), vec3(0.055, 0.085, 0.060)","vec3(0.018, 0.050, 0.072), vec3(0.036, 0.080, 0.100)").replace("float fres = 0.04 + 0.96 *","float fres = 0.12 + 0.88 *");if(n===xh)throw new Error("water shader patch failed");e.onBeforeCompile=r=>ai(r,"",zd,n),this.waterMat=e;let i=new Pt(t,e);i.receiveShadow=!0,i.frustumCulled=!1,this.group.add(i)}paintTile(t){let n=this.T,i=t.data||po,r=document.createElement("canvas");r.width=r.height=384;let o=r.getContext("2d"),a=384/n;o.setTransform(a,0,0,a,-t.x0*a,-t.z0*a);let c=d=>{o.beginPath();for(let p=0;p<d.length;p++){let v=d[p][0]/10,g=d[p][1]/10;p?o.lineTo(v,g):o.moveTo(v,g)}},l=d=>{o.beginPath();for(let p of d){for(let v=0;v<p.length;v++){let g=p[v][0]/10+t.x0,m=p[v][1]/10+t.z0;v?o.lineTo(g,m):o.moveTo(g,m)}o.closePath()}};o.fillStyle="#7d8466",o.fillRect(t.x0,t.z0,n,n);let h=this.d.meta.rich;h&&(o.fillStyle="#857f72",o.fillRect(h[0],h[1],h[2]-h[0],h[3]-h[1])),o.fillStyle="#56703c";for(let d of i.green)l(d),o.fill("evenodd");o.fillStyle="#b0a389";for(let d of i.parea)l(d),o.fill("evenodd");o.fillStyle="#26323a";for(let d of i.water)l(d),o.fill("evenodd");o.lineCap="round",o.lineJoin="round";let u=this.ix.road[t.k].filter(d=>!d.b);o.strokeStyle="#a39a8a";for(let d of u)d.c>=1&&d.c<=4&&(o.lineWidth=d.w+3.6,c(d.p),o.stroke());o.strokeStyle="#6f685e";for(let d of u)d.c>=1&&d.c<=4&&(o.lineWidth=d.w+.6,c(d.p),o.stroke());o.strokeStyle="#a69c86";for(let d of this.ix.foot[t.k])o.lineWidth=d.sw?2.2:2.6,c(d.p),o.stroke();o.strokeStyle="#968c7c",o.lineWidth=3;for(let d of this.ix.steps[t.k])c(d),o.stroke();o.strokeStyle="#b5a88e";for(let d of u)d.c===5&&(o.lineWidth=d.w,c(d.p),o.stroke());o.lineCap="butt";for(let d of this.ix.rail[t.k])o.strokeStyle="#5a534c",o.lineWidth=3.4,o.setLineDash([]),c(d),o.stroke(),o.strokeStyle="#8f8a84",o.lineWidth=1.6,o.setLineDash([.35,.55]),c(d),o.stroke();o.setLineDash([]),o.lineCap="round";let f=u.filter(d=>d.c<=4).sort((d,p)=>d.c-p.c);for(let d of f)o.strokeStyle=d.s?"#615850":d.pk?"#46464a":"#3a3b40",o.lineWidth=d.w,c(d.p),o.stroke();o.lineCap="butt";for(let d of f)d.c<2||d.s||(o.strokeStyle="rgba(225,222,210,0.75)",o.lineWidth=.18,d.o?d.w>7&&(o.setLineDash([3,6]),c(d.p),o.stroke()):(o.setLineDash(d.c>=4?[]:[3,6]),c(d.p),o.stroke()),o.setLineDash([]));o.strokeStyle="rgba(40,40,40,0.55)",o.lineWidth=1.8;for(let d of this.ix.tram[t.k])d.b||(c(d.p),o.stroke());o.strokeStyle="rgba(190,190,195,0.8)",o.lineWidth=.15;for(let d of this.ix.tram[t.k])if(!d.b)for(let p of[-.72,.72]){o.beginPath();let v=d.p;for(let g=0;g<v.length;g++){let m=v[Math.max(0,g-1)],_=v[Math.min(v.length-1,g+1)],x=_[0]-m[0],y=_[1]-m[1],E=Math.hypot(x,y)||1,w=v[g][0]/10-y/E*p,S=v[g][1]/10+x/E*p;g?o.lineTo(w,S):o.moveTo(w,S)}o.stroke()}o.strokeStyle="rgba(235,235,228,0.9)",o.lineWidth=3.2,o.setLineDash([.55,.55]);for(let d of this.ix.cross[t.k])c(d),o.stroke();o.setLineDash([]),o.fillStyle="#3c3833";for(let d of i.bld)(!d.m||d.m<1)&&(l([d.o]),o.fill());t.cv=r,this.paintMask(t)}paintMask(t){let e=this.texRes,n=this.T,i=t.data||po,r=document.createElement("canvas");r.width=r.height=e;let o=r.getContext("2d",{alpha:!1}),a=e/n;o.setTransform(a,0,0,a,-t.x0*a,-t.z0*a);let c=p=>{o.beginPath();for(let v=0;v<p.length;v++){let g=p[v][0]/10,m=p[v][1]/10;v?o.lineTo(g,m):o.moveTo(g,m)}},l=p=>{o.beginPath();for(let v of p){for(let g=0;g<v.length;g++){let m=v[g][0]/10+t.x0,_=v[g][1]/10+t.z0;g?o.lineTo(m,_):o.moveTo(m,_)}o.closePath()}};o.fillStyle="#0f0",o.fillRect(t.x0,t.z0,n,n);let h=this.d.meta.rich;h&&(o.fillStyle="#000",o.fillRect(h[0],h[1],h[2]-h[0],h[3]-h[1])),o.fillStyle="#0f0";for(let p of i.green)l(p),o.fill("evenodd");o.fillStyle="#00f";for(let p of i.parea)l(p),o.fill("evenodd");o.lineCap="round",o.lineJoin="round";let u=this.ix.road[t.k].filter(p=>!p.b);o.strokeStyle="#000";for(let p of u)p.c>=1&&p.c<=4&&(o.lineWidth=p.w+3.6,c(p.p),o.stroke());for(let p of this.ix.foot[t.k])o.lineWidth=p.sw?2.2:2.6,c(p.p),o.stroke();o.lineWidth=3;for(let p of this.ix.steps[t.k])c(p),o.stroke();o.lineWidth=4.2;for(let p of this.ix.rail[t.k])c(p),o.stroke();o.strokeStyle="#00f";for(let p of u)p.c===5&&(o.lineWidth=p.w,c(p.p),o.stroke());for(let p of u.filter(v=>v.c<=4).sort((v,g)=>v.c-g.c)){let v=p.c===0&&(p.s||p.nv);o.strokeStyle=v?"#00f":p.s?"#f0f":"#f00",o.lineWidth=p.w,c(p.p),o.stroke()}let f=new Yn(r);f.colorSpace=An,f.anisotropy=4,f.flipY=!1,f.minFilter=qn,f.generateMipmaps=!0,t.tex=f;let d=new jt({map:f,side:Ue});d.onBeforeCompile=p=>ai(p,"",this.groundHead,this.groundBody),d.customProgramCacheKey=()=>"terrNear",t.nearMat=d,t.terr&&(t.terr.material=d),f.onUpdate=()=>{r.width=r.height=1}}drawGround(t,e,n,i){this.farImg&&this.farImg.width&&t.drawImage(this.farImg,0,0,this.W,this.H);for(let r of this.tiles)r.cv&&this.tdist(r,e,n)<i&&t.drawImage(r.cv,r.x0,r.z0,this.T,this.T)}paintLamps(t,e){let i=this.lampCv,r=i.getContext("2d"),o=Math.round(t/48)*48-1152/2,a=Math.round(e/48)*48-1152/2;r.setTransform(1,0,0,1,0,0),r.globalCompositeOperation="source-over",r.fillStyle="#000",r.fillRect(0,0,i.width,i.height);let c=i.width/1152;r.setTransform(c,0,0,c,-o*c,-a*c),r.globalCompositeOperation="lighter";let l=13;for(let h of this.tiles)if(!(!h.lampPts.length||h.x0>o+1152||h.x0+this.T<o||h.z0>a+1152||h.z0+this.T<a))for(let[u,f]of h.lampPts){if(u<o-l||f<a-l||u>o+1152+l||f>a+1152+l)continue;let d=r.createRadialGradient(u,f,0,u,f,l);d.addColorStop(0,"rgba(255,190,110,0.85)"),d.addColorStop(.35,"rgba(255,170,90,0.35)"),d.addColorStop(1,"rgba(255,150,70,0)"),r.fillStyle=d,r.fillRect(u-l,f-l,l*2,l*2)}Fe.uLampRect.value.set(o,a,1152,0),Fe.uLamp.value.needsUpdate=!0,this.lampC=[t,e],this.lampDirty=!1,this.lampT=40}emitBuilding(t,e,n,i,r,o,a){let c=1e9,l=-1e9;for(let M of n){let b=this.hAt(M[0],M[1]);b<c&&(c=b),b>l&&(l=b)}let h=e.h,u=c+Math.max(h,l-c+2.5),f=!a&&e.g&&h>6&&!(e.m>.5),d=f?c+4.3:e.m>.5?c+e.m:c-3,p=xr;e.c?p.set(e.c):e.k==="modern"?p.set(kd[r*kd.length|0]):e.k==="util"?p.set("#a8a296"):e.k==="church"?p.set("#eee4cc"):e.k==="house"?p.set(Od[r*Od.length|0]):e.k==="block"?p.set(Bd[r*Bd.length|0]):e.k==="panel"?p.set("#d9d2c0"):p.set(Fd[r*Fd.length|0]);let v=p.r,g=p.g,m=p.b,_=e.l||Math.max(1,Math.round(h/(e.k==="panel"?2.9:3.4))),x=e.t?7.5:e.k==="mall"?5.6:he(h/Math.max(1,_),2.7,5.5),y=e_[e.k]??0,E=e.k==="modern"?2.6:e.k==="glass"?3:e.k==="mall"?4.5:e.k==="church"?5:e.k==="panel"?3:e.k==="house"?3.8:3.4,w=[n,...i];for(let M of w){let b=M.length,C=0;for(let R=0;R<b;R++){let z=M[R],U=M[(R+1)%b];C+=z[0]*U[1]-U[0]*z[1]}let L=(C>0?-1:1)*(M===n?1:-1),D=e.p?.06:0;for(let R=0;R<b;R++){let z=M[R],U=M[(R+1)%b],F=Math.hypot(U[0]-z[0],U[1]-z[1]);if(F<.05)continue;let O=F<2.2?0:Math.max(1,Math.round(F/E)),q=d-c,B=u-c,V=O?0:-1,Q=O||-1,H=F/Math.max(1,O),et=(U[1]-z[1])/F,lt=-(U[0]-z[0])/F,ot=et*L*D,xt=lt*L*D,bt=z[0]+ot,St=z[1]+xt,ht=U[0]+ot,$=U[1]+xt;t.wp.push(bt,d,St,ht,d,$,ht,u,$,bt,d,St,ht,u,$,bt,u,St),t.wf.push(V,q,H,Q,q,H,Q,B,H,V,q,H,Q,B,H,V,B,H);for(let N=0;N<6;N++)t.wn.push(et,0,lt),t.wc.push(v,g,m),t.wd.push(x,y,r,u-c);!a&&!(e.m>=2)&&!f&&e.k!=="roof"&&e.k!=="ruin"&&this.colliders.add({ax:z[0],az:z[1],bx:U[0],bz:U[1],y0:d-50,y1:u,kind:"b",tag:o},z[0],z[1],U[0],U[1],o.keys)}}let S=[],P=[];for(let M of n)S.push(M[0],M[1]);for(let M of i){P.push(S.length/2);for(let b of M)S.push(b[0],b[1])}if(f){this.gates.push({outer:n,gmin:c,bot:d,tile:o});let M=(0,mo.default)(S,P);for(let b=0;b<M.length;b++)t.rp.push(S[M[b]*2],d,S[M[b]*2+1]),t.rc.push(.35,.33,.3)}if(!a&&e.r>.3&&e.s!=="f")this.pitchedRoof(n,i,S,P,u,e,r,t.rp,t.rc);else{let M=(0,mo.default)(S,P);e.rc?p.set(e.rc):p.set(e.k==="modern"?"#5d5f63":e.k==="util"?"#6c6a66":e.k==="panel"?"#6f6c66":"#615c58");let b=.9+r*.2;for(let C=0;C<M.length;C++)t.rp.push(S[M[C]*2],u,S[M[C]*2+1]),t.rc.push(p.r*b,p.g*b,p.b*b);if(e.m>.5)for(let C=M.length-1;C>=0;C--)t.rp.push(S[M[C]*2],d,S[M[C]*2+1]),t.rc.push(p.r*.6,p.g*.6,p.b*.6)}}pitchedRoof(t,e,n,i,r,o,a,c,l){let h=(0,mo.default)(n,i),u=[];for(let L=0;L<n.length;L+=2)u.push([n[L],n[L+1]]);let f=[];for(let L of[t,...e])for(let D=0;D<L.length;D++)f.push([L[D],L[(D+1)%L.length]]);let d=0;for(let L=0;L<t.length;L++){let D=t[L],R=t[(L+1)%t.length];d+=D[0]*R[1]-R[0]*D[1]}d=Math.abs(d/2);let p=o.k==="house"||this.mobile,v=p?Math.max(3.2,Math.sqrt(d)/5):Math.max(2.2,Math.sqrt(d)/14),g=[];for(let L=0;L<h.length;L+=3)g.push([h[L],h[L+1],h[L+2]]);let m=new Map,_=(L,D)=>{let R=L<D?L*1e6+D:D*1e6+L,z=m.get(R);return z===void 0&&(z=u.length,u.push([(u[L][0]+u[D][0])/2,(u[L][1]+u[D][1])/2]),m.set(R,z)),z},x=(L,D)=>Math.hypot(u[L][0]-u[D][0],u[L][1]-u[D][1])>v;for(let L=0;L<(p?4:7);L++){let D=!1,R=[];for(let z of g){let U=x(z[0],z[1]),F=x(z[1],z[2]),O=x(z[2],z[0]),q=U+F+O;if(!q){R.push(z);continue}D=!0;let[B,V,Q]=z,H=[U,F,O];if(q===1){for(;!H[0];)[B,V,Q]=[V,Q,B],H=[H[1],H[2],H[0]];let et=_(B,V);R.push([B,et,Q],[et,V,Q])}else if(q===2){for(;H[2];)[B,V,Q]=[V,Q,B],H=[H[1],H[2],H[0]];let et=_(B,V),lt=_(V,Q);R.push([B,et,lt],[et,V,lt],[B,lt,Q])}else{let et=_(B,V),lt=_(V,Q),ot=_(Q,B);R.push([B,et,ot],[et,V,lt],[ot,lt,Q],[et,lt,ot])}}if(g=R,!D)break}let y=u.map(([L,D])=>{let R=1e9;for(let[z,U]of f){let F=U[0]-z[0],O=U[1]-z[1],q=F*F+O*O||1e-9,B=((L-z[0])*F+(D-z[1])*O)/q;B=B<0?0:B>1?1:B;let V=z[0]+F*B-L,Q=z[1]+O*B-D,H=V*V+Q*Q;H<R&&(R=H)}return Math.sqrt(R)}),E=.01;for(let L of y)E=Math.max(E,L);let w=o.r,S;o.s==="d"?S=y.map(L=>w*Math.sqrt(Math.max(0,1-(1-L/E)**2))):o.s==="p"?S=y.map(L=>w*L/E):S=y.map(L=>Math.min(L*.82,w+1.2));let P=xr;o.rc?P.set(o.rc):P.set(Hd[yn(a*1e6|0)*Hd.length|0]);let M=P.r,b=P.g,C=P.b;for(let L of g){let D=.88+yn(L[0]*31+L[1])*.1;for(let R of L)c.push(u[R][0],r+S[R],u[R][1]),l.push(M*D,b*D,C*D)}}meshesFrom(t,e=!0){let n=[];if(t.wp.length){let i=new ye;i.setAttribute("position",new te(t.wp,3)),i.setAttribute("normal",new te(t.wn,3)),i.setAttribute("color",new te(t.wc,3)),i.setAttribute("fuv",new te(t.wf,3)),i.setAttribute("fdat",new te(t.wd,4)),i.computeBoundingSphere();let r=new Pt(i,this.wallMat);r.castShadow=r.receiveShadow=e,n.push(r)}if(t.rp.length){let i=new ye;i.setAttribute("position",new te(t.rp,3)),i.setAttribute("color",new te(t.rc,3)),i.computeVertexNormals(),i.computeBoundingSphere();let r=new Pt(i,this.roofMat);r.castShadow=r.receiveShadow=e,n.push(r)}return n}newArrays(){return{wp:[],wn:[],wc:[],wf:[],wd:[],rp:[],rc:[]}}buildLod(){let t=new Map;this.d.tall.forEach((e,n)=>{let i=e.o.map(u=>[u[0]/10,u[1]/10]),r=0,o=0;for(let u of i)r+=u[0],o+=u[1];r/=i.length,o/=i.length;let a=he(Math.floor(r/this.T),0,this.ntx-1),c=he(Math.floor(o/this.T),0,this.ntz-1),l=this.tiles[c*this.ntx+a],h=t.get(l);h||t.set(l,h=this.newArrays()),Gd(e,i),this.emitBuilding(h,e,i,[],yn(n*613+7),l,!0)});for(let[e,n]of t){let i=new ze;for(let r of this.meshesFrom(n,!1))i.add(r);e.lod=i,this.group.add(i)}this.d.tall=null}*buildTile(t){let e=t.data,n=this.T,i=t.x0,r=t.z0,o=new re,a=new Je,c=new k,l=new k,h=new k(0,1,0),u=e.trees.filter(x=>!o_.some(([y,E,w])=>Math.hypot(x[0]/10+i-y,x[1]/10+r-yh-E)<w)),f=u.length;if(f){let x=new on(this.trunkGeo,this.trunkMat,f),y=new on(this.crownGeo,this.crownMat,f);for(let w=0;w<f;w++){let S=u[w][0]/10+i,P=u[w][1]/10+r,M=t.k*4099+w,b=.75+yn(M*3+1)*.6,C=this.hAt(S,P);a.setFromAxisAngle(h,yn(M)*6.28),o.compose(l.set(S,C,P),a,c.set(b,b*(.9+yn(M*5)*.3),b)),x.setMatrixAt(w,o),y.setMatrixAt(w,o),xr.setHSL(.22+yn(M*11)*.08,.38+yn(M*17)*.2,.22+yn(M*19)*.1),y.setColorAt(w,xr),this.colliders.add({ax:S-.25,az:P,bx:S+.25,bz:P,y0:C-2,y1:C+3,kind:"t",tag:t,im:[x,y],idx:w,px:S,pz:P,py:C,sc:b},S-.3,P-.3,S+.3,P+.3,t.keys)}x.castShadow=y.castShadow=!this.mobile||f<500,y.receiveShadow=!0,x.frustumCulled=y.frustumCulled=!1;let E=new ze;E.add(x,y),t.objs.push(E),this.group.add(E)}yield;let d=e.lamps.map(x=>[x[0]/10+i,x[1]/10+r]),p=new mi(20),v=[];for(let x of d)p.add(x,x[0],x[1],x[0],x[1]);for(let x of this.ix.road[t.k]){if(x.b||x.c<1||x.c>5)continue;let y=x.p,E=14+yn(y[0][0]*7+y[0][1])*10,w=1;for(let S=0;S<y.length-1;S++){let P=y[S][0]/10,M=y[S][1]/10,b=y[S+1][0]/10,C=y[S+1][1]/10,L=Math.hypot(b-P,C-M);if(!(L<.01)){for(;E<L;){let D=E/L,R=-(C-M)/L,z=(b-P)/L,U=x.c===5?0:x.w/2+.9,F=P+(b-P)*D+R*U*w,O=M+(C-M)*D+z*U*w;if(F>=i&&O>=r&&F<i+n&&O<r+n&&!p.query(F,O,13,v).length){let q=[F,O];d.push(q),p.add(q,F,O,F,O)}w=-w,E+=x.c>=3?26:30}E-=L}}}t.lampPts=d;let g=d.filter(([x,y])=>this.surfaceY(x,y)===this.hAt(x,y));if(g.length){let x=new on(this.postGeo,this.postMat,g.length),y=new on(this.headGeo,this.lampHeadMat,g.length);g.forEach(([w,S],P)=>{o.makeTranslation(w,this.hAt(w,S),S),x.setMatrixAt(P,o),y.setMatrixAt(P,o),this.colliders.add({ax:w-.1,az:S,bx:w+.1,bz:S,y0:-50,y1:999,kind:"p",tag:t,im:[x,y],idx:P,px:w,pz:S,py:this.hAt(w,S),sc:1},w-.2,S-.2,w+.2,S+.2,t.keys)}),x.frustumCulled=y.frustumCulled=!1;let E=new ze;E.add(x,y),t.objs.push(E),this.group.add(E)}yield;let m=this.newArrays(),_=this.gates.length;for(let x=0;x<e.bld.length;x++){let y=e.bld[x];if(y.n==="UFO")continue;y.n==="Kostol sv. Alžbety"&&(y.c="#9cc4e8",y.rc="#5f86b4");let E=y.o.map(S=>[S[0]/10+i,S[1]/10+r]);if(this.pylonC&&y.h>60&&Math.hypot(E[0][0]-this.pylonC[0],E[0][1]-this.pylonC[1])<40)continue;let w=(y.i||[]).map(S=>S.map(P=>[P[0]/10+i,P[1]/10+r]));Gd(y,E),this.emitBuilding(m,y,E,w,yn(t.k*7919+x*977+13),t,!1),x%24===23&&(yield)}for(let x=_;x<this.gates.length;x++){let y=this.gates[x],E=y.outer;if(y.tile!==t)continue;let w=0,S=0;for(let M of E)w+=M[0],S+=M[1];w/=E.length,S/=E.length;let P=E.slice().sort((M,b)=>Math.hypot(b[0]-w,b[1]-S)-Math.hypot(M[0]-w,M[1]-S)).slice(0,4);for(let M of P){let b=M[0]+(w-M[0])*.18,C=M[1]+(S-M[1])*.18,L=y.bot-y.gmin+3,D=new Pt(new Ve(1.8,L,1.8),this.gateMat);D.position.set(b,y.gmin-3+L/2,C),D.castShadow=D.receiveShadow=!0,t.objs.push(D),this.group.add(D),this.colliders.add({ax:b-.9,az:C,bx:b+.9,bz:C,y0:-50,y1:y.bot,kind:"b",tag:t},b-1,C-1,b+1,C+1,t.keys),this.colliders.add({ax:b,az:C-.9,bx:b,bz:C+.9,y0:-50,y1:y.bot,kind:"b",tag:t},b-1,C-1,b+1,C+1,t.keys)}}yield;for(let x of this.meshesFrom(m))t.objs.push(x),this.group.add(x);if(yield,this.buildMarkings(t),yield,this.buildSigns(t),yield,this.buildFountains(t),yield,e.walls.length){let x=[],y=[],E=new Ht,w=(M,b,C,L,D,R,z,U,F)=>{let O=Math.hypot(C-M,L-b);if(O<.05)return;let q=-(L-b)/O*F*.5,B=(C-M)/O*F*.5,V=[[M+q,b+B],[C+q,L+B],[C-q,L-B],[M-q,b-B]],Q=(lt,ot,xt,bt)=>{x.push(...lt,...ot,...xt,...lt,...xt,...bt);for(let St=0;St<6;St++)y.push(E.r,E.g,E.b)},H=lt=>lt===0||lt===3?D:R,et=lt=>lt===0||lt===3?z:U;for(let lt=0;lt<4;lt++){let ot=(lt+1)%4;Q([V[lt][0],H(lt),V[lt][1]],[V[ot][0],H(ot),V[ot][1]],[V[ot][0],et(ot),V[ot][1]],[V[lt][0],et(lt),V[lt][1]])}Q([V[0][0],et(0),V[0][1]],[V[1][0],et(1),V[1][1]],[V[2][0],et(2),V[2][1]],[V[3][0],et(3),V[3][1]])};for(let M of e.walls){let b=M.p.map(L=>[L[0]/10+i,L[1]/10+r]),C=M.k==="c"?2.4:M.k==="r"?.8:.45;E.set(M.k==="c"?"#a39a88":M.k==="r"?"#8f887a":"#a8a092");for(let L=0;L<b.length-1;L++){let[D,R]=b[L],[z,U]=b[L+1],F=this.hAt(D,R),O=this.hAt(z,U),q=Math.min(M.h,M.k==="c"?9:4);if(w(D,R,z,U,F-2,O-2,F+q,O+q,C),this.colliders.add({ax:D,az:R,bx:z,bz:U,y0:Math.min(F,O)-3,y1:Math.max(F,O)+q,kind:"w",tag:t},D,R,z,U,t.keys),M.k==="c"){let B=Math.hypot(z-D,U-R);for(let V=.6;V<B-.6;V+=2.4){let Q=V/B,H=Math.min(1,(V+1.2)/B),et=we(F,O,Q)+q,lt=we(F,O,H)+q;w(D+(z-D)*Q,R+(U-R)*Q,D+(z-D)*H,R+(U-R)*H,et,lt,et+1.1,lt+1.1,C)}}}}let S=new ye;S.setAttribute("position",new te(x,3)),S.setAttribute("color",new te(y,3)),S.computeVertexNormals();let P=new Pt(S,this.stoneMat);P.castShadow=P.receiveShadow=!0,t.objs.push(P),this.group.add(P)}t.lod&&(t.lod.visible=!1),t.state=4,this.lampDirty=!0}buildMarkings(t){let e=[],n=[],i=this.T,r=t.x0,o=t.z0,a=(S,P)=>S>=r&&P>=o&&S<r+i&&P<o+i,c=(S,P,M,b,C)=>{e.push(...S,...P,...M,...S,...M,...b);for(let L=0;L<6;L++)n.push(C[0],C[1],C[2])},l=S=>S.map(P=>[P[0]/10,P[1]/10]),h=(S,P)=>{let M=[],b=0;for(let C=0;C<S.length-1;C++){let[L,D]=S[C],[R,z]=S[C+1],U=Math.hypot(R-L,z-D);if(U<.01)continue;let F=Math.max(1,Math.ceil(U/P)),O=(R-L)/U,q=(z-D)/U;for(let B=0;B<F;B++)M.push({x:L+(R-L)*B/F,z:D+(z-D)*B/F,s:b+U*B/F,dx:O,dz:q});b+=U,C===S.length-2&&M.push({x:R,z,s:b,dx:O,dz:q})}for(let C=1;C<M.length-1;C++){let L=M[C-1],D=M[C+1],R=Math.hypot(D.x-L.x,D.z-L.z)||1;M[C].nx=-(D.z-L.z)/R,M[C].nz=(D.x-L.x)/R}if(M.length){let C=M[0],L=M[M.length-1];C.nx=-C.dz,C.nz=C.dx,L.nx=-L.dz,L.nz=L.dx}return M},u=(S,P,M,b,C,L,D=0,R=0,z=null)=>{for(let U=0;U<S.length-1;U++){let F=S[U],O=S[U+1],q=(F.s+O.s)/2;if(!a((F.x+O.x)/2,(F.z+O.z)/2)||D&&q%(D+R)>D||z&&z.some(([xt,bt])=>q>xt&&q<bt))continue;let B=F.x+F.nx*P,V=F.z+F.nz*P,Q=O.x+O.nx*P,H=O.z+O.nz*P,et=M/2,lt=C(B,V)+L,ot=C(Q,H)+L;c([B+F.nx*et,lt,V+F.nz*et],[Q+O.nx*et,ot,H+O.nz*et],[Q-O.nx*et,ot,H-O.nz*et],[B-F.nx*et,lt,V-F.nz*et],b)}},f=(S,P)=>this.hAt(S,P),d=(S,P)=>this.surfaceY(S,P),p=[.78,.78,.74],v=[.36,.37,.39];this.touch||(this.touch=new Map,this.d.road.forEach((S,P)=>{if(!(S.c<1||S.c>4))for(let M of S.p){let b=M[0]*2e5+M[1],C=this.touch.get(b);C?C.includes(P)||C.push(P):this.touch.set(b,[P])}}),this.d.road.forEach((S,P)=>{S._i=P}));for(let S of this.ix.road[t.k]){if(S.c<1||S.c>4||S.s||S.pk||S.nv)continue;let P=!S.o,M=l(S.p),b=h(M,S.c>=3?2:2.5);if(b.length<2)continue;let C=S.b?d:f,L=b[b.length-1].s,D=[],R=0;for(let F=0;F<S.p.length;F++){F&&(R+=Math.hypot(M[F][0]-M[F-1][0],M[F][1]-M[F-1][1]));let O=(this.touch.get(S.p[F][0]*2e5+S.p[F][1])||[]).filter(V=>V!==S._i);if(!O.length)continue;let q=Math.max(...O.map(V=>this.d.road[V].w));(F===0||F===S.p.length-1)&&O.length===1&&this.d.road[O[0]].c===S.c&&Math.abs(this.d.road[O[0]].w-S.w)<.1||D.push([R-q/2-3,R+q/2+3])}if(L<14)continue;let z=S.b?.05:.04,U=S.w>=10;if(S.c>=2||S.c===1&&S.w>=6.5)if(U){P&&(u(b,.14,.12,p,C,z,0,0,D),u(b,-.14,.12,p,C,z,0,0,D));for(let F of P?[S.w/4,-S.w/4]:[S.w/6,-S.w/6])u(b,F,.13,p,C,z,3,6,D)}else(P||S.w>=7)&&u(b,0,.13,p,C,z,3,S.c>=3?4.5:6,D);if(S.c>=3)for(let F of[S.w/2-.3,-(S.w/2-.3)])u(b,F,.12,p,C,z,0,0,D)}let g=[.5,.49,.46],m=[.3,.29,.27];for(let S of this.ix.road[t.k]){if(S.c<1||S.c>4||S.b||S.s||S.pk||S.nv)continue;let P=l(S.p),M=h(P,2.5);if(M.length<2)continue;let b=[],C=0;for(let L=0;L<S.p.length;L++){L&&(C+=Math.hypot(P[L][0]-P[L-1][0],P[L][1]-P[L-1][1]));let D=(this.touch.get(S.p[L][0]*2e5+S.p[L][1])||[]).filter(U=>U!==S._i);if(!D.length||(L===0||L===S.p.length-1)&&D.length===1&&Math.abs(this.d.road[D[0]].w-S.w)<.1)continue;let z=Math.max(...D.map(U=>this.d.road[U].w));b.push([C-z/2-2.2,C+z/2+2.2])}for(let L of[1,-1]){let D=L*(S.w/2-.04),R=L*(S.w/2+.26);for(let z=0;z<M.length-1;z++){let U=M[z],F=M[z+1],O=(U.s+F.s)/2;if(!a((U.x+F.x)/2,(U.z+F.z)/2)||b.some(([ht,$])=>O>ht&&O<$))continue;let q=[U.x+U.nx*D,0,U.z+U.nz*D],B=[F.x+F.nx*D,0,F.z+F.nz*D],V=[U.x+U.nx*R,0,U.z+U.nz*R],Q=[F.x+F.nx*R,0,F.z+F.nz*R],H=this.hAt(q[0],q[2]),et=this.hAt(B[0],B[2]),lt=.13,ot=[q[0],H+lt,q[2]],xt=[B[0],et+lt,B[2]],bt=[V[0],this.hAt(V[0],V[2])+lt,V[2]],St=[Q[0],this.hAt(Q[0],Q[2])+lt,Q[2]];L>0?(c(ot,xt,St,bt,g),c([q[0],H,q[2]],[B[0],et,B[2]],xt,ot,m)):(c(bt,St,xt,ot,g),c(ot,xt,[B[0],et,B[2]],[q[0],H,q[2]],m))}}}let _=[],x=(S,P)=>{for(let M of this.edgeGrid.query(S,P,8,_)){let b=Li(S,P,M.ax,M.az,M.bx,M.bz,this._c);if(Math.hypot(S-b.x,P-b.z)<M.e.r.w/2-.1)return!0}return!1};for(let S of this.ix.cross[t.k]){let P=h(l(S),.25);for(let M=0;M<P.length-1;M++){let b=P[M];if(b.s%1>.5)continue;let C=P[M+1],L=(b.x+C.x)/2,D=(b.z+C.z)/2;if(!a(L,D)||!x(L,D))continue;let R=1.7,z=f(L,D)+.045;c([b.x+b.nx*R,z,b.z+b.nz*R],[C.x+C.nx*R,z,C.z+C.nz*R],[C.x-C.nx*R,z,C.z-C.nz*R],[b.x-b.nx*R,z,b.z-b.nz*R],[.82,.82,.78])}}for(let S of this.ix.tram[t.k]){let P=h(l(S.p),1.5);if(P.length<2)continue;let M=S.b?d:f;for(let b of[-.5,.5])u(P,b,.075,v,M,.05),u(P,b+.07*Math.sign(b),.05,[.05,.05,.055],M,.048)}for(let S of this.ix.rail[t.k]){let P=h(l(S),3);if(!(P.length<2)){u(P,0,2.7,[.13,.12,.11],f,.03),u(P,0,2.3,[.2,.17,.14],f,.04,.28,.42);for(let M of[-.72,.72])u(P,M,.09,[.42,.42,.44],f,.06)}}if(!e.length)return;this.markMat||(this.markMat=new jt({vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),this.markMat.onBeforeCompile=S=>ai(S,"","",`{ diffuseColor.rgb *= 0.82 + 0.3 * vnoise(vWP.xz * 6.0);
        totalEmissiveRadiance += diffuseColor.rgb * lampAt(vWP) * uNight * 1.6; }`));let y=new ye,E=new Float32Array(e.length);for(let S=1;S<E.length;S+=3)E[S]=1;y.setAttribute("position",new te(e,3)),y.setAttribute("normal",new Se(E,3)),y.setAttribute("color",new te(n,3)),y.computeBoundingSphere();let w=new Pt(y,this.markMat);w.receiveShadow=!0,t.objs.push(w),this.group.add(w)}buildSigns(t){let e=[],n=this.T;for(let d of this.ix.road[t.k]){if(d.c<1||d.c>3||d.b||d.nv||d.pk)continue;let p=d.p.length;for(let v of[0,1]){let g=v?p-1:0,m=d.p[g][0]*2e5+d.p[g][1],_=(this.touch.get(m)||[]).filter(L=>L!==d._i);if(_.length<1||_.length===1&&this.d.road[_[0]].c===d.c||yn(m%99991)<.35)continue;let x=d.p[g],y=d.p[v?p-2:1],E=(y[0]-x[0])/10,w=(y[1]-x[1])/10,S=Math.hypot(E,w);if(S<9)continue;E/=S,w/=S;let P=Math.min(S-1,8.5),M=(v?-1:1)*(d.w/2+1),b=x[0]/10+E*P-w*M,C=x[1]/10+w*P+E*M;b<t.x0||C<t.z0||b>=t.x0+n||C>=t.z0+n||this.hAt(b,C)<this.water+1||e.push([b,C,Math.atan2(-E,-w),Math.floor(yn(m%7919)*4)])}}if(!e.length)return;if(!this.signGeo){this.signGeo=[new Be(.035,.035,2.5,5),new Be(.34,.34,.04,14),new Be(.24,.24,.05,12)],this.signGeo[0].translate(0,1.25,0);for(let d of this.signGeo.slice(1))d.rotateX(Math.PI/2),d.translate(0,2.35,.03);for(let d of this.signGeo)d.userData.shared=!0;this.signMat=[new jt({color:9146260}),new jt({color:16777215}),new jt({color:16777215})]}let i=this.signGeo.map((d,p)=>new on(d,this.signMat[p],e.length)),r=new re,o=new Je,a=new k(0,1,0),c=new k(1,1,1),l=new k,h=["#c8102e","#1456b8","#c8102e","#f2c230"],u=["#ffffff","#1456b8","#c8102e","#f2c230"];e.forEach(([d,p,v,g],m)=>{let _=this.hAt(d,p);o.setFromAxisAngle(a,v),r.compose(l.set(d,_,p),o,c);for(let x of i)x.setMatrixAt(m,r);i[1].setColorAt(m,xr.set(h[g])),i[2].setColorAt(m,xr.set(u[g])),this.colliders.add({ax:d-.08,az:p,bx:d+.08,bz:p,y0:_-1,y1:_+2.6,kind:"p",tag:t,im:i,idx:m,px:d,pz:p,py:_,sc:1,sign:[v,h[g],u[g]]},d-.2,p-.2,d+.2,p+.2,t.keys)});let f=new ze;for(let d of i)d.frustumCulled=!1,d.castShadow=!1,f.add(d);t.objs.push(f),this.group.add(f)}buildFountains(t){let e=[],n=[],i=[];for(let r of t.data.water){let o=r[0].map(m=>[m[0]/10+t.x0,m[1]/10+t.z0]);if(o.length>60||o.length<3)continue;let a=0,c=0,l=1e9;for(let[m,_]of o)a+=m,c+=_,l=Math.min(l,this.hAt(m,_));if(a/=o.length,c/=o.length,l<this.water+1.5)continue;let h=l+.32,u=[];for(let m of o)u.push(m[0],m[1]);let f=(0,mo.default)(u);for(let m=0;m<f.length;m++)i.push(u[f[m]*2],h,u[f[m]*2+1]);let d=0;for(let m=0;m<o.length;m++){let _=o[m],x=o[(m+1)%o.length];d+=_[0]*x[1]-x[0]*_[1]}let p=d>0?1:-1,v=l+.5,g=.28;for(let m=0;m<o.length;m++){let _=o[m],x=o[(m+1)%o.length],y=Math.hypot(x[0]-_[0],x[1]-_[1]);if(y<.05)continue;let E=(x[1]-_[1])/y*p*g,w=-(x[0]-_[0])/y*p*g,S=[_[0],l-1,_[1]],P=[x[0],l-1,x[1]],M=[_[0],v,_[1]],b=[x[0],v,x[1]],C=[_[0]+E,v,_[1]+w],L=[x[0]+E,v,x[1]+w],D=[_[0]+E,l-1,_[1]+w],R=[x[0]+E,l-1,x[1]+w],z=(U,F,O,q)=>{e.push(...U,...F,...O,...U,...O,...q);for(let B=0;B<6;B++)n.push(.56,.54,.5)};z(S,P,b,M),z(M,b,L,C),z(C,L,R,D),this.colliders.add({ax:_[0],az:_[1],bx:x[0],bz:x[1],y0:l-2,y1:v+.4,kind:"w",tag:t},_[0],_[1],x[0],x[1],t.keys)}this.fountains.push({x:a,z:c,y:h,area:Math.abs(d)/2,tile:t})}if(i.length){let r=new ye;r.setAttribute("position",new te(i,3)),r.computeVertexNormals();let o=new Pt(r,this.waterMat);o.receiveShadow=!0,t.objs.push(o),this.group.add(o)}if(e.length){let r=new ye;r.setAttribute("position",new te(e,3)),r.setAttribute("color",new te(n,3)),r.computeVertexNormals();let o=new Pt(r,this.stoneMat);o.castShadow=o.receiveShadow=!0,t.objs.push(o),this.group.add(o)}}buildBridges(){let t=this.d.road.filter(u=>u.b),e=u=>[u[0]/10,u[1]/10],n=u=>u[0]+","+u[1],i=new Set,r=new Map;t.forEach((u,f)=>{for(let d of[u.p[0],u.p[u.p.length-1]]){let p=n(d);r.has(p)||r.set(p,[]),r.get(p).push(f)}});let o=[];t.forEach((u,f)=>{if(i.has(f))return;i.add(f);let d=u.p.slice(),p=!0;for(;p;){p=!1;for(let v of[!1,!0]){let g=n(v?d[0]:d[d.length-1]);for(let m of r.get(g)||[]){if(i.has(m))continue;let _=t[m];if((_.n||"")===(u.n||"")){if(v){if(n(_.p[_.p.length-1])!==g)continue;d=_.p.slice(0,-1).concat(d)}else{if(n(_.p[0])!==g)continue;d=d.concat(_.p.slice(1))}i.add(m),p=!0;break}}if(p)break}}o.push({pts:d.map(e),w:u.w,n:u.n||"",c:u.c,bh:u.bh})});let a=this.d.river.map(u=>u.map(e)),c=(u,f)=>a.some(d=>fo(u,f,d));this.bridges=[];let l=o.filter(u=>u.n==="Most SNP"&&u.pts.length>3).length;for(let u of o){let f=[],d=0;for(let w=0;w<u.pts.length-1;w++){let[S,P]=u.pts[w],[M,b]=u.pts[w+1],C=Math.hypot(M-S,b-P),L=Math.max(1,Math.ceil(C/2));for(let D=0;D<L;D++)f.push({x:S+(M-S)*D/L,z:P+(b-P)*D/L,d:d+C*D/L});d+=C}let p=u.pts[u.pts.length-1];if(f.push({x:p[0],z:p[1],d}),d<1)continue;let v=this.hAt(f[0].x,f[0].z),g=this.hAt(p[0],p[1]),m=u.n==="Most SNP",_=u.bh!==void 0?u.bh:m?11.5:7,x=_===0;for(let w of f)w.base=Math.max(we(v,g,w.d/d),this.water+1.6),w.tgt=!x&&c(w.x,w.z)?this.water+_:w.base,x||(w.tgt=Math.max(w.tgt,this.hAt(w.x,w.z)+(m?.2:0)));let y=m?.055:.075;for(let w of f){let S=w.base;if(!x)for(let P of f)S=Math.max(S,P.tgt-y*Math.abs(w.d-P.d));w.y=S}let E=m?l>1?6.8:10.8:Math.max(2.5,u.w/2+1.2);this.bridges.push({s:f,hw:E,big:m,low:x,n:u.n})}let h=(u,f,d)=>{for(let p of this.bridges)if(p!==d)for(let v=0;v<p.s.length-1;v++){let g=p.s[v],m=p.s[v+1],_=Li(u,f,g.x,g.z,m.x,m.z,this._c);if(Math.hypot(u-_.x,f-_.z)<1.6)return g.y+(m.y-g.y)*_.t}return null};for(let u of this.bridges){if(u.low)continue;let f=u.s;for(let d of[f[0],f[f.length-1]]){let p=h(d.x,d.z,u),v=p!==null?p:this.hAt(d.x,d.z)+.02;if(p!==null&&Math.abs(p-d.y)<.3)continue;let g=u.big?.06:.11;for(let m of f)m.y=Math.min(m.y,v+g*Math.abs(m.d-d.d));if(p!==null)for(let m of f)m.y=Math.max(m.y,v-g*Math.abs(m.d-d.d))}for(let d of f)d.y=Math.max(d.y,this.hAt(d.x,d.z)+.02)}for(let u of this.bridges){let f=u.s,d=u.hw;for(let p=0;p<f.length-1;p++){let v=f[p],g=f[p+1],m={ax:v.x,az:v.z,bx:g.x,bz:g.z,ya:v.y,yb:g.y,hw:d,br:u};this.decks.add(m,Math.min(v.x,g.x)-d,Math.min(v.z,g.z)-d,Math.max(v.x,g.x)+d,Math.max(v.z,g.z)+d)}}}buildBridgeMeshes(){let t=[],e=[],n=new Ht,i=(y,E,w,S,P)=>{t.push(...y,...E,...w,...y,...w,...S);for(let M=0;M<6;M++)e.push(P[0],P[1],P[2])};for(let y of this.bridges){let E=y.s;n.set(y.big?"#8d9297":"#b3aea2");let w=[n.r,n.g,n.b],S=[.24,.24,.26];for(let P=0;P<E.length-1;P++){let M=E[P],b=E[P+1],C=Math.hypot(b.x-M.x,b.z-M.z)||1,L=-(b.z-M.z)/C,D=(b.x-M.x)/C,R=y.hw,z=[M.x+L*R,M.y,M.z+D*R],U=[M.x-L*R,M.y,M.z-D*R],F=[b.x+L*R,b.y,b.z+D*R],O=[b.x-L*R,b.y,b.z-D*R],q=y.big?3.6:y.low?.8:2.2,B=ot=>[ot[0],ot[1]-q,ot[2]];i(z,F,O,U,S),i(B(z),B(U),B(O),B(F),w.map(ot=>ot*.6)),i(z,B(z),B(F),F,w),i(U,O,B(O),B(U),w);let V=[M.x+L*.15,M.y+.03,M.z+D*.15],Q=[M.x-L*.15,M.y+.03,M.z-D*.15],H=[b.x-L*.15,b.y+.03,b.z-D*.15],et=[b.x+L*.15,b.y+.03,b.z+D*.15];if((y.big||P%4<2&&R>4)&&i(V,et,H,Q,[.8,.78,.7]),M.y>this.hAt(M.x,M.z)+.9||b.y>this.hAt(b.x,b.z)+.9){for(let ot of[1,-1]){let xt=[M.x+L*R*ot,M.y,M.z+D*R*ot],bt=[b.x+L*R*ot,b.y,b.z+D*R*ot],St=(xt[0]+bt[0])/2+L*ot*.7,ht=(xt[2]+bt[2])/2+D*ot*.7,$=!1;for(let st of this.decks.query(St,ht,1,this._tmp)){if(st.br===y)continue;let rt=Li(St,ht,st.ax,st.az,st.bx,st.bz,this._c);if(Math.hypot(St-rt.x,ht-rt.z)<st.hw&&Math.abs(st.ya+(st.yb-st.ya)*rt.t-M.y)<1.6){$=!0;break}}if($)continue;let N=(st,rt)=>[st[0],st[1]+rt,st[2]];i(xt,bt,N(bt,1.1),N(xt,1.1),[.78,.79,.8]),this.colliders.add({ax:xt[0],az:xt[2],bx:bt[0],bz:bt[2],y0:Math.min(M.y,b.y)-1,y1:Math.max(M.y,b.y)+1.4,kind:"r",tag:null},xt[0],xt[2],bt[0],bt[2]),y.big&&this.snpWalk(y,M,b,L*ot,D*ot,R,P,i)}if(!y.low&&!y.big&&!r_.has(y.n)&&P%30===15){let ot=Math.min(this.hAt(M.x,M.z),this.water)-3;if(M.y-ot>4){let bt=[M.x-2.2,M.y-q,M.z-2.2],St=[M.x+2.2,M.y-q,M.z-2.2],ht=[M.x+2.2,M.y-q,M.z+2.2],$=[M.x-2.2,M.y-q,M.z+2.2],N=st=>[st[0],ot,st[2]];i(bt,St,N(St),N(bt),w),i(St,ht,N(ht),N(St),w),i(ht,$,N($),N(ht),w),i($,bt,N(bt),N($),w)}}}}}let r=(y,E,w,S)=>{let P=E[0]-y[0],M=E[1]-y[1],b=E[2]-y[2],C=Math.hypot(P,M,b)||1,L=-b,D=P,R=Math.hypot(L,D);R<1e-4?(L=1,D=0):(L/=R,D/=R);let z=M*D/C,U=(b*L-P*D)/C,F=-M*L/C,O=w/2,q=(V,Q,H)=>[V[0]+L*O*Q+z*O*H,V[1]+U*O*H,V[2]+D*O*Q+F*O*H],B=[[1,1],[-1,1],[-1,-1],[1,-1]];for(let V=0;V<4;V++){let Q=(V+1)%4;i(q(y,...B[V]),q(E,...B[V]),q(E,...B[Q]),q(y,...B[Q]),S)}},o=(y,E)=>Math.max(this.hAt(y,E),this.water),a=y=>{let E=this.bridges.filter(M=>M.n===y&&M.s.length>20);if(!E.length)return null;let w=E.slice().sort((M,b)=>b.s.length-M.s.length)[0],S=w.s,P=[];for(let M=0;M<S.length;M++){let b=S[Math.max(0,M-2)],C=S[Math.min(S.length-1,M+2)],L=Math.hypot(C.x-b.x,C.z-b.z)||1,D=(C.x-b.x)/L,R=(C.z-b.z)/L,z=-R,U=D,F=S[M],O=-w.hw,q=w.hw,B=F.y;for(let Q of E){if(Q===w)continue;let H=null,et=1e9;for(let ot=0;ot<Q.s.length-1;ot++){let xt=Li(F.x,F.z,Q.s[ot].x,Q.s[ot].z,Q.s[ot+1].x,Q.s[ot+1].z,this._c),bt=Math.hypot(F.x-xt.x,F.z-xt.z);bt<et&&(et=bt,H={x:xt.x,z:xt.z,y:Q.s[ot].y+(Q.s[ot+1].y-Q.s[ot].y)*xt.t})}if(!H||et>40||Math.abs((H.x-F.x)*D+(H.z-F.z)*R)>4)continue;let lt=(H.x-F.x)*z+(H.z-F.z)*U;O=Math.min(O,lt-Q.hw),q=Math.max(q,lt+Q.hw),B=Math.max(B,H.y)}let V=(O+q)/2;P.push({x:F.x+z*V,z:F.z+U*V,y:B,tx:D,tz:R,nx:z,nz:U,half:(q-O)/2,d:F.d})}return P},c=(y,E)=>{let w=0,S=y.length-1;if(E<=y[0].d)return y[0];if(E>=y[S].d)return y[S];for(;S-w>1;){let L=w+S>>1;y[L].d<=E?w=L:S=L}let P=y[w],M=y[S],b=(E-P.d)/(M.d-P.d||1),C={};for(let L of["x","z","y","tx","tz","nx","nz","half"])C[L]=P[L]+(M[L]-P[L])*b;return C.d=E,C},l=(y,E,w,S)=>[y.x+y.nx*E*w,y.y+S,y.z+y.nz*E*w],h=(y,E,w,S,P,M)=>{let b=(L,D,R)=>[y.x+y.tx*L+y.nx*D,R,y.z+y.tz*L+y.nz*D],C=[[-E,-w],[E,-w],[E,w],[-E,w]];for(let L=0;L<4;L++){let D=(L+1)%4;i(b(...C[L],S),b(...C[D],S),b(...C[D],P),b(...C[L],P),M)}i(b(-E,-w,P),b(E,-w,P),b(E,w,P),b(-E,w,P),M)},u=(y,E)=>{let w=-1,S=-1;return y.forEach((P,M)=>{P.y-o(P.x,P.z)>E&&(w<0&&(w=M),S=M)}),w<0?null:y.slice(w,S+1)},f=[.62,.6,.56],d=a("Starý most"),p=d&&u(d,2.5);if(p&&p.length>20){let y=[.4,.5,.45],E=p[0].d,w=p[p.length-1].d-E,S=Math.max(1,Math.round(w/78)),P=w/S,M=Math.max(4,Math.round(P/6.5));for(let b=0;b<S;b++){let C=null;for(let L=0;L<=M;L++){let D=L/M,R=c(d,E+b*P+D*P),z=3.4+6.2*Math.sin(Math.PI*D),U=[];for(let F of[-1,1]){let O=l(R,F,R.half+.45,.15),q=[O[0],O[1]+z,O[2]];if(U.push([O,q]),r(O,q,.32,y),C){let[B,V]=C[F<0?0:1];r(B,O,.6,y),r(V,q,.62,y),D<=.5?r(B,q,.28,y):r(V,O,.28,y)}}z>7.6&&L%2===0&&r(U[0][1],U[1][1],.26,y),C=U}if(b>0){let L=c(d,E+b*P);h(L,2.2,L.half+2.2,Math.min(this.hAt(L.x,L.z),this.water)-3,L.y-1,f)}}}let v=a("Most Apollo");if(v){let y=Math.max(...v.map(w=>w.y)),E=v.filter(w=>w.y>y-.8);if(E.length>8){let w=[.88,.89,.9],S=(E[0].d+E[E.length-1].d)/2,P=S-115.5,M=64,b=c(v,P).y,C=c(v,P+231).y;for(let L of[-1,1]){let D=null;for(let R=0;R<=M;R++){let z=R/M,U=c(v,P+z*231),F=b+(C-b)*z-1.5+37.5*4*z*(1-z),O=[U.x+U.nx*L*(U.half+1.6),F,U.z+U.nz*L*(U.half+1.6)];D&&r(D,O,2.3,w),R%2===0&&R>2&&R<M-2&&r(O,l(U,L,U.half+1.6,.4),.22,w),D=O}}for(let L of[P,P+231]){let D=c(v,L);h(D,4,D.half+3.5,Math.min(this.hAt(D.x,D.z),this.water)-3,D.y-1.6,f)}for(let L=v[0].d+30;L<v[v.length-1].d-20;L+=34){if(L>P-20&&L<P+251)continue;let D=c(v,L);D.y-o(D.x,D.z)>3&&h(D,1.4,D.half*.6,this.hAt(D.x,D.z)-2,D.y-1.6,f)}}}let g=a("Prístavný most"),m=g&&u(g,6);if(m&&m.length>20){let y=[.44,.5,.55],E=m[0].d,w=m[m.length-1].d-E,S=Math.round(w/9),P=null;for(let b=0;b<=S;b++){let C=c(g,E+b/S*w),L=Math.min(9.5,C.y-o(C.x,C.z)-1.2),D=[];for(let R of[-1,1]){let z=l(C,R,C.half+.3,-.9),U=l(C,R,C.half+.3,-L);if(D.push([U,z]),b%2===0&&r(U,z,.4,y),P){let[F,O]=P[R<0?0:1];r(O,z,.7,y),r(F,U,.7,y),b%2?r(F,z,.42,y):r(O,U,.42,y)}}r(D[0][0],D[1][0],.4,y),P=D}let M=Math.max(1,Math.round(w/105));for(let b=0;b<=M;b++){let C=c(g,E+b/M*w);h(C,2.6,C.half+1.5,Math.min(this.hAt(C.x,C.z),this.water)-3,C.y-Math.min(9.5,C.y-o(C.x,C.z)-1.2),f)}}if(this._snp=a("Most SNP"),!t.length)return;let _=new ye;_.setAttribute("position",new te(t,3)),_.setAttribute("color",new te(e,3)),_.computeVertexNormals();let x=new Pt(_,this.stoneMat);x.castShadow=x.receiveShadow=!0,x.frustumCulled=!1,this.group.add(x)}snpWalk(t,e,n,i,r,o,a,c){let u=this.hAt(e.x+i*(o+1.5),e.z+r*(o+1.5)),f=this.hAt(n.x+i*(o+1.5),n.z+r*(o+1.5)),d=e.y-3.1,p=n.y-3.1;if(d<Math.max(u,this.water)+.6||p<Math.max(f,this.water)+.6)return;let v=(b,C,L)=>[b.x+i*C,L,b.z+r*C],g=[.56,.58,.6],m=[.42,.41,.4];if(c(v(e,o,e.y),v(n,o,n.y),v(n,o+3,n.y),v(e,o+3,e.y),[.36,.37,.39]),c(v(e,o+3,e.y-.55),v(n,o+3,n.y-.55),v(n,o,n.y-.55),v(e,o,e.y-.55),g.map(b=>b*.7)),c(v(e,o+3,e.y),v(n,o+3,n.y),v(n,o+3,n.y-.55),v(e,o+3,e.y-.55),g),c(v(e,o,d),v(n,o,p),v(n,o+3,p),v(e,o+3,d),m),c(v(e,o+3,d-.3),v(n,o+3,p-.3),v(n,o,p-.3),v(e,o,d-.3),g.map(b=>b*.6)),c(v(e,o+3,d),v(n,o+3,p),v(n,o+3,p-.3),v(e,o+3,d-.3),g),c(v(e,o+3-.05,d),v(n,o+3-.05,p),v(n,o+3-.05,p+1.05),v(e,o+3-.05,d+1.05),[.66,.68,.7]),a%2===0){let b=v(e,o+3-.1,d),C=v(e,o+3-.1,e.y-.55),L=.12,D=n.x-e.x,R=n.z-e.z,z=Math.hypot(D,R)||1,U=D/z*L,F=R/z*L;if(c([b[0]-U,b[1],b[2]-F],[b[0]+U,b[1],b[2]+F],[C[0]+U,C[1],C[2]+F],[C[0]-U,C[1],C[2]-F],g),a%4===0){let O=v(n,o+3-.1,n.y-.55);c([b[0]-U,b[1],b[2]-F],[b[0]+U,b[1],b[2]+F],[O[0]+U,O[1],O[2]+F],[O[0]-U,O[1],O[2]-F],g)}}let _=v(e,o+3*.5,d),x=v(n,o+3*.5,p),y=this._snpWalkBr||(this._snpWalkBr={s:[],hw:3/2,walk:!0,n:"Most SNP – chodník"}),E={ax:_[0],az:_[2],bx:x[0],bz:x[2],ya:d,yb:p,hw:3/2-.05,br:y};this.decks.add(E,Math.min(_[0],x[0])-3,Math.min(_[2],x[2])-3,Math.max(_[0],x[0])+3,Math.max(_[2],x[2])+3);let w=v(e,o+3,0),S=v(n,o+3,0),P=v(e,o,0),M=v(n,o,0);this.colliders.add({ax:w[0],az:w[2],bx:S[0],bz:S[2],y0:Math.min(d,p)-.6,y1:Math.max(d,p)+1.4,kind:"r",tag:null},w[0],w[2],S[0],S[2]),this.colliders.add({ax:P[0],az:P[2],bx:M[0],bz:M[2],y0:Math.min(d,p)-.6,y1:Math.max(d,p)+2.4,kind:"b",tag:null},P[0],P[2],M[0],M[2]),(this.snpWalkEnds||(this.snpWalkEnds=[])).push([_[0],_[2],d,i,r,n.x-e.x,n.z-e.z])}buildPylon(){let t=this.d.pylon.map(B=>B.map(V=>[V[0]/10,V[1]/10]));if(t.length<2)return;let e=t.map(B=>{let V=0,Q=0;for(let H of B)V+=H[0],Q+=H[1];return[V/B.length,Q/B.length]}),n=new ze,i=(e[0][0]+e[1][0])/2,r=(e[0][1]+e[1][1])/2;this.pylonC=[i,r];let o=this._snp,a=0,c=0,l=-1,h=-1;if(o){let B=1e9;o.forEach((H,et)=>{let lt=Math.hypot(H.x-i,H.z-r);lt<B&&(B=lt,a=et)}),c=o[a].tx,l=o[a].tz;let V=H=>o[Math.max(0,Math.min(o.length-1,a+Math.round(H/2)))],Q=H=>this.hAt(H.x,H.z)<this.water?1:0;h=Q(V(120))+Q(V(200))>=Q(V(-120))+Q(V(-200))?1:-1}let u=c*h,f=l*h,d=-f,p=u,v=new jt({color:9343896}),g=this.water+84.6,m=12,_=new k(i-u*m,g,r-f*m),x=[];for(let B of e){let V=Math.sign((B[0]-i)*d+(B[1]-r)*p)||1,Q=this.hAt(B[0],B[1])-2,H=new k(B[0],Q,B[1]),et=new k(_.x+d*V*2.6,g,_.z+p*V*2.6),lt=new Be(1.75,3.1,H.distanceTo(et),4,1);lt.rotateY(Math.PI/4);let ot=new Pt(lt,v);ot.position.copy(H).add(et).multiplyScalar(.5),ot.quaternion.setFromUnitVectors(new k(0,1,0),et.clone().sub(H).normalize()),ot.castShadow=!0,n.add(ot),x.push({a:H,b:et,sd:V}),this.colliders.add({ax:B[0]-2.4,az:B[1]-2.4,bx:B[0]+2.4,bz:B[1]+2.4,y0:-50,y1:Q+40,kind:"b",tag:null},B[0]-3,B[1]-3,B[0]+3,B[1]+3),this.colliders.add({ax:B[0]+2.4,az:B[1]-2.4,bx:B[0]-2.4,bz:B[1]+2.4,y0:-50,y1:Q+40,kind:"b",tag:null},B[0]-3,B[1]-3,B[0]+3,B[1]+3)}{let B=x[0].a.clone().lerp(x[0].b,.93),V=x[1].a.clone().lerp(x[1].b,.93),Q=new Pt(new Ve(1.6,1.6,B.distanceTo(V)),v);Q.position.copy(B).add(V).multiplyScalar(.5),Q.lookAt(V),n.add(Q)}let y=_.x,E=_.z,w=g+2.6,S=new jt({color:11844030,side:Ue}),P=new Pt(new Xi([[.5,-4.2],[3.5,-3.9],[9,-2.6],[14.6,-.6],[15.6,0]].map(([B,V])=>new wt(B,V)),40),S),M=new Pt(new Xi([[15.6,0],[16.1,1.3],[15.7,2.5]].map(([B,V])=>new wt(B,V)),48),new jt({color:1844268,emissive:16763274,emissiveIntensity:0})),b=new Pt(new Xi([[15.7,2.5],[14.2,3.2],[9,3.6],[0,3.7]].map(([B,V])=>new wt(B,V)),40),S);for(let B of[P,M,b])B.position.set(y,w,E),B.castShadow=!0,n.add(B);this.glowMats=[M.material];let C=new jt({color:8159622}),L=new Pt(new vs(13.6,.08,4,48),C);L.rotation.x=Math.PI/2,L.position.set(y,w+4.75,E),n.add(L);let D=new Pt(new Be(3.4,3.8,2.4,16),S);D.position.set(y,w+4.9,E),n.add(D);let R=new Pt(new Be(.12,.22,9,6),C);R.position.set(y,w+10.5,E),n.add(R);let z=new Pt(new vs(16.15,.3,6,56),new tn({color:16765578}));if(z.rotation.x=Math.PI/2,z.position.set(y,w+2.55,E),this.ufoRing=z,n.add(z),o){let B=new jt({color:13225425}),V=lt=>o[Math.max(0,Math.min(o.length-1,a+Math.round(lt*h/2)))],Q=(lt,ot,xt)=>{let bt=new Pt(new Be(xt,xt,lt.distanceTo(ot),6),B);bt.position.copy(lt).add(ot).multiplyScalar(.5),bt.quaternion.setFromUnitVectors(new k(0,1,0),ot.clone().sub(lt).normalize()),bt.castShadow=!0,n.add(bt)};for(let lt of x){let ot=xt=>lt.a.clone().lerp(lt.b,xt);[[.86,238],[.8,168],[.74,98]].forEach(([xt,bt])=>{let St=V(bt);Q(ot(xt),new k(St.x+St.nx*lt.sd*(St.half+.3)*Math.sign(St.nx*d+St.nz*p||1),St.y+.3,St.z+St.nz*lt.sd*(St.half+.3)*Math.sign(St.nx*d+St.nz*p||1)),.42)}),[[.86,-64],[.8,-50],[.74,-36]].forEach(([xt,bt])=>{let St=V(bt),ht=Math.max(St.y,this.hAt(St.x,St.z))+.3,$=Math.sign(St.nx*d+St.nz*p||1);Q(ot(xt),new k(St.x+St.nx*lt.sd*(St.half+.3)*$,ht,St.z+St.nz*lt.sd*(St.half+.3)*$),.42)})}let H=V(-58),et=new Pt(new Ve(H.half*2+4,4,18),new jt({color:9341828}));et.position.set(H.x,Math.min(H.y,this.hAt(H.x,H.z)+1.6)-2.2,H.z),et.rotation.y=Math.atan2(H.tx,H.tz),n.add(et)}let U=this.snpWalkEnds||[],F=[],O=[];for(let B of U){let V=O[O.length-1];V&&Math.hypot(B[0]-V[0],B[1]-V[1])>4.5&&(F.push(O),O=[]),O.push(B)}O.length&&F.push(O);let q=new jt({color:7039592});for(let B of F)if(!(B.length<3))for(let[V,Q]of[[B[0],-1],[B[B.length-1],1]]){let H=Math.hypot(V[5],V[6])||1,et=V[5]/H*Q,lt=V[6]/H*Q,ot=V[0]+(Q>0?V[5]:0),xt=V[1]+(Q>0?V[6]:0),bt=this.hAt(ot,xt),St=V[2]-bt;if(St<.25)continue;let ht=Math.max(4,St/.16),$=ot+et*ht,N=xt+lt*ht,st=this.hAt($,N)+.02,rt={ax:ot,az:xt,bx:$,bz:N,ya:V[2],yb:st,hw:1.45,br:this._snpWalkBr};this.decks.add(rt,Math.min(ot,$)-3,Math.min(xt,N)-3,Math.max(ot,$)+3,Math.max(xt,N)+3);let mt=new Pt(new Ve(2.9,.3,Math.hypot(ht,V[2]-st)),q);mt.position.set((ot+$)/2,(V[2]+st)/2-.15,(xt+N)/2),mt.rotation.order="YXZ",mt.rotation.y=Math.atan2(et,lt),mt.rotation.x=Math.atan2(V[2]-st,ht),mt.receiveShadow=!0,n.add(mt)}n.traverse(B=>{B.frustumCulled=!1}),this.group.add(n),this.ufoPos=new k(y,w,E),this.pylonTop=_}buildRoadGraph(){let t=this.d.road.filter(l=>l.c>=1&&l.c<=4&&!l.nv),e=new Map,n=l=>l[0]*2e5+l[1];for(let l of t)l.p.forEach((h,u)=>{let f=n(h);e.set(f,(e.get(f)||0)+(u===0||u===l.p.length-1?2:1))});let i=new Map,r=l=>{let h=n(l),u=i.get(h);return u||(u={x:l[0]/10,z:l[1]/10,out:[],inn:[],id:i.size,sig:null},i.set(h,u)),u},o=[],a=l=>{for(let h=0;h<l.p.length-1;h++){let u={ax:l.p[h][0]/10,az:l.p[h][1]/10,bx:l.p[h+1][0]/10,bz:l.p[h+1][1]/10,hw:l.w/2,n:l.n};this.names.add(u,u.ax,u.az,u.bx,u.bz)}};for(let l of t){let h=0;for(let u=1;u<l.p.length;u++)if(u===l.p.length-1||e.get(n(l.p[u]))>1){let f=l.p.slice(h,u+1).map(m=>[m[0]/10,m[1]/10]),d=r(l.p[h]),p=r(l.p[u]),v=(m,_,x)=>{let y=[0],E=0;for(let S=1;S<x.length;S++)E+=Math.hypot(x[S][0]-x[S-1][0],x[S][1]-x[S-1][1]),y.push(E);let w={a:m,b:_,p:x,cum:y,L:E,r:l,lane:l.o?l.w>8?l.w/4:0:Math.min(l.w/4,1.9),v:[6,9,12,14,17][l.c]||9,id:o.length};return o.push(w),m.out.push(w),_.inn.push(w),w},g=v(d,p,f);if(!l.o){let m=v(p,d,f.slice().reverse());g.rev=m,m.rev=g}h=u}l.n&&a(l)}for(let l of this.d.road)(l.c===5||l.c===0||l.nv)&&l.n&&a(l);let c=[...i.values()];this.sigs=[];for(let l of this.d.signals){let h=l[0]/10,u=l[1]/10,f=null,d=18;for(let p of c){if(Math.abs(p.x-h)>18||Math.abs(p.z-u)>18)continue;let v=Math.hypot(p.x-h,p.z-u);v<d&&p.out.length+p.inn.length>=3&&(d=v,f=p)}f&&!f.sig&&(f.sig={phase:yn(f.id)*30,x:h,z:u},this.sigs.push(f))}for(let l of o)if(!(l.L<=.5))for(let h=0;h<l.p.length-1;h++){let u={e:l,k:h,ax:l.p[h][0],az:l.p[h][1],bx:l.p[h+1][0],bz:l.p[h+1][1]};this.edgeGrid.add(u,u.ax,u.az,u.bx,u.bz)}this.nodes=c,this.edges=o.filter(l=>l.L>.5)}nearestEdge(t,e,n=40,i=null){let r=this.edgeGrid.query(t,e,n,this._tmp),o=null,a=n,c=0;for(let l of r){let h=Li(t,e,l.ax,l.az,l.bx,l.bz,this._c),u=Math.hypot(t-h.x,e-h.z);if(i!==null){let f=Math.atan2(l.bx-l.ax,l.bz-l.az);u+=Math.abs((f-i+Math.PI*3)%(Math.PI*2)-Math.PI)*6}u<a&&(a=u,o=l,c=l.e.cum[l.k]+h.t*(l.e.cum[l.k+1]-l.e.cum[l.k]))}return o?{e:o.e,s:c,d:a}:null}signalState(t,e,n){if(!t.sig)return!0;let i=(n+t.sig.phase)%30,r=Math.abs(Math.cos(e))>Math.abs(Math.sin(e));return i<12?r:i<15?!1:i<27?!r:!1}buildPedGraph(){let t=[];for(let c of this.d.foot)t.push(c.p);for(let c of this.d.cross)t.push(c);for(let c of this.d.steps)t.push(c);for(let c of this.d.road)c.c===5&&!c.b&&t.push(c.p);let e=c=>c[0]*2e5+c[1],n=new Map;for(let c of t)c.forEach((l,h)=>n.set(e(l),(n.get(e(l))||0)+(h===0||h===c.length-1?2:1)));let i=new Map,r=c=>{let l=e(c),h=i.get(l);return h||(h={x:c[0]/10,z:c[1]/10,e:[]},i.set(l,h)),h},o=[],a=(c,l,h,u)=>{let f=0,d=[0];for(let v=1;v<c.length;v++)f+=Math.hypot(c[v][0]-c[v-1][0],c[v][1]-c[v-1][1]),d.push(f);if(f<(u?8:.5))return;let p={a:l,b:h,p:c,cum:d,L:f,sw:u};l.e.push(p),h.e.push(p),o.push(p)};for(let c of t){let l=0;for(let h=1;h<c.length;h++)(h===c.length-1||n.get(e(c[h]))>1)&&(a(c.slice(l,h+1).map(u=>[u[0]/10,u[1]/10]),r(c[l]),r(c[h]),0),l=h)}for(let c of this.d.road)if(!(c.c<1||c.c>3||c.b||c.c===3&&c.o&&c.w>9))for(let l of[1,-1]){let h=(c.w/2+1.1)*l,u=c.p.map((f,d)=>{let p=c.p[Math.max(0,d-1)],v=c.p[Math.min(c.p.length-1,d+1)],g=v[0]-p[0],m=v[1]-p[1],_=Math.hypot(g,m)||1;return[f[0]/10-m/_*h,f[1]/10+g/_*h]});a(u,{x:u[0][0],z:u[0][1],e:[]},{x:u[u.length-1][0],z:u[u.length-1][1],e:[]},1)}this.pedEdges=o;for(let c of o){let l=c.p[0],h=c.p[c.p.length-1];this.pedGrid.add(c,Math.min(l[0],h[0]),Math.min(l[1],h[1]),Math.max(l[0],h[0]),Math.max(l[1],h[1]))}}static at(t,e,n){let i=t.cum;e=he(e,0,t.L);let r=0;for(;r<i.length-2&&i[r+1]<e;)r++;let o=i[r+1]-i[r]||1,a=(e-i[r])/o,c=t.p[r],l=t.p[r+1];return n.x=c[0]+(l[0]-c[0])*a,n.z=c[1]+(l[1]-c[1])*a,n.dx=(l[0]-c[0])/o,n.dz=(l[1]-c[1])/o,n}breakProp(t,e,n){t.dead=!0;let i=new re().makeScale(0,0,0);for(let c of t.im)c.setMatrixAt(t.idx,i),c.instanceMatrix.needsUpdate=!0;let r=new ze;if(t.kind==="t"){let c=new Ht(5212732);t.im[1].instanceColor&&t.im[1].getColorAt(t.idx,c);let l=this.crownMat.clone();l.color=c,l.onBeforeCompile=this.crownMat.onBeforeCompile,r.add(new Pt(this.trunkGeo,this.trunkMat),new Pt(this.crownGeo,l))}else if(t.sign){let c=new ze;c.add(new Pt(this.signGeo[0],this.signMat[0]),new Pt(this.signGeo[1],new jt({color:t.sign[1]})),new Pt(this.signGeo[2],new jt({color:t.sign[2]}))),c.rotation.y=t.sign[0],r.add(c)}else r.add(new Pt(this.postGeo,this.postMat),new Pt(this.headGeo,new tn({color:3815994})));r.traverse(c=>{c.isMesh&&(c.castShadow=!0)}),r.position.set(t.px,t.py,t.pz),r.scale.setScalar(t.sc||1);let o=Math.hypot(e,n)||1,a={obj:r,ang:0,w:1.2+o*.12,axis:new k(n/o,0,-e/o),spin:(Math.random()-.5)*.6,t:0,tile:t.tag,max:t.kind==="t"?1.5:1.52};this.group.add(r),(this.debris||(this.debris=[])).push(a),t.kind==="p"&&t.tag&&!t.sign&&(t.tag.lampPts=t.tag.lampPts.filter(c=>Math.hypot(c[0]-t.px,c[1]-t.pz)>.5),this.lampDirty=!0)}tickDebris(t){let e=this.debris;if(!(!e||!e.length))for(let n=e.length-1;n>=0;n--){let i=e[n];i.t+=t,i.ang<i.max&&(i.w+=5.5*t*(.3+Math.sin(i.ang)),i.ang=Math.min(i.max,i.ang+i.w*t),i.obj.quaternion.setFromAxisAngle(i.axis,i.ang),i.obj.rotateY(i.spin*i.ang)),(i.t>40||i.tile&&i.tile.state!==4)&&(this.group.remove(i.obj),e.splice(n,1))}}collide(t,e,n,i,r,o=0,a=0,c=0){r.broke=null;let l=this.colliders.query(t,e,i+.5,this._tmp),h=!1;r.nx=0,r.nz=0,r.d=0,r.kind=null;for(let u=0;u<l.length;u++){let f=l[u];if(f.dead||n>f.y1||n+1.5<f.y0)continue;let d=Li(t,e,f.ax,f.az,f.bx,f.bz,this._c),p=t-d.x,v=e-d.z,g=Math.hypot(p,v);if(g<i&&f.im&&o>(f.kind==="t"?7.5:4.5)){this.breakProp(f,a,c),r.broke=f.kind;continue}if(g<i){g<1e-4&&(p=-(f.bz-f.az),v=f.bx-f.ax);let m=Math.hypot(p,v)||1,_=i-g;t+=p/m*_,e+=v/m*_,r.nx+=p/m,r.nz+=v/m,r.d=Math.max(r.d,_),r.kind=f.kind,h=!0}}if(r.x=t,r.z=e,h){let u=Math.hypot(r.nx,r.nz)||1;r.nx/=u,r.nz/=u}return h}rayHit(t,e,n,i,r){let o=(t+n)/2,a=(e+i)/2,c=Math.hypot(n-t,i-e)/2+1,l=this.colliders.query(o,a,c,this._tmp),h=1;for(let u of l){if(u.kind!=="b"&&u.kind!=="w"||r>u.y1+.5)continue;let f=a_(t,e,n,i,u.ax,u.az,u.bx,u.bz);f!==null&&f<h&&(h=f)}return h}};function a_(s,t,e,n,i,r,o,a){let c=e-s,l=n-t,h=o-i,u=a-r,f=c*u-l*h;if(Math.abs(f)<1e-9)return null;let d=((i-s)*u-(r-t)*h)/f,p=((i-s)*l-(r-t)*c)/f;return d>=0&&d<=1&&p>=0&&p<=1?d:null}var c_=ps,Xd=fi,ic=si,$i=nn,vr=Oa,yr=pa,go=wt,l_=Le,h_=ye,qd=te,u_=Pt,f_=Wi,d_=rr,p_=ii,m_=`
  out vec2 vUv;
  void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,_r="precision highp float; in vec3 position; in vec2 uv;"+m_,Yd=class{constructor(s){this.r=s;let t=s.capabilities.isWebGL2&&(s.extensions.has("EXT_color_buffer_float")||s.extensions.has("EXT_color_buffer_half_float"));this.type=t?c_:Xd,this.hdr=!!t,this.exposure={value:1},this.samples=4,this.sceneRT=new ic(4,4,{type:this.type,depthBuffer:!0,minFilter:$i,magFilter:$i,samples:this.samples}),this.ldrRT=new ic(4,4,{type:Xd,depthBuffer:!1,minFilter:$i,magFilter:$i}),this.bloom=[];for(let n=0;n<5;n++)this.bloom.push(new ic(4,4,{type:this.type,depthBuffer:!1,minFilter:$i,magFilter:$i}));this.brightMat=new vr({glslVersion:yr,uniforms:{tScene:{value:this.sceneRT.texture},uExposure:this.exposure,uTexel:{value:new go(1,1)}},vertexShader:_r,fragmentShader:`precision highp float; uniform sampler2D tScene; uniform float uExposure; uniform vec2 uTexel; in vec2 vUv; out vec4 o;
        void main(){
          vec3 s = texture(tScene, vUv + uTexel*vec2(-1.,-1.)).rgb + texture(tScene, vUv + uTexel*vec2(1.,-1.)).rgb
                 + texture(tScene, vUv + uTexel*vec2(-1.,1.)).rgb + texture(tScene, vUv + uTexel*vec2(1.,1.)).rgb;
          s = min(s*0.25*uExposure, vec3(24.0));
          float l = max(s.r, max(s.g, s.b));
          float k = max(l - 1.15, 0.0) / max(l, 1e-4);
          o = vec4(s * k, 1.0); }`,depthTest:!1,depthWrite:!1}),this.downMat=new vr({glslVersion:yr,uniforms:{tSrc:{value:null},uTexel:{value:new go(1,1)}},vertexShader:_r,fragmentShader:`precision highp float; uniform sampler2D tSrc; uniform vec2 uTexel; in vec2 vUv; out vec4 o;
        void main(){
          vec3 c = texture(tSrc, vUv).rgb * 4.0;
          c += texture(tSrc, vUv + uTexel*vec2(-1.,-1.)).rgb; c += texture(tSrc, vUv + uTexel*vec2(1.,-1.)).rgb;
          c += texture(tSrc, vUv + uTexel*vec2(-1.,1.)).rgb;  c += texture(tSrc, vUv + uTexel*vec2(1.,1.)).rgb;
          o = vec4(c/8.0, 1.0); }`,depthTest:!1,depthWrite:!1}),this.upMat=new vr({glslVersion:yr,uniforms:{tSrc:{value:null},uTexel:{value:new go(1,1)}},vertexShader:_r,fragmentShader:`precision highp float; uniform sampler2D tSrc; uniform vec2 uTexel; in vec2 vUv; out vec4 o;
        void main(){
          vec3 c = texture(tSrc, vUv + uTexel*vec2(-2.,0.)).rgb + texture(tSrc, vUv + uTexel*vec2(2.,0.)).rgb
                 + texture(tSrc, vUv + uTexel*vec2(0.,-2.)).rgb + texture(tSrc, vUv + uTexel*vec2(0.,2.)).rgb;
          c += 2.0*(texture(tSrc, vUv + uTexel*vec2(-1.,-1.)).rgb + texture(tSrc, vUv + uTexel*vec2(1.,-1.)).rgb
                 + texture(tSrc, vUv + uTexel*vec2(-1.,1.)).rgb + texture(tSrc, vUv + uTexel*vec2(1.,1.)).rgb);
          o = vec4(c/12.0, 1.0); }`,depthTest:!1,depthWrite:!1,blending:p_,transparent:!0}),this.rayRT=new ic(4,4,{type:this.type,depthBuffer:!1,minFilter:$i,magFilter:$i}),this.rays={uv:new go(.5,.5),k:0},this.rayMat=new vr({glslVersion:yr,uniforms:{tScene:{value:this.sceneRT.texture},uSunUv:{value:this.rays.uv},uK:{value:0}},vertexShader:_r,fragmentShader:`precision highp float; uniform sampler2D tScene; uniform vec2 uSunUv; uniform float uK; in vec2 vUv; out vec4 o;
        void main(){
          vec2 d = uSunUv - vUv; float L = length(d);
          vec2 st = d / 40.0; vec2 uv = vUv; float acc = 0.0, w = 1.0;
          for (int i = 0; i < 40; i++) {
            uv += st;
            vec4 s = texture(tScene, clamp(uv, 0.001, 0.999));
            acc += (1.0 - s.a) * exp(-length((uv - uSunUv) * vec2(1.6, 1.0)) * 5.0) * w;
            w *= 0.962;
          }
          acc /= 40.0;
          o = vec4(vec3(1.0, 0.82, 0.55) * acc * 1.8 * exp(-L * 1.2) * uK, 1.0); }`,depthTest:!1,depthWrite:!1}),this.gradeMat=new vr({glslVersion:yr,uniforms:{tScene:{value:this.sceneRT.texture},tBloom:{value:this.bloom[0].texture},tRays:{value:this.rayRT.texture},uRays:{value:0},uExposure:this.exposure,uBloom:{value:.55},uSat:{value:1.1},uNight:Fe.uNight},vertexShader:_r,fragmentShader:`precision highp float; uniform sampler2D tScene, tBloom, tRays; uniform float uExposure, uBloom, uSat, uNight, uRays; in vec2 vUv; out vec4 o;
        vec3 aces(vec3 c){ return clamp((c*(2.51*c+0.03))/(c*(2.43*c+0.59)+0.14), 0., 1.); }
        void main(){
          vec3 c = texture(tScene, vUv).rgb * uExposure;
          c += texture(tBloom, vUv).rgb * uBloom;
          if (uRays > 0.0) c += texture(tRays, vUv).rgb * uRays;
          c = aces(c);
          float l = dot(c, vec3(0.299,0.587,0.114));
          c = mix(vec3(l), c, uSat);
          // gentle filmic split-tone: warm highlights, cool shadows
          c *= mix(vec3(0.96,0.99,1.05), vec3(1.04,1.0,0.95), smoothstep(0.0, 0.7, l));
          c = pow(clamp(c,0.,1.), vec3(1.0/2.2));
          o = vec4(c, dot(c, vec3(0.299,0.587,0.114))); }`,depthTest:!1,depthWrite:!1}),this.finalMat=new vr({glslVersion:yr,uniforms:{tSrc:{value:this.ldrRT.texture},uTexel:{value:new go(1,1)},uFxaa:{value:1},uFlash:{value:new l_(0,0,0,0)}},vertexShader:_r,fragmentShader:`precision highp float; uniform sampler2D tSrc; uniform vec2 uTexel; uniform float uFxaa; uniform vec4 uFlash; in vec2 vUv; out vec4 o;
        void main(){
          vec4 m = texture(tSrc, vUv);
          vec3 col = m.rgb;
          if (uFxaa > 0.5) {
            float lNW = texture(tSrc, vUv + uTexel*vec2(-1.,-1.)).a, lNE = texture(tSrc, vUv + uTexel*vec2(1.,-1.)).a;
            float lSW = texture(tSrc, vUv + uTexel*vec2(-1.,1.)).a,  lSE = texture(tSrc, vUv + uTexel*vec2(1.,1.)).a;
            float lM = m.a, lMin = min(lM, min(min(lNW,lNE), min(lSW,lSE))), lMax = max(lM, max(max(lNW,lNE), max(lSW,lSE)));
            vec2 dir = vec2(-((lNW+lNE)-(lSW+lSE)), ((lNW+lSW)-(lNE+lSE)));
            float red = max((lNW+lNE+lSW+lSE)*0.03125, 0.0078125);
            dir = clamp(dir / (min(abs(dir.x), abs(dir.y)) + red), -8.0, 8.0) * uTexel;
            vec3 a = 0.5*(texture(tSrc, vUv + dir*(1./3.-.5)).rgb + texture(tSrc, vUv + dir*(2./3.-.5)).rgb);
            vec4 b4 = 0.25*(texture(tSrc, vUv + dir*-.5) + texture(tSrc, vUv + dir*.5));
            vec3 b = a*0.5 + b4.rgb;
            col = (b4.a*2.0 + dot(a, vec3(0.299,0.587,0.114)))*0.5 < lMin || dot(b, vec3(0.299,0.587,0.114)) > lMax ? a : b;
          }
          col = mix(col, uFlash.rgb, uFlash.a);
          vec2 q = vUv - 0.5; col *= 1.0 - dot(q,q)*0.42;
          o = vec4(col, 1.0); }`,depthTest:!1,depthWrite:!1});let e=new h_;e.setAttribute("position",new qd([-1,-1,0,3,-1,0,-1,3,0],3)),e.setAttribute("uv",new qd([0,0,2,0,0,2],2)),this.quad=new u_(e,this.gradeMat),this.quad.frustumCulled=!1,this.qscene=new f_,this.qscene.add(this.quad),this.qcam=new d_}setSize(s,t,e=1,n=4){let i=Math.max(16,Math.round(s*e)),r=Math.max(16,Math.round(t*e));n!==this.samples&&(this.samples=n,this.sceneRT.dispose(),this.sceneRT.samples=n),this.sceneRT.setSize(i,r),this.ldrRT.setSize(i,r);let o=i>>1,a=r>>1;this.rayRT.setSize(Math.max(2,i>>2),Math.max(2,r>>2));for(let c of this.bloom)c.setSize(Math.max(2,o),Math.max(2,a)),o>>=1,a>>=1;return this.finalMat.uniforms.uTexel.value.set(1/i,1/r),this.finalMat.uniforms.uFxaa.value=n>0?0:1,this.w=i,this.h=r,this.cw=s,this.ch=t,{aspect:s/t}}_pass(s,t){this.quad.material=s,this.r.setRenderTarget(t),this.r.render(this.qscene,this.qcam)}render(s,t){let e=this.r,n=this.bloom;e.setRenderTarget(this.sceneRT),e.render(s,t),this.brightMat.uniforms.uTexel.value.set(.5/this.w,.5/this.h),this._pass(this.brightMat,n[0]);for(let r=1;r<n.length;r++)this.downMat.uniforms.tSrc.value=n[r-1].texture,this.downMat.uniforms.uTexel.value.set(1/n[r-1].width,1/n[r-1].height),this._pass(this.downMat,n[r]);e.autoClear=!1;for(let r=n.length-1;r>0;r--)this.upMat.uniforms.tSrc.value=n[r].texture,this.upMat.uniforms.uTexel.value.set(.5/n[r].width,.5/n[r].height),this._pass(this.upMat,n[r-1]);e.autoClear=!0;let i=this.rays.k;i>.01&&(this.rayMat.uniforms.uK.value=i,this._pass(this.rayMat,this.rayRT)),this.gradeMat.uniforms.uRays.value=i>.01?1:0,this._pass(this.gradeMat,this.ldrRT),e.setRenderTarget(null),e.setViewport(0,0,this.cw,this.ch),this.quad.material=this.finalMat,e.render(this.qscene,this.qcam)}};var ft={Mesh:Pt,Group:ze,Scene:Wi,Object3D:Ye,InstancedMesh:on,Vec2:wt,Vec3:k,Vec4:Le,Mat4:re,Quat:Je,Color:Ht,Box3:sn,Geo:ye,F32:te,Attr:Se,Box:Ve,Cyl:Be,Sphere:Kn,Plane:ri,Torus:vs,Lathe:Xi,Ico:lr,Lambert:jt,Basic:tn,Standard:qi,Shader:vn,CanvasTex:Yn,DataTex:jr,Linear:nn,Nearest:en,MipLinear:qn,Additive:ii,DoubleSide:Ue,BackSide:mn,SRGB:Ce};function Zd(s){let{Fe:t,Wt:e,Tt:n,Pn:i,Ln:r,we:o,q:a,Ve:c,vt:l,Kn:h,an:u,Xs:f,Ye:d,Ge:p,Xn:v,ct:g,en:m,fn:_,Zs:x,mh:y,Zn:E,Yn:w,Ks:S,OX:P,OZ:M}=s;var b=(()=>{let C=Math.PI,L=!1,D={};function R(W,nt,X){let at=document.createElement("canvas");at.width=W,at.height=nt,X(at.getContext("2d"),W,nt);let G=new ft.CanvasTex(at);return G.colorSpace=ft.SRGB,G.anisotropy=4,G}function z(W,nt=1){return W.onBeforeCompile=X=>f(X,"","",`{ totalEmissiveRadiance += diffuseColor.rgb * lampAt(vWP) * uNight * ${nt.toFixed(2)}; }`),W}function U(W,nt){if(!W||W._gl||W.isMeshBasicMaterial)return W;W._gl=1;let X=W.name||"",at=nt!==void 0?nt:/window|glass/i.test(X)?.34:/tire|tyre|rim|trim|plate|wheel|rubber|black|grey|gray/i.test(X)?0:/head|tail/i.test(X)?.06:.07;return W.onBeforeCompile=G=>f(G,"","",`{ vec3 V_ = normalize(cameraPosition - vWP); vec3 N_ = normalize(vWN); N_ *= sign(dot(N_, V_) + 1e-4);
             vec3 R_ = reflect(-V_, N_); float f_ = pow(1.0 - max(dot(V_, N_), 0.0), 4.0);
             float sp_ = pow(max(dot(normalize(R_), normalize(uSun)), 0.0), 70.0) * (1.0 - uNight);
             R_.y = abs(R_.y) + 0.04;
             totalEmissiveRadiance += hdSky(normalize(R_), uSun, uNight) * (0.12 + 0.88 * f_) * ${at.toFixed(2)};
             totalEmissiveRadiance += vec3(1.0, 0.95, 0.85) * sp_ * ${(at*6).toFixed(2)};
             totalEmissiveRadiance += diffuseColor.rgb * lampAt(vWP) * uNight * 0.9; }`),W}function F(W){let nt=[],X=[],at=[],G=new ft.Color;for(let[ut,_t,Rt,Zt,It,ee,se]of W){let xe=new ft.Box(ut,_t,Rt).toNonIndexed();xe.translate(Zt,It,ee);let ue=xe.attributes.position.array,Ae=xe.attributes.normal.array;G.set(se);for(let Jt=0;Jt<ue.length;Jt+=3)nt.push(ue[Jt],ue[Jt+1],ue[Jt+2]),X.push(Ae[Jt],Ae[Jt+1],Ae[Jt+2]),at.push(G.r,G.g,G.b)}let j=new ft.Geo;return j.setAttribute("position",new ft.F32(nt,3)),j.setAttribute("normal",new ft.F32(X,3)),j.setAttribute("color",new ft.F32(at,3)),j}let O=null;function q(){if(!O){O=[];let W="ABCDEFGHJKLMNPRSTVXYZ",nt=["BA","BL","BT","BA","BL","BT","SC","PK","TT","MA","AA","AB"];for(let X=0;X<12;X++){let at=nt[X]+" "+(100+Math.floor(_(X*7+3)*900))+W[Math.floor(_(X*13+1)*W.length)]+W[Math.floor(_(X*17+5)*W.length)],G=R(256,64,(j,ut,_t)=>{j.fillStyle="#f5f5f0",j.fillRect(0,0,ut,_t),j.fillStyle="#1c3f9e",j.fillRect(0,0,30,_t),j.fillStyle="#fff",j.font="700 15px sans-serif",j.textAlign="center",j.fillText("SK",15,54),j.strokeStyle="#111",j.lineWidth=4,j.strokeRect(2,2,ut-4,_t-4),j.fillStyle="#111",j.font='700 42px "JetBrains Mono", monospace',j.textBaseline="middle",j.fillText(at,(ut+30)/2,_t/2+3)});O.push(new ft.Lambert({map:G,name:"Plate"}))}}return m(O)}let B={};function V(W){if(B[W])return B[W];let nt=R(512,96,(X,at,G)=>{if(W==="pz"){X.fillStyle="#f2f2f0",X.fillRect(0,0,at,G);let j=12,ut=at/j;for(let _t=0;_t<2;_t++)for(let Rt=0;Rt<j;Rt++)X.fillStyle=(Rt+_t)%2?"#0b3fa8":"#d9ea10",X.fillRect(Rt*ut,8+_t*40,ut+1,40);X.fillStyle="#0b3fa8",X.fillRect(at*.31,4,at*.38,G-8),X.fillStyle="#fff",X.font="900 54px Anton, Impact, sans-serif",X.textAlign="center",X.textBaseline="middle",X.fillText("POLÍCIA",at/2,G/2+4)}else if(W==="pz25")X.fillStyle="#101216",X.fillRect(0,10,at,G-26),X.fillStyle="#0b4fc4",X.beginPath(),X.moveTo(0,10),X.lineTo(150,10),X.lineTo(96,G-16),X.lineTo(0,G-16),X.fill(),X.beginPath(),X.moveTo(at,10),X.lineTo(at-150,10),X.lineTo(at-96,G-16),X.lineTo(at,G-16),X.fill(),X.fillStyle="#e0102a",X.fillRect(0,G-14,at,6),X.fillStyle="#f2f2f0",X.fillRect(0,0,at,8),X.fillRect(0,G-8,at,8),X.fillStyle="#fff",X.font="900 50px Anton, Impact, sans-serif",X.textAlign="center",X.textBaseline="middle",X.fillText("POLÍCIA",at/2,G/2-2);else{X.fillStyle="#f4f4f2",X.fillRect(0,0,at,G);let j=16,ut=at/j;for(let _t=0;_t<j;_t++)X.fillStyle=_t%2?"#0d3a8c":"#f4f4f2",X.fillRect(_t*ut,G-30,ut+1,22);X.fillStyle="#0d3a8c",X.fillRect(0,6,at,5),X.font="900 40px Anton, Impact, sans-serif",X.textAlign="center",X.textBaseline="middle",X.fillText("MESTSKÁ POLÍCIA",at/2,38)}});return B[W]=z(new ft.Lambert({map:nt}))}function Q(W,nt){let X=W.wid,at=W.len,G=(w.cars[W.kind]||{}).h||1.5,j=V(nt),ut=new ft.Plane(at*.86,.36);for(let se of[1,-1]){let xe=new ft.Mesh(ut,j);xe.rotation.y=se*C/2,xe.position.set(se*(X/2+.014),G>1.6?.86:.74,-.05),W.obj.add(xe)}let _t=new ft.Group,Rt=new ft.Mesh(new ft.Box(X*.62,.05,.3),new ft.Lambert({color:1382170})),Zt=new ft.Box(X*.27,.12,.26),It=new ft.Mesh(Zt,new ft.Basic({color:16719904})),ee=new ft.Mesh(Zt,new ft.Basic({color:2113791}));It.position.set(X*.16,.085,0),ee.position.set(-X*.16,.085,0),_t.add(Rt,It,ee),_t.position.set(0,G+.02,-.15),W.obj.add(_t),W.bar={red:It,blue:ee,idle:nt==="mp"},W.livery=nt}function H(W){let nt=W.bar;if(nt.idle&&!W.driver){nt.red.material.color.setRGB(.25,.3,.9),nt.blue.material.color.setRGB(.25,.3,.9);return}let X=Math.sin(a.t*14)>0;nt.red.material.color.setRGB(X?6:.3,.1,.1),nt.blue.material.color.setRGB(.1,.2,X?.3:6)}let et=null;function lt(W){if(!W||g()>.09)return;et||(et=new ft.Basic({map:R(128,48,(at,G,j)=>{at.fillStyle="#ffd21a",at.fillRect(0,0,G,j),at.fillStyle="#111",at.font="900 38px Anton, Impact, sans-serif",at.textAlign="center",at.textBaseline="middle",at.fillText("TAXI",G/2,j/2+3)})}));let nt=(w.cars[W.kind]||{}).h||1.5,X=new ft.Mesh(new ft.Box(.46,.16,.16),et);X.position.set(0,nt+.07,.1),W.obj.add(X),W.taxi=!0}let ot=6.3,xt=.5,bt=5,St=ot+xt,ht=bt*ot+(bt-1)*xt,$={list:[],edges:[],sources:[],t:1.5,max:0,geo:null,proxies:[]},N=[["1","HLAVNÁ STANICA"],["3","RAČA"],["4","DÚBRAVKA"],["4","ZLATÉ PIESKY"],["9","KARLOVA VES"],["9","RUŽINOV"],["1","PETRŽALKA"]];function st(){let W="#cf1420",nt="#17181b",X="#0b0d11",at="#8f9398",G=ot/2,j=[[2.34,.44,ot-.1,0,.34,0,nt],[2.48,.74,ot,0,.93,0,W],[2.42,1.2,ot,0,1.9,0,X],[2.48,.4,ot,0,2.7,0,W],[2.24,.14,ot,0,2.97,0,at],[1.5,.3,ot*.5,0,3.18,.3,"#b4b8bc"]],ut=[2.06,2.5,xt+.14,0,1.6,-G-xt/2,"#131315"],_t=zt=>[[2.2,.44,1,0,.34,zt*(G+.45),nt],[2.36,.74,1,0,.93,zt*(G+.48),W],[2.3,1.2,.86,0,1.9,zt*(G+.4),X],[2.36,.4,.74,0,2.7,zt*(G+.36),W],[2.1,.14,.6,0,2.97,zt*(G+.28),at],[.5,.06,.1,0,1.2,zt*(G+.99),"#f2f2f2"]],Rt=[[1.5,.3,ot*.5,0,3.18,.3,"#b4b8bc"],[.06,.06,2,.45,3.75,-.4,"#2a2b2e"],[.06,.06,2,-.45,3.75,-.4,"#2a2b2e"],[.06,.9,.06,.45,3.6,.55,"#2a2b2e"],[.06,.9,.06,-.45,3.6,.55,"#2a2b2e"],[1.7,.05,.16,0,4.18,-1.38,"#2a2b2e"]],Zt={front:F([...j,ut,..._t(1)]),mid:F([...j,ut]),midP:F([...j,ut,...Rt]),rear:F([...j,..._t(-1)])},It=ot-.3,ee=[],se=[],xe=[];for(let zt of[1,-1]){let T=zt*1.246,Y=-zt*It/2,J=zt*It/2,it=[[T,1.36,J,0,0],[T,1.36,Y,1,0],[T,2.44,Y,1,1],[T,1.36,J,0,0],[T,2.44,Y,1,1],[T,2.44,J,0,1]];for(let tt of it)ee.push(tt[0],tt[1],tt[2]),se.push(tt[3],tt[4]),xe.push(zt,0,0)}Zt.win=new ft.Geo,Zt.win.setAttribute("position",new ft.F32(ee,3)),Zt.win.setAttribute("uv",new ft.F32(se,2)),Zt.win.setAttribute("normal",new ft.F32(xe,3));let ue=zt=>(T,Y,J)=>{T.fillStyle=zt?"#000":"#0c0f13",T.fillRect(0,0,Y,J);let it=4,tt=Y/it;for(let Et=0;Et<it;Et++)if(T.fillStyle=zt?Et===1?"#fff0c8":"#ffe0a0":"#1b2630",T.fillRect(Et*tt+5,6,tt-10,J-12),zt){T.fillStyle="rgba(40,25,10,0.75)";for(let Ot=0;Ot<2;Ot++){let Yt=Et*tt+14+_(Et*9+Ot*5)*(tt-30);T.beginPath(),T.arc(Yt,J*.45,6,0,7),T.fill(),T.fillRect(Yt-8,J*.45+5,16,J)}}},Ae=U(new ft.Lambert({vertexColors:!0}),.07),Jt=new ft.Lambert({map:R(256,64,ue(!1)),emissiveMap:R(256,64,ue(!0)),emissive:new ft.Color(0,0,0)});$.geo=Zt,$.mBody=Ae,$.mWin=Jt,$.mHead=new ft.Basic({color:16773836}),$.mTail=new ft.Basic({color:16718352}),$.gLamp=new ft.Box(.3,.14,.06),$.gDisp=new ft.Plane(1.7,.3),$.disp={}}function rt(W){let nt=W[0]+W[1];return $.disp[nt]||($.disp[nt]=new ft.Basic({map:R(256,48,(X,at,G)=>{X.fillStyle="#050505",X.fillRect(0,0,at,G),X.fillStyle="#ffb020",X.font='700 30px "JetBrains Mono", monospace',X.textBaseline="middle",X.textAlign="left",X.fillText(W[0],8,G/2+2),X.font='700 22px "JetBrains Mono", monospace',X.fillText(W[1],44,G/2+2)})})),$.disp[nt]}function mt(){let W=G=>G[0]*1e5+G[1],nt=new Map;for(let G of t.d.tram){if(G.p.length<2)continue;let j=G.p.map(Rt=>[Rt[0]/10,Rt[1]/10]),ut=0;for(let Rt=1;Rt<j.length;Rt++)ut+=Math.hypot(j[Rt][0]-j[Rt-1][0],j[Rt][1]-j[Rt-1][1]);let _t={p:j,L:ut,k0:W(G.p[0]),k1:W(G.p[G.p.length-1]),next:[],dist:1e9,nin:0};$.edges.push(_t),(nt.get(_t.k0)||nt.set(_t.k0,[]).get(_t.k0)).push(_t)}for(let G of $.edges){G.next=nt.get(G.k1)||[];for(let j of G.next)j.nin++}for(let G of $.edges)G.next.length||(G.dist=G.L);for(let G=0;G<120;G++)for(let j of $.edges)for(let ut of j.next)ut.dist+j.L<j.dist&&(j.dist=ut.dist+j.L);let X=t.W,at=t.H;$.sources=$.edges.filter(G=>{if(G.nin||G.dist>1e8)return!1;let[j,ut]=G.p[0];return!0}),$.max=h?6:10,st(),Wt()}function pt(W){let nt=[],X=W,at=0,G=new Set;for(;X&&at++<110;){for(let Rt=nt.length?1:0;Rt<X.p.length;Rt++)nt.push(X.p[Rt]);G.add(X);let ut=X.next.filter(Rt=>Rt.dist<1e8);if(!ut.length)break;let _t=ut.filter(Rt=>!G.has(Rt));X=at>50||!_t.length?ut.slice().sort((Rt,Zt)=>Rt.dist-Zt.dist)[0]:m(_t)}let j=[0];for(let ut=1;ut<nt.length;ut++)j.push(j[ut-1]+Math.hypot(nt[ut][0]-nt[ut-1][0],nt[ut][1]-nt[ut-1][1]));return{p:nt,cum:j,L:j[j.length-1]}}function Vt(W,nt,X){let at=W.cum,G=0,j=at.length-2;for(nt=d(nt,0,W.L);G<j;){let It=G+j+1>>1;at[It]<=nt?G=It:j=It-1}let ut=at[G+1]-at[G]||1,_t=(nt-at[G])/ut,Rt=W.p[G],Zt=W.p[G+1];return X.x=Rt[0]+(Zt[0]-Rt[0])*_t,X.z=Rt[1]+(Zt[1]-Rt[1])*_t,X.dx=(Zt[0]-Rt[0])/ut,X.dz=(Zt[1]-Rt[1])/ut,X}function Nt(W){if(!$.sources.length)return null;let nt=m($.sources);if($.list.some(j=>j.src===nt&&j.s<ht+30))return null;let X=pt(nt);if(X.L<150)return null;let at=m(N),G={src:nt,r:X,s:W||.5,v:W?9:5,secs:[],wait:0,bell:0,obj:new ft.Group,hx:0,hz:0};for(let j=0;j<bt;j++){let ut=new ft.Group,_t=new ft.Mesh(j===0?$.geo.front:j===bt-1?$.geo.rear:j===1?$.geo.midP:$.geo.mid,$.mBody),Rt=new ft.Mesh($.geo.win,$.mWin);if(_t.castShadow=!0,_t.receiveShadow=!0,ut.add(_t,Rt),j===0){for(let It of[-.82,.82]){let ee=new ft.Mesh($.gLamp,$.mHead);ee.position.set(It,.86,ot/2+.985),ut.add(ee)}let Zt=new ft.Mesh($.gDisp,rt(at));Zt.position.set(0,2.7,ot/2+.735),ut.add(Zt)}if(j===bt-1)for(let Zt of[-.82,.82]){let It=new ft.Mesh($.gLamp,$.mTail);It.position.set(Zt,.86,-ot/2-.985),ut.add(It)}ut.visible=!1,G.obj.add(ut),G.secs.push({g:ut,x:0,y:0,z:0,h:0,on:!1,len:ot})}return e.add(G.obj),$.list.push(G),G}let I={},A={},Z={},dt={};function yt(W){let nt=t.W,X=t.H;for(let at=0;at<bt;at++){let G=W.s-at*St-ot/2,j=W.secs[at];if(G<0||G>W.r.L){j.on=!1,j.g.visible=!1;continue}Vt(W.r,G+2.3,I),Vt(W.r,G-2.3,A);let ut=(I.x+A.x)/2,_t=(I.z+A.z)/2;if(ut<1||_t<1||ut>nt-1||_t>X-1){j.on=!1,j.g.visible=!1;continue}let Rt=j.on?j.y+1.6:1e9,Zt=t.surfaceY(I.x,I.z,Rt),It=t.surfaceY(A.x,A.z,Rt);j.x=ut,j.z=_t,j.y=(Zt+It)/2,j.h=Math.atan2(I.x-A.x,I.z-A.z),j.on=!0,j.g.visible=!0,j.g.position.set(ut,j.y+.03,_t),j.g.rotation.set(0,0,0),j.g.rotateY(j.h),j.g.rotateX(Math.atan2(It-Zt,4.6))}}function vt(){l._tone(2100,1900,.22,.1,"triangle"),l._tone(2100,1900,.3,.1,"triangle",.2)}function Gt(W,nt){$.t-=W,$.t<=0&&($.t=5+g()*7,$.list.length<$.max&&Nt());let X=!s.pc()&&!nt&&a.mode==="play";$.proxies.length=0;for(let at=$.list.length-1;at>=0;at--){let G=$.list[at];Vt(G.r,G.s,Z);let j=Z.x,ut=Z.z,_t=Z.dx,Rt=Z.dz;Vt(G.r,G.s+16,dt);let Zt=Math.abs(v(Math.atan2(dt.dx,dt.dz)-Math.atan2(_t,Rt)));Vt(G.r,G.s-ht*.6,dt),Zt=Math.max(Zt,Math.abs(v(Math.atan2(dt.dx,dt.dz)-Math.atan2(_t,Rt)))*.8);let It=p(11.5,4.2,d(Zt/.6,0,1)),ee=9+G.v*G.v/4.6,se=99,xe=!0,ue=!1,Ae=(Jt,zt,T,Y,J)=>{let it=Jt-j,tt=zt-ut,Et=it*_t+tt*Rt;Et<.5||Et>ee||Math.abs(it*Rt-tt*_t)>1.3+T||Et<se&&(se=Et,xe=Y,ue=J)};if(Math.abs(j-(s.pc()?s.pc().x:o.x))<160&&Math.abs(ut-(s.pc()?s.pc().z:o.z))<160){for(let Jt of n)Ae(Jt.x,Jt.z,Jt.r,!0,Jt===s.pc());for(let Jt of i)Jt.state!=="down"&&Ae(Jt.x,Jt.z,.1,!0,!1);X&&Ae(o.x,o.z,.3,!0,!0)}if(G.ghost>0)G.ghost-=W;else for(let Jt of $.list)if(!(Jt===G||Math.abs(Jt.hx-j)>75||Math.abs(Jt.hz-ut)>75))for(let zt=3;zt<ee+2&&!(zt>se);zt+=2.5){Vt(G.r,G.s+zt,dt);let T=!1;for(let Y of Jt.secs){if(!Y.on||Math.abs(Y.x-dt.x)>5||Math.abs(Y.z-dt.z)>5)continue;let J=Math.sin(Y.h)*2.3,it=Math.cos(Y.h)*2.3;for(let tt=-1;tt<=1;tt++)if(Math.hypot(Y.x+J*tt-dt.x,Y.z+it*tt-dt.z)<1.5){T=!0;break}if(T)break}if(T){se=zt,xe=!1,ue=!1;break}}if(se<99?(It=Math.min(It,Math.sqrt(Math.max(0,2*2.5*(se-4.5)))),G.v<.6&&(G.wait+=W),xe&&G.wait>5&&(It=Math.max(It,1.8)),!xe&&G.wait>14+G.s%7&&(G.ghost=9,G.wait=0),ue&&G.bell<=0&&se<22&&(vt(),G.bell=2.6)):G.wait=Math.max(0,G.wait-W*2),G.bell>0&&(G.bell-=W),G.v=Math.max(0,G.v+d(It-G.v,-3.4*W,1.15*W)),G.s+=G.v*W,G.s-ht-6>G.r.L){e.remove(G.obj),$.list.splice(at,1);continue}G.hx=j,G.hz=ut,G.dx=_t,G.dz=Rt,yt(G);for(let Jt of G.secs)Jt.on&&$.proxies.push(Jt)}nt||Ct(X)}function Ct(W){let nt=[-2.3,0,2.3];for(let X of $.list){for(let G of n){if(Math.abs(G.x-X.hx)>46||Math.abs(G.z-X.hz)>46)continue;let j=Math.sin(G.h),ut=Math.cos(G.h);for(let _t of X.secs){if(!_t.on||Math.abs(G.y-_t.y)>3||Math.abs(G.x-_t.x)>9||Math.abs(G.z-_t.z)>9)continue;let Rt=Math.sin(_t.h),Zt=Math.cos(_t.h);for(let It of nt)for(let ee of[G.off,-G.off]){let se=G.x+j*ee-(_t.x+Rt*It),xe=G.z+ut*ee-(_t.z+Zt*It),ue=Math.hypot(se,xe),Ae=1.3+G.r;if(ue>=Ae||ue<1e-4)continue;se/=ue,xe/=ue,G.x+=se*(Ae-ue),G.z+=xe*(Ae-ue);let Jt=(G.vx-Rt*X.v)*se+(G.vz-Zt*X.v)*xe;Jt<0&&(G.vx-=1.35*Jt*se,G.vz-=1.35*Jt*xe,G.w+=(ee>0?1:-1)*Jt*.04*(se*ut-xe*j>0?1:-1),-Jt>3.5&&(G.dmg+=-Jt*3,G===s.pc()&&(l.crash(-Jt),y(-Jt*.03),X.hitPl||(X.hitPl=1,x(1,"zrážka s električkou"))))),G.parked&&(G.parked=!1),G.hitT=3}}}let at=W?[o,...i]:i;for(let G of at){let j=G===o,ut=j?o.x:G.x,_t=j?o.z:G.z;if(!(Math.abs(ut-X.hx)>46||Math.abs(_t-X.hz)>46))for(let Rt of X.secs){if(!Rt.on||Math.abs(ut-Rt.x)>6||Math.abs(_t-Rt.z)>6)continue;let Zt=Math.sin(Rt.h),It=Math.cos(Rt.h),ee=ut-Rt.x,se=_t-Rt.z,xe=d(ee*Zt+se*It,-ot/2-.6,ot/2+.6),ue=Rt.x+Zt*xe,Ae=Rt.z+It*xe,Jt=ut-ue,zt=_t-Ae,T=Math.hypot(Jt,zt),Y=1.55;T>=Y||(T<.001&&(Jt=It,zt=-Zt,T=1),Jt/=T,zt/=T,j?(o.x=ue+Jt*Y,o.z=Ae+zt*Y,X.v>2.5&&E.hurtT<=0&&(a.hp-=X.v*4.5,E.hurtT=1,l.crash(X.v*.6),c.flash("#ff2a2a",.4))):G.state!=="down"&&(X.v>2.2?(G.knock(Zt*X.v*.6+Jt*2,It*X.v*.6+zt*2,X.v>7),l.thud()):(G.p.x=ue+Jt*Y,G.p.z=Ae+zt*Y)))}}}}function Wt(){let W=$.edges.filter(ue=>Math.hypot(ue.p[0][0]-(554+P),ue.p[0][1]-(713+M))<25&&!ue.nin);if(!W.length)return;let nt=W[0],X=nt.p[0],at=nt.p[1],G=Math.hypot(at[0]-X[0],at[1]-X[1])||1,j=(at[0]-X[0])/G,ut=(at[1]-X[1])/G,_t=X[0]-ut*1.8-j*1.5,Rt=X[1]+j*1.8-ut*1.5,Zt=t.hAt(X[0]+j*6,X[1]+ut*6),It=new ft.Group,ee=z(new ft.Lambert({vertexColors:!0})),se=new ft.Mesh(F([[1.3,7.4,2.4,-5.6,3.7,0,"#8d877b"],[1.3,7.4,2.4,5.6,3.7,0,"#8d877b"],[12.5,1.6,2.6,0,7.6,0,"#989284"],[13.4,.5,3,0,8.6,0,"#7d776c"],[20,9,.6,0,4.2,-1.3,"#6f6a60"]]),ee),xe=new ft.Mesh(new ft.Plane(9.9,6.8),new ft.Basic({color:197379}));xe.position.set(0,3.4,-.95),se.castShadow=se.receiveShadow=!0,It.add(se,xe),It.position.set(_t,Zt-.4,Rt),It.rotation.y=Math.atan2(j,ut),t.group.add(It)}let gt={on:!1,acc:0,fineT:0,fastT:0,cool:0,told:!1,el:null,entries:[],boll:null};function fe(){let W=t.d.zone;if(!W)return;let nt=atob(W.b),X=new Uint8Array(nt.length);for(let at=0;at<nt.length;at++)X[at]=nt.charCodeAt(at);gt.bits=X,gt.N=W.n,gt.x0=W.x,gt.z0=W.z,gt.s=W.s}function Mt(W,nt){let X=gt.N;if(!X)return!1;let at=Math.floor((W-gt.x0)/gt.s),G=Math.floor((nt-gt.z0)/gt.s);if(at<0||G<0||at>=X||G>=X)return!1;let j=G*X+at;return!!(gt.bits[j>>3]>>7-(j&7)&1)}function Pe(){fe();let W=T=>T[0]*1e5+T[1],nt=new Set;for(let T of t.d.road)if(T.c>=1&&T.c<=4&&!T.nv)for(let Y of T.p)nt.add(W(Y));let X=[];for(let T of t.d.road)if(!(T.c!==5||T.p.length<2))for(let Y of[0,1]){let J=T.p[Y?T.p.length-1:0],it=T.p[Y?T.p.length-2:1];if(!nt.has(W(J)))continue;let tt=J[0]/10,Et=J[1]/10,Ot=it[0]/10-tt,Yt=it[1]/10-Et,$t=Math.hypot(Ot,Yt);if($t<3)continue;Ot/=$t,Yt/=$t;let ne=3;for(;ne<Math.min($t,16)&&!Mt(tt+Ot*ne,Et+Yt*ne);)ne+=1.5;if(!Mt(tt+Ot*ne,Et+Yt*ne))continue;let Tt=tt+Ot*(ne+1.2),Xt=Et+Yt*(ne+1.2);X.some(Qt=>Math.hypot(Qt.x-Tt,Qt.z-Xt)<9)||ie(Tt,Xt,4.5)||X.push({x:Tt,z:Xt,dx:Ot,dz:Yt,down:0,tgt:0})}if(gt.entries=X,!X.length)return;let at=R(160,208,(T,Y,J)=>{T.fillStyle="#f4f4f2",T.fillRect(0,0,Y,J),T.strokeStyle="#111",T.lineWidth=4,T.strokeRect(3,3,Y-6,J-6),T.fillStyle="#111",T.font="900 22px Anton, Impact, sans-serif",T.textAlign="center",T.fillText("PEŠIA ZÓNA",Y/2,30),T.fillStyle="#1456b8",T.beginPath(),T.arc(Y/2,92,50,0,7),T.fill(),T.fillStyle="#fff",T.beginPath(),T.arc(Y/2+4,62,9,0,7),T.fill(),T.strokeStyle="#fff",T.lineWidth=9,T.lineCap="round",T.beginPath(),T.moveTo(Y/2+2,76),T.lineTo(Y/2-2,104),T.lineTo(Y/2-16,130),T.moveTo(Y/2-2,104),T.lineTo(Y/2+14,128),T.moveTo(Y/2+2,82),T.lineTo(Y/2+20,96),T.moveTo(Y/2+2,82),T.lineTo(Y/2-18,92),T.stroke(),T.fillStyle="#111",T.font="700 15px sans-serif",T.fillText("ZÁSOBOVANIE",Y/2,166),T.font="900 22px sans-serif",T.fillText("6 – 9 h",Y/2,192)}),G=z(new ft.Lambert({color:9080208})),j=z(new ft.Lambert({map:at})),ut=X.length,_t=new ft.InstancedMesh(new ft.Box(.7,.91,.04),[G,G,G,G,j,G],ut),Rt=new ft.InstancedMesh(new ft.Cyl(.035,.035,2.9,6),G,ut),Zt=new ft.Mat4,It=new ft.Quat,ee=new ft.Vec3,se=new ft.Vec3(1,1,1),xe=new ft.Vec3(0,1,0);X.forEach((T,Y)=>{let J=T.x-T.dz*3.4-T.dx*.6,it=T.z+T.dx*3.4-T.dz*.6;t.collide(J,it,t.hAt(J,it),.5,D)&&(J=D.x,it=D.z);let tt=t.hAt(J,it);It.setFromAxisAngle(xe,Math.atan2(-T.dx,-T.dz)),Zt.compose(ee.set(J,tt+2.5,it),It,se),_t.setMatrixAt(Y,Zt),Zt.compose(ee.set(J+T.dx*.045,tt+1.45,it+T.dz*.045),It,se),Rt.setMatrixAt(Y,Zt),t.colliders.add({ax:J-.06,az:it,bx:J+.06,bz:it,y0:tt-2,y1:tt+3,kind:"p"},J-.2,it-.2,J+.2,it+.2),T.y=t.hAt(T.x,T.z)}),_t.castShadow=Rt.castShadow=!0,t.group.add(_t,Rt);let ue=new ft.Cyl(.11,.11,.9,10),Ae=z(new ft.Lambert({color:13225168})),Jt=new ft.InstancedMesh(ue,Ae,ut*3),zt=new ft.InstancedMesh(new ft.Cyl(.115,.115,.07,10),new ft.Basic({color:16726815}),ut*3);Jt.castShadow=!0,gt.boll=Jt,gt.cap=zt,gt.M=Zt,gt.P=ee,gt.Q=new ft.Quat,gt.S=se,X.forEach((T,Y)=>ge(Y,0)),t.group.add(Jt,zt)}function ge(W,nt){let X=gt.entries[W];for(let at=0;at<3;at++){let G=(at-1)*1.7,j=X.x-X.dz*G,ut=X.z+X.dx*G,_t=t.hAt(j,ut)-nt*.86;gt.M.compose(gt.P.set(j,_t+.45,ut),gt.Q,gt.S),gt.boll.setMatrixAt(W*3+at,gt.M),gt.M.compose(gt.P.set(j,_t+.86,ut),gt.Q,gt.S),gt.cap.setMatrixAt(W*3+at,gt.M)}gt.boll.instanceMatrix.needsUpdate=!0,gt.cap.instanceMatrix.needsUpdate=!0}function le(W){let nt=s.pc(),X=nt?nt.x:o.x,at=nt?nt.z:o.z;gt.acc=d(gt.acc+(Mt(X,at)?W:-W)*2.5,0,1),gt.acc>=1?gt.on=!0:gt.acc<=0&&(gt.on=!1),b.zoneNow=gt.on;let G=a.tod>=6&&a.tod<9,j=gt.el||(gt.el=document.getElementById("zone"));if(j){let ut=s.sandbox?gt.on?"PEŠIA ZÓNA":"":gt.on?nt?G?"PEŠIA ZÓNA · zásobovanie do 9:00 · max 20 km/h":"PEŠIA ZÓNA · autám vjazd zakázaný":"PEŠIA ZÓNA":"";gt._txt!==ut&&(gt._txt=ut,j.textContent=ut,j.hidden=!ut,j.classList.toggle("bad",!!nt&&gt.on&&!G))}if(gt.cool>0&&(gt.cool-=W),nt&&gt.on&&a.mode==="play"){if(gt.told||(gt.told=!0,c.toast("Pešia zóna: autá len 6:00–9:00 (zásobovanie), max 20 km/h")),!G&&(gt.fineT+=W,gt.fineT>6)){if(gt.fineT=-22,!s.sandbox){let ut=Math.min(50,Math.floor(a.money));a.money-=ut,c.toast("Mestská polícia: jazda v pešej zóne · pokuta "+(ut?"−"+ut+" €":"50 € (nemáš z čoho)"))}l._tone(660,330,.3,.14,"square")}nt.speed*3.6>26?(gt.fastT+=W,gt.fastT>1.2&&gt.cool<=0&&(gt.cool=16,gt.fastT=0,x(1,"rýchla jazda v pešej zóne"))):gt.fastT=0}else gt.fineT>0?gt.fineT=0:gt.fineT<0&&(gt.fineT=Math.min(0,gt.fineT+W));if(gt.boll)for(let ut=0;ut<gt.entries.length;ut++){let _t=gt.entries[ut];_t.tgt=nt&&Math.abs(nt.x-_t.x)<11&&Math.abs(nt.z-_t.z)<11?1:0,_t.down!==_t.tgt&&(_t.down=d(_t.down+(_t.tgt>_t.down?1:-1)*W*2.2,0,1),ge(ut,_t.down))}}function ie(W,nt,X){for(let at of $.edges){let G=at.p;for(let j=0;j<G.length-1;j++){let ut=G[j][0],_t=G[j][1],Rt=G[j+1][0],Zt=G[j+1][1];if(Math.min(ut,Rt)-X>W||Math.max(ut,Rt)+X<W||Math.min(_t,Zt)-X>nt||Math.max(_t,Zt)+X<nt)continue;let It=Rt-ut,ee=Zt-_t,se=d(((W-ut)*It+(nt-_t)*ee)/(It*It+ee*ee||1),0,1);if(Math.hypot(ut+It*se-W,_t+ee*se-nt)<X)return!0}}return!1}function Kt(){let W=[],nt=new s.SGrid(12),X=[],at=h?120:200;for(let zt of t.d.road){if(zt.c!==5||W.length>=at||!Mt(zt.p[0][0]/10,zt.p[0][1]/10)&&!Mt(zt.p[zt.p.length-1][0]/10,zt.p[zt.p.length-1][1]/10))continue;let T=zt.p.map(J=>[J[0]/10,J[1]/10]),Y=Math.floor(T[0][0]*7+T[0][1]*13);for(let J=0;J<T.length-1;J++){let it=T[J][0],tt=T[J][1],Et=T[J+1][0]-it,Ot=T[J+1][1]-tt,Yt=Math.hypot(Et,Ot);if(!(Yt<5)){Et/=Yt,Ot/=Yt;for(let $t=4+_(Y+J)*4;$t<Yt-3;$t+=7.5){let ne=_(Y*3+J*31+Math.floor($t));if(ne>.5)continue;let Tt=ne<.25?1:-1,Xt=2.1,Qt=it+Et*$t-Ot*Xt*Tt,de=tt+Ot*$t+Et*Xt*Tt;if(Qt<5||de<5||Qt>t.W-5||de>t.H-5||!Mt(Qt,de))continue;let Re=t.hAt(Qt,de);if(t.surfaceY(Qt,de)>Re+.3||Math.abs(t.hAt(Qt+1.5,de)-Re)>.25||Math.abs(t.hAt(Qt,de+1.5)-Re)>.25||t.collide(Qt,de,Re,1.7,D)||gt.entries.some(ke=>Math.hypot(ke.x-Qt,ke.z-de)<9)||ie(Qt,de,3.6)||nt.query(Qt,de,4.2,X).some(ke=>Math.hypot(ke.x-Qt,ke.z-de)<4.2))continue;let Hn={x:Qt,y:Re,z:de,a:Math.atan2(Et,Ot),k:W.length};nt.add(Hn,Qt,de,Qt,de),W.push(Hn)}}}}if(!W.length)return;let G=W.length,j=new ft.Cyl(.06,1.5,.55,8),ut=z(new ft.Lambert({color:16777215,flatShading:!0}),.9),_t=F([[.05,2.5,.05,0,1.25,0,"#3a3b3d"],[.5,.06,.5,0,.03,0,"#2c2d2f"],[.78,.045,.78,0,.74,0,"#5a4632"],[.4,.05,.4,.78,.45,0,"#2f2a26"],[.05,.45,.4,.98,.68,0,"#2f2a26"],[.4,.05,.4,-.78,.45,0,"#2f2a26"],[.05,.45,.4,-.98,.68,0,"#2f2a26"],[.04,.45,.04,.62,.22,.16,"#232323"],[.04,.45,.04,.94,.22,-.16,"#232323"],[.04,.45,.04,-.62,.22,.16,"#232323"],[.04,.45,.04,-.94,.22,-.16,"#232323"]]),Rt=new ft.InstancedMesh(j,ut,G),Zt=new ft.InstancedMesh(_t,z(new ft.Lambert({vertexColors:!0})),G),It=new ft.Mat4,ee=new ft.Quat,se=new ft.Vec3,xe=new ft.Vec3(1,1,1),ue=new ft.Vec3(0,1,0),Ae=new ft.Color,Jt=["#efe6cf","#efe6cf","#b3261e","#1f4d3a","#1e2f55","#e8e2d4","#c9a227","#7a1f2b"];W.forEach((zt,T)=>{ee.setFromAxisAngle(ue,zt.a+(_(T*3)-.5)*.5),It.compose(se.set(zt.x,zt.y,zt.z),ee,xe),Zt.setMatrixAt(T,It),It.compose(se.set(zt.x,zt.y+2.5,zt.z),ee,xe),Rt.setMatrixAt(T,It),Rt.setColorAt(T,Ae.set(Jt[Math.floor(_(Math.floor(zt.x/26)*31+Math.floor(zt.z/26)*17)*Jt.length)])),t.colliders.add({ax:zt.x-.3,az:zt.z,bx:zt.x+.3,bz:zt.z,y0:zt.y-1,y1:zt.y+2.4,kind:"p"},zt.x-.5,zt.z-.5,zt.x+.5,zt.z+.5)}),Rt.castShadow=Zt.castShadow=!0,Rt.receiveShadow=!0,t.group.add(Rt,Zt),b.terraceN=G}function me(){let W=(t.fountains||[]).filter(at=>at.area>14);if(!W.length)return;let nt=z(new ft.Lambert({color:10130566,flatShading:!0})),X=new ft.Shader({uniforms:{uTime:u.uTime,uNight:u.uNight},transparent:!0,depthWrite:!1,side:ft.DoubleSide,vertexShader:"varying vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec2 vU; uniform float uTime; uniform float uNight;
            float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)))*43758.5453); }
            void main(){
              float col = floor(vU.x * 28.0);
              float a = smoothstep(0.25, 1.0, fract(vU.y * 2.5 + uTime * (1.3 + 0.5*h(vec2(col, 1.0))) + h(vec2(col, 7.0))));
              a *= 0.55 * smoothstep(0.0, 0.12, vU.y) * smoothstep(1.0, 0.75, vU.y) * step(0.35, h(vec2(col, 3.0)));
              gl_FragColor = vec4(vec3(0.82, 0.9, 0.96) * mix(1.0, 0.16, uNight), a);
            }`});for(let at of W){if(at.noTop){let se=new ft.Mesh(new ft.Cyl(.5,3.4,4.6,18,1,!0),X);se.position.set(at.x,at.y+2.3,at.z),t.group.add(se);continue}let G=at.area>60,j=G?1.5:1,ut=new ft.Group,_t=new ft.Mesh(new ft.Cyl(.22*j,.36*j,1.9*j,8),nt),Rt=new ft.Mesh(new ft.Cyl(.95*j,.28*j,.32*j,10),nt),Zt=new ft.Mesh(new ft.Cyl(.1*j,.2*j,.9*j,6),nt),It=new ft.Mesh(new ft.Sphere(.2*j,8,6),nt),ee=new ft.Mesh(new ft.Cyl(.9*j,1.05*j,1.95*j,14,1,!0),X);_t.position.y=.95*j,Rt.position.y=2.05*j,Zt.position.y=2.6*j,It.position.y=3.15*j,ee.position.y=1.02*j,_t.castShadow=Rt.castShadow=!0,ut.add(_t,Rt,Zt,It,ee),ut.position.set(at.x,at.y-.1,at.z),t.group.add(ut)}}function Ne(){let W=1031.2+P,nt=766+M,X=t.hAt(W,nt),at=Math.atan2(-10.8,-16.2),G=new ft.Group,j="#e3c56d",ut="#d9d2bf",_t=new ft.Mesh(F([[6.8,31,6.8,0,15.5,0,j],[7.3,.5,7.3,0,9.2,0,ut],[7.3,.5,7.3,0,20.4,0,ut],[8,.7,8,0,31.2,0,ut],[8,1,.25,0,32,3.9,"#3a3a3a"],[8,1,.25,0,32,-3.9,"#3a3a3a"],[.25,1,8,3.9,32,0,"#3a3a3a"],[.25,1,8,-3.9,32,0,"#3a3a3a"],[1.3,2.6,.2,0,13.5,3.45,"#1d232b"],[1.3,2.6,.2,0,13.5,-3.45,"#1d232b"],[.2,2.6,1.3,3.45,13.5,0,"#1d232b"],[.2,2.6,1.3,-3.45,13.5,0,"#1d232b"]]),z(new ft.Lambert({vertexColors:!0}))),Rt=z(new ft.Lambert({color:14927213,flatShading:!0})),Zt=z(new ft.Lambert({color:5084288,flatShading:!0})),It=new ft.Lambert({color:14266938,emissive:3812360}),ee=(Tt,Xt,Qt)=>{let de=new ft.Mesh(Tt,Xt);return de.position.y=Qt,de.castShadow=!0,G.add(de),de};_t.castShadow=_t.receiveShadow=!0,G.add(_t),ee(new ft.Cyl(2.9,3.1,5.2,8),Rt,34.1),ee(new ft.Cyl(1.5,3.5,3.6,8),Zt,38.5),ee(new ft.Cyl(1.25,1.25,2.2,8),Rt,41.4),ee(new ft.Cyl(.9,1.7,1.6,8),Zt,43.3),ee(new ft.Cyl(.05,.8,5.2,8),Zt,46.7),ee(new ft.Sphere(.35,8,6),It,49.4);let se=R(128,128,(Tt,Xt,Qt)=>{Tt.fillStyle="#f3efe2",Tt.beginPath(),Tt.arc(64,64,60,0,7),Tt.fill(),Tt.strokeStyle="#222",Tt.lineWidth=5,Tt.stroke();for(let de=0;de<12;de++){let Re=de/12*C*2;Tt.beginPath(),Tt.moveTo(64+Math.sin(Re)*46,64-Math.cos(Re)*46),Tt.lineTo(64+Math.sin(Re)*54,64-Math.cos(Re)*54),Tt.stroke()}Tt.lineWidth=6,Tt.lineCap="round",Tt.beginPath(),Tt.moveTo(64,64),Tt.lineTo(88,50),Tt.moveTo(64,64),Tt.lineTo(56,22),Tt.stroke()}),xe=new ft.Basic({map:se,transparent:!0});for(let Tt=0;Tt<4;Tt++){let Xt=new ft.Mesh(new ft.Plane(3.4,3.4),xe),Qt=Tt*C/2;Xt.position.set(Math.sin(Qt)*3.43,25.6,Math.cos(Qt)*3.43),Xt.rotation.y=Qt,G.add(Xt)}G.position.set(W,X-.5,nt),G.rotation.y=at,t.group.add(G);let ue=Math.cos(at)*3.4,Ae=Math.sin(at)*3.4,Jt=[[W+ue+Ae,nt-Ae+ue],[W+ue-Ae,nt-Ae-ue],[W-ue-Ae,nt+Ae-ue],[W-ue+Ae,nt+Ae+ue]];for(let Tt=0;Tt<4;Tt++){let Xt=Jt[Tt],Qt=Jt[(Tt+1)%4];t.colliders.add({ax:Xt[0],az:Xt[1],bx:Qt[0],bz:Qt[1],y0:X-50,y1:X+31,kind:"b"},Xt[0],Xt[1],Qt[0],Qt[1])}let zt=0,T=0,Y=!1;for(let[Tt,Xt]of[[997.5,771.5],[993,776],[1001,767],[990,770],[1e3,778],[986,782],[1004,762],[995,764]].map(Qt=>[Qt[0]+P,Qt[1]+M]))if(Mt(Tt,Xt)&&!t.collide(Tt,Xt,t.hAt(Tt,Xt),5.6,D)){zt=Tt,T=Xt,Y=!0;break}if(!Y)return;let J=Math.min(t.hAt(zt,T),t.hAt(zt+4,T),t.hAt(zt-4,T),t.hAt(zt,T+4),t.hAt(zt,T-4)),it=z(new ft.Lambert({color:10130566,flatShading:!0})),tt=new ft.Group,Et=new ft.Mesh(new ft.Cyl(4.7,4.9,.85,16),it),Ot=new ft.Mesh(new ft.Cyl(4.35,4.35,.03,16),t.waterMat||new ft.Lambert({color:2903898})),Yt=new ft.Mesh(new ft.Cyl(.5,.75,5.2,8),it),$t=new ft.Mesh(new ft.Cyl(.9,.5,.5,8),it),ne=new ft.Mesh(F([[.55,1.1,.4,0,.55,0,"#8f897b"],[.75,.75,.45,0,1.45,0,"#989284"],[.36,.4,.36,0,2.05,0,"#a39d8e"],[.1,2,.1,.5,1.2,.1,"#77726a"],[.5,.7,.08,-.35,1.3,.26,"#8a8478"]]),z(new ft.Lambert({vertexColors:!0})));Et.position.y=.42,Ot.position.y=.86,Yt.position.y=3,$t.position.y=5.8,ne.position.y=6.05,Et.castShadow=Yt.castShadow=ne.castShadow=!0,Et.receiveShadow=!0,tt.add(Et,Ot,Yt,$t,ne),tt.position.set(zt,J-.05,T),t.group.add(tt);for(let Tt=0;Tt<10;Tt++){let Xt=Tt/10*C*2,Qt=(Tt+1)/10*C*2,de=[zt+Math.sin(Xt)*4.8,T+Math.cos(Xt)*4.8],Re=[zt+Math.sin(Qt)*4.8,T+Math.cos(Qt)*4.8];t.colliders.add({ax:de[0],az:de[1],bx:Re[0],bz:Re[1],y0:J-2,y1:J+1.3,kind:"w"},de[0],de[1],Re[0],Re[1])}(t.fountains||(t.fountains=[])).push({x:zt,z:T,y:J+.75,area:30,noTop:!0,spray:1})}function Ze(){let W=1038.6+P,nt=849.4+M;for(let It=0;It<8&&t.collide(W,nt,t.hAt(W,nt),1.2,D);It++)W=D.x,nt=D.z;let X=t.hAt(W,nt),at=z(new ft.Lambert({color:5192994}),1.2),G=z(new ft.Lambert({color:1710620})),j=new ft.Group,ut=(It,ee,se,xe,ue,Ae=0,Jt=0)=>{let zt=new ft.Mesh(It,ee);return zt.position.set(se,xe,ue),zt.rotation.set(Ae,0,Jt),zt.castShadow=!0,j.add(zt),zt};ut(new ft.Cyl(.52,.52,.05,16),G,0,.025,0),ut(new ft.Torus(.5,.05,6,18),at,0,.05,0,C/2),ut(new ft.Cyl(.5,.5,.04,16),at,-.35,.3,-.42,.9,.2),ut(new ft.Box(.5,.2,.26),at,0,.13,-.1),ut(new ft.Box(.56,.12,.2),at,0,.11,.22),ut(new ft.Sphere(.15,10,8),at,0,.3,.12),ut(new ft.Cyl(.19,.2,.07,12),at,0,.4,.1),ut(new ft.Sphere(.16,10,6,0,C*2,0,C/2),at,0,.41,.1);let _t=R(128,128,(It,ee,se)=>{It.fillStyle="#1456b8",It.beginPath(),It.arc(ee/2,se/2,62,0,7),It.fill(),It.fillStyle="#ffd21a",It.beginPath(),It.arc(ee/2,se/2,54,0,7),It.fill(),It.fillStyle="#111",It.font="900 30px Anton, Impact, sans-serif",It.textAlign="center",It.fillText("MAN",ee/2,50),It.fillText("AT WORK",ee/2,88)});ut(new ft.Cyl(.03,.03,2.2,6),G,1.1,1.1,-.3);let Rt=ut(new ft.Cyl(.3,.3,.03,18),[G,new ft.Basic({map:_t}),G],1.1,2.3,-.3,C/2);Rt.rotation.z=0,j.position.set(W,X,nt),j.rotation.y=-.6,t.group.add(j),t.colliders.add({ax:W-.3,az:nt,bx:W+.3,bz:nt,y0:X-1,y1:X+.5,kind:"p"},W-.5,nt-.5,W+.5,nt+.5);let Zt={ax:W-.5,az:nt,bx:W+.5,bz:nt,hw:2.5,n:"Čumil"};t.names.add(Zt,W-3,nt-3,W+3,nt+3),oe[0][1]=W,oe[0][2]=nt}let oe=[["Čumil",1038.6,849.4,14],["Michalská brána",875.5,598.2,24],["Hlavné námestie a Stará radnica",1016,778,30],["Primaciálny palác",1094,722,34],["Dóm svätého Martina",750.5,948,38],["Bratislavský hrad",388,946,75],["Slovenské národné divadlo",1105,920,36],["Reduta",1118,1062,42],["Modrý kostolík",1438.5,433.8,36],["Prezidentský palác",945,175,50],["Most SNP a UFO",713.7,1516.8,45],["Stará tržnica",1217.7,668.9,40],["Slovenská národná galéria",1015,1175,40],["Slovenské národné múzeum",1368,1141,46],["Hotel Kyjev",1488,493,40],["Mestské kúpele Grössling",1306,1076,40]];for(let W of oe)W[1]+=P,W[2]+=M;for(let W of s.moreLandmarks||[])oe.push(W);let At=new Set;function K(){try{for(let W of JSON.parse(localStorage.getItem("gtb3d-pamiatky")||"[]"))At.add(W)}catch{}window.__gtbLM=(W,nt)=>{for(let X of oe)W(X[1],X[2],At.has(X[0])?"#7dff6a":"#ffffff",nt/150)}}let Ft=0;function kt(W){if(Ft-=W,Ft>0||a.mode!=="play")return;Ft=.4;let nt=s.pc()?s.pc().x:o.x,X=s.pc()?s.pc().z:o.z;for(let at of oe){if(At.has(at[0])||Math.hypot(at[1]-nt,at[2]-X)>at[3])continue;At.add(at[0]);try{localStorage.setItem("gtb3d-pamiatky",JSON.stringify([...At]))}catch{}let G=At.size===oe.length,j=G?1500:60;a.money+=j,c.big(G?"CELÁ BRATISLAVA":"OBJAVENÉ",s.sandbox?`${at[0]} · ${At.size}/${oe.length}`:`${at[0]} · ${At.size}/${oe.length} · +${j} €`,"#ffcc33",3),l.win();break}}function ce(){let W=[[1089+P,725.6+M,2]];for(let[nt,X,at]of W){if(t.collide(nt,X,t.hAt(nt,X),2.2,D)&&(nt=D.x,X=D.z),t.collide(nt,X,t.hAt(nt,X),1.2,D))continue;let G=S("fabka",nt,X,at,"#f3f4f5");G.parked=G.keep=!0,G.mp=!0,Q(G,"mp")}}return{zoneNow:!1,plateMat:q,gloss:U,livery:Q,flash:H,maybeTaxi:lt,inZone:Mt,trams:$,zone:gt,landmarks:oe,patchData(W){for(let nt of W.bld)nt.n==="Kostol sv. Alžbety"&&(nt.c="#9cc4e8",nt.rc="#5f86b4")},init(){let W=(nt,X)=>{try{X()}catch(at){console.error("X3 "+nt,at)}};W("trams",mt),W("zone",Pe),W("cumil",Ze),W("radnica",Ne),W("terraces",Kt),W("fountains",me),s.sandbox||W("patrol",ce),W("landmarks",K),W("prewarm",()=>{for(let nt=0;nt<40&&$.list.length<Math.min(5,$.max);nt++){let X=Nt(1);X&&(X.s=60+g()*Math.max(10,X.r.L-200),yt(X))}}),L=!0},obst(){return L&&$.proxies.length?b._ob=n.concat($.proxies):n},update(W,nt){L&&(Gt(W,nt),$.mWin.emissive.setScalar(.004+u.uNight.value*1.25),$.mHead.color.setScalar(1+u.uNight.value*3),!nt&&(le(W),kt(W),s.pc()&&s.pc().mp&&!s.pc().mpStolen&&(s.pc().mpStolen=1,x(2,"krádež auta mestskej polície"))))},goalText(){return" · Pamiatky "+At.size+"/"+oe.length}}})();return b}var sc=[];function g_(s,t){let e=document.createElement("canvas"),n=128,i=Math.max(128,Math.round(n*t.w/t.h));e.width=i,e.height=n;let r=e.getContext("2d");t.bg&&(r.fillStyle=t.bg,r.fillRect(0,0,i,n)),r.fillStyle=t.fg||"#fff",r.textAlign="center",r.textBaseline="middle";let o=92;r.font=`${t.weight||800} ${o}px ${t.font||"Arial, Helvetica, sans-serif"}`;let a=r.measureText(s).width;a>i*.9&&(o=Math.floor(o*i*.9/a),r.font=`${t.weight||800} ${o}px ${t.font||"Arial, Helvetica, sans-serif"}`),r.fillText(s,i/2,n/2+4);let c=new Yn(e);return c.colorSpace=Ce,c.anisotropy=4,c}function Rn(s,t,e,n){let[i,r]=n.a,[o,a]=n.b,c=n.t??.5,l=i+(o-i)*c,h=r+(a-r)*c,u=Math.hypot(o-i,a-r)||1,f=(a-r)/u,d=-(o-i)/u;(l+f-n.away[0])**2+(h+d-n.away[1])**2<(l-f-n.away[0])**2+(h-d-n.away[1])**2&&(f=-f,d=-d);let p=g_(e,n),v=new jt({map:p,emissiveMap:p,emissive:16777215,transparent:!n.bg,alphaTest:n.bg?0:.35,side:Ue});v.userData.glow=n.glow??1,sc.push(v);let g=new Pt(new ri(n.w,n.h),v);return g.position.set(l+f*(n.off??.18),s.hAt(l,h)+n.y,h+d*(n.off??.18)),g.rotation.y=Math.atan2(f,d),t.add(g),{x:l,z:h,nx:f,nz:d}}function Kd(s,t){let e=s.dz||0,n=_=>({add:(x,y,E,w,S)=>_.add({...x,az:x.az+e,bz:x.bz+e},y,E+e,w,S+e)}),i=e?Object.assign(Object.create(s),{hAt:(_,x)=>s.hAt(_,x+e),colliders:n(s.colliders),decks:n(s.decks)}):s,r=new ze;r.position.z=e;let o=[],a=[],c=null,l=()=>c||(c=new jt({color:9071176})),h=(_,x,y)=>[_[0]+(x[0]-_[0])*y,_[1]+(x[1]-_[1])*y],u=null,f=(_,x,y,E,w,S,P,M=0,b=null)=>{let C=new Pt(new Ve(_,x,y),b||new jt({color:E}));return C.position.set(w,S,P),C.rotation.y=M,C.castShadow=C.receiveShadow=!0,(u||r).add(C),C};{let _=[[2529,1187],[2584,1108]],x=[[2504,1170],[2559,1091]],y=[2540,1146],E=[[2531,1205],[2574,1143]],w=[2571,1183],S=[[2574,1065],[2602,1084]],P=[2592,1069];Rn(i,r,"PRIOR",{a:[2501,1171],b:[2557,1090],t:.42,away:y,y:9.2,w:12,h:2.8,fg:"#e8402a",glow:1.2,off:.3}),Rn(i,r,"PRIOR",{a:E[0],b:E[1],t:.12,away:w,y:16.6,w:10,h:2.4,fg:"#e8402a",glow:1.2}),Rn(i,r,"HOTEL KYJEV",{a:S[0],b:S[1],t:.5,away:P,y:67.2,w:26,h:3.6,fg:"#f4f1e6",off:-1.2,glow:1.4}),Rn(i,r,"ost block",{a:x[0],b:x[1],t:.34,away:y,y:3.25,w:5.6,h:1,fg:"#f2efe6",bg:"#161616",weight:500,glow:1.1}),Rn(i,r,"KÁCEČKO",{a:x[0],b:x[1],t:.76,away:y,y:13.4,w:9,h:1.7,fg:"#ffd23a",glow:1.5}),Rn(i,r,"KÁCEČKO",{a:_[0],b:_[1],t:.76,away:y,y:13.4,w:9,h:1.7,fg:"#ffd23a",glow:1.5}),Rn(i,r,"KÁCEČKO ↑",{a:x[0],b:x[1],t:.62,away:y,y:3.25,w:4.6,h:.9,fg:"#ffd23a",bg:"#1b1b1b",glow:1.1});let M=h(x[0],x[1],.34),b=[x[1][0]-x[0][0],x[1][1]-x[0][1]],C=Math.hypot(b[0],b[1]);b[0]/=C,b[1]/=C;let L=[b[1],-b[0]];(M[0]+L[0]-y[0])**2+(M[1]+L[1]-y[1])**2<(M[0]-L[0]-y[0])**2+(M[1]-L[1]-y[1])**2&&(L=[-L[0],-L[1]]);let D=Math.atan2(b[0],b[1]),R=new jt({color:3107636,flatShading:!0}),z=new jt({color:2367775}),U=new jt({color:9071176});for(let I=-3;I<=3;I++){let A=M[0]+b[0]*I*1.7+L[0]*1.1,Z=M[1]+b[1]*I*1.7+L[1]*1.1,dt=i.hAt(A,Z);f(.7,.6,.7,0,A,dt+.3,Z,D,z);let yt=new Pt(new lr(.55+(I&1)*.15,0),R);if(yt.position.set(A,dt+1.05+(I&1)*.2,Z),yt.castShadow=!0,r.add(yt),I%2===0){let vt=A+L[0]*1.6,Gt=Z+L[1]*1.6,Ct=i.hAt(vt,Gt),Wt=new Pt(new Be(.42,.42,.05,10),U);Wt.position.set(vt,Ct+.74,Gt),r.add(Wt);let gt=new Pt(new Be(.04,.04,.74,5),z);gt.position.set(vt,Ct+.37,Gt),r.add(gt)}}let F=h(h(_[0],_[1],.56),h(x[0],x[1],.56),.5),O=h(h(_[0],_[1],.95),h(x[0],x[1],.95),.5),q=10.5,B=i.hAt(y[0],y[1])+12.05,V=1e9;for(let I of[..._,...x])V=Math.min(V,i.hAt(I[0],I[1]));let Q=V+12.12;i.decks.add({ax:F[0],az:F[1],bx:O[0],bz:O[1],ya:Q,yb:Q,hw:q},Math.min(F[0],O[0])-q,Math.min(F[1],O[1])-q,Math.max(F[0],O[0])+q,Math.max(F[1],O[1])+q);let H=Math.hypot(O[0]-F[0],O[1]-F[1]),et=h(F,O,.5),lt=f(q*2,.14,H,8019264,et[0],Q-.07,et[1],D);lt.castShadow=!1;let ot=[[-q,-H/2],[q,-H/2],[q,H/2],[-q,H/2]].map(([I,A])=>[et[0]+L[0]*I+b[0]*A,et[1]+L[1]*I+b[1]*A]),xt=new jt({color:2763308});for(let I=0;I<4;I++){let A=ot[I],Z=ot[(I+1)%4],dt=Math.hypot(Z[0]-A[0],Z[1]-A[1]);f(.08,.08,dt,0,(A[0]+Z[0])/2,Q+1.1,(A[1]+Z[1])/2,Math.atan2(Z[0]-A[0],Z[1]-A[1]),xt),f(.05,.05,dt,0,(A[0]+Z[0])/2,Q+.55,(A[1]+Z[1])/2,Math.atan2(Z[0]-A[0],Z[1]-A[1]),xt),i.colliders.add({ax:A[0],az:A[1],bx:Z[0],bz:Z[1],y0:Q-.5,y1:Q+1.6,kind:"r",tag:null},A[0],A[1],Z[0],Z[1])}let bt=(I,A)=>[et[0]+L[0]*I+b[0]*A,et[1]+L[1]*I+b[1]*A];{let[I,A]=bt(-q+2.2,-H/2+5);f(1.4,1.1,7,3812386,I,Q+.55,A,D),f(1.7,.08,7.3,11569756,I,Q+1.14,A,D)}let St=[14239787,15921126,3107722,15909424],ht=0;for(let I=-H/2+4;I<H/2-2;I+=5.2)for(let A of[1.5,6.2]){let[Z,dt]=bt(A,I);f(1.8,.07,.8,10123858,Z,Q+.75,dt,D,U);for(let Gt of[-.75,.75]){let[Ct,Wt]=bt(A+Gt,I);f(.35,.06,1.8,0,Ct,Q+.45,Wt,D+Math.PI/2,U)}let yt=new Pt(new Be(.03,.03,2.4,5),xt);yt.position.set(Z,Q+1.2,dt),r.add(yt);let vt=new Pt(new to(1.5,.5,8),new jt({color:St[ht++%4],flatShading:!0}));vt.position.set(Z,Q+2.55,dt),vt.castShadow=!0,r.add(vt)}let $=new tn({color:16767392});$.userData.bulb=!0,sc.push($);let N=[];for(let I=-H/2;I<=H/2+.1;I+=H/4)for(let A=0;A<=14;A++){let Z=-q+2*q*A/14,dt=.5*Math.sin(Math.PI*A/14);N.push([...bt(Z,I),Q+3.1-dt])}let st=new on(new Kn(.07,5,4),$,N.length),rt=new re;N.forEach((I,A)=>{rt.makeTranslation(I[0],I[2],I[1]),st.setMatrixAt(A,rt)}),r.add(st);for(let I of[-q,q])for(let A=-H/2;A<=H/2+.1;A+=H/4){let[Z,dt]=bt(I,A),yt=new Pt(new Be(.04,.04,3.2,5),xt);yt.position.set(Z,Q+1.6,dt),r.add(yt)}let mt=h(x[0],x[1],.62),pt=bt(q-2.2,H/2-2.5);o.push({a:[mt[0]+L[0]*1.6,mt[1]+L[1]*1.6],b:pt,yb:Q,name:"Kácečko – terasa",back:"Kamenné námestie"});let Vt=P[0],Nt=P[1];for(let[I,A]of[[-q+3.6,-H/2+4],[-q+3.6,-H/2+6.5],[.4,-1],[2.8,1.2],[5,6.5],[7.4,-6],[q-1.2,3],[q-1.2,5],[-3,H/2-1.2],[-1.2,H/2-1.2]]){let[Z,dt]=bt(I,A);a.push([Z,dt,Q,I>q-2||A>H/2-2?Math.atan2(Vt-Z,Nt-dt):Math.atan2(et[0]-Z+A%3,et[1]-dt+I%2)])}}{let _=[2448,1196],x=[2485,1128],y=Math.hypot(x[0]-_[0],x[1]-_[1]),E=[(x[0]-_[0])/y,(x[1]-_[1])/y],w=[-E[1],E[0]],S=Math.atan2(E[0],E[1]),P=new jt({color:10470616,transparent:!0,opacity:.35,side:Ue}),M=new jt({color:2829616}),b=new jt({color:9071176});for(let[C,L]of[[.38,9.5],[.62,-5.5]]){let D=_[0]+(x[0]-_[0])*C+w[0]*L,R=_[1]+(x[1]-_[1])*C+w[1]*L,z=i.hAt(D,R),U=Math.sign(L);f(1.7,.1,8,0,D,z+2.6,R,S,M),f(.06,2.5,8,0,D+w[0]*.8*U,z+1.3,R+w[1]*.8*U,S,P).castShadow=!1;for(let q of[-3.95,3.95])f(1.6,2.5,.06,0,D+E[0]*q,z+1.3,R+E[1]*q,S,P).castShadow=!1;for(let q of[-3.95,0,3.95])f(.09,2.6,.09,0,D+E[0]*q+w[0]*.8*U,z+1.3,R+E[1]*q+w[1]*.8*U,S,M);f(.45,.08,5,0,D+w[0]*.45*U,z+.5,R+w[1]*.45*U,S,b);let F=[D-E[0]*4-w[0]*.85*U,R-E[1]*4-w[1]*.85*U],O=[D+E[0]*4-w[0]*.85*U,R+E[1]*4-w[1]*.85*U];Rn(i,r,"Kamenné námestie",{a:F,b:O,t:.5,away:[D+w[0]*5*U,R+w[1]*5*U],y:2.86,w:4.2,h:.42,fg:"#ffffff",bg:"#c8102e",weight:700,glow:.9,off:.02}),i.colliders.add({ax:D-E[0]*4+w[0]*.8*U,az:R-E[1]*4+w[1]*.8*U,bx:D+E[0]*4+w[0]*.8*U,bz:R+E[1]*4+w[1]*.8*U,y0:z-1,y1:z+2.7,kind:"w",tag:null},D-5,R-5,D+5,R+5)}}{let _=[2314,1201],x=[2340,1231],E=Rn(i,r,"STARÁ TRŽNICA",{a:_,b:x,t:.5,away:[2322,1245],y:9.6,w:13,h:1.5,fg:"#f3ead2",glow:1,off:.25}),w=Math.hypot(x[0]-_[0],x[1]-_[1]),S=[(x[0]-_[0])/w,(x[1]-_[1])/w],P=Math.atan2(S[0],S[1]),M=[14239787,15921126,4164175,15909424,3107722],b=new jt({color:9071176}),C=[14254379,12729131,6988604,15255602],L=0;for(let D=0;D<2;D++)for(let R=-2;R<=2;R++){let z=E.x+E.nx*(7+D*6.5)+S[0]*R*4.6,U=E.z+E.nz*(7+D*6.5)+S[1]*R*4.6;if(i.hAt(z,U)<i.water+2)continue;let F=i.hAt(z,U);f(3.2,.08,1.3,0,z,F+.9,U,P+Math.PI/2,b);for(let q of[-1.5,1.5])for(let B of[-.6,.6])f(.07,2.3,.07,3815994,z+S[0]*q+E.nx*B,F+1.15,U+S[1]*q+E.nz*B);let O=new Pt(new to(2.6,.9,4),new jt({color:M[L%5],flatShading:!0}));O.position.set(z,F+2.75,U),O.rotation.y=P+Math.PI/4,O.castShadow=!0,r.add(O);for(let q of[-1,0,1])f(.75,.3,.9,C[(L+q+4)%4],z+S[0]*q,F+1.1,U+S[1]*q,P+Math.PI/2);L++}Rn(i,r,"MANDERLA",{a:[2388,1235],b:[2401,1224],t:.5,away:[2400,1236],y:46.2,w:11,h:2.2,fg:"#f4f1e6",glow:1.3,off:-.6})}let d=r,p=new ze;{let _=p;d.add(p),u=p;let x=[[3594,1049.1],[3587,1049.2],[3574.5,1048.5],[3565.1,1045.7],[3563.4,1044.2],[3563.3,1042],[3545.5,1039.3],[3544.2,1041.8],[3542.8,1042.3],[3519.5,1041.1],[3517.9,1040.3],[3514.1,1034.5],[3489.2,1030.4],[3466.8,1016.1],[3467.3,1011.8],[3451.9,1009.5],[3449.4,1008.5],[3447.3,1006],[3446.6,1004],[3446.6,1001.5],[3460.7,911.5],[3512.7,893.2],[3555.7,899.9],[3556.7,893.6],[3611.6,902.2],[3609.4,917.3],[3630,920.7],[3640.4,922],[3641.9,912.7],[3719.6,924.8],[3718.1,934.3],[3726.9,935.6],[3729.5,974.4],[3773.7,981.3],[3792.1,1054.9],[3763.7,1050.7],[3769.1,1061.9],[3750,1071.1],[3734.9,1068.5],[3738.9,1043.2],[3687.2,1035.2],[3683.2,1060.9],[3642.3,1054.3],[3638.1,1057.6],[3635.5,1059.1],[3634.7,1059],[3614,1053.1],[3612.5,1052.2],[3611.9,1049.6],[3595.6,1047],[3595.2,1048]],y=1e9,E=-1e9;for(let[ht,$]of x){let N=i.hAt(ht,$);y=Math.min(y,N),E=Math.max(E,N)}let w=y+Math.max(22.7,E-y+2.5),S=8.887*Math.PI/180,P=Math.cos(S),M=Math.sin(S),b=[3580,986],C=(ht,$)=>[b[0]+ht*P-$*M,b[1]+ht*M+$*P],L=(ht,$,N=0)=>{if(!fo(ht,$,x))return!1;if(!N)return!0;for(let st=0;st<8;st++){let rt=st/8*Math.PI*2;if(!fo(ht+Math.cos(rt)*N,$+Math.sin(rt)*N,x))return!1}return!0},D=(ht,$,N,st,rt)=>{let mt=[],pt=ht.length,Vt=rt?pt:pt-1;for(let A=0;A<Vt;A++){let Z=ht[A],dt=ht[(A+1)%pt],yt=Math.hypot(dt[0]-Z[0],dt[1]-Z[1])||1,vt=-(dt[1]-Z[1])/yt*$/2,Gt=(dt[0]-Z[0])/yt*$/2,Ct=w+st;mt.push(Z[0]+vt,Ct,Z[1]+Gt,dt[0]+vt,Ct,dt[1]+Gt,dt[0]-vt,Ct,dt[1]-Gt,Z[0]+vt,Ct,Z[1]+Gt,dt[0]-vt,Ct,dt[1]-Gt,Z[0]-vt,Ct,Z[1]-Gt)}let Nt=new ye;Nt.setAttribute("position",new te(mt,3)),Nt.computeVertexNormals();let I=new Pt(Nt,new jt({color:N,side:Ue}));I.receiveShadow=!0,_.add(I)},R=(ht,$,N=48)=>{let st=[];for(let rt=0;rt<N;rt++){let mt=Math.PI/2-Math.PI*rt/(N-1);st.push(C(ht+$*Math.cos(mt),$*Math.sin(mt)))}for(let rt=0;rt<N;rt++){let mt=-Math.PI/2-Math.PI*rt/(N-1);st.push(C(-ht+$*Math.cos(mt),$*Math.sin(mt)))}return st};D(R(90,32),3.4,11818300,.06,!0);for(let ht of[30.9,33.1])D(R(90,ht),.1,15921126,.08,!0);D(R(90,36.4),2.2,13617336,.05,!0),D([C(-140,0),C(150,0)].map(ht=>ht),2.4,13617336,.05,!1),D([C(0,-60),C(0,60)],2.4,13617336,.05,!1);let z=new jt({color:5209914,flatShading:!0});for(let[ht,$,N]of[[-45,-14,9],[45,14,10],[-60,16,7],[60,-16,8],[130,25,7],[-120,-30,8]]){let[st,rt]=C(ht,$);if(!L(st,rt,N))continue;let mt=new Pt(new Kn(N,10,6,0,Math.PI*2,0,Math.PI/2),z);mt.scale.y=.18,mt.position.set(st,w,rt),mt.receiveShadow=!0,_.add(mt)}let U=[],F=7,O=()=>(F=F*16807%2147483647)/2147483647,q=(ht,$)=>{let N=ht-b[0],st=$-b[1],rt=N*P+st*M,mt=-N*M+st*P,pt=Math.max(0,Math.abs(rt)-90),Vt=Math.hypot(pt,mt);return Math.abs(Vt-32)<4.5||Math.abs(Vt-36.4)<3||Math.abs(mt)<2.5||Math.abs(rt)<2.5};for(let ht=0;ht<2500&&U.length<110;ht++){let $=3450+O()*340,N=895+O()*175;!L($,N,4.5)||q($,N)||U.some(st=>Math.hypot(st[0]-$,st[1]-N)<7)||U.push([$,N])}let B=new on(i.trunkGeo,i.trunkMat,U.length),V=new on(i.crownGeo,i.crownMat,U.length),Q=new re,H=new Je,et=new k,lt=new k,ot=new k(0,1,0),xt=new Ht;U.forEach(([ht,$],N)=>{let st=.6+O()*.45;H.setFromAxisAngle(ot,O()*6.28),Q.compose(lt.set(ht,w,$),H,et.set(st,st*(.9+O()*.3),st)),B.setMatrixAt(N,Q),V.setMatrixAt(N,Q),xt.setHSL(.23+O()*.07,.42+O()*.18,.24+O()*.1),V.setColorAt(N,xt),i.colliders.add({ax:ht-.25,az:$,bx:ht+.25,bz:$,y0:w-1,y1:w+3,kind:"w",tag:null},ht-.3,$-.3,ht+.3,$+.3)}),B.castShadow=V.castShadow=!0,B.frustumCulled=V.frustumCulled=!1,_.add(B,V);let bt=new jt({color:10470608,transparent:!0,opacity:.45,side:Ue}),St=new jt({color:2829616});for(let[ht,$]of[[-22,14],[22,-14]]){let[N,st]=C(ht,$);f(14,4.2,8,0,N,w+2.1,st,Math.PI/2-S,bt).castShadow=!1,f(14.4,.25,8.4,0,N,w+4.3,st,Math.PI/2-S,St),i.colliders.add({ax:N-6,az:st,bx:N+6,bz:st,y0:w-1,y1:w+4.4,kind:"w",tag:null},N-7,st-7,N+7,st+7)}for(let ht=0;ht<5;ht++){let[$,N]=C(118+ht*2.6,-26);if(L($,N,2)){for(let st of[-.9,.9])f(.1,2.2+ht%2*.4,.1,2829616,$+st*Math.cos(S),w+1.1,N+st*Math.sin(S));f(1.9,.07,.07,10132896,$,w+2.2+ht%2*.4,N,Math.PI/2-S)}}for(let ht=-80;ht<=80;ht+=20)for(let $ of[-40,40]){let[N,st]=C(ht,$);L(N,st,2)&&f(1.9,.45,.6,9071176,N,w+.25,st,Math.PI/2-S,l())}for(let ht=0;ht<x.length;ht++){let $=x[ht],N=x[(ht+1)%x.length],st=Math.hypot(N[0]-$[0],N[1]-$[1]);if(st<.5)continue;let rt=Math.atan2(N[0]-$[0],N[1]-$[1]);f(.06,1.05,st,0,($[0]+N[0])/2,w+.55,($[1]+N[1])/2,rt,bt).castShadow=!1,f(.1,.08,st,0,($[0]+N[0])/2,w+1.1,($[1]+N[1])/2,rt,St),i.colliders.add({ax:$[0],az:$[1],bx:N[0],bz:N[1],y0:w-.6,y1:w+1.6,kind:"r",tag:null},$[0],$[1],N[0],N[1])}for(let ht=-100;ht<=100;ht+=7){let $=[];for(let N=0;N<x.length;N++){let st=x[N],rt=x[(N+1)%x.length],mt=-(st[0]-b[0])*M+(st[1]-b[1])*P,pt=-(rt[0]-b[0])*M+(rt[1]-b[1])*P;if((mt-ht)*(pt-ht)>0||mt===pt)continue;let Vt=(ht-mt)/(pt-mt),Nt=st[0]+(rt[0]-st[0])*Vt,I=st[1]+(rt[1]-st[1])*Vt;$.push((Nt-b[0])*P+(I-b[1])*M)}$.sort((N,st)=>N-st);for(let N=0;N+1<$.length;N+=2){let st=C($[N]+.3,ht),rt=C($[N+1]-.3,ht),mt=3.8;i.decks.add({ax:st[0],az:st[1],bx:rt[0],bz:rt[1],ya:w,yb:w,hw:mt},Math.min(st[0],rt[0])-mt,Math.min(st[1],rt[1])-mt,Math.max(st[0],rt[0])+mt,Math.max(st[1],rt[1])+mt)}}Rn(i,_,"NIVY",{a:[3642.3,1054.3],b:[3683.2,1060.9],t:.5,away:[3640,1e3],y:17.5,w:15,h:5,fg:"#f6f4ee",glow:1.3,off:.4,weight:900}),Rn(i,_,"NIVY",{a:[3446.6,1001.5],b:[3460.7,911.5],t:.5,away:[3600,970],y:17.5,w:15,h:5,fg:"#f6f4ee",glow:1.3,off:.4,weight:900}),Rn(i,_,"AUTOBUSOVÁ STANICA",{a:[3614,1053.1],b:[3634.7,1059],t:.5,away:[3620,1e3],y:6.4,w:12,h:1.1,fg:"#ffffff",bg:"#1d4f91",weight:700,glow:1,off:.3}),Rn(i,_,"STRECHA ↑",{a:[3614,1053.1],b:[3634.7,1059],t:.18,away:[3620,1e3],y:3.2,w:3.4,h:.8,fg:"#ffd23a",bg:"#1b1b1b",glow:1.1,off:.3}),o.push({a:[3618.5,1059.6],b:[3622,1043],yb:w,name:"Nivy – zelená strecha",back:"Mlynské nivy"}),u=null}let v=s.tiles[Math.floor((980+e)/s.T)*s.ntx+Math.floor(3602/s.T)];{Rn(i,r,"GRAND HOTEL RIVER PARK",{a:[754.1,1610.9],b:[732.8,1604.6],t:.5,away:[748,1580],y:39.3,w:19,h:1.5,fg:"#f3ead2",glow:1.2,off:.3});let _=R=>{for(let z=1600;z<1830;z+=1)if(i.hAt(R,z)<i.water+.2)return z;return null},x=i.trunkMat,y=i.crownMat,E=[],w=[],S=[];for(let R=596;R<=1e3;R+=11){let z=_(R);if(z===null)continue;let U=_(R+6)??z,F=Math.atan2(U-z,6);E.push([R,z-10,F]),(R-596)%22===0?w.push([R+5,z-4.5]):S.push([R+5,z-7,F])}let P=new on(i.trunkGeo,x,E.length),M=new on(i.crownGeo,y,E.length),b=new re,C=new Ht;E.forEach(([R,z],U)=>{b.makeScale(.85,.95,.85).setPosition(R,i.hAt(R,z),z),P.setMatrixAt(U,b),M.setMatrixAt(U,b),C.setHSL(.25,.45,.27+U%3*.03),M.setColorAt(U,C),i.colliders.add({ax:R-.25,az:z,bx:R+.25,bz:z,y0:i.hAt(R,z)-1,y1:i.hAt(R,z)+3,kind:"w",tag:null},R-.3,z-.3,R+.3,z+.3)}),P.castShadow=M.castShadow=!0,P.frustumCulled=M.frustumCulled=!1,r.add(P,M);let L=new jt({color:2961201}),D=new tn({color:16769712});D.userData.bulb=!0,sc.push(D);for(let[R,z]of w){let U=i.hAt(R,z),F=new Pt(new Be(.07,.1,4.2,6),L);F.position.set(R,U+2.1,z),r.add(F);let O=new Pt(new Kn(.3,8,6),D);O.position.set(R,U+4.3,z),r.add(O)}for(let[R,z,U]of S)f(1.9,.45,.6,9071176,R,i.hAt(R,z)+.25,z,Math.PI/2-U,l());for(let R=0;R+1<E.length;R++){let z=[E[R][0],E[R][1]+9.3],U=[E[R+1][0],E[R+1][1]+9.3],F=Math.hypot(U[0]-z[0],U[1]-z[1]),O=Math.max(i.hAt(z[0],z[1]),i.hAt(U[0],U[1]));f(.5,.55,F+.4,10722188,(z[0]+U[0])/2,O+.2,(z[1]+U[1])/2,Math.atan2(U[0]-z[0],U[1]-z[1]))}}let g=new tn({color:16765498,transparent:!0,opacity:.75,side:Ue});for(let _ of o)for(let[x,y]of[[_.a,i.hAt(_.a[0],_.a[1])],[_.b,_.yb]]){let E=new Pt(new ka(.75,1,20),g);E.rotation.x=-Math.PI/2,E.position.set(x[0],y+.08,x[1]),r.add(E)}t.add(r);let m=0;return{doors:o,guests:a.map(([_,x,y,E])=>[_,x+e,y,E]),update(_,x){m=Math.max(0,m-_),p.visible=!v||v.state===4;for(let y of sc)y.userData.bulb?y.color.setScalar(.25+2.6*x).multiply(new Ht(1,.82,.55)):y.emissiveIntensity=(.75+1.1*x)*y.userData.glow;g.opacity=.5+.3*Math.sin(performance.now()/250)},tryDoor(_,x,y){let E=x-e;if(m>0)return null;for(let w of o){let S=i.hAt(w.a[0],w.a[1]);if(Math.hypot(_-w.a[0],E-w.a[1])<1.1&&Math.abs(y-S)<2)return m=2.5,[w.b[0],w.b[1]+e,w.yb,w.name];if(Math.hypot(_-w.b[0],E-w.b[1])<1.1&&Math.abs(y-w.yb)<2)return m=2.5,[w.a[0],w.a[1]+e,S,w.back]}return null}}}var xo={fabka:{L:4.11,W:1.73,H:1.47,hood:.92,wind:.78,rear:"hatch",rr:.3,belt:.97,acc:4.6,vmax:46,nick:"Fabka",acc_:"Fabku",g:"f"},oktavka:{L:4.69,W:1.83,H:1.46,hood:1.05,wind:.85,rear:"liftback",rr:.32,belt:.98,acc:5.4,vmax:56,nick:"Oktávka",acc_:"Oktávku",g:"f"},kombi:{L:4.69,W:1.83,H:1.49,hood:1.05,wind:.85,rear:"estate",rr:.32,belt:.98,acc:5.2,vmax:54,nick:"Oktávka kombi",acc_:"Oktávku kombi",g:"f"},golfik:{L:4.28,W:1.79,H:1.46,hood:1,wind:.8,rear:"hatch",rr:.31,belt:.99,acc:5.6,vmax:52,nick:"Golfík",acc_:"Golfa",g:"m"},favorit:{L:3.82,W:1.62,H:1.42,hood:.95,wind:.5,rear:"box",rr:.29,belt:.95,acc:3.6,vmax:40,nick:"Favorit",acc_:"Favorita",g:"m",boxy:!0},esuv:{L:4.7,W:1.88,H:1.68,hood:1,wind:.8,rear:"estate",rr:.36,belt:1.12,clear:.42,acc:4.9,vmax:50,nick:"SUV-čko",acc_:"SUV-čko",g:"n"},zubor:{L:5.9,W:2.06,H:2.02,hood:1.55,wind:.55,rear:"estate",rr:.44,belt:1.34,clear:.52,acc:5.2,vmax:50,nick:"Zubor",acc_:"Zubra",g:"m",boxy:!0},sugga:{L:4.68,W:1.82,H:1.98,hood:1.15,wind:.32,rear:"box",rr:.41,belt:1.28,clear:.5,acc:3.2,vmax:36,nick:"Sugga",acc_:"Suggu",g:"f",boxy:!0},dacik:{L:4.34,W:1.8,H:1.65,hood:.95,wind:.75,rear:"estate",rr:.34,belt:1.08,clear:.4,acc:4.2,vmax:46,nick:"Krosover",acc_:"Krosover",g:"i"}},x_=new jt({color:3886431,name:"Windows"}),v_=new jt({color:1381653,name:"Tire"}),y_=new jt({color:10132898,name:"Rim"}),jd=new jt({color:2303014,name:"Trim"}),__=new jt({color:15921902,name:"Plate"});function Jd(s,t,e){let n=new eo;s.forEach(([r,o],a)=>a?n.lineTo(r,o):n.moveTo(r,o)),n.closePath();let i=new Fa(n,{depth:t-e*2,bevelEnabled:!0,bevelThickness:e,bevelSize:e,bevelSegments:1,steps:1,curveSegments:1});return i.rotateY(-Math.PI/2),i.translate(t/2-e,0,0),i}function $d(s){let t=xo[s],{L:e,W:n,H:i,hood:r,wind:o,belt:a}=t,c=t.rr,l=t.clear||.3,h=e/2,u=new jt({color:16777215,name:"Paint"}),f=new ze,d=t.boxy?.03:.07,p=t.boxy?a-.08:a-.2,v=t.rear==="liftback"?a+.02:a,g=[[-h+.12,l],[h-.16,l],[h,l+.18],[h,p-.06],[h-.1,p],[h-r,a],[-h+(t.rear==="liftback"?.05:.02),v],[-h,v-.12],[-h,l+.14]],m=new Pt(Jd(g,n,d),u);f.add(m);let _=n-.16,x=h-r,y=x-o,E,w;t.rear==="hatch"?(E=-h+.32,w=-h+.08):t.rear==="liftback"?(E=-h+1.28,w=-h+.28):t.rear==="estate"?(E=-h+.14,w=-h+.04):(E=-h+.1,w=-h+.05);let S=[[w,a-.02],[x,a-.02],[y,i-.04],[E,i-.04]],P=new Pt(Jd(S,_,.04),x_);f.add(P);let M=y-E-.12,b=new Pt(new Ve(_-.06,.07,M),u);b.position.set(0,i-.02,(y+E)/2),f.add(b);let C=new Pt(new Ve(_+.01,i-a-.06,.12),u);C.position.set(0,(i+a)/2-.03,(x+w)/2+(t.rear==="liftback"?.25:.1)),f.add(C);let L=e*.61,D=new Be(c,c,.22,14);D.rotateZ(Math.PI/2);let R=new Be(c*.62,c*.62,.235,10);R.rotateZ(Math.PI/2);let z=L/2+(h-r>.6?.05:0)+.05;for(let H of[z,-L/2+.05])for(let et of[-1,1]){let lt=new Pt(D,v_);lt.position.set(et*(n/2-.13),c,H);let ot=new Pt(R,y_);ot.position.copy(lt.position),f.add(lt,ot)}let U=new Pt(new Ve(n+.02,.14,e-.3),jd);U.position.set(0,l+.07,0),f.add(U);let F=new jt({color:14673646,name:"HeadLights"}),O=new jt({color:9048080,name:"TailLights"}),q=p-.1;for(let H of[-1,1]){let et=new Pt(new Ve(t.boxy?.32:.38,t.boxy?.16:.11,.08),F);et.position.set(H*(n/2-.3),q,h-.03);let lt=new Pt(new Ve(.3,.13,.08),O);lt.position.set(H*(n/2-.22),v-.2,-h+0),f.add(et,lt)}let B=new Pt(new Ve(n*.42,.14,.06),jd);B.position.set(0,q-.02,h+0);let V=new Pt(new Ve(.52,.12,.03),__);V.position.set(0,l+.22,h+.01);let Q=V.clone();Q.position.z=-h-.01,Q.position.y=l+.3;for(let H of[-1,1]){let et=new Pt(new Ve(.16,.1,.12),u);et.position.set(H*(n/2+.06),a+.08,x-.1),f.add(et)}return f.add(B,V,Q),f.traverse(H=>{H.isMesh&&(H.castShadow=!0)}),{obj:f,def:{paint:"Paint",len:e,vmax:t.vmax,acc:t.acc,nick:t.nick,acc_:t.acc_,g:t.g},w:n,h:i,len:e}}function _h(s,t){if(t===ld)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(t===ao||t===Ka){let e=s.getIndex();if(e===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),e=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=e.count-2,i=[];if(t===ao)for(let o=1;o<=n;o++)i.push(e.getX(0)),i.push(e.getX(o)),i.push(e.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(e.getX(o)),i.push(e.getX(o+1)),i.push(e.getX(o+2))):(i.push(e.getX(o+2)),i.push(e.getX(o+1)),i.push(e.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),s}var rc=class extends Pi{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new Ah(e)}),this.register(function(e){return new Uh(e)}),this.register(function(e){return new Fh(e)}),this.register(function(e){return new kh(e)}),this.register(function(e){return new Ch(e)}),this.register(function(e){return new Ph(e)}),this.register(function(e){return new Lh(e)}),this.register(function(e){return new Ih(e)}),this.register(function(e){return new Th(e)}),this.register(function(e){return new zh(e)}),this.register(function(e){return new Rh(e)}),this.register(function(e){return new Dh(e)}),this.register(function(e){return new Nh(e)}),this.register(function(e){return new Sh(e)}),this.register(function(e){return new Oh(e)}),this.register(function(e){return new Bh(e)})}load(t,e,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=ji.extractUrlBase(t);o=ji.resolveURL(l,this.path)}else o=ji.extractUrlBase(t);this.manager.itemStart(t);let a=function(l){i?i(l):console.error(l),r.manager.itemError(t),r.manager.itemEnd(t)},c=new ro(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(t,function(l){try{r.parse(l,o,function(h){e(h),r.manager.itemEnd(t)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setDDSLoader(){throw new Error('THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".')}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,i){let r,o={},a={},c=new TextDecoder;if(typeof t=="string")r=JSON.parse(t);else if(t instanceof ArrayBuffer)if(c.decode(new Uint8Array(t,0,4))===ip){try{o[Te.KHR_BINARY_GLTF]=new Hh(t)}catch(u){i&&i(u);return}r=JSON.parse(o[Te.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(t));else r=t;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Zh(r,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case Te.KHR_MATERIALS_UNLIT:o[u]=new Eh;break;case Te.KHR_DRACO_MESH_COMPRESSION:o[u]=new Gh(r,this.dracoLoader);break;case Te.KHR_TEXTURE_TRANSFORM:o[u]=new Vh;break;case Te.KHR_MESH_QUANTIZATION:o[u]=new Wh;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(t,e){let n=this;return new Promise(function(i,r){n.parse(t,e,i,r)})}};function M_(){let s={};return{get:function(t){return s[t]},add:function(t,e){s[t]=e},remove:function(t){delete s[t]},removeAll:function(){s={}}}}var Te={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Sh=class{constructor(t){this.parser=t,this.name=Te.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,e=this.parser.json.nodes||[];for(let n=0,i=e.length;n<i;n++){let r=e[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(t){let e=this.parser,n="light:"+t,i=e.cache.get(n);if(i)return i;let r=e.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[t],l,h=new Ht(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],hn);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new pr(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Va(h),l.distance=u;break;case"spot":l=new dr(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,ts(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=e.createUniqueName(c.name||"light_"+t),i=Promise.resolve(l),e.cache.add(n,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){let e=this,n=this.parser,r=n.json.nodes[t],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(e.cache,a,c)})}},Eh=class{constructor(){this.name=Te.KHR_MATERIALS_UNLIT}getMaterialType(){return tn}extendParams(t,e,n){let i=[];t.color=new Ht(1,1,1),t.opacity=1;let r=e.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],hn),t.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(t,"map",r.baseColorTexture,Ce))}return Promise.all(i)}},Th=class{constructor(t){this.parser=t,this.name=Te.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(e.emissiveIntensity=r),Promise.resolve()}},Ah=class{constructor(t){this.parser=t,this.name=Te.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:jn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(e.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(e,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new wt(a,a)}return Promise.all(r)}},Rh=class{constructor(t){this.parser=t,this.name=Te.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:jn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(e.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(e.iridescenceIOR=o.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Ch=class{constructor(t){this.parser=t,this.name=Te.KHR_MATERIALS_SHEEN}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:jn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];e.sheenColor=new Ht(0,0,0),e.sheenRoughness=0,e.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;e.sheenColor.setRGB(a[0],a[1],a[2],hn)}return o.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(e,"sheenColorMap",o.sheenColorTexture,Ce)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Ph=class{constructor(t){this.parser=t,this.name=Te.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:jn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(e.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(e,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Lh=class{constructor(t){this.parser=t,this.name=Te.KHR_MATERIALS_VOLUME}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:jn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];e.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(e,"thicknessMap",o.thicknessTexture)),e.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return e.attenuationColor=new Ht().setRGB(a[0],a[1],a[2],hn),Promise.all(r)}},Ih=class{constructor(t){this.parser=t,this.name=Te.KHR_MATERIALS_IOR}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:jn}extendMaterialParams(t,e){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return e.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},zh=class{constructor(t){this.parser=t,this.name=Te.KHR_MATERIALS_SPECULAR}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:jn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];e.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(e,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return e.specularColor=new Ht().setRGB(a[0],a[1],a[2],hn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(e,"specularColorMap",o.specularColorTexture,Ce)),Promise.all(r)}},Nh=class{constructor(t){this.parser=t,this.name=Te.EXT_MATERIALS_BUMP}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:jn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return e.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(e,"bumpMap",o.bumpTexture)),Promise.all(r)}},Dh=class{constructor(t){this.parser=t,this.name=Te.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:jn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(e.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(e.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(e,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Uh=class{constructor(t){this.parser=t,this.name=Te.KHR_TEXTURE_BASISU}loadTexture(t){let e=this.parser,n=e.json,i=n.textures[t];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=e.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,r.source,o)}},Fh=class{constructor(t){this.parser=t,this.name=Te.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(t){let e=this.name,n=this.parser,i=n.json,r=i.textures[t];if(!r.extensions||!r.extensions[e])return null;let o=r.extensions[e],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(t,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){let e=new Image;e.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}},kh=class{constructor(t){this.parser=t,this.name=Te.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(t){let e=this.name,n=this.parser,i=n.json,r=i.textures[t];if(!r.extensions||!r.extensions[e])return null;let o=r.extensions[e],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(t,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){let e=new Image;e.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}},Oh=class{constructor(t){this.name=Te.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){let e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,i.mode,i.filter),d})})}else return null}},Bh=class{constructor(t){this.name=Te.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=e.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==$n.TRIANGLES&&l.mode!==$n.TRIANGLE_STRIP&&l.mode!==$n.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,d=[];for(let p of u){let v=new re,g=new k,m=new Je,_=new k(1,1,1),x=new on(p.geometry,p.material,f);for(let y=0;y<f;y++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,y),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,y),c.SCALE&&_.fromBufferAttribute(c.SCALE,y),x.setMatrixAt(y,v.compose(g,m,_));for(let y in c)if(y==="_COLOR_0"){let E=c[y];x.instanceColor=new gs(E.array,E.itemSize,E.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&p.geometry.setAttribute(y,c[y]);Ye.prototype.copy.call(x,p),this.parser.assignFinalMaterial(x),d.push(x)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},ip="glTF",vo=12,Qd={JSON:1313821514,BIN:5130562},Hh=class{constructor(t){this.name=Te.KHR_BINARY_GLTF,this.content=null,this.body=null;let e=new DataView(t,0,vo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==ip)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-vo,r=new DataView(t,vo),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===Qd.JSON){let l=new Uint8Array(t,vo+o,a);this.content=n.decode(l)}else if(c===Qd.BIN){let l=vo+o;this.body=t.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Gh=class{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Te.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){let n=this.json,i=this.dracoLoader,r=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=qh[h]||h.toLowerCase();a[u]=o[h]}for(let h in t.attributes){let u=qh[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[t.attributes[h]],d=Mr[f.componentType];l[u]=d.name,c[u]=f.normalized===!0}}return e.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){i.decodeDracoFile(h,function(d){for(let p in d.attributes){let v=d.attributes[p],g=c[p];g!==void 0&&(v.normalized=g)}u(d)},a,l,hn,f)})})}},Vh=class{constructor(){this.name=Te.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}},Wh=class{constructor(){this.name=Te.KHR_MESH_QUANTIZATION}},oc=class extends Yi{constructor(t,e,n,i){super(t,e,n,i)}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i*3+i;for(let o=0;o!==i;o++)e[o]=n[r+o];return e}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=i-e,u=(n-e)/h,f=u*u,d=f*u,p=t*l,v=p-l,g=-2*d+3*f,m=d-f,_=1-g,x=m-f+u;for(let y=0;y!==a;y++){let E=o[v+y+a],w=o[v+y+c]*h,S=o[p+y+a],P=o[p+y]*h;r[y]=_*E+x*w+g*S+m*P}return r}},b_=new Je,Xh=class extends oc{interpolate_(t,e,n,i){let r=super.interpolate_(t,e,n,i);return b_.fromArray(r).normalize().toArray(r),r}},$n={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Mr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},tp={9728:en,9729:nn,9984:la,9985:th,9986:Dr,9987:qn},ep={33071:Un,33648:Vr,10497:ds},Mh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},qh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Qi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},w_={CUBICSPLINE:void 0,LINEAR:ms,STEP:er},bh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function S_(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new qi({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:di})),s.DefaultMaterial}function _s(s,t,e){for(let n in e.extensions)s[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function ts(s,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(s.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function E_(s,t,e){let n=!1,i=!1,r=!1;for(let l=0,h=t.length;l<h;l++){let u=t[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],c=[];for(let l=0,h=t.length;l<h;l++){let u=t[l];if(n){let f=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):s.attributes.position;o.push(f)}if(i){let f=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):s.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],f=l[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function T_(s,t){if(s.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)s.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){let e=t.extras.targetNames;if(s.morphTargetInfluences.length===e.length){s.morphTargetDictionary={};for(let n=0,i=e.length;n<i;n++)s.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function A_(s){let t,e=s.extensions&&s.extensions[Te.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+wh(e.attributes):t=s.indices+":"+wh(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)t+=":"+wh(s.targets[n]);return t}function wh(s){let t="",e=Object.keys(s).sort();for(let n=0,i=e.length;n<i;n++)t+=e[n]+":"+s[e[n]]+";";return t}function Yh(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function R_(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}var C_=new re,Zh=class{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new M_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=!1,r=-1;typeof navigator<"u"&&(n=/^((?!chrome|android).)*safari/i.test(navigator.userAgent)===!0,i=navigator.userAgent.indexOf("Firefox")>-1,r=i?navigator.userAgent.match(/Firefox\/([0-9]+)\./)[1]:-1),typeof createImageBitmap>"u"||n||i&&r<98?this.textureLoader=new ur(this.options.manager):this.textureLoader=new Wa(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ro(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return _s(r,a,i),ts(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){t(a)})}).catch(e)}_markDefs(){let t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=e.length;i<r;i++){let o=e[i].joints;for(let a=0,c=o.length;a<c;a++)t[o[a]].isBone=!0}for(let i=0,r=t.length;i<r;i++){let o=t[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;let i=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(n,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){let e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){let i=t(e[n]);if(i)return i}return null}_invokeAll(t){let e=Object.values(this.plugins);e.unshift(this);let n=[];for(let i=0;i<e.length;i++){let r=t(e[i]);r&&n.push(r)}return n}getDependency(t,e){let n=t+":"+e,i=this.cache.get(n);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(e)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(n,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){let n=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(r,o){return n.getDependency(t,o)})),this.cache.add(t,e)}return e}loadBuffer(t){let e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[Te.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(ji.resolveURL(e.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){let e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){let i=e.byteLength||0,r=e.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(t){let e=this,n=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){let o=Mh[i.type],a=Mr[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new Se(l,o,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=Mh[i.type],l=Mr[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0,v,g;if(d&&d!==u){let m=Math.floor(f/d),_="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count,x=e.cache.get(_);x||(v=new l(a,m*d,i.count*d/h),x=new Yr(v,d/h),e.cache.add(_,x)),g=new Zr(x,c,f%d/h,p)}else a===null?v=new l(i.count*c):v=new l(a,f,i.count*c),g=new Se(v,c,p);if(i.sparse!==void 0){let m=Mh.SCALAR,_=Mr[i.sparse.indices.componentType],x=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,E=new _(o[1],x,i.sparse.count*m),w=new l(o[2],y,i.sparse.count*c);a!==null&&(g=new Se(g.array.slice(),g.itemSize,g.normalized));for(let S=0,P=E.length;S<P;S++){let M=E[S];if(g.setX(M,w[S*c]),c>=2&&g.setY(M,w[S*c+1]),c>=3&&g.setZ(M,w[S*c+2]),c>=4&&g.setW(M,w[S*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}}return g})}loadTexture(t){let e=this.json,n=this.options,r=e.textures[t].source,o=e.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(t,r,a)}loadTextureImage(t,e,n){let i=this,r=this.json,o=r.textures[t],a=r.images[e],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=tp[f.magFilter]||nn,h.minFilter=tp[f.minFilter]||qn,h.wrapS=ep[f.wrapS]||ds,h.wrapT=ep[f.wrapT]||ds,i.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(t,e){let n=this,i=this.json,r=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(u=>u.clone());let o=i.images[t],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let f=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(f,d){let p=f;e.isImageBitmapLoader===!0&&(p=function(v){let g=new un(v);g.needsUpdate=!0,f(g)}),e.load(ji.resolveURL(u,r.path),p,void 0,d)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),u.userData.mimeType=o.mimeType||R_(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[t]=h,h}assignTexture(t,e,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Te.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Te.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[Te.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),t[e]=o,o})}assignFinalMaterial(t){let e=t.geometry,n=t.material,i=e.attributes.tangent===void 0,r=e.attributes.color!==void 0,o=e.attributes.normal===void 0;if(t.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new $r,In.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(t.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Jr,In.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}t.material=n}getMaterialType(){return qi}loadMaterial(t){let e=this,n=this.json,i=this.extensions,r=n.materials[t],o,a={},c=r.extensions||{},l=[];if(c[Te.KHR_MATERIALS_UNLIT]){let u=i[Te.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,e))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Ht(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],hn),a.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(e.assignTexture(a,"map",u.baseColorTexture,Ce)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(e.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(e.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(t)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(t,a)})))}r.doubleSided===!0&&(a.side=Ue);let h=r.alphaMode||bh.OPAQUE;if(h===bh.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===bh.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==tn&&(l.push(e.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new wt(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==tn&&(l.push(e.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==tn){let u=r.emissiveFactor;a.emissive=new Ht().setRGB(u[0],u[1],u[2],hn)}return r.emissiveTexture!==void 0&&o!==tn&&l.push(e.assignTexture(a,"emissiveMap",r.emissiveTexture,Ce)),Promise.all(l).then(function(){let u=new o(a);return r.name&&(u.name=r.name),ts(u,r),e.associations.set(u,{materials:t}),r.extensions&&_s(i,u,r),u})}createUniqueName(t){let e=Ge.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){let e=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[Te.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(c){return np(c,a,e)})}let o=[];for(let a=0,c=t.length;a<c;a++){let l=t[a],h=A_(l),u=i[h];if(u)o.push(u.promise);else{let f;l.extensions&&l.extensions[Te.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=np(new ye,l,e),i[h]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(t){let e=this,n=this.json,i=this.extensions,r=n.meshes[t],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?S_(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(e.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let d=0,p=h.length;d<p;d++){let v=h[d],g=o[d],m,_=l[d];if(g.mode===$n.TRIANGLES||g.mode===$n.TRIANGLE_STRIP||g.mode===$n.TRIANGLE_FAN||g.mode===void 0)m=r.isSkinnedMesh===!0?new Ra(v,_):new Pt(v,_),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),g.mode===$n.TRIANGLE_STRIP?m.geometry=_h(m.geometry,Ka):g.mode===$n.TRIANGLE_FAN&&(m.geometry=_h(m.geometry,ao));else if(g.mode===$n.LINES)m=new Pa(v,_);else if(g.mode===$n.LINE_STRIP)m=new ar(v,_);else if(g.mode===$n.LINE_LOOP)m=new La(v,_);else if(g.mode===$n.POINTS)m=new cr(v,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&T_(m,r),m.name=e.createUniqueName(r.name||"mesh_"+t),ts(m,r),g.extensions&&_s(i,m,g),e.assignFinalMaterial(m),u.push(m)}for(let d=0,p=u.length;d<p;d++)e.associations.set(u[d],{meshes:t,primitives:d});if(u.length===1)return r.extensions&&_s(i,u[0],r),u[0];let f=new ze;r.extensions&&_s(i,f,r),e.associations.set(f,{meshes:t});for(let d=0,p=u.length;d<p;d++)f.add(u[d]);return f})}loadCamera(t){let e,n=this.json.cameras[t],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new ln(fd.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(e=new or(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),ts(e,n),Promise.resolve(e)}loadSkin(t){let e=this.json.skins[t],n=[];for(let i=0,r=e.joints.length;i<r;i++)n.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let f=new re;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[l])}return new Ca(a,c)})}loadAnimation(t){let e=this.json,n=this,i=e.animations[t],r=i.name?i.name:"animation_"+t,o=[],a=[],c=[],l=[],h=[];for(let u=0,f=i.channels.length;u<f;u++){let d=i.channels[u],p=i.samplers[d.sampler],v=d.target,g=v.node,m=i.parameters!==void 0?i.parameters[p.input]:p.input,_=i.parameters!==void 0?i.parameters[p.output]:p.output;v.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",_)),l.push(p),h.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],p=u[2],v=u[3],g=u[4],m=[];for(let _=0,x=f.length;_<x;_++){let y=f[_],E=d[_],w=p[_],S=v[_],P=g[_];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();let M=n._createAnimationTracks(y,E,w,S,P);if(M)for(let b=0;b<M.length;b++)m.push(M[b])}return new hr(r,void 0,m)})}createNodeMesh(t){let e=this.json,n=this,i=e.nodes[t];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(t){let e=this.json,n=this,i=e.nodes[t],r=n._loadNodeShallow(t),o=[],a=i.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,C_)});for(let d=0,p=u.length;d<p;d++)h.add(u[d]);return h})}_loadNodeShallow(t){let e=this.json,n=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let r=e.nodes[t],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(t)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(t)}).forEach(function(l){a.push(l)}),this.nodeCache[t]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new Kr:l.length>1?h=new ze:l.length===1?h=l[0]:h=new Ye,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),ts(h,r),r.extensions&&_s(n,h,r),r.matrix!==void 0){let u=new re;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){let e=this.extensions,n=this.json.scenes[t],i=this,r=new ze;n.name&&(r.name=i.createUniqueName(n.name)),ts(r,n),n.extensions&&_s(e,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[f,d]of i.associations)(f instanceof In||f instanceof un)&&u.set(f,d);return h.traverse(f=>{let d=i.associations.get(f);d!=null&&u.set(f,d)}),u};return i.associations=l(r),r})}_createAnimationTracks(t,e,n,i,r){let o=[],a=t.name?t.name:t.uuid,c=[];Qi[r.path]===Qi.weights?t.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(Qi[r.path]){case Qi.weights:l=Ri;break;case Qi.rotation:l=pi;break;case Qi.position:case Qi.scale:l=Ci;break;default:switch(n.itemSize){case 1:l=Ri;break;case 2:case 3:default:l=Ci;break}break}let h=i.interpolation!==void 0?w_[i.interpolation]:ms,u=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){let p=new l(c[f]+"."+Qi[r.path],e.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),o.push(p)}return o}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){let n=Yh(e.constructor),i=new Float32Array(e.length);for(let r=0,o=e.length;r<o;r++)i[r]=e[r]*n;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){let i=this instanceof pi?Xh:oc;return new i(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function P_(s,t,e){let n=t.attributes,i=new sn;if(n.POSITION!==void 0){let a=e.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new k(c[0],c[1],c[2]),new k(l[0],l[1],l[2])),a.normalized){let h=Yh(Mr[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=t.targets;if(r!==void 0){let a=new k,c=new k;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let f=e.json.accessors[u.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){let v=Yh(Mr[f.componentType]);c.multiplyScalar(v)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new Fn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function np(s,t,e){let n=t.attributes,i=[];function r(o,a){return e.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(let o in n){let a=qh[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(t.indices!==void 0&&!s.index){let o=e.getDependency("accessor",t.indices).then(function(a){s.setIndex(a)});i.push(o)}return De.workingColorSpace!==hn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${De.workingColorSpace}" not supported.`),ts(s,t),P_(s,t,e),Promise.all(i).then(function(){return t.targets!==void 0?E_(s,t.targets,e):s})}function sp(s){let t=new Map,e=new Map,n=s.clone();return rp(s,n,function(i,r){t.set(r,i),e.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,o=t.get(i),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(c){return e.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function rp(s,t,e){e(s,t);for(let n=0;n<s.children.length;n++)rp(s.children[n],t.children[n],e)}var I_=new rc,Kh=null,op=async s=>{let t=s.split("/").pop();Kh||(Kh=fetch(s.slice(0,s.lastIndexOf("/models/"))+"/models.json").then(r=>r.json()));let e=await Kh,n=atob(e[t]),i=new Uint8Array(n.length);for(let r=0;r<n.length;r++)i[r]=n.charCodeAt(r);return new Promise((r,o)=>I_.parse(i.buffer,"",r,o))},kn={cars:{},people:[]},ac={mat:null},z_=["#c9ccd0","#c9ccd0","#9a9fa6","#3b3f45","#3b3f45","#f2f0ea","#f2f0ea","#101215","#101215","#1e2c4a","#b8352b","#2f5a3a","#6b8fb3","#7a2433","#d8c27a","#4f6b3a"],ap={sedan:{file:"car_a.glb",paint:"Blue",len:4.5,vmax:50,acc:5.6},compact:{file:"car_b.glb",paint:"LightBlue",len:3.8,vmax:42,acc:4.8},suv:{file:"car_suv.glb",paint:"White",len:4.6,vmax:46,acc:4.8},hatch:{file:"car_hatch.glb",len:4,vmax:43,acc:4.8},wagon:{file:"car_wagon.glb",len:4.5,vmax:45,acc:4.9}},cp=[{file:"man.glb",pre:"HumanArmature|Man_"},{file:"man_suit.glb",pre:"HumanArmature|Man_"},{file:"woman_casual.glb",pre:"HumanArmature|Female_"},{file:"woman_dress.glb",pre:"HumanArmature|Female_"}];async function lp(s,t,e,n,i){try{let[r,o]=await Promise.all([fetch(s.replace(/models\/$/,"")+"cars/"+t+".json").then(E=>{if(!E.ok)throw new Error("model");return E.json()}),new Promise((E,w)=>new ur().load(s.replace(/models\/$/,"")+"cars/"+t+".jpg",E,void 0,w))]),a=Uint8Array.from(atob(r.bin),E=>E.charCodeAt(0)).buffer;o.flipY=!1,o.colorSpace=Ce,o.anisotropy=4;let c=r.body,l=new ye;l.setAttribute("position",new Se(new Float32Array(a,c.pos[0],c.pos[1]),3)),l.setAttribute("normal",new Se(new Int8Array(a,c.nor[0],c.nor[1]),3,!0)),l.setAttribute("uv",new Se(new Uint16Array(a,c.uv[0],c.uv[1]),2,!0)),l.setIndex(new Se(new Uint16Array(a,c.idx[0],c.idx[1]),1)),l.computeBoundingBox(),l.computeBoundingSphere();let h=new ze,u=new ze;u.scale.setScalar(e),h.add(u);let f=new Pt(l,new jt({map:o,side:Ue,name:"EventBody"}));f.castShadow=!0,u.add(f);let d=r.wr||n,p=r.ww||i,v=new Be(d,d,p,16);v.rotateZ(Math.PI/2);let g=new Be(d*.6,d*.6,p*1.03,10);g.rotateZ(Math.PI/2);let m=new jt({color:1250068,name:"Tire"}),_=new jt({color:9277590,name:"Rim"});for(let E of r.wheels){let w=new Pt(v,m),S=new Pt(g,_);w.position.set(E.center[0],d,E.center[2]),S.position.copy(w.position),w.castShadow=!0,u.add(w,S)}let x=l.boundingBox,y=kn.cars[t];kn.cars[t]={obj:h,def:{...y.def,paint:null},w:(x.max.x-x.min.x)*e*.94,h:(x.max.y-x.min.y)*e,len:(x.max.z-x.min.z)*e,real:!0}}catch(r){console.warn("event car model",t,r&&r.message)}}async function hp(s,t){let e=[],n=0,i=Object.keys(ap).length+cp.length,r=()=>t&&t(++n/i);for(let[o,a]of Object.entries(ap))e.push(op(s+a.file).then(c=>{let l=c.scene;l.updateMatrixWorld(!0);let u=new sn().setFromObject(l,!0).getSize(new k),f=u.x>u.z,d=new ze,p=new ze;p.add(l),f&&(p.rotation.y=Math.PI/2),d.add(p),d.updateMatrixWorld(!0);let v=new sn().setFromObject(d,!0),g=v.max.z-v.min.z,m=a.len/g;p.scale.multiplyScalar(m),d.updateMatrixWorld(!0),v=new sn().setFromObject(d,!0);let _=v.getCenter(new k);p.position.set(-_.x,-v.min.y,-_.z),d.updateMatrixWorld(!0);let x=0,y=0;d.traverse(w=>{if(w.isMesh){w.castShadow=!0;let S=Array.isArray(w.material)?w.material:[w.material];for(let P of S)if(/head/i.test(P.name)){let M=new sn().setFromObject(w,!0);x+=M.getCenter(new k).z,y++}}}),y&&x/y<0&&(p.rotation.y+=Math.PI,p.position.x*=-1,p.position.z*=-1);let E=new sn().setFromObject(d,!0);kn.cars[o]={obj:d,def:a,w:E.max.x-E.min.x,h:E.max.y-E.min.y,len:E.max.z-E.min.z},r()}));for(let o of cp)e.push(op(s+o.file).then(a=>{let c=a.scene;c.updateMatrixWorld(!0);let l=new sn().setFromObject(c,!0),u=1.76/(l.max.y-l.min.y),f=new ze;c.scale.multiplyScalar(u),c.position.y=-l.min.y*u,f.add(c),c.traverse(p=>{p.isMesh&&(p.castShadow=!0,p.frustumCulled=!1)});let d={};for(let p of a.animations)d[p.name.replace(o.pre,"").toLowerCase()]=p;kn.people.push({obj:f,clips:d}),r()}));await Promise.all(e);for(let o of Object.keys(xo))kn.cars[o]=$d(o);await Promise.all([lp(s,"zubor",1.05,.42,.38),lp(s,"sugga",1.07,.345,.42)])}var N_=["#c0392b","#2c3e50","#27ae60","#8e44ad","#f39c12","#16a085","#d35400","#7f8c8d","#2980b9","#e8e2d0","#1b1b1b","#b5651d"],br=class{constructor(t=-1,e=!0){let n=t>=0?kn.people[t]:gn(kn.people);if(this.obj=sp(n.obj),e){let i=new Ht(gn(N_));this.obj.traverse(r=>{r.isMesh&&(r.material=(Array.isArray(r.material)?r.material:[r.material]).map(o=>{if(/shirt|dress/i.test(o.name)){let a=o.clone();return a.color=i.clone(),a}if(/pants/i.test(o.name)&&_e()<.6){let a=o.clone();return a.color=new Ht(gn(["#22252b","#3d4f6b","#5b4b3a","#7d7f7a"])),a}return o}),r.material.length===1&&(r.material=r.material[0]))})}this.mixer=new Xa(this.obj),this.acts={};for(let[i,r]of Object.entries(n.clips))this.acts[i]=this.mixer.clipAction(r);this.acts.death&&(this.acts.death.setLoop(Za,1),this.acts.death.clampWhenFinished=!0),this.acts.punch&&(this.acts.punch.setLoop(Za,1),this.acts.punch.clampWhenFinished=!1),this.cur=null,this.play("idle"),this.x=0,this.z=0,this.y=0,this.h=0,this.vx=0,this.vz=0}play(t,e=.2,n=1){let i=this.acts[t]||this.acts.idle;if(this.cur===i){i.timeScale=n;return}i.reset(),i.timeScale=n,i.enabled=!0,i.setEffectiveWeight(1),i.play(),this.cur&&this.cur.crossFadeTo(i,e,!1),this.cur=i}sync(){this.obj.position.set(this.x,this.y,this.z),this.obj.rotation.y=this.h}},an={},cc=class{constructor(t,e){let n=kn.cars[t]||kn.cars.sedan;this.kind=t,this.def=n.def,this.obj=n.obj.clone(!0),this.len=n.len,this.wid=n.w,this.paint=e||gn(z_),this.lightMats=[],this.obj.traverse(i=>{i.isMesh&&(i.material=(Array.isArray(i.material)?i.material:[i.material]).map(r=>{if(n.def.paint&&r.name===n.def.paint){let o=r.clone();return o.color=new Ht(this.paint),o}if(/head/i.test(r.name)){let o=r.clone();return o.emissive=new Ht(0,0,0),this.head=o,o}if(/tail/i.test(r.name)){let o=r.clone();return o.emissive=new Ht(0,0,0),this.tail=o,o}return r}).map(r=>{let o=ac.mat?ac.mat(r):r;return r===this.head&&(this.head=o,o.emissive||(o.emissive=new Ht(0,0,0))),r===this.tail&&(this.tail=o,o.emissive||(o.emissive=new Ht(0,0,0))),o}),i.material.length===1&&(i.material=i.material[0]))}),this.x=0,this.z=0,this.y=0,this.h=0,this.vx=0,this.vz=0,this.w=0,this.pitch=0,this.roll=0,this.thr=0,this.st=0,this.hb=0,this.steer=0,this.r=Math.max(.9,this.wid*.5),this.off=this.len/2-this.r,this.dmg=0,this.driver=null,this.ai=null,this.sleep=!0}get speed(){return Math.hypot(this.vx,this.vz)}get fwd(){return this.vx*Math.sin(this.h)+this.vz*Math.cos(this.h)}place(t,e,n,i){this.x=t,this.z=e,this.h=n,this.y=i.surfaceY(t,e),this.vx=this.vz=this.w=0,this.sync(i,1)}step(t,e,n){let i=Math.sin(this.h),r=Math.cos(this.h),o=this.vx*i+this.vz*r,a=this.vx*r-this.vz*i,c=Math.abs(o),l=.62/(1+c/16);this.steer+=he(this.st*l-this.steer,-t*3.5,t*3.5);let h=0,u=this.thr,f=this.def.vmax*(this.driver==="player"?1:.85);u>0?o<-.5?h=10*u:h=this.def.acc*u*Math.max(0,1-o/f)+1*u:u<0&&(o>.5?h=10*u:h=3.5*u*Math.max(0,1+o/9)),this.hb&&(h-=Math.sign(o)*6),h-=o*.06+.0012*o*Math.abs(o)*2.2,Math.abs(u)<.05&&c<.4&&!this.hb&&(o*=.8);let d=e.surfaceY(this.x+i*2,this.z+r*2,this.y+1.2)-e.surfaceY(this.x-i*2,this.z-r*2,this.y+1.2);h-=9.8*he(d/4,-.4,.4),o+=h*t;let p=this.len*.62,v=o*Math.tan(this.steer)/p,g=this.hb?1.6:15,m=Math.abs(v*o),_=this.hb?6:19,x=m>_?g*_/m:g;this.w+=(v*(this.hb?1.35:1)-this.w)*he(x*t,0,1),a*=Math.exp(-(this.hb?1.4:m>_?7:18)*t),this.slip=Math.abs(a)+(m>_?(m-_)*.25:0),this.h=oi(this.h+this.w*t);let y=Math.sin(this.h),E=Math.cos(this.h);this.vx=o*y+a*E,this.vz=o*E-a*y,this.x+=this.vx*t,this.z+=this.vz*t;let w=0;for(let S of[this.off,-this.off,0]){let P=this.x+y*S,M=this.z+E*S,b=e.collide(P,M,this.y+.3,this.r,an,Math.hypot(this.vx,this.vz),this.vx,this.vz);if(an.broke){let C=an.broke==="t"?.7:.86;this.vx*=C,this.vz*=C,this.dmg+=an.broke==="t"?9:4,this.broke=an.broke,w=Math.max(w,an.broke==="t"?7:4.5)}if(b){this.x+=an.x-P,this.z+=an.z-M;let C=this.vx*an.nx+this.vz*an.nz;C<0&&(this.vx-=1.3*C*an.nx,this.vz-=1.3*C*an.nz,this.vx*=.92,this.vz*=.92,w=Math.max(w,-C),this.w+=S*.05*C*(this.vx*an.nz-this.vz*an.nx>0?1:-1))}}this.x=he(this.x,2,e.W-2),this.z=he(this.z,2,e.H-2),this.impact=w,w>4&&(this.dmg+=w*1.5)}sync(t,e){let n=Math.sin(this.h),i=Math.cos(this.h),r=this.y+1.2,o=t.surfaceY(this.x+n*this.len*.4,this.z+i*this.len*.4,r),a=t.surfaceY(this.x-n*this.len*.4,this.z-i*this.len*.4,r),c=t.surfaceY(this.x-i*.8,this.z+n*.8,r),l=t.surfaceY(this.x+i*.8,this.z-n*.8,r),h=(o+a+c+l)/4;this.y=h;let u=Math.atan2(a-o,this.len*.8),f=Math.atan2(l-c,1.6),d=he(e*10,0,1);this.pitch+=(u-this.pitch)*d,this.roll+=(f-this.roll)*d;let p=he(-this.w*this.fwd*.004,-.06,.06);this.obj.position.set(this.x,this.y,this.z),this.obj.rotation.set(0,0,0),this.obj.rotateY(this.h),this.obj.rotateX(this.pitch),this.obj.rotateZ(this.roll+p)}lights(t,e){this.head&&this.head.emissive.setRGB(.25+t*3.2,.24+t*2.9,.2+t*2.3),this.tail&&this.tail.emissive.setRGB(e?3.2:.35+t*1.6,0,0)}};function up(s,t){let e=Math.sin(s.h),n=Math.cos(s.h),i=Math.sin(t.h),r=Math.cos(t.h);if(Math.abs(s.x-t.x)>7||Math.abs(s.z-t.z)>7||Math.abs(s.y-t.y)>3)return 0;let o=0;for(let a of[s.off,-s.off])for(let c of[t.off,-t.off]){let l=s.x+e*a,h=s.z+n*a,u=t.x+i*c,f=t.z+r*c,d=u-l,p=f-h,v=Math.hypot(d,p),g=s.r+t.r;if(v<g&&v>1e-4){d/=v,p/=v;let m=(g-v)/2;s.x-=d*m,s.z-=p*m,t.x+=d*m,t.z+=p*m;let _=(t.vx-s.vx)*d+(t.vz-s.vz)*p;if(_<0){let x=-_*.65;s.vx-=d*x,s.vz-=p*x,t.vx+=d*x,t.vz+=p*x,s.w+=(a>0?1:-1)*x*.05,t.w-=(c>0?1:-1)*x*.05,o=Math.max(o,-_)}}}return o}var Cn={},yo=class{constructor(t,e,n,i){this.car=t,this.w=e,this.e=n,this.s=i,this.next=null,this.mode="traffic",this.wait=0,this.stuck=0,this.honk=0,this.chooseNext()}chooseNext(){let t=this.e.b.out.filter(e=>e!==this.e.rev&&e.L>.5);this.next=t.length?gn(t):this.e.rev||null}ahead(t,e){let n=this.e,i=this.s+t;i>n.L&&this.next&&(i-=n.L,n=this.next),xn.at(n,Math.min(i,n.L),e);let r=n.lane;return e.x+=-e.dz*r,e.z+=e.dx*r,e}project(){let t=this.car,e=this.e,n=1e9,i=this.s;for(let r=0;r<e.p.length-1;r++){let o=e.p[r][0],a=e.p[r][1],c=e.p[r+1][0],l=e.p[r+1][1],h=c-o,u=l-a,f=h*h+u*u||1,d=he(((t.x-o)*h+(t.z-a)*u)/f,0,1),p=Math.hypot(o+h*d-t.x,a+u*d-t.z);p<n&&(n=p,i=e.cum[r]+d*Math.sqrt(f))}this.s=i,this.dev=n}update(t,e,n,i,r){let o=this.car;this.project(),this.s>this.e.L-1.5&&this.next&&(this.s-=this.e.L,this.e=this.next,this.s=Math.max(0,this.s),this.mode==="chase"&&r?this.chooseToward(r):this.chooseNext());let a=o.speed,c=4.5+a*.45;this.ahead(c,Cn);let l=Cn.x,h=Cn.z,u=this.e.v;if(this.mode==="chase"&&r){u=26;let y=Math.hypot(r.x-o.x,r.z-o.z);y<30&&(l=r.x,h=r.z,u=he(y*1.2,6,30))}let f=this.e.L-this.s;if(this.next&&f<25){let y=Math.atan2(this.e.p[this.e.p.length-1][0]-this.e.p[this.e.p.length-2][0],this.e.p[this.e.p.length-1][1]-this.e.p[this.e.p.length-2][1]),E=Math.atan2(this.next.p[1][0]-this.next.p[0][0],this.next.p[1][1]-this.next.p[0][1]),w=Math.abs(oi(E-y));w>.35&&(u=Math.min(u,we(14,5.5,he(w/1.6,0,1))+f*.25)),this.mode!=="chase"&&this.e.b.sig&&!this.w.signalState(this.e.b,y,n)&&f>5&&(u=Math.min(u,Math.max(0,(f-7)*.9)))}let d=Math.sin(o.h),p=Math.cos(o.h),v=99;for(let y of e){if(y===o)continue;let E=y.x-o.x,w=y.z-o.z,S=E*d+w*p;if(S<0||S>22)continue;Math.abs(E*p-w*d)<2.2&&(v=Math.min(v,S-(o.len+y.len)/2))}if(i&&this.mode!=="chase"){let y=i.x-o.x,E=i.z-o.z,w=y*d+E*p;w>0&&w<14&&Math.abs(y*p-E*d)<2&&(v=Math.min(v,w-o.len/2-.5))}v<99&&(u=Math.min(u,Math.max(0,(v-2.5)*1.1))),this.mode==="chase"&&(u=Math.max(u,v<3?4:u));let g=Math.atan2(l-o.x,h-o.z),m=oi(g-o.h),_=o.fwd;o.st=he(m*2.2,-1,1),_<-.5&&(o.st=-o.st);let x=u-_;o.thr=he(x*.35,-1,1),o.hb=0,a<.5&&u>3?this.stuck+=t:this.stuck=Math.max(0,this.stuck-t),this.stuck>2.2&&(o.thr=-.7,o.st=-o.st,this.stuck>3.6&&(this.stuck=0)),v<4&&a<.5&&(this.honk+=t)}chooseToward(t){let e=this.e.b.out.filter(r=>r.L>.5);if(!e.length){this.next=this.e.rev;return}let n=null,i=1e9;for(let r of e){let o=r.p[Math.min(r.p.length-1,3)],a=Math.hypot(o[0]-t.x,o[1]-t.z)+(r===this.e.rev?30:0)+_e()*8;a<i&&(i=a,n=r)}this.next=n}},_o=class{constructor(t,e,n){this.p=new br,this.w=t,this.e=e,this.s=n,this.dir=_e()<.5?1:-1,this.off=(_e()-.5)*(e.sw?.8:1.6),this.speed=1.1+_e()*.5,this.state="walk",this.t=0,this.hp=2,this.p.play("walk",.2,this.speed/1.3),xn.at(e,n,Cn),this.p.x=Cn.x,this.p.z=Cn.z,this.p.y=t.hAt(Cn.x,Cn.z)}get x(){return this.p.x}get z(){return this.p.z}flee(t,e){if(this.state==="down")return;this.state="flee",this.t=5+_e()*3;let n=Math.atan2(this.p.x-t,this.p.z-e)+(_e()-.5)*.8;this.fh=n,this.p.play("run",.15,1.1)}knock(t,e,n){return this.state==="down"?!1:(this.state="down",this.t=14,this.p.vx=t,this.p.vz=e,this.p.play("death",.08,n?1.6:1.1),!0)}update(t,e){let n=this.p;if(this.state==="walk"){this.s+=this.speed*t*this.dir;let i=this.e;if(this.s>i.L||this.s<0){let c=this.s>i.L?i.b:i.a,l=c.e.filter(h=>h!==i);if(l.length&&_e()<.85){let h=gn(l);this.e=h,h.a===c?(this.dir=1,this.s=0):(this.dir=-1,this.s=h.L)}else this.dir=-this.dir,this.s=he(this.s,0,i.L)}xn.at(this.e,this.s,Cn);let r=Cn.x-Cn.dz*this.off*this.dir,o=Cn.z+Cn.dx*this.off*this.dir,a=Math.atan2(Cn.dx*this.dir,Cn.dz*this.dir);n.h+=oi(a-n.h)*he(t*6,0,1),n.x+=(r-n.x)*he(t*4,0,1),n.z+=(o-n.z)*he(t*4,0,1)}else if(this.state==="flee"){this.t-=t;let i=4.2;if(n.x+=Math.sin(this.fh)*i*t,n.z+=Math.cos(this.fh)*i*t,n.h+=oi(this.fh-n.h)*he(t*8,0,1),e.collide(n.x,n.z,n.y,.35,an)&&(n.x=an.x,n.z=an.z,this.fh+=(_e()<.5?1:-1)*1.2),this.t<=0){let r=e.pedGrid.query(n.x,n.z,30,[]);r.length?(this.e=gn(r),this.s=_e()*this.e.L,this.state="walk",this.p.play("walk",.3,this.speed/1.3)):this.t=2}}else this.state==="down"&&(this.t-=t,n.x+=n.vx*t,n.z+=n.vz*t,n.vx*=Math.exp(-4*t),n.vz*=Math.exp(-4*t),e.collide(n.x,n.z,n.y,.3,an)&&(n.x=an.x,n.z=an.z,n.vx=n.vz=0));n.y=e.surfaceY(n.x,n.z,n.y+1),n.mixer.update(t),n.sync()}};var lc=class{constructor(){this.ctx=null,this.on=!0}unlock(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ctx=new t;this.master=e.createGain(),this.master.gain.value=.7,this.master.connect(e.destination);let n=e.sampleRate*2,i=e.createBuffer(1,n,e.sampleRate),r=i.getChannelData(0),o=0;for(let a=0;a<n;a++){let c=Math.random()*2-1;o=(o+.02*c)/1.02,r[a]=c*.5+o*3}this.noise=i}_noiseSrc(){let t=this.ctx.createBufferSource();return t.buffer=this.noise,t.loop=!0,t}start(){if(!this.ctx||this.started)return;this.started=!0;let t=this.ctx,e=this._noiseSrc(),n=t.createBiquadFilter();n.type="lowpass",n.frequency.value=380;let i=t.createGain();i.gain.value=.06,e.connect(n).connect(i).connect(this.master),e.start();let r=t.createOscillator();r.type="sawtooth";let o=t.createOscillator();o.type="square";let a=t.createBiquadFilter();a.type="lowpass",a.frequency.value=600,a.Q.value=3;let c=t.createGain();c.gain.value=0,r.connect(a),o.connect(a),a.connect(c).connect(this.master),r.start(),o.start(),this.eng={o1:r,o2:o,ef:a,eg:c};let l=this._noiseSrc(),h=t.createBiquadFilter();h.type="bandpass",h.frequency.value=1800,h.Q.value=4;let u=t.createGain();u.gain.value=0,l.connect(h).connect(u).connect(this.master),l.start(),this.skid=u;let f=t.createOscillator();f.type="triangle";let d=t.createGain();d.gain.value=0,f.connect(d).connect(this.master),f.start(),this.siren={so:f,sgn:d};let p=t.createOscillator(),v=t.createOscillator();p.type=v.type="square",p.frequency.value=392,v.frequency.value=494;let g=t.createBiquadFilter();g.type="lowpass",g.frequency.value=1500;let m=t.createGain();m.gain.value=0,p.connect(g),v.connect(g),g.connect(m).connect(this.master),p.start(),v.start(),this.hornG=m}mute(t){this.master&&this.master.gain.setTargetAtTime(t||!this.on?0:.7,this.ctx.currentTime,.05)}toggle(){return this.on=!this.on,this.mute(!1),this.on}update(t,e,n,i){if(!this.eng)return;let r=this.ctx.currentTime;if(e){let c=Math.abs(e.fwd),l=Math.min(5,Math.floor(c/9)),h=.25+(c-l*9)/9*.75+(e.thr>0?.08:0),u=38+h*70+l*6;this.eng.o1.frequency.setTargetAtTime(u,r,.05),this.eng.o2.frequency.setTargetAtTime(u*.5,r,.05),this.eng.ef.frequency.setTargetAtTime(300+h*900+Math.abs(e.thr)*400,r,.05),this.eng.eg.gain.setTargetAtTime(.05+Math.abs(e.thr)*.06,r,.08);let f=Math.sin(e.h),d=Math.cos(e.h),p=Math.abs(e.vx*d-e.vz*f);this.skid.gain.setTargetAtTime(Math.min(.18,Math.max(0,p-2.5)*.04),r,.05)}else this.eng.eg.gain.setTargetAtTime(0,r,.15),this.skid.gain.setTargetAtTime(0,r,.1);let o=1e9;for(let c of n)o=Math.min(o,Math.hypot(c.x-i.position.x,c.z-i.position.z));let a=o<250?Math.min(.09,9/(o+30)):0;this.siren.sgn.gain.setTargetAtTime(a,r,.2),this.siren.so.frequency.setTargetAtTime(t.t%1.2<.6?720:960,r,.03)}_burst(t,e,n,i="lowpass",r=1){if(!this.ctx||!this.started)return;let o=this.ctx,a=o.currentTime,c=this._noiseSrc(),l=o.createBiquadFilter();l.type=i,l.frequency.value=e,l.Q.value=r;let h=o.createGain();h.gain.setValueAtTime(n,a),h.gain.exponentialRampToValueAtTime(.001,a+t),c.connect(l).connect(h).connect(this.master),c.start(a,Math.random()),c.stop(a+t+.05)}_tone(t,e,n,i,r="sine",o=0){if(!this.ctx||!this.started)return;let a=this.ctx,c=a.currentTime+o,l=a.createOscillator();l.type=r,l.frequency.setValueAtTime(t,c),l.frequency.exponentialRampToValueAtTime(e,c+n);let h=a.createGain();h.gain.setValueAtTime(i,c),h.gain.exponentialRampToValueAtTime(.001,c+n),l.connect(h).connect(this.master),l.start(c),l.stop(c+n+.05)}crash(t){let e=Math.min(1,t/15);this._burst(.35+e*.4,900,.25+e*.5),this._tone(90,40,.3,.3*e)}thud(){this._tone(140,50,.18,.4),this._burst(.12,500,.2)}punch(){this._tone(180,60,.12,.45),this._burst(.08,1200,.25)}whoosh(){this._burst(.15,2500,.12,"bandpass",2)}door(){this._tone(220,120,.1,.2,"square"),this._burst(.06,800,.15)}blip(){this._tone(880,1320,.12,.15,"square"),this._tone(1320,1760,.15,.12,"square",.1)}win(){[523,659,784,1046].forEach((t,e)=>this._tone(t,t,.25,.14,"square",e*.11))}fail(){[392,330,262,196].forEach((t,e)=>this._tone(t,t*.98,.3,.14,"sawtooth",e*.16))}boom(){this._burst(1.6,300,.9),this._tone(70,25,1.2,.6)}shout(){this._tone(320,520,.18,.12,"sawtooth"),this._tone(520,280,.25,.1,"sawtooth",.16)}horn(t){this.hornG&&this.hornG.gain.setTargetAtTime(t?.12:0,this.ctx.currentTime,.02)}};var pe=s=>document.querySelector(s),hc=class{constructor(t,e){this.G=t,this.mobile=e,this.stick={active:!1,x:0,y:0},this.btn={hb:0,atk:0,gas:0,brake:0},this.look={dx:0},this.mm=pe("#mm"),this.mmc=this.mm.getContext("2d"),this.mmT=0,document.body.classList.toggle("touch",e||matchMedia("(pointer: coarse)").matches),pe("#bPlay").addEventListener("click",()=>this.onStart&&this.onStart()),pe("#bResume").addEventListener("click",()=>this.onPause&&this.onPause()),pe("#bPause").addEventListener("click",()=>this.onPause&&this.onPause()),pe("#bMap").addEventListener("click",()=>this.toggleMap(this.G.world,this.G)),pe("#map").addEventListener("click",()=>{this.mapWide?this.toggleMap():(this.mapWide=!0,pe("#map").hidden=!0,this.toggleMap(this.G.world,this.G),pe("#maphint").textContent="ťukni pre zatvorenie")}),document.querySelectorAll("[data-detail]").forEach(n=>n.addEventListener("click",()=>{document.querySelectorAll("[data-detail]").forEach(i=>i.classList.toggle("on",i===n)),this.onDetail&&this.onDetail(+n.dataset.detail)})),pe("#bSound").addEventListener("click",()=>{let n=this.snd&&this.snd.toggle();pe("#bSound").textContent=n?"Zvuk: ZAP":"Zvuk: VYP"})}loading(t,e){pe("#loadbar i").style.width=Math.round(t*100)+"%",e&&(pe("#loadtxt").textContent=e)}startList(t,e,n){let i=pe("#spawnSel");i&&(i.innerHTML=t.map(([r,o])=>`<option value="${r}"${r===e?" selected":""}>${o}</option>`).join(""),i.addEventListener("change",()=>n(i.value)))}startBusy(t){let e=pe("#spawnSel"),n=pe("#bPlay");e&&(e.disabled=t),n&&(n.disabled=t,n.textContent=t?"PRESÚVAM…":"HRAŤ")}ready(){pe("#load").hidden=!0,pe("#title").hidden=!1}play(){pe("#title").hidden=!0,pe("#hud").hidden=!1,document.body.classList.add("playing")}pause(t){pe("#pause").hidden=!t}error(t){pe("#loadtxt").textContent="Chyba: "+t}toast(t){let e=pe("#toast");e.textContent=t,e.classList.remove("show"),e.offsetWidth,e.classList.add("show")}big(t,e,n,i=2.6){let r=pe("#big");r.querySelector("b").textContent=t,r.querySelector("b").style.color=n||"#fff",r.querySelector("span").textContent=e||"",r.classList.remove("show"),r.offsetWidth,r.style.animationDuration=i+"s",r.classList.add("show")}flash(t,e){let n=pe("#flash");n.style.background=t,n.style.transition="none",n.style.opacity=e,requestAnimationFrame(()=>{n.style.transition="opacity .6s",n.style.opacity=0})}hint(t){if(this._hint===t)return;this._hint=t;let e=pe("#hint");e.textContent=t,e.hidden=!t||this.mobile}flashHint(){}bindTouch(t,e){this.snd=e;let n=pe("#stick"),i=pe("#stick i"),r=null,o=0,a=0,c=null,l=0,h=!1,u=52,f=78,d=pe("#touch");d.addEventListener("touchstart",g=>{e.unlock();for(let m of g.changedTouches)if(m.clientX<innerWidth*.5&&r===null){if(r=m.identifier,o=m.clientX,a=m.clientY,h=document.body.classList.contains("incar"),h){let _=n.getBoundingClientRect();o=_.left+_.width/2;let x=Math.max(-f,Math.min(f,m.clientX-o));i.style.transform=`translate(${x}px,0)`,this.stick.active=!0,this.stick.x=x/f,this.stick.y=0;continue}n.style.left=o+"px",n.style.top=a+"px",n.classList.add("on"),this.stick.active=!0,this.stick.x=this.stick.y=0}else c===null&&(c=m.identifier,l=m.clientX);g.preventDefault()},{passive:!1}),d.addEventListener("touchmove",g=>{for(let m of g.changedTouches)if(m.identifier===r&&h){let _=Math.max(-f,Math.min(f,m.clientX-o));i.style.transform=`translate(${_}px,0)`,this.stick.x=_/f,this.stick.y=0}else if(m.identifier===r){let _=m.clientX-o,x=m.clientY-a,y=Math.hypot(_,x);y>u&&(_*=u/y,x*=u/y),i.style.transform=`translate(${_}px,${x}px)`,this.stick.x=_/u,this.stick.y=-x/u}else m.identifier===c&&(this.look.dx+=(m.clientX-l)*.009,l=m.clientX);g.preventDefault()},{passive:!1});let p=g=>{for(let m of g.changedTouches)m.identifier===r&&(r=null,this.stick.active=!1,this.stick.x=this.stick.y=0,i.style.transform="",n.classList.remove("on")),m.identifier===c&&(c=null)};d.addEventListener("touchend",p),d.addEventListener("touchcancel",p);let v=(g,m)=>{let _=pe(g);_.addEventListener("touchstart",y=>{e.unlock(),this.btn[m]=1,_.classList.add("dn"),y.preventDefault(),y.stopPropagation()},{passive:!1});let x=y=>{this.btn[m]=0,_.classList.remove("dn"),y.preventDefault()};_.addEventListener("touchend",x),_.addEventListener("touchcancel",x)};v("#bGas","gas"),v("#bBrake","brake"),v("#bHb","hb"),v("#bAtk","atk"),pe("#bAct").addEventListener("touchstart",g=>{e.unlock(),t.act=1,g.preventDefault(),g.stopPropagation()},{passive:!1}),pe("#bAct").addEventListener("click",()=>t.act=1)}update(t,e,n){pe("#money").textContent="€ "+Math.floor(t.money).toLocaleString("sk-SK");let i="★".repeat(t.wanted)+"☆".repeat(5-t.wanted);this._st!==i&&(this._st=i,pe("#stars").textContent=i,pe("#stars").classList.toggle("hot",t.wanted>0));let r=Math.floor(t.tod),o=Math.floor(t.tod%1*60);pe("#clock").textContent=String(r).padStart(2,"0")+":"+String(o).padStart(2,"0");let a=t.street?t.district?t.street+" · "+t.district:t.street:t.district||"";if(this._street!==a){this._street=a;let l=pe("#street");l.textContent=a,l.classList.remove("show"),l.offsetWidth,a&&l.classList.add("show")}let c=e.goalText;if(e.goal){let l=Math.hypot(e.goal.x-e.px,e.goal.z-e.pz);c+=" · "+(l>1e3?(l/1e3).toFixed(1)+" km":Math.round(l)+" m")}this._gt!==c&&(this._gt=c,pe("#goal").textContent=c),pe("#speed").textContent=e.speed!==null?Math.round(e.speed)+" km/h":"",pe("#hp").style.width=Math.max(0,t.hp)+"%",document.body.classList.toggle("incar",e.inCar),document.body.classList.toggle("nearcar",e.nearCar||e.inCar),pe("#bAct").textContent=e.inCar?"VYSTÚP":"NASTÚP",this.mmT-=1,this.mmT<=0&&(this.mmT=2,this.drawMini(e,n))}drawMini(t,e){let n=this.mm,i=this.mmc,r=n.width,o=130,a=r/2/o,c=t.yaw+Math.PI,l=-Math.PI/2-Math.atan2(Math.cos(c),Math.sin(c));i.save(),i.clearRect(0,0,r,r),i.beginPath(),i.arc(r/2,r/2,r/2-2,0,Math.PI*2),i.clip(),i.fillStyle="#111",i.fillRect(0,0,r,r),i.translate(r/2,r/2),i.rotate(l),i.scale(a,a),i.translate(-t.px,-t.pz),i.imageSmoothingEnabled=!0,e.drawGround(i,t.px,t.pz,o*1.5),i.restore(),i.fillStyle="rgba(0,0,0,0.15)",i.beginPath(),i.arc(r/2,r/2,r/2-2,0,Math.PI*2),i.fill();let h=(f,d)=>{let p=(f-t.px)*a,v=(d-t.pz)*a,g=Math.cos(l),m=Math.sin(l);return[r/2+p*g-v*m,r/2+p*m+v*g]},u=(f,d,p,v,g)=>{let[m,_]=h(f,d),x=m-r/2,y=_-r/2,E=Math.hypot(x,y),w=r/2-8;if(E>w){if(!g)return;m=r/2+x/E*w,_=r/2+y/E*w}i.fillStyle=p,i.beginPath(),i.arc(m,_,v,0,Math.PI*2),i.fill(),i.strokeStyle="#000",i.lineWidth=1.5,i.stroke()};for(let f of t.markers)f.on&&u(f.x,f.z,f.c,6,!0);for(let f of t.police)u(f.x,f.z,performance.now()%500<250?"#ff3030":"#3060ff",4.5,!1);t.goal&&u(t.goal.x,t.goal.z,"#ff4fd8",7,!0),i.save(),i.translate(r/2,r/2),i.rotate(l+Math.PI-t.h),i.fillStyle="#fff",i.strokeStyle="#000",i.lineWidth=2,i.beginPath(),i.moveTo(0,-9),i.lineTo(6,7),i.lineTo(0,3),i.lineTo(-6,7),i.closePath(),i.fill(),i.stroke(),i.restore(),i.strokeStyle="rgba(255,255,255,0.8)",i.lineWidth=3,i.beginPath(),i.arc(r/2,r/2,r/2-2,0,Math.PI*2),i.stroke()}toggleMap(t,e){let n=pe("#map");if(!n.hidden||!t){n.hidden=!0,this.mapWide=!1;return}this.mapWide||(pe("#maphint").textContent="ťukni pre celé mesto"),n.hidden=!1;let i=pe("#mapc"),r=Math.min(innerWidth,innerHeight)*.92*(devicePixelRatio||1);i.width=i.height=r,i.style.width=i.style.height=r/(devicePixelRatio||1)+"px";let o=i.getContext("2d"),a=window.__gtbPos&&window.__gtbPos(),c=this.mapWide?t.H/2:900,l=Math.min(t.W-c,Math.max(c,a?a.x:t.W/2)),h=Math.min(t.H-c,Math.max(c,a?a.z:t.H/2)),u=r/(2*c);o.fillStyle="#111",o.fillRect(0,0,r,r),o.save(),o.scale(u,u),o.translate(-(l-c),-(h-c)),t.drawGround(o,l,h,c*1.5),o.restore(),o.translate(-(l-c)*u,-(h-c)*u);let f=this._lastI,d=(g,m,_,x)=>{o.fillStyle=_,o.strokeStyle="#000",o.lineWidth=3,o.beginPath(),o.arc(g*u,m*u,x,0,7),o.fill(),o.stroke()},p=e&&e.world?window.__gtbLOC:null;if(window.__gtbLM&&window.__gtbLM(d,r),p){for(let g of p.contacts)d(g[0],g[1],"#ffcc33",r/70);for(let g of p.races)d(g[0],g[1],"#33e0ff",r/70)}let v=window.__gtbPos&&window.__gtbPos();if(v){v.goal&&d(v.goal.x,v.goal.z,"#ff4fd8",r/60),o.save(),o.translate(v.x*u,v.z*u),o.rotate(Math.PI-v.h),o.fillStyle="#fff",o.strokeStyle="#000",o.lineWidth=3;let g=r/50;o.beginPath(),o.moveTo(0,-g),o.lineTo(g*.7,g*.8),o.lineTo(0,g*.35),o.lineTo(-g*.7,g*.8),o.closePath(),o.fill(),o.stroke(),o.restore()}}};var D_=`attribute float aSize; attribute float aAlpha; attribute vec3 aCol;
varying float vA; varying vec3 vC;
uniform float uScale;
void main(){
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_PointSize = min(aSize * uScale / max(-mv.z, 0.5), 260.0);
  gl_Position = projectionMatrix * mv; vA = aAlpha; vC = aCol;
}`,U_=`varying float vA; varying vec3 vC;
void main(){
  vec2 d = gl_PointCoord - 0.5; float r = dot(d, d) * 4.0;
  float a = vA * (1.0 - smoothstep(0.25, 1.0, r));
  if (a < 0.004) discard;
  gl_FragColor = vec4(vC, a);
}`,uc=class{constructor(t,e,n){this.max=e,this.n=0,this.p=new Float32Array(e*3),this.v=new Float32Array(e*3),this.life=new Float32Array(e),this.ttl=new Float32Array(e),this.s0=new Float32Array(e),this.s1=new Float32Array(e),this.a0=new Float32Array(e),this.grav=new Float32Array(e),this.drag=new Float32Array(e),this.size=new Float32Array(e),this.alpha=new Float32Array(e),this.col=new Float32Array(e*3);let i=new ye;i.setAttribute("position",new Se(this.p,3).setUsage(co)),i.setAttribute("aSize",new Se(this.size,1).setUsage(co)),i.setAttribute("aAlpha",new Se(this.alpha,1).setUsage(co)),i.setAttribute("aCol",new Se(this.col,3).setUsage(co)),i.setDrawRange(0,0),this.mat=new vn({vertexShader:D_,fragmentShader:U_,uniforms:{uScale:{value:400}},transparent:!0,depthWrite:!1,blending:n?ii:Gi}),this.pts=new cr(i,this.mat),this.pts.frustumCulled=!1,this.pts.renderOrder=5,t.add(this.pts),this.g=i}emit(t,e,n,i,r,o,a,c,l,h,u,f,d,p=0,v=0){if(this.n>=this.max)return;let g=this.n++;this.p.set([t,e,n],g*3),this.v.set([i,r,o],g*3),this.col.set([u,f,d],g*3),this.life[g]=0,this.ttl[g]=a,this.s0[g]=c,this.s1[g]=l,this.a0[g]=h,this.grav[g]=p,this.drag[g]=v}update(t){let e=this.n;for(let n=0;n<e;n++){if(this.life[n]+=t,this.life[n]>=this.ttl[n]){if(e--,n!==e){for(let o of[this.p,this.v,this.col])for(let a=0;a<3;a++)o[n*3+a]=o[e*3+a];for(let o of[this.life,this.ttl,this.s0,this.s1,this.a0,this.grav,this.drag])o[n]=o[e];n--}continue}let i=this.life[n]/this.ttl[n],r=Math.exp(-this.drag[n]*t);this.v[n*3]*=r,this.v[n*3+2]*=r,this.v[n*3+1]=this.v[n*3+1]*r-this.grav[n]*t;for(let o=0;o<3;o++)this.p[n*3+o]+=this.v[n*3+o]*t;this.size[n]=this.s0[n]+(this.s1[n]-this.s0[n])*i,this.alpha[n]=this.a0[n]*Math.min(1,i*6)*(1-i)}this.n=e,this.g.setDrawRange(0,e);for(let n of["position","aSize","aAlpha","aCol"])this.g.attributes[n].needsUpdate=!0}},fc=class{constructor(t){this.smoke=new uc(t,260,!1),this.glow=new uc(t,700,!0),this.dust=[],this.on=!0,this.t=0}setScale(t){this.smoke.mat.uniforms.uScale.value=t,this.glow.mat.uniforms.uScale.value=t}tyres(t,e){if(!this.on||!t||t.speed<4)return;let n=Math.max(t.slip||0,t.hb?t.speed*.6:0);if(n<3.5)return;let i=Math.min(60,(n-3)*9)*e,r=Math.sin(t.h),o=Math.cos(t.h);for(let a of[-1,1]){if(Math.random()>i)continue;let c=a*.8,l=-1.4,h=t.x+c*o+l*r,u=t.z-c*r+l*o,f=.7+Math.random()*.15;this.smoke.emit(h,t.y+.25,u,(Math.random()-.5)*1.2,.6+Math.random()*.7,(Math.random()-.5)*1.2,1.4+Math.random(),.7,4.2,.2,f,f,f*1.02,-.15,1.2)}}fountains(t,e,n,i){if(this.on)for(let r of t){if(Math.abs(r.x-e)>140||Math.abs(r.z-n)>140)continue;let o=Math.min(10,r.area/8)*i*6;for(let a=0;a<o;a++){let c=Math.random()*6.283,l=.4+Math.random()*.9;this.glow.emit(r.x+Math.cos(c)*.3,r.y+.3,r.z+Math.sin(c)*.3,Math.cos(c)*l,4.2+Math.random()*1.6,Math.sin(c)*l,1.3,.16,.22,.55,.75,.85,.95,9.8,.2)}}}air(t,e,n,i){if(!this.on)return;this.t+=i;let r=3*i*60;for(let o=0;o<r;o++){if(Math.random()>.35)continue;let a=t.x+(Math.random()-.5)*50,c=t.z+(Math.random()-.5)*50,l=t.y+(Math.random()-.6)*12;if(n>.5){if(Math.random()>.3)continue;this.glow.emit(a,l-2,c,(Math.random()-.5)*.6,(Math.random()-.3)*.3,(Math.random()-.5)*.6,3+Math.random()*3,.12,.1,.9,1,.95,.45,0,.3)}else if(e>.05){let h=.45*e;this.glow.emit(a,l,c,(Math.random()-.5)*.4,(Math.random()-.4)*.15,(Math.random()-.5)*.4,5+Math.random()*4,.07,.07,h,1,.92,.75,0,.1)}}}update(t){this.smoke.update(t),this.glow.update(t)}};var F_=matchMedia("(pointer: coarse)").matches||"ontouchstart"in window,wn=F_&&Math.min(screen.width,screen.height)<900,jh=(document.querySelector("meta[name=gtb-base]")||{}).content||"./",ct=window.__gtb={t:0,tod:18.4,money:250,wanted:0,heat:0,hp:100,mode:"load",inCar:null,mission:null,paused:!1},gc=document.getElementById("c"),Er=new qr({canvas:gc,antialias:!1,powerPreference:"high-performance"});Er.setPixelRatio(1);Er.shadowMap.enabled=!0;Er.shadowMap.type=wn?qa:$l;var li,bo=[],gi=!0,ws=null,Pn={zoneNow:!1,obst:()=>We,update(){},flash(){},maybeTaxi(){},livery(){},goalText:()=>""},Ke=new Wi,He=new ln(60,1,.3,2700),ae=new hc(ct,wn),Xe=new lc,Bt,dc=new Ga(12571903,5918784,1.2),Ln=new pr(16777215,3);Ln.castShadow=!0;Ln.shadow.mapSize.set(wn?1024:2048,wn?1024:2048);var wo=75;Object.assign(Ln.shadow.camera,{left:-wo,right:wo,top:wo,bottom:-wo,near:1,far:600});Ln.shadow.bias=-.0015;Ln.shadow.normalBias=.6;Ke.add(dc,Ln,Ln.target);var Ms=new dr(16769712,0,55,.55,.6,1.2);Ke.add(Ms,Ms.target);var yp={uSun:Fe.uSun,uNight:Fe.uNight,uTime:Fe.uTime},Co=new Pt(new Kn(1800,32,16),new vn({uniforms:yp,side:mn,depthWrite:!1,fog:!1,vertexShader:"varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:Ud}));Co.frustumCulled=!1;Ke.add(Co);Ke.fog=new Aa(9085112,.0026);var _p=new Be(1.6,1.6,26,16,1,!0);_p.translate(0,13,0);function k_(s){let t=new Pt(_p,new vn({uniforms:{uC:{value:new Ht(s)},uTime:Fe.uTime},transparent:!0,depthWrite:!1,side:Ue,blending:ii,vertexShader:"varying vec2 vU; varying float vD; void main(){ vU = uv; vec4 mv = modelViewMatrix*vec4(position,1.); vD = -mv.z; gl_Position = projectionMatrix*mv; }",fragmentShader:`varying vec2 vU; varying float vD; uniform vec3 uC; uniform float uTime;
        void main(){ float a = pow(1.0 - vU.y, 1.6) * (0.65 + 0.35*sin(vU.y*30.0 - uTime*5.0)) * smoothstep(4.0, 14.0, vD); gl_FragColor = vec4(uC*a*1.1, a); }`}));return t.frustumCulled=!1,t}var zn={},Ee={mx:0,my:0,run:0,act:0,atk:0,hb:0,camDX:0,camDrag:0};addEventListener("keydown",s=>{s.repeat||(zn[s.code]=1,(s.code==="KeyE"||s.code==="KeyF"||s.code==="Enter")&&(Ee.act=1),s.code==="KeyM"&&ae.toggleMap(Bt,ct),s.code==="KeyH"&&Xe.horn(!0),(s.code==="Escape"||s.code==="KeyP")&&Lp(),ct.mode==="title"&&(s.code==="Space"||s.code==="Enter")&&Pp(),Xe.unlock())});addEventListener("keyup",s=>{zn[s.code]=0,s.code==="KeyH"&&Xe.horn(!1)});var ou=!1,iu=0;gc.addEventListener("mousedown",s=>{ou=!0,iu=s.clientX,Xe.unlock()});addEventListener("mouseup",()=>ou=!1);addEventListener("mousemove",s=>{ou&&(Ee.camDX+=(s.clientX-iu)*.006,iu=s.clientX,Ee.camDrag=1.5)});ae.bindTouch(Ee,Xe);ae.onStart=()=>Pp();ae.onPause=()=>Lp();ae.onDetail=s=>{ct.detail=s,cu()};function O_(){let s=0,t=0;(zn.KeyA||zn.ArrowLeft)&&(s-=1),(zn.KeyD||zn.ArrowRight)&&(s+=1),(zn.KeyW||zn.ArrowUp)&&(t+=1),(zn.KeyS||zn.ArrowDown)&&(t-=1),ae.stick.active&&(s=ae.stick.x,t=ae.stick.y),Ee.mx=s,Ee.my=t,Ee.run=zn.ShiftLeft||zn.ShiftRight||ae.stick.active&&Math.hypot(ae.stick.x,ae.stick.y)>.92?1:0,Ee.hb=zn.Space||ae.btn.hb?1:0,Ee.atk=zn.Space||ae.btn.atk?1:0,Ee.gas=ae.btn.gas,Ee.brake=ae.btn.brake}var Lt,We=[],On=[],Bn=[],Dt=null,Mp=[],Jh=new k;function Ts(s,t,e,n,i){let r=new cc(s,i);return r.place(t,e,n,Bt),Ke.add(r.obj),We.push(r),r}function To(s){let t=We.indexOf(s);t>=0&&We.splice(t,1),Ke.remove(s.obj),s.siren&&(s.siren=null);let e=Bn.indexOf(s);e>=0&&Bn.splice(e,1)}var bp=["fabka","fabka","fabka","oktavka","oktavka","oktavka","kombi","kombi","golfik","golfik","favorit","esuv","esuv","dacik","hatch","wagon"];function B_(s,t){for(let e=0;e<12;e++){let n=_e()*Math.PI*2,i=70+_e()*110,r=s+Math.sin(n)*i,o=t+Math.cos(n)*i,a=Bt.nearestEdge(r,o,40);if(!a||a.e.L<12)continue;let c=he(a.s,3,a.e.L-3);xn.at(a.e,c,qt);let l=qt.x-qt.dz*a.e.lane,h=qt.z+qt.dx*a.e.lane;if(We.some(d=>Math.hypot(d.x-l,d.z-h)<9)||Math.hypot(l-s,h-t)<55)continue;let u=Ts(gn(bp),l,h,Math.atan2(qt.dx,qt.dz));Pn.maybeTaxi(u),u.driver="ai",u.ai=new yo(u,Bt,a.e,c);let f=Math.min(a.e.v,9);return u.vx=qt.dx*f,u.vz=qt.dz*f,u}}var qt={};function H_(s,t){for(let e=0;e<10;e++){let n=_e()*Math.PI*2,i=50+_e()*90,r=Bt.nearestEdge(s+Math.sin(n)*i,t+Math.cos(n)*i,40);if(!r||r.e.r.c>2||r.e.L<14)continue;let o=he(r.s,4,r.e.L-4);xn.at(r.e,o,qt);let a=r.e.r.w/2-1.05,c=qt.x-qt.dz*a,l=qt.z+qt.dx*a;if(We.some(u=>Math.hypot(u.x-c,u.z-l)<6)||Math.hypot(c-s,l-t)<40)continue;let h=Ts(gn(bp),c,l,Math.atan2(qt.dx,qt.dz));return h.parked=!0,h}}function au(s,t,e){let n=Bt.pedGrid.query(s,t,70,[]);for(let i=0;i<8&&n.length;i++){let r=gn(n),o=_e()*r.L;xn.at(r,o,qt);let a=Math.hypot(qt.x-s,qt.z-t);if(a<(e?10:26)||a>72||Bt.onDeck(qt.x,qt.z,999)&&!r.sw)continue;let c=new _o(Bt,r,o);return Ke.add(c.p.obj),On.push(c),c}}function G_(s){let t=On.indexOf(s);t>=0&&On.splice(t,1),Ke.remove(s.p.obj)}function V_(s,t){if(gi)return null;for(let e=0;e<10;e++){let n=_e()*Math.PI*2,i=90+_e()*60,r=Bt.nearestEdge(s+Math.sin(n)*i,t+Math.cos(n)*i,50);if(!r||(xn.at(r.e,r.s,qt),Math.hypot(qt.x-s,qt.z-t)<70))continue;let o=gn(["kombi","kombi","esuv","golfik"]),a=Ts(o,qt.x,qt.z,Math.atan2(qt.dx,qt.dz),"#eef0f2");return a.driver="police",a.ai=new yo(a,Bt,r.e,r.s),a.ai.mode="chase",Pn.livery(a,o==="esuv"?"pz25":"pz"),Bn.push(a),a}}var ci={vy:0,punchT:0,hurtT:0};function W_(s,t){let e=xo[t],n=document.createElement("canvas");n.width=512,n.height=128;let i=n.getContext("2d");i.fillStyle="#c9ccd2",i.fillRect(0,86,512,42),i.fillStyle="#ffd23a",i.fillRect(0,74,512,8),i.fillStyle="#d7263d",i.fillRect(0,82,512,6),i.fillStyle="#ffffff",i.font="800 62px Arial, Helvetica, sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText(t.toUpperCase(),256,40);let r=new Yn(n);r.colorSpace=Ce,r.anisotropy=4;let o=new jt({map:r,transparent:!0,polygonOffset:!0,polygonOffsetFactor:-2}),a=e.L*.5,c=a/4,l=(e.clear||.3)+c/2+.12;for(let h of[1,-1]){let u=new Pt(new ri(a,c),o);u.position.set(h*(e.W/2+.012),l,-e.L*.06),u.rotation.y=h*Math.PI/2,s.obj.add(u)}}var So=[],X_=new Ve(.16,.05,.22);function su(s,t,e){let n=Math.min(.17,(s.crushK||0)+t*.0035);if(s.crushK=n,s.obj.scale.set(1+n*.22,1-n*.5,1-n*.75),e||So.length>70)return;let i=Math.min(8,2+Math.floor(t/3));for(let r=0;r<i;r++){let o=new Pt(X_,new jt({color:r%3?new Ht(s.paint||"#888"):2237995}));o.position.set(s.x+_e(-.8,.8),s.y+_e(.4,1.1),s.z+_e(-.8,.8)),Ke.add(o),So.push({m:o,vx:s.vx*.5+_e(-4,4),vy:_e(2.5,6),vz:s.vz*.5+_e(-4,4),t:0,r:[_e(-9,9),_e(-9,9),_e(-9,9)]})}}function q_(s){for(let t=So.length-1;t>=0;t--){let e=So[t];e.t+=s,e.vy-=16*s,e.m.position.x+=e.vx*s,e.m.position.y+=e.vy*s,e.m.position.z+=e.vz*s;let n=Bt.surfaceY(e.m.position.x,e.m.position.z,e.m.position.y+1)+.04;e.m.position.y<n&&(e.m.position.y=n,e.vy*=-.3,e.vx*=.6,e.vz*=.6,e.r=[0,0,0]),e.m.rotation.x+=e.r[0]*s,e.m.rotation.y+=e.r[1]*s,e.m.rotation.z+=e.r[2]*s,e.t>6&&(Ke.remove(e.m),e.m.material.dispose(),So.splice(t,1))}}function Ss(s,t){Lt.x=s,Lt.z=t,Lt.y=Bt.surfaceY(s,t),Lt.sync()}function Y_(s){if(s.driver==="ai"||s.driver==="police"){let e=new _o(Bt,Bt.pedEdges[0],0);e.p.x=s.x-Math.cos(s.h)*1.6,e.p.z=s.z+Math.sin(s.h)*1.6,Ke.add(e.p.obj),On.push(e),e.flee(Lt.x,Lt.z),Es(s.driver==="police"?2:1,"krádež auta"),Xe.shout()}else s.parked&&!s.safe&&_e()<.35&&(s.alarm=6,Es(1,"alarm"));s.driver="player",s.ai=null,s.parked=!1,Dt=s,ct.inCar=s,Lt.obj.visible=!1;let t=Bn.indexOf(s);t>=0&&Bn.splice(t,1),Xe.door(),ae.flashHint(""),ct.mission&&ct.mission.onEnter&&ct.mission.onEnter(s)}function Tr(){let s=Dt;if(!s)return;let t=-Math.cos(s.h),e=Math.sin(s.h),n=s.x+t*1.7,i=s.z+e*1.7;Bt.collide(n,i,s.y,.4,pc)&&(n=s.x-t*1.7,i=s.z-e*1.7),s.driver=null,s.thr=0,s.st=0,s.hb=1,Dt=null,ct.inCar=null,Lt.obj.visible=!0,Lt.h=s.h,Ss(n,i),Xe.door()}var pc={};function Es(s,t){if(gi||s<=0||ct.mode!=="play")return;ct.heat+=s;let e=he(Math.floor(ct.heat),0,5);e>ct.wanted&&(ct.wanted=e,ae.toast("HĽADANÝ "+"★".repeat(e)+(t?" · "+t:""))),ct.coolT=0}var Ie={start:[2187,1704],contact:[2099,1566],race:[1874,1772],garage:[2066,2110],hospital:[2254,1626],contacts:[],races:[]},Z_={contacts:[[17.1107,48.1128,"Petržalka"],[17.1049,48.101,"Petržalka – Lúky"],[17.1492,48.1528,"Ružinov"],[17.1385,48.143,"Nivy"],[17.1985,48.144,"Vrakuňa"],[17.206,48.1265,"Podunajské Biskupice"]],races:[[17.1235,48.117,"Petržalka"],[17.162,48.147,"Ružinov"],[17.19,48.1395,"Vrakuňa"]]},K_=[[17.106,48.146,"Staré Mesto"],[17.118,48.151,"Staré Mesto"],[17.092,48.146,"Staré Mesto"],[17.132,48.146,"Nivy"],[17.128,48.139,"Nivy"],[17.152,48.152,"Ružinov"],[17.15,48.142,"Ružinov"],[17.172,48.15,"Ružinov – Trnávka"],[17.165,48.138,"Ružinov – Prievoz"],[17.197,48.144,"Vrakuňa"],[17.207,48.137,"Vrakuňa"],[17.203,48.125,"Podunajské Biskupice"],[17.18,48.126,"Vlčie hrdlo"],[17.165,48.112,"Vlčie hrdlo"],[17.15,48.13,"Prístav"],[17.11,48.13,"Petržalka"],[17.108,48.118,"Petržalka"],[17.125,48.122,"Petržalka"],[17.105,48.103,"Petržalka"],[17.13,48.108,"Petržalka"],[17.088,48.125,"Petržalka"],[17.145,48.1,"Petržalka"],[17.1,48.166,"Kramáre"],[17.118,48.163,"Nové Mesto"],[17.14,48.163,"Nové Mesto"],[17.152,48.17,"Nové Mesto"],[17.172,48.17,"Ružinov"],[17.2,48.166,"Ružinov – Avion"],[17.128,48.172,"Nové Mesto"]],Po=(s,t)=>{let e=Bt.d.meta;return[(s-e.lon0)*e.mx,(e.lat1-t)*e.my]};function j_(s,t){let e="",n=1e9;for(let i of K_){i.p||(i.p=Po(i[0],i[1]));let r=Math.hypot(i.p[0]-s,i.p[1]-t);r<n&&(n=r,e=i[2])}return e}function J_(){Ie.contacts.push([Ie.contact[0],Ie.contact[1],"Staré Mesto"]),Ie.races.push([Ie.race[0],Ie.race[1],"Staré Mesto"]);for(let s of["contacts","races"])for(let[t,e,n]of Z_[s]){let[i,r]=Po(t,e),o=null,a=1e9;for(let c of Bt.edgeGrid.query(i,r,450,[])){let l=c.e;if(l.r.b||l.L<12||l.r.c>3)continue;xn.at(l,l.L/2,qt);let h=l.r.w/2+(s==="races"?-1.5:2.2),u=qt.x-qt.dz*h,f=qt.z+qt.dx*h;if(Bt.hAt(u,f)<Bt.water+1.5)continue;let d=Math.hypot(u-i,f-r);d<a&&(a=d,o=[u,f,n])}o&&Ie[s].push(o)}}var $_=[["Most Apollo",17.1281,48.1372,60],["Eurovea a nové SND",17.1215,48.1405,60],["Starý most",17.1167,48.1385,45],["Sad Janka Kráľa",17.109,48.1345,70],["Prístavný most",17.139,48.134,70],["Veľký Draždiak",17.1195,48.1095,90],["Štrkovecké jazero",17.151,48.1545,80],["Zimný prístav",17.142,48.14,90],["Malý Dunaj vo Vrakuni",17.199,48.1425,80],["Slovnaft",17.179,48.127,160]],wp=[["Kamenné námestie: Prior a Hotel Kyjev",2562,1150,40],["Kácečko – terasa s výhľadom na Kyjev",2563,1116,9]],zi=[["nabrezie","Staré Mesto – nábrežie",{xy:[2187,1704]}],["galvaniho","Galvaniho 33B (Ružinov)",{ll:[17.1737,48.17124],look:"here"}],["dudvazska","Dudvážska (Podunajské Biskupice)",{ll:[17.213,48.1376]}],["nivy","OC Nivy",{xy:[3618,1066],look:[3600,985]}],["obchodna","Obchodná",{ll:[17.11,48.1473]}],["hrad","Bratislavský hrad",{xy:[1485,1556],look:[1490,1512]}],["petrzalka","Petržalka – Draždiak",{ll:[17.1195,48.1095]}],["kamenne","Kamenné námestie (Kácečko)",{xy:[2548,1118],look:[2595,1068]}],["ufo","Most SNP a UFO (Rázusovo nábrežie)",{xy:[1874,1772],look:"ufo"}],["eurovea","Eurovea",{ll:[17.1225,48.14],look:[3495,1762]}]];function Q_(s){if(s){for(let t of["start","contact","race","garage","hospital"])Ie[t][1]+=s;for(let t of wp)t[2]+=s;for(let[,,t]of zi)t.xy&&(t.xy[1]+=s),Array.isArray(t.look)&&(t.look[1]+=s);yc+=s}}var Sp=s=>(zi.find(t=>t[0]===s)||zi[0])[2].look||null,Ep=s=>{let t=zi.find(e=>e[0]===s)||zi[0];return t[2].xy?t[2].xy.slice():Po(...t[2].ll)},Sr="nabrezie";try{let s=localStorage.getItem("gtb-start");zi.some(t=>t[0]===s)&&(Sr=s)}catch{}var fp=[];function tM(s,t){let e=null,n=1e9;for(let i of Bt.edgeGrid.query(s,t,320,[])){let r=i.e;if(!(r.r.b||r.L<26||r.r.c>4))for(let o=10;o<=r.L-10;o+=5){xn.at(r,o,qt);let a=Math.hypot(qt.x-s,qt.z-t);if(a>=n)continue;let c=r.r.w/2+1.6;Bt.hAt(qt.x-qt.dz*c,qt.z+qt.dx*c)<Bt.water+1.5||(n=a,e={e:r,s:o,d:a})}}if(!e||e.d>45){let i=null,r=120;for(let o of Bt.pedGrid.query(s,t,120,[]))if(!(o.sw||o.L<22))for(let a=9;a<=o.L-9;a+=3){xn.at(o,a,qt);let c=Math.hypot(qt.x-s,qt.z-t);c<r&&Bt.hAt(qt.x,qt.z)>Bt.water+1.5&&(r=c,i={e:o,s:a,d:c,ped:!0})}if(i)return i}return e||Bt.nearestEdge(s,t+30,60)}function Tp(s,t,e){let n=tM(s,t);if(!n){Ss(s,t);return}let i=he(n.s,9,n.e.L-9),r=!!n.ped;[["zubor","#14254d",r?-7:-4.2],["sugga","#1c2f5e",r?7:4.4]].forEach(([c,l,h],u)=>{xn.at(n.e,he(i+h,3,n.e.L-3),qt);let f=r?0:n.e.r.w/2-1.2,d=qt.x-qt.dz*f,p=qt.z+qt.dx*f,v=Math.atan2(qt.dx,qt.dz),g=fp[u];g&&We.includes(g)&&g.driver!=="player"?(g.place(d,p,v,Bt),g.speed=0):(g=Ts(c,d,p,v,l),g.parked=!0,g.safe=!0,g.keep=!0,kn.cars[c].real||W_(g,c),fp[u]=g)}),xn.at(n.e,i,qt);let o=r?1.2:n.e.r.w/2+1.6;Ss(qt.x-qt.dz*o,qt.z+qt.dx*o),Lt.h=Math.atan2(qt.dz,-qt.dx),ct.camYaw=Math.atan2(qt.dx,qt.dz)+Math.PI*.75;let a=e==="ufo"?Bt.ufoPos?[Bt.ufoPos.x,Bt.ufoPos.z]:null:e==="here"?[s,t]:e;a&&(Lt.h=Math.atan2(a[0]-Lt.x,a[1]-Lt.z),Lt.sync(),ct.camYaw=Lt.h+Math.PI),hu=Lt.x,yc=Lt.z}var mc=!1;async function Ap(s){if(ct.mode!=="title"||mc)return;mc=!0,Sr=s;try{localStorage.setItem("gtb-start",s)}catch{}ae.startBusy(!0);let[t,e]=Ep(s);await Bt.prime(t,e),Tp(t,e,Sp(s));for(let n=0;n<6;n++)au(Lt.x,Lt.z,!0);ae.startBusy(!1),mc=!1}var Ao=(s,t,e)=>{let n=null,i=1e9;for(let r of s){let o=Math.hypot(r[0]-t,r[1]-e);o<i&&(i=o,n=r)}return n},xc={};window.__gtbLOC=Ie;window.__gtbPos=()=>({x:Dt?Dt.x:Lt.x,z:Dt?Dt.z:Lt.z,h:Dt?Dt.h:Lt.h,goal:ct.mission?ct.mission.goal():null});function Ro(s,t,e,n){let i=xc[s];return i||(i=xc[s]=k_(n),Ke.add(i)),i.material.uniforms.uC.value.set(n),i.position.set(t,Bt.surfaceY(t,e),e),i.visible=!0,i}function Sn(s){xc[s]&&(xc[s].visible=!1)}function vc(){gi||(Ie.contacts.forEach((s,t)=>Ro("contact"+t,s[0],s[1],"#ffcc33")),Ie.races.forEach((s,t)=>Ro("race"+t,s[0],s[1],"#33e0ff")),Sn("target"),Sn("cp"))}function eM(){let s=null,t=Bt.edgeGrid.query(Lt.x,Lt.z,650,[]);for(let u=0;u<80&&!s&&t.length;u++){let f=gn(t).e;if(f.r.c>2||f.L<20||f.r.b)continue;let d=f.p[0][0],p=f.p[0][1],v=Math.hypot(d-Lt.x,p-Lt.z);if(v<220||v>650)continue;xn.at(f,f.L/2,qt);let g=f.r.w/2-1.05;s=[qt.x-qt.dz*g,qt.z+qt.dx*g,Math.atan2(qt.dx,qt.dz),f.r.n]}if(!s)return;let e=gn(["fabka","oktavka","kombi","golfik","favorit","esuv","dacik"]),n=[["#c8102e","červen"],["#ffd400","žlt"],["#0a7d4f","zelen"],["#ff6a00","oranžov"],["#7b2cbf","fialov"]],[i,r]=gn(n),o=kn.cars[e].def,a=r+{f:"ú",m:"ého",n:"é",i:"ý"}[o.g],c={[e]:o.acc_},l=Ts(e,s[0],s[1],s[2],i);l.parked=!0,l.keep=!0,l.target=!0;let h={type:"theft",car:l,text:`Ukradni ${a} ${c[e]}${s[3]?" · "+s[3]:""}`,goal:()=>Dt===l?{x:Ie.garage[0],z:Ie.garage[1]}:{x:l.x,z:l.z},onEnter(u){u===l&&(h.text="Dovez auto do garáže pod UFOm (Petržalka)",ae.toast("Máš ho! Teraz do garáže pod Mostom SNP."),Es(1,"majiteľ volá políciu"),Sn("target"),Ro("garage",...Ie.garage,"#7dff6a"))},update(){if(!We.includes(l))return dp("Auto je preč.");if(l.dmg>260)return dp("Auto je na šrot.");if(Dt!==l&&Ro("target",l.x,l.z,"#ff4fd8"),Dt===l&&Math.hypot(l.x-Ie.garage[0],l.z-Ie.garage[1])<9&&l.speed<4){let u=Math.round((1400-Math.min(l.dmg,260)*3.5)/10)*10+(ct.wanted?0:200);Rp(`Auto doručené! +${u} €`,u),Tr(),To(l)}}};Sn("contact"),Sn("race"),ct.mission=h,ae.toast("KŠEFT: "+h.text),Xe.blip()}function nM(){let s=Bt.nearestEdge(Lt.x,Lt.z,80);if(!s)return;let t=s.e,e=[],n={x:Lt.x,z:Lt.z},i=0;for(;e.length<8&&i++<400;){let o=t.b.out.filter(c=>c!==t.rev&&c.r.c>=1);if(!o.length)break;t=gn(o);let a=t.p[t.p.length-1];Math.hypot(a[0]-n.x,a[1]-n.z)>110&&a[0]>30&&a[1]>30&&a[0]<Bt.W-30&&a[1]<Bt.H-30&&(e.push({x:a[0],z:a[1]}),n={x:a[0],z:a[1]})}if(e.length<4)return ae.toast("Trať sa nepodarilo nájsť");let r={type:"race",i:0,t:0,cps:e,par:e.length*14,text:"",goal:()=>r.cps[r.i],update(o){r.t+=o;let a=r.cps[r.i];Ro("cp",a.x,a.z,"#33e0ff"),r.text=`Preteky · checkpoint ${r.i+1}/${r.cps.length} · ${r.t.toFixed(1)} s`;let c=Dt?Dt.x:Lt.x,l=Dt?Dt.z:Lt.z;if(Math.hypot(c-a.x,l-a.z)<10&&(r.i++,Xe.blip(),r.i>=r.cps.length)){let h=Math.max(100,Math.round((r.par*2-r.t)*12/10)*10);Rp(`Cieľ! ${r.t.toFixed(1)} s · +${h} €`,h)}}};Sn("contact"),Sn("race"),ct.mission=r,ae.toast("PRETEKY! Prejdi všetky checkpointy."),Xe.blip()}function Rp(s,t){ct.money+=t,ae.big("MISIA SPLNENÁ",s,"#7dff6a"),Xe.win(),ct.mission=null,Sn("garage"),Sn("target"),Sn("cp"),setTimeout(vc,2500)}function dp(s){ae.big("MISIA ZLYHALA",s,"#ff5a4a"),ct.mission=null,Sn("garage"),Sn("target"),Sn("cp"),setTimeout(vc,2500)}function Cp(s,t,e,n){ct.mode="dead",ae.big(s,t,e,3.2),Xe.fail(),setTimeout(()=>{Dt&&Tr(),ct.money=Math.max(0,Math.round(ct.money*(1-n))),ct.wanted=0,ct.heat=0,ct.hp=100;for(let i of Bn.slice())To(i);ct.mission&&(ct.mission=null,Sn("garage"),Sn("target"),Sn("cp")),vc();{let i=Dt?Dt.x:Lt.x,r=Dt?Dt.z:Lt.z,a=Math.hypot(i-Ie.hospital[0],r-Ie.hospital[1])>1400?Ao(Ie.contacts,i,r):null,c=a?a[0]+3:Ie.hospital[0],l=a?a[1]+3:Ie.hospital[1];Dt&&Tr(),Ss(c,l),Bt.prime(c,l)}Lt.play("idle"),ct.mode="play"},3200)}async function iM(){ae.loading(.02,"Načítavam mapu Bratislavy…");try{await Promise.all([document.fonts.load('700 40px "JetBrains Mono"'),document.fonts.load("400 40px Anton")])}catch{}li=new Yd(Er),ct.hd=li;let t=await(await fetch(jh+"world.json")).json();ae.loading(.25,"Staviam mesto…"),await new Promise(e=>setTimeout(e,30)),Bt=new xn(t,jh,{mobile:wn}),await Bt.init(e=>ae.loading(.25+e*.15,"Staviam mesto…")),Ke.add(Bt.group),ct.world=Bt,Q_(Bt.dz||0),J_(),Ie.start=Ep(Sr),ae.loading(.42,"Staviam "+(zi.find(e=>e[0]===Sr)||zi[0])[1].split(" (")[0]+"…"),await new Promise(e=>setTimeout(e,30)),await Bt.prime(...Ie.start),ae.loading(.55,"Načítavam autá a ľudí…"),await hp(jh+"models/",e=>ae.loading(.55+e*.4,"Načítavam autá a ľudí…")),Lt=new br(0,!1),Ke.add(Lt.obj),Ss(...Ie.start);try{let e=Bt.d.meta;Pn=Zd({sandbox:gi,Fe:Bt,Wt:Ke,Tt:We,Pn:On,Ln:Bn,we:Lt,pc:()=>Dt,q:ct,Ve:ae,vt:Xe,Kn:wn,an:Fe,Xs:ai,Ye:he,Ge:we,Xn:oi,ct:_e,en:gn,fn:yn,Zs:Es,mh:Eo,Zn:ci,Yn:kn,Ks:Ts,SGrid:mi,OX:e.ox,OZ:e.oz,moreLandmarks:$_.map(([n,i,r,o])=>[n,...Po(i,r),o]).concat(wp)}),ac.mat=n=>n.name==="Plate"?Pn.plateMat():Pn.gloss(n),Pn.init(),ct.x3=()=>Pn}catch(e){console.error("X3",e)}try{ws=Kd(Bt,Ke),ct.ven=ws}catch(e){console.error("venues",e)}if(ws)for(let[e,n,i,r]of ws.guests){let o=new br(-1,!0);o.x=e,o.z=n,o.y=i,o.h=r,o.sync(),o.mixer.update(_e(0,3)),Ke.add(o.obj),bo.push(o)}Lt.h=Math.PI,vc(),gi&&(document.body.classList.add("sandbox"),Ie.contacts.length=0,Ie.races.length=0),Tp(Ie.start[0],Ie.start[1],Sp(Sr));for(let e=0;e<10;e++)au(Lt.x,Lt.z,!0);cu(),ae.loading(1,""),ae.startList(zi.map(e=>[e[0],e[1]]),Sr,Ap),ae.ready(),ct.mode="title",ct.titleCam=0,requestAnimationFrame(Ip)}function Pp(){ct.mode!=="title"||mc||(Xe.unlock(),Xe.start(),ct.mode="play",ae.play(),ct.camYaw=Lt.h+Math.PI)}function Lp(){ct.mode!=="title"&&(ct.paused=!ct.paused,ae.pause(ct.paused),Xe.mute(ct.paused))}function cu(){if(!li)return;let s=ct.detail??1,t=wn?[1.6,1.25,1][s]:[2,1.5,1][s],e=Math.min(window.devicePixelRatio||1,t),n=Math.floor(innerWidth*e),i=Math.floor(innerHeight*e);gc.width=n,gc.height=i,Er.setSize(n,i,!1),Er.setViewport(0,0,n,i);let r=li.setSize(n,i,1,wn?[4,0,0][s]:[4,4,0][s]);He.aspect=r.aspect;let o=r.aspect<1;He.fov=o?74:58,He.updateProjectionMatrix(),ct.portrait=o}addEventListener("resize",cu);var $h=performance.now(),Qh=0,tu=new k,pp=new k,mp=!1;ct.camYaw=0;function Ip(s){if(requestAnimationFrame(Ip),wn&&!ct.fixedDt&&s-$h<31)return;let t=Math.min(.07,(s-$h)/1e3);if($h=s,ct.fixedDt&&(t=ct.fixedDt),!ct.noLoop){if(ct.paused){li.render(Ke,He);return}zp(t),lu(t),li.render(Ke,He)}}var Qn=null;ct.fx=()=>Qn;var wr=new k;function lu(s){if(!Bt)return;let t=ct.detail??1,e=t<=1,n=t===0||!wn&&t===1;if(!Qn&&e&&(Qn=new fc(Ke)),Qn&&(Qn.on=e,Qn.smoke.pts.visible=Qn.glow.pts.visible=e,e)){Qn.setScale(li.h*.5/Math.tan(He.fov*Math.PI/360));for(let a of We)Math.abs(a.x-He.position.x)<120&&Math.abs(a.z-He.position.z)<120&&Qn.tyres(a,s);Bt.fountains&&Qn.fountains(Bt.fountains,He.position.x,He.position.z,s);let o=ct.sunDir||wr.set(0,1,0);Qn.air(He.position,he(o.y*3,0,1)*(1-Fe.uNight.value),Fe.uNight.value,s),Qn.update(s)}let i=0,r=ct.sunDir;if(n&&r&&Fe.uNight.value<.5){He.updateMatrixWorld(),wr.copy(r).multiplyScalar(2e3).add(He.position).project(He);let o=He.getWorldDirection(new k).dot(r);if(o>0){li.rays.uv.set(wr.x*.5+.5,wr.y*.5+.5);let a=Math.max(Math.abs(wr.x),Math.abs(wr.y));i=he(o*1.6,0,1)*(1-mh(he((a-1)/.8,0,1)))*he(r.y*5,0,1)*(1-Fe.uNight.value)*.9}}li.rays.k=i}ct.postFx=lu;ct.step=zp;ct.cars=We;ct.peds=On;ct.police=Bn;ct.pl=()=>Lt;ct.pc=()=>Dt;ct.key=(s,t)=>dispatchEvent(new KeyboardEvent(t?"keydown":"keyup",{code:s}));ct.spawn=(s,t,e,n,i)=>{let r=Ts(s,t,e,n,i);return r.parked=!0,r.keep=!0,r};ct.tp=async(s,t)=>{Dt&&Tr(),await Bt.prime(s,t),Ss(s,t)};ct.ll=(s,t)=>Po(s,t);ct.LOC=Ie;ct.start=Ap;ct.hY=(s,t)=>Bt.hAt(s,t);ct.render=()=>{lu(ct.fixedDt||.03),li.render(Ke,He)};function zp(s){if(ct.t+=s,Fe.uTime.value=ct.t,O_(),(ct.mode==="play"||ct.mode==="dead")&&(ct.tod=(ct.tod+s/40)%24),sM(),ct.mode==="title"){Bt.update(hu,yc,6),rM(s),gp(s,!1),Pn.update(s,!0);return}{let t=Dt||Lt,e=Dt?Math.min(60,Math.abs(Dt.speed)*4):0;Bt.update(t.x+Math.sin(t.h)*e,t.z+Math.cos(t.h)*e,wn?4:6)}ct.mode==="play"?oM(s):Lt.mixer.update(s),gp(s,!0),Pn.update(s,!1),Bt.tickDebris(s),q_(s);for(let t of We)t.impact>4.2&&su(t,t.impact,t!==Dt&&Math.hypot(t.x-Lt.x,t.z-Lt.z)>60),t.broke&&((t===Dt||Math.hypot(t.x-Lt.x,t.z-Lt.z)<50)&&(Xe.thud(),t===Dt&&Eo(t.broke==="t"?.3:.16)),t.broke=null);if(ws){if(ws.update(s,Fe.uNight.value),bo.length&&Math.hypot(Lt.x-bo[0].x,Lt.z-bo[0].z)<160)for(let t of bo)t.mixer.update(s);if(ct.mode==="play"&&!Dt){let t=ws.tryDoor(Lt.x,Lt.z,Lt.y);t&&(Ss(t[0],t[1]),ae.toast(t[3]))}}if(mM(s),ct.mission&&ct.mode==="play"&&ct.mission.update(s),!gi&&!ct.mission&&ct.mode==="play"){let t=Dt?Dt.x:Lt.x,e=Dt?Dt.z:Lt.z,n=Ao(Ie.contacts,t,e),i=Ao(Ie.races,t,e);n&&Math.hypot(t-n[0],e-n[1])<4?eM():i&&Math.hypot(t-i[0],e-i[1])<6&&nM()}if(gM(s),ct.dbgCam){let t=ct.dbgCam;He.position.set(t[0],t[1],t[2]),He.lookAt(t[3],t[4],t[5]),Co.position.copy(He.position),uu(t[3],t[5])}xM(s),Xe.update(ct,Dt,Bn,He)}function sM(){let s=ct.tod,t=Math.sin((s-6.2)/12*Math.PI)*.95,e=(s-6.2)/12*Math.PI+Math.PI/2,n=new k(Math.sin(e)*Math.cos(t),Math.sin(t),-Math.cos(e)*Math.cos(t)).normalize();yp.uSun.value.copy(n);let i=mh(he((.04-n.y)/.16,0,1));Fe.uNight.value=i;let r=he(1-Math.abs(n.y-.05)/.3,0,1)*(1-i),o=1-i;Ln.color.setRGB(1,we(.95,.62,r),we(.88,.38,r)),Ln.intensity=o*we(3.2,2.2,r)*he(n.y*6,0,1),dc.color.setRGB(we(.12,we(.75,.9,r),o),we(.16,we(.85,.65,r),o),we(.32,we(1,.6,r),o)),dc.groundColor.setRGB(we(.05,.42,o),we(.05,.36,o),we(.07,.3,o)),dc.intensity=we(.7,1.15,o),i>.5&&(Ln.intensity=.35*i,Ln.color.setRGB(.55,.65,1),n.set(.3,.8,.4).normalize()),ct.sunDir=n;let a=new Ht().setRGB(we(.03,we(.62,.85,r),o),we(.04,we(.72,.5,r),o),we(.08,we(.85,.36,r),o));if(Ke.fog.color.copy(a),Ke.fog.density=we(.002,wn?.0014:9e-4,o),Bt.lampHeadMat.color.setRGB(we(.5,3,i),we(.45,2.4,i),we(.35,1.5,i)),Bt.ufoRing&&Bt.ufoRing.material.color.setRGB(we(.6,3,i),we(.5,2.2,i),we(.3,1.2,i)),Bt.glowMats)for(let c of Bt.glowMats)c.emissiveIntensity=(c.userData.day||0)+i*(c.userData.k||1.4);li.exposure.value=we(1,1.55,i)}var hu=1804,yc=1476;function rM(s){ct.titleCam+=s*.035;let t=hu,e=yc,n=ct.titleCam+2.2;He.position.set(t+Math.sin(n)*330,Bt.hAt(t,e)+95,e+Math.cos(n)*330),He.lookAt(t,Bt.hAt(t,e)+20,e),uu(t,e),Co.position.copy(He.position)}function uu(s,t){let e=ct.sunDir||new k(0,1,0),n=wo*2/Ln.shadow.mapSize.x;s=Math.round(s/n)*n,t=Math.round(t/n)*n;let i=Bt.hAt(s,t);Ln.target.position.set(s,i,t),Ln.position.set(s+e.x*250,i+e.y*250,t+e.z*250),Ln.target.updateMatrixWorld()}function oM(s){if(Ee.act)if(Ee.act=0,Dt)Dt.speed<6&&Tr();else{let r=ru(3.6);r&&Y_(r)}if(Dt){let r=Dt,o=Ee.my;Ee.gas&&(o=1),Ee.brake&&(o=-1),r.thr=o,r.st=-Ee.mx,r.hb=Ee.hb,Lt.x=r.x,Lt.z=r.z,Lt.y=r.y,r.alarm>0&&(r.alarm-=s),ae.hint("");return}let t=Lt,e=Math.min(1,Math.hypot(Ee.mx,Ee.my));if(ci.punchT>0&&(ci.punchT-=s),Ee.atk&&ci.punchT<=0&&(ci.punchT=.7,t.play("punch",.08,1.4),setTimeout(()=>aM(),220)),e>.08&&ci.punchT<=.25){let r=Math.atan2(Ee.mx,Ee.my),o=ct.camYaw+Math.PI-r,a=Math.sin(o),c=Math.cos(o),l=Ee.run?5.2:.9+.75*e;t.h+=oi(o-t.h)*he(s*10,0,1),t.x+=a*l*s,t.z+=c*l*s,t.play(l>3.5?"run":"walk",.2,l>3.5?1:.55+l*.28)}else ci.punchT<=.25&&t.play("idle",.25);Bt.collide(t.x,t.z,t.y,.35,pc)&&(t.x=pc.x,t.z=pc.z);for(let r of We){let o=Math.sin(r.h),a=Math.cos(r.h);for(let c of[r.off,-r.off]){let l=t.x-(r.x+o*c),h=t.z-(r.z+a*c),u=Math.hypot(l,h),f=r.r+.3;if(u<f&&u>.001){t.x+=l/u*(f-u),t.z+=h/u*(f-u);let d=r.speed;d>6&&ci.hurtT<=0&&(ct.hp-=d*2.2,ci.hurtT=1,Xe.crash(d*.5),ae.flash("#ff2a2a",.35))}}}ci.hurtT>0&&(ci.hurtT-=s),t.x=he(t.x,2,Bt.W-2),t.z=he(t.z,2,Bt.H-2);let n=Bt.surfaceY(t.x,t.z,t.y+.8);t.y+=(n-t.y)*he(s*14,0,1),t.y<Bt.water-1.2&&(ct.hp=0),t.mixer.update(s),t.sync(),ct.hp<=0&&Cp("ZRAZENÝ","Prebúdzaš sa v nemocnici · -10 %","#ff5a4a",.1);let i=ru(3.6);ae.hint(i?wn?"NASTÚP":"[E] nastúp":"")}function ru(s){let t=null,e=s;for(let n of We){let i=Math.hypot(n.x-Lt.x,n.z-Lt.z);i<e&&n.speed<7&&n.burn===void 0&&(e=i,t=n)}return t}function aM(){let s=Math.sin(Lt.h),t=Math.cos(Lt.h);for(let e of On){let n=e.x-Lt.x,i=e.z-Lt.z,r=Math.hypot(n,i);if(r<1.6&&(n*s+i*t)/(r||1)>.3){Xe.punch(),e.hp--,e.hp<=0?(e.knock(s*2,t*2,!1),ct.money+=Math.floor(_e()*30)+5):e.flee(Lt.x,Lt.z);for(let o of On)o!==e&&Math.hypot(o.x-e.x,o.z-e.z)<18&&o.flee(Lt.x,Lt.z);Es(.34,"bitka");return}}Xe.whoosh()}function gp(s,t){let e=Dt?Dt.x:Lt.x,n=Dt?Dt.z:Lt.z;if(Qh-=s,Qh<=0){Qh=.35;let a=wn?14:22,c=wn?10:16,l=Math.round((wn?16:26)*(Pn.zoneNow?1.6:1)),h=0,u=0;for(let f of We)f.driver==="ai"?h++:f.parked&&u++;h<a&&B_(e,n),u<c&&H_(e,n),On.length<l&&au(e,n,!1);for(let f of We.slice())f===Dt||f.keep||f.driver==="police"||Math.hypot(f.x-e,f.z-n)>230&&To(f);for(let f of On.slice())(Math.hypot(f.x-e,f.z-n)>105||f.state==="down"&&f.t<0)&&G_(f)}let i=ct.t;for(let a of We)a.ai&&a.driver!=="police"&&a.ai.update(s,Pn.obst(),i,Dt?null:Lt,null),a.burn!==void 0&&(a.thr=0,a.st=0);let r=2,o=s/r;for(let a=0;a<r;a++){for(let c of We){if(c.parked&&c.speed<.05&&!c.hitT){c.vx=c.vz=0;continue}!c.driver&&!c.parked&&(c.thr=0,c.st=0,c.hb=1),c.step(o,Bt,We),c.impact>5&&c===Dt&&(Xe.crash(c.impact),Eo(c.impact*.02))}for(let c=0;c<We.length;c++)for(let l=c+1;l<We.length;l++){let h=We[c],u=We[l],f=up(h,u);if(f>.5&&(h.hitT=u.hitT=3,h.parked&&(h.parked=!1),u.parked&&(u.parked=!1),f>3&&(h.dmg+=f*2,u.dmg+=f*2,f>3&&(su(h,f),su(u,f,!0)),h===Dt||u===Dt))){Xe.crash(f),Eo(f*.025);let d=h===Dt?u:h;d.driver==="police"&&Es(1,"útok na políciu"),d.ai&&d.driver==="ai"&&(d.ai.stuck=0,f>6&&(d.angry=4))}}}for(let a of We){if(a.hitT&&(a.hitT=Math.max(0,a.hitT-s)),a.sync(Bt,s),a.lights(Fe.uNight.value,a.thr<-.1&&a.fwd>.5),a.bar&&Pn.flash(a),a.dmg>300&&a.burn===void 0){a.burn=12,a.obj.traverse(c=>{c.isMesh&&(c.material=c.material.clone?c.material.clone():c.material,c.material.color&&c.material.color.multiplyScalar(.25))}),hM(a),Xe.boom(),a===Dt&&(Tr(),ct.hp-=60,ae.flash("#ff8a2a",.6));for(let c of On)Math.hypot(c.x-a.x,c.z-a.z)<20&&c.flee(a.x,a.z)}if(a.burn!==void 0&&(a.burn-=s,a.burn<-20&&a!==Dt&&!a.keep)){To(a);break}}for(let a of On)if(a.update(s,Bt),a.state!=="down")for(let c of We){let l=c.speed;if(l<2.5)continue;let h=Math.sin(c.h),u=Math.cos(c.h),f=a.x-c.x,d=a.z-c.z,p=f*h+d*u,v=f*u-d*h;if(Math.abs(p)<c.len/2+.3&&Math.abs(v)<c.wid/2+.3){a.knock(c.vx*.6,c.vz*.6,l>9),Xe.thud(),c===Dt&&(Es(1,"zrazený chodec"),Eo(.15));for(let g of On)g!==a&&Math.hypot(g.x-a.x,g.z-a.z)<25&&g.flee(a.x,a.z)}else c===Dt&&p>0&&p<9+l*.4&&Math.abs(v)<3&&a.state==="walk"&&l>6&&a.flee(c.x,c.z)}pM(s)}var cM=new Ve(.6,.6,.6),lM=new tn({color:16777215,transparent:!0,blending:ii,depthWrite:!1}),Np=220,Ii=new on(cM,lM,Np);Ii.frustumCulled=!1;Ii.count=0;Ke.add(Ii);var Mo=[];function hM(s){Mp.push({car:s,t:0})}var xp=new re,uM=new Je,fM=new k,dM=new k,vp=new Ht;function pM(s){for(let e of Mp)if(!(!We.includes(e.car)||e.car.burn<-18))for(let n=0;n<3;n++)Mo.length<Np&&Mo.push({x:e.car.x+(_e()-.5)*2,y:e.car.y+1.2,z:e.car.z+(_e()-.5)*3,vy:2+_e()*3,t:0,life:.6+_e()*.9});let t=0;for(let e=Mo.length-1;e>=0;e--){let n=Mo[e];if(n.t+=s,n.y+=n.vy*s,n.t>n.life){Mo.splice(e,1);continue}let i=n.t/n.life;xp.compose(dM.set(n.x,n.y,n.z),uM,fM.setScalar(1+i*1.5)),Ii.setMatrixAt(t,xp),vp.setRGB(we(4,.3,i),we(1.8,.25,i),we(.3,.22,i)),Ii.setColorAt(t,vp),t++}Ii.count=t,Ii.instanceMatrix.needsUpdate=!0,Ii.instanceColor&&(Ii.instanceColor.needsUpdate=!0)}var eu=0;function mM(s){if(gi){ct.wanted=0,ct.heat=0,ct.hp=100;return}let t=Dt?Dt.x:Lt.x,e=Dt?Dt.z:Lt.z,n=[0,1,2,3,4,6][ct.wanted];eu-=s,Bn.length<n&&eu<=0&&(V_(t,e),eu=3);let i=!1;for(let r of Bn.slice()){if(!r.ai)continue;r.ai.update(s,Pn.obst(),ct.t,null,{x:t,z:e});let o=Math.hypot(r.x-t,r.z-e);o<80&&(i=!0),(o>320||ct.wanted===0&&o>90)&&To(r)}if(ct.wanted>0?(ct.coolT=(ct.coolT||0)+s*(i?.25:1),ct.coolT>22&&(ct.wanted--,ct.heat=ct.wanted,ct.coolT=0,ae.toast(ct.wanted?"Hľadanosť klesá: "+"★".repeat(ct.wanted):"Polícia ťa stratila z očí"))):ct.heat=Math.max(0,ct.heat-s*.02),ct.wanted>0&&ct.mode==="play"){let r=!1;for(let a of Bn)Math.hypot(a.x-t,a.z-e)<(Dt?7.5:6)&&a.speed<6&&(r=!0);let o=Dt?Dt.speed<1.5:!0;ct.bustT=r&&o?(ct.bustT||0)+s:0,ct.bustT>(Dt?2.5:1.2)&&(ct.bustT=0,Cp("ZATKNUTÝ","Polícia ti zobrala 25 % peňazí","#4fa8ff",.25))}}var bs=0;function Eo(s){bs=Math.min(.6,bs+s)}function gM(s){let t=ct.portrait;Ee.camDrag>0&&(Ee.camDrag-=s),ae.look.dx&&(Ee.camDX+=ae.look.dx,ae.look.dx=0,Ee.camDrag=1.5);let e,n,i,r,o,a;if(Dt){let d=Dt,v=d.fwd<-2?d.h:d.h+Math.PI;Ee.camDrag>0?ct.camYaw+=Ee.camDX:ct.camYaw+=oi(v-ct.camYaw)*he(s*3.2,0,1),Ee.camDX=0,r=(t?11.5:8.6)+he(d.speed*.09,0,4),o=t?4.6:3.3,e=d.x,i=d.z,n=d.y+1.3,a=2.2}else Ee.camDrag>0?ct.camYaw+=Ee.camDX:Math.hypot(Ee.mx,Ee.my)>.2&&Ee.my>-.3&&(ct.camYaw+=oi(Lt.h+Math.PI-ct.camYaw)*he(s*1.4,0,1)),Ee.camDX=0,r=t?6.8:5,o=t?2.9:2.1,e=Lt.x,i=Lt.z,n=Lt.y+1.45,a=1;let c=e+Math.sin(ct.camYaw)*r,l=i+Math.cos(ct.camYaw)*r,h=Bt.rayHit(e,i,c,l,n+o-1);if(h<1){let d=Math.max(.18,h-.08);c=e+(c-e)*d,l=i+(l-i)*d}let u=Math.max(n+o*(h<1?1.15:1),Bt.surfaceY(c,l,n+5)+1.2);Jh.set(c,u,l),mp||(tu.copy(Jh),mp=!0),tu.lerp(Jh,he(s*(Dt?6:8),0,1));let f=Dt?t?9:4:t?4.5:1.5;if(pp.set(e-Math.sin(ct.camYaw)*f,n+a*.4+(t?.6:0),i-Math.cos(ct.camYaw)*f),He.position.copy(tu),bs>0&&(He.position.x+=(_e()-.5)*bs,He.position.y+=(_e()-.5)*bs,bs=Math.max(0,bs-s*1.5)),He.lookAt(pp),Co.position.copy(He.position),uu(e,i),Dt&&Fe.uNight.value>.2){let d=Dt;Ms.intensity=60*Fe.uNight.value,Ms.position.set(d.x+Math.sin(d.h)*2,d.y+.9,d.z+Math.cos(d.h)*2),Ms.target.position.set(d.x+Math.sin(d.h)*22,d.y-1,d.z+Math.cos(d.h)*22),Ms.target.updateMatrixWorld()}else Ms.intensity=0}var nu=0;function xM(s){nu-=s;let t=Dt?Dt.x:Lt.x,e=Dt?Dt.z:Lt.z;nu<=0&&(nu=.25,ct.street=Bt.streetAt(t,e)||(Bt.onDeck(t,e,(Dt||Lt).y+1)?"Most":""),ct.district=j_(t,e));let n=null;ct.mission&&(n=ct.mission.goal()),ae.update(ct,{px:t,pz:e,h:Dt?Dt.h:Lt.h,yaw:ct.camYaw,speed:Dt?Dt.speed*3.6:null,goal:n,goalText:ct.mission?ct.mission.text:gi?"Voľná jazda po Bratislave"+Pn.goalText():"Kšefty: žlté body · Preteky: modré body"+Pn.goalText(),markers:[...(gi?[]:[Ao(Ie.contacts,t,e)]).filter(Boolean).map(i=>({x:i[0],z:i[1],c:"#ffcc33",on:!ct.mission})),...(gi?[]:[Ao(Ie.races,t,e)]).filter(Boolean).map(i=>({x:i[0],z:i[1],c:"#33e0ff",on:!ct.mission}))],police:Bn.map(i=>({x:i.x,z:i.z})),inCar:!!Dt,nearCar:!Dt&&!!ru(3.6)},Bt)}iM().catch(s=>{console.error(s),ae.error(String(s&&s.message?s.message:s))});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
