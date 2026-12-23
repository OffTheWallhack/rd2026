/* si/skenoval — obrazová časť: nájde papier, vyrovná ho a vyčistí.
   Beží vo Web Workeri, všetko v telefóne, nič nejde na server. */
'use strict';

/* ---------- 1. hľadanie papiera ---------- */
function boxBlur(src, w, h, r, tmp) {
  const n = 2 * r + 1;
  for (let y = 0; y < h; y++) {
    let s = 0; const o = y * w;
    for (let i = -r; i <= r; i++) s += src[o + Math.min(w - 1, Math.max(0, i))];
    for (let x = 0; x < w; x++) { tmp[o + x] = s / n; s += src[o + Math.min(w - 1, x + r + 1)] - src[o + Math.max(0, x - r)]; }
  }
  for (let x = 0; x < w; x++) {
    let s = 0;
    for (let i = -r; i <= r; i++) s += tmp[Math.min(h - 1, Math.max(0, i)) * w + x];
    for (let y = 0; y < h; y++) { src[y * w + x] = s / n; s += tmp[Math.min(h - 1, y + r + 1) * w + x] - tmp[Math.max(0, y - r) * w + x]; }
  }
}
// max/min filter (oddelene po osiach); closing = max a potom min, zmaže text na papieri
function rank(src, w, h, r, max) {
  const t = new Float32Array(src.length), c = max ? Math.max : Math.min;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { let m = src[y * w + x]; for (let i = Math.max(0, x - r), e = Math.min(w - 1, x + r); i <= e; i++) m = c(m, src[y * w + i]); t[y * w + x] = m; }
  for (let y = 0; y < h; y++) { const a = Math.max(0, y - r), b = Math.min(h - 1, y + r); for (let x = 0; x < w; x++) { let m = t[y * w + x]; for (let i = a; i <= b; i++) m = c(m, t[i * w + x]); src[y * w + x] = m; } }
}
function edges(rgba, w, h) {
  const N = w * h, mag = new Float32Array(N), gx = new Float32Array(N), gy = new Float32Array(N), tmp = new Float32Array(N), lum = new Float32Array(N);
  const r = Math.max(2, Math.round(Math.max(w, h) / 130));
  for (let ch = 0; ch < 3; ch++) {
    const c = new Float32Array(N);
    // jas, teplota farby a sýtosť: biely papier na svetlom stole má často rozdiel len vo farbe
    for (let i = 0, p = 0; i < N; i++, p += 4) {
      const R = rgba[p], G = rgba[p + 1], B = rgba[p + 2];
      c[i] = ch === 0 ? 16 * Math.sqrt(.3 * R + .59 * G + .11 * B) : ch === 1 ? (R - B) * .9 : (Math.max(R, G, B) - Math.min(R, G, B)) * .7;
    }
    if (ch === 0) { rank(c, w, h, r, true); rank(c, w, h, r, false); }
    boxBlur(c, w, h, 1, tmp); boxBlur(c, w, h, 1, tmp);
    if (ch === 0) lum.set(c);
    for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) {
      const i = y * w + x;
      const a = c[i - w - 1], b = c[i - w], d = c[i - w + 1], e = c[i - 1], f = c[i + 1], g = c[i + w - 1], k = c[i + w], l = c[i + w + 1];
      const X = (d + 2 * f + l - a - 2 * e - g) / 8, Y = (g + 2 * k + l - a - 2 * b - d) / 8, m = Math.hypot(X, Y);
      if (m > mag[i]) { mag[i] = m; gx[i] = X; gy[i] = Y; }
    }
  }
  return { mag, gx, gy, lum };
}
// najprv jemne; keď papier splýva so stolom, ešte raz na menšom obrázku, kde šum zmizne a hrana ostane
function detect(rgba, w, h, kind) {
  const a = find(rgba, w, h, kind); if (a && a.score > .8) return a;
  const W = w >> 1, H = h >> 1, s = new Uint8ClampedArray(W * H * 4);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) for (let c = 0; c < 3; c++) { const i = (y * 2 * w + x * 2) * 4 + c; s[(y * W + x) * 4 + c] = (rgba[i] + rgba[i + 4] + rgba[i + w * 4] + rgba[i + w * 4 + 4] + 2) >> 2; }
  const b = find(s, W, H, kind); return b && (!a || b.score > a.score + .1) ? b : a;
}
function find(rgba, w, h, kind) {
  const { mag, gx, gy, lum } = edges(rgba, w, h), N = w * h;
  // lokálne maximá v smere gradientu
  const pts = [], E = new Uint8Array(N);
  let hist = new Uint32Array(256), cnt = 0;
  for (let y = 2; y < h - 2; y++) for (let x = 2; x < w - 2; x++) {
    const i = y * w + x, m = mag[i]; if (m < .7) continue;
    const ax = Math.abs(gx[i]), ay = Math.abs(gy[i]);
    const d = ax > 2.4 * ay ? 1 : ay > 2.4 * ax ? w : gx[i] * gy[i] > 0 ? w + 1 : w - 1;
    if (m >= mag[i - d] && m > mag[i + d]) { pts.push(i); hist[Math.min(255, m * 6 | 0)]++; cnt++; }
  }
  if (cnt < 60) return null;
  // nechaj najsilnejšie hrany, najviac cca 9 na pixel obvodu
  let keep = (w + h) * 4.5, th = 255, acc = 0; while (th > 4 && acc < keep) acc += hist[th--];
  const T = th / 6;
  const NT = 180, D = Math.ceil(Math.hypot(w, h)), NR = 2 * D + 1, H = new Float32Array(NT * NR), C = [], S = [];
  for (let t = 0; t < NT; t++) { C.push(Math.cos(t * Math.PI / NT)); S.push(Math.sin(t * Math.PI / NT)); }
  for (const i of pts) {
    if (mag[i] < T) continue;
    E[i] = 1; const x = i % w, y = i / w | 0, v = Math.min(3, .8 + mag[i] / 8);
    let a = Math.round(Math.atan2(gy[i], gx[i]) * NT / Math.PI);
    for (let k = -3; k <= 3; k++) { let t = a + k; t = ((t % NT) + NT) % NT; H[t * NR + Math.round(x * C[t] + y * S[t]) + D] += v; }
  }
  // najsilnejšie priamky
  const lines = [], minV = Math.min(w, h) * .13;
  for (let n = 0; n < 34; n++) {
    let b = 0, bi = -1; for (let i = 1; i < H.length - 1; i++) { const v = H[i] + .5 * (H[i - 1] + H[i + 1]); if (v > b) { b = v; bi = i; } }
    if (b < minV) break;
    const t = bi / NR | 0, r = bi % NR - D; lines.push({ t, r, c: C[t], s: S[t], v: b });
    for (let k = -5; k <= 5; k++) { let tt = t + k, rr = r; if (tt < 0) { tt += NT; rr = -r; } else if (tt >= NT) { tt -= NT; rr = -r; } const R = 5; for (let q = -R; q <= R; q++) { const j = rr + q + D; if (j >= 0 && j < NR) H[tt * NR + j] = 0; } }
  }
  const adiff = (a, b) => { const d = Math.abs(a - b); return Math.min(d, NT - d); };
  const X = (a, b) => { const d = a.c * b.s - a.s * b.c; if (Math.abs(d) < .2) return null; return [(a.r * b.s - b.r * a.s) / d, (a.c * b.r - b.c * a.r) / d]; };
  // dvojice skoro rovnobežných priamok
  const pairs = []; const minD = Math.min(w, h) * .13, cx = w / 2, cy = h / 2;
  for (let i = 0; i < lines.length; i++) for (let j = i + 1; j < lines.length; j++) {
    const a = lines[i], b = lines[j]; if (adiff(a.t, b.t) > 32) continue;
    const da = a.c * cx + a.s * cy - a.r, db = b.c * cx + b.s * cy - b.r, flip = a.c * b.c + a.s * b.s < 0 ? -1 : 1;
    if (Math.abs(da - flip * db) < minD) continue;
    pairs.push([a, b, a.v + b.v]);
  }
  pairs.sort((a, b) => b[2] - a[2]); pairs.length = Math.min(pairs.length, 170);
  // opora strany: koľko z nej naozaj leží na hrane so správnym smerom a svetlejším vnútrom
  const cache = new Map();
  const side = (p, q, ln, mx, my) => {
    const key = ln.t + '|' + ln.r + '|' + (p[0] >> 2) + ',' + (p[1] >> 2) + '|' + (q[0] >> 2) + ',' + (q[1] >> 2);
    const hit = cache.get(key); if (hit) return hit;
    const L = Math.hypot(q[0] - p[0], q[1] - p[1]), n = Math.max(8, Math.round(L / 3));
    let nx = ln.c, ny = ln.s; if ((mx - p[0]) * nx + (my - p[1]) * ny < 0) { nx = -nx; ny = -ny; } // smer dovnútra
    let ok = 0, vis = 0, bright = 0, run = 0, gap = 0;
    for (let k = 0; k <= n; k++) {
      const x = p[0] + (q[0] - p[0]) * k / n, y = p[1] + (q[1] - p[1]) * k / n;
      if (x < 3 || y < 3 || x > w - 4 || y > h - 4) continue;
      vis++; let f = 0;
      for (let o = -2.5; o <= 2.5 && !f; o += .8) {
        const xi = Math.round(x + nx * o), yi = Math.round(y + ny * o); if (xi < 1 || yi < 1 || xi > w - 2 || yi > h - 2) continue;
        const j = yi * w + xi; if (E[j]) { const dt = Math.abs(gx[j] * nx + gy[j] * ny) / mag[j]; if (dt > .93) f = 1; }
      }
      if (f) { ok++; run = 0; } else { run++; gap = Math.max(gap, run); }
      const xa = Math.round(x + nx * 5), ya = Math.round(y + ny * 5), xb = Math.round(x - nx * 5), yb = Math.round(y - ny * 5);
      if (xa >= 0 && ya >= 0 && xa < w && ya < h && xb >= 0 && yb >= 0 && xb < w && yb < h && lum[ya * w + xa] > lum[yb * w + xb] + 1) bright++;
    }
    const res = vis < n * .35 ? { s: 0, b: 0, g: 1 } : { s: ok / vis * (.6 + .4 * vis / (n + 1)), b: bright / vis, g: gap / vis };
    cache.set(key, res); return res;
  };
  // pokračuje hrana aj za rohom? Potom to nie je roh papiera, ale čiara v tabuľke alebo dlažba
  const beyond = (p, q, ln) => {
    const L = Math.hypot(q[0] - p[0], q[1] - p[1]), ux = (q[0] - p[0]) / L, uy = (q[1] - p[1]) / L, n = Math.max(10, L * .14); let ok = 0, vis = 0;
    for (let t = 6; t < 6 + n; t += 1.5) {
      const x = q[0] + ux * t, y = q[1] + uy * t; if (x < 3 || y < 3 || x > w - 4 || y > h - 4) break; vis++;
      for (let o = -2; o <= 2; o++) { const j = Math.round(y + ln.s * o) * w + Math.round(x + ln.c * o); if (E[j] && Math.abs(gx[j] * ln.c + gy[j] * ln.s) / mag[j] > .93) { ok++; break; } }
    }
    return vis > 4 ? ok / vis : 0;
  };
  let best = null; const m = Math.max(w, h) * .03;
  for (let i = 0; i < pairs.length; i++) for (let j = i + 1; j < pairs.length; j++) {
    const [a, b] = pairs[i], [c, d] = pairs[j];
    if (adiff(a.t, c.t) < 50 || adiff(b.t, d.t) < 50 || adiff(a.t, d.t) < 50 || adiff(b.t, c.t) < 50) continue;
    const P = [X(a, c), X(a, d), X(b, d), X(b, c)]; let bad = false;
    for (const p of P) if (!p || p[0] < -m || p[1] < -m || p[0] > w + m || p[1] > h + m) { bad = true; break; }
    if (bad) continue;
    let ar = 0, sg = 0; for (let k = 0; k < 4; k++) { const p = P[k], q = P[(k + 1) % 4], z = P[(k + 2) % 4]; ar += p[0] * q[1] - q[0] * p[1]; const cr = (q[0] - p[0]) * (z[1] - q[1]) - (q[1] - p[1]) * (z[0] - q[0]); if (sg && Math.sign(cr) !== sg) { bad = true; break; } sg = Math.sign(cr); }
    if (bad) continue;
    ar = Math.abs(ar) / 2 / N; if (ar < .05) continue;
    const L = P.map((p, k) => Math.hypot(p[0] - P[(k + 1) % 4][0], p[1] - P[(k + 1) % 4][1]));
    if (Math.min(L[0], L[2]) / Math.max(L[0], L[2]) < .45 || Math.min(L[1], L[3]) / Math.max(L[1], L[3]) < .45) continue;
    if (best && (.62 + .5 * Math.sqrt(ar)) * 1.4 < best.score) continue;
    const mx = (P[0][0] + P[2][0]) / 2, my = (P[0][1] + P[2][1]) / 2;
    const s = [side(P[0], P[1], a, mx, my), side(P[1], P[2], d, mx, my), side(P[2], P[3], b, mx, my), side(P[3], P[0], c, mx, my)];
    const mn = Math.min(s[0].s, s[1].s, s[2].s, s[3].s); if (mn < .32) continue;
    const av = (s[0].s + s[1].s + s[2].s + s[3].s) / 4, br = (s[0].b + s[1].b + s[2].b + s[3].b) / 4, brm = Math.min(s[0].b, s[1].b, s[2].b, s[3].b);
    let score = (.55 * av + .45 * mn) * (.62 + .5 * Math.sqrt(ar)) * (.72 + .33 * br + .2 * brm);
    if (best && score <= best.score) continue;
    const LN = [a, d, b, c]; let ex = 0; for (let k = 0; k < 4; k++) { const p = P[k], q = P[(k + 1) % 4]; ex += Math.max(0, beyond(p, q, LN[k]) - .35) + Math.max(0, beyond(q, p, LN[k]) - .35); }
    score *= 1 - Math.min(.6, .3 * ex);
    if (kind === 'card' || kind === 'doc') { // preukaz a A4 majú známy pomer strán
      let r = aspect(order(P.map(p => [p[0] / w, p[1] / h]), w, h), w, h); if (r > 1) r = 1 / r;
      const e = Math.abs(Math.log(r / (kind === 'card' ? .631 : .707))); score *= kind === 'card' ? 1.12 - Math.min(.5, 1.6 * e) : 1.05 - Math.min(.12, .3 * e);
    }
    if (!best || score > best.score) best = { score, P, sup: av, mn, ln: [a, d, b, c] };
  }
  if (!best || best.mn < .4 || best.sup < .55) return null;
  // spresnenie: každú stranu prelož priamkou cez skutočné hrany
  const fit = best.P.map((p, k) => {
    const q = best.P[(k + 1) % 4], ln = best.ln[k]; let sw = 0, sx = 0, sy = 0; const G = [];
    const n = Math.round(Math.hypot(q[0] - p[0], q[1] - p[1]));
    for (let t = Math.round(n * .04); t < n * .96; t++) {
      const x = p[0] + (q[0] - p[0]) * t / n, y = p[1] + (q[1] - p[1]) * t / n; let bm = 0, bo = 0;
      for (let o = -4; o <= 4; o++) { const xi = Math.round(x + ln.c * o), yi = Math.round(y + ln.s * o); if (xi < 1 || yi < 1 || xi > w - 2 || yi > h - 2) continue; const j = yi * w + xi; if (E[j] && Math.abs(gx[j] * ln.c + gy[j] * ln.s) / mag[j] > .93) { const v = mag[j] / (1 + .12 * o * o); if (v > bm) { bm = v; bo = o; } } }
      if (bm) G.push([x + ln.c * bo, y + ln.s * bo]);
    }
    if (G.length < 12) return ln;
    let c = ln.c, s = ln.s, r = ln.r;
    for (let it = 0; it < 4; it++) {
      const K = it ? G.filter(g => Math.abs(g[0] * c + g[1] * s - r) < (it > 1 ? 1.3 : 2.2)) : G; if (K.length < 10) break;
      sw = K.length; sx = sy = 0; for (const g of K) { sx += g[0]; sy += g[1]; } sx /= sw; sy /= sw;
      let xx = 0, yy = 0, xy = 0; for (const g of K) { const u = g[0] - sx, v = g[1] - sy; xx += u * u; yy += v * v; xy += u * v; }
      const an = .5 * Math.atan2(2 * xy, xx - yy) + Math.PI / 2; let c2 = Math.cos(an), s2 = Math.sin(an); if (c2 * ln.c + s2 * ln.s < 0) { c2 = -c2; s2 = -s2; }
      if (c2 * ln.c + s2 * ln.s < .995) break; c = c2; s = s2; r = sx * c + sy * s;
    }
    return { c, s, r };
  });
  const Q = [X(fit[3], fit[0]), X(fit[0], fit[1]), X(fit[1], fit[2]), X(fit[2], fit[3])];
  const out = Q.every((p, k) => p && Math.hypot(p[0] - best.P[k][0], p[1] - best.P[k][1]) < 12) ? Q : best.P;
  return { q: order(out.map(p => [Math.min(1, Math.max(0, (p[0] + .5) / w)), Math.min(1, Math.max(0, (p[1] + .5) / h))]), w, h), score: best.score };
}
// poradie rohov: ľavý horný, pravý horný, pravý dolný, ľavý dolný
function order(q, w, h) {
  const cx = (q[0][0] + q[1][0] + q[2][0] + q[3][0]) / 4, cy = (q[0][1] + q[1][1] + q[2][1] + q[3][1]) / 4;
  q = q.slice().sort((a, b) => Math.atan2((a[1] - cy) * h, (a[0] - cx) * w) - Math.atan2((b[1] - cy) * h, (b[0] - cx) * w));
  let k = 0, m = 1e9; q.forEach((p, i) => { const v = p[0] * w + p[1] * h; if (v < m) { m = v; k = i; } });
  return [q[k], q[(k + 1) % 4], q[(k + 2) % 4], q[(k + 3) % 4]];
}

/* ---------- 2. vyrovnanie ---------- */
// skutočný pomer strán papiera z perspektívy (šírka / výška)
function aspect(q, w, h) {
  const p = q.map(c => [c[0] * w - w / 2, c[1] * h - h / 2, 1]), [m1, m2, m4, m3] = p;
  const cr = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], dt = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const k2 = dt(cr(m1, m4), m3) / dt(cr(m2, m4), m3), k3 = dt(cr(m1, m4), m2) / dt(cr(m3, m4), m2);
  const n2 = m2.map((v, i) => k2 * v - m1[i]), n3 = m3.map((v, i) => k3 * v - m1[i]), L = Math.max(w, h);
  let f2 = -(n2[0] * n3[0] + n2[1] * n3[1]) / (n2[2] * n3[2]);
  const lo = (.62 * L) ** 2, hi = (1.5 * L) ** 2; if (!isFinite(f2) || f2 < 0) f2 = (.85 * L) ** 2; f2 = Math.min(hi, Math.max(lo, f2));
  return Math.sqrt(((n2[0] ** 2 + n2[1] ** 2) / f2 + n2[2] ** 2) / ((n3[0] ** 2 + n3[1] ** 2) / f2 + n3[2] ** 2));
}
function homography(dst, src) {
  const A = []; for (let i = 0; i < 4; i++) { const [x, y] = dst[i], [u, v] = src[i]; A.push([x, y, 1, 0, 0, 0, -u * x, -u * y, u], [0, 0, 0, x, y, 1, -v * x, -v * y, v]); }
  for (let i = 0; i < 8; i++) {
    let p = i; for (let r = i + 1; r < 8; r++) if (Math.abs(A[r][i]) > Math.abs(A[p][i])) p = r; [A[i], A[p]] = [A[p], A[i]];
    for (let r = 0; r < 8; r++) if (r !== i) { const f = A[r][i] / A[i][i]; for (let c = i; c < 9; c++) A[r][c] -= f * A[i][c]; }
  }
  return A.map((r, i) => r[8] / r[i]);
}
const PAPER = { a: 210 / 297, letter: 216 / 279, card: 85.6 / 54 };
function outSize(q, w, h, paper, max) {
  const d = (a, b) => Math.hypot((q[a][0] - q[b][0]) * w, (q[a][1] - q[b][1]) * h);
  let r = aspect(q, w, h); if (!isFinite(r) || r < .02 || r > 50) r = (d(0, 1) + d(3, 2)) / (d(1, 2) + d(0, 3));
  const land = r > 1, rr = land ? 1 / r : r; let used = 'free';
  if (paper === 'auto') { if (Math.abs(rr / PAPER.a - 1) < .1) used = 'a4'; } else used = paper;
  const fix = used === 'a4' || used === 'a5' ? PAPER.a : used === 'letter' ? PAPER.letter : used === 'card' ? 1 / PAPER.card : 0;
  if (fix) r = land ? 1 / fix : fix;
  let W = Math.max(d(0, 1), d(3, 2)), H = Math.max(d(1, 2), d(0, 3)); if (W / H > r) H = W / r; else W = H * r;
  const k = Math.min(1, max / Math.max(W, H)); return { W: Math.max(16, Math.round(W * k)), H: Math.max(16, Math.round(H * k)), used };
}
function warp(src, w, h, q, W, H) {
  const out = new Uint8ClampedArray(W * H * 4), S = q.map(p => [p[0] * w - .5, p[1] * h - .5]);
  const e = .003, M = homography([[-e * W, -e * H], [W + e * W, -e * H], [W + e * W, H + e * H], [-e * W, H + e * H]], S);
  for (let y = 0, o = 0; y < H; y++) for (let x = 0; x < W; x++, o += 4) {
    const X = x + .5, Y = y + .5, z = 1 / (M[6] * X + M[7] * Y + 1);
    let u = (M[0] * X + M[1] * Y + M[2]) * z, v = (M[3] * X + M[4] * Y + M[5]) * z;
    u = u < 0 ? 0 : u > w - 1.001 ? w - 1.001 : u; v = v < 0 ? 0 : v > h - 1.001 ? h - 1.001 : v;
    const xi = u | 0, yi = v | 0, a = u - xi, b = v - yi, i = (yi * w + xi) * 4, j = i + w * 4, A = (1 - a) * (1 - b), B = a * (1 - b), C = (1 - a) * b, D = a * b;
    out[o] = src[i] * A + src[i + 4] * B + src[j] * C + src[j + 4] * D;
    out[o + 1] = src[i + 1] * A + src[i + 5] * B + src[j + 1] * C + src[j + 5] * D;
    out[o + 2] = src[i + 2] * A + src[i + 6] * B + src[j + 2] * C + src[j + 6] * D;
    out[o + 3] = 255;
  }
  return out;
}

/* ---------- 3. vyčistenie ---------- */
// farba „prázdneho papiera“ v mriežke; tieň a žlté svetlo sú v nej, text nie
function paperMap(d, W, H) {
  const cell = Math.max(8, Math.round(Math.max(W, H) / 64)), gw = Math.ceil(W / cell), gh = Math.ceil(H / cell), n = gw * gh;
  const g = [new Float32Array(n), new Float32Array(n), new Float32Array(n)], hist = new Uint32Array(256), st = Math.max(1, cell / 16 | 0);
  for (let cy = 0; cy < gh; cy++) for (let cx = 0; cx < gw; cx++) {
    hist.fill(0); let c = 0; const x1 = Math.min(W, (cx + 1) * cell), y1 = Math.min(H, (cy + 1) * cell);
    for (let y = cy * cell; y < y1; y += st) for (let x = cx * cell; x < x1; x += st) { const i = (y * W + x) * 4; hist[(d[i] * 77 + d[i + 1] * 150 + d[i + 2] * 29) >> 8]++; c++; }
    let t = 255, a = 0; while (t > 0 && (a += hist[t]) < c * .3) t--;
    let r = 0, gg = 0, b = 0, k = 0;
    for (let y = cy * cell; y < y1; y += st) for (let x = cx * cell; x < x1; x += st) { const i = (y * W + x) * 4; if (((d[i] * 77 + d[i + 1] * 150 + d[i + 2] * 29) >> 8) >= t) { r += d[i]; gg += d[i + 1]; b += d[i + 2]; k++; } }
    const j = cy * gw + cx; g[0][j] = r / k; g[1][j] = gg / k; g[2][j] = b / k;
  }
  const L = new Float32Array(n); for (let i = 0; i < n; i++) L[i] = .3 * g[0][i] + .59 * g[1][i] + .11 * g[2][i];
  const white = Float32Array.from(L).sort()[Math.min(n - 1, n * .9 | 0)];
  // tmavé plochy (fotka, pečiatka, farebný pruh) nie sú tieň: doplní ich papier z okolia
  const ref = L.slice(); rank(ref, gw, gh, 4, true); rank(ref, gw, gh, 4, false);
  const ok = new Uint8Array(n); let any = 0; 
  const near = Float32Array.from(L, (v, i) => v > ref[i] * .93 ? g[0][i] / g[2][i] : -1).filter(v => v > 0).sort(), tone = near.length ? near[near.length >> 1] : 1;
  for (let i = 0; i < n; i++) {
    const x = i % gw, y = i / gw | 0, rim = Math.min(x, y, gw - 1 - x, gh - 1 - y) < 6; // pri okraji strany býva tieň, nie obrázok
    const shade = rim && L[i] > ref[i] * .5 && Math.abs(g[0][i] / g[2][i] / tone - 1) < .13;
    if ((L[i] > ref[i] * .86 || shade) && L[i] > white * .22) { ok[i] = 1; any++; }
  }
  if (any < n * .1) ok.fill(1);
  const res = g.map(c => {
    let v = c.slice(), k = Float32Array.from(ok); for (let i = 0; i < n; i++) v[i] *= k[i];
    const tmp = new Float32Array(n), v0 = v.slice(), k0 = k.slice(); let out = new Float32Array(n).fill(-1);
    for (const r of [1, 3, 7, 16, 40]) { const a = v0.slice(), b = k0.slice(), R = Math.min(r, Math.max(gw, gh)); boxBlur(a, gw, gh, R, tmp); boxBlur(b, gw, gh, R, tmp); for (let i = 0; i < n; i++) if (out[i] < 0 && b[i] > (r === 1 ? .55 : .12)) out[i] = a[i] / b[i]; }
    for (let i = 0; i < n; i++) if (out[i] < 0) out[i] = c[i];
    boxBlur(out, gw, gh, 1, tmp); return out;
  });
  const lo = white * .22; for (const c of res) for (let i = 0; i < n; i++) c[i] = Math.max(lo, 20, c[i]);
  return { g: res, gw, gh, cell };
}
function clean(d, W, H, mode) {
  if (mode === 'orig') return d;
  if (mode === 'photo') { // preukaz, fotka: len jemné úrovne, farby ostávajú
    const hs = new Uint32Array(256); for (let i = 0; i < d.length; i += 16) hs[(d[i] * 77 + d[i + 1] * 150 + d[i + 2] * 29) >> 8]++;
    const tot = d.length / 16; let a = 0, lo = 0, hi = 255; while (lo < 90 && (a += hs[lo]) < tot * .005) lo++; a = 0; while (hi > 130 && (a += hs[hi]) < tot * .01) hi--;
    const lut = new Uint8ClampedArray(256); for (let i = 0; i < 256; i++) { const t = Math.min(1, Math.max(0, (i - lo * .85) / (hi - lo * .85))); lut[i] = 250 * (t * .85 + .15 * t * t * (3 - 2 * t)); }
    for (let i = 0; i < d.length; i += 4) { d[i] = lut[d[i]]; d[i + 1] = lut[d[i + 1]]; d[i + 2] = lut[d[i + 2]]; } return d;
  }
  const { g, gw, gh, cell } = paperMap(d, W, H), gray = mode !== 'doc', Y = gray ? new Uint8ClampedArray(W * H) : null;
  const ix = new Int32Array(W), fx = new Float32Array(W); for (let x = 0; x < W; x++) { const u = Math.min(gw - 1, Math.max(0, (x + .5) / cell - .5)); ix[x] = Math.min(gw - 2 < 0 ? 0 : gw - 2, u | 0); fx[x] = u - ix[x]; }
  const hs = new Uint32Array(256), sx = gw > 1 ? 1 : 0;
  for (let y = 0; y < H; y++) {
    const v = Math.min(gh - 1, Math.max(0, (y + .5) / cell - .5)), iy = Math.min(gh > 1 ? gh - 2 : 0, v | 0), fy = v - iy, r0 = iy * gw, r1 = r0 + (gh > 1 ? gw : 0);
    for (let x = 0, i = y * W * 4; x < W; x++, i += 4) {
      const k = ix[x], f = fx[x], A = (1 - f) * (1 - fy), B = f * (1 - fy), C = (1 - f) * fy, D = f * fy;
      const R = d[i] * 240 / (g[0][r0 + k] * A + g[0][r0 + k + sx] * B + g[0][r1 + k] * C + g[0][r1 + k + sx] * D);
      const G = d[i + 1] * 240 / (g[1][r0 + k] * A + g[1][r0 + k + sx] * B + g[1][r1 + k] * C + g[1][r1 + k + sx] * D);
      const Q = d[i + 2] * 240 / (g[2][r0 + k] * A + g[2][r0 + k + sx] * B + g[2][r1 + k] * C + g[2][r1 + k + sx] * D);
      const l = .3 * R + .59 * G + .11 * Q; if (!(x & 3)) hs[Math.min(255, l | 0)]++;
      if (gray) Y[y * W + x] = l; else { d[i] = R; d[i + 1] = G; d[i + 2] = Q; }
    }
  }
  // čierna = najtmavší text na strane, biela = papier aj s jeho zrnom
  let a = 0, bp = 0, tot = 0; for (const v of hs) tot += v; while (bp < 120 && (a += hs[bp]) < tot * .008) bp++; bp = Math.min(bp, 110) * .92;
  const wp = 226, lut = new Uint8ClampedArray(256); for (let i = 0; i < 256; i++) { const t = Math.min(1, Math.max(0, (i - bp) / (wp - bp))); lut[i] = 255 * (t < 1 ? Math.pow(t, 1.18) : 1); }
  if (mode === 'doc') {
    for (let i = 0; i < d.length; i += 4) {
      let r = d[i], G = d[i + 1], b = d[i + 2]; const l = .3 * r + .59 * G + .11 * b, sat = Math.min(1, Math.max(0, (Math.max(r, G, b) - Math.min(r, G, b)) / 70 - .25)), L = lut[l | 0] * (1 - sat) + l * sat, k = Math.max(sat, l > 4 ? L / l : 1), s = l > 215 ? Math.max(0, 1 - (l - 215) / 20) * 1.2 + .15 : 1.2;
      const m = L; d[i] = m + (r - l) * k * s; d[i + 1] = m + (G - l) * k * s; d[i + 2] = m + (b - l) * k * s;
    }
    return d;
  }
  if (mode === 'gray') { for (let i = 0, p = 0; p < Y.length; p++, i += 4) d[i] = d[i + 1] = d[i + 2] = lut[Y[p]]; return d; }
  // čiernobiela: prah podľa okolia (Sauvola)
  const R = Math.max(7, Math.round(Math.max(W, H) / 110)), t1 = new Float64Array(W), t2 = new Float64Array(W); let n = 0;
  const add = (y, s) => { const o = y * W; for (let x = 0; x < W; x++) { const v = Y[o + x]; t1[x] += s * v; t2[x] += s * v * v; } n += s; };
  for (let y = 0; y < Math.min(H, R); y++) add(y, 1);
  for (let y = 0; y < H; y++) {
    if (y + R < H) add(y + R, 1); if (y - R - 1 >= 0) add(y - R - 1, -1);
    let s1 = 0, s2 = 0, c = 0; for (let x = 0; x < Math.min(W, R); x++) { s1 += t1[x]; s2 += t2[x]; c++; }
    for (let x = 0; x < W; x++) {
      if (x + R < W) { s1 += t1[x + R]; s2 += t2[x + R]; c++; } if (x - R - 1 >= 0) { s1 -= t1[x - R - 1]; s2 -= t2[x - R - 1]; c--; }
      const N = c * n, m = s1 / N, sd = Math.sqrt(Math.max(0, s2 / N - m * m)), v = Y[y * W + x], th = m * (1 + .22 * (sd / 110 - 1));
      const i = (y * W + x) * 4; d[i] = d[i + 1] = d[i + 2] = v < 112 || (v < th && v < 208) ? 0 : 255;
    }
  }
  return d;
}
function rotate(d, W, H, r) {
  if (!r) return { d, W, H }; const s = new Uint32Array(d.buffer), o = new Uint32Array(W * H), w = r & 1 ? H : W, h = r & 1 ? W : H;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const X = r === 1 ? H - 1 - y : r === 2 ? W - 1 - x : y, Yy = r === 1 ? x : r === 2 ? H - 1 - y : W - 1 - x; o[Yy * w + X] = s[y * W + x]; }
  return { d: new Uint8ClampedArray(o.buffer), W: w, H: h };
}
function process(rgba, w, h, o) {
  const z = outSize(o.q, w, h, o.paper, o.max || 3000), im = clean(warp(rgba, w, h, o.q, z.W, z.H), z.W, z.H, o.filter), r = rotate(im, z.W, z.H, o.rot | 0);
  return { data: r.d, w: r.W, h: r.H, used: z.used };
}
if (typeof WorkerGlobalScope !== 'undefined') self.onmessage = e => {
  const m = e.data;
  try {
    const px = new Uint8ClampedArray(m.buf);
    if (m.op === 'detect') self.postMessage({ id: m.id, r: detect(px, m.w, m.h, m.kind) });
    else { const r = process(px, m.w, m.h, m.o); self.postMessage({ id: m.id, r }, [r.data.buffer]); }
  } catch (x) { self.postMessage({ id: m.id, err: String(x && x.message || x) }); }
};
if (typeof module !== 'undefined') module.exports = { detect, process, aspect };
