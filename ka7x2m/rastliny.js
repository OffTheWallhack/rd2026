/* Rastliny do počítadla: pixel-art 160×160, kreslí sa kódom.
   RASTLINY.draw(canvas, druh, fáza 0–13, poliata) – ten istý kód kreslí appku aj obrázky pre widgety (tools/pocitadlo_img.py). */
(function(root){
const N=160,SOIL=121,CX=80;
const STAGES=[0,.5,1,2,3,5,7,14,21,30,60,90,180,365];
const STAGE_NAMES=["Semienko","Klíček","Prvé lístky","Mladá rastlinka","Rastie","Hustne","Silná","Mohutná","Púčiky","Dospelá","Motýľ","Mašľa","Vtáčik","Zlatý kvetináč"];
const stageOf=d=>Math.max(0,STAGES.filter(x=>d>=x).length-1);
const hex=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
const ramp=(...a)=>a.map(hex);
const hash=(a,b)=>{const n=Math.sin(a*127.1+b*311.7)*43758.5453;return n-Math.floor(n)};
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
/* tmavá → svetlá */
const R={
 leaf:ramp("#1d4a35","#2c6b43","#43904f","#6cb85f","#a5dc7c"),
 cana:ramp("#1c4631","#2a6a42","#3f9052","#66b663","#a9df86"),
 coca:ramp("#245a2c","#3a7f35","#5da43f","#8ac653","#c4e87f"),
 vine:ramp("#29492a","#416b32","#649240","#8fb853","#c5dc7d"),
 toba:ramp("#23523a","#357548","#549a55","#83bf67","#bfe48c"),
 cact:ramp("#1a4f43","#267059","#38946c","#5cb984","#9be0a6"),
 stem:ramp("#2f5a35","#417a43","#5f9f54","#86c26a","#b3df8c"),
 wood:ramp("#3f2a22","#5d3e2d","#80573a","#a5764b","#cb9c68"),
 berry:ramp("#7a1526","#a81f2f","#d53a3c","#f0655a","#ffb3a0"),
 grape:ramp("#371f59","#52307f","#7349a8","#9c70cf","#d5b4f5"),
 grapeG:ramp("#4d7333","#6c9640","#93ba55","#bcd97a","#e4f3b0"),
 cap:ramp("#6b3a1e","#94552a","#c07a38","#e0a457","#f8d794"),
 shroom:ramp("#8f8a86","#b9b2a8","#dcd5c6","#f1ebdc","#fffdf4"),
 pink:ramp("#a5385f","#d05882","#ee86a8","#fbb3c8","#ffe0e8"),
 rose:ramp("#a92f4b","#d64a62","#f47482","#ffa3a3","#ffd4c8"),
 yell:ramp("#a85e12","#d4861b","#f5ae2b","#ffce4d","#ffec9a"),
 seed:ramp("#2b1710","#452718","#643b22","#875531","#b07a48"),
 bud:ramp("#3d6b38","#5f9145","#8ab657","#b7d873","#e3f3a8"),
 soil:ramp("#1e1412","#2f201b","#44302600".slice(0,7),"#5c4233","#7a5a44")
};
/* kvetináče */
const POTS={
 cannabis:{k:"terra",r:ramp("#6e3423","#94492f","#bd6440","#dc875a","#f6b283")},
 koka:{k:"zig",r:ramp("#17405a","#1f5a78","#2f7d9b","#57a5ba","#9ad3d8"),a:ramp("#b98a2c","#e8bd4c","#fff0b5")},
 huby:{k:"log",r:ramp("#38261f","#543a2c","#75533c","#977151","#bd956d")},
 vinic:{k:"barrel",r:ramp("#4d2a1c","#70402a","#95593a","#b97a4d","#dca36d"),a:ramp("#3b4148","#646c74","#a3abb0")},
 tabak:{k:"tin",r:ramp("#5b2230","#84303f","#b04a4f","#d17066","#f0a58d"),a:ramp("#d8c394","#f3e6c4","#fffaf0")},
 kaktus:{k:"terra",r:ramp("#7b4a2b","#a5673a","#cc8b4f","#e6b06f","#fad79d")},
 kvet:{k:"dots",r:ramp("#3f4a83","#5b69a8","#808fca","#abb8e4","#dbe3fb"),a:ramp("#ffffff","#ffffff","#ffffff")},
 slnecnica:{k:"bucket",r:ramp("#47565c","#66777c","#8b9c9f","#b4c2c2","#e0e9e6")}
};
const GOLD=ramp("#7d4f0e","#b27a17","#e3aa2b","#fbd156","#fff3b0");

function draw(cv,mode,stage,watered){
 const G=new Array(N*N).fill(null),Lx=-.55,Ly=-.83;
 const P=(x,y,c)=>{x=Math.round(x);y=Math.round(y);if(x>=0&&y>=0&&x<N&&y<N)G[y*N+x]=c};
 const tone=(r,v)=>r[clamp(Math.round(v),0,4)];
 /* guľa / elipsa so svetlom zľava hore */
 const ball=(cx,cy,rx,ry,r,o)=>{o=o||{};for(let y=-Math.ceil(ry);y<=Math.ceil(ry);y++)for(let x=-Math.ceil(rx);x<=Math.ceil(rx);x++){const u=x/(rx+.35),v=y/(ry+.35),d=u*u+v*v;if(d>1)continue;
   const l=-(u*.6+v*.8)*1.7+2+(1-d)*.45-(d>.78?.7:0)+(((x+y)&1)?.18:-.18)+(o.t||0);P(cx+x,cy+y,tone(r,l))}
  if(o.hi)P(cx-rx*.4,cy-ry*.45,r[4])};
 /* list pozdĺž oblúka: uhol a, ohyb b, dĺžka len, šírka w */
 const leaf=(x,y,a,len,w,r,o)=>{o=o||{};const T=o.t||0,b=o.b||0,pk=o.pk||.8,vein=o.vein||0;let cx=x,cy=y;
  for(let t=0;t<=len;t+=.4){const f=t/len,an=a+b*f*f;cx+=Math.cos(an)*.4;cy+=Math.sin(an)*.4;const nx=-Math.sin(an),ny=Math.cos(an);let ww=w*Math.sin(Math.PI*Math.pow(f,pk));if(ww<.35)ww=.35;
   for(let s=-ww;s<=ww+.01;s+=.4){const q=Math.abs(s)/ww;if(o.serr&&ww>1.4&&q>.72&&(t%o.serr)<o.serr*.42)continue;
    let v=2+((nx*Lx+ny*Ly)*Math.sign(s)>0?.9:-.45)+T;if(q>.8)v-=.75;if(vein&&ww>2.4&&((t-Math.abs(s)*.9+90)%vein)<.7)v-=.6;if(Math.abs(s)<.35&&len>7)v=3.9+T;if(f<.12)v-=.5;
    P(cx+nx*s,cy+ny*s,tone(r,v))}}
  return[cx,cy]};
 /* stonka cez body [x,y,šírka] */
 const stem=(pts,r,o)=>{o=o||{};for(let i=0;i<pts.length-1;i++){const[a,b,wa]=pts[i],[c,d,wb]=pts[i+1],n=Math.ceil(Math.hypot(c-a,d-b)*2)||1;
   for(let k=0;k<=n;k++){const f=k/n,x=a+(c-a)*f,y=b+(d-b)*f,w=(wa+(wb-wa)*f)/2,hz=Math.abs(c-a)>Math.abs(d-b);
    for(let s=-w;s<=w+.01;s+=.5){let v=2.2-s/w*1.5;if(o.bark&&hash(Math.round(x+s),Math.round(y/2))>.72)v-=1;P(hz?x:x+s,hz?y+s:y,tone(r,v))}}}};
 const spark=(x,y,c)=>{P(x,y,c);P(x-1,y,c);P(x+1,y,c);P(x,y-1,c);P(x,y+1,c);P(x-2,y,c);P(x+2,y,c);P(x,y-2,c);P(x,y+2,c)};
 const daisy=(cx,cy,rad,n,pr,r,cr,rot)=>{for(let i=0;i<n;i++){const a=(rot||0)+i*Math.PI*2/n;ball(cx+Math.cos(a)*rad,cy+Math.sin(a)*rad*.94,pr,pr,r)}ball(cx,cy,rad*.52,rad*.52,cr)};

 /* ---------- rastliny ---------- */
 const st=Math.min(stage,9);
 const sprout=(r,h,w)=>{stem([[CX,SOIL,3],[CX,SOIL-h,2]],R.stem);leaf(CX,SOIL-h+1,Math.PI+.45,w,w*.36,r,{b:.3});leaf(CX,SOIL-h+1,-.45,w,w*.36,r,{b:-.3})};
 const seed=()=>{ball(CX,SOIL-1,4.5,3,R.seed,{hi:1});P(CX+1,SOIL-4,R.stem[3]);P(CX+1,SOIL-5,R.stem[4]);P(CX+2,SOIL-6,R.stem[4])};

 const cannabis=()=>{
  const H=[0,12,24,38,52,66,80,92,100,104][st],top=SOIL-H;
  if(st===1)return sprout(R.cana,H,9);
  const fan=(x,y,a,len,n,T)=>{const off=n===3?[-.62,0,.62]:n===5?[-1.12,-.56,0,.56,1.12]:[-1.5,-1.02,-.5,0,.5,1.02,1.5],f=n===3?[.65,1,.65]:n===5?[.55,.86,1,.86,.55]:[.36,.62,.88,1,.88,.62,.36];
   const bx=x+Math.cos(a)*len*.22,by=y+Math.sin(a)*len*.22;stem([[x,y,1.6],[bx,by,1.2]],R.stem);
   [...off.keys()].sort((p,q)=>Math.abs(off[q])-Math.abs(off[p])).forEach(i=>leaf(bx,by,a+off[i],len*f[i],Math.max(1.6,len*f[i]*.15),R.cana,{serr:3,t:T,b:off[i]*.18,pk:.72}))};
  stem([[CX,SOIL,4.5],[CX+1,SOIL-H*.5,3.6],[CX,top,2]],R.stem);
  const nod=[0,0,1,2,3,3,4,5,5,5][st],L=[0,0,17,23,27,31,34,37,38,38][st],m=[0,0,3,5,5,7,7,7,7,7][st];
  if(st===2){leaf(CX,SOIL-10,Math.PI+.3,8,2.8,R.cana);leaf(CX,SOIL-10,-.3,8,2.8,R.cana)}
  const y0=top+(st>=8?22:5),y1=SOIL-13;
  for(let k=nod-1;k>=0;k--){const f=nod>1?k/(nod-1):.4,y=y0+(y1-y0)*f,len=L*(.62+.38*Math.sin(Math.min(1,f*1.25+.12)*Math.PI*.62)),d=-.75+1.12*f,T=-.55+.5*(1-f);
   fan(CX,y,Math.PI-d+hash(k,3)*.14,len,m,T);fan(CX,y+3,d+hash(k,5)*.14,len*(.94+.1*hash(k,2)),m,T)}
  for(let k=nod-1;k>=1;k--){const f=k/nod,y=y0+(y1-y0)*f-2;fan(CX,y,-Math.PI/2+(k%2?.75:-.75),L*.42,m>5?5:m,.5)}
  if(st<8){fan(CX,top+3,-1.95,L*.5,3,.7);fan(CX,top+3,-1.2,L*.5,3,.7);fan(CX,top+3,-1.57,L*.45,3,.9)}
  if(st===7){ball(CX,top+1,3.5,5,R.bud)}
  if(st>=8){
   const cola=(cx,ty,h,w,sd)=>{for(let y=h;y>=0;y-=2.6){const f=y/h,ww=w*Math.pow(Math.sin(Math.PI*(.12+.72*f)),.8),n=Math.max(1,Math.round(ww/2.1));
     for(let i=-n;i<=n;i++){const q=n?i/n:0;ball(cx+q*ww+(hash(i+sd,y)-.5)*1.4,ty+y+Math.abs(q)*2.2,2.5,3.1,R.bud,{t:-q*.55-.15+hash(y,i+sd)*.5})}}
    const np=Math.round(h*w*.075);for(let i=0;i<np;i++){const f=hash(i,sd+1),x=cx+(hash(i,sd+2)-.5)*2*w*Math.sin(Math.PI*(.15+.7*f)),y=ty+f*h;const c=hex(st>=9?(i%3?"#f08a3c":"#ffb765"):(i%3?"#f6f1df":"#ffffff"));P(x,y,c);P(x+(i%2?1:-1),y-1,c)}
    if(st>=9)for(let i=0;i<h*.35;i++)P(cx+(hash(i,sd+7)-.6)*w*1.5,ty+hash(i,sd+8)*h,hex("#fbffee"))};
   const s=st>=9?1:.72;
   [[-17,30],[17,34],[-25,54],[25,57]].forEach(([dx,dy],i)=>{stem([[CX,top+dy+20,2],[CX+dx,top+dy+10,1.6]],R.stem);cola(CX+dx,top+dy-6*s,17*s,5.2*s,i*11+3)});
   cola(CX,top-6,48*s+4,11*s,1);
   fan(CX,top+38,Math.PI-.35,15,5,.4);fan(CX,top+42,.3,15,5,.4);
   if(st>=9){spark(CX+15,top+3,hex("#fff6c9"));spark(CX-19,top+17,hex("#fff6c9"))}}
 };

 const koka=()=>{
  if(st===1)return sprout(R.coca,12,9);
  const H=[0,0,24,38,52,64,76,86,92,96][st],top=SOIL-H,nb=[0,0,0,2,4,6,7,8,9,9][st],LL=[0,0,12,13,14,15,16,16.5,17,17][st];
  const br=[];
  for(let i=0;i<nb;i++){const f=i/Math.max(1,nb-1),side=i%2?1:-1,y=SOIL-8-(H-26)*f*.86,a=-Math.PI/2+side*(1.12-.5*f),len=H*(.52-.17*f)*(.92+.16*hash(i,4));br.push([CX+side*.5,y,a,len,side])}
  const twig=(x,y,a,len,T,sd,bend)=>{const pts=[];let px=x,py=y;const n=6;for(let k=0;k<=n;k++){pts.push([px,py,2.6-1.5*k/n]);const an=a+bend*k/n;px+=Math.cos(an)*len/n;py+=Math.sin(an)*len/n}
   stem(pts,R.wood,{});
   const nl=Math.max(2,Math.round(len/6));for(let k=1;k<=nl;k++){const f=k/nl*n,i=Math.min(n-1,Math.floor(f)),u=f-i,qx=pts[i][0]+(pts[i+1][0]-pts[i][0])*u,qy=pts[i][1]+(pts[i+1][1]-pts[i][1])*u,s=k%2?1:-1,an=a+bend*f/n;
    leaf(qx,qy,an+s*.85,LL*(.82+.25*hash(k,sd)),LL*.25,R.coca,{t:T+(hash(sd,k)-.5)*.5,b:s*.35+.1,vein:4})}
   leaf(pts[n][0],pts[n][1],a+bend,LL*.85,LL*.23,R.coca,{t:T+.6});return pts};
  const all=[];br.filter((_,i)=>i%3===2).forEach((b,i)=>all.push(twig(b[0],b[1],b[2],b[3],-.8,i+20,b[4]*-.35)));
  stem([[CX,SOIL,5],[CX+1,SOIL-H*.45,3.6],[CX-1,top+8,2]],R.wood,{bark:1});
  br.filter((_,i)=>i%3!==2).forEach((b,i)=>all.push(twig(b[0],b[1],b[2],b[3],-.1,i,b[4]*-.35)));
  all.push(twig(CX,SOIL-H*.55,-Math.PI/2-.08,H*.5,.35,33,.12));
  if(st===2){leaf(CX,SOIL-11,Math.PI+.35,11,3,R.coca);leaf(CX,SOIL-13,-.35,11,3,R.coca)}
  if(st>=7)all.forEach((p,i)=>{[2,4,5].forEach((k,j)=>{const x=p[k][0]+(hash(i,j)-.5)*5,y=p[k][1]+3;
    if(st===7){ball(x,y,1.3,1.3,R.bud)}
    else if(st===8){for(let q=0;q<5;q++){const a=q*1.257;ball(x+Math.cos(a)*2.1,y+Math.sin(a)*2.1,1.1,1.1,R.shroom,{t:1})}P(x,y,hex("#f5c84a"))}
    else{ball(x,y,2.4,3.4,R.berry,{hi:1});if(j!==1)ball(x+4,y+2,2.2,3,R.berry,{hi:1,t:-.3})}})});
 };

 const huby=()=>{
  /* mach */
  for(let i=0;i<34;i++){const x=CX-25+i*1.5;if(st>=1||i%3===0)ball(x,SOIL+1-hash(i,2)*2,2.4,1.8,R.leaf,{t:hash(i,5)*1.2-.7})}
  if(st===0){for(let i=0;i<22;i++)P(CX-16+hash(i,1)*32,SOIL-2+hash(i,2)*3,R.shroom[3+(i%2)]);return}
  /* [x, výška, polomer klobúka, náklon, od fázy] */
  const M=[[-25,30,9,-.34,5],[26,36,10,.32,4],[-14,56,14,-.2,2],[17,66,15,.2,3],[0,88,21,.02,1],[-31,17,6,-.42,7],[33,18,6,.42,8],[-5,29,9,-.08,6],[10,24,7.5,.12,7]];
  M.forEach(([dx,h,rad,lean,from],i)=>{if(st<from)return;const g=clamp((st-from+1)/(9-from+1),0,1),gr=Math.pow(g,.8),hh=Math.max(8,h*gr),rr=Math.max(3.2,rad*(.36+.64*gr)),x0=CX+dx*.72,x1=CX+dx*.72+lean*hh*.55,y1=SOIL-hh,open=clamp((g-.25)/.75,0,1),w=Math.max(2.4,rr*.3);
   const pts=[];for(let k=0;k<=8;k++){const f=k/8;pts.push([x0+(x1-x0)*f*f+Math.sin(f*3+i)*1.1,SOIL+1-(hh+1)*f,w*(1.35-.45*f)])}
   stem(pts,R.shroom);
   for(let k=0;k<hh*.35;k++){const f=hash(k,i)*.28;P(x0+(hash(i,k)-.5)*w,SOIL-hh*f,hex(k%2?"#8fb4c9":"#6f9bbd"))}
   if(open>.45){const ry=y1+rr*.95;for(let q=-w*.95;q<=w*.95;q+=.5){P(x1+q-lean*3,ry+Math.abs(q)*.25,R.shroom[4]);P(x1+q-lean*3,ry+1+Math.abs(q)*.3,R.shroom[1])}}
   /* spodok klobúka s lupeňmi */
   const cw=rr*(.78+.22*open),ch=rr*(1.02-.34*open),gy=y1+ch*.28;
   if(open>.3)for(let yy=0;yy<=rr*.24;yy++)for(let xx=-cw;xx<=cw;xx++){const u=xx/cw,v=yy/(rr*.26);if(u*u+v*v<=1)P(x1+xx,gy+yy,((Math.round(xx*1.0)+40)%3===0)?hex("#4d3346"):hex("#7c5a6c"))}
   /* klobúk: zvon s hrbolčekom */
   for(let yy=-ch;yy<=ch*.3;yy++){const f=(yy+ch)/(ch*1.3),half=cw*Math.pow(Math.sin(Math.min(1,f*1.02)*Math.PI/2),.72);for(let xx=-half;xx<=half;xx++){const u=xx/cw;
     let v=3.15-u*1.55-f*1.0+(((Math.round(xx)+Math.round(yy))&1)?.16:-.16);if(f>.86)v=3.7-u*.8;if(Math.abs(xx)>half-1.1)v-=.8;P(x1+xx+lean*yy*-.25,y1+yy,tone(R.cap,v))}}
   ball(x1+lean*ch*.25,y1-ch+.5,Math.max(1.2,rr*.17),Math.max(1.2,rr*.15),R.cap,{t:.3});
   if(rr>7){const hx=x1-cw*.42,hy=y1-ch*.35;for(let q=0;q<rr*.34;q++){P(hx+q*.5,hy-q*.8,R.cap[4]);P(hx+q*.5+1,hy-q*.8,R.cap[4])}
    for(let q=0;q<5;q++)P(x1+(hash(q,i)-.4)*cw*1.1,y1-ch*.3+(hash(i,q+3)-.5)*ch*.6,R.shroom[4])}
  });
  if(st>=9)[[-34,-50],[34,-74],[-24,-88],[40,-40]].forEach(([x,y],i)=>i%2?spark(CX+x,SOIL+y,hex("#a9d8ff")):P(CX+x,SOIL+y,hex("#d8efff")));
 };

 const vinic=()=>{
  if(st===1)return sprout(R.vine,12,9);
  const H=[0,0,24,40,58,72,86,96,100,100][st],top=SOIL-H;
  /* drevená opora */
  if(st>=3){const hh=Math.min(108,H+12);[-21,21].forEach(d=>stem([[CX+d*.8,SOIL,3],[CX+d,SOIL-hh,3]],R.wood,{bark:1}));for(let y=SOIL-22;y>SOIL-hh+3;y-=23)stem([[CX-26,y,2.4],[CX+26,y,2.4]],R.wood)}
  const lf=(x,y,a,s,T)=>{/* laločnatý list */const lob=[[-2.15,.62],[2.15,.62],[-1.12,.88],[1.12,.88],[0,1]];lob.forEach(([o,f])=>leaf(x,y,a+o,s*f,s*.3,R.vine,{t:T,pk:.95,serr:3.4,vein:4}));ball(x+Math.cos(a)*s*.16,y+Math.sin(a)*s*.16,s*.26,s*.26,R.vine,{t:T+.1});lob.forEach(([o,f])=>{for(let t=0;t<s*f*.75;t+=.6)P(x+Math.cos(a+o)*t,y+Math.sin(a+o)*t,tone(R.vine,3.5+T))})};
  const pts=[];const n=14;for(let k=0;k<=n;k++){const f=k/n;pts.push([CX+Math.sin(f*7.2)*(2+13*f)*(st>2?1:.25),SOIL-H*f,(st>=6?5.5:4)*(1-f*.68)])}
  const at=f=>{const q=f*n,i=Math.min(n-1,Math.floor(q)),u=q-i;return[pts[i][0]+(pts[i+1][0]-pts[i][0])*u,pts[i][1]+(pts[i+1][1]-pts[i][1])*u]};
  const nl=[0,0,3,6,9,13,17,20,20,20][st],S=[0,0,9,11,12,13,14,14.5,14.5,14.5][st];
  const items=[];for(let k=0;k<nl;k++){const f=.2+.8*(k+.5)/nl,[x,y]=at(f),s=k%2?1:-1,r=(k%3===0?17:k%3===1?25:9)*(st>2?Math.min(1,H/80):.3);items.push([x,y,CX+s*r+(hash(k,1)-.5)*5,y-3+(hash(k,2)-.5)*9,s,k])}
  items.forEach(([x,y,lx,ly,s,k])=>{if(k%3!==2){stem([[x,y,1.6],[lx,ly,1.2]],R.stem);lf(lx,ly,Math.PI/2-s*.75,S*.95,-.7)}});
  stem(pts,st>=5?R.wood:R.stem,{bark:st>=5});
  items.forEach(([x,y,lx,ly,s,k])=>{if(k%3===2){stem([[x,y,1.6],[lx,ly,1.2]],R.stem);lf(lx,ly,Math.PI/2-s*.55,S*.86,.2)}});
  lf(pts[n][0],pts[n][1]-1,-1.2,S*.6,.7);
  if(st>=5)[[-27,-46],[28,-62],[25,-26]].forEach(([dx,dy],i)=>{for(let t=0;t<13;t++){const a=t*.62,q=4.4-t*.28;P(CX+dx+Math.cos(a+i)*q,Math.max(top,SOIL+dy)+Math.sin(a+i)*q,R.vine[4])}});
  if(st>=7){const B=[[-20,-66,1],[21,-74,.95],[-1,-44,1.12],[25,-38,.8],[-26,-34,.78]];B.forEach(([dx,dy,k],bi)=>{const rows=[4,5,4,4,3,2,1],s=(st===7?.62:st===8?.85:1)*k,rr=2.9*s;stem([[CX+dx,SOIL+dy-4,1.6],[CX+dx,SOIL+dy,1.6]],R.stem);
    rows.forEach((c,ri)=>{for(let q=0;q<c;q++){const x=CX+dx+(q-(c-1)/2)*4.7*s+(ri%2?.4:-.3),y=SOIL+dy+ri*4.3*s,mix=st===8&&hash(q+bi,ri)>.5;ball(x,y,rr,rr,st===7?R.grapeG:mix?R.grapeG:R.grape,{hi:1,t:(q/(c||1)<.4?.25:-.25)})}})})}
 };

 const tabak=()=>{
  if(st===1)return sprout(R.toba,10,10);
  const H=[0,0,18,28,40,52,64,72,78,80][st],top=SOIL-H,n=[0,0,4,5,7,9,10,10,11,11][st],L=[0,0,18,26,33,39,43,46,47,47][st];
  const lv=[];for(let k=0;k<n;k++){const f=k/(n-1),s=k%2?1:-1;lv.push({f,s,y:SOIL-6-(H*(st>=7?.72:.94)-6)*f,a:-Math.PI/2+s*(1.18-.62*f),len:L*(1-.56*f),k})}
  const put=(o,T)=>leaf(CX+o.s,o.y,o.a,o.len,o.len*.225,R.toba,{b:o.s*(1.15-.5*o.f),t:T,pk:.92,vein:5.5});
  lv.filter(o=>o.k%4>1).forEach(o=>put(o,-.75));
  stem([[CX,SOIL,6],[CX,SOIL-H*.5,4.4],[CX,top,2.4]],R.stem);
  lv.filter(o=>o.k%4<2).forEach(o=>put(o,.1+.35*o.f));
  if(st<7){leaf(CX,top+4,-1.95,L*.38,L*.09,R.toba,{t:.8});leaf(CX,top+4,-1.2,L*.38,L*.09,R.toba,{t:.8})}
  if(st>=7){const F=[[-1.57,17],[-2.25,19],[-.9,19],[-2.75,20],[-.4,20],[-1.95,27],[-1.2,27],[-2.5,29],[-.64,29]],by=top+8;
   F.forEach(([a,l],i)=>{l*=st===7?.6:st===8?.85:1;const x=CX+Math.cos(a)*l,y=by+Math.sin(a)*l*.92;stem([[CX,by,1.8],[x,y,1.4]],R.stem);const ex=x+Math.cos(a)*7,ey=y+Math.sin(a)*7;
    if(st===7||(st===8&&i%3===1)){ball(x,y,2,2.8,R.bud);P(x,y-3,R.pink[2]);return}
    stem([[x,y,2.6],[ex,ey,3.4]],R.pink);ball(x,y,1.8,1.8,R.bud);
    for(let q=0;q<5;q++){const b=a+(q-2)*.72;ball(ex+Math.cos(b)*3.3,ey+Math.sin(b)*3.3,2.2,2.2,R.pink,{t:.5})}ball(ex,ey,1.5,1.5,R.pink,{t:-1.4});P(ex,ey,hex("#ffe48a"))})}
 };

 const kaktus=()=>{
  if(st===0)return seed();
  const H=[0,10,18,28,40,52,64,74,80,84][st],W=[0,4,6,8,9.5,11,12,13,13.5,14][st];
  const col=(cx,yb,yt,w,sd)=>{for(let y=Math.round(yt);y<=yb;y++){const dt=(y-yt)/(w*1.0),h=dt<1?w*Math.sqrt(1-(1-dt)*(1-dt)):w*(1-.06*Math.sin((y-yt)*.05));
    for(let x=-Math.round(h);x<=Math.round(h);x++){const u=x/(w+.5),rib=Math.cos(Math.asin(clamp(u,-1,1))*(w>8?6:w>5?4.5:3)+.4);let v=2.15-u*1.75+rib*.75-(dt<.35?-.5:0)+(((x+y)&1)?.12:-.12);P(cx+x,y,tone(R.cact,v))}}
   const n=w>8?4:w>5?3:2;for(let y=Math.round(yt)+4,r=0;y<yb-1;y+=6,r++)for(let i=0;i<n;i++){const u=-.72+1.44*(i+(r%2?.5:0))/(n-.5);if(Math.abs(u)>.85)continue;const x=Math.round(cx+u*w),c=hex("#fff7d6");P(x,y,c);P(x-1,y-1,c);P(x+1,y-1,c);P(x,y+1,hex("#d8c79a"))}};
  const arm=(s,y,out,up,w)=>{const x1=CX+s*(W+out);for(let t=0;t<=1;t+=.02){const x=CX+s*(W-2+(out+2)*t),yy=y+Math.sin(t*Math.PI/2)*0;for(let q=-w;q<=w;q++)P(x,yy+q,tone(R.cact,2.4-q/w*1.5))}ball(x1,y,w,w,R.cact,{t:-.2});col(x1,y,y-up,w,s)};
  col(CX,SOIL,SOIL-H,W,1);
  if(st>=5)arm(-1,SOIL-H*.42,8,[0,0,0,0,0,9,16,23,27,30][st],5);
  if(st>=6)arm(1,SOIL-H*.56,8,[0,0,0,0,0,0,9,16,21,24][st],4.5);
  if(st>=8){const fl=(x,y,s)=>{if(st===8){ball(x,y-2,2.6*s,3.6*s,R.rose);return}for(let q=0;q<7;q++){const a=-Math.PI+q*Math.PI/6;leaf(x,y,a,8.5*s,2.1*s,R.rose,{t:.3})}for(let q=0;q<5;q++){const a=-2.4+q*.41;leaf(x,y,a,6*s,1.6*s,R.rose,{t:1.1})}ball(x,y-2,2*s,1.7*s,R.yell)};
   fl(CX,SOIL-H,1.15);fl(CX-W-8,SOIL-H*.42-[0,0,0,0,0,9,16,23,27,30][st],.8);fl(CX+W+8,SOIL-H*.56-[0,0,0,0,0,0,9,16,21,24][st],.75)}
 };

 const kvet=()=>{
  if(st===1)return sprout(R.leaf,12,9);
  const H=[0,0,22,34,46,58,70,80,84,86][st],heads=st>=6?[[0,1,1],[-24,.72,.8],[23,.8,.86]]:st>=4?[[0,1,1],[-19,.68,.8]]:[[0,1,1]];
  const tops=heads.map(([dx,h,s])=>{const p=[];for(let k=0;k<=8;k++){const f=k/8;p.push([CX+dx*f*f,SOIL-H*h*f,3-1.2*f])}return{p,s,dx}});
  tops.slice().reverse().forEach((o,oi)=>{stem(o.p,R.stem);for(let k=1;k<Math.min(7,st+1);k++){const s=k%2?1:-1,q=o.p[k];leaf(q[0],q[1],-Math.PI/2+s*1.05,(17-k*1.2)*(st<4?.7:1),3.9,R.leaf,{b:s*.7,t:oi===tops.length-1?.1:-.5,vein:4})}});
  for(let q=0;q<(st>=3?4:0);q++){const s=q%2?1:-1;leaf(CX+s,SOIL-2,-Math.PI/2+s*(1.05+.25*(q>1)),21,4.6,R.leaf,{b:s*.8,t:-.2,vein:5})}
  tops.slice().reverse().forEach(o=>{const[x,y]=o.p[8],s=o.s;if(st<7){leaf(x,y,-1.9,8*s,2.2,R.leaf,{t:.6});leaf(x,y,-1.2,8*s,2.2,R.leaf,{t:.8});return}
   if(st===7){ball(x,y-3,4.6*s,6*s,R.rose);leaf(x-3,y+2,-1.7,8*s,2,R.leaf);leaf(x+3,y+2,-1.44,8*s,2,R.leaf);return}
   const r=(st===8?9:12)*s;for(let ring=0;ring<4;ring++){const n=9-ring*2,rr=r*(1-ring*.27);for(let i=0;i<n;i++){const a=i*Math.PI*2/n+ring*.6;ball(x+Math.cos(a)*rr*.86,y-3+Math.sin(a)*rr*.8,r*.36,r*.33,R.rose,{t:-.7+ring*.55})}}ball(x,y-3,r*.2,r*.2,R.yell,{t:.5})});
 };

 const slnecnica=()=>{
  if(st===1)return sprout(R.leaf,12,10);
  const H=[0,0,22,34,46,58,68,76,80,80][st],top=SOIL-H;
  stem([[CX,SOIL,4.4],[CX+2,SOIL-H*.5,3.8],[CX,top,3.2]],R.stem);
  const n=Math.min(7,st);for(let k=0;k<n;k++){const f=k/n,s=k%2?1:-1,y=SOIL-9-(H-20)*f;leaf(CX+s,y,-Math.PI/2+s*(1.05-.25*f),(29-9*f)*(st<4?.6:st<6?.82:1),(8.4-2.6*f)*(st<4?.6:st<6?.82:1),R.leaf,{b:s*.75,t:-.1+f*.3,pk:.72,vein:5})}
  if(st<7){leaf(CX,top,-1.95,12,3,R.leaf,{t:.6});leaf(CX,top,-1.2,12,3,R.leaf,{t:.8});return}
  const cy=top-8;if(st===7){for(let i=0;i<11;i++)leaf(CX,cy,i*.571,11,2.6,R.leaf,{t:.2});ball(CX,cy,6,6,R.bud);return}
  const r=st===8?.82:1.06;for(let ring=0;ring<2;ring++)for(let i=0;i<18;i++){const a=i*Math.PI/9+ring*.17;leaf(CX+Math.cos(a)*8*r,cy+Math.sin(a)*8*r,a,(ring?14:18)*r,3.1*r,R.yell,{t:ring?.4:-.5,pk:.9})}
  const D=11*r;for(let y=-D;y<=D;y++)for(let x=-D;x<=D;x++){const d=Math.hypot(x,y);if(d<=D){const a=Math.atan2(y,x),sp=Math.sin(d*1.5+a*5)+Math.sin(d*1.5-a*8);P(CX+x,cy+y,tone(R.seed,1.5+sp*.75-(x*.6+y*.8)/D*.9+(d>D*.78?.9:0)-(d<D*.3?.7:0)))}}
 };

 /* ---------- kvetináč ---------- */
 const pot=()=>{const K=POTS[mode]||POTS.cannabis,gold=stage>=13,r=gold?GOLD:K.r,A=gold?ramp("#fff3b0","#fffbe0","#ffffff"):K.a,Y0=SOIL+2,Y1=N-2;
  const soilC=watered?R.soil.map(c=>c.map(v=>Math.round(v*.72))):R.soil;
  const body=(y,l,rr,fn)=>{for(let x=l;x<=rr;x++){const u=(x-(l+rr)/2)/((rr-l)/2);P(x,y,fn(x,u))}};
  const sh=(u,x,y,T)=>tone(r,2.3-u*1.55-(u>.82?.7:0)+(u<-.86?-.6:0)+(((x+y)&1)?.14:-.14)+(T||0));
  const dirt=(l,rr)=>{for(let y=SOIL-1;y<=SOIL+1;y++)body(y,l+(y<SOIL?4:0),rr-(y<SOIL?4:0),x=>soilC[clamp(Math.floor(hash(x,y)*3.2)+(y<SOIL?1:0),0,4)])};
  if(K.k==="log"){dirt(48,112);for(let y=Y0;y<=Y1-3;y++){const dy=(y-Y0)/(Y1-3-Y0),b=2*Math.sin(dy*Math.PI);body(y,Math.round(45-b),Math.round(115+b),(x,u)=>{let v=2.7-dy*2.2+Math.sin(y*.9+Math.sin(x*.13)*2.2)*.75;if(hash(Math.floor(x/5),y)>.86)v-=1.2;return tone(r,v)})}
   for(let y=-15;y<=15;y++)for(let x=-6;x<=6;x++){const d=(x*x)/36+(y*y)/225;if(d<=1)P(114+x,Y0+16+y,gold?tone(GOLD,3-d*1.2):tone(R.wood,Math.floor(Math.sqrt(d)*7)%2?2.8:4.2))}
   for(let i=0;i<9;i++)ball(47+i*7.4,Y0+hash(i,3)*2,3.4,2+hash(i,8)*3,R.leaf,{t:hash(i,1)-.6});return}
  const barrel=K.k==="barrel",wT=barrel?27:K.k==="bucket"?28:26,wB=barrel?24:K.k==="bucket"?20:19;
  dirt(CX-wT+2,CX+wT-3);
  for(let y=Y0;y<=Y1;y++){const f=(y-Y0)/(Y1-Y0),rim=!barrel&&y<Y0+(K.k==="bucket"?3:8);let w=wT+(wB-wT)*f+(barrel?Math.sin(f*Math.PI)*5:0);if(rim)w=wT+3;w=Math.round(w);
   body(y,CX-w,CX+w-1,(x,u)=>{let T=0;if(rim&&y===Y0)T=1;if(!barrel&&y===Y0+(K.k==="bucket"?3:8))T=-1.5;
    if(barrel){const a=Math.asin(clamp(u,-1,1));if(Math.abs(((a*3.2+20)%1)-.5)<.09)T-=1.2;const hoop=(y>=Y0+3&&y<=Y0+6)||(y>=Y1-6&&y<=Y1-3);if(hoop)return A[clamp(Math.round(1.2-u*1.3),0,2)]}
    if(K.k==="bucket"&&(y===Y0+14||y===Y0+24))T+=1;if(K.k==="bucket"&&(y===Y0+15||y===Y0+25))T-=1;
    if(K.k==="zig"&&!rim){const z=Math.abs(((x+200)%10)-5);if(y===Y0+13+z||y===Y0+14+z)return A[clamp(Math.round(1.3-u*1.2),0,2)];if(y===Y0+25||y===Y0+26)return A[clamp(Math.round(.8-u),0,2)];if(y>Y0+22&&y<Y0+24&&(x%4)<2)return A[1]}
    if(K.k==="dots"&&!rim){const gx=((x+200+(Math.floor((y-Y0)/7)%2)*5)%10)-5,gy=((y-Y0+1)%7)-3;if(gx*gx+gy*gy<=2.5&&y<Y1-2)return A[0].map(v=>Math.round(v*(u>.4?.82:1)))}
    if(K.k==="tin"&&!rim&&y>Y0+11&&y<Y0+28){if(y===Y0+13||y===Y0+26)return r[1];return A[clamp(Math.round(1.4-u*1.4),0,2)]}
    return sh(u,x,y,T)})}
  if(K.k==="tin"){for(let q=0;q<2;q++)leaf(CX,Y0+24,-Math.PI/2+(q?.55:-.55),9,2.3,R.toba,{b:q?.3:-.3})}
 };
 const extras=()=>{
  if(stage>=11&&mode){const c=R.berry,y=SOIL+15,x=CX;for(let i=-28;i<=27;i++){const w=1.2;for(let q=-w;q<=w;q++)if(G[Math.round(y+q)*N+x+i])P(x+i,y+q,tone(c,2.6-i/16-q*.6))}
   leaf(x,y,Math.PI-.35,12,4.2,c,{pk:.55});leaf(x,y,.35,12,4.2,c,{pk:.55,t:-.2});leaf(x,y,Math.PI/2+.5,12,2.3,c,{pk:.5,t:-.3});leaf(x,y,Math.PI/2-.5,12,2.3,c,{pk:.5,t:-.5});ball(x,y,2.6,2.6,c,{t:.5})}
  if(stage>=10){const bx=132,by=34,w=ramp("#23508e","#3b7fc9","#62b0ee","#a5dcff","#eafaff");leaf(bx,by,-.75,13,4.6,w,{pk:.55});leaf(bx,by,.55,9.5,3.8,w,{pk:.55,t:-.3});leaf(bx,by,-2.2,11,4,w,{pk:.55,t:.2});leaf(bx,by,2.6,8.5,3.4,w,{pk:.55});for(let q=-4;q<=4;q++)P(bx+q*.25,by+q,hex("#2a1d2e"));P(bx-2,by-6,hex("#c9c2d8"));P(bx+2,by-6,hex("#c9c2d8"));P(bx-1,by-5,hex("#c9c2d8"));P(bx+1,by-5,hex("#c9c2d8"))}
  if(stage>=12){const x=112,y=SOIL-7,b=ramp("#4a3a33","#6b5344","#8f7159","#b79674","#e2caa2"),o=ramp("#a03d1c","#cf5a24","#f07d35","#ffa35c","#ffd0a0");leaf(x+4,y,.35,13,2.2,b,{t:-.6});ball(x,y,7,6.4,b);ball(x-2.5,y+1.6,4.6,4.4,o);ball(x-4,y-6,4.8,4.5,b,{t:.3});ball(x-6,y-4,2.6,2.6,o,{t:.4});P(x-5,y-7,hex("#141018"));P(x-5,y-8,hex("#141018"));P(x-6,y-8,hex("#ffffff"));P(x-9,y-6,hex("#ffcf5a"));P(x-10,y-6,hex("#e0a233"));P(x-9,y-5,hex("#e0a233"));leaf(x+3,y-2,.6,8,2.8,b,{t:-1});P(x-1,y+7,hex("#d89a4a"));P(x+2,y+7,hex("#d89a4a"))}
  if(stage>=13){spark(48,SOIL+12,hex("#fff8d0"));spark(110,SOIL+28,hex("#fff8d0"))}
 };

 pot();
 const F={cannabis,koka,huby,vinic,tabak,kaktus,kvet,slnecnica}[mode]||cannabis;
 if(stage>=0){if(st===0&&mode!=="huby")seed();else F();extras()}
 /* tmavší obrys, aby rastlina sadla na pozadie */
 const c=cv.getContext("2d");cv.width=N;cv.height=N;const im=c.createImageData(N,N),D=im.data;
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const p=G[y*N+x];if(!p)continue;const e=(x&&!G[y*N+x-1])||(x<N-1&&!G[y*N+x+1])||(y&&!G[(y-1)*N+x])||(y<N-1&&!G[(y+1)*N+x]);const k=e?.62:1,i=(y*N+x)*4;D[i]=p[0]*k;D[i+1]=p[1]*k;D[i+2]=p[2]*k+(e?6:0);D[i+3]=255}
 c.putImageData(im,0,0);
}
const TYPES=[
 ["cannabis","Tráva","Konope","#8fd16f"],["koka","Kokaín","Koka","#ff7566"],["huby","Huby","Lysohlávky","#eab15f"],["vinic","Alkohol","Vinič","#b98be8"],["tabak","Nikotín","Tabak","#ff9fbd"],
 ["kaktus","Iné","Kaktus","#6fd09a"],["kvet","Iné","Kvetina","#ff8f97"],["slnecnica","Iné","Slnečnica","#ffc94a"]];
root.RASTLINY={draw,STAGES,STAGE_NAMES,stageOf,TYPES};
})(typeof window!=="undefined"?window:globalThis);
