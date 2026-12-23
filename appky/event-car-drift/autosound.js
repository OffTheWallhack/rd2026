/* Car sound: the engine and the tyres are computed sample by sample, nothing is a pitched-up loop.
   One file, three uses: an AudioWorklet module (two processors), a plain script (window.AUTOSOUND: the same cores for old browsers,
   the gearbox and the one-shot sounds) and a Node module for the tests.

   Engine = every cylinder is a pressure that blows down through its exhaust valve and is then pushed out by the piston, so the pulse
   gets its shape from revs and load by itself. The pulses run through headers of unequal length into two exhaust banks (that is where
   the V8 burble comes from), a pipe whose loud waves steepen into a rasp, and a silencer the flaps can bypass. On top: flow noise that
   breathes with the pulses, diesel knock, intake growl, turbo, gearbox whine, unburnt fuel popping on the overrun. */
(function (G) {
'use strict';
const PI = Math.PI, clamp = (v, a, b) => v < a ? a : v > b ? b : v;
/* n cylinders, bank = exhaust side of each firing slot in firing order, hd = header lengths (m), pipe = exhaust length (m) */
const SP = {
  // 5.7 HEMI: firing order 1-8-4-3-6-5-7-2 gives the sides L R R L R L L R
  v8: { n: 8, bank: [0, 1, 1, 0, 1, 0, 0, 1], hd: [.55, .72, .5, .86, .62, .7, .95, .58], pipe: 1.95, idle: 690, red: 5900, comp: 4.4, jit: .28, refl: .688, steep: .917, mufF: 1250, mufL: .574, leak: .22,
    snap: 4779, rad: .656, er: .523, mn: .135, fn: .396, fnF: 4145, knock: .0715, kb: .0506, modes: [[2600, .0016, 1], [3900, .0012, .8], [5600, .0009, .6]], intake: .2, inF: [150, 390], turbo: 0, tF: 0, whine: .008, wF: 62, pop: .75, gain: 1,
    eq: [['ls', 95, .7, 2.5], ['pk', 210, 1, 2.35], ['pk', 950, .8, 2.6], ['hs', 3200, .7, -6.5]] },
  // 4.0 biturbo V8 of the Red Bull GT: revs higher, harder, turbos on top
  v8gt: { n: 8, bank: [0, 1, 1, 0, 1, 0, 0, 1], hd: [.42, .5, .4, .55, .46, .5, .6, .44], pipe: 1.3, idle: 980, red: 7300, comp: 5, jit: .177, refl: .625, steep: 4.47, mufF: 575, mufL: 1.02, leak: 1.18,
    snap: 3199, rad: .704, er: .351, mn: .0212, un: .087, fn: .389, fnF: 1692, knock: .0522, kb: .0511, modes: [[2900, .0014, 1], [4300, .001, .8], [6100, .0008, .6]], intake: .537, inF: [220, 560], turbo: .00506, tF: 7200, whine: .03, wF: 78, pop: 1, gain: .95,
    eq: [['ls', 110, .7, 6.94], ['pk', 320, 1, -4.07], ['pk', 1500, .8, 6.76], ['hs', 4200, .7, -4.47]] },
  // inline four with a small turbo (Mini, X-Bow, buggy)
  i4: { n: 4, bank: [0, 0, 0, 0], hd: [.5, .42, .46, .56], pipe: 2.68, idle: 860, red: 7000, comp: 4.4, jit: .121, refl: .749, steep: 3.85, mufF: 1381, mufL: .95, leak: .284,
    snap: 7686, rad: .629, er: .477, mn: .0203, un: .0804, fn: .394, fnF: 4946, knock: .143, kb: .00967, modes: [[2800, .0014, 1], [4400, .001, .8], [6300, .0008, .5]], intake: .413, inF: [240, 620], turbo: .0419, tF: 8200, whine: .02, wF: 84, pop: .5, gain: .84,
    eq: [['ls', 120, .7, -.0533], ['pk', 300, 1, 2.67], ['pk', 1300, .8, 6.33], ['hs', 4000, .7, -5.97]] },
  // 1.6 V6 turbo hybrid
  v6: { n: 6, bank: [0, 1, 0, 1, 0, 1], hd: [.34, .42, .37, .46, .3, .39], pipe: 1.52, idle: 4200, red: 12500, comp: 5.4, jit: .0869, refl: .152, steep: .823, mufF: 1636, mufL: 1.52, leak: 2.31,
    snap: 4364, rad: .62, er: .1, mn: .0276, un: 1.6, fn: .395, fnF: 3638, knock: .00226, kb: .000622, modes: [[3300, .001, 1], [5200, .0008, .8], [7100, .0006, .5]], intake: .47, inF: [420, 1100], turbo: .0662, tF: 9500, whine: .05, wF: 96, pop: .6, gain: .52,
    eq: [['ls', 200, .7, -5.71], ['pk', 700, 1, 4.43], ['pk', 2400, .8, 7], ['hs', 6000, .7, -6.52]] },
  // old Mercedes six-cylinder turbo diesel: knock first, a soft exhaust behind it
  diesel: { n: 6, bank: [0, 0, 0, 0, 0, 0], hd: [.5, .42, .36, .4, .46, .56], pipe: 3.94, idle: 640, red: 3900, comp: 3.1, diesel: 1, jit: .175, refl: .308, steep: .92, mufF: 630, mufL: .0472, leak: .0626,
    snap: 4588, rad: 12, er: .593, mn: .192, fn: .0254, fnF: 2725, knock: .478, kb: .911, kbF: 3597, un: .0329, ms: .693, mt: 2.5, modes: [[520, .0035, .7], [860, .0026, .9], [1270, .0021, 1], [1730, .0017, .9], [2350, .0013, .7], [3200, .001, .45]], intake: .602, inF: [120, 330], turbo: .032, tF: 5200, whine: .02, wF: 58, pop: 0, gain: .8,
    eq: [['ls', 90, .7, -1.61], ['pk', 260, 1, .328], ['pk', 1000, .8, 6.64], ['hs', 3600, .7, -4.88]] }
};
// Zubor: the same 5.7 HEMI under almost six metres of armoured van: a longer exhaust, more bass, slower to breathe
SP.zubor = Object.assign({}, SP.v8, { hd: [.6, .8, .54, .98, .68, .78, 1.08, .64], pipe: 2.33, idle: 770, jit: .342, mufF: 1091, whine: .012,
  refl: .688, steep: .917, mufL: .574, leak: .22, fn: .396, fnF: 4145, snap: 4779, rad: .656, er: .523, mn: .135, knock: .0715, kb: .0506, intake: .2, eq: [['ls', 90, .7, 3.54], ['pk', 190, 1, 2.35], ['pk', 950, .8, 2.6], ['hs', 3000, .7, -7.6]] });

function biquad(t, f, q, g, sr) {
  const w = 2 * PI * Math.min(f, sr * .46) / sr, c = Math.cos(w), s = Math.sin(w), A = Math.pow(10, g / 40), al = s / (2 * q), r = 2 * Math.sqrt(A) * al; let b0, b1, b2, a0, a1, a2;
  if (t === 'pk') { b0 = 1 + al * A; b1 = -2 * c; b2 = 1 - al * A; a0 = 1 + al / A; a1 = b1; a2 = 1 - al / A; }
  else if (t === 'ls') { b0 = A * (A + 1 - (A - 1) * c + r); b1 = 2 * A * (A - 1 - (A + 1) * c); b2 = A * (A + 1 - (A - 1) * c - r); a0 = A + 1 + (A - 1) * c + r; a1 = -2 * (A - 1 + (A + 1) * c); a2 = A + 1 + (A - 1) * c - r; }
  else if (t === 'hs') { b0 = A * (A + 1 + (A - 1) * c + r); b1 = -2 * A * (A - 1 + (A + 1) * c); b2 = A * (A + 1 + (A - 1) * c - r); a0 = A + 1 - (A - 1) * c + r; a1 = 2 * (A - 1 - (A + 1) * c); a2 = A + 1 - (A - 1) * c - r; }
  else if (t === 'bp') { b0 = al; b1 = 0; b2 = -al; a0 = 1 + al; a1 = -2 * c; a2 = 1 - al; }
  else if (t === 'hp') { b0 = (1 + c) / 2; b1 = -(1 + c); b2 = b0; a0 = 1 + al; a1 = -2 * c; a2 = 1 - al; }
  else { b0 = (1 - c) / 2; b1 = 1 - c; b2 = b0; a0 = 1 + al; a1 = -2 * c; a2 = 1 - al; }
  return new Float64Array([b0 / a0, b1 / a0, b2 / a0, a1 / a0, a2 / a0, 0, 0]);
}
const bq = (f, x) => { const y = f[0] * x + f[5]; f[5] = f[1] * x - f[3] * y + f[6]; f[6] = f[2] * x - f[4] * y; return y; };
const rng = s => { s |= 0; return () => { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; return (s >>> 0) / 4294967296; }; };

class Engine {
  constructor(sr, seed) {
    this.sr = sr; this.rnd = rng(seed || 77531); this.M = 8191; this.inj = [new Float64Array(8192), new Float64Array(8192)]; this.dl = [new Float64Array(8192), new Float64Array(8192)]; this.rb = new Float64Array(8192); this.wob = 0;
    this.w = 0; this.th = 0; this.P = new Float64Array(8); this.on = new Uint8Array(8); this.rpm = 0; this.load = 0; this.flap = 0; this.vol = 0; this.v = 0;
    this.lpR = [0, 0]; this.m1 = [0, 0]; this.m2 = [0, 0]; this.py = [0, 0]; this.nz = [0, 0]; this.ev = [0, 0]; this.dc = 0; this.dcX = 0; this.spool = 0; this.bov = 0; this.tp = 0; this.wp = 0; this.trail = 0; this.bang = [0, 0]; this.kx = 0; this.kn = 0; this.slow = 0; this.pl = 0; this.inn = 0;
    this.set('v8');
  }
  set(k) {
    const S = SP[k] || SP.v8, sr = this.sr; if (this.S === S) return; this.S = S; this.k = k;
    this.evA = S.bank.map((b, i) => i * 720 / S.n); this.del = S.hd.map(h => Math.round(h / 520 * sr)); this.D = S.pipe * 2 / 520 * sr;
    this.uneq = S.bank.map(() => 1 + (this.rnd() - .5) * (S.un || .16));                                   // no two cylinders are alike
    this.md = S.modes.map(([f, d, g]) => { f *= S.ms || 1; d *= S.mt || 1; const r = Math.exp(-1 / (d * sr)); return new Float64Array([2 * r * Math.cos(2 * PI * f / sr), -r * r, g * (1 - r) * 2.2, 0, 0, 1]); });
    this.eq = S.eq.map(e => biquad(e[0], e[1], e[2], e[3], sr)); this.eqS = biquad('hp', 220, .7, 0, sr);
    this.ina = biquad('bp', S.inF[0], 1.6, 0, sr); this.inb = biquad('bp', S.inF[1], 1.8, 0, sr); this.inz = biquad('bp', 900, .6, 0, sr); this.tn = biquad('bp', 5200, .8, 0, sr);
    this.mnf = biquad('bp', S.diesel ? 1100 : 1500, .45, 0, sr); this.rf = [.0021, .0047, .0091, .0173].map(d => Math.round(d * sr)); this.rl = 0; this.kbf = biquad('bp', S.kbF || 4200, .5, 0, sr); this.cab1 = biquad('lp', 620, .8, 0, sr); this.cab2 = biquad('pk', 118, 1.4, 5, sr); this.cabS = biquad('lp', 500, .7, 0, sr);
    if (!this.rpm) this.rpm = S.idle;
  }
  /* t: rpm, load 0..1, flap 0..1, cut 0/1 (ignition off), v road speed (m/s), rev 0/1 (reverse gear), vol, inside 0..1 (heard from the driver's seat) */
  run(L, R, n, t) {
    const S = this.S, sr = this.sr, M = this.M, rnd = this.rnd, nc = S.n, P = this.P, on = this.on, sp = 720 / nc;
    const kR = 1 - Math.exp(-1 / (.012 * sr)), kL = 1 - Math.exp(-1 / (.02 * sr)), kV = 1 - Math.exp(-1 / (.03 * sr)), cdt = 1500 / sr, DUR = 248, two = S.bank[1] !== undefined && S.bank.indexOf(1) >= 0;
    const kn2 = 1 - Math.exp(-2 * PI * S.fnF / sr), kn3 = 1 - Math.exp(-2 * PI * 260 / sr), kEv = 1 - Math.exp(-1 / (.0016 * sr)), kTr = Math.exp(-1 / (.7 * sr)), kBg = Math.exp(-1 / (.0042 * sr)), kRef = 1 - Math.exp(-2 * PI * 1500 / sr), kKn = Math.exp(-1 / ((S.diesel ? .0016 : .0007) * sr));
    let { w, th, rpm, load, flap, vol, v } = this;
    for (let i = 0; i < n; i++) {
      rpm += (t.rpm - rpm) * kR; load += (t.load - load) * kL; flap += (t.flap - flap) * kL; vol += (t.vol - vol) * kV; v += (t.v - v) * kV;
      const rn = clamp((rpm - S.idle) / (S.red - S.idle), 0, 1.1), idleK = clamp(1 - (rpm - S.idle) / 500, 0, 1);
      const eff = Math.max(load, idleK * .13), fire = t.cut < .5 && (eff > .035 || S.diesel && rn < .12), map = S.diesel ? 1 : .27 + .73 * Math.pow(eff, .8);
      if (load > .4) this.trail = Math.min(1, this.trail + .00012); this.trail *= kTr;
      const dth = rpm * (1 + this.wob) * 6 / sr; th += dth; if (th >= 720) { th -= 720; this.slow = (rnd() - .5) * S.jit; this.wob += ((rnd() - .5) * (.006 + .05 * idleK * S.jit) - this.wob) * .5; }
      // ---- cylinders
      for (let c = 0; c < nc; c++) {
        let a = th - this.evA[c]; if (a < 0) a += 720;
        if (a >= DUR) { on[c] = 0; continue; }
        const b = S.bank[c];
        if (!on[c]) {
          on[c] = 1; const j = 1 + (rnd() - .5) * S.jit * (1 + idleK * 1.3) + this.slow * idleK;
          P[c] = (fire ? map * (S.diesel ? .42 + .58 * eff : 1) * S.comp * this.uneq[c] * j : map * 1.22) - (S.diesel ? .35 : 1);
          if (!fire && S.pop && rn > .22 && this.trail > .05 && rnd() < S.pop * this.trail * .2) { this.bang[b] = .7 + rnd() * 1.1; this.trail *= .86; }                   // unburnt fuel goes off in the pipe
          this.kx = (fire ? S.knock * (.55 + .45 * eff) * (1 - rn * .45) : S.knock * .16) * (.65 + rnd() * .7) * this.uneq[(c * 3) % nc]; this.kn = 1; for (const m of this.md) m[5] = .35 + rnd() * 1.3;                                       // no two knocks ring the same
        }
        const s = Math.sin(PI * a / DUR) * (1.8 + S.snap / rpm), lift = s > 1 ? 1 : s, pc = P[c], q = lift * pc / Math.sqrt(Math.abs(pc) + .04);
        P[c] = pc - q * cdt + (a > 50 && a < 230 ? dth * Math.sin(PI * (a - 50) / 180) * .0087 * (1.05 + pc * .3) : 0);
        this.inj[b][(w + this.del[c]) & M] += q;
      }
      // ---- each exhaust side: header junction, pipe, silencer
      let out = 0, side = 0; const xa = this.inj[0][w], xb = this.inj[1][w]; this.inj[0][w] = 0; this.inj[1][w] = 0;
      for (let b = 0; b < (two ? 2 : 1); b++) {
        const d = this.dl[b], x0 = two ? (b ? xb * .8 + xa * .2 : xa * .8 + xb * .2) : xa, e = this.ev[b] += (Math.max(0, x0) - this.ev[b]) * kEv;
        const wn = rnd() * 2 - 1, nl = this.nz[b] += (wn - this.nz[b]) * kn2; let x = x0 * (1 + nl * S.fn * .9) + nl * S.fn * e * (.5 + e * .5) * (.4 + load * .9);
        if (this.bang[b] > .01) { x += this.bang[b] * (.75 + nl * 1.5); this.bang[b] *= kBg; }
        const rp = w - this.D + clamp(this.py[b], -1.5, 4) * S.steep * (sr / 4800), i0 = Math.floor(rp), fr = rp - i0, bk = d[i0 & M] * (1 - fr) + d[(i0 + 1) & M] * fr;
        this.lpR[b] += (bk - this.lpR[b]) * kRef;
        const y = x - S.refl * this.lpR[b]; d[w] = y;
        const dy = bk - this.py[b]; this.py[b] = bk;
        const g = 1 - Math.exp(-2 * PI * (S.mufF * (1 + rn * 1.1)) / sr); this.m1[b] += (bk - this.m1[b]) * g; this.m2[b] += (this.m1[b] - this.m2[b]) * g;
        const open = S.leak + (1 - S.leak) * flap, o = this.m2[b] * (1 - open * .35) + (bk * .34 + dy * (sr / 48000) * S.rad) * open * (.35 + .65 * Math.min(1, load + rn * .5)) + (this.m1[b] - this.m2[b]) * S.mufL * 2;
        out += o; side += b ? -o : o;
      }
      out *= two ? .5 : .72;
      // ---- block: knock or valve gear
      let kv = 0, mech = 0; if (this.kn > .001) { const z = rnd() * 2 - 1; kv = this.kx * (z + .25) * this.kn; mech = bq(this.kbf, kv) * S.kb; this.kn *= kKn; }
      for (let m = 0; m < this.md.length; m++) { const r = this.md[m], y = r[0] * r[3] + r[1] * r[4] + kv * r[5]; r[4] = r[3]; r[3] = y; mech += y * r[2]; }
      const ip0 = rnd() * 2 - 1; mech += bq(this.mnf, ip0) * S.mn * (.3 + rn * .9);                                                      // belts, fan, gears: a soft bed under the pulses
      // ---- intake: a growl that opens with the throttle
      const ph = th * nc / 720, pf = ph - Math.floor(ph), ip = Math.sin(PI * pf), ig = load * load * (.35 + rn * .8) * S.intake, iz = bq(this.inz, rnd() * 2 - 1);
      const ink = ig > .001 ? (bq(this.ina, ip * ip * ip) * 1.5 + bq(this.inb, ip * ip * ip * ip) * 1.3 + iz * (.15 + ip * ip * .85) * .9) * ig : 0;
      // ---- turbo, gearbox
      let tb = 0; if (S.turbo) {
        this.spool += (clamp(load * (.25 + rn * 1.1), 0, 1) - this.spool) * (load > .2 ? .9 : 1.6) / sr * 1.6; if (this.pl - load > .0025 && this.spool > .35 && this.bov < .05) this.bov = this.spool;
        const tf = S.tF * (.32 + .68 * this.spool) * (1 + .004 * Math.sin(this.tp * .011)); this.tp += 2 * PI * tf / sr; if (this.tp > 1e5) this.tp -= 1e5;
        const nn = bq(this.tn, rnd() * 2 - 1); tb = (Math.sin(this.tp) * .16 + nn * .84) * S.turbo * this.spool * this.spool + nn * this.bov * S.turbo * 4; this.bov *= 1 - 7 / sr; this.pl += (load - this.pl) * 30 / sr;
      }
      const av = v < 0 ? -v : v, wg = S.whine * Math.min(1, av / 4) * (.35 + load * .65) * (t.rev > .5 ? 3.5 : 1); this.wp += 2 * PI * av * S.wF * (t.rev > .5 ? 1.6 : 1) / sr; if (this.wp > 1e5) this.wp -= 1e5;
      const wh = wg > .0005 ? (Math.sin(this.wp) + .4 * Math.sin(this.wp * 2.003) + .22 * Math.sin(this.wp * 3.01)) * wg : 0;
      // ---- together
      let s = out + ink; const hx = s - this.dcX + .9985 * this.dc; this.dcX = s; this.dc = hx; s = hx;
      for (let q = 0; q < this.eq.length; q++) s = bq(this.eq[q], s);
      s = s * .62 + mech + tb + wh; let sd = bq(this.eqS, side) * .16;
      const rb = this.rb, k0 = this.rf; rb[w] = s; const er = rb[(w - k0[0]) & M] * .5 - rb[(w - k0[1]) & M] * .38 + rb[(w - k0[2]) & M] * .32 + rb[(w - k0[3]) & M] * .24; this.rl += (er - this.rl) * .32; s += this.rl * S.er;     // the ground and the nearest walls
      if (t.inside > .01) { const k = t.inside, c = bq(this.cab2, bq(this.cab1, s)) * 1.15; s += (c - s) * k * .82; sd *= 1 - k * .8; }
      s *= S.gain; s = Math.abs(s) < .5 ? s : Math.sign(s) * (.5 + .5 * Math.tanh((Math.abs(s) - .5) * 2)); s *= vol; sd *= vol * S.gain;
      L[i] = s + sd; R[i] = s - sd; w = (w + 1) & M;
    }
    this.w = w; this.th = th; this.rpm = rpm; this.load = load; this.flap = flap; this.vol = vol; this.v = v;
  }
}

/* Tyres and air. Surfaces (the same numbers as the off-road code): 0 tarmac, 1 grass and soil, 2 packed snow, 3 deep snow, 4 ice, 5 mud, 6 gravel and rock, 7 water, 8 cobbles.
   low / mid = rolling noise (gain, filter), gr = grains: how many per metre, how loud, from which pitch to which, how long they ring */
const RS = [
  { low: .5, lf: 150, mid: .34, mf: 880, mq: .5, gr: 0, ga: 0, g0: 900, g1: 2400, gd: .002 },
  { low: .8, lf: 120, mid: .3, mf: 520, mq: .4, gr: 26, ga: .36, g0: 260, g1: 1500, gd: .004 },
  { low: .3, lf: 160, mid: .22, mf: 1300, mq: .5, gr: 40, ga: .5, g0: 500, g1: 2600, gd: .003 },
  { low: .6, lf: 110, mid: .3, mf: 700, mq: .4, gr: 34, ga: .42, g0: 260, g1: 1500, gd: .005 },
  { low: .2, lf: 170, mid: .2, mf: 2100, mq: .5, gr: 6, ga: .4, g0: 1500, g1: 4800, gd: .003 },
  { low: .7, lf: 120, mid: .5, mf: 420, mq: .6, gr: 14, ga: .34, g0: 180, g1: 800, gd: .009 },
  { low: .7, lf: 130, mid: .24, mf: 1200, mq: .4, gr: 48, ga: .6, g0: 700, g1: 4600, gd: .0016 },
  { low: .5, lf: 200, mid: 1, mf: 1000, mq: .35, gr: 18, ga: .5, g0: 500, g1: 2400, gd: .006 },
  { low: .7, lf: 170, mid: .3, mf: 760, mq: .5, gr: 3, ga: .2, g0: 300, g1: 1200, gd: .003 }
];
// the voice of a sliding tyre: notes of three tyres, how unsteady they are, how bright, how much hiss, body resonances
const SQ = { f: [600, 897, 1260], jd: .167, jr: 4.65, js: 20.6, br: .888, nz: .051, ar: 26.5, ad: .442, b: [704, 3.81, .367, 1200, .501, .11, 5990, 4, .0502], sc: .22, g: 1.05 };
class Road {
  constructor(sr, seed) {
    this.sr = sr; this.rnd = rng(seed || 9241); this.v = 0; this.sq = 0; this.sk = 0; this.air = 0; this.wind = 0; this.scr = 0; this.vol = 0; this.sf = -1; this.q = RS[0]; this.z = new Float64Array(6); this.ph = new Float64Array(4); this.fj = new Float64Array(4); this.am = 1; this.amT = 1; this.gust = 1; this.gT = 0; this.cob = 0; this.ce = 0;
    this.gv = [0, 1, 2, 3, 4, 5, 6, 7].map(() => new Float64Array(7)); this.gi = 0; this.th = 1;
    this.b1 = biquad('bp', SQ.b[0], SQ.b[1], 0, sr); this.b2 = biquad('bp', SQ.b[3], SQ.b[4], 0, sr); this.b3 = biquad('bp', SQ.b[6], SQ.b[7], 0, sr); this.sc = biquad('bp', 700, .8, 0, sr);
    this.w1 = biquad('bp', 420, .5, 0, sr); this.w2 = biquad('bp', 460, .5, 0, sr); this.m1 = biquad('bp', 2150, 5, 0, sr); this.m2 = biquad('bp', 3380, 7, 0, sr); this.m3 = biquad('bp', 980, 4, 0, sr); this.wf = 0; this.surf(0);
  }
  surf(i) { if (i === this.sf) return; const q = this.q = RS[i] || RS[0], sr = this.sr, k = (o, n) => { if (o) { n[5] = o[5]; n[6] = o[6]; } return n; }; this.sf = i; this.la = k(this.la, biquad('lp', q.lf, .8, 0, sr)); this.ma = k(this.ma, biquad('bp', q.mf, q.mq, 0, sr)); this.mb = k(this.mb, biquad('bp', q.mf * 1.07, q.mq, 0, sr)); }
  /* t: v (m/s), sq tyre slip on a hard surface 0..1, sk slip on a loose one 0..1, surf, air 0/1, wind 0..1, scr metal on a wall 0..1, tf tyre pitch (big tyres sing lower), vol, inside */
  run(L, R, n, t) {
    const sr = this.sr, rnd = this.rnd, k = 1 - Math.exp(-1 / (.022 * sr)); this.surf(Math.round(t.surf)); const q = this.q, z = this.z, gv = this.gv, hard = this.sf === 0 || this.sf === 8;
    if (Math.abs(this.wf - t.v) > 1.5) { this.wf = t.v; const f = 260 + t.v * 11; for (const [o, m] of [['w1', 1], ['w2', 1.13]]) { const b = biquad('bp', f * m, .5, 0, sr); b[5] = this[o][5]; b[6] = this[o][6]; this[o] = b; } }
    const ins = t.inside > .5 ? .55 : 1;
    for (let i = 0; i < n; i++) {
      this.v += (t.v - this.v) * k; this.sq += (t.sq - this.sq) * k * (t.sq > this.sq ? 1.2 : .7); this.sk += (t.sk - this.sk) * k; this.air += (t.air - this.air) * k; this.wind += (t.wind - this.wind) * k; this.scr += (t.scr - this.scr) * k * 2; this.vol += (t.vol - this.vol) * k;
      const v = this.v, gnd = 1 - this.air, a = rnd() * 2 - 1, b = rnd() * 2 - 1, rv = Math.pow(Math.min(v / 26, 2), 1.15);
      // ---- rolling
      const lo = bq(this.la, (a + b) * .5) * q.low * 1.5; const hs = q.mid * (q.gr ? 1 + Math.min(1.4, v / 22) : 1); let l = (bq(this.ma, a) * hs + lo) * rv * gnd, r = (bq(this.mb, b) * hs + lo) * rv * gnd;
      if (this.sf === 8 && v > .3) { this.cob += v / .15 / sr; if (this.cob >= 1) { this.cob -= 1; this.ce = .5 + rnd() * .5; } this.ce *= 1 - 95 / sr; const c = this.ce * (a * .35 + .5) * Math.min(1, v / 5) * .22 * gnd; z[0] += (c - z[0]) * .07; l += z[0]; r += z[0]; }
      // ---- grains: stones, snow crystals, clods
      if (q.gr) {
        const rate = Math.min(420, q.gr * (v * (1 + this.sk * 1.5) + this.sk * 7)) * gnd; if (rnd() < rate / sr) { const g = gv[this.gi = (this.gi + 1) & 7], f = q.g0 * Math.pow(q.g1 / q.g0, rnd()), rr = Math.exp(-PI * f / (1.1 + rnd()) / sr), am = rnd(); g[0] = 2 * rr * Math.cos(2 * PI * f / sr); g[1] = -rr * rr; g[2] = am * am * am * q.ga / (1 + v * v / 380) * (.4 + Math.min(1, v / 14) * .6 + this.sk * .7); g[6] = Math.exp(-1 / (q.gd * (.5 + rnd()) * sr)); g[3] *= .3; g[4] *= .3; g[5] = rnd(); g[1] = -rr * rr; }
        for (let j = 0; j < 8; j++) { const g = gv[j], e = g[2]; if (e < .0004 && g[3] < .0004 && g[3] > -.0004) continue; const y = g[0] * g[3] + g[1] * g[4] + (rnd() * 2 - 1) * e * (1 + g[1]) * 1.6; g[2] = e * g[6]; g[4] = g[3]; g[3] = y; l += y * (.35 + .65 * g[5]); r += y * (1 - .65 * g[5]); }
      }
      if (this.sk > .01) { const s = bq(this.sc, a) * this.sk * (hard ? .5 : .8) * Math.min(1, .3 + v / 10) * gnd; l += s; r += s * .9; }
      // ---- rubber on tarmac: scrubbing first, then every tyre sings its own unsteady note
      if (this.sq > .02) {
        const sc = bq(this.sc, b) * Math.min(1, this.sq * 1.6) * .5, sing = clamp((this.sq - .22) / .5, 0, 1); if (rnd() < SQ.ar / sr) this.amT = 1.1 - rnd() * SQ.ad; this.am += (this.amT - this.am) * SQ.ar * 3 / sr; let y = 0;
        for (let j = 0; j < 3; j++) {
          if (rnd() < SQ.jr / sr) this.fj[j] = (rnd() - .5) * SQ.jd; const fr = SQ.f[j] * t.tf * (.9 + this.sq * .2 + Math.min(v, 30) * .003); z[j + 1] += (this.fj[j] - z[j + 1]) * SQ.js / sr;
          let p = this.ph[j] + fr * (1 + z[j + 1] + a * .02) / sr; if (p > 1) p -= 1; this.ph[j] = p; const u = 2 * PI * p; y += Math.sin(u + SQ.br * Math.sin(u)) * (1 - j * .22);
        }
        y = (y + a * SQ.nz) * this.am * sing * sing; const s = (bq(this.b1, y) * SQ.b[2] + bq(this.b2, y) * SQ.b[5] + bq(this.b3, y) * SQ.b[8]) * SQ.g + sc * SQ.sc; l += s * gnd; r += s * .92 * gnd;
      }
      // ---- metal along a wall
      if (this.scr > .02) { const e = a * (.4 + .6 * Math.abs(Math.sin(this.cob * 3 + z[4]))) ; z[4] += rnd() * .09; const s = (bq(this.m1, e) * 1.2 + bq(this.m2, e) + bq(this.m3, e) * 1.1) * this.scr * .6; l += s; r += s; }
      // ---- wind
      if (this.wind > .003) { if (rnd() < 3 / sr) this.gT = .75 + rnd() * .5; this.gust += (this.gT - this.gust) * 4 / sr; const w = this.wind * this.gust * 1.5; l += bq(this.w1, a) * w; r += bq(this.w2, b) * w; }
      if (ins < 1) { z[5] += (l - z[5]) * .12; const m = z[5] * 1.1 + l * .12; l = m; r = m; }
      l *= this.vol; r *= this.vol; L[i] = l > .4 || l < -.4 ? Math.sign(l) * (.4 + .5 * Math.tanh((Math.abs(l) - .4) * 1.6)) : l; R[i] = r > .4 || r < -.4 ? Math.sign(r) * (.4 + .5 * Math.tanh((Math.abs(r) - .4) * 1.6)) : r;
    }
  }
}

/* The gearbox the ear expects: turns road speed and pedal into revs, load and shifts. g = km/h at the red line in each gear, sh = shift time,
   st = how far a slipping clutch / converter lets the engine rev from standstill */
const GB = {
  zubor: { g: [48, 80, 120, 168, 225, 300], sh: .3, st: .3 }, v8: { g: [44, 76, 114, 160, 215, 290], sh: .24, st: .3 }, v8gt: { g: [58, 92, 128, 168, 215, 270, 330], sh: .1, st: .42 },
  i4: { g: [44, 74, 108, 146, 190, 240], sh: .2, st: .36 }, v6: { g: [70, 104, 138, 174, 212, 254, 300, 350], sh: .06, st: .3 }, diesel: { g: [20, 37, 60, 88, 124, 165], sh: .46, st: .24 }
};
class Drive {
  constructor() { this.k = ''; this.set('v8'); }
  set(k) { if (k === this.k) return; this.k = k; this.S = SP[k] || SP.v8; this.B = GB[k] || GB.v8; this.g = 0; this.rpm = this.S.idle; this.sh = 0; this.hold = 0; this.lim = 0; this.flap = 0; this.load = 0; this.ts = 0; this.shifts = 0; }
  crank(sec) { this.cr = sec || .8; this.fl = 0; }
  /* o: v signed speed, thr 0..1, spin extra m/s of the driven wheels, air 0/1, neutral 0/1, gears (own list), rn + cut (revs already known, highway) */
  step(dt, o) {
    const S = this.S, B = this.B, R = S.red - S.idle, thr = o.thr, G = o.gears || B.g; let cut = 0, load = thr;
    if (this.cr > 0) { this.cr -= dt; if (thr > .1) this.cr -= dt * 1.5; this.rpm = 190 + 40 * Math.sin(this.cr * 60); if (this.cr <= 0) { this.fl = .42; this.rpm = 420; } return { rpm: this.rpm, load: 0, cut: 1, flap: 0, rn: 0, cranking: 1 }; }
    if (this.fl > 0) { this.fl -= dt; if (thr < .1) { this.rpm += (S.idle + R * .24 - this.rpm) * (1 - Math.exp(-dt * 14)); return { rpm: this.rpm, load: .5, cut: 0, flap: 1, rn: .2 }; } this.fl = 0; }
    if (o.rn !== undefined) {
      const rt = S.idle + R * clamp(o.rn, 0, 1.03); this.rpm += (rt - this.rpm) * (1 - Math.exp(-dt / (rt > this.rpm ? .06 : .085))); if (o.cut) { cut = 1; load = 0; } if (this.cp !== o.cut) { this.cp = o.cut; if (o.cut) this.shifts++; }
    } else {
      const wh = Math.abs(o.v) + (o.spin || 0), kmh = wh * 3.6; if (this.g > G.length - 1) this.g = G.length - 1;
      const at = g => S.idle * .55 + kmh / G[g] * (S.red - S.idle * .55), ts = this.ts += (thr - this.ts) * Math.min(1, dt * (thr > this.ts ? 2.6 : .7)), up = S.idle + R * (.36 + .58 * ts), dn = S.idle + R * (.06 + .2 * ts); this.hold -= dt;
      if (this.sh > 0) {                                                                                 // the shift: throttle shut, revs fall (or blip up) to the next gear
        this.sh -= dt; cut = 1; load = 0; const rt = clamp(at(this.g), S.idle, S.red); if (this.dir < 0) { cut = 0; load = .35; } this.rpm += (rt - this.rpm) * (1 - Math.exp(-dt / (B.sh * .32)));
      } else {
        const ne = o.neutral || o.air > .5;
        if (ne) { const rt = o.neutral ? S.idle + R * thr * 1.05 : thr > .1 ? S.red * 1.02 : S.idle + R * .3; this.rpm += this.lim > 0 ? -R * 1.1 * dt : clamp(rt - this.rpm, -R * 1.15 * dt, R * (S.diesel ? 1.6 : 2.7) * dt * Math.max(.25, thr)); }
        else {
          const sl = S.idle + R * B.st * thr * (this.g === 0 ? 1 : .55), rt = Math.max(at(this.g), sl); this.rpm += (rt - this.rpm) * (1 - Math.exp(-dt / (rt > this.rpm ? .09 : .13)));
          if (this.hold <= 0 && o.v > 0) {
            if (at(this.g) > up && this.g < G.length - 1) { this.g++; this.sh = B.sh; this.dir = 1; this.hold = 1; this.shifts++; }
            else if (this.g > 0 && at(this.g) < dn && at(this.g - 1) < up * .96) { this.g--; this.sh = B.sh * .7; this.dir = -1; this.hold = .9; this.shifts++; }
          } else if (o.v <= 0) this.g = 0;
        }
      }
    }
    if (this.rpm < S.idle) this.rpm += (S.idle - this.rpm) * Math.min(1, dt * 9);
    this.lim -= dt; if (this.rpm >= S.red && this.lim < -.05) this.lim = .07; this.rpm = Math.min(this.rpm, S.red * 1.02); if (this.lim > 0) cut = 1;       // the limiter cuts and lets go, cuts and lets go
    const rn = clamp((this.rpm - S.idle) / R, 0, 1); this.load = load;
    this.flap = load > .55 || rn > .6 ? 1 : load < .2 && rn < .42 ? 0 : this.flap;                          // exhaust flaps open when it works hard
    return { rpm: this.rpm, load, cut, flap: this.flap, rn };
  }
}

/* One-shot sounds, computed once into buffers */
const CR = { nh: 4, gap: .022, m0: 130, m1: 5500, md: .035, mt: .03, mg: .12, f1: 380, f2: 1600, n1: 2, n2: 3, dn: 13, chop: 45, low: 1.3, dr: 120, dd: 2, dg: .15 };
const SHOT = {
  // bodywork against something solid: a thump, sheet metal ringing, a few crumples close together, bits falling
crash(sr, r) {
    const Q = CR, n = Math.round(sr * 1.25), o = new Float32Array(n), nh = Q.nh, hits = [0], md = []; for (let i = 1; i < nh; i++) hits.push(hits[i - 1] + Q.gap * (.4 + r() * 1.2)); for (let i = 0; i < 26; i++) md.push([Q.m0 * Math.pow(Q.m1 / Q.m0, i / 25) * (.85 + r() * .3), Q.md * (.4 + r() * 1.2) * Math.pow(1 - i / 40, 2), (.2 + r() * .8) / (1 + i * Q.mt), r() * 6]);
    const b1 = biquad('bp', Q.f1, .5, 0, sr), b2 = biquad('bp', Q.f2, .6, 0, sr), hp = biquad('hp', 2200, .7, 0, sr), gl = [0, 1, 2, 3].map(() => [0, 0, 0, 0]); let ch = 1, gi = 0;
    for (let i = 0; i < n; i++) {
      const t = i / sr, w = r() * 2 - 1; let e = 0, m = 0; for (let j = 0; j < nh; j++) { const u = t - hits[j]; if (u >= 0) e += Math.exp(-u * Q.dn) / (1 + j * .4); } if (r() < Q.chop / sr) ch = .15 + r() * 1.3;                 // sheet metal folds in jerks
      let y = Math.sin(2 * PI * (44 * t + 1.6 * (1 - Math.exp(-t / .05)))) * Math.exp(-t * 15) * Q.low + (bq(b1, w) * Q.n1 + bq(b2, w) * Q.n2) * e * ch;
      if (t < .5) { for (let q = 0; q < 26; q++) { const d = md[q]; let k = 0; for (let j = 0; j < 3 && j < nh; j++) { const u = t - hits[j]; if (u > 0) k += Math.exp(-u / d[1]) * Math.sin(2 * PI * d[0] * (1 + j * .017) * u + d[3]) / (1 + j * .7); } m += k * d[2]; } y += m * Q.mg * (.6 + .4 * ch); }
      if (t > .06 && r() < Q.dr * Math.exp(-t * Q.dd) / sr) { const g = gl[gi = (gi + 1) & 3]; g[0] = (.2 + r() * .8) * Math.exp(-t * 1.3); g[1] = 2200 + r() * 5200; g[2] = 0; g[3] = 60 + r() * 200; }
      const hw = bq(hp, w); for (const g of gl) if (g[0] > .001) { g[2] += g[1] / sr; y += (Math.sin(2 * PI * g[2]) * .5 + hw * .7) * g[0] * Q.dg; g[0] *= 1 - g[3] / sr; }
      o[i] = Math.tanh(y * 1.1) * .85 * Math.min(1, i / 40, (n - i) / 3000);
    } return o;
  },
  // wheels back on the ground: springs bottom out, the load in the back jumps
  thump(sr, r) {
    const n = Math.round(sr * .55), o = new Float32Array(n), bp = biquad('bp', 240, .6, 0, sr), md = [[182, .05, .5], [317, .035, .4], [521, .026, .3], [870, .016, .2], [1430, .01, .14]].map(m => [m[0] * (.9 + r() * .2), m[1], m[2]]), t2 = .055 + r() * .05;
    for (let i = 0; i < n; i++) { const t = i / sr, u = t - t2, w = r() * 2 - 1; let y = Math.sin(2 * PI * (47 * t + 34 * .035 * (1 - Math.exp(-t / .035)))) * Math.exp(-t * 13) * 1.2 + bq(bp, w) * (Math.exp(-t * 32) + (u > 0 ? .5 * Math.exp(-u * 40) : 0)) * 1.6; for (const [f, d, a] of md) y += a * .4 * (Math.exp(-t / d) * Math.sin(2 * PI * f * t) + (u > 0 ? .7 * Math.exp(-u / d) * Math.sin(2 * PI * f * 1.07 * u) : 0)); o[i] = Math.tanh(y) * .8 * Math.min(1, i / 60); } return o;
  },
  // a plastic cone or barrier
  cone(sr, r) {
    const n = Math.round(sr * .4), o = new Float32Array(n), bp = biquad('bp', 1500, .7, 0, sr), md = [[290, .034, 1], [512, .026, .8], [805, .02, .5], [1290, .013, .35]].map(m => [m[0] * (.85 + r() * .3), m[1], m[2]]), tt = [0, .09 + r() * .05, .19 + r() * .07];
    for (let i = 0; i < n; i++) { const t = i / sr, w = r() * 2 - 1; let y = 0; tt.forEach((h, j) => { const u = t - h; if (u < 0) return; const g = [1, .4, .2][j]; y += bq(bp, w) * Math.exp(-u * 85) * .9 * g; for (const [f, d, a] of md) y += a * .42 * g * Math.exp(-u / d) * Math.sin(2 * PI * f * (1 + j * .06) * u); }); o[i] = Math.tanh(y) * .7 * Math.min(1, i / 24); } return o;
  },
  // gear engages: a dull driveline knock
  gear(sr, r) {
    const n = Math.round(sr * .16), o = new Float32Array(n), bp = biquad('bp', 620, .8, 0, sr); for (let i = 0; i < n; i++) { const t = i / sr, w = r() * 2 - 1; o[i] = (Math.sin(2 * PI * 96 * t) * Math.exp(-t * 42) * .7 + bq(bp, w) * Math.exp(-t * 75) * .9 + Math.sin(2 * PI * 410 * t) * Math.exp(-t * 90) * .2) * .6 * Math.min(1, i / 60); } return o;
  },
  // starter motor turning a big engine over
  starter(sr, r) {
    const n = Math.round(sr * .95), o = new Float32Array(n), bp = biquad('bp', 1500, .8, 0, sr); let p = 0; for (let i = 0; i < n; i++) { const t = i / sr, c = .5 + .5 * Math.sin(2 * PI * 12.5 * t), f = 372 * (1 - .13 * c) * Math.min(1, .5 + t * 6), w = r() * 2 - 1; p += f / sr; const u = 2 * PI * p; let y = (Math.sin(u + .8 * Math.sin(u)) * .36 + Math.sin(u * 3.02) * .16 + Math.sin(u * 5.01) * .08 + bq(bp, w) * .5) * (.45 + .55 * c); if (t < .03) y += w * Math.exp(-t * 160) * 1.2; o[i] = y * .5 * Math.min(1, i / 200, (n - i) / 900); } return o;
  },
  // compressed air let out of the brakes
  air(sr, r) { const n = Math.round(sr * .5), o = new Float32Array(n), a = biquad('hp', 1800, .7, 0, sr), b = biquad('pk', 4200, 1, 7, sr); for (let i = 0; i < n; i++) { const t = i / sr; o[i] = bq(b, bq(a, r() * 2 - 1)) * Math.min(1, t * 90) * Math.exp(-t * 9) * .3; } return o; },
  // another car flies by: tyre roar, engine note drops
  pass(sr, r) {
    const n = Math.round(sr * 1.3), o = new Float32Array(n), a = biquad('bp', 620, .4, 0, sr), b = biquad('bp', 1900, .5, 0, sr); let p = 0; for (let i = 0; i < n; i++) { const t = i / sr - .62, e = 1 / (1 + Math.pow(t * 7, 2)), w = r() * 2 - 1, f = 118 * (1 - .13 * Math.tanh(t * 9)); p += f / sr; const u = 2 * PI * p; o[i] = (bq(a, w) * .9 + bq(b, w) * .55 * e + (Math.sin(u) + .6 * Math.sin(2 * u) + .4 * Math.sin(3 * u) + .3 * Math.sin(5 * u)) * .09) * e * Math.min(1, i / 2000, (n - i) / 4000) * 1.1; } return o;
  }
};
// the street around the car: early echoes from house walls, then a short diffuse tail
function room(sr, L, R, r) { const n = L.length; for (let i = 0; i < n; i++) { const t = i / sr, e = Math.exp(-t * 11) * .16 * Math.min(1, t * 60); L[i] = (r() * 2 - 1) * e; R[i] = (r() * 2 - 1) * e; } for (const [d, g, p] of [[.011, .5, .2], [.017, .42, .85], [.026, .36, .3], [.037, .3, .75], [.052, .22, .4], [.071, .16, .6]]) { const i = Math.round(d * sr); L[i] += g * (1 - p); R[i + 7] += g * p; } let a = 0, b = 0; for (let i = 0; i < n; i++) { const k = .62 - .3 * Math.min(1, i / n * 2); a += (L[i] - a) * k; b += (R[i] - b) * k; L[i] = a; R[i] = b; } }

const KE = ['rpm', 'load', 'flap', 'cut', 'v', 'rev', 'vol', 'inside'], KR = ['v', 'sq', 'sk', 'surf', 'air', 'wind', 'scr', 'tf', 'vol', 'inside'];
const AS = { CR, SP, GB, RS, SQ, KE, KR, Engine, Road, Drive, SHOT, room, biquad, bq, rng, clamp };
if (typeof registerProcessor === 'function') {
  const def = (name, Core, keys) => registerProcessor(name, class extends AudioWorkletProcessor {
    static get parameterDescriptors() { return keys.map(k => ({ name: k, defaultValue: k === 'rpm' ? 700 : k === 'tf' ? 1 : 0, minValue: -20000, maxValue: 20000, automationRate: 'k-rate' })); }
    constructor(o) { super(); this.c = new Core(sampleRate); this.t = {}; const k = o && o.processorOptions && o.processorOptions.type; if (k && this.c.set) this.c.set(k); this.port.onmessage = m => { if (m.data.type && this.c.set) this.c.set(m.data.type); }; }
    process(inp, out, p) { const o = out[0], t = this.t; for (const k in p) t[k] = p[k][0]; if (t.vol < .0005 && this.c.vol < .0005) return true; this.c.run(o[0], o[1] || o[0], o[0].length, t); return true; }   // silent = nothing to compute
  });
  def('car-engine', Engine, KE); def('car-road', Road, KR);
}
if (typeof module !== 'undefined' && module.exports) module.exports = AS; else if (typeof window !== 'undefined') window.AUTOSOUND = AS;
})(typeof globalThis !== 'undefined' ? globalThis : this);
