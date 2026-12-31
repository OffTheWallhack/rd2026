/* Event Car Game: grafická vrstva pre všetky mapy naraz.
   Načíta sa po three.js a pred hrou. Dá hre oblohu s oblakmi, odlesky, detail povrchov, mláky, žiaru svetiel,
   tieňovanie v kútoch a poriadne stromy. Hra ju volá cez GFX.render() namiesto renderer.render().
   Kvalita z nastavení: 0 = kreslí sa priamo, 1 = žiara a farby, 2 = navyše tieňovanie v kútoch. */
(() => {
'use strict';
const T = THREE, clamp = (v, a, b) => Math.min(b, Math.max(a, v));
let seed = 77; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, R = (a, b) => a + (b - a) * rnd();
/* spoločné hodnoty pre všetky materiály (obyčajné objekty, three ich nekopíruje) */
const U = { gSun: { x: 0, y: 1, z: 0 }, gSunC: { x: 1, y: 1, z: 1 }, gK: { x: 1, y: 0, z: 0 }, gMud: { x: .16, y: .11, z: .07, w: 0 }, gCarY: { x: 0, y: -1e4, z: 0 } };   // gK: x = detail, y = mokro, z = noc

/* ---------- 1. úprava vstavaných shaderov ---------- */
const NOISE = `
float gH(vec2 p){ p = fract(mod(p, 1024.) * vec2(.1234, .3457)); p += dot(p, p + 34.23); return fract(p.x * p.y); }
float gN(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(gH(i), gH(i+vec2(1.,0.)), f.x), mix(gH(i+vec2(0.,1.)), gH(i+1.), f.x), f.y); }
vec3 gBump(vec3 sp, vec3 n, float h){ vec3 sx = dFdx(sp), sy = dFdy(sp), r1 = cross(sy, n), r2 = cross(n, sx); float d = dot(sx, r1); vec3 g = sign(d) * (dFdx(h)*r1 + dFdy(h)*r2); return normalize(abs(d)*n - g); }
`;
for (const id of ['physical', 'lambert', 'phong', 'basic']) {
  const L = T.ShaderLib[id], lit = id !== 'basic';
  L.uniforms.gSun = { value: U.gSun }; L.uniforms.gSunC = { value: U.gSunC }; L.uniforms.gK = { value: U.gK };
  L.vertexShader = L.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vGW; varying vec3 vGO; varying vec4 vGN;')
    .replace('#include <fog_vertex>', `#include <fog_vertex>
    { vec4 g_ = vec4(transformed, 1.); vec3 s_ = vec3(length(modelMatrix[0].xyz), length(modelMatrix[1].xyz), length(modelMatrix[2].xyz)), n_ = normal;
      #ifdef USE_INSTANCING
        g_ = instanceMatrix * g_; s_ *= vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz)); n_ = mat3(instanceMatrix) * n_;
      #endif
      vGW = (modelMatrix * g_).xyz; vGO = transformed * s_; vGN = vec4(normal, normalize(mat3(modelMatrix) * n_).y); }`);
  let f = L.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vGW; varying vec3 vGO; varying vec4 vGN; uniform vec3 gSun, gSunC, gK; float gBig = .5, gFin = .5, gFd = 0., gPud = 0.;' + NOISE);
  f = f.replace('#include <fog_fragment>', `
    #ifdef USE_FOG
      #ifdef FOG_EXP2
        float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
      #else
        float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
      #endif
      float gs_ = max(dot(normalize(vGW - cameraPosition), gSun), 0.);
      gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor + gSunC * (pow(gs_, 5.) * .16 + pow(gs_, 40.) * .25), fogFactor );
    #endif`);
  if (lit) {
    f = f.replace('#include <color_fragment>', `#include <color_fragment>
    #ifndef GFX_CLEAN
    if (gK.x > .5) { vec3 a_ = abs(vGN.xyz); vec2 p_ = a_.y > a_.x && a_.y > a_.z ? vGO.xz : a_.x > a_.z ? vGO.zy : vGO.xy;
      float d_ = length(vGW - cameraPosition); gFd = 1. - smoothstep(9., 46., d_);
      gBig = gN(p_ * .21) * .55 + gN(p_ * .83 + 7.) * .45; gFin = gFd > .001 ? gN(p_ * 6.3) * .5 + gN(p_ * 21.) * .5 : .5;
      diffuseColor.rgb *= 1. + (gBig - .5) * .34 + (gFin - .5) * .3 * gFd;
      float up_ = smoothstep(.8, .96, vGN.w);
      if (gK.y > .01) { gPud = up_ * gK.y * smoothstep(.5, .6, gN(vGW.xz * .19) * .6 + gN(vGW.xz * .61 + 3.) * .4); diffuseColor.rgb *= 1. - gK.y * .34 * up_ - gPud * .3; }
    }
    #endif`);
    f = f.replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
    #ifndef GFX_CLEAN
    if (gFd > .001) normal = gBump(-vViewPosition, normal, gFin * .011 * gFd * (1. - gPud));
    #endif`);
    f = f.replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
    #ifndef GFX_CLEAN
    roughnessFactor = clamp(roughnessFactor * (.8 + .4 * gBig), .04, 1.); roughnessFactor = mix(mix(roughnessFactor, roughnessFactor * .5, gK.y * smoothstep(.8, .96, vGN.w)), .06, gPud);
    #endif`);
  }
  L.fragmentShader = f;
}

/* ---------- 2. obloha ---------- */
const SKYV = 'varying vec3 v; void main(){ v = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }';
const SKYF = `varying vec3 v; uniform vec3 top, bot, gSun, gSunC, gK; uniform float t, mulK;
float h(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float N(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h(i), h(i+vec2(1.,0.)), f.x), mix(h(i+vec2(0.,1.)), h(i+1.), f.x), f.y); }
float F(vec2 p){ float r = 0., w = .5; for (int i = 0; i < 5; i++) { r += w * N(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p + 7.; w *= .5; } return r; }
void main(){ vec3 d = normalize(v); float y = max(d.y, 0.), n = gK.z; vec3 tp = top * mix(vec3(.5, .68, .98), vec3(1.6), n);
  vec3 c = mix(bot, tp, pow(smoothstep(0., .62, y), .6)); float m = max(dot(d, gSun), 0.);
  c += gSunC * (pow(m, 1600.) * mix(16., 5., n) + pow(m, 70.) * .3 + pow(m, 7.) * .16) * mix(1., .35, n);
  vec2 u = d.xz / (d.y + .13) * 1.1 + t * .006; float f = F(u), e = smoothstep(.45, .74, f), l = clamp((f - F(u + gSun.xz * .25)) * 3.2 + .55, 0., 1.);
  float al = e * smoothstep(.012, .15, d.y) * mix(.82, .5, n); float lum = dot(bot, vec3(.33));
  vec3 hi = mix(bot, vec3(lum), .3) * mix(1.5, 1.5, n) + gSunC * mix(.12, .02, n), lo = mix(bot, tp, .5) * .72;
  c = mix(c, mix(lo, hi, l), al);
  if (n > .5 && d.y > .04) { vec2 q = d.xz / (d.y + .3) * 330.; c += step(.9986, h(floor(q))) * (.35 + .65 * h(floor(q) + 9.)) * (1. - al) * .9; }
  if (mulK < .99) c = mix(c, vec3(dot(c, vec3(.33))) * vec3(1.03, 1., .96), .62); gl_FragColor = vec4(c * mulK, 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;
let skyT = { value: 0 };
function sky(u) { return new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, fog: false, vertexShader: SKYV, fragmentShader: SKYF,
  uniforms: { top: u.top, bot: u.bot, gSun: { value: U.gSun }, gSunC: { value: U.gSunC }, gK: { value: U.gK }, t: skyT, mulK: { value: 1 } } }); }

/* ---------- 3. stromy a tráva z listových kariet (kmeň aj listy v jednej textúre) ---------- */
const cv = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); return c; };
function atlas(kind) {
  return cv(512, 256, g => {
    if (kind === 'leaf') for (let i = 0; i < 170; i++) { const a = R(0, 6.3), r = Math.sqrt(rnd()) * 106, x = 128 + Math.cos(a) * r, y = 128 + Math.sin(a) * r; g.fillStyle = `hsl(${R(72, 106)} ${R(34, 54)}% ${R(36, 63)}%)`; g.save(); g.translate(x, y); g.rotate(R(0, 6.3)); g.beginPath(); g.moveTo(-14, 0); g.quadraticCurveTo(0, -10, 14, 0); g.quadraticCurveTo(0, 10, -14, 0); g.fill(); g.restore(); }
    else {
      const mkCol = deep => kind === 'snow' ? () => deep ? `hsl(${R(158, 190)} ${R(16, 26)}% ${R(24, 42)}%)` : `hsl(213 ${R(18, 38)}% ${R(80, 97)}%)` : kind === 'neon' ? () => `hsl(${R(268, 312)} ${R(60, 95)}% ${R(38, 68)}%)` : () => `hsl(${R(90, 142)} ${R(24, 40)}% ${R(26, 50)}%)`;
      for (const deep of kind === 'snow' ? [1, 0] : [0]) { // zasnežená vetva: tmavé ihličie a na ňom súvislý sneh
      const col = mkCol(deep), T0 = kind === 'snow' && !deep ? 5.2 : 2.6;
      g.strokeStyle = '#3a2a1c'; g.lineWidth = 4; g.beginPath(); g.moveTo(0, 128); g.lineTo(240, 128); g.stroke();
      for (let k = 0; k < 8; k++) { const x0 = 8 + k * 28, L = (1 - k / 9) * 104; for (const s of [-1, 1]) for (let i = 0; i < 30; i++) { const q = i / 30, x = x0 + q * L * .6, y = 128 + s * q * L; for (const p of [-1, 1]) { g.strokeStyle = col(); g.lineWidth = T0; g.lineCap = deep ? 'butt' : 'round'; g.beginPath(); g.moveTo(x, y); g.lineTo(x + R(6, 17) * (T0 > 3 ? .7 : 1), y + p * R(5, 14) * (T0 > 3 ? .6 : 1) + s * 4); g.stroke(); } } }
      for (let i = 0; i < 74; i++) for (const p of [-1, 1]) { g.strokeStyle = col(); g.beginPath(); g.moveTo(i * 3.2, 128); g.lineTo(i * 3.2 + R(6, 15), 128 + p * R(6, 15)); g.stroke(); }
      } g.lineCap = 'butt';
    }
    g.fillStyle = '#54412f'; g.fillRect(260, 0, 252, 256); for (let i = 0; i < 420; i++) { const x = R(260, 512), y = R(0, 256); g.strokeStyle = `hsl(26 ${R(14, 28)}% ${R(12, 38)}%)`; g.lineWidth = R(1.5, 5); g.beginPath(); g.moveTo(x, y); g.lineTo(x + R(-4, 4), y + R(14, 60)); g.stroke(); }
  });
}
function quads(L) { const p = [], n = [], u = [], c = [], ix = []; for (const q of L) { const b = p.length / 3; q.p.forEach((v, i) => { p.push(...v); n.push(...q.n[i]); u.push(...q.u[i]); c.push(q.c[i], q.c[i], q.c[i]); }); ix.push(b, b + 1, b + 2, b, b + 2, b + 3); } const G = new T.BufferGeometry(); G.setAttribute('position', new T.Float32BufferAttribute(p, 3)); G.setAttribute('normal', new T.Float32BufferAttribute(n, 3)); G.setAttribute('uv', new T.Float32BufferAttribute(u, 2)); G.setAttribute('color', new T.Float32BufferAttribute(c, 3)); G.setIndex(ix); return G; }
const LU = [[.005, .02], [.49, .02], [.49, .98], [.005, .98]];
function trunkQ(L, r0, r1, h) { const N = 6; for (let i = 0; i < N; i++) { const a = i / N * 6.2832, b = (i + 1) / N * 6.2832, P = [[a, r0, -.25], [b, r0, -.25], [b, r1, h], [a, r1, h]]; L.push({ p: P.map(([t, r, y]) => [Math.cos(t) * r, y, Math.sin(t) * r]), n: P.map(([t]) => [Math.cos(t), .05, Math.sin(t)]), u: [[.53 + i / N * .44, 0], [.53 + (i + 1) / N * .44, 0], [.53 + (i + 1) / N * .44, 1], [.53 + i / N * .44, 1]], c: [.75, .75, .95, .95] }); } }
const V = (x, y, z) => new T.Vector3(x, y, z);
function leafTree(cy, r, ry, th, N) { const L = []; trunkQ(L, r * .13, r * .08, cy); for (let i = 0; i < N; i++) { const d = V(R(-1, 1), R(-1, 1), R(-1, 1)).normalize(), k = .42 + .58 * Math.cbrt(rnd()), lump = 1 + .18 * Math.sin(d.x * 5 + d.z * 4) * Math.cos(d.y * 5), o = V(d.x * k * lump, d.y * k * ry * lump, d.z * k * lump), a = V(R(-1, 1), R(-1, 1), R(-1, 1)).normalize(), b = a.clone().cross(d).normalize(), q = b.clone().cross(a).normalize(), s = (th || .37) * R(.8, 1.25);
    const P = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([x, y]) => o.clone().addScaledVector(b, x * s).addScaledVector(q, y * s)); L.push({ p: P.map(v => [v.x * r, v.y * r + cy, v.z * r]), n: P.map(v => v.clone().setY(v.y / ry + .3).normalize().toArray()), u: LU, c: P.map(v => .5 + .6 * clamp(v.length() * .72 + v.y * .28, 0, 1)) }); } return quads(L); }
function firTree(h, r, y0, W, S) { const L = []; trunkQ(L, r * .11, r * .03, h * .92); for (let k = 0; k < W; k++) { const f = k / W, y = y0 + (h - y0) * f, q = (1 - f) * r + .12; for (let i = 0; i < S; i++) { const a = i / S * 6.2832 + k * 1.31 + R(-.2, .2), l = q * R(.84, 1.18), w = l * .74, dr = -l * R(.3, .62), D = V(Math.cos(a), 0, Math.sin(a)), Z = V(-D.z, 0, D.x), P = [[0, -1], [1, -1], [1, 1], [0, 1]].map(([x, s]) => D.clone().multiplyScalar(x * l).addScaledVector(Z, s * w).setY(y + x * dr + s * .03));
      L.push({ p: P.map(v => v.toArray()), n: P.map((v, j) => D.clone().multiplyScalar(j % 3 ? .75 : .3).setY(.75).normalize().toArray()), u: LU, c: P.map((v, j) => j % 3 ? 1 : .36) }); } } return quads(L); }
/* krík alebo kus živého plota: tmavé jadro a listy po povrchu zaobleného kvádra */
function boxBush(w, h, d, N, sz) { const L = []; const q = (p, n, c) => L.push({ p, n: p.map(() => n), u: [[.6, .4], [.7, .4], [.7, .5], [.6, .5]], c: p.map(() => c) }); const a = w * .8, b = d * .8, t = h * .9; q([[-a, 0, b], [a, 0, b], [a * .9, t, b * .9], [-a * .9, t, b * .9]], [0, .2, 1], .3); q([[a, 0, -b], [-a, 0, -b], [-a * .9, t, -b * .9], [a * .9, t, -b * .9]], [0, .2, -1], .3); q([[a, 0, b], [a, 0, -b], [a * .9, t, -b * .9], [a * .9, t, b * .9]], [1, .2, 0], .3); q([[-a, 0, -b], [-a, 0, b], [-a * .9, t, b * .9], [-a * .9, t, -b * .9]], [-1, .2, 0], .3); q([[-a, t, b], [a, t, b], [a, t, -b], [-a, t, -b]], [0, 1, 0], .4);
  for (let i = 0; i < N; i++) { const u = R(-1, 1), v = R(-1, 1), f = rnd(), P0 = f < .3 ? V(u * w, h * R(.94, 1.02), v * d) : f < .65 ? V(u * w, (v * .5 + .5) * h, (rnd() < .5 ? -1 : 1) * d) : V((rnd() < .5 ? -1 : 1) * w, (v * .5 + .5) * h, u * d), n = V(P0.x / w, (P0.y / h - .35) * 1.5, P0.z / d).normalize(), e = V(R(-1, 1), R(-1, 1), R(-1, 1)).normalize(), x = e.clone().cross(n).normalize(), y = x.clone().cross(e).normalize(), s = sz * R(.8, 1.25), K = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => P0.clone().addScaledVector(x, i * s).addScaledVector(y, j * s)); L.push({ p: K.map(k => [k.x, Math.max(.02, k.y), k.z]), n: K.map(() => n.toArray()), u: LU, c: K.map(k => .5 + .5 * clamp(k.y / h, 0, 1)) }); } return quads(L); }
const M = {}, G = {};
function treeMat(kind) { return M[kind] || (M[kind] = (() => { const t = new T.CanvasTexture(atlas(kind)); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; const m = new T.MeshLambertMaterial({ map: t, alphaTest: .42, alphaToCoverage: true, side: T.DoubleSide, vertexColors: true }); m.defines = m.defines || {}; m.defines.GFX_CLEAN = ''; if (kind === 'neon') { m.emissive = new T.Color(.5, .12, .75); m.emissiveMap = t; m.emissiveIntensity = 1.5; }
  m.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\nnormal = normalize(vNormal);').replace('#include <common>', '#include <common>\nuniform vec3 gCarY;').replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
    { float d_ = distance(vGW, cameraPosition), k_ = smoothstep(2.4, 6.5, d_); if (gCarY.y > -999.) { vec3 ab_ = gCarY + vec3(0., .9, 0.) - cameraPosition; float t_ = clamp(dot(vGW - cameraPosition, ab_) / dot(ab_, ab_), 0., 1.); if (t_ < .97) k_ = min(k_, .04 + smoothstep(1.5, 3.4, distance(vGW, cameraPosition + ab_ * t_))); }
      if (k_ < 1. && fract(52.9829 * fract(dot(gl_FragCoord.xy, vec2(.06711, .00584)))) > k_) discard; }`); s.uniforms.gCarY = { value: U.gCarY };   /* konár tesne pred kamerou sa rozplynie, aby nezakryl auto; v teréne sa takto rozplynie aj strom medzi kamerou a autom */ }; m.userData.keep = true; return m; })()); }
/* rozmery zodpovedajú pôvodným stromom, aby sedeli nárazy */
const TREE = { pine: () => firTree(7, 1.9, 1.1, 10, 5), snow: () => firTree(7, 1.9, 1.1, 10, 5), neon: () => firTree(7, 1.9, 1.1, 10, 5), leaf: () => leafTree(4, 2.15, .95, 0, 52),
  hedge: () => boxBush(.72, 1.75, .66, 46, .3), hedgeFar: () => boxBush(.72, 1.75, .66, 14, .52),
  dhDwarf: () => boxBush(1.7, 1.25, 1.5, 34, .62), race: () => firTree(8.6, 2.3, 1.4, 13, 7), dhSnow: () => firTree(9.4, 2.5, 1, 6, 4), dhSpruce: () => firTree(10.4, 2.6, 1, 6, 4), dhLeaf: () => leafTree(4.6, 2.7, .95, 0, 28), road: () => leafTree(2.05, 1.05, 1.15, 0, 62),
  pineFar: () => firTree(7, 1.9, 1.1, 5, 4), snowFar: () => firTree(7, 1.9, 1.1, 5, 4), leafFar: () => leafTree(4, 2.15, .95, .62, 15) };
const treeGeo = k => G[k] || (G[k] = TREE[k]());
const grassTex = () => cv(128, 128, g => { for (let i = 0; i < 38; i++) { const x = R(14, 114), h = R(46, 124), b = R(-26, 26); g.strokeStyle = `hsl(${R(66, 100)} ${R(32, 54)}% ${R(20, 46)}%)`; g.lineWidth = R(2, 4.6); g.lineCap = 'round'; g.beginPath(); g.moveTo(64 + (x - 64) * .55, 128); g.quadraticCurveTo(x, 128 - h * .5, x + b, 128 - h); g.stroke(); } });
/* blízko pekný strom, ďalej jednoduchý; pri najnižšej kvalite iba jednoduchý */
const LOD = []; /* far môže chýbať (drobnosti sa ďalej nekreslia), lim = vlastná vzdialenosť, vždy = platí aj pri najnižšej kvalite */
function lod(near, far, lim, always) { let b = near.boundingSphere; if (near.isInstancedMesh) { near.computeBoundingSphere(); b = near.boundingSphere; } else { near.geometry.boundingSphere || near.geometry.computeBoundingSphere(); b = near.geometry.boundingSphere; } LOD.push({ near, far, c: b.center.clone(), r: b.radius, lim, a: always }); }
function lodTick(cam, q) { const p = cam.position, lim = q > 1 ? 58 : 46; for (const l of LOD) { const pa = l.near.parent; if (pa && (!pa.visible || pa.parent && !pa.parent.visible)) continue; const n = (q > 0 || l.a) && Math.hypot(p.x - l.c.x, p.z - l.c.z) - l.r * .5 < (l.lim || lim); l.near.visible = n; if (l.far) l.far.visible = !n; } }
const unlod = g => { for (let i = LOD.length - 1; i >= 0; i--) if (LOD[i].near.parent === g) LOD.splice(i, 1); };
/* zoznam [x, y, z, veľkosť, farba] -> trsy trávy */
function tufts(list, cell) { if (!M.tuft) { const t = new T.CanvasTexture(grassTex()); t.colorSpace = T.SRGBColorSpace; M.tuft = new T.MeshLambertMaterial({ map: t, alphaTest: .4, alphaToCoverage: true, side: T.DoubleSide, vertexColors: true }); M.tuft.defines = M.tuft.defines || {}; M.tuft.defines.GFX_CLEAN = ''; M.tuft.userData.keep = true; M.tuft.onBeforeCompile = treeMat('leaf').onBeforeCompile; const L = []; for (let i = 0; i < 3; i++) { const a = i * Math.PI / 3, D = V(Math.cos(a) * .5, 0, Math.sin(a) * .5), P = [D.clone().negate(), D.clone(), D.clone().setY(1), D.clone().negate().setY(1)]; L.push({ p: P.map(v => v.toArray()), n: P.map(() => [0, 1, .1]), u: [[0, 0], [1, 0], [1, 1], [0, 1]], c: [.85, .85, 1.7, 1.7] }); } G.tuft = quads(L); }
  const out = new T.Group(), m = new Map(), C = cell || 40; list.forEach(p => { const k = Math.floor(p[0] / C) + ',' + Math.floor(p[2] / C); (m.get(k) || m.set(k, []).get(k)).push(p); }); const M4 = new T.Matrix4(), Q = new T.Quaternion(), Y = V(0, 1, 0), c = new T.Color();
  m.forEach(L => { const I = new T.InstancedMesh(G.tuft, M.tuft, L.length); L.forEach((p, i) => { Q.setFromAxisAngle(Y, R(0, 3)); M4.compose(V(p[0], p[1] - .03, p[2]), Q, V(p[3] * R(1.1, 1.7), p[3], p[3] * R(1.1, 1.7))); I.setMatrixAt(i, M4); I.setColorAt(i, c.set(p[4] || 0xffffff)); }); I.receiveShadow = true; I.computeBoundingSphere(); out.add(I); }); return out; }

/* ---------- 4. vykreslenie: žiara, tieňovanie v kútoch, farby ---------- */
let ren, sc, sun, hemi, Qf = () => 1, rt = null, B = [], ao = null, quad, qs, qc, m0, mB, mAO, mC, pmrem, envS, envM, envKey = '', envRT = null, W = 0, H = 0, ok = true;
const FV = 'varying vec2 u; void main(){ u = uv; gl_Position = vec4(position.xy, 0., 1.); }';
const sm = (f, un) => new T.ShaderMaterial({ vertexShader: FV, fragmentShader: f, uniforms: un, depthTest: false, depthWrite: false });
function init(o) {
  ren = o.renderer; sc = o.scene; sun = o.sun; Qf = o.quality; hemi = sc.children.find(x => x.isHemisphereLight); ren.shadowMap.type = T.PCFSoftShadowMap;
  const gl = ren.getContext(); ok = ren.capabilities.isWebGL2 && !!(gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float'));
  qs = new T.Scene(); qc = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1); quad = new T.Mesh(new T.PlaneGeometry(2, 2)); quad.frustumCulled = false; qs.add(quad);
  m0 = sm(`varying vec2 u; uniform sampler2D a; uniform vec2 px; uniform float th; void main(){ vec3 c = vec3(0.); for (int i = 0; i < 4; i++) { vec2 o = vec2(i < 2 ? -1. : 1., (i == 0 || i == 2) ? -1. : 1.); c += min(texture2D(a, u + o * px).rgb, vec3(12.)); } c *= .25; float l = max(c.r, max(c.g, c.b)); gl_FragColor = vec4(c * smoothstep(th, th * 1.9, l), 1.); }`, { a: { value: null }, px: { value: new T.Vector2() }, th: { value: 1 } });
  mB = sm(`varying vec2 u; uniform sampler2D a; uniform vec2 d; void main(){ vec3 c = texture2D(a, u).rgb * .227; c += (texture2D(a, u + d * 1.385).rgb + texture2D(a, u - d * 1.385).rgb) * .316; c += (texture2D(a, u + d * 3.231).rgb + texture2D(a, u - d * 3.231).rgb) * .0703; gl_FragColor = vec4(c, 1.); }`, { a: { value: null }, d: { value: new T.Vector2() } });
  mAO = sm(`varying vec2 u; uniform sampler2D z; uniform vec2 px; uniform vec4 pj; uniform vec2 nf; 
    float D(vec2 p){ float d = texture2D(z, p).x * 2. - 1.; return 2. * nf.x * nf.y / (nf.y + nf.x - d * (nf.y - nf.x)); }
    vec3 P(vec2 p){ float d = D(p); return vec3((p * 2. - 1.) * pj.xy * d, -d); }
    void main(){ float d0 = D(u); if (d0 > 90.) { gl_FragColor = vec4(1.); return; } vec3 p = P(u), a = P(u + vec2(px.x, 0.)) - p, a2 = p - P(u - vec2(px.x, 0.)), b = P(u + vec2(0., px.y)) - p, b2 = p - P(u - vec2(0., px.y));
      vec3 n = normalize(cross(abs(a.z) < abs(a2.z) ? a : a2, abs(b.z) < abs(b2.z) ? b : b2)); float r = 1.15, s = r / d0 / pj.y * .5, ph = fract(52.9829 * fract(dot(gl_FragCoord.xy, vec2(.06711, .00584)))) * 6.283, o = 0.; s = min(s, .16);
      for (int i = 0; i < 10; i++) { float f = (float(i) + .5) / 10., an = ph + float(i) * 2.4; vec3 q = P(u + vec2(cos(an) * pj.y / pj.x, sin(an)) * s * sqrt(f)) - p; float l = length(q); o += max(dot(n, q) / (l + .001) - .12, 0.) * smoothstep(r * 1.6, r * .4, l); }
      gl_FragColor = vec4(vec3(mix(clamp(1. - o * .26, 0., 1.), 1., smoothstep(45., 90., d0))), 1.); }`, { z: { value: null }, px: { value: new T.Vector2() }, pj: { value: new T.Vector4() }, nf: { value: new T.Vector2() } });
  mC = sm(`varying vec2 u; uniform sampler2D a, b1, b2, b3, o; uniform vec2 px; uniform float k, ha, t, n, w; 
    void main(){ vec3 c = texture2D(a, u).rgb; if (ha > .5) { float s = 0.; for (int i = -1; i <= 1; i++) for (int j = -1; j <= 1; j++) s += texture2D(o, u + vec2(float(i), float(j)) * px * 1.4).r; s /= 9.; c *= mix(vec3(.12, .11, .15), vec3(1.), s) ; }
      c += (texture2D(b1, u).rgb * .5 + texture2D(b2, u).rgb * .35 + texture2D(b3, u).rgb * .3) * k; vec2 d = u - .5; c *= 1. - dot(d, d) * .5; c *= mix(1.06, 1.85, n);
      float l = dot(c, vec3(.25, .6, .15)); c = mix(vec3(l), c, mix(1.06, .9, n)); c = mix(c * vec3(.95, 1., 1.07), c * vec3(1.05, 1., .94), smoothstep(.03, .9, l)); gl_FragColor = vec4(c, 1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      gl_FragColor.rgb = mix(gl_FragColor.rgb, gl_FragColor.rgb * gl_FragColor.rgb * (3. - 2. * gl_FragColor.rgb), .22); gl_FragColor.rgb += (fract(sin(dot(gl_FragCoord.xy + t, vec2(12.9898, 78.233))) * 43758.5453) - .5) * .012; }`,
    { a: { value: null }, b1: { value: null }, b2: { value: null }, b3: { value: null }, o: { value: null }, px: { value: new T.Vector2() }, k: { value: .5 }, ha: { value: 0 }, t: { value: 0 }, n: { value: 0 }, w: { value: 0 } });
  pmrem = new T.PMREMGenerator(ren);
}
const pass = (m, to) => { quad.material = m; ren.setRenderTarget(to); ren.render(qs, qc); };
function size() {
  const v = ren.getDrawingBufferSize(new T.Vector2()); if (rt && v.x === W && v.y === H && rt.q === Qf()) return; W = v.x; H = v.y; free();
  const o = { type: T.HalfFloatType, minFilter: T.LinearFilter, magFilter: T.LinearFilter, depthBuffer: false, generateMipmaps: false };
  rt = new T.WebGLRenderTarget(W, H, { ...o, depthBuffer: true, samples: 4 }); rt.q = Qf(); if (rt.q > 1) { rt.depthTexture = new T.DepthTexture(W, H, T.UnsignedIntType); ao = new T.WebGLRenderTarget(W >> 1, H >> 1, { depthBuffer: false }); }
  B = [4, 8, 16].map(k => [0, 1].map(() => new T.WebGLRenderTarget(Math.max(2, W / k | 0), Math.max(2, H / k | 0), o)));
}
function free() { if (rt) { rt.depthTexture && rt.depthTexture.dispose(); rt.dispose(); rt = null; } if (ao) { ao.dispose(); ao = null; } B.flat().forEach(x => x.dispose()); B = []; }
const DAY = V(-.6, .58, -.36).normalize(), dir = V(), rx = V(), ry = V();
function light() {
  // nižšie slnko na mapách, ktoré používajú základné svetlo; tieň skáče po celých bodoch, takže sa netrasie
  dir.copy(sun.position).sub(sun.target.position); const L = dir.length(); if (Math.abs(dir.x + 18) < .01 && Math.abs(dir.z + 10) < .01) dir.copy(DAY).multiplyScalar(46); const len = Math.max(20, dir.length()); dir.normalize();
  const s = sun.shadow, tx = (s.camera.right - s.camera.left) / s.mapSize.x; rx.set(0, 1, 0).cross(dir).normalize(); ry.copy(dir).cross(rx); const t = sun.target.position, a = t.dot(rx), b = t.dot(ry); t.addScaledVector(rx, Math.round(a / tx) * tx - a).addScaledVector(ry, Math.round(b / tx) * tx - b); sun.position.copy(t).addScaledVector(dir, len); sun.target.updateMatrixWorld(); s.normalBias = .04; s.radius = 2.5;
  U.gSun.x = dir.x; U.gSun.y = dir.y; U.gSun.z = dir.z; const k = Math.min(1.2, sun.intensity / 2.4); U.gSunC.x = sun.color.r * k; U.gSunC.y = sun.color.g * k; U.gSunC.z = sun.color.b * k;
}
function env(dome) {
  const u = dome.material.uniforms, a = u.top.value, b = u.bot.value, key = [a.getHex(), b.getHex(), sun.color.getHex(), sun.intensity.toFixed(1), dir.x.toFixed(1), dir.z.toFixed(1), hemi.groundColor.getHex()].join(); if (key === envKey) return; envKey = key;
  if (!envS) { envS = new T.Scene(); envM = sky(u); envS.add(new T.Mesh(new T.SphereGeometry(100, 24, 14), envM)); const f = new T.Mesh(new T.CircleGeometry(95, 20), new T.MeshBasicMaterial({ fog: false })); f.rotation.x = -Math.PI / 2; f.position.y = -4; envS.add(f); envS.f = f; }
  envM.uniforms.mulK.value = .46; envS.f.material.color.copy(b).lerp(hemi.groundColor, .6).multiplyScalar(.42); const old = envRT; envRT = pmrem.fromScene(envS, .012, .1, 300); sc.environment = envRT.texture; if (old) old.dispose();
}
let dome = null, t0 = performance.now();
function render(scene, camera, o) {
  const q = Qf(); dome = dome || scene.children.find(x => x.isMesh && x.geometry.type === 'SphereGeometry' && x.geometry.parameters.radius === 360);
  const b = dome.material.uniforms.bot.value, night = clamp(1 - (b.r + b.g + b.b) / 3 / .12, 0, 1), wet = o && o.wet || 0; U.gK.x = q > 0 ? 1 : 0; U.gK.y += (wet - U.gK.y) * .08; if (wet === 0 && U.gK.y < .01) U.gK.y = 0; U.gK.z = night > .5 ? 1 : 0; skyT.value = (performance.now() - t0) / 1000;
  light(); env(dome); lodTick(camera, q);
  if (q === 0 || !ok) { ren.setRenderTarget(null); ren.render(scene, camera); return; }
  size(); ren.setRenderTarget(rt); ren.render(scene, camera);
  m0.uniforms.a.value = rt.texture; m0.uniforms.px.value.set(1 / W, 1 / H); m0.uniforms.th.value = night > .5 ? .62 : 1.15; pass(m0, B[0][0]);
  B.forEach((p, i) => { if (i) { mB.uniforms.a.value = B[i - 1][0].texture; mB.uniforms.d.value.set(0, 0); pass(mB, p[0]); } const w = p[0].width, h = p[0].height; mB.uniforms.a.value = p[0].texture; mB.uniforms.d.value.set(1 / w, 0); pass(mB, p[1]); mB.uniforms.a.value = p[1].texture; mB.uniforms.d.value.set(0, 1 / h); pass(mB, p[0]); });
  if (ao) { const e = camera.projectionMatrixInverse.elements; mAO.uniforms.z.value = rt.depthTexture; mAO.uniforms.px.value.set(2 / W, 2 / H); mAO.uniforms.pj.value.set(e[0], e[5], 0, 0); mAO.uniforms.nf.value.set(camera.near, camera.far); pass(mAO, ao); }
  const c = mC.uniforms; c.a.value = rt.texture; c.b1.value = B[0][0].texture; c.b2.value = B[1][0].texture; c.b3.value = B[2][0].texture; c.o.value = ao ? ao.texture : B[0][0].texture; c.ha.value = ao ? 1 : 0; c.px.value.set(2 / W, 2 / H); c.k.value = night > .5 ? .95 : .34; c.n.value = U.gK.z; c.t.value = skyT.value * 60 % 97; pass(mC, null);
}
/* povrchy: asfalt so záplatami a prasklinami, tráva z tisícov stebiel (dlaždice nadväzujú) */
const wrap = (w, h, x, y, r, f) => { for (const a of [-w, 0, w]) for (const b of [-h, 0, h]) if (x + a > -r && x + a < w + r && y + b > -r && y + b < h + r) f(x + a, y + b); };
function blots(g, w, h, n, r, col) { for (let i = 0; i < n; i++) { const x = R(0, w), y = R(0, h), q = R(r * .35, r), c = col(), a = R(.05, .2); wrap(w, h, x, y, q, (X, Y) => { const k = g.createRadialGradient(X, Y, 0, X, Y, q); k.addColorStop(0, `rgba(${c},${a})`); k.addColorStop(1, `rgba(${c},0)`); g.fillStyle = k; g.fillRect(X - q, Y - q, q * 2, q * 2); }); } }
function asphalt(g, w, h, base, cracks) { g.fillStyle = base; g.fillRect(0, 0, w, h); const n = w * h / 14; for (let i = 0; i < n; i++) { const v = R(58, 168) | 0, q = R(.8, 2.2); g.fillStyle = `rgba(${v},${v},${v},.3)`; g.fillRect(R(0, w), R(0, h), q, q); } blots(g, w, h, 26, w * .26, () => rnd() < .55 ? '26,26,28' : '176,170,160');
  for (let i = 0; i < (cracks || 0); i++) { let x = R(0, w), y = R(0, h); const a = R(0, 6.3), P = [[x, y]]; for (let j = 0; j < 22; j++) P.push([x += Math.cos(a) * w * .014 + R(-1, 1) * w * .013, y += Math.sin(a) * w * .014 + R(-1, 1) * w * .013]); const tar = i % 3 === 0; g.strokeStyle = tar ? 'rgba(26,26,28,.75)' : 'rgba(28,27,26,.7)'; g.lineWidth = tar ? w * .006 : w * .0022; g.lineJoin = 'round'; for (const ox of [-w, 0, w]) for (const oy of [-h, 0, h]) { g.beginPath(); P.forEach((p, k) => g[k ? 'lineTo' : 'moveTo'](p[0] + ox, p[1] + oy)); g.stroke(); } } }
function grass(g, w, h) { g.fillStyle = '#58682f'; g.fillRect(0, 0, w, h); blots(g, w, h, 40, w * .3, () => ['96,84,44', '52,74,28', '128,132,60'][rnd() * 3 | 0]); for (let i = 0; i < w * h / 12; i++) { const x = R(0, w), y = R(0, h), a = R(-.8, .8) - 1.57, l = R(4, 12); g.strokeStyle = `hsl(${R(62, 94)} ${R(26, 48)}% ${R(20, 47)}% / .75)`; g.lineWidth = R(.7, 1.6); g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke(); } }
/* lak na autách */
function paint(m) { const p = new T.MeshPhysicalMaterial({ map: m.map, roughness: .42, metalness: .2, clearcoat: .9, clearcoatRoughness: .1, side: m.side, envMapIntensity: 1.25 }); p.defines.GFX_CLEAN = '';
  // blato na karosérii: odspodu nahor, po fľakoch; množstvo riadi jazda v teréne
  p.onBeforeCompile = s => { s.uniforms.gMud = { value: U.gMud }; s.uniforms.gCarY = { value: U.gCarY }; s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec4 gMud; uniform vec3 gCarY; float gMd = 0.;').replace('#include <color_fragment>', `#include <color_fragment>
    if (gMud.w > .01 && distance(vGW.xz, gCarY.xz) < 5.) { vec2 p_ = abs(vGN.x) > .5 ? vGO.zy : abs(vGN.y) > .6 ? vGO.xz : vGO.xy; float n_ = gN(p_ * 3.1) * .45 + gN(p_ * 9.) * .35 + gN(p_ * 27.) * .2, y_ = vGW.y - gCarY.y; gMd = smoothstep(.42, .56, n_ + gMud.w * .75 - y_ * mix(.62, .34, gMud.w)) * min(1., gMud.w * 3.); diffuseColor.rgb = mix(diffuseColor.rgb, gMud.rgb * (.7 + n_ * .7), gMd * .94); }`)
    .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix(roughnessFactor, .9, gMd);').replace('#include <clearcoat_normal_fragment_maps>', '#include <clearcoat_normal_fragment_maps>').replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\n#ifdef USE_CLEARCOAT\nmaterial.clearcoat *= 1. - gMd;\n#endif'); };
  return p; }
/* pripraví shadery skôr, než sa začne jazdiť */
function warm(group, camera) { try { const q = Qf(); if (q > 0 && ok) { size(); ren.setRenderTarget(rt); } ren.compile(group, camera, sc); ren.setRenderTarget(null); } catch (e) {} }
const lum = () => sun ? Math.min(1, Math.pow((sun.intensity + hemi.intensity) * .52, 1.5)) : 1;
window.GFX = { lum, warm, lod, unlod, asphalt, grass, init, render, sky, treeGeo, treeMat, tufts, paint, U };
})();
