/* Zdroj pre assets/d3d.js. Zostavenie: npx esbuild assets/d3d-src.js --bundle --minify --format=esm --outfile=assets/d3d.js (treba balík three@0.170).
   3D písmeno D v histórii na titulke.
   Pravidlá, aby sa nič netriaslo:
   - scroll sem nikdy neposiela pixely, len číslo roka (go). Otočenie aj prestriekanie beží na vlastných hodinách.
   - kreslí sa iba počas zmeny. Keď sa nič nemení, nekreslí sa vôbec.
   - všetky materiály sa pripravia vopred, nie počas scrollovania.
   - zvislý pohyb prsta patrí stránke, písmeno sa otočí len pri jasnom pohybe do strany. */
import * as T from 'three'; import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

export async function start({ canvas: cv, url, seq, calm, onLost, onBack }) {
  const R = new T.WebGLRenderer({ canvas: cv, antialias: true, alpha: true });
  R.toneMapping = T.NeutralToneMapping;
  const S = new T.Scene(), C = new T.PerspectiveCamera(26, 1, .1, 40), G = new T.Group(); S.add(G);

  // štúdio: svetlo zľava hore, úzky pás sprava, červený odlesk zozadu
  {
    const E = new T.Scene(), box = (p, s, c, k) => { const m = new T.Mesh(new T.BoxGeometry(...s), new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(k) })); m.position.set(...p); m.lookAt(0, 0, 0); E.add(m); };
    E.add(new T.Mesh(new T.SphereGeometry(20, 32, 24), new T.ShaderMaterial({ side: T.BackSide, vertexShader: 'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec3 p;void main(){float h=p.y+.12;float v=h>0.?mix(.62,.16,smoothstep(0.,.35,h))+.35*smoothstep(.5,1.,h):.05;gl_FragColor=vec4(vec3(v),1.);}' })));
    box([-6, 6, 6], [5, 5, .1], '#fff8f0', 11); box([8, 2, 2.5], [1, 8, .1], '#e6f0ff', 9); box([0, 8, -5], [7, 3, .1], '#fff', 5); box([-7, -1, -4], [1, 8, .1], '#ff1a14', 8);
    const pm = new T.PMREMGenerator(R); S.environment = pm.fromScene(E, .015).texture; pm.dispose();
  }
  const key = new T.DirectionalLight('#fff6ee', 2.2); key.position.set(-4, 5, 5); S.add(key);

  const NOISE = `
float hh(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float vn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(hh(i),hh(i+vec3(1,0,0)),f.x),mix(hh(i+vec3(0,1,0)),hh(i+vec3(1,1,0)),f.x),f.y),mix(mix(hh(i+vec3(0,0,1)),hh(i+vec3(1,0,1)),f.x),mix(hh(i+vec3(0,1,1)),hh(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p){return .5*vn(p)+.25*vn(p*2.1)+.15*vn(p*4.3)+.1*vn(p*9.);}
float pore(vec3 p,float c){p+=.55*vec3(vn(p*1.9),vn(p*1.9+5.),vn(p*1.9+11.));vec3 i=floor(p),f=fract(p)-.5;float r=hh(i+3.);vec3 o=(vec3(hh(i+7.),hh(i+13.),hh(i+19.))-.5)*.4;return r>c?smoothstep(.36*r,.14*r,length(f-o)):0.;}`;
  // každý materiál vidno len v pásme uLo..uHi; hrana je zvlnená ako stekajúca farba
  const paint = (m, u, extra, glass) => {
    m.onBeforeCompile = s => {
      Object.assign(s.uniforms, u);
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vq;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvq=position;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vq;uniform float uLo,uHi;' + (extra ? NOISE : ''))
        .replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\nfloat ey=vq.y+.07*sin(vq.x*8.+1.)+.035*sin(vq.x*19.+vq.z*9.);if(ey<uLo||ey>=uHi)discard;');
      if (extra === 'beton') s.fragmentShader = s.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\nfloat n1=fb(vq*4.+9.),n2=vn(vq*70.+30.),n3=vn(vec3(vq.x*13.,vq.y*1.5,vq.z*13.)+3.),po=max(max(pore(vq*13.+40.,.95),pore(vq*27.+60.,.94)),pore(vq*50.+20.,.93)*.8);diffuseColor.rgb*=(.62+.58*n1)*(.9+.16*n2)*(.88+.2*n3)*(1.-.62*po);')
        // bubliny v betóne sú naozaj priehlbiny: podľa nich sa nakloní povrch
        .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nfloat hg=.0009*n2+.005*n1-.02*po;vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition),r1=cross(py,normal),r2=cross(normal,px);float dt=dot(px,r1);normal=normalize(abs(dt)*normal-sign(dt)*(dFdx(hg)*r1+dFdy(hg)*r2));');
      else if (extra) s.fragmentShader = s.fragmentShader.replace('#include <clearcoat_normal_fragment_maps>', `#include <clearcoat_normal_fragment_maps>
vec3 w1=vq*3.1+1.4*sin(vq.yzx*2.3+vec3(.4,1.7,2.9));vec3 rp=(sin(w1.yxz*1.7+vec3(.3,1.1,2.))+.4*sin(w1.zxy*3.7+vec3(2.,.5,1.)))*vec3(1.,1.,.2)*${extra};normal=normalize(normal+rp);
#ifdef USE_CLEARCOAT
clearcoatNormal=normalize(clearcoatNormal+rp);
#endif`);
      // sklo: svetlo, ktoré sa láme vnútri. Lúč vojde prednou stenou, ohne sa a zafarbí podľa hrúbky skla
      if (glass) s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', `vec3 vd=normalize(vViewPosition),ng=normalize(normal);float fr=pow(1.-saturate(dot(ng,vd)),2.2);
vec3 r1g=refract(-vd,ng,.625),r2g=reflect(r1g,normalize(ng*.55+vec3(.5*sin(vq.y*5.+vq.x*3.),.6*cos(vq.y*3.4-vq.x*4.),.3)));
vec3 i1=textureCubeUV(envMap,envMapRotation*inverseTransformDirection(r1g,viewMatrix),.12).rgb,i2=textureCubeUV(envMap,envMapRotation*inverseTransformDirection(r2g,viewMatrix),.05).rgb;
float th=.55+.45*vn(vq*2.6+4.);outgoingLight+=(pow(min(i1,vec3(3.)),vec3(1.7))*.9+pow(min(i2,vec3(3.4)),vec3(1.5))*.4)*pow(vec3(1.,.03,.026),vec3(.5+th*.75))*(1.-.8*fr)+vec3(.9,.10,.09)*fr*.16;
#include <opaque_fragment>`);
    };
    m.customProgramCacheKey = () => 'd' + extra + (glass ? 'g' : ''); return m;
  };
  const P = o => new T.MeshPhysicalMaterial(o);
  const KIND = {
    lak: [P({ color: '#ec0406', roughness: .34, clearcoat: 1, clearcoatRoughness: .03, envMapIntensity: .62 }), '.16', '#ffffff'],
    chrom: [P({ color: '#eeeef2', metalness: 1, roughness: .06 }), '.13', '#ff0a0a'],
    beton: [P({ color: '#b4b4b6', roughness: .95, envMapIntensity: .85 }), 'beton', '#ff0a0a'],
    sklo: [P({ color: '#1c0001', roughness: .03, clearcoat: 1, clearcoatRoughness: 0, ior: 1.6, envMapIntensity: 1.15 }), '.10', '#ffffff', 1]
  };

  const gltf = await new GLTFLoader().loadAsync(url), geo = {}; gltf.scene.updateMatrixWorld(true);
  gltf.scene.traverse(o => {
    if (!o.isMesh) return;                                   // súbor má stlačené celé čísla, tu ich rozbalím
    const a = o.geometry.attributes.position, f = new Float32Array(a.count * 3), v = new T.Vector3(), g = new T.BufferGeometry();
    for (let i = 0; i < a.count; i++) v.fromBufferAttribute(a, i).applyMatrix4(o.matrixWorld).toArray(f, i * 3);
    g.setAttribute('position', new T.BufferAttribute(f, 3)); g.setIndex(o.geometry.index); g.computeVertexNormals();
    geo[o.name.startsWith('body') ? 'body' : 'line'] = g;
  });
  const look = {};
  for (const k of new Set(seq)) {
    const [m, extra, line, glass] = KIND[k], u = { uLo: { value: -9 }, uHi: { value: 9 } }, a = new T.Group();
    a.add(new T.Mesh(geo.body, paint(m, u, extra, glass)), new T.Mesh(geo.line, paint(new T.MeshBasicMaterial({ color: line }), u, '')));
    G.add(a); look[k] = { a, u };
  }

  const last = seq.length - 1, rest = i => i % 2 ? -.16 : -.52;
  let pos = 0, v = 0, goal = 0, turn = 0, tv = 0, turnTo = 0, raf = 0, before = 0;
  function paintFrame() {
    const i = Math.min(last - 1, Math.max(0, Math.floor(pos))), x = pos - i, f = Math.max(0, Math.min(1, (x - .06) / .88)), y = 1.25 - 2.5 * f, e = x * x * (3 - 2 * x);
    for (const k in look) look[k].a.visible = false;
    const A = look[seq[i]], B = look[seq[i + 1]];
    if (f < 1) { A.a.visible = true; A.u.uLo.value = -9; A.u.uHi.value = f > 0 ? y : 9; }
    if (f > 0) { B.a.visible = true; B.u.uHi.value = 9; B.u.uLo.value = f < 1 ? y : -9; }
    G.rotation.set(.06, rest(i) + (rest(i + 1) - rest(i)) * e + turn, 0);
    R.render(S, C);
  }
  function tick(now) {
    raf = 0; const dt = Math.min(.034, (now - before) / 1000 || .016), w = 6.8, k = turnTo ? 18 : 7; before = now;
    v += (w * w * (goal - pos) - 2 * w * v) * dt; pos += v * dt;                 // tlmená pružina: nikdy neprekmitne
    tv += (k * k * (turnTo - turn) - 2 * k * tv) * dt; turn += tv * dt;
    const still = Math.abs(goal - pos) < .003 && Math.abs(v) < .03 && Math.abs(turnTo - turn) < .002 && Math.abs(tv) < .02;
    if (still) { pos = goal; v = 0; turn = turnTo; tv = 0; }
    paintFrame(); if (!still) ask();
  }
  const ask = () => { if (!raf) { raf = requestAnimationFrame(tick); } };
  const wake = () => { if (!raf) before = performance.now(); ask(); };
  function size() {
    const w = cv.clientWidth, h = cv.clientHeight; if (!w || !h) return;
    R.setPixelRatio(Math.min(devicePixelRatio, w < 400 ? 3 : 2)); R.setSize(w, h, false); C.aspect = w / h;
    C.position.set(0, .12, Math.max(4.85, 2.65 / C.aspect)); C.lookAt(0, 0, 0); C.updateProjectionMatrix(); paintFrame();
  }

  // príprava: programy sa skladajú na pozadí, potom každý materiál raz nakreslím, kým plátno ešte nevidno
  size(); for (const k in look) look[k].a.visible = true;
  await R.compileAsync(S, C);
  for (let i = 0; i < last; i++) { pos = i + .5; paintFrame(); await new Promise(r => setTimeout(r, 30)); }
  pos = goal; paintFrame();
  new ResizeObserver(size).observe(cv);

  let p0 = null, drag = false;
  cv.addEventListener('pointerdown', e => { p0 = [e.clientX, e.clientY]; drag = false; });
  cv.addEventListener('pointermove', e => {
    if (!p0) return; const x = e.clientX - p0[0], y = e.clientY - p0[1];
    if (!drag) { if (Math.abs(x) < 9 || Math.abs(x) < 1.6 * Math.abs(y)) return; drag = true; p0[0] = e.clientX; try { cv.setPointerCapture(e.pointerId); } catch (_) {} return; }
    turnTo = Math.max(-1.2, Math.min(1.2, x * .011)) || .0001; wake();
  });
  for (const n of ['pointerup', 'pointercancel']) cv.addEventListener(n, () => { p0 = null; if (drag) { drag = false; turnTo = 0; wake(); } });
  cv.addEventListener('webglcontextlost', () => onLost && onLost()); cv.addEventListener('webglcontextrestored', () => { paintFrame(); onBack && onBack(); });
  document.addEventListener('visibilitychange', () => { if (!document.hidden) paintFrame(); });

  return { go(i, now) { goal = Math.max(0, Math.min(last, i)); if (now || calm) { pos = goal; v = 0; paintFrame(); } else wake(); }, moving: () => !!raf };
}
