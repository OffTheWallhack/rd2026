/* Event Car Game: DIVOČINA. Fyzika auta v teréne, zem, skaly, voda a hlina od kolies.
   Hra si ho pripraví cez OFFROAD(h), kde h sú jej funkcie a stav. Načíta sa po gfx.js. */
window.OFFROAD = h => {
'use strict';
const T = THREE, { S, input, lerp, clamp, smooth } = h, U = GFX.U;
const mulberry = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const shiny = [];                                          // čo zrkadlí oblohu; v noci sa odraz stlmí
const V = (x, y, z) => new T.Vector3(x, y, z);

/* ---------- 1. šum a textúry zeme ---------- */
const NS = 256, SH = OFFROAD.sh || (OFFROAD.sh = {});     // textúry sú spoločné pre všetky mapy
let nTex = SH.n || null, nDat = null;
function noiseTex() {                                     // R veľké fľaky, G stredné, B jemné, A praskliny; dlaždica nadväzuje
  if (nTex) return nTex;
  const d = nDat = new Uint8Array(NS * NS * 4), rnd = mulberry(5), lat = p => { const a = new Float32Array(p * p); for (let i = 0; i < a.length; i++) a[i] = rnd(); return (u, v) => { u *= p; v *= p; const x = Math.floor(u), y = Math.floor(v), f = u - x, g = v - y, s = f * f * (3 - 2 * f), t = g * g * (3 - 2 * g), A = (i, j) => a[(j % p) * p + i % p]; return (A(x, y) * (1 - s) + A(x + 1, y) * s) * (1 - t) + (A(x, y + 1) * (1 - s) + A(x + 1, y + 1) * s) * t; }; };
  const a1 = lat(4), a2 = lat(8), a3 = lat(16), b1 = lat(16), b2 = lat(32), c1 = lat(64), c2 = lat(128), w1 = lat(6), w2 = lat(6);
  const P = []; for (let i = 0; i < 36; i++) P.push([rnd(), rnd()]);
  for (let y = 0; y < NS; y++) for (let x = 0; x < NS; x++) {
    const u = x / NS, v = y / NS, k = (y * NS + x) * 4; let m1 = 9, m2 = 9; const pu = u + (w1(u, v) - .5) * .09, pv = v + (w2(u, v) - .5) * .09;
    for (const q of P) { let dx = Math.abs(pu - q[0]), dy = Math.abs(pv - q[1]); if (dx > .5) dx = 1 - dx; if (dy > .5) dy = 1 - dy; const e = Math.sqrt(dx * dx + dy * dy); if (e < m1) { m2 = m1; m1 = e; } else if (e < m2) m2 = e; }
    d[k] = 255 * (a1(u, v) * .5 + a2(u, v) * .3 + a3(u, v) * .2); d[k + 1] = 255 * (b1(u, v) * .6 + b2(u, v) * .4); d[k + 2] = 255 * (c1(u, v) * .5 + c2(u, v) * .5); d[k + 3] = 255 * clamp((m2 - m1) * 14, 0, 1);
  }
  nTex = new T.DataTexture(d, NS, NS); nTex.wrapS = nTex.wrapT = T.RepeatWrapping; nTex.magFilter = T.LinearFilter; nTex.minFilter = T.LinearMipmapLinearFilter; nTex.generateMipmaps = true; nTex.needsUpdate = true; return SH.n = nTex;
}
const cv = (n, f) => { const c = document.createElement('canvas'); c.width = c.height = n; f(c.getContext('2d'), n); const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t; };
function stones(g, n, R, cnt, r0, r1, hue, sat, l0, l1) {   // ostré kamienky so svetlou a tmavou stranou
  for (let i = 0; i < cnt; i++) {
    const x = R() * n, y = R() * n, r = r0 + (r1 - r0) * Math.pow(R(), 2.6), k = 5 + (R() * 3 | 0), a0 = R() * 6.28, P = []; for (let j = 0; j < k; j++) { const a = a0 + j / k * 6.28 + (R() - .5) * .5, q = r * (.65 + R() * .5); P.push([Math.cos(a) * q, Math.sin(a) * q * .85]); }
    const L = l0 + R() * (l1 - l0), hu = hue + (R() - .5) * 16;
    for (const ox of [-n, 0, n]) for (const oy of [-n, 0, n]) { const X = x + ox, Y = y + oy; if (X < -r * 2 || X > n + r * 2 || Y < -r * 2 || Y > n + r * 2) continue;
      const path = (dx, dy, s) => { g.beginPath(); P.forEach((p, j) => g[j ? 'lineTo' : 'moveTo'](X + dx + p[0] * s, Y + dy + p[1] * s)); g.closePath(); g.fill(); };
      g.fillStyle = 'rgba(0,0,0,.38)'; path(r * .22, r * .26, 1.06); g.fillStyle = `hsl(${hu} ${sat}% ${L * .66}%)`; path(0, 0, 1); g.fillStyle = `hsl(${hu} ${sat}% ${L}%)`; path(-r * .13, -r * .15, .78); }
  }
}
function speck(g, n, R, cnt, cols, a) { for (let i = 0; i < cnt; i++) { g.globalAlpha = a * (.4 + R() * .6); g.fillStyle = cols[R() * cols.length | 0]; const q = .8 + R() * 2; g.fillRect(R() * n, R() * n, q, q); } g.globalAlpha = 1; }
function blot(g, n, R, cnt, rad, cols, a) { for (let i = 0; i < cnt; i++) { const x = R() * n, y = R() * n, r = rad * (.4 + R() * .6), c = cols[R() * cols.length | 0]; for (const ox of [-n, 0, n]) for (const oy of [-n, 0, n]) { const X = x + ox, Y = y + oy; if (X < -r || X > n + r || Y < -r || Y > n + r) continue; const q = g.createRadialGradient(X, Y, 0, X, Y, r); q.addColorStop(0, `rgba(${c},${a})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(X - r, Y - r, r * 2, r * 2); } } }
let tG, tD, tR;
function groundTex() {
  if (SH.g) { [tG, tD, tR] = SH.g; return; } const N = 512;
  tG = cv(N, (g, n) => { GFX.grass(g, n, n); });
  tD = cv(N, (g, n) => { const R = mulberry(11); g.fillStyle = '#7d5f41'; g.fillRect(0, 0, n, n); blot(g, n, R, 70, 90, ['66,46,28', '150,118,82', '92,66,42'], .3); speck(g, n, R, 26000, ['#4a3420', '#a98a63', '#6b4e33', '#8f7150'], .5); stones(g, n, R, 420, 1.6, 9, 30, 14, 34, 62); speck(g, n, R, 5000, ['#3a2817', '#b89a72'], .35); });
  tR = cv(N, (g, n) => { const R = mulberry(23); g.fillStyle = '#6f6860'; g.fillRect(0, 0, n, n); blot(g, n, R, 50, 90, ['60,55,50', '140,130,118', '120,104,86'], .28); speck(g, n, R, 20000, ['#4b4641', '#a39a8e', '#7c736a'], .5); stones(g, n, R, 520, 3, 15, 30, 9, 36, 56); stones(g, n, R, 1800, 1.4, 5, 30, 9, 36, 62); });
  SH.g = [tG, tD, tR];
}

/* ---------- 2. zem: výšková sieť delená na kusy, jemná okolo trate a hrubá ďalej ---------- */
const CH = 22, FN = 32, CN = 8, X0 = -132, Z0 = -118, CX = 12, CZ = 16, ST = CH / FN, NX = CX * FN + 1, NZ = CZ * FN + 1;
const HG = new Float32Array(NX * NZ).fill(NaN); let logs = [];
function hv(i, j) { i = i < 0 ? 0 : i >= NX ? NX - 1 : i; j = j < 0 ? 0 : j >= NZ ? NZ - 1 : j; const k = j * NX + i; let v = HG[k]; if (v !== v) v = HG[k] = h.offH(X0 + i * ST, Z0 + j * ST); return v; }
const HR = { h: 0, gx: 0, gz: 0 };
function hAt(x, z) {                                       // presne tá istá plocha, akú vidno (dva trojuholníky na štvorček)
  const u = (x - X0) / ST, v = (z - Z0) / ST, i = Math.floor(u), j = Math.floor(v), f = u - i, g = v - j, a = hv(i, j), b = hv(i + 1, j), c = hv(i, j + 1);
  if (f + g <= 1) { HR.gx = (b - a) / ST; HR.gz = (c - a) / ST; HR.h = a + (b - a) * f + (c - a) * g; }
  else { const d = hv(i + 1, j + 1); HR.gx = (d - c) / ST; HR.gz = (d - b) / ST; HR.h = d + (c - d) * (1 - f) + (b - d) * (1 - g); }
  for (const l of logs) { const dx = x - l.x, dz = z - l.z; if (dx * dx + dz * dz > 16) continue; const s = dx * l.s + dz * l.c, w = dx * l.c - dz * l.s; if (Math.abs(w) > l.w || Math.abs(s) > .8) continue; const e = Math.exp(-s * s / .06) * l.h, k = -2 * s / .06 * e; HR.h += e; HR.gx += k * l.s; HR.gz += k * l.c; }
  return HR;
}
const GV = `attribute vec4 aW, aX; varying vec4 vW, vX;`;
const GF = `varying vec4 vW, vX; uniform sampler2D tN, tG, tD, tR; float oR = .95, oH = 0., oF = 1.;`;
const GMAIN = `
  { vec2 p = vGN.w > .6 ? vGW.xz : vec2(vGW.x + vGW.z, vGW.y * 1.1); float dst = length(vGW - cameraPosition); oF = 1. - smoothstep(14., 46., dst);
    vec4 n1 = texture2D(tN, p * .021), n2 = texture2D(tN, p * .13 + .37), n3 = texture2D(tN, vec2(vX.w * .013, .31));
    vec3 cg = texture2D(tG, p * .29).rgb, cd = texture2D(tD, p * .23).rgb, cr = texture2D(tR, p * .19).rgb;
    float ice = max(vX.x, 0.), grn = max(-vX.x, 0.), mud = vX.y;
    float lat = vX.z + (n3.r - .5) * 2.2 + (n1.g - .5) * .5, al = abs(lat), on = smoothstep(3.7, 2.7, al) * (1. - ice);
    vec4 w = max(vW, 0.); float hg = cg.g * 1.3, hd = cd.g * 1.5, hr = cr.g * 1.2;
    w.x += on * grn * smoothstep(.5, .1, al) * smoothstep(.36, .62, n2.r) * .9;
    w *= vec4(.35 + hg, .3 + hd, .3 + hr, .75 + n2.g * .6); w = w * w * w; w /= dot(w, vec4(1.)) + 1e-5;
    float deep = clamp(-vX.y, 0., 1.); vec3 snow = mix(vec3(.74, .82, .94), vec3(.93, .96, 1.), n2.g * .55 + n1.r * .45);
    vec3 c = cg * vec3(.92, .82, .8) * w.x * (.7 + n1.g * .5) + cd * w.y * (.72 + n1.r * .6) + cr * w.z * (.75 + n1.r * .5) + snow * w.w;
    oR = .96 - .22 * w.w; oH = (hd * w.y + hr * w.z * 1.5 + hg * w.x * .6) * .028;
    float rd = abs(al - .88), rut = smoothstep(.4, .1, rd) * on * (.45 + .55 * smoothstep(.3, .6, n3.g + n1.b * .3)), side = lat > 0. ? 1. : -1.;
    float tr = smoothstep(.28, .42, abs(fract(vX.w * 2.6 + side * (al - .88) * 2.2) - .5)) * smoothstep(.27, .17, rd) * oF;
    c *= mix(vec3(1.), mix(vec3(.62, .58, .55), vec3(.72, .8, .93), w.w), rut * .85); c *= 1. - tr * rut * .3; oH += -rut * .05 - tr * rut * .016 + smoothstep(.42, .3, abs(rd - .42)) * on * .02;
    if (mud > .01) { float m = smoothstep(.18, .55, mud + (n2.r - .5) * .7 + (n1.g - .5) * .3); vec3 cm = cd * vec3(.46, .4, .34) * (.75 + n2.g * .5); float pd = smoothstep(.52, .6, n2.r * .55 + n1.r * .3 + rut * .28 + mud * .12) * m;
      c = mix(c, cm, m); c = mix(c, cm * .42, pd); oR = mix(mix(oR, .5, m), .05, pd); oH = mix(oH + n2.g * .05 * m, 0., pd); }
    if (ice > .01) { float cr1 = 1. - smoothstep(.0, .16, texture2D(tN, p * .03 + n1.rg * .02).a), cr2 = 1. - smoothstep(.0, .22, texture2D(tN, p * .09 + .2).a), fr = smoothstep(.42, .74, n1.r * .6 + n2.r * .4);
      vec3 ci = mix(vec3(.07, .21, .3), vec3(.17, .36, .46), n2.r); ci = mix(ci, vec3(.46, .59, .68), clamp(cr1 * .75 + cr2 * .3 + fr * .7, 0., 1.)); c = mix(c, ci, ice); oR = mix(oR, .13 + fr * .5 + cr1 * .2, ice); oH = mix(oH, -cr1 * .02 + fr * .012, ice); }
    c *= 1. - deep * .86; oR = mix(oR, oR * .55, gK.y * vGN.w); c *= 1. - gK.y * .28;
    diffuseColor.rgb *= c; }`;
function groundMat() {
  groundTex(); const m = new T.MeshStandardMaterial({ color: 0xffffff, roughness: 1, envMapIntensity: .9 }); m.defines.GFX_CLEAN = '';
  m.onBeforeCompile = s => { Object.assign(s.uniforms, { tN: { value: noiseTex() }, tG: { value: tG }, tD: { value: tD }, tR: { value: tR } });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + GV).replace('#include <begin_vertex>', '#include <begin_vertex>\nvW = aW; vX = aX;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + GF).replace('#include <color_fragment>', '#include <color_fragment>\n' + GMAIN)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = oR;')
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nif (oF > .01) normal = gBump(-vViewPosition, normal, oH * oF);'); };
  shiny.push([m, .9]); return m;
}
function terrain(g) {
  const mat = groundMat(), lim = [], A = [0, 0, 0, 0, 0, 0, 0, 0];
  for (let c = 0; c < CZ; c++) for (let b = 0; b < CX; b++) { let near = 1e9; for (let q = 0; q <= 4; q++) for (let r = 0; r <= 4; r++) { const ti = h.oTI(X0 + (b + q / 4) * CH, Z0 + (c + r / 4) * CH); near = Math.min(near, ti.d - ti.hw); } lim.push(near < 3); }
  const isF = (b, c) => b >= 0 && c >= 0 && b < CX && c < CZ && lim[c * CX + b], rr = FN / CN, K = 1 / rr;
  // na hranici jemného a hrubého kusu sa jemný okraj prispôsobí hrubému, aby nevznikli diery
  for (let c = 0; c < CZ; c++) for (let b = 0; b < CX; b++) if (isF(b, c)) for (const [db, dc] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) { if (isF(b + db, c + dc)) continue; const vert = db !== 0, i0 = b * FN + (db > 0 ? FN : 0), j0 = c * FN + (dc > 0 ? FN : 0); for (let q = 0; q < CN; q++) { const at = t => vert ? [i0, j0 + t] : [i0 + t, j0], p0 = at(q * rr), p1 = at((q + 1) * rr), h0 = hv(...p0), h1 = hv(...p1); for (let r = 1; r < rr; r++) { const p = at(q * rr + r); HG[p[1] * NX + p[0]] = h0 + (h1 - h0) * r * K; } } }
  // hrubé kusy mimo trate idú do jednej siete; jemný kus má aj hrubú verziu so sukňou, ktorá sa kreslí ďalej od kamery
  const wide = { p: [], n: [], w: [], x: [], i: [] }, E = FN / CN; let tris = 0;
  for (let c = 0; c < CZ; c++) for (let b = 0; b < CX; b++) {
    const fine = isF(b, c), n = fine ? FN : CN, sp = FN / n, M = n + 1, ex = fine ? CN * 4 : 0, NV = M * M + ex, pos = new Float32Array(NV * 3), nor = new Float32Array(NV * 3), w = new Float32Array(NV * 4), x4 = new Float32Array(NV * 4);
    for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) {
      const gi = b * FN + i * sp, gj = c * FN + j * sp, x = X0 + gi * ST, z = Z0 + gj * ST, k = j * M + i; pos[k * 3] = x; pos[k * 3 + 1] = hv(gi, gj) - (h.sink ? h.sink(x, z) : 0); pos[k * 3 + 2] = z;
      const q = fine ? 1 : sp, nx = hv(gi - q, gj) - hv(gi + q, gj), nz = hv(gi, gj - q) - hv(gi, gj + q), ny = 2 * ST * q, L = Math.hypot(nx, ny, nz); nor[k * 3] = nx / L; nor[k * 3 + 1] = ny / L; nor[k * 3 + 2] = nz / L;
      h.mats(x, z, A); for (let e = 0; e < 4; e++) { w[k * 4 + e] = A[e]; x4[k * 4 + e] = A[e + 4]; }
    }
    const grid = (n, sp) => { const ix = new Uint16Array(n * n * 6); let t = 0; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const a0 = j * sp * M + i * sp, d = (j + 1) * sp * M + i * sp; ix[t++] = a0; ix[t++] = d; ix[t++] = a0 + sp; ix[t++] = a0 + sp; ix[t++] = d; ix[t++] = d + sp; } return ix; };
    if (!fine) { const o = wide.p.length / 3; for (let i = 0; i < pos.length; i++) { wide.p.push(pos[i]); wide.n.push(nor[i]); } for (let i = 0; i < w.length; i++) { wide.w.push(w[i]); wide.x.push(x4[i]); } for (const v of grid(n, 1)) wide.i.push(v + o); continue; }
    // sukňa: okrajové body hrubej verzie spustené nižšie
    const ring = []; for (let i = 0; i < CN; i++) ring.push(i * E); for (let i = 0; i < CN; i++) ring.push(i * E * M + n); for (let i = CN; i > 0; i--) ring.push(n * M + i * E); for (let i = CN; i > 0; i--) ring.push(i * E * M);
    ring.forEach((k, i) => { const o = M * M + i; for (let e = 0; e < 3; e++) { pos[o * 3 + e] = pos[k * 3 + e]; nor[o * 3 + e] = nor[k * 3 + e]; } pos[o * 3 + 1] -= 1.6; for (let e = 0; e < 4; e++) { w[o * 4 + e] = w[k * 4 + e]; x4[o * 4 + e] = x4[k * 4 + e]; } });
    const lowG = [...grid(CN, E)]; ring.forEach((k, i) => { const j = (i + 1) % ring.length, a = M * M + i, d = M * M + j; lowG.push(k, ring[j], a, ring[j], d, a); });
    const mk = ix => { const geo = new T.BufferGeometry(); for (const [nm, arr, sz] of [['position', pos, 3], ['normal', nor, 3], ['aW', w, 4], ['aX', x4, 4]]) geo.setAttribute(nm, at[nm] || (at[nm] = new T.BufferAttribute(arr, sz))); geo.setIndex(new T.BufferAttribute(ix, 1)); geo.computeBoundingSphere(); const m = new T.Mesh(geo, mat); m.receiveShadow = true; m.matrixAutoUpdate = false; g.add(m); return m; }, at = {};
    const near = mk(grid(n, 1)), far = mk(new Uint16Array(lowG)); far.visible = false; GFX.lod(near, far, 40, true); tris += 2048;
  }
  const wg = new T.BufferGeometry(); wg.setAttribute('position', new T.Float32BufferAttribute(wide.p, 3)); wg.setAttribute('normal', new T.Float32BufferAttribute(wide.n, 3)); wg.setAttribute('aW', new T.Float32BufferAttribute(wide.w, 4)); wg.setAttribute('aX', new T.Float32BufferAttribute(wide.x, 4)); wg.setIndex(wide.i); const wm = new T.Mesh(wg, mat); wm.receiveShadow = false; wm.matrixAutoUpdate = false; g.add(wm);
  return tris;
}

/* ---------- 3. skaly: guľa osekaná rovinami, steny kaňonu, ľadové kryštály; všetko zliate po mapových štvorcoch ---------- */
const rockCache = {};
function rockShape(v, det) {
  const key = v + '_' + det; if (rockCache[key]) return rockCache[key];
  const R = mulberry(900 + v * 37), pl = []; for (let i = 0; i < 13; i++) { const n = V(R() * 2 - 1, R() * 1.7 - .7, R() * 2 - 1).normalize(); pl.push([n, .52 + R() * .34]); } pl.push([V(0, -1, 0), .55]);
  const g = new T.IcosahedronGeometry(1, det), p = g.attributes.position, a = V(), hs = mulberry(v + 5), jit = new Map();
  for (let i = 0; i < p.count; i++) { a.fromBufferAttribute(p, i); const kk = a.x.toFixed(3) + a.y.toFixed(3) + a.z.toFixed(3); for (let r = 0; r < 2; r++) for (const [n, d] of pl) { const e = a.dot(n) - d; if (e > 0) a.addScaledVector(n, -e * .97); } if (!jit.has(kk)) jit.set(kk, .97 + hs() * .06); a.multiplyScalar(jit.get(kk) * 1.32); p.setXYZ(i, a.x, a.y, a.z); }
  return rockCache[key] = p.array.slice();
}
const vn3 = (x, y, z) => { const f = Math.floor, s = t => t * t * (3 - 2 * t), H = (a, b, c) => { let n = Math.imul(a, 374761393) + Math.imul(b, 668265263) + Math.imul(c, 1440662683) | 0; n = Math.imul(n ^ n >>> 13, 1274126177); return ((n ^ n >>> 16) >>> 0) / 4294967296; }, a = f(x), b = f(y), c = f(z), u = s(x - a), v = s(y - b), w = s(z - c), L = (p, q, t) => p + (q - p) * t; return L(L(L(H(a, b, c), H(a + 1, b, c), u), L(H(a, b + 1, c), H(a + 1, b + 1, c), u), v), L(L(H(a, b, c + 1), H(a + 1, b, c + 1), u), L(H(a, b + 1, c + 1), H(a + 1, b + 1, c + 1), u), v), w); };
class Bake {                                                // zlieva trojuholníky do kusov po 33 m, každý sa dá zahodiť mimo obrazu
  constructor() { this.m = new Map(); }
  cell(x, z) { const k = Math.floor(x / 33) + ',' + Math.floor(z / 33); let c = this.m.get(k); if (!c) this.m.set(k, c = { p: [], n: [], c: [] }); return c; }
  tri(C, a, b, c, col) { const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2]; let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; const L = Math.hypot(nx, ny, nz); if (L < 1e-7) return; nx /= L; ny /= L; nz /= L; C.p.push(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2]); const q = col(ny, (a[1] + b[1] + c[1]) / 3, (a[0] + b[0] + c[0]) / 3, (a[2] + b[2] + c[2]) / 3); for (let i = 0; i < 3; i++) { C.n.push(nx, ny, nz); C.c.push(q[0], q[1], q[2]); } }
  done(g, mat, shadow, lim) { let t = 0; for (const c of this.m.values()) { const o = new T.BufferGeometry(); o.setAttribute('position', new T.Float32BufferAttribute(c.p, 3)); o.setAttribute('normal', new T.Float32BufferAttribute(c.n, 3)); o.setAttribute('color', new T.Float32BufferAttribute(c.c, 3)); o.computeBoundingSphere(); const m = new T.Mesh(o, mat); m.castShadow = !!shadow; m.receiveShadow = true; m.matrixAutoUpdate = false; g.add(m); if (lim) GFX.lod(m, null, lim, true); t += c.p.length / 9; } return t; }
}
const _c = new T.Color(), _m = new T.Matrix4(), _q = new T.Quaternion(), _e = new T.Euler(), _p = V(), _s = V(), _v = V();
function rockCol(base, cap, R) { _c.set(base); const r = _c.r, g = _c.g, b = _c.b; return (ny, y, x, z) => { let k = .78 + R() * .3 + (ny > .4 ? .12 : ny < -.2 ? -.18 : 0); const o = [r * k, g * k, b * k]; if (cap && ny > .5) { const t = clamp((ny - .5) * 3.4 + R() * .3, 0, 1); for (let i = 0; i < 3; i++) o[i] += (cap[i] - o[i]) * t; } return o; }; }
function rocks(g, list) {
  const B = new Bake(), I = new Bake(), P = new Bake(); let n = 0;
  for (const r of list) { n++; const R = mulberry(n * 131), rad = Math.max(r.sx, r.sz), zn = h.oZone(r.z);
    if (r.ice) { crystal(I, r, R); continue; }
    const small = rad < .5, sh = rockShape(n % 9, small ? 0 : rad > 1.1 ? 3 : 2), C = (small ? P : B).cell(r.x, r.z);
    _e.set((r.rx || 0) + (R() - .5) * .5, r.ry || 0, (r.rz || 0) + (R() - .5) * .5); _m.compose(_p.set(r.x, r.y, r.z), _q.setFromEuler(_e), _s.set(r.sx, r.sy, r.sz));
    const snowy = zn === 'D' || zn === 'E' || (zn === 'F' && R() < .5), col = rockCol(r.c, small ? null : snowy ? [.86, .91, .98] : zn === 'C' || zn === 'F' ? [.44, .4, .35] : [.24, .27, .13], R), q = []; for (let i = 0; i < sh.length; i += 3) { _v.set(sh[i], sh[i + 1], sh[i + 2]).applyMatrix4(_m); q.push([_v.x, _v.y, _v.z]); } for (let i = 0; i < q.length; i += 3) B.tri.call(B, C, q[i], q[i + 1], q[i + 2], col); }
  const mat = new T.MeshStandardMaterial({ vertexColors: true, roughness: .93 }), im = new T.MeshStandardMaterial({ vertexColors: true, roughness: .12, emissive: 0x16303c, envMapIntensity: 1.4 }); im.defines.GFX_CLEAN = ''; shiny.push([im, 1.4]);
  return B.done(g, mat, true, 92) + I.done(g, im, true, 120) + P.done(g, mat, false, 42);
}
function crystal(B, r, R) {                                 // zhluk šesťbokých ľadových ihlanov
  const C = B.cell(r.x, r.z), N = 3 + (R() * 3 | 0), H = r.sy * 1.55, y0 = r.y - r.sy * .5;
  for (let k = 0; k < N; k++) { const hh = H * (k ? .35 + R() * .4 : 1), w = r.sx * (k ? .3 + R() * .2 : .55), a = R() * 6.28, d = k ? r.sx * (.35 + R() * .4) : 0, bx = r.x + Math.cos(a) * d, bz = r.z + Math.sin(a) * d, tl = k ? .2 + R() * .35 : R() * .1, dx = Math.cos(a) * tl, dz = Math.sin(a) * tl, L = [[], []]; for (let i = 0; i < 6; i++) { const t = i / 6 * 6.283 + a, q = .8 + R() * .4; for (const [e, f, ww] of [[0, 0, 1], [1, .72, .82]]) L[e].push([bx + Math.cos(t) * w * ww * q + dx * hh * f, y0 + hh * f * (.94 + R() * .12), bz + Math.sin(t) * w * ww * q + dz * hh * f]); }
    const top = [bx + dx * hh, y0 + hh, bz + dz * hh], col = (ny, y) => { const t = clamp((y - y0) / hh, 0, 1), q = .82 + R() * .3; return [lerp(.22, .72, t) * q, lerp(.5, .9, t) * q, lerp(.66, 1, t) * q]; };
    for (let i = 0; i < 6; i++) { const j = (i + 1) % 6; B.tri(C, L[0][i], L[1][i], L[0][j], col); B.tri(C, L[0][j], L[1][i], L[1][j], col); B.tri(C, L[1][i], top, L[1][j], col); } }
}
function cliffs(g, list) {                                  // steny: kváder rozbitý na vrstvy a rebrá podľa polohy v mape, susedné tak splynú; ďalej od kamery hrubšie
  const mat = new T.MeshStandardMaterial({ vertexColors: true, roughness: .95 }), near = cliffBake(list, 1), far = cliffBake(list, 2.7);
  for (const [k, c] of near.m) { const [a, b] = [c, far.m.get(k)].map(q => { const B = new Bake(), n0 = g.children.length; B.m.set(k, q); B.done(g, mat, true); return g.children[n0]; }); b.visible = false; GFX.lod(a, b, 58, true); }
}
function cliffBake(list, rs) {
  const B = new Bake();
  for (const b of list) {
    const cs = Math.cos(b.ry), sn = Math.sin(b.ry), C = B.cell(b.x, b.z), R = mulberry((b.x * 91 + b.z * 17) | 0), pal = [[.36, .32, .28], [.43, .38, .32], [.31, .29, .28], [.47, .4, .32], [.38, .36, .34]];
    const W = (x, y, z, nx, nz) => { const X0_ = b.x + x * cs + z * sn, Z0_ = b.z - x * sn + z * cs, NXx = nx * cs + nz * sn, NZz = -nx * sn + nz * cs, Y = b.y + y, st = Math.floor((Y + vn3(X0_ * .12, 0, Z0_ * .12) * 2) / 1.35), led = (vn3(st * 3.7, X0_ * .16, Z0_ * .16) - .5) * 1.25, rib = (vn3(X0_ * .42, Y * .1, Z0_ * .42) - .5) * 1.5, fine = (vn3(X0_ * 1.3, Y * 1.1, Z0_ * 1.3) - .5) * .5, k = (led + rib + fine) * clamp(y / 1.2, .25, 1) * (b.k || 1), top = y > b.h - .01; return [X0_ + NXx * k, Y + (top ? (vn3(X0_ * .3, 7, Z0_ * .3) - .55) * 2.6 : 0), Z0_ + NZz * k]; };
    const col = (ny, y, x, z) => { const st = Math.floor((y + vn3(x * .12, 0, z * .12) * 2) / 1.35), p = pal[((st % 5) + 5) % 5], k = .74 + vn3(x * .5, y * .8, z * .5) * .42 + R() * .1 + (ny > .5 ? .12 : 0), o = [p[0] * k, p[1] * k, p[2] * k]; if (b.snow && ny > .45) return [.84, .89, .96]; return o; };
    const hx = b.w / 2, hz = b.d / 2, ny = Math.max(3, Math.round(b.h / 1.15 / rs)), nx = Math.max(1, Math.round(b.w / 1.1 / rs)), nz = Math.max(2, Math.round(b.d / 1.1 / rs));
    const face = (nu, f, back) => { for (let i = 0; i < nu; i++) for (let j = 0; j < ny; j++) { const a = f(i / nu, j / ny * b.h), c = f((i + 1) / nu, j / ny * b.h), d = f((i + 1) / nu, (j + 1) / ny * b.h), e = f(i / nu, (j + 1) / ny * b.h); if ((i + j) & 1) { B.tri(C, a, c, d, col); B.tri(C, a, d, e, col); } else { B.tri(C, a, c, e, col); B.tri(C, c, d, e, col); } } };
    const nr = (x, z) => { const q = Math.abs(x) > hx - .01 && Math.abs(z) > hz - .01 ? .7071 : 1; return [(Math.abs(x) > hx - .01 ? Math.sign(x) : 0) * q, (Math.abs(z) > hz - .01 ? Math.sign(z) : 0) * q]; }, Q = (x, y, z) => W(x, y, z, ...nr(x, z));
    face(nx, (u, y) => Q(-hx + u * b.w, y, hz)); face(nx, (u, y) => Q(hx - u * b.w, y, -hz)); face(nz, (u, y) => Q(hx, y, hz - u * b.d)); face(nz, (u, y) => Q(-hx, y, -hz + u * b.d));
    for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) { const f = (a, c) => Q(-hx + (i + a) / nx * b.w, b.h, -hz + (j + c) / nz * b.d), a = f(0, 0), c = f(0, 1), d = f(1, 1), e = f(1, 0); B.tri(C, a, c, d, col); B.tri(C, a, d, e, col); }
  }
  return B;
}

/* ---------- 4. voda: jazerá aj plytké brody, vlnky a odraz oblohy ---------- */
const uT = { value: 0 };
function water(g, list) {
  const p = [], ix = [], n = []; const push = (x, y, z) => { p.push(x, y, z); n.push(0, 1, 0); return p.length / 3 - 1; };
  for (const w of list) { const c = push(w.x, w.y, w.z); const E = []; if (w.r) for (let i = 0; i < 28; i++) { const a = i / 28 * 6.2832; E.push(push(w.x + Math.cos(a) * w.r, w.y, w.z + Math.sin(a) * w.r)); } else for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) E.push(push(w.x + a * w.hx * w.c - b * w.hz * w.s, w.y, w.z + a * w.hx * w.s + b * w.hz * w.c)); for (let i = 0; i < E.length; i++) ix.push(c, E[(i + 1) % E.length], E[i]); }
  if (!ix.length) return; const o = new T.BufferGeometry(); o.setAttribute('position', new T.Float32BufferAttribute(p, 3)); o.setAttribute('normal', new T.Float32BufferAttribute(n, 3)); o.setIndex(ix);
  const m = new T.MeshStandardMaterial({ color: 0x2c3a31, roughness: .1, metalness: .05, transparent: true, opacity: .88, side: T.DoubleSide, envMapIntensity: 1.1 }); shiny.push([m, 1.1]); m.defines.GFX_CLEAN = '';
  m.onBeforeCompile = s => { s.uniforms.tN = { value: noiseTex() }; s.uniforms.uT = uT; s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D tN; uniform float uT;')
    .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n{ vec2 q = vGW.xz; vec4 a = texture2D(tN, q * .11 + uT * vec2(.012, .017)), b = texture2D(tN, q * .23 - uT * vec2(.021, .009)); vec3 wn = normalize(vec3((a.g + b.g - 1.) * .16, 1., (a.r + b.r - 1.) * .16)); normal = normalize((viewMatrix * vec4(wn, 0.)).xyz); }'); };
  const M = new T.Mesh(o, m); M.renderOrder = 1; M.receiveShadow = true; g.add(M);
}

/* ---------- 5. hlina, prach, sneh a voda od kolies ---------- */
const PN = 340, parts = []; let pI = 0, pMesh = null, pA = null;
const LOOK = {   // farba prachu, sila prachu, farba hrudiek, počet hrudiek, farba stopy a jej sila
  0: { d: [.6, .52, .42], k: .1, c: null, n: 0, t: [.12, .09, .06], a: .22 }, 1: { d: [.56, .45, .32], k: .36, c: [.2, .135, .08], n: .8, t: [.13, .09, .05], a: .5 }, 2: { d: [.93, .96, 1], k: .5, c: [.86, .91, .98], n: .8, t: [.5, .58, .72], a: .5 },
  3: { d: [.95, .97, 1], k: .8, c: [.93, .96, 1], n: 1.6, t: [.46, .55, .7], a: .72 }, 4: { d: [.94, .98, 1], k: .2, c: [.8, .92, 1], n: .5, t: [.92, .97, 1], a: .34 }, 5: { d: [.2, .14, .09], k: .2, c: [.105, .07, .042], n: 2.6, t: [.06, .042, .026], a: .85 },
  6: { d: [.6, .54, .47], k: .4, c: [.36, .33, .3], n: .7, t: [.2, .175, .15], a: .36 }, 7: { d: [.6, .66, .68], k: .3, c: [.58, .67, .71], n: 2.4, t: [.1, .08, .06], a: 0 } };
function fxInit() {
  if (pMesh) return; const geo = new T.InstancedBufferGeometry(); geo.setAttribute('position', new T.Float32BufferAttribute([-.5, -.5, 0, .5, -.5, 0, .5, .5, 0, -.5, .5, 0], 3)); geo.setIndex([0, 1, 2, 0, 2, 3]);
  pA = { o: new T.InstancedBufferAttribute(new Float32Array(PN * 4), 4), c: new T.InstancedBufferAttribute(new Float32Array(PN * 4), 4), r: new T.InstancedBufferAttribute(new Float32Array(PN * 4), 4) }; for (const k in pA) { pA[k].setUsage(T.DynamicDrawUsage); geo.setAttribute('i' + k.toUpperCase(), pA[k]); } geo.instanceCount = PN;
  const mat = new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { tN: { value: noiseTex() }, uL: { value: 1 } },
    vertexShader: 'attribute vec4 iO, iC, iR; varying vec4 vC; varying vec3 vR; varying vec2 vU; void main(){ vC = iC; vR = iR.yzw; vU = position.xy + .5; vec4 m = modelViewMatrix * vec4(iO.xyz, 1.); float c = cos(iR.x), s = sin(iR.x); vec2 q = vec2(position.x, position.y * iR.w); m.xy += mat2(c, s, -s, c) * q * iO.w; vC.a *= vR.x > .5 ? smoothstep(1.2, 4., -m.z) : smoothstep(3., 10., -m.z); gl_Position = projectionMatrix * m; }',
    fragmentShader: 'uniform sampler2D tN; uniform float uL; varying vec4 vC; varying vec3 vR; varying vec2 vU; void main(){ vec2 u = vU - .5; float d = length(u) * 2., n = texture2D(tN, vU * .22 + vR.y).r * .6 + texture2D(tN, vU * .5 + vR.y).g * .4, a = vR.x > .5 ? smoothstep(.95, .8, d + (n - .5) * 1.1) : pow(max(0., 1. - d), 1.1) * smoothstep(.2, .75, n + (1. - d) * .35) * 1.3; a *= vC.a; if (a < .01) discard; float sh = .82 + (vU.y - .5) * .4 + (n - .5) * .3; gl_FragColor = vec4(vC.rgb * sh * uL, a); #include <tonemapping_fragment>\n#include <colorspace_fragment>\n}'.replace('a); #include', 'a);\n#include') });
  pMesh = new T.Mesh(geo, mat); pMesh.frustumCulled = false; pMesh.renderOrder = 4; h.scene.add(pMesh);
  for (let i = 0; i < PN; i++) parts.push({ l: 1, m: 1, x: 0, y: -99, z: 0, vx: 0, vy: 0, vz: 0, s: 0, g: 0, r: 0, w: 0, t: 0, a: 0, c: [1, 1, 1], sq: 1 });
}
function emit(t, x, y, z, vx, vy, vz, s, gr, life, a, c, sq) { const p = parts[pI]; pI = (pI + 1) % PN; p.t = t; p.x = x; p.y = y; p.z = z; p.vx = vx; p.vy = vy; p.vz = vz; p.s = s; p.g = gr; p.l = 0; p.m = life; p.a = a; p.c = c; p.r = Math.random() * 6.28; p.w = (Math.random() - .5) * (t ? 12 : 1.4); p.sq = sq || 1; p.o = Math.random(); }
function fxTick(dt) {
  if (!pMesh) return; let live = 0; pMesh.material.uniforms.uL.value = .06 + .94 * GFX.lum() * GFX.lum();
  for (let i = 0; i < PN; i++) { const p = parts[i], k = i * 4; if (p.l >= p.m) { pA.o.array[k + 3] = 0; pA.c.array[k + 3] = 0; continue; } live++; p.l += dt; const t = p.l / p.m;
    if (p.t) { p.vy -= 11 * dt; } else { const f = Math.exp(-dt * 2.6); p.vx *= f; p.vz *= f; p.vy = p.vy * f + .15 * dt; } p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; p.r += p.w * dt; if (p.t && p.vy < 0 && p.y < hAt(p.x, p.z).h) p.l = p.m;
    pA.o.array[k] = p.x; pA.o.array[k + 1] = p.y; pA.o.array[k + 2] = p.z; pA.o.array[k + 3] = p.s + p.g * Math.sqrt(t); pA.c.array[k] = p.c[0]; pA.c.array[k + 1] = p.c[1]; pA.c.array[k + 2] = p.c[2]; pA.c.array[k + 3] = p.a * (p.t ? Math.min(1, (1 - t) * 5) : Math.min(1, t * 9) * (1 - t) * (1 - t * .3)); pA.r.array[k] = p.r; pA.r.array[k + 1] = p.t; pA.r.array[k + 2] = p.o; pA.r.array[k + 3] = p.sq; }
  pMesh.visible = live > 0; if (live) { pA.o.needsUpdate = true; pA.c.needsUpdate = true; pA.r.needsUpdate = true; }
}
/* stopy kolies: pásiky položené na teréne */
const TN = 1000; let tMesh = null, tI = 0, tDirty = false; const tPrev = [null, null];
function trackInit() { if (tMesh) return; const g = new T.BufferGeometry(), nn = new Float32Array(TN * 12), ix = new Uint16Array(TN * 6); for (let i = 0; i < TN * 4; i++) nn[i * 3 + 1] = 1; for (let i = 0; i < TN; i++) ix.set([0, 1, 2, 2, 1, 3].map(v => v + i * 4), i * 6); g.setAttribute('position', new T.BufferAttribute(new Float32Array(TN * 12), 3).setUsage(T.DynamicDrawUsage)); g.setAttribute('color', new T.BufferAttribute(new Float32Array(TN * 16), 4).setUsage(T.DynamicDrawUsage)); g.setAttribute('normal', new T.BufferAttribute(nn, 3)); g.setIndex(new T.BufferAttribute(ix, 1));
  const m = new T.MeshLambertMaterial({ vertexColors: true, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 }); m.defines = m.defines || {}; m.defines.GFX_CLEAN = ''; tMesh = new T.Mesh(g, m); tMesh.frustumCulled = false; tMesh.receiveShadow = true; tMesh.renderOrder = 1; h.scene.add(tMesh); }
function track(i, x, z, lx, lz, wd, col, a) {               // koliesko i je na mieste x, z; (lx, lz) mieri doľava od auta
  const q = tPrev[i]; if (!q) { tPrev[i] = { x, z, ax: x + lx * wd, az: z + lz * wd, bx: x - lx * wd, bz: z - lz * wd, a }; return; }
  const dx = x - q.x, dz = z - q.z, L = Math.hypot(dx, dz); if (L < .34) return; if (L > 3) { tPrev[i] = null; return; }
  const px = dz / L, pz = -dx / L, ax = x + px * wd, az = z + pz * wd, bx = x - px * wd, bz = z - pz * wd, P = tMesh.geometry.attributes.position.array, C = tMesh.geometry.attributes.color.array, k = tI * 12, c = tI * 16;
  [[q.ax, q.az, q.a], [q.bx, q.bz, q.a], [ax, az, a], [bx, bz, a]].forEach(([X, Z, A], j) => { P[k + j * 3] = X; P[k + j * 3 + 1] = hAt(X, Z).h + .022; P[k + j * 3 + 2] = Z; C[c + j * 4] = col[0]; C[c + j * 4 + 1] = col[1]; C[c + j * 4 + 2] = col[2]; C[c + j * 4 + 3] = A; });
  tI = (tI + 1) % TN; tDirty = true; tPrev[i] = { x, z, ax, az, bx, bz, a };
}
function clear() { if (tMesh) { tMesh.geometry.attributes.color.array.fill(0); tMesh.geometry.attributes.color.needsUpdate = true; } for (const p of parts) p.l = p.m; tPrev[0] = tPrev[1] = null; O.dirt = 0; U.gMud.w = 0; }

/* ---------- 6. fyzika: štyri kolesá na pružinách, pneumatiky so šmykom, povrchy ---------- */
const G = 13, C0 = .15, KS = G / 4 / C0, DB = 2.1, DRB = 3.2, HC = .62;
const SF = [ // grip, ostrosť, odpor stály, odpor s rýchlosťou, ťah
  { m: .98, b: 9, d: .1, v: .0, e: 1 }, { m: .82, b: 6.2, d: .35, v: .012, e: 1 }, { m: .56, b: 5.4, d: .3, v: .03, e: .9 }, { m: .5, b: 4.4, d: .9, v: .2, e: .85 }, { m: .33, b: 5.4, d: .04, v: .0, e: .8 }, { m: .5, b: 3.8, d: 1.1, v: .17, e: .95 }, { m: .84, b: 6.8, d: .25, v: .012, e: 1 }, { m: .55, b: 4, d: 1.6, v: .22, e: .9 } ];
const TUNE = { sugga: { a: 6.4, p: 84, top: 17.5, st: .72 }, mini: { a: 6.4, p: 78, top: 18, st: .74 }, truck: { a: 4.8, p: 62, top: 15, st: .62 }, unimog: { a: 6, p: 66, top: 14.5, st: .66 }, jeep: { a: 6.6, p: 88, top: 18, st: .7 }, xbow: { a: 7.4, p: 100, top: 20, st: .62 }, buggy: { a: 7.4, p: 88, top: 18.5, st: .76 }, gt: { a: 7, p: 96, top: 19, st: .6 }, f1: { a: 7.4, p: 104, top: 20, st: .55 }, zubor: { a: 5.2, p: 78, top: 16, st: .64 } };
const O = { on: false, vy: 0, pit: 0, pR: 0, rol: 0, rR: 0, st: 0, air: 0, cy: 0, lx: 1e9, lz: 0, dirt: 0, slip: 0, spin: 0, thr: 0, land: 0, wh: [0, 1, 2, 3].map(() => ({ x: 0, z: 0, y0: 0, wx: 0, wz: 0, hh: 0, gx: 0, gz: 0, on: false, sid: 1, c: 0, n: 0, sl: 0, sp: 0, wet: 0, dy: 0 })) };
let mdl = null, wb = 2.9, tnK = null, tnV = null;
function tuneOf(k) { if (tnK === k) return tnV; const t = TUNE[k] || TUNE.sugga, q = h.tune || {}; tnK = k; return tnV = { a: t.a * (q.a || 1), p: t.p * (q.a || 1), top: t.top * (q.top || 1), st: t.st * (q.st || 1) }; }
function setup() {
  const m = h.model; if (mdl === m) return; mdl = m; const W = m.wheels; if (W.length < 4) { [[.8, 1.45], [-.8, 1.45], [.8, -1.45], [-.8, -1.45]].forEach((q, i) => { O.wh[i].x = q[0]; O.wh[i].z = q[1]; O.wh[i].fr = i < 2; O.wh[i].pv = null; O.wh[i].k = 1; }); wb = 2.9; return; }
  let a = 0, b = 0; for (let i = 0; i < 4; i++) { const p = W[i].pivot.position, w = O.wh[i]; w.x = p.x; w.z = p.z; w.fr = !!W[i].front; w.pv = W[i].pivot; if (w.y0b === undefined || w.pvo !== W[i].pivot) { w.y0b = p.y; w.pvo = W[i].pivot; } if (w.fr) a += p.z / 2; else b += p.z / 2; } wb = Math.max(1.8, a - b); for (const w of O.wh) w.k = clamp(w.fr ? -2 * b / wb : 2 * a / wb, .5, 1.5);
}
function reset() { setup(); const f = [Math.sin(S.th), Math.cos(S.th)]; let y = 0; const q = []; for (const w of O.wh) { const X = S.x + f[0] * w.z + f[1] * w.x, Z = S.z + f[1] * w.z - f[0] * w.x; q.push(hAt(X, Z).h); y += q[q.length - 1] / 4; w.sid = h.sid(X, Z); }
  S.gy = y; O.vy = 0; O.pR = O.rR = 0; const fr = O.wh.map((w, i) => w.fr ? q[i] : 0).reduce((a, b) => a + b, 0) / 2, re = O.wh.map((w, i) => w.fr ? 0 : q[i]).reduce((a, b) => a + b, 0) / 2, l = O.wh.map((w, i) => w.x > 0 ? q[i] : 0).reduce((a, b) => a + b, 0) / 2, r = O.wh.map((w, i) => w.x > 0 ? 0 : q[i]).reduce((a, b) => a + b, 0) / 2;
  O.pit = Math.atan((fr - re) / wb); O.rol = Math.atan((l - r) / 1.6); O.st = 0; O.air = 0; O.slip = 0; O.thr = 0; O.cy = S.gy; O.lx = S.x; O.lz = S.z; tPrev[0] = tPrev[1] = null; S.air = false; S.vy = 0; }
function step(dt) {
  if (mdl !== h.model || Math.hypot(S.x - O.lx, S.z - O.lz) > 2.5 || !O.on) { O.on = true; reset(); }
  const P = h.P, tn = tuneOf(h.carKey), fx = Math.sin(S.th), fz = Math.cos(S.th), lx = fz, lz = -fx;
  let vF = S.vx * fx + S.vz * fz, vL = S.vx * lx + S.vz * lz; const v = Math.hypot(S.vx, S.vz), wg = h.WX.grip, gm = !!input.gm;
  // plyn, spiatočka, brzda
  O.thr += (input.gas - O.thr) * (1 - Math.exp(-dt * (input.gas > O.thr ? 7 : 12))); S.thr = O.thr;
  let rev = gm ? (input.rev || 0) : 0, brk = input.brake; if (!gm && brk > .01 && vF < .6) { rev = brk; brk = 0; }
  // volant: pri pomalom veľký rejd, pri rýchlom menší; v šmyku si predné kolesá samy držia smer jazdy
  O.st += (input.steer - O.st) * (1 - Math.exp(-dt * 12)); S.steer = O.st;
  const dM = lerp(tn.st, tn.st * .46, smooth(3, 17, v)), a0 = wb / 2, bF = vF > 2 ? Math.atan2(vL + S.w * a0, vF) : 0, bR = v > 1.5 ? Math.atan2(vL - S.w * a0, Math.abs(vF)) : 0, beta = v > 1.5 ? Math.atan2(vL, Math.abs(vF)) : 0;
  const dl = clamp(O.st * dM + (Math.abs(bF) > .05 ? clamp(bF - Math.sign(bF) * .05, -.55, .55) * .8 : 0), -.95, .95); O.dl = dl;
  // sily
  let ax = 0, az = 0, ay = -G, aP = 0, aR = 0, aW = 0, nOn = 0, mu = 0, drag = 0, dv = 0, eng = 0; const sp = Math.sin(O.pit), sr = Math.sin(O.rol);
  for (const w of O.wh) { w.wx = S.x + fx * w.z + lx * w.x; w.wz = S.z + fz * w.z + lz * w.x; const q = hAt(w.wx, w.wz); w.hh = q.h; w.gx = clamp(q.gx, -1.6, 1.6); w.gz = clamp(q.gz, -1.6, 1.6);
    w.vx = S.vx + S.w * (w.wz - S.z); w.vz = S.vz - S.w * (w.wx - S.x); w.c = C0 + w.hh - (S.gy + w.z * sp + w.x * sr); w.on = w.c > 0; w.n = 0;
    if (w.on) { const cd = clamp(w.gx * w.vx + w.gz * w.vz, -9, 9) - (O.vy + w.z * O.pR + w.x * O.rR), c = Math.min(w.c, .55); w.n = clamp(KS * w.k * c + (cd > 0 ? DB : DRB) * cd + (c > .33 ? KS * 7 * (c - .33) : 0), 0, G * 1.9); w.cd = cd; nOn++; const q = SF[w.sid]; mu += q.m * w.n; drag += q.d * .25; dv += q.v * .25; eng += q.e * .25; } }
  let Fx = 0, Fl = 0, slip = 0, spin = 0, scr = 0; const nT = O.wh.reduce((s, w) => s + w.n, 0) || 1, gas = O.thr > .01 && vF > -.5, E = gas ? O.thr * Math.min(tn.a, tn.p / Math.max(v, 4)) * (1 - Math.pow(clamp(vF / tn.top, 0, 1), 4)) * eng * (1 + .35 * clamp(O.pit * 4, 0, 1)) : O.thr > .01 ? 7 : 0, RV = rev > .01 ? (vF > .5 ? 6 : 3.4 * clamp(1 + vF / 5, 0, 1)) * rev : 0;
  for (const w of O.wh) { if (w.n <= 0) { w.sl = 0; w.sp = 0; continue; }
    const sf = SF[w.sid], lo = 1 - sf.m, m = sf.m * wg * (w.fr ? 1.05 : 1 - O.thr * Math.min(1, Math.abs(O.st) * 1.4) * (.08 + lo * .32)) * (input.hb && !w.fr ? .8 : 1), d = w.fr ? dl : 0, th = S.th + d, wx = Math.sin(th), wz = Math.cos(th), vl = w.vx * wx + w.vz * wz, vs = w.vx * wz - w.vz * wx, cap = m * w.n, sh = w.fr ? .21 : .29;
    let al = Math.atan2(vs, Math.max(Math.abs(vl), 2.4)), fy = -cap * Math.sin(1.5 * Math.atan(sf.b * al)), f = 0;
    const loc = input.hb && !w.fr; if (loc) { const k = Math.max(v, .6); f = -cap * .75 * vl / k; fy = -cap * .5 * vs / k; } else { f += (E - RV) * sh; if (brk > .01) f -= clamp(vl * 14, -1, 1) * 9.5 * brk * w.n / nT * (.55 + .45 * sf.m); else if (!gas && RV < .01) f -= clamp(vl * 2, -1, 1) * (1.2 + .05 * v) * .25; }
    const k = Math.hypot(f, fy) / (cap + 1e-4); w.sp = Math.abs(f) > cap * .8 && (gas || RV) ? clamp(Math.abs(f) / cap - .6, 0, 1) : 0; if (k > 1) { f /= k; fy /= k; }
    w.sl = Math.abs(vs) * (loc ? 1.2 : 1) + (loc ? Math.abs(vl) * .5 : 0) + w.sp * 3; slip = Math.max(slip, Math.abs(vs)); spin = Math.max(spin, w.sp);
    const X = wx * f + wz * fy, Z = wz * f - wx * fy; scr += (wz * fy * S.vx - wx * fy * S.vz); ax += X - w.n * w.gx; az += Z - w.n * w.gz; ay += w.n; aP += w.n * w.z; aR += w.n * w.x; const rx = w.wx - S.x, rz = w.wz - S.z; aW += (rz * X - rx * Z) / 1.75; Fx += X * fx + Z * fz; Fl += X * lx + Z * lz; }
  mu = nOn ? mu / nT : 0; aP = (aP + Fx * HC * .55) / 1.75 - O.pR * .35; aR = (aR + Fl * HC) / .62 - O.rR * .5;
  if (nOn) { const k = (drag + dv * v + .006 * v * v) * (v > .2 ? 1 / v : 5) * nOn / 4; ax -= S.vx * k; az -= S.vz * k;
    // pomoc vodičovi: auto sa natočí tam, kam ukazuješ, a v šmyku sa nepretočí
    if (scr < 0 && v > 2 && brk < .1 && !input.hb) { const k = -scr / (v * v) * .55 * (.35 + .65 * O.thr); ax += S.vx * k; az += S.vz * k; }   // pod plynom zákruta neubije rýchlosť
    const wM = clamp(mu * wg * G * (1.3 + .35 * O.thr) / Math.max(v, 3), .35, 2.3), wT = clamp(vF * Math.tan(O.st * dM) / wb, -wM, wM), kY = (input.hb ? 1.2 : 3.6) * nOn / 4, over = Math.abs(beta) - (input.hb ? .85 : .5);
    aW += (wT - S.w) * kY; if (input.hb && v > 3) aW += O.st * 3.4; if (over > 0 && v > 3 && S.w * beta < 0) aW -= S.w * clamp(over * 14, 0, 9); }
  else { const pT = Math.atan2(O.vy, Math.max(4, v)) * .55; aP += (pT - O.pit) * 9 - O.pR * 3; aR += -O.rol * 9 - O.rR * 3; aW -= S.w * .6; }
  // pohyb
  S.vx += ax * dt; S.vz += az * dt; S.w = clamp(S.w + aW * dt, -3, 3); O.vy += ay * dt; O.pR += clamp(aP, -60, 60) * dt; O.rR += clamp(aR, -90, 90) * dt;
  O.pR = clamp(O.pR, -3.2, 3.2); O.rR = clamp(O.rR, -3.2, 3.2); S.x += S.vx * dt; S.z += S.vz * dt; S.th += S.w * dt; S.gy += O.vy * dt; O.pit = clamp(O.pit + O.pR * dt, -.75, .75); O.rol = clamp(O.rol + O.rR * dt, -.6, .6);
  if ((brk > .3 || input.hb) && v < .45 && O.thr < .05 && rev < .05 && nOn > 2) { S.vx = S.vz = 0; S.w = 0; }
  // brucho na zemi
  const q = hAt(S.x, S.z), by = q.h - .3; if (S.gy < by) { const vn = O.vy - (q.gx * S.vx + q.gz * S.vz); S.gy = by; if (vn < 0) { O.vy -= vn; O.land = Math.max(O.land, -vn); S.vx *= .985; S.vz *= .985; } }
  // vzduch a dopad
  if (!nOn) { O.air += dt; O.vyA = O.vy; } else { if (O.air > .16) { const n = -((O.vyA || 0) - (q.gx * S.vx + q.gz * S.vz)); O.land = Math.max(O.land, n); O.landA = O.air; } O.air = 0; }
  S.air = !nOn; S.vy = O.vy; vF = S.vx * Math.sin(S.th) + S.vz * Math.cos(S.th); S.vF = vF; S.speed = Math.hypot(S.vx, S.vz); S.slip = beta; S.drifting = Math.abs(beta) > .17 && v > 4 && nOn > 1; O.slip = slip; O.spin = spin; S.roll = 0; S.rolled = 0;
  S.tilt = 0; S.pitch = clamp(-(Fx) * .004, -.03, .03); O.lx = S.x; O.lz = S.z;
}
/* raz za snímku: povrch pod kolesami, čiastočky, stopy, zablatenie */
let acc = 0;
function frame(dt, quiet) {
  uT.value += dt; { const l = GFX.lum(), k = l * l * .92 + .08; for (const [m, e] of shiny) m.envMapIntensity = e * k; }
  if (!O.on) { fxTick(dt); return; }
  const fx = Math.sin(S.th), fz = Math.cos(S.th), lx = fz, lz = -fx, v = S.speed; let wet = 0;
  for (let i = 0; i < 4; i++) { const w = O.wh[i], old = w.sid; w.sid = h.sid(w.wx, w.wz); const L = LOOK[w.sid], on = w.on && w.n > .3;
    if (on && w.sid === 7 && old !== 7 && v > 4 && !quiet) splash(w, v);
    if (w.sid === 5) wet += .25; else if (w.sid === 7) wet -= .6; else if (w.sid === 1) wet += .015; else if (w.sid === 3) wet += .1;
    if (!w.fr) { const j = w.x > 0 ? 0 : 1; if (on && L.a > 0) track(j, w.wx, w.wz, lx, lz, .13 + clamp(w.sl * .02, 0, .1), L.t, L.a * clamp(.5 + w.sl * .14 + (w.sid === 5 || w.sid === 3 ? .4 : 0), 0, 1)); else tPrev[j] = null; }
    if (!on || quiet || v < 1.2 && w.sp < .1) continue;
    const act = clamp((w.sl - .7) / 5, 0, 1.2) + w.sp * .5 + clamp((v - 4) / 22, 0, .5), back = -fx, bz = -fz, sg = Math.sign(w.x), hy = w.hh + .1;
    const dst = clamp((w.sl - .7) / 5, 0, 1.2) + w.sp * .5 + clamp((v - 5) / 40, 0, .2);          // pri obyčajnej jazde len ľahký závoj, poriadne sa práši až v šmyku
    if (L.k && Math.random() < dst * dt * 34) { const s = .5 + Math.random() * .4; emit(0, w.wx + back * .4, hy + .1, w.wz + bz * .4, S.vx * .32 + lx * sg * .7 + (Math.random() - .5), .7 + Math.random() * .9, S.vz * .32 + lz * sg * .7 + (Math.random() - .5), s, 1.3 + dst * 1.7, .6 + Math.random() * .7, L.k * clamp(.22 + dst, 0, .85), L.d); }
    if (L.c) { const n = act * L.n * dt * 46; let k = Math.floor(n) + (Math.random() < n % 1 ? 1 : 0); while (k-- > 0) { const u = 1.5 + v * .22 + w.sp * 4, a = (Math.random() - .5) * .9; emit(1, w.wx + back * .3, hy + Math.random() * .2, w.wz + bz * .3, S.vx * .45 + (back * Math.cos(a) + lx * sg * (.35 + Math.random() * .5)) * u, 1.6 + Math.random() * 2.6 + v * .09, S.vz * .45 + (bz * Math.cos(a) + lz * sg * (.35 + Math.random() * .5)) * u, (.05 + Math.random() * Math.random() * .17) * (w.sid === 7 ? .5 : 1), 0, .9, w.sid === 7 ? .6 : 1, L.c, .6 + Math.random() * .4); } }
  }
  O.dirt = clamp(O.dirt + wet * dt * clamp(v / 9, 0, 1) * .3, 0, 1); const s0 = O.wh[2].sid, tc = s0 === 3 || s0 === 2 ? [.82, .87, .94] : [.16, .11, .07], m = U.gMud, kk = 1 - Math.exp(-dt * .5); m.x += (tc[0] - m.x) * kk; m.y += (tc[1] - m.y) * kk; m.z += (tc[2] - m.z) * kk; m.w = O.dirt; U.gCarY.x = S.x; U.gCarY.y = S.gy; U.gCarY.z = S.z;
  O.cy += (S.gy - O.cy) * (1 - Math.exp(-dt * 9)); if (Math.abs(O.cy - S.gy) > 2.5) O.cy = S.gy;
  fxTick(dt); if (tDirty) { tMesh.geometry.attributes.position.needsUpdate = true; tMesh.geometry.attributes.color.needsUpdate = true; tDirty = false; }
}
function splash(w, v) { const L = LOOK[7], n = Math.min(34, 8 + v * 2), fx = Math.sin(S.th), fz = Math.cos(S.th), sg = Math.sign(w.x); for (let i = 0; i < n; i++) { const o = sg * (1.2 + Math.random() * v * .32), b = -Math.random() * .25 + .35; emit(1, w.wx, w.hh + .25, w.wz, S.vx * b + fz * o, 2 + Math.random() * v * .38, S.vz * b - fx * o, .025 + Math.random() * .085, 0, 1, .6, L.c, 1); } for (let i = 0; i < 4; i++) emit(0, w.wx, w.hh + .3, w.wz, S.vx * .4 + fz * sg * 2.4, 2.4, S.vz * .4 - fx * sg * 2.4, .5, 1.6, .6, .34, L.d); if (h.sound) h.sound.thud(.3); }
function pose(dt) {                                         // karoséria podľa pružín, kolesá na zemi
  const m = h.model; m.car.rotation.order = 'YXZ'; m.car.rotation.x = -O.pit; m.car.rotation.z = O.rol; m.car.position.y = S.gy;
  for (const w of O.wh) if (w.pv && w.pvo === w.pv) { const t = clamp(w.hh - (S.gy + w.z * Math.sin(O.pit) + w.x * Math.sin(O.rol)), -.15, .24); w.dy += (t - w.dy) * (1 - Math.exp(-dt * 40)); w.pv.position.y = w.y0b + w.dy; }
}
function unpose() { for (const w of O.wh) if (w.pv && w.y0b !== undefined) w.pv.position.y = w.y0b; O.on = false; }
return { O, hAt, hv, step, frame, pose, unpose, reset, clear, terrain, rocks, cliffs, water, init() { fxInit(); trackInit(); }, setLogs(l) { logs = l; }, show(on) { if (pMesh) pMesh.visible = on; if (tMesh) tMesh.visible = on; if (!on) { unpose(); U.gCarY.y = -1e4; } }, emit, SF };
};
