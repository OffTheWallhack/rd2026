/* fold.js – papier v 3D (WebGL2, bez knižníc).
   Jeden motor pre titulku, náhľad aj návod na skladanie:
   t 0→1  hárok A4 → strih → prehyb → kríž → zine (tuhá kinematika podľa skutočného skladania)
   p 0→L  listovanie poskladaným zinom, L = počet listov
   Kreslí sa len pri zmene, nič nebeží na pozadí. */
(function(){
'use strict';
var NS=14,NV=4,VN=(NS+1)*(NV+1),ST=9,PI=Math.PI;
function cl(v,a,b){return v<a?a:v>b?b:v;}
function mix(a,b,k){return a+(b-a)*k;}
function ss(a,b,v){v=cl((v-a)/(b-a),0,1);return v*v*(3-2*v);}
var VS='#version 300 es\nin vec3 aP;in vec3 aN;in vec3 aU;uniform vec4 uC;uniform vec3 uPr;uniform vec4 uSh;out vec3 vP;out vec3 vN;out vec3 vU;void main(){vec3 P=aP;if(uSh.w>.5){float h=P.z-uSh.z;P=vec3(P.xy-uSh.xy*h,uSh.z);}vP=P;vN=aN;vU=aU;vec3 q=P-uC.xyz;float n=uC.w,f=uC.w+40.;gl_Position=vec4(q.x*uPr.x,q.y*uPr.y+uPr.z*-q.z,-q.z*(f+n)/(f-n)-2.*f*n/(f-n),-q.z);}';
var FS='#version 300 es\nprecision highp float;in vec3 vP;in vec3 vN;in vec3 vU;uniform sampler2D uT;uniform vec3 uCam;uniform vec4 uM;uniform vec4 uF;out vec4 o;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}void main(){if(uM.x>1.5){o=uF;return;}vec3 N=normalize(vN);vec3 V=normalize(uCam-vP);float fr=dot(N,V);vec3 c=vec3(.965,.967,.955);if(uM.x<.5&&fr>0.)c=texture(uT,vU.xy).rgb;if(fr<0.)N=-N;vec3 L=normalize(vec3(-.42,.5,.78));float d=max(dot(N,L),0.);float sh=mix(.76,1.,smoothstep(-.05,.74,d));if(fr<0.)sh*=.93;float cr=1.-uM.y*.42*exp(-vU.z*11.);float ed=1.-uM.z*.10*exp(-vU.z*70.);sh*=cr*ed;sh+=(h(floor(vU.xy*900.))-.5)*.018;o=vec4(c*sh,1.);}';
function sh(gl,ty,src){var s=gl.createShader(ty);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(s));return s;}

/* o: {ratio, pages, get(pg)->canvas|Promise, sheet:bool, yaw, pitch, onDraw(scr)} */
window.ZineFold=function(cv,o){
  var gl=cv.getContext('webgl2',{alpha:true,antialias:true,stencil:true,premultipliedAlpha:true,powerPreference:'low-power'});if(!gl)return null;
  var pr,buf,ib,r=o.ratio,N=o.pages,L=N/2,TX={},dead=false,raf=0,
    X={t:o.sheet===false?1:0,p:0,curl:0,yaw:0,pitch:0},anim=null;
  function init(){pr=gl.createProgram();gl.attachShader(pr,sh(gl,gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl,gl.FRAGMENT_SHADER,FS));
    ['aP','aN','aU'].forEach(function(n,i){gl.bindAttribLocation(pr,i,n);});gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw new Error('link');
    pr.u={};['uC','uPr','uSh','uT','uCam','uM','uF'].forEach(function(n){pr.u[n]=gl.getUniformLocation(pr,n);});
    buf=gl.createBuffer();ib=gl.createBuffer();var ix=[];for(var j=0;j<NV;j++)for(var i=0;i<NS;i++){var a=j*(NS+1)+i,b=a+1,c=a+NS+1,d=c+1;ix.push(a,c,b,b,c,d);}
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(ix),gl.STATIC_DRAW);TX={};}
  try{init();}catch(e){return null;}
  var IC=NS*NV*6,V=new Float32Array((N+1)*VN*ST),aniso=gl.getExtension('EXT_texture_filter_anisotropic');
  function lost(e){e.preventDefault();}function back(){try{init();draw();}catch(e){}}
  cv.addEventListener('webglcontextlost',lost);cv.addEventListener('webglcontextrestored',back);
  function upload(pg,c){if(dead||!c)return;var q=TX[pg]||(TX[pg]={});if(!q.tx)q.tx=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,q.tx);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    if(aniso)gl.texParameterf(gl.TEXTURE_2D,aniso.TEXTURE_MAX_ANISOTROPY_EXT,4);q.ok=1;ask();}
  function want(pg){if(TX[pg])return;TX[pg]={};Promise.resolve(o.get(pg)).then(function(c){upload(pg,c);}).catch(function(){});}
  function trim(){var c=X.p*2+1;for(var k in TX)if(Math.abs(+k-c)>9&&TX[k].tx){gl.deleteTexture(TX[k].tx);delete TX[k];}}

  /* poloha listu v rezе zhora: bod hrbta S a vonkajší bod O (x,z) */
  function foldPts(pg,be){var c=r*Math.cos(be),s=r*Math.sin(be),A=[-c,0],B=[c,0];
    return pg<=2?[B,[c+r,0]]:pg===3?[B,[0,-s]]:pg===4?[A,[0,-s]]:pg<=6?[A,[-c-r,0]]:pg===7?[A,[0,s]]:[B,[0,s]];}
  var TH=.0042;
  function panel(pg,off,W){var odd=pg%2,k=(pg-1)>>1,eps=.0016,P=[],i,j,x,y,z;
    if(W.mode==='fold'){var q=foldPts(pg,W.be),S0=q[0],O0=q[1],flip=pg>=2&&pg<=5,ca=Math.cos(W.al),sa=Math.sin(W.al),bow=W.bow*(pg===3||pg===4?-1:pg>=7?1:0);
      for(j=0;j<=NV;j++)for(i=0;i<=NS;i++){var s=i/NS,v=j/NV;x=mix(S0[0],O0[0],s);z=mix(S0[1],O0[1],s)+bow*Math.sin(PI*s);
        if(flip){var bend=W.flap*Math.sin(PI*v*.5);y=v*Math.cos(W.al+bend);z+=-v*Math.sin(W.al+bend);}else y=-v;P.push(x,y,z);}}
    else{var th=W.ang[k],z0=W.z[k],X0=[0],Z0=[0],a;for(i=1;i<=NS;i++){var m=(i-.5)/NS;a=th+Math.cos(th)*W.arch*Math.exp(-m*5)+Math.sin(th)*W.curl*(m-.15);X0.push(X0[i-1]+Math.cos(a)*r/NS);Z0.push(Z0[i-1]+Math.sin(a)*r/NS);}
      for(j=0;j<=NV;j++)for(i=0;i<=NS;i++)P.push(X0[i],-j/NV,Z0[i]+z0);}
    /* normály + otočenie celého predmetu */
    var g=function(i,j){var n=(j*(NS+1)+i)*3;return [P[n],P[n+1],P[n+2]];},cy=Math.cos(W.yaw),sy=Math.sin(W.yaw),cp=Math.cos(W.pitch),sp=Math.sin(W.pitch);
    function rot(p){var x=p[0]-W.px,y=p[1]-W.py,z=p[2],x1=x*cy+z*sy,z1=-x*sy+z*cy;return [x1+W.px,y*cp-z1*sp+W.py,y*sp+z1*cp];}
    for(j=0;j<=NV;j++)for(i=0;i<=NS;i++){var a0=g(Math.max(i-1,0),j),a1=g(Math.min(i+1,NS),j),b0=g(i,Math.max(j-1,0)),b1=g(i,Math.min(j+1,NV)),
        dx=[a1[0]-a0[0],a1[1]-a0[1],a1[2]-a0[2]],dv=[b1[0]-b0[0],b1[1]-b0[1],b1[2]-b0[2]],
        n=[dv[1]*dx[2]-dv[2]*dx[1],dv[2]*dx[0]-dv[0]*dx[2],dv[0]*dx[1]-dv[1]*dx[0]],l=Math.hypot(n[0],n[1],n[2])||1,sg=odd?1:-1;n=[n[0]/l*sg,n[1]/l*sg,n[2]/l*sg];
      var c=g(i,j),R=rot([c[0]+n[0]*eps,c[1]+n[1]*eps,c[2]+n[2]*eps]),M=[n[0]*cy+n[2]*sy,0,-n[0]*sy+n[2]*cy],w=off+(j*(NS+1)+i)*ST,s1=i/NS;
      V[w]=R[0];V[w+1]=R[1];V[w+2]=R[2];V[w+3]=M[0];V[w+4]=n[1]*cp-M[2]*sp;V[w+5]=n[1]*sp+M[2]*cp;V[w+6]=odd?s1:1-s1;V[w+7]=j/NV;V[w+8]=s1;if(R[2]<W.minz)W.minz=R[2];}
    return rot;}

  function state(){var t=X.t,W={yaw:0,pitch:0,px:0,py:-.5,minz:9,arch:0,curl:0};
    var c=ss(0,.16,t),f=ss(.18,.46,t),b=ss(.46,.72,t),w=ss(.72,1,t);W.cut=c;W.f=f;W.b=b;W.w=w;
    var tilt=ss(.28,.6,t)*(1-ss(.8,1,t)),bk=ss(.7,1,t);
    if(t<.72){W.mode='fold';W.al=f*PI;W.be=b*PI/2;W.flap=Math.sin(f*PI)*-.35;W.bow=Math.sin(b*PI)*.05+(c*(1-f))*.012;}
    else{W.mode='book';W.ang=[];W.z=[];W.yaw0=0;
      if(t<1){for(var k=0;k<L;k++){W.ang.push(-k*PI/2*(1-w));W.z.push(-k*TH*w);}W.curl=Math.sin(w*PI)*.5;}
      else{var open=Math.min(1,X.p,L-X.p);W.arch=.42*open;W.curl=-.55+X.curl;for(k=0;k<L;k++){var fk=cl(X.p-k,0,1);W.ang.push(fk*PI);W.z.push(mix(-k*TH,-(L-1-k)*TH,fk));}}}
    var op=t>=1?Math.min(1,X.p,L-X.p):0;W.open=op;
    W.yaw=(o.yaw==null?-.42:o.yaw)*bk*(1-op)+(-.5)*tilt+X.yaw;W.pitch=.62*tilt+(o.pitch==null?.2:o.pitch)*bk*(1-op*.35)+X.pitch;
    var cxB=t<1?r/2:mix(r/2,-r/2,cl(X.p<1?X.p/2:X.p>L-1?(X.p-L+2)/2:.5,0,1));
    W.px=cxB*bk;W.cx=W.px;W.cy=mix(0,-.5,f);W.py=-.5*f;
    var hw=mix(mix(mix(2*r,2*r,f),r*1.2,b),r*.62,w),hh=mix(mix(mix(1,.62,f),.92,b),.6,w);if(t>=1){hw=mix(r*.62,r*1.03,op);hh=mix(.6,.56,op);}
    W.hw=hw;W.hh=hh;W.gap=.02+.35*Math.sin(cl((t-.16)/.8,0,1)*PI)+.05*bk;return W;}

  function draw(){raf=0;if(dead||gl.isContextLost())return;var w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;
    var d=Math.min(o.dpr||2.5,window.devicePixelRatio||1),bw=Math.round(w*d),bh=Math.round(h*d);if(cv.width!==bw||cv.height!==bh){cv.width=bw;cv.height=bh;}
    var W=state(),list=[],k,pg,rot;
    if(X.t<1||L<=5){for(pg=1;pg<=N;pg++)list.push(pg);}
    else{var c=Math.floor(X.p);for(k=Math.max(0,c-3);k<Math.min(L,c+4);k++)list.push(2*k+1,2*k+2);if(c+4<L)list.push(N-1,N);if(c-3>0)list.push(1,2);list=list.filter(function(v,i){return list.indexOf(v)===i;});}
    list.forEach(function(pg,i){want(pg);rot=panel(pg,i*VN*ST,W);});if(N>12)trim();
    var m=o.margin||1.08,F=.42,ta=Math.tan(F/2),asp=w/h,D=Math.max(W.hh*m/ta,W.hw*m/(ta*asp)),sx=1/(ta*asp),sy=1/ta,zp=W.minz-W.gap*.55-.012;
    gl.viewport(0,0,bw,bh);gl.clearColor(0,0,0,0);gl.clearStencil(0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT|gl.STENCIL_BUFFER_BIT);
    gl.useProgram(pr);gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,V.subarray(0,(list.length+1)*VN*ST),gl.DYNAMIC_DRAW);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);
    for(k=0;k<3;k++)gl.enableVertexAttribArray(k);function at(i){var b=i*VN*ST*4;gl.vertexAttribPointer(0,3,gl.FLOAT,false,ST*4,b);gl.vertexAttribPointer(1,3,gl.FLOAT,false,ST*4,b+12);gl.vertexAttribPointer(2,3,gl.FLOAT,false,ST*4,b+24);}
    gl.uniform4f(pr.u.uC,W.cx,W.cy,D,.3);gl.uniform3f(pr.u.uPr,sx,sy,0);gl.uniform3f(pr.u.uCam,W.cx,W.cy,D);
    /* mäkký tieň na podložke: 20 vzoriek svetla, ostrý pri dotyku, rozptýlený vo výške */
    gl.disable(gl.DEPTH_TEST);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.enable(gl.STENCIL_TEST);gl.stencilOp(gl.KEEP,gl.KEEP,gl.REPLACE);
    var ns=40,a=.0175;gl.uniform4f(pr.u.uM,2,0,0,0);gl.uniform4f(pr.u.uF,0,.02*a,.015*a,a);
    for(k=0;k<ns;k++){var ph=k*2.39996,rd=Math.sqrt((k+.5)/ns)*.46;gl.stencilFunc(gl.NOTEQUAL,k+1,255);gl.uniform4f(pr.u.uSh,-.5+Math.cos(ph)*rd,.62+Math.sin(ph)*rd,zp,1);for(var i=0;i<list.length;i++){at(i);gl.drawElements(gl.TRIANGLES,IC,gl.UNSIGNED_SHORT,0);}}
    gl.disable(gl.STENCIL_TEST);gl.disable(gl.BLEND);gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.uniform4f(pr.u.uSh,0,0,0,0);
    gl.uniform1i(pr.u.uT,0);gl.activeTexture(gl.TEXTURE0);
    list.forEach(function(pg,i){var q=TX[pg],ok=q&&q.ok;gl.uniform4f(pr.u.uM,ok?0:1,W.open,Math.max(W.f,0),0);if(ok)gl.bindTexture(gl.TEXTURE_2D,q.tx);at(i);gl.drawElements(gl.TRIANGLES,IC,gl.UNSIGNED_SHORT,0);});
    /* rez: oranžová čiara cez dve prostredné políčka */
    if(X.t<.46&&W.cut>0&&W.f<.5&&o.sheet!==false){var o0=list.length*VN*ST,hw=.0075*(1-W.f*2);for(var j=0;j<=NV;j++)for(i=0;i<=NS;i++){var q=rot([-r+2*r*W.cut*i/NS,(j/NV-.5)*2*hw,.012]),n=o0+(j*(NS+1)+i)*ST;V[n]=q[0];V[n+1]=q[1];V[n+2]=q[2];}
      gl.bufferData(gl.ARRAY_BUFFER,V.subarray(0,(list.length+1)*VN*ST),gl.DYNAMIC_DRAW);gl.uniform4f(pr.u.uM,2,0,0,0);gl.uniform4f(pr.u.uF,1,.42,.1,1);at(list.length);gl.drawElements(gl.TRIANGLES,IC,gl.UNSIGNED_SHORT,0);}
    if(o.onDraw)o.onDraw(X);}
  function ask(){if(!raf&&!dead)raf=requestAnimationFrame(draw);}
  var ro=new ResizeObserver(ask);ro.observe(cv);

  var api={x:X,L:L,ask:ask,draw:draw,
    set:function(t,p){stop();if(t!=null)X.t=cl(t,0,1);if(p!=null)X.p=X.t<1?0:cl(p,0,L);ask();},
    /* spojitá os: 0–1 skladanie, 1–1+L listovanie */
    q:function(v){if(v==null)return X.t<1?X.t:1+X.p;v=cl(v,0,1+L);stop();if(v<1){X.t=v;X.p=0;}else{X.t=1;X.p=v-1;}ask();},
    to:function(v,ms,ease){stop();v=cl(v,0,1+L);var a=api.q0(),t0=performance.now();ease=ease||function(k){return k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;};
      return new Promise(function(res){(function step(n){if(dead)return res(false);var k=cl((n-t0)/ms,0,1),q=mix(a,v,ease(k)),dq=Math.sin(k*PI)*(v>a?1:-1);if(q<1){X.t=q;X.p=0;X.curl=0;}else{X.t=1;X.p=q-1;X.curl=-dq*.35+.3;}if(k>=1){X.curl=0;}draw();if(k<1){anim={id:requestAnimationFrame(step),res:res};}else{anim=null;res(true);}})(t0);});},
    q0:function(){return X.t<1?X.t:1+X.p;},stop:stop,
    refresh:function(){for(var k in TX)if(TX[k].tx)gl.deleteTexture(TX[k].tx);TX={};ask();},
    source:function(get,ratio){o.get=get;if(ratio)r=ratio;api.refresh();},
    destroy:function(){dead=true;stop();ro.disconnect();cancelAnimationFrame(raf);cv.removeEventListener('webglcontextlost',lost);cv.removeEventListener('webglcontextrestored',back);var x=gl.getExtension('WEBGL_lose_context');if(x)x.loseContext();}};
  function stop(){if(anim){cancelAnimationFrame(anim.id);var f=anim.res;anim=null;f(false);}X.curl=0;}
  ask();return api;};
})();
