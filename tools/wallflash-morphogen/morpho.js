/* ===== Wallflash · Morphogen (reaction–diffusion growth, mic reactive) ===== */
const __MORPH_PRESETS=[[.055,.062,`Stripes`],[.029,.057,`Maze`],[.0367,.0649,`Spots`],[.078,.061,`Worms`],[.039,.058,`Holes`]];
const __MORPH_GLSL_COMMON=`
uniform sampler2D u_rd;
float rdB(vec2 uv){
  vec2 sz = vec2(textureSize(u_rd,0)); vec2 p = clamp(uv,0.,1.)*sz-.5;
  ivec2 i = ivec2(floor(p)), m = ivec2(sz)-1; vec2 f = fract(p);
  float a = texelFetch(u_rd, clamp(i,ivec2(0),m),0).g, b = texelFetch(u_rd, clamp(i+ivec2(1,0),ivec2(0),m),0).g;
  float c = texelFetch(u_rd, clamp(i+ivec2(0,1),ivec2(0),m),0).g, d = texelFetch(u_rd, clamp(i+ivec2(1,1),ivec2(0),m),0).g;
  return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);
}
float rdH(vec2 uv){ return smoothstep(.04,.42,rdB(uv)); }
float rdA(vec2 uv){ return smoothstep(.1,.24,rdB(uv)); }
vec3 rdNormal(vec2 uv, float depth){
  vec2 t = 1.25/vec2(textureSize(u_rd,0));
  float hx = rdH(uv+vec2(t.x,0.)) - rdH(uv-vec2(t.x,0.));
  float hy = rdH(uv+vec2(0.,t.y)) - rdH(uv-vec2(0.,t.y));
  float k = 2.5 + depth*9.;
  return normalize(vec3(-hx*k, -hy*k, 1.));
}
`;
const __MORPH_PARAMS=(pattern,mask)=>[
  {key:`p0`,label:`Pattern (stripes · maze · spots · worms · holes)`,min:0,max:4,step:1,default:pattern},
  {key:`p1`,label:`Scale`,min:.5,max:3,default:1},
  {key:`p2`,label:`Depth / gloss`,min:0,max:1,default:.75},
  {key:`p3`,label:`Grow inside (all · logo · dark · light)`,min:0,max:3,step:1,default:mask},
];
const __MORPH_EFFECTS=[
{id:`morph-chrome`,rd:!0,usesContent:!0,name:`Morphogen Chrome`,category:`morph`,cost:3,params:__MORPH_PARAMS(0,1),glsl:__MORPH_GLSL_COMMON+`
vec3 scene(vec2 uv){
  uv = (uv-.5)*(1.-u_bands[0]*.03*u_intensity)+.5;
  float b = rdB(uv), a = rdA(uv);
  vec3 n = rdNormal(uv, u_p2);
  float la = u_time*.25*u_speed;
  vec3 L = normalize(vec3(cos(la)*.6, sin(la)*.4+.5, .7));
  float diff = max(dot(n,L),0.);
  float sp = pow(max(dot(n, normalize(L+vec3(0,0,1))),0.), 20.+u_p2*60.);
  float env = .5+.5*n.y;
  vec3 base = pal(b*1.2 + u_time*.02*u_speed + u_bands[2]*.15);
  base = mix(base, base*base*1.4, .35);
  vec3 bg = mix(vec3(.012,.012,.02), u_c0*.09, uv.y) * (.7 + u_level*.6);
  float glow = smoothstep(.0,.18,b)*(1.-a);
  vec3 tube = base*(.12+.95*diff) + base*env*.25 + vec3(1.)*sp*(.7+u_beat*1.2);
  vec3 col = mix(bg + base*glow*(.3+u_level*.6), tube, a);
  return col*(.92+u_beat*.22);
}`},
{id:`morph-paper`,rd:!0,usesContent:!0,name:`Morphogen Paper`,category:`morph`,cost:3,params:__MORPH_PARAMS(0,1),glsl:__MORPH_GLSL_COMMON+`
vec3 scene(vec2 uv){
  uv = (uv-.5)*(1.-u_bands[0]*.03*u_intensity)+.5;
  float b = rdB(uv), h = rdA(uv);
  vec3 n = rdNormal(uv, u_p2);
  vec3 L = normalize(vec3(-.45,.6,.75));
  float diff = max(dot(n,L),0.);
  float sp = pow(max(dot(n, normalize(L+vec3(0,0,1))),0.), 20.+u_p2*60.);
  float shadow = rdA(uv + vec2(.006,-.009)*(.4+u_p2));
  vec3 paper = vec3(.93,.92,.9) - .05*fbm(uv*6.);
  vec3 bg = paper*(1.-shadow*.28*(1.-h));
  vec3 base = pal(.15 + b*.5 + u_time*.015*u_speed);
  vec3 tube = base*(.35+.85*diff) + vec3(1.)*sp*(.5+u_beat*.9);
  return mix(bg, tube, h);
}`},
{id:`morph-psy`,rd:!0,usesContent:!0,name:`Morphogen Psy`,category:`morph`,cost:3,params:__MORPH_PARAMS(1,0),glsl:__MORPH_GLSL_COMMON+`
vec3 scene(vec2 uv){
  vec2 p = uv-.5;
  float r = length(p*vec2(u_res.x/u_res.y,1.));
  uv = .5 + p*(1. - .06*spec(r*.5)*u_intensity - u_beat*.02);
  vec2 t = 2./vec2(textureSize(u_rd,0));
  vec2 g = vec2(rdB(uv+vec2(t.x,0.))-rdB(uv-vec2(t.x,0.)), rdB(uv+vec2(0.,t.y))-rdB(uv-vec2(0.,t.y)));
  vec2 q = uv + g*.05 + (vec2(fbm(uv*3.+u_time*.1), fbm(uv*3.-u_time*.1))-.5)*.012*(1.+u_bands[1]*2.);
  float b = rdB(q), a = rdA(q);
  vec3 n = rdNormal(q, u_p2);
  float hue = b*1.6 + r*1.1 + atan(p.y,p.x)*.159 - u_time*.07*u_speed + u_bands[0]*.2;
  vec3 rainbow = .5+.5*cos(6.2832*(hue+vec3(0.,.33,.67)));
  rainbow = pow(rainbow, vec3(1.6))*1.25;
  vec3 base = mix(rainbow, pal(hue), .25);
  vec3 L = normalize(vec3(.3,.5,.8));
  float sp = pow(max(dot(n, normalize(L+vec3(0,0,1))),0.), 30.);
  vec3 tube = base*(.3+.95*max(dot(n,L),0.)) + sp*(.6+u_beat);
  vec3 bg = .5+.5*cos(6.2832*(hue+.5+vec3(0.,.33,.67)));
  vec3 col = mix(bg*.12*(.5+u_level), tube, a);
  return col*(.9+u_beat*.3+u_bands[0]*.15);
}`},
];
const __MORPHO=(()=>{
  const VS=`#version 300 es
in vec2 a_pos; out vec2 v_uv;
void main(){ v_uv = a_pos*0.5+0.5; gl_Position = vec4(a_pos,0.,1.); }`;
  const STEP=`#version 300 es
precision highp float;
in vec2 v_uv; out vec4 o;
uniform sampler2D u_state; uniform sampler2D u_content;
uniform vec2 u_tx; uniform float u_f, u_k, u_mode, u_paintOnly;
float maskAt(vec2 uv){
  vec4 c = texture(u_content, uv);
  float a = smoothstep(.25,.6,c.a);
  float lum = dot(c.rgb, vec3(.299,.587,.114));
  float m = 1.;
  if(u_mode > .5 && u_mode < 1.5) m = a;
  else if(u_mode > 1.5 && u_mode < 2.5) m = a*smoothstep(.62,.38,lum);
  else if(u_mode > 2.5) m = a*smoothstep(.38,.62,lum);
  if(u_paintOnly > .5) m = 0.;
  return m;
}
void main(){
  vec4 s = texture(u_state, v_uv);
  vec2 lap = -s.rg;
  lap += .2*(texture(u_state, v_uv+vec2(u_tx.x,0.)).rg + texture(u_state, v_uv-vec2(u_tx.x,0.)).rg
           + texture(u_state, v_uv+vec2(0.,u_tx.y)).rg + texture(u_state, v_uv-vec2(0.,u_tx.y)).rg);
  lap += .05*(texture(u_state, v_uv+u_tx).rg + texture(u_state, v_uv-u_tx).rg
            + texture(u_state, v_uv+vec2(u_tx.x,-u_tx.y)).rg + texture(u_state, v_uv+vec2(-u_tx.x,u_tx.y)).rg);
  float a = s.r, b = s.g, abb = a*b*b;
  float na = a + (lap.x - abb + u_f*(1.-a));
  float nb = b + (.5*lap.y + abb - (u_k+u_f)*b);
  /* .a remembers the logo shape, so growth survives when the logo hides or swaps */
  float mem = max(s.a*.99997, maskAt(v_uv));
  float m = max(mem, s.b);
  nb *= mix(.9, 1., m);
  na = mix(mix(na, 1., .1), na, m);
  o = vec4(clamp(na,0.,1.), clamp(nb,0.,1.), s.b, mem);
}`;
  const STAMP=`#version 300 es
precision highp float;
in vec2 v_uv; out vec4 o;
uniform sampler2D u_state; uniform float u_aspect; uniform int u_n; uniform vec4 u_pts[8]; uniform float u_seed; uniform float u_px;
float h21(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
void main(){
  vec4 s = texture(u_state, v_uv);
  for(int i=0;i<8;i++){
    if(i>=u_n) break;
    vec4 q = u_pts[i];
    float r = max(abs(q.z), 6.5*u_px);
    float l = length((v_uv-q.xy)*vec2(u_aspect,1.));
    float seed = smoothstep(r, r*.45, l);
    float nz = h21(floor(v_uv*vec2(u_aspect,1.)*400.)+u_seed);
    s.r = mix(s.r, .5, seed);
    s.g = max(s.g, seed*(.2+.4*nz));
    if(q.w > 0.) s.b = max(s.b, smoothstep(r*q.w, r*q.w*.75, l));
  }
  o = s;
}`;
  let gl=null,progs=null,A=null,B=null,w=0,h=0,ok=!0,lastId=``,lastDrop=``,lastBeat=0,paintOnly=!1,queue=[],cmds=[],lastPt=null,ext=null,tick=0;
  const prog=(fs)=>{const mk=(t,s)=>{const sh=gl.createShader(t);gl.shaderSource(sh,s);gl.compileShader(sh);if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));return sh};const p=gl.createProgram();gl.attachShader(p,mk(gl.VERTEX_SHADER,VS));gl.attachShader(p,mk(gl.FRAGMENT_SHADER,fs));gl.bindAttribLocation(p,0,`a_pos`);gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));const c=new Map;return{p,u:n=>{if(!c.has(n))c.set(n,gl.getUniformLocation(p,n));return c.get(n)}}};
  const tgt=(W,H)=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA32F,W,H,0,gl.RGBA,gl.FLOAT,null);for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.NEAREST],[gl.TEXTURE_MAG_FILTER,gl.NEAREST],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error(`RD framebuffer incomplete`);return{t,f}};
  const clearT=(T)=>{gl.bindFramebuffer(gl.FRAMEBUFFER,T.f);gl.viewport(0,0,w,h);gl.clearColor(1,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.clearColor(0,0,0,1)};
  const swap=()=>{const t=A;A=B;B=t};
  const stampPass=(pts)=>{const P=progs.stamp;gl.useProgram(P.p);gl.bindFramebuffer(gl.FRAMEBUFFER,B.f);gl.viewport(0,0,w,h);gl.activeTexture(gl.TEXTURE7);gl.bindTexture(gl.TEXTURE_2D,A.t);gl.uniform1i(P.u(`u_state`),7);gl.uniform1f(P.u(`u_aspect`),w/h);gl.uniform1i(P.u(`u_n`),pts.length);gl.uniform1f(P.u(`u_seed`),Math.random()*100);gl.uniform1f(P.u(`u_px`),1/h);const arr=new Float32Array(32);pts.forEach((q,i)=>arr.set(q,i*4));gl.uniform4fv(P.u(`u_pts[0]`),arr);gl.drawArrays(gl.TRIANGLES,0,3);swap()};
  const ensure=(R,scale)=>{
    if(gl!==R.gl){gl=R.gl;progs=null;A=B=null;ok=!0}
    if(!ok)return!1;
    if(!progs){try{ext=gl.getExtension(`EXT_color_buffer_float`);if(!ext)throw Error(`no float render targets`);progs={step:prog(STEP),stamp:prog(STAMP)}}catch(e){ok=!1;console.error(`[morphogen]`,e);return!1}}
    let q=1;try{q=U.value.renderScale||1}catch(e){}const W=Math.max(200,Math.min(1280,Math.round(900*q/scale))),H=Math.max(112,Math.round(W*9/16));
    if(!A||W!==w||H!==h){
      const old=A;w=W;h=H;
      try{const nA=tgt(w,h),nB=tgt(w,h);A=nA;B=nB}catch(e){ok=!1;console.error(`[morphogen]`,e);return!1}
      clearT(A);clearT(B);
      if(old){/* resample old growth into the new size */const P=progs.stamp;gl.useProgram(P.p);gl.bindFramebuffer(gl.FRAMEBUFFER,A.f);gl.viewport(0,0,w,h);gl.activeTexture(gl.TEXTURE7);gl.bindTexture(gl.TEXTURE_2D,old.t);gl.uniform1i(P.u(`u_state`),7);gl.uniform1i(P.u(`u_n`),0);gl.drawArrays(gl.TRIANGLES,0,3);gl.deleteTexture(old.t);gl.deleteFramebuffer(old.f)}
      else regrowSeeds();
    }
    return!0;
  };
  let srcCanvas=null,maskMode=1;const sc=document.createElement(`canvas`);sc.width=96;sc.height=54;const sctx=sc.getContext(`2d`,{willReadFrequently:!0});
  /* seeds placed inside the logo, closest to the center first */
  const maskPoints=()=>{
    if(!srcCanvas||maskMode===0)return null;
    try{sctx.clearRect(0,0,96,54);sctx.drawImage(srcCanvas,0,0,96,54);const d=sctx.getImageData(0,0,96,54).data,pts=[];
      for(let y=0;y<54;y++)for(let x=0;x<96;x++){const i=(y*96+x)*4,a=d[i+3]/255,l=(d[i]*.299+d[i+1]*.587+d[i+2]*.114)/255;const m=maskMode===2?a*(l<.5):maskMode===3?a*(l>.5):a;if(m>.5)pts.push([(x+.5)/96,1-(y+.5)/54])}
      return pts.length?pts:null}catch(e){return null}
  };
  let grow=-1,pts=null;
  /* regrow = a seeding front that expands from the center through the logo */
  const regrowSeeds=()=>{paintOnly=!1;pts=maskPoints();if(pts)pts.forEach(p=>p[2]=Math.hypot((p[0]-.5)*1.78,p[1]-.5));grow=0;queue.push([.5,.5,.03,0])};
  const growStep=(dt,sp)=>{
    if(grow<0)return;if(!pts&&(tick%20===0)){pts=maskPoints();if(pts)pts.forEach(p=>p[2]=Math.hypot((p[0]-.5)*1.78,p[1]-.5))}grow+=dt*(.22+.18*sp);const R=grow,R0=R-.06;
    if(pts){const ring=pts.filter(p=>p[2]<=R&&p[2]>R0);for(let i=0;i<Math.min(6,ring.length);i++){const p=ring[Math.floor(Math.random()*ring.length)];queue.push([p[0]+(Math.random()-.5)/96,p[1]+(Math.random()-.5)/54,.02,0])}if(R>1.05)grow=-1}
    else{for(let i=0;i<4;i++){const a=Math.random()*6.283,r=R0+Math.random()*.06;queue.push([.5+Math.cos(a)*r/1.78,.5+Math.sin(a)*r,.02,0])}if(R>1.05)grow=-1}
  };
  const run=(c)=>{
    if(c===`regrow`){clearT(A);clearT(B);regrowSeeds()}
    else if(c===`clear`){clearT(A);clearT(B);queue.length=0;grow=-1;paintOnly=!0}
    else if(c===`burst`){for(let i=0;i<8;i++)queue.push([.1+Math.random()*.8,.1+Math.random()*.8,.012+Math.random()*.02,0])}
  };
  const api={
    cmd(c){if(c===`randomize`){try{const v=V.value,p=v.params||{};K({paletteIndex:Math.floor(Math.random()*Un.length),params:{...p,p0:Math.floor(Math.random()*5),p1:1.3+Math.random()*2.4,p2:.35+Math.random()*.65}})}catch(e){}c=`regrow`}cmds.push(c)},
    paint(x,y,down){if(!down){lastPt=null;return}const r=.012;if(lastPt){const dx=x-lastPt[0],dy=y-lastPt[1],d=Math.hypot(dx*16/9,dy),n=Math.min(24,Math.ceil(d/(r*.6)));for(let i=1;i<=n;i++)queue.push([lastPt[0]+dx*i/n,lastPt[1]+dy*i/n,r,3.2])}else queue.push([x,y,r,3.2]);lastPt=[x,y]},
    tex(){return A?A.t:null},info(){return{w,h,tick,ok,paintOnly}},debug(){const src=srcCanvas?srcCanvas.toDataURL():null;if(!A)return{src};gl.bindFramebuffer(gl.FRAMEBUFFER,A.f);const px=new Float32Array(w*h*4);gl.readPixels(0,0,w,h,gl.RGBA,gl.FLOAT,px);const c=document.createElement(`canvas`);c.width=w;c.height=h;const x=c.getContext(`2d`),im=x.createImageData(w,h);let mx=0,sum=0,mk=0;for(let y=0;y<h;y++)for(let i=0;i<w;i++){const k=((h-1-y)*w+i)*4,j=(y*w+i)*4;im.data[k]=px[j]*255;im.data[k+1]=px[j+1]*255*3;im.data[k+2]=px[j+2]*255;im.data[k+3]=255;mx=Math.max(mx,px[j+1]);sum+=px[j+1];mk+=px[j+2]}x.putImageData(im,0,0);return{src,state:c.toDataURL(),mx,avg:sum/w/h,cw:srcCanvas&&srcCanvas.width,ch:srcCanvas&&srcCanvas.height}},
    step(R,e){
      const P=e.params||{},scale=P.p1??1;
      srcCanvas=e.content||null;maskMode=Math.round(P.p3??1);
      if(!ensure(R,scale))return;
      const fresh=lastId!==e.effect.id;lastId=e.effect.id;
      if(fresh)run(`regrow`);
      const d=e.drop||``;if(d!==lastDrop){if(d===`boom`)run(`regrow`);if(d===`build`)run(`burst`);lastDrop=d}
      while(cmds.length)run(cmds.shift());
      const n=e.audio,react=e.react??.7;
      if(!paintOnly&&n.beatPulse>.75&&lastBeat<=.75&&Math.random()<.35+react*.4)for(let i=0;i<1+(Math.random()<react*.5?1:0);i++)queue.push([.15+Math.random()*.7,.15+Math.random()*.7,.01+Math.random()*.012,0]);
      lastBeat=n.beatPulse;
      growStep(1/60*(e.speed??1),n.level);
      while(queue.length)stampPass(queue.splice(0,8));
      const pr=__MORPH_PRESETS[Math.max(0,Math.min(4,Math.round(P.p0??0)))];
      const f=pr[0]+n.beatPulse*.0025*react, k=pr[1]-n.bands[0]*.0012*react;
      const iters=Math.max(4,Math.min(40,Math.round(18*(e.speed??1)*(.7+n.level*.9)*Math.min(1,R.scale+.25))));
      const S=progs.step;gl.useProgram(S.p);gl.viewport(0,0,w,h);
      gl.activeTexture(gl.TEXTURE3);gl.bindTexture(gl.TEXTURE_2D,R.contentTex);
      gl.uniform1i(S.u(`u_content`),3);gl.uniform1i(S.u(`u_state`),7);gl.uniform2f(S.u(`u_tx`),1/w,1/h);
      gl.uniform1f(S.u(`u_f`),f);gl.uniform1f(S.u(`u_k`),k);gl.uniform1f(S.u(`u_mode`),maskMode>0&&!srcCanvas?0:maskMode);gl.uniform1f(S.u(`u_paintOnly`),paintOnly?1:0);
      gl.bindVertexArray(R.vao);
      for(let i=0;i<iters;i++){gl.bindFramebuffer(gl.FRAMEBUFFER,B.f);gl.activeTexture(gl.TEXTURE7);gl.bindTexture(gl.TEXTURE_2D,A.t);gl.drawArrays(gl.TRIANGLES,0,3);swap()}
      tick++;
    },
    buttons(Y){const b=(c,t)=>Y(`button`,{class:`chip`,onClick:()=>api.cmd(c),children:t},c);return[b(`regrow`,`↻ Regrow from center`),b(`clear`,`✎ Clear, then paint`),b(`burst`,`✦ Seed burst`),b(`randomize`,`🎲 Randomize`)]},
  };
  /* paint with finger / mouse straight on the preview or the output */
  const map=(ev)=>{const c=ev.target;if(!(c instanceof HTMLCanvasElement)||!c.classList.contains(`wall-canvas`))return null;try{if(!tr.value.rd)return null}catch(e){return null}const r=c.getBoundingClientRect(),ar=c.width/c.height;let W=r.width,H=r.height,ox=0,oy=0;if(getComputedStyle(c).objectFit===`contain`){if(W/H>ar){W=H*ar;ox=(r.width-W)/2}else{H=W/ar;oy=(r.height-H)/2}}const x=(ev.clientX-r.left-ox)/W,y=1-(ev.clientY-r.top-oy)/H;return x<0||x>1||y<0||y>1?null:[x,y]};
  let down=!1;
  addEventListener(`pointerdown`,ev=>{const p=map(ev);if(p){down=!0;api.paint(p[0],p[1],!0)}},{passive:!0});
  addEventListener(`pointermove`,ev=>{if(!down)return;const p=map(ev);p?api.paint(p[0],p[1],!0):api.paint(0,0,!1)},{passive:!0});
  for(const t of[`pointerup`,`pointercancel`])addEventListener(t,()=>{down=!1;api.paint(0,0,!1)});
  try{window.__morphogen=api}catch(e){}
  return api;
})();
/* ===== end Morphogen ===== */
