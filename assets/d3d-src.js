/* Zdroj pre assets/d3d.js. Zostavenie: npx esbuild assets/d3d-src.js --bundle --minify --format=esm --outfile=assets/d3d.js (treba balík three@0.170).
   3D písmeno D: scroll prestrieka jeden materiál druhým cez rezovú rovinu. */
import * as T from 'three'; import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
export function start({ canvas: cv, stage: st, url, steps, state, calm }) {
  const R = new T.WebGLRenderer({ canvas: cv, antialias: true, alpha: true });
  R.setPixelRatio(Math.min(devicePixelRatio, 2)); R.toneMapping = T.NeutralToneMapping; R.localClippingEnabled = true;
  const S = new T.Scene(), C = new T.PerspectiveCamera(26, 1, .1, 40), G = new T.Group(); S.add(G);
{const E=new T.Scene(),bx=(p,s,c,k)=>{const m=new T.Mesh(new T.BoxGeometry(...s),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(k)}));m.position.set(...p);m.lookAt(0,0,0);E.add(m)};
 const g=new T.Mesh(new T.SphereGeometry(20,32,24),new T.ShaderMaterial({side:T.BackSide,vertexShader:'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 p;void main(){float h=p.y+.12;float v=h>0.?mix(.62,.16,smoothstep(0.,.35,h))+.35*smoothstep(.5,1.,h):.05;gl_FragColor=vec4(vec3(v),1.);}'}));E.add(g);
 bx([-6,6,6],[5,5,.1],'#fff8f0',11);bx([8,2,2.5],[1,8,.1],'#e6f0ff',9);bx([0,8,-5],[7,3,.1],'#fff',5);bx([-7,-1,-4],[1,8,.1],'#ff1a14',8);
 const pm=new T.PMREMGenerator(R);S.environment=pm.fromScene(E,.015).texture}
const k=new T.DirectionalLight('#fff6ee',2.2);k.position.set(-4,5,5);S.add(k);
const noise=(m,wet=0)=>{m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vq;').replace('#include <begin_vertex>','#include <begin_vertex>\nvq=position;');
 s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
varying vec3 vq;float hh(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float vn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(hh(i),hh(i+vec3(1,0,0)),f.x),mix(hh(i+vec3(0,1,0)),hh(i+vec3(1,1,0)),f.x),f.y),mix(mix(hh(i+vec3(0,0,1)),hh(i+vec3(1,0,1)),f.x),mix(hh(i+vec3(0,1,1)),hh(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p){return .5*vn(p)+.25*vn(p*2.1)+.15*vn(p*4.3)+.1*vn(p*9.);}
float pore(vec3 p){vec3 i=floor(p),f=fract(p)-.5;float r=hh(i+3.);vec3 o=(vec3(hh(i+7.),hh(i+13.),hh(i+19.))-.5)*.35;return r>.5?smoothstep(.34*r,.2*r,length(f-o)):0.;}`)[wet?'toString':'replace']('#include <color_fragment>',`#include <color_fragment>
float n1=fb(vq*4.+9.),n2=vn(vq*70.+30.),po=max(pore(vq*9.+40.),pore(vq*19.+60.))*.6;diffuseColor.rgb*=(.62+.6*n1)*(.88+.22*n2)*(1.-po);`);if(wet)s.fragmentShader=s.fragmentShader.replace('#include <clearcoat_normal_fragment_maps>',`#include <clearcoat_normal_fragment_maps>
vec3 w1=vq*3.1+1.4*sin(vq.yzx*2.3+vec3(.4,1.7,2.9));vec3 rp=(sin(w1.yxz*1.7+vec3(.3,1.1,2.))+.4*sin(w1.zxy*3.7+vec3(2.,.5,1.)))*vec3(1.,1.,.2)*${wet};normal=normalize(normal+rp);
#ifdef USE_CLEARCOAT
clearcoatNormal=normalize(clearcoatNormal+rp);
#endif`)};m.customProgramCacheKey=()=>'n'+wet;return m};
  const P = o => new T.MeshPhysicalMaterial(o), RED = '#ec0406';
  const MAT = {
    lak: () => noise(P({ color: RED, roughness: .34, clearcoat: 1, clearcoatRoughness: .03, envMapIntensity: .62 }), '.16'),
    chrom: () => noise(P({ color: '#eeeef2', metalness: 1, roughness: .06 }), '.13'),
    beton: () => noise(P({ color: '#a9a9ac', roughness: .95, envMapIntensity: .8 })),
    sklo: () => noise(P({ color: '#a00205', roughness: .04, clearcoat: 1, clearcoatRoughness: 0, ior: 1.8, metalness: .35, envMapIntensity: 1.7, emissive: '#3a0001', emissiveIntensity: .6, transparent: true, opacity: .9 }), '.15')
  }, LINE = { lak: '#ffffff', chrom: '#ff0a0a', beton: '#ff0a0a', sklo: '#ffffff' };
  const B = steps.map(k => MAT[k]()), N = steps.map(k => new T.MeshBasicMaterial({ color: LINE[k] })), last = steps.length - 1;
  const hi = B.map(() => new T.Plane(new T.Vector3(0, -1, 0), 9)), lo = B.map(() => new T.Plane(new T.Vector3(0, 1, 0), 9)), all = [];
  let dx = 0, vx = 0, dn = null, q = 0, inView = false;
  const ask = () => { q || (q = requestAnimationFrame(draw)); };
  function size() { const w = st.clientWidth, h = st.clientHeight; if (!w) return; R.setSize(w, h, false); C.aspect = w / h; const wide = w >= 900; C.position.set(0, .15, wide ? 5.6 : 15.6); C.lookAt(0, 0, 0); C.setViewOffset(w, h, wide ? -w * .19 : w * .24, wide ? 0 : h * .206, w, h); C.updateProjectionMatrix(); ask(); }
  function draw(now) {
    q = 0; const t = state.t, i = Math.min(last - 1, Math.floor(t)), f = Math.max(0, Math.min(1, (t - i - .22) / .56)), y = 1.2 - 2.4 * f;
    all.forEach((a, j) => { a.visible = j === i ? f < 1 : j === i + 1 && f > 0; hi[j].constant = j === i && f > 0 ? y : 9; lo[j].constant = j === i + 1 && f < 1 ? -y : 9; });
    if (dn === null) { dx += vx; vx *= .93; dx *= .985; }
    G.rotation.set(.06 + (calm ? 0 : Math.sin(now / 1700) * .02), -.42 + (calm ? 0 : Math.sin(t * 1.25) * .42 + Math.sin(now / 2300) * .10) + dx, 0);
    R.render(S, C); if (inView && !calm && !document.hidden || dn !== null) ask();
  }
  cv.addEventListener('pointerdown', e => { dn = e.clientX; cv.setPointerCapture(e.pointerId); ask(); });
  cv.addEventListener('pointermove', e => { if (dn === null) return; vx = (e.clientX - dn) * .008; dx += vx; dn = e.clientX; });
  for (const n of ['pointerup', 'pointercancel']) cv.addEventListener(n, () => { dn = null; ask(); });
  document.addEventListener('visibilitychange', ask);
  return new Promise((ok, no) => new GLTFLoader().load(url, g => {
    let b, l; g.scene.traverse(o => { if (o.isMesh) o.name.startsWith('body') ? b = o : l = o; });
    B.forEach((m, i) => { for (const x of [m, N[i]]) x.clippingPlanes = [hi[i], lo[i]]; const a = new T.Group(); a.add(new T.Mesh(b.geometry, m), new T.Mesh(l.geometry, N[i])); G.add(a); all.push(a); });
    size(); new ResizeObserver(size).observe(st);
    new IntersectionObserver(e => { inView = e[0].isIntersecting; ask(); }).observe(st);
    state.draw = ask; ok();
  }, undefined, no));
}
