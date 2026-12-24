/* si/strelil — UI a online synchronizácia (Supabase RPC cez fetch, bez SDK)
   Hracia obrazovka v štýle digitálnej kartovej hry: ruka do oblúka, ťahanie kariet
   so šípkou na cieľ, okrúhle portréty hráčov, detaily až po ťuknutí. */
(function () {
  'use strict';
  const E = window.StrelilEngine;
  const BASE = 'https://znsrokpaoczljisaoulu.supabase.co/rest/v1/rpc/';
  const KEY = 'sb_publishable_9bRi6q6rnTTr5_Rszk5IiQ_MBBoti45';
  const URL_SELF = 'https://durica.si/strelil/';

  // ---------- pamäť ----------
  const ls = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) {} return null; };
  let myId = ls('strelil_id');
  if (!myId) { myId = 'p' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4); ls('strelil_id', myId); }
  const me = { id: myId, name: ls('strelil_name') || '' };

  // ---------- stav ----------
  let S = null, VER = 0, SEEN = {}, skew = 0, code = null;
  let busy = false, driveTimer = null, tickTimer = null, netBad = 0, joining = false;
  let TV = false; // režim veľkej obrazovky (len pozerá)
  const ui = { dist: false, sheet: null, role: false, sound: ls('strelil_sound') !== '0', lastFx: 0, lastChat: 0, multi: [], firstState: true, play: null, resp: null, pickSel: null, charSel: null };

  // ---------- jazyky (texty sú v lang/*.js) ----------
  const LANG_LIST = [['sk', '🇸🇰', 'Slovenčina'], ['cs', '🇨🇿', 'Čeština'], ['en', '🇬🇧', 'English'], ['hu', '🇭🇺', 'Magyar'], ['pl', '🇵🇱', 'Polski'], ['zh', '🇨🇳', '中文'], ['ja', '🇯🇵', '日本語'], ['tlh', '⚔️', 'tlhIngan Hol']];
  const LS = window.STRELIL_LANG = window.STRELIL_LANG || {};
  function guessLang() {
    const saved = ls('strelil_lang'); if (saved && LANG_LIST.some(l => l[0] === saved)) return saved;
    const nav = ((navigator.languages && navigator.languages[0]) || navigator.language || 'sk').toLowerCase();
    const m = { sk: 'sk', cs: 'cs', cz: 'cs', en: 'en', hu: 'hu', pl: 'pl', zh: 'zh', ja: 'ja' }[nav.slice(0, 2)];
    return m || 'sk';
  }
  let LANG = guessLang();
  const fmt = (str, p) => p ? String(str).replace(/\{(\w+)\}/g, (m, k) => p[k] != null ? p[k] : '') : String(str);
  function t(k, p) { const L = LS[LANG]; let v = L && L.ui && L.ui[k]; if (v == null) v = LS.sk && LS.sk.ui[k]; if (v == null) v = k; return fmt(v, p); }
  // lokalizované kópie dát z enginu (názvy a popisy kariet, postáv, rolí…)
  const D = { CARDS: {}, CHARS: {}, ROLES: {}, EVENTS: {}, ITEMS: {} };
  function buildD() {
    const L = LS[LANG] || {};
    const mk = (src, tr, f) => { const out = {}; Object.keys(src).forEach(k => { const o = Object.assign({}, src[k]); const x = tr && tr[k]; if (x) f(o, x); out[k] = o; }); return out; };
    D.CARDS = mk(E.CARDS, L.cards, (o, x) => { o.n = x[0]; o.s = x[1]; o.d = x[2]; });
    D.CHARS = mk(E.CHARS, L.chars, (o, x) => { o.n = x[0]; o.d = x[1]; });
    D.ROLES = mk(E.ROLES, L.roles, (o, x) => { o.n = x[0]; o.d = x[1]; });
    D.EVENTS = mk(E.EVENTS, L.events, (o, x) => { o.n = x[0]; o.d = x[1]; });
    D.ITEMS = mk(E.ITEMS, L.items, (o, x) => { o.n = x[0]; o.d = x[1]; });
  }
  function loadLang(code, done) {
    if (LS[code] || code === 'sk') { done(); return; }
    const sc = document.createElement('script'); sc.src = 'lang/' + code + '.js?v=5';
    sc.onload = done; sc.onerror = () => { LANG = 'sk'; done(); };
    document.head.appendChild(sc);
  }
  function setLang(code) {
    loadLang(code, () => {
      LANG = LS[code] || code === 'sk' ? code : 'sk'; ls('strelil_lang', LANG);
      document.documentElement.lang = LANG === 'tlh' ? 'tlh' : LANG;
      buildD(); mode = null;
      const g = $('#gallery'); if (g && !g.hidden) g.hidden = true;
      render(); if (ui.sheet) renderSheet();
    });
  }
  function langPicker() { return '<div class="langs">' + LANG_LIST.map(l => '<button class="lang' + (l[0] === LANG ? ' on' : '') + '" data-lang="' + l[0] + '" title="' + esc(l[2]) + '"><span>' + l[1] + '</span><small>' + esc(l[2]) + '</small></button>').join('') + '</div>'; }
  function bindLangs(root) { (root || document).querySelectorAll('[data-lang]').forEach(b => b.onclick = () => { snd('pick'); setLang(b.getAttribute('data-lang')); }); }
  // text záznamu z priebehu hry (nové záznamy sú kľúč + parametre, staré obyčajný text)
  const clTxt = arr => (arr || []).map(c => (D.CARDS[c.t] ? D.CARDS[c.t].n : '?') + ' ' + (E.RANK_N[c.r] || c.r) + E.SUIT_IC[c.s]).join(' / ');
  function logText(l) {
    if (!l) return '';
    if (l.m != null && !l.key) return l.m;
    const P = Object.assign({}, l.p || {});
    if (P.c && D.CARDS[P.c]) { P.ic = P.ic || D.CARDS[P.c].ic; P.c = P.c0 && D.CARDS[P.c0] ? t('l.as', { a: D.CARDS[P.c0].n, b: D.CARDS[P.c].n }) : D.CARDS[P.c].n; }
    if (P.r && D.ROLES[P.r]) P.r = D.ROLES[P.r].n;
    if (P.e && D.EVENTS[P.e]) { P.ei = D.EVENTS[P.e].ic; P.en = D.EVENTS[P.e].n; P.ed = D.EVENTS[P.e].d; }
    if (P.it && D.ITEMS[P.it]) { P.ic = D.ITEMS[P.it].ic; P.it = D.ITEMS[P.it].n; }
    if (P.cl) P.cl = clTxt(P.cl);
    if (P.why && D.CARDS[P.why]) P.why = D.CARDS[P.why].n;
    if (P.ok != null) P.ok = P.ok ? '✔' : '✘';
    return t(l.key, P);
  }
  const errText = e => e.game ? t(e.key || e.message, e.prm) : t('toast.err', { m: e.message });

  const $ = s => document.querySelector(s);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const clone = o => JSON.parse(JSON.stringify(o));
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  // ---------- sieť ----------
  async function rpc(name, body, timeout) {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), timeout || 9000);
    try {
      const r = await fetch(BASE + name, {
        method: 'POST',
        headers: { apikey: KEY, Authorization: 'Bearer ' + KEY, 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(body || {}), signal: ctrl.signal, cache: 'no-store',
      });
      if (!r.ok) throw new Error('http_' + r.status);
      return await r.json();
    } finally { clearTimeout(t); }
  }
  const srvNow = () => Date.now() / 1000 + skew;
  function online(pid) { if (pid === me.id) return true; const t = SEEN[pid]; return !!t && srvNow() - t < 15; }
  function offlineLong(pid) { const t = SEEN[pid]; return !t || srvNow() - t > 45; }

  async function tick() {
    clearTimeout(tickTimer);
    if (!code) return;
    try {
      const r = await rpc('strelil_sync', { p_code: code, p_pid: me.id, p_since: VER });
      netBad = 0;
      if (!r.ok) { if (r.err === 'no_room') { toast(t('toast.noRoom', { c: code })); leaveRoom(); return; } }
      else {
        SEEN = r.seen || {}; skew = r.now - Date.now() / 1000;
        if (r.state && r.version > VER) { S = r.state; VER = r.version; onState(); }
        else refreshOnline();
        drive();
      }
    } catch (e) { netBad++; if (netBad === 3) toast(t('toast.weakNet')); }
    tickTimer = setTimeout(tick, document.hidden ? 4000 : 900);
  }
  document.addEventListener('visibilitychange', () => { if (!document.hidden && code) tick(); });

  async function act(action, asPid, opt) {
    opt = opt || {};
    if (busy) return false;
    busy = true;
    try {
      for (let attempt = 0; attempt < (opt.bot ? 1 : 4); attempt++) {
        const base = clone(S);
        try { E.apply(base, asPid || me.id, action); }
        catch (e) { if (!opt.bot) toast(errText(e)); if (!e.game) console.error(e); return false; }
        let r;
        try { r = await rpc('strelil_put', { p_code: code, p_expected: VER, p_state: base }); }
        catch (e) { toast(t('toast.sendFail')); return false; }
        if (r.ok) { S = base; VER = r.version; onState(); return true; }
        if (r.err === 'conflict') {
          const f = await rpc('strelil_sync', { p_code: code, p_pid: me.id, p_since: 0 });
          if (f.ok && f.state) { S = f.state; VER = f.version; SEEN = f.seen || SEEN; onState(); }
          if (opt.bot) return false;
          continue;
        }
        toast(t('toast.roomGone')); return false;
      }
      return false;
    } finally { busy = false; }
  }

  // ---------- boty a autopilot (riadi ich prvý online človek) ----------
  function amDriver() {
    if (!S || !S.players) return false;
    const humans = S.players.filter(p => !p.bot).sort((a, b) => a.seat - b.seat);
    const d = humans.find(p => online(p.id));
    return !!d && d.id === me.id;
  }
  function drive() {
    if (TV || !S || busy || driveTimer || (S.phase !== 'play' && S.phase !== 'chars')) return;
    if (!amDriver()) return;
    const w = E.waitingFor(S);
    for (const pid of w) {
      const p = E.P(S, pid);
      if (!p) continue;
      const auto = p.bot || (pid !== me.id && offlineLong(pid));
      if (!auto) continue;
      const h = S.q[0];
      // boty hrajú pomalšie a počkajú, kým dobehnú efekty, nech to všetci stihnú vidieť
      const delay = (p.bot ? (h && h.pid === pid ? 1900 : (S.stage === 'play' && S.turnPid === pid && !h ? 2800 : 2000)) : 1200) + fxBusy();
      driveTimer = setTimeout(async () => {
        driveTimer = null;
        if (!S || busy || E.waitingFor(S).indexOf(pid) < 0) return;
        if (drag || fxBusy() > 400) { drive(); return; } // počas ťahania karty a efektov nič nemeníme
        const a = E.botAct(S, pid);
        if (a) await act(a, pid, { bot: true });
        drive();
      }, delay);
      return;
    }
  }

  // ---------- zvuky ----------
  let AC = null;
  function snd(kind) {
    if (!ui.sound) return;
    if (SFX[kind]) { try { SFX[kind](); } catch (e) {} return; }
    try {
      AC = AC || new (window.AudioContext || window.webkitAudioContext)();
      const t = AC.currentTime;
      const g = AC.createGain(); g.connect(AC.destination);
      if (kind === 'shot' || kind === 'boom' || kind === 'swoosh') {
        const len = kind === 'boom' ? 0.9 : kind === 'swoosh' ? 0.18 : 0.25;
        const b = AC.createBuffer(1, AC.sampleRate * len, AC.sampleRate); const d = b.getChannelData(0);
        for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (kind === 'swoosh' ? Math.sin(Math.PI * i / d.length) * 0.4 : Math.pow(1 - i / d.length, kind === 'boom' ? 2 : 4));
        const src = AC.createBufferSource(); src.buffer = b;
        const f = AC.createBiquadFilter(); f.type = kind === 'swoosh' ? 'bandpass' : 'lowpass'; f.frequency.value = kind === 'boom' ? 600 : kind === 'swoosh' ? 1800 : 2400;
        src.connect(f); f.connect(g); g.gain.setValueAtTime(kind === 'boom' ? 0.9 : 0.5, t); src.start(t);
        return;
      }
      const o = AC.createOscillator(); o.connect(g);
      const seq = { card: [[520, 0.05]], pick: [[700, 0.04]], hit: [[140, 0.15], [90, 0.15]], turn: [[523, 0.1], [659, 0.1], [880, 0.18]], dodge: [[900, 0.05], [1300, 0.07]], win: [[523, 0.12], [659, 0.12], [784, 0.12], [1046, 0.3]], death: [[300, 0.2], [200, 0.2], [120, 0.4]], event: [[392, 0.15], [523, 0.25]] }[kind] || [[440, 0.05]];
      o.type = kind === 'hit' || kind === 'death' ? 'sawtooth' : 'triangle';
      let tt = t; seq.forEach(([f, d]) => { o.frequency.setValueAtTime(f, tt); tt += d; });
      g.gain.setValueAtTime(kind === 'pick' ? 0.05 : 0.12, t); g.gain.exponentialRampToValueAtTime(0.001, tt + 0.05);
      o.start(t); o.stop(tt + 0.06);
    } catch (e) {}
  }
  const buzz = ms => { try { navigator.vibrate && navigator.vibrate(ms); } catch (e) {} };

  // ---------- KARTY (vizuál) ----------
  const ART = {
    vystrel: ['#ffb057', '#a3270f'], vedla: ['#bfe6ff', '#3d77a8'], pivo: ['#ffe08a', '#a8661a'], krcma: ['#f3b67a', '#6b3216'], dostavnik: ['#f7d29a', '#8a5426'], vlak: ['#ffe7a0', '#6b5530'],
    vreckar: ['#d8c8ff', '#4a3488'], sabotaz: ['#ffb0a0', '#7a1e1e'], suboj: ['#ffd08a', '#8a3a10'], gulomet: ['#ff8a5a', '#4a0c06'], prepad: ['#ffc98a', '#7a4214'], jarmok: ['#c8f2b0', '#3a6a2a'],
    sud: ['#e8c49a', '#5a3818'], dynamit: ['#ff7a4a', '#3a0c04'], basa: ['#cfd6dd', '#36404c'], mustang: ['#f6dca8', '#7a5424'], dalekohlad: ['#b8ecff', '#235a80'], ukryt: ['#d8d0c0', '#4a4436'],
    past: ['#ffcf9a', '#8a3a1a'], uskok: ['#c9f0ff', '#2a6a8a'], odstrelovac: ['#ffd9a8', '#5a2a10'], whisky: ['#ffd27a', '#6a3a0a'], bitka: ['#ffc0a0', '#6a2a1a'],
  };
  const WEAPON_ART = ['#e6e2da', '#3a3836'];
  function artOf(k) { const d = E.CARDS[k]; return ART[k] || (d && d.c === 'w' ? WEAPON_ART : ['#f0d8a8', '#6a4a2a']); }
  function hashHue(s) { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return Math.abs(h) % 360; }
  function charArt(k) { const h = hashHue(k); return ['hsl(' + h + ',70%,78%)', 'hsl(' + ((h + 30) % 360) + ',45%,28%)']; }

  // univerzálna karta: o = { w, kind, emo, a1, a2, name, orig, text, gem, gemRed, rng, hp, band, cls, attrs, x }
  const AR = window.StrelilArt;
  const bg = u => " style='background-image:" + u + "'";
  // názov sa vždy zmestí na jeden riadok
  const nameSize = n => { let w = 0; for (const ch of String(n)) w += ch.charCodeAt(0) > 0x2e80 ? 1.05 : 0.6; return Math.max(0.5, Math.min(1.16, 6.5 / w)); };
  // dlhší text dostane menšie písmo, aby sa nikdy neorezal
  const txt = s => { s = String(s || ''); let w = 0; for (const ch of s) w += ch.charCodeAt(0) > 0x2e80 ? 1.8 : 1; return '<span style="--f:' + (w > 98 ? 0.68 : w > 76 ? 0.76 : w > 48 ? 0.87 : 1) + '">' + esc(s) + '</span>'; };
  function shell(o) {
    return '<div class="cc cc-' + (o.kind || 'b') + (o.x ? ' cc-x' : '') + ' ' + (o.cls || '') + '" style="--w:' + (o.w || 92) + 'px;--a1:' + o.a1 + ';--a2:' + o.a2 + '" ' + (o.attrs || '') + '>' +
      '<div class="cc-in">' +
      '<div class="cc-rib' + (o.gem ? '' : ' ctr') + '"><span style="font-size:' + nameSize(o.name).toFixed(2) + 'em">' + esc(o.name) + '</span></div>' +
      (o.pic ? '<div class="cc-art pic"' + bg(o.pic) + '></div>' : '<div class="cc-art"><i class="cc-sun"></i><i class="cc-mesa"></i><span class="cc-emo">' + o.emo + '</span></div>') +
      (o.gem ? '<div class="cc-gem' + (o.gemRed ? ' red' : '') + '">' + o.gem + '</div>' : '') +
      (o.rng ? '<div class="cc-rng" title="' + esc(t('card.range')) + '">' + o.rng + '</div>' : '') +
      (o.hp ? '<div class="cc-hp">' + o.hp + '</div>' : '') +
      '<div class="cc-txt">' + txt(o.text) + '</div>' + (o.long ? '<div class="cc-txt long">' + txt(o.long) + '</div>' : '') +
      (o.band ? '<div class="cc-band">' + esc(o.band) + '</div>' : '') +
      '</div><i class="cc-shine"></i></div>';
  }
  const kindBand = c => c === 'm' ? t('band.m') : c === 'w' ? t('band.w') : '';
  function cardFace(k, opt) {
    opt = opt || {};
    const d = D.CARDS[k]; const a = artOf(k);
    const c = opt.cid != null && S && S.cards[opt.cid] ? S.cards[opt.cid] : null;
    return shell({ w: opt.w, kind: d.c, pic: AR.card(k), emo: d.ic, a1: a[0], a2: a[1], name: d.n, orig: d.o, text: opt.full ? d.d : d.s, long: opt.both ? d.d : '',
      gem: c ? (E.RANK_N[c.r] || c.r) + '<small>' + E.SUIT_IC[c.s] + '</small>' : '', gemRed: c && (c.s === 'h' || c.s === 'd'),
      rng: d.r || '', band: opt.band === false ? '' : kindBand(d.c), cls: opt.cls, attrs: opt.attrs, x: d.x });
  }
  function cardEl(cid, opt) { return cardFace(S.cards[cid].t, Object.assign({ cid }, opt || {})); }
  function charFace(k, opt) {
    opt = opt || {};
    const d = D.CHARS[k]; const a = charArt(k);
    return shell({ w: opt.w, kind: 'ch', pic: AR.char(k), emo: d.ic, a1: a[0], a2: a[1], name: d.n, orig: d.o, text: d.d, hp: (d.hp + (opt.extraHp || 0)), band: t('band.char'), cls: opt.cls, attrs: opt.attrs, x: d.x });
  }
  function roleFace(k, opt) {
    opt = opt || {};
    const d = D.ROLES[k]; const A = { serif: ['#ffe9a8', '#a8761a'], pomocnik: ['#cfe3ff', '#2e5a8a'], bandita: ['#ffb8a8', '#7a1a12'], odpadlik: ['#d4f0c0', '#2e5a22'] }[k];
    return shell({ w: opt.w, kind: 'role', pic: AR.role(k), emo: d.ic, a1: A[0], a2: A[1], name: d.n, orig: d.o, text: d.d, band: t('band.role'), cls: opt.cls, attrs: opt.attrs });
  }
  function eventFace(k, opt) { opt = opt || {}; const d = D.EVENTS[k]; return shell({ w: opt.w, kind: 'ev', emo: d.ic, a1: '#ffe2a0', a2: '#8a5a10', name: d.n, orig: d.o, text: d.d, band: t('band.event'), cls: opt.cls, attrs: opt.attrs }); }
  function itemFace(k, opt) { opt = opt || {}; const d = D.ITEMS[k]; return shell({ w: opt.w, kind: 'it', emo: d.ic, a1: '#fff0b0', a2: '#7a5a10', name: d.n, text: d.d + (d.once ? ' ' + t('item.once') : ''), rng: d.cost, band: t('band.shop'), cls: opt.cls, attrs: opt.attrs }); }

  // ---------- FYZIKA KARIET (pružiny) ----------
  // Každá karta je teleso: poloha, mierka a natočenie idú k cieľu cez pružinu, takže má váhu,
  // zotrvačnosť a pri pohybe sa nakláňa. Slučka beží, len kým sa niečo hýbe.
  const CALM = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  const K_HAND = [230, 25], K_DRAG = [620, 40], K_CAST = [170, 22];
  const active = new Set();
  let rafId = 0, lastT = 0;
  function mkBody(el, o) {
    const b = Object.assign({ el, w: 100, h: 142, k: K_HAND, tilt: 1, local: false }, o || {});
    b.p = Object.assign({ x: 0, y: 0, s: 1, r: 0, rx: 0, ry: 0 }, o && o.p);
    b.g = Object.assign({}, b.p); b.v = { x: 0, y: 0, s: 0, r: 0, rx: 0, ry: 0 };
    paint(b); return b;
  }
  function aimBody(b, g, k) { Object.assign(b.g, g); if (k) b.k = k; wake(b); }
  function wake(b) { active.add(b); kick(); }
  function kick() { if (!rafId) { lastT = performance.now(); rafId = requestAnimationFrame(frame); } }
  function stepBody(b, dt) {
    const p = b.p, g = b.g, v = b.v, k = CALM ? 900 : b.k[0], c = CALM ? 60 : b.k[1];
    for (const a of ['x', 'y', 's']) { v[a] += (k * (g[a] - p[a]) - c * v[a]) * dt; p[a] += v[a] * dt; }
    const tl = CALM ? 0 : b.tilt;
    const ang = { r: g.r + clamp(v.x * 0.007, -11, 11) * tl, ry: g.ry + clamp(v.x * 0.024, -34, 34) * tl, rx: g.rx - clamp(v.y * 0.022, -30, 30) * tl };
    for (const a of ['r', 'rx', 'ry']) { v[a] += (190 * (ang[a] - p[a]) - 17 * v[a]) * dt; p[a] += v[a] * dt; }
  }
  function paint(b) {
    const p = b.p;
    b.el.style.transform = 'translate3d(' + (p.x - b.w / 2).toFixed(2) + 'px,' + (p.y - b.h / 2).toFixed(2) + 'px,0) perspective(900px) rotateZ(' + p.r.toFixed(2) + 'deg) rotateX(' + p.rx.toFixed(2) + 'deg) rotateY(' + p.ry.toFixed(2) + 'deg) scale(' + Math.max(0.01, p.s).toFixed(4) + ')';
    const back = Math.cos(p.ry * Math.PI / 180) < 0;
    if (back !== b.back) { b.back = back; b.el.classList.toggle('back', back); }
  }
  function atRest(b) {
    const p = b.p, g = b.g, v = b.v;
    return Math.abs(v.x) + Math.abs(v.y) < 3 && Math.abs(g.x - p.x) + Math.abs(g.y - p.y) < 0.3 && Math.abs(g.s - p.s) < 0.002 && Math.abs(v.s) < 0.01 &&
      Math.abs(g.r - p.r) + Math.abs(g.rx - p.rx) + Math.abs(g.ry - p.ry) < 0.25 && Math.abs(v.r) + Math.abs(v.rx) + Math.abs(v.ry) < 1.5;
  }
  function frame(now) {
    const dt = Math.min(0.034, Math.max(0.001, (now - lastT) / 1000)); lastT = now;
    const n = Math.ceil(dt / 0.005);
    active.forEach(b => {
      for (let i = 0; i < n; i++) stepBody(b, dt / n);
      if (atRest(b)) { Object.assign(b.p, b.g); active.delete(b); }
      paint(b);
    });
    stepAim(dt);
    rafId = active.size || aim ? requestAnimationFrame(frame) : 0;
  }
  const BACK_IN = '<div class="cc-back"><i>★</i></div>';
  // voľná karta nad stolom (súradnice obrazovky)
  function freeCard(html, w, p, cls) {
    const box = document.createElement('div'); box.className = 'phys ' + (cls || ''); box.style.setProperty('--w', w + 'px');
    box.innerHTML = html + '<div class="cardback pback" style="--w:' + w + 'px"><i>★</i></div>';
    $('#fxlayer').appendChild(box);
    return mkBody(box, { w, h: w * 1.42, k: K_CAST, p });
  }
  function killBody(b) { active.delete(b); b.el.remove(); }
  function toLocal(b, pt) { if (!b.local) return pt; const r = $('#hand').getBoundingClientRect(); return { x: pt.x - r.left, y: pt.y - r.top }; }

  // ---------- toasty a efekty ----------
  function toast(msg, kind) {
    const el = document.createElement('div'); el.className = 'toast ' + (kind || ''); el.textContent = msg;
    $('#toasts').appendChild(el);
    setTimeout(() => el.classList.add('out'), 2600); setTimeout(() => el.remove(), 3100);
    while ($('#toasts').children.length > 3) $('#toasts').firstChild.remove();
  }
  function seatEl(pid) { return document.querySelector('[data-seat="' + pid + '"]'); }
  function centerOf(el) { const r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, r }; }
  function floatAt(pid, text, cls) {
    const el = seatEl(pid); if (!el) return;
    const c = centerOf(el);
    const f = document.createElement('div'); f.className = 'float ' + (cls || ''); f.textContent = text;
    f.style.left = c.x + 'px'; f.style.top = c.y + 'px';
    $('#fxlayer').appendChild(f); setTimeout(() => f.remove(), 1400);
  }
  function flashSeat(pid, cls) { const el = seatEl(pid); if (!el) return; el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); setTimeout(() => el.classList.remove(cls), 900); }
  function stageCenter() { const m = $('#mid'); if (m) { const c = centerOf(m); return { x: c.x, y: c.y }; } return { x: innerWidth / 2, y: innerHeight * 0.45 }; }
  function seatPt(pid) { const s = seatEl(pid); if (!s) return pid === me.id ? { x: innerWidth / 2, y: innerHeight - 60 } : stageCenter(); const c = centerOf(s.querySelector('.pt-ring') || s); return { x: c.x, y: c.y }; }
  function spotPt(sel) { const e = document.querySelector(sel); if (!e) return stageCenter(); const c = centerOf(e); return { x: c.x, y: c.y, w: c.r.width }; }
  const discardPt = () => { const e = document.querySelector('#discard') || document.querySelector('.discard'); if (!e) return Object.assign(stageCenter(), { w: 80 }); const c = centerOf(e); return { x: c.x, y: c.y, w: parseFloat(getComputedStyle(e).getPropertyValue('--w')) || 80 }; };
  // zahraná karta: priletí do stredu, všetci si ju prečítajú, potom dopadne na kôpku alebo pred hráča
  const casts = new Map(); // moje karty, ktoré už letia z ruky (cid -> teleso)
  function revealCard(f, opt) {
    const d = E.CARDS[f.card]; if (!d || !$('#fxlayer')) return;
    const mine = f.pid === me.id;
    const c = stageCenter();
    let b = null, W;
    if (mine) for (const [cid, x] of casts) if (S.cards[cid] && S.cards[cid].t === f.card) { b = x; casts.delete(cid); break; }
    if (b) W = b.w;
    else {
      W = Math.min(TV ? 260 : 170, innerWidth * 0.42, innerHeight * 0.24);
      const s = seatPt(f.pid);
      b = freeCard(cardFace(f.card, { w: W, full: true }), W, { x: s.x, y: s.y, s: 0.22, ry: 180, r: -12 });
    }
    const lc = toLocal(b, c);
    aimBody(b, { x: lc.x, y: lc.y, s: mine ? 0.8 : 1, r: 0, rx: 0, ry: 0 }, K_CAST);
    snd('swoosh');
    let cap = null;
    if (!mine) {
      const a = E.P(S, f.pid), q = f.target && E.P(S, f.target);
      cap = document.createElement('div'); cap.className = 'cap';
      cap.innerHTML = '<b>' + esc(a ? a.name : '') + '</b>' + (q ? ' <i>➜</i> <b class="' + (q.id === me.id ? 'you' : '') + '">' + esc(q.name) + '</b>' : '');
      cap.style.left = c.x + 'px'; cap.style.top = (c.y + W * 0.71 + 8) + 'px';
      $('#fxlayer').appendChild(cap);
    }
    const hit = mine ? 330 : 800, go = mine ? 760 : opt && opt.quick ? 1000 : 1550;
    if (opt && opt.onShow) setTimeout(() => opt.onShow(c), hit);
    setTimeout(() => {
      if (cap) cap.remove();
      const onTable = d.c !== 'b' && !(f.as && E.CARDS[f.as].c === 'b') && !(opt && opt.quick);
      const who = f.card === 'basa' && f.target ? f.target : f.pid;
      const to = onTable ? (who === me.id && document.querySelector('#myboard') ? spotPt(d.c === 'w' ? '#weapon' : '#myboard') : seatPt(who)) : discardPt();
      const lt = toLocal(b, to);
      aimBody(b, { x: lt.x, y: lt.y, s: onTable ? 0.2 : (to.w || 80) / b.w, r: onTable ? 0 : pileRot(S.discard[S.discard.length - 1] || 0) }, [260, 27]);
      setTimeout(() => { snd('thud'); if (onTable) flashSeat(who, 'landed'); else landTop(f.card); killBody(b); }, 330);
    }, go);
  }
  const pileRot = cid => ((cid * 47) % 23) - 11;
  function landTop(key) { for (let i = S.discard.length - 1; i >= Math.max(0, S.discard.length - 8); i--) if (S.cards[S.discard[i]].t === key) { ui.topN = i + 1; break; } drawPile(); }
  // projektil: zásah, alebo tesne vedľa
  function bullet(fromPid, toPid, miss, ic) {
    const a = seatPt(fromPid), b0 = seatPt(toPid); const fl = $('#fxlayer');
    const dx = b0.x - a.x, dy = b0.y - a.y, L = Math.hypot(dx, dy) || 1;
    const b = miss ? { x: b0.x + dx / L * 130 - dy / L * 46, y: b0.y + dy / L * 130 + dx / L * 46 } : b0;
    const el = document.createElement('div'); el.className = 'bullet' + (ic ? ' ic' : ''); if (ic) el.textContent = ic; fl.appendChild(el);
    const an = Math.atan2(b.y - a.y, b.x - a.x);
    const tf = p => 'translate(' + p.x + 'px,' + p.y + 'px) rotate(' + an + 'rad)';
    el.animate([{ transform: tf(a), opacity: 1 }, { transform: tf(b), opacity: miss ? 0 : 1 }], { duration: miss ? 330 : 210, easing: 'linear' }).onfinish = () => el.remove();
    const s = seatEl(fromPid), art = s && s.querySelector('.pt-ring');
    if (art) art.animate([{ transform: 'none' }, { transform: 'translate(' + (-dx / L * 12) + 'px,' + (-dy / L * 12) + 'px) scale(1.05)', offset: 0.25 }, { transform: 'none' }], { duration: 380, easing: 'cubic-bezier(.2,.9,.3,1.3)' });
    sparks(a, 5, '#ffe08a');
    return { x: dx / L, y: dy / L };
  }
  function sparks(p, n, col) {
    if (CALM) return; const fl = $('#fxlayer');
    for (let i = 0; i < n; i++) {
      const e = document.createElement('i'); e.className = 'spark'; e.style.background = col; e.style.left = p.x + 'px'; e.style.top = p.y + 'px'; fl.appendChild(e);
      const an = Math.random() * 6.283, d = 26 + Math.random() * 46;
      e.animate([{ transform: 'translate(-50%,-50%) scale(1)', opacity: 1 }, { transform: 'translate(' + Math.cos(an) * d + 'px,' + (Math.sin(an) * d + 18) + 'px) scale(.2)', opacity: 0 }], { duration: 380 + Math.random() * 260, easing: 'cubic-bezier(.1,.8,.4,1)' }).onfinish = () => e.remove();
    }
  }
  function recoil(pid, dir, side) {
    const s = seatEl(pid), r = s && s.querySelector('.pt-ring'); if (!r) return;
    const x = side ? -dir.y * 26 : dir.x * 18, y = side ? dir.x * 26 : dir.y * 18;
    r.animate([{ transform: 'none' }, { transform: 'translate(' + x + 'px,' + y + 'px) rotate(' + (side ? 8 : 5) + 'deg)', offset: 0.2 }, { transform: 'translate(' + (-x * 0.35) + 'px,' + (-y * 0.35) + 'px)', offset: 0.5 }, { transform: 'none' }], { duration: side ? 620 : 520, easing: 'ease-out' });
  }
  function splat(pid, txt, cls) {
    const c = seatPt(pid); const e = document.createElement('div'); e.className = 'splat ' + (cls || ''); e.innerHTML = '<b>' + esc(txt) + '</b>';
    e.style.left = c.x + 'px'; e.style.top = c.y + 'px'; $('#fxlayer').appendChild(e); setTimeout(() => e.remove(), 1250);
  }
  // životy na portréte klesnú až vtedy, keď zásah naozaj dopadne
  const pendHit = {}, pendDead = {}, lastSrc = {};
  const shownHp = p => p.alive || pendDead[p.id] ? Math.min(p.maxHp, Math.max(pendDead[p.id] ? 1 : 0, p.hp + (pendHit[p.id] || 0))) : 0;
  const shownAlive = p => p.alive || !!pendDead[p.id];
  function patchHp(pid) { const p = E.P(S, pid), s = seatEl(pid), h = s && s.querySelector('.pt-hp'); if (!p || !h || !shownAlive(p)) return; h.textContent = shownHp(p); h.classList.remove('bump'); void h.offsetWidth; h.classList.add('bump'); }
  // červená stopa výstrelu k cieľu
  function tracer(from, toPid) {
    const t = seatEl(toPid); if (!t) return;
    const c = centerOf(t.querySelector('.pt-ring') || t);
    { const L = Math.hypot(c.x - from.x, c.y - from.y) || 1, m = Math.min(95, L * 0.45); from = { x: from.x + (c.x - from.x) / L * m, y: from.y + (c.y - from.y) / L * m }; }
    const svg = $('#fxsvg'); if (!svg) return;
    const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    const mx = (from.x + c.x) / 2, my = Math.min(from.y, c.y) - 60;
    p.setAttribute('d', 'M' + from.x + ',' + from.y + ' Q' + mx + ',' + my + ' ' + c.x + ',' + c.y);
    p.setAttribute('class', 'tracer');
    svg.appendChild(p);
    const len = p.getTotalLength(); p.style.strokeDasharray = len; p.style.strokeDashoffset = len;
    p.animate([{ strokeDashoffset: len }, { strokeDashoffset: 0, offset: 0.55 }, { strokeDashoffset: -len }], { duration: 950, easing: 'ease-out' }).onfinish = () => p.remove();
  }
  function banner(txt, sub, cls) {
    const f = document.createElement('div'); f.className = 'banner ' + (cls || '');
    f.innerHTML = '<div class="bn-t">' + esc(txt) + '</div>' + (sub ? '<div class="bn-s">' + esc(sub) + '</div>' : '');
    $('#fxlayer').appendChild(f); setTimeout(() => f.remove(), 2600);
  }
  function showEvent(k) {
    const f = document.createElement('div'); f.className = 'evpop';
    f.innerHTML = eventFace(k, { w: Math.min(220, innerWidth * 0.56) });
    $('#fxlayer').appendChild(f); setTimeout(() => f.remove(), 3600);
  }

  function playFx(list) {
    const fresh = list.filter(f => f.i > ui.lastFx);
    if (!fresh.length) return [];
    ui.lastFx = fresh[fresh.length - 1].i;
    if (ui.firstState) return [];
    // keď je rad príliš dlhý (napr. po výpadku), staré efekty preskočíme
    let list2 = fresh.slice(-10);
    if (fxBusy() > 14000) list2 = list2.filter(f => f.t === 'death' || f.t === 'win');
    list2.forEach(f => {
      if (f.t === 'hit') pendHit[f.pid] = (pendHit[f.pid] || 0) + f.n;
      if (f.t === 'death') pendDead[f.pid] = 1;
      queueFx(fxMs(f), () => runFx(f));
    });
    return fresh;
  }
  // ---------- dramatické efekty, jeden po druhom ----------
  let fxEnd = 0;
  const FX_MS = { play: 2000, hit: 1050, dodge: 1050, block: 1000, boom: 2000, death: 5600, check: 2900, event: 3800, win: 3000 };
  const QUICK = ['vedla', 'uskok'];
  const fxMs = f => f.t === 'play' ? (f.pid === me.id ? 1150 : QUICK.indexOf(f.card) >= 0 ? 1400 : 1950) : FX_MS[f.t] || 900;
  function fxBusy() { return Math.max(0, fxEnd - Date.now()); }
  function queueFx(ms, fn) { const now = Date.now(); const at = Math.max(now, fxEnd); fxEnd = at + ms; setTimeout(() => { if (S) fn(); }, at - now); }
  function runFx(f) {
    const name = id => { const p = E.P(S, id); return p ? p.name : ''; };
    if (f.t === 'play') {
      const key = f.as || f.card;
      const shot = ['vystrel', 'past', 'odstrelovac'].indexOf(key) >= 0;
      const quick = QUICK.indexOf(f.card) >= 0 && !f.as;
      if (shot && f.target) lastSrc[f.target] = { pid: f.pid };
      if (key === 'gulomet' || key === 'prepad') {
        const others = S.players.filter(q => shownAlive(q) && q.id !== f.pid);
        others.forEach(q => { lastSrc[q.id] = { pid: f.pid, ic: key === 'prepad' ? '🏹' : '' }; });
        revealCard(f, { onShow: c => { others.forEach((q, i) => setTimeout(() => { tracer(c, q.id); flashSeat(q.id, 'aimed'); snd(key === 'gulomet' ? 'shot' : 'swoosh'); }, i * 110)); shakeTable(); if (f.pid !== me.id) buzz([60, 40, 60, 40, 60]); } });
      } else {
        revealCard(f, { quick, onShow: c => {
          if (f.target) { tracer(c, f.target); flashSeat(f.target, 'aimed'); }
          if (key === 'suboj' && f.target) banner('🤺 ' + D.CARDS.suboj.n + '!', name(f.pid) + ' ⚔ ' + name(f.target), 'gold');
          if (f.target === me.id) { buzz([60, 40, 60]); if (shot) flashScreen(); }
        } });
      }
    }
    if (f.t === 'hit') {
      const ls0 = f.how !== 'dynamit' && f.how !== 'poludnie' && f.how !== 'suboj' && f.how ? lastSrc[f.pid] : null; let dir = { x: 0, y: 1 };
      if (ls0 && ls0.pid !== f.pid) { dir = bullet(ls0.pid, f.pid, false, ls0.ic); snd(ls0.ic ? 'swoosh' : 'shot'); }
      setTimeout(() => {
        pendHit[f.pid] = Math.max(0, (pendHit[f.pid] || 0) - f.n); patchHp(f.pid);
        recoil(f.pid, dir); splat(f.pid, '−' + f.n); sparks(seatPt(f.pid), 12, '#ff6a3c'); snd('hit');
        if (f.pid === me.id) { buzz(200); flashScreen(); shakeTable(); }
      }, ls0 ? 200 : 0);
    }
    if (f.t === 'dodge') { const l = lastSrc[f.pid]; if (l && l.pid !== f.pid) { const dir = bullet(l.pid, f.pid, true, l.ic); snd(l.ic ? 'swoosh' : 'shot'); recoil(f.pid, dir, true); } floatAt(f.pid, t('fx.dodge'), 'pos'); setTimeout(() => snd('dodge'), 160); }
    if (f.t === 'block') { const l = lastSrc[f.pid]; if (l && l.pid !== f.pid) { recoil(f.pid, bullet(l.pid, f.pid, false, l.ic)); snd('shot'); } floatAt(f.pid, '🦺', 'pos'); }
    if (f.t === 'boom') { showBoom(f.pid); }
    if (f.t === 'death') { delete pendDead[f.pid]; pendHit[f.pid] = 0; revealRole(f.pid, f.role, name(f.pid)); if (!drag) render(); }
    if (f.t === 'check') showCheck(f, name(f.pid));
    if (f.t === 'event') { snd('event'); showEvent(f.e); }
    if (f.t === 'win') { snd('win'); confetti(); }
  }
  // karty sa hýbu aj samé: ťahanie z balíčka, krádeže, odhadzovanie (porovná starý a nový stav)
  function whereAll(s) {
    const m = new Map(); s.deck.forEach(c => m.set(c, 'deck')); s.discard.forEach(c => m.set(c, 'disc'));
    s.players.forEach(p => { p.hand.forEach(c => m.set(c, 'h:' + p.id)); p.table.forEach(c => m.set(c, 't:' + p.id)); });
    (s.q || []).forEach(h => (h.cards || []).forEach(c => m.set(c, 'q'))); return m;
  }
  function placePt(w) { return w === 'deck' ? spotPt('.deck') : w === 'disc' ? discardPt() : w === 'q' || !w ? stageCenter() : seatPt(w.slice(2)); }
  function flights(prev, fresh) {
    if (!prev || prev.games !== S.games || prev.phase !== 'play') return;
    const A = ui.prevAt, B = whereAll(S);
    const played = {}; fresh.forEach(f => { if (f.t === 'play') played[f.card] = (played[f.card] || 0) + 1; });
    const list = [];
    B.forEach((to, c) => {
      const fr = A.get(c); if (!fr || fr === to || to === 'q' || to === 'deck' || to === 'h:' + me.id || fr === 'h:' + me.id) return;
      if (fr === 'deck' && to === 'disc') return; // ukáže ju „Ťah!“
      const ty = S.cards[c].t;
      if (fr[0] === 'h' && (to === 'disc' || to[0] === 't') && played[ty]) { played[ty]--; return; }
      list.push({ c, fr, to, hide: to[0] === 'h' && (fr === 'deck' || fr[0] === 'h') });
    });
    const at = fxBusy(); const W = TV ? 90 : 60;
    list.slice(0, 12).forEach((m, i) => setTimeout(() => {
      if (!S || !$('#fxlayer')) return;
      const a = placePt(m.fr), z = placePt(m.to);
      const b = freeCard(cardEl(m.c, { w: W, band: false }), W, { x: a.x, y: a.y, s: m.fr === 'deck' ? 0.9 : 0.5, ry: m.hide ? 180 : 0 });
      aimBody(b, { x: z.x, y: z.y, s: m.to === 'disc' ? z.w / W : 0.42, r: m.to === 'disc' ? pileRot(m.c) : 0 }, [150, 23]);
      snd('card'); setTimeout(() => { if (m.to === 'disc') { ui.topN = S.discard.length; drawPile(); } killBody(b); }, 520);
    }, at + i * 95));
    if (list.length) fxEnd = Math.max(Date.now(), fxEnd) + 380 + Math.min(12, list.length) * 95;
  }
  function shakeTable() { const tb = $('#table') || $('#tv'); if (!tb) return; tb.classList.remove('tshake'); void tb.offsetWidth; tb.classList.add('tshake'); setTimeout(() => tb.classList.remove('tshake'), 700); }
  function overlay(cls, html, ms) {
    const o = document.createElement('div'); o.className = 'dram ' + (cls || ''); o.innerHTML = html;
    $('#fxlayer').appendChild(o); requestAnimationFrame(() => o.classList.add('on'));
    setTimeout(() => { o.classList.remove('on'); o.classList.add('off'); }, ms - 450); setTimeout(() => o.remove(), ms);
    return o;
  }
  const BACK = w => '<div class="cardback" style="--w:' + w + 'px"><i>★</i></div>';
  // odhalenie roly po smrti: tma, bubny, otočenie karty
  function revealRole(pid, role, nm) {
    snd('death'); flashSeat(pid, 'shake'); floatAt(pid, '☠️', 'neg'); buzz([200, 80, 200]);
    const w = Math.min(TV ? 300 : 200, innerWidth * 0.5, (innerHeight - 190) / 1.42);
    const o = overlay('reveal', '<div class="dr-t">☠️ ' + esc(t('fx.died', { n: nm })) + '</div>' +
      '<div class="flip" style="--w:' + w + 'px"><div class="flip-in"><div class="face f1">' + BACK(w) + '</div><div class="face f2">' + roleFace(role, { w }) + '</div></div></div>' +
      '<div class="dr-s">' + esc(t('fx.whoWas')) + '</div>', FX_MS.death);
    setTimeout(() => snd('drumroll'), 500);
    setTimeout(() => { o.classList.add('flipped'); snd('reveal'); const s2 = o.querySelector('.dr-s'); if (s2) s2.textContent = t('fx.was', { r: D.ROLES[role].n }); o.classList.add('r-' + role); }, 2300);
  }
  // Ťah!: karty sa otočia v strede a ukážu výsledok
  function showCheck(f, nm) {
    const w = Math.min(TV ? 190 : 120, innerWidth * 0.3, (innerHeight - 260) / 1.42);
    const why = f.why && D.CARDS[f.why] ? D.CARDS[f.why].ic + ' ' + D.CARDS[f.why].n : '🎴';
    const cards = f.cards.map(c => '<div class="flip" style="--w:' + w + 'px"><div class="flip-in"><div class="face f1">' + BACK(w) + '</div><div class="face f2">' + cardEl(c, { w, band: false }) + '</div></div></div>').join('');
    const o = overlay('check', '<div class="dr-t">' + esc(t('fx.checkT', { n: nm })) + '</div><div class="dr-s">' + esc(why) + '</div><div class="ck-row">' + cards + '</div><div class="stamp ' + (f.ok ? 'ok' : 'no') + '">' + (f.ok ? '✔' : '✘') + '</div>', FX_MS.check);
    snd('tick');
    setTimeout(() => { o.classList.add('flipped'); snd('card'); }, 900);
    setTimeout(() => { o.classList.add('stamped'); snd(f.ok ? 'dodge' : 'hit'); }, 1650);
  }
  function showBoom(pid) {
    overlay('boom', '<div class="boom-b">💥</div>', 1400);
    setTimeout(() => { snd('boom'); shakeTable(); flashSeat(pid, 'shake'); floatAt(pid, '💥', 'neg'); buzz([100, 50, 300]); }, 150);
  }
  function confetti() {
    const L = $('#fxlayer'); const cols = ['#ffd75a', '#c4351f', '#f2e4c4', '#4f7d3a', '#3a6b98'];
    for (let i = 0; i < 70; i++) {
      const c = document.createElement('i'); c.className = 'conf';
      c.style.left = Math.random() * 100 + 'vw'; c.style.background = cols[i % cols.length];
      c.style.animationDelay = (Math.random() * 0.8) + 's'; c.style.animationDuration = (2 + Math.random() * 1.6) + 's';
      L.appendChild(c); setTimeout(() => c.remove(), 4600);
    }
  }
  function flashScreen() { const f = document.createElement('div'); f.className = 'redflash'; $('#fxlayer').appendChild(f); setTimeout(() => f.remove(), 600); }
  function chatFx() {
    const fresh = (S.chat || []).filter(c => c.i > ui.lastChat);
    if (!fresh.length) return;
    ui.lastChat = fresh[fresh.length - 1].i;
    if (ui.firstState) return;
    fresh.forEach(c => {
      const el = seatEl(c.pid); const p = E.P(S, c.pid);
      if (c.r) { if (c.pid !== me.id) playReaction(c.r); bigReact(c.pid, c.r); return; }
      if (c.v && c.pid !== me.id) playVoice(c.v);
      if (el && c.pid !== me.id) {
        const b = document.createElement('div'); b.className = 'bubble'; b.textContent = c.v ? '🎙️ ' + (c.d || '') + 's' : c.m;
        const r = el.getBoundingClientRect(); b.style.left = (r.left + r.width / 2) + 'px'; b.style.top = (r.bottom + 6) + 'px';
        $('#fxlayer').appendChild(b); setTimeout(() => b.remove(), 3500);
      } else if (c.pid !== me.id && p) toast(p.name + ': ' + c.m);
    });
  }

  // ---------- zmena stavu ----------
  let wasMyTurn = false, pendingRender = false, prevS = null, viewTm = null;
  function onState() {
    if (!S) return;
    const meP = E.P(S, me.id);
    if (prevS && prevS.games !== S.games) { [pendHit, pendDead, lastSrc].forEach(o => Object.keys(o).forEach(k => delete o[k])); ui.topN = null; }
    const myTurnNow = S.phase === 'play' && S.turnPid === me.id && S.stage === 'play';
    const turnStart = myTurnNow && !wasMyTurn && !ui.firstState;
    wasMyTurn = myTurnNow;
    if (ui.play) {
      if (!meP || meP.hand.indexOf(ui.play.card) < 0 || S.turnPid !== me.id || S.q.length || S.phase !== 'play') ui.play = null;
      else { const o = E.cardOptions(S, me.id, ui.play.card); ui.play.o = o; if (ui.play.target && (!o.ok || !o.targets || o.targets.indexOf(ui.play.target) < 0)) ui.play.target = null; if (ui.play.extra != null && meP.hand.indexOf(ui.play.extra) < 0) ui.play.extra = null; }
    }
    const hh = S.q && S.q[0];
    if (!hh || hh.pid !== me.id) { ui.resp = null; ui.pickSel = null; ui.multi = []; }
    else {
      if (ui.resp != null && (!meP || meP.hand.indexOf(ui.resp) < 0)) ui.resp = null;
      if (ui.pickSel != null && (!hh.cards || hh.cards.indexOf(ui.pickSel) < 0)) ui.pickSel = null;
      ui.multi = ui.multi.filter(c => meP && meP.hand.indexOf(c) >= 0);
    }
    if (ui.sheet && ['shop', 'ability', 'player', 'log'].indexOf(ui.sheet.kind) >= 0) renderSheet();
    if (!fxBusy()) ui.topN = prevS && S.discard.length >= prevS.discard.length ? prevS.discard.length : null;
    const fresh = playFx(S.fx || []);
    if (S.phase === 'play' || S.phase === 'over') {
      if (!ui.firstState) {
        flights(prevS, fresh);
        // vyliečenie nemá vlastný efekt, spoznáme ho podľa životov
        if (prevS && prevS.games === S.games) S.players.forEach(p => { const o = E.P(prevS, p.id); if (o && o.alive && p.alive && p.hp > o.hp && !pendHit[p.id]) { const n = p.hp - o.hp; setTimeout(() => { if (S) { splat(p.id, '+' + n, 'heal'); patchHp(p.id); } }, fxBusy()); } });
      }
      ui.drawAt = Date.now() + fxBusy() + (turnStart ? 900 : 0);
      if (turnStart) { setTimeout(() => { snd('turn'); buzz(80); banner(t('yourTurn'), '', 'gold'); }, fxBusy() + 60); fxEnd = Math.max(Date.now(), fxEnd) + 60; }
    }
    if (drag) pendingRender = true; else render();
    chatFx();
    ui.firstState = false; prevS = S; ui.prevAt = S.cards ? whereAll(S) : null;
    clearTimeout(viewTm);
    viewTm = setTimeout(() => { if (!S || mode !== 'game') return; ui.topN = null; if (!drag) render(); }, fxBusy() + 60);
    drive();
  }
  function refreshOnline() { document.querySelectorAll('[data-online]').forEach(el => el.classList.toggle('on', online(el.getAttribute('data-online')))); }

  // ---------- miestnosti ----------
  function randCode() { const A = 'ABCDEFGHJKLMNPRSTUVWXYZ'; let c = ''; for (let i = 0; i < 4; i++) c += A[Math.floor(Math.random() * A.length)]; return c; }
  async function createRoom() {
    const name = ($('#nm') && $('#nm').value.trim()) || me.name;
    if (!name) { toast(t('toast.name')); $('#nm') && $('#nm').focus(); return; }
    setName(name);
    for (let i = 0; i < 5; i++) {
      const c = randCode();
      const st = E.newRoom(c, me.id, name, Math.floor(Math.random() * 2e9));
      try { const r = await rpc('strelil_create', { p_code: c, p_state: st }); if (r.ok) { enterRoom(c); return; } }
      catch (e) { toast(t('toast.createFail')); return; }
    }
    toast(t('toast.retry'));
  }
  function setName(n) { me.name = n.slice(0, 16); ls('strelil_name', me.name); }
  function enterRoom(c, tv) {
    c = String(c || '').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4);
    if (c.length !== 4) { toast(t('toast.code4')); return; }
    TV = !!tv;
    if (TV) { me.id = 'tv-' + Math.random().toString(36).slice(2, 9); loadQR(); }
    else me.id = myId;
    const h = '#' + c + (TV ? '/tv' : '');
    if (location.hash !== h) history.replaceState(null, '', h);
    code = c; S = null; VER = 0; ui.firstState = true; ui.lastFx = 0; ui.lastChat = 0; prevS = null; ui.prevAt = null; fxEnd = 0; joining = false;
    render(); tick();
  }
  function leaveRoom() {
    TV = false; me.id = myId; document.body.classList.remove('tvmode');
    code = null; S = null; VER = 0; clearTimeout(tickTimer); closeSheet();
    history.replaceState(null, '', location.pathname);
    render();
  }
  async function maybeAutoJoin() {
    if (TV || !S || S.phase !== 'lobby' || E.P(S, me.id) || joining || !me.name) return;
    joining = true; await act({ a: 'join', name: me.name }); joining = false;
  }
  function shareLink() {
    const link = URL_SELF + '#' + code;
    const text = t('share.text', { c: code, l: link });
    if (navigator.share) navigator.share({ title: 'si/strelil', text, url: link }).catch(() => {});
    else { try { navigator.clipboard.writeText(link); toast(t('toast.copied')); } catch (e) { prompt(t('prompt.copy'), link); } }
  }

  // ---------- RENDER ----------
  let mode = null;
  function render() {
    const app = $('#app');
    const inGame = !!(code && S && (S.phase === 'play' || S.phase === 'over'));
    document.body.classList.toggle('ingame', inGame || !!(code && S && S.phase === 'chars'));
    if (!code) { mode = 'home'; app.className = 'app'; app.innerHTML = homeHTML(); bindHome(); return; }
    if (TV) { document.body.classList.add('tvmode'); renderTV(); return; }
    if (!S) { mode = 'wait'; app.className = 'app'; app.innerHTML = '<div class="center"><div class="logo">si/<em>strelil</em></div><p class="muted">' + esc(t('wait.connecting', { c: code })) + '</p></div>'; return; }
    if (S.phase === 'lobby') { mode = 'lobby'; app.className = 'app'; app.innerHTML = lobbyHTML(); bindLobby(); maybeAutoJoin(); return; }
    if (S.phase === 'chars') { mode = 'chars'; app.className = 'app'; app.innerHTML = charsHTML(); bindChars(); return; }
    renderGame();
  }

  function homeHTML() {
    return '<div class="home">' +
      '<div class="poster"><div class="star">★</div><div class="logo">si/<em>strelil</em></div><div class="tag">' + esc(t('home.tag')) + '</div><div class="tag2">' + esc(t('home.tag2')) + '</div>' +
      '<div class="poster-cards">' + cardFace('vystrel', { w: 74, band: false }) + cardFace('vedla', { w: 74, band: false }) + cardFace('dynamit', { w: 74 }) + '</div></div>' +
      '<label class="field"><span>' + esc(t('home.name')) + '</span><input id="nm" maxlength="16" autocomplete="nickname" placeholder="' + esc(t('home.namePh')) + '" value="' + esc(me.name) + '"></label>' +
      '<button class="btn big red" id="create">' + esc(t('home.create')) + '</button>' +
      '<div class="or">' + esc(t('home.or')) + '</div>' +
      '<div class="joinrow"><input id="code" maxlength="4" placeholder="' + esc(t('home.codePh')) + '" autocapitalize="characters" autocomplete="off"><button class="btn" id="join">' + esc(t('home.join')) + '</button></div>' +
      '<div class="btnrow2"><button class="btn" id="gal">' + esc(t('home.gallery')) + '</button><button class="btn" id="rules">' + esc(t('home.rules')) + '</button></div>' +
      '<div class="langbox"><div class="muted">🌐 ' + esc(t('home.lang')) + '</div>' + langPicker() + '</div>' +
      '<p class="foot muted">' + esc(t('home.foot')) + '</p>' +
      '</div>';
  }
  function bindHome() {
    $('#create').onclick = createRoom;
    $('#join').onclick = () => { const n = $('#nm').value.trim(); if (!n) { toast(t('toast.name')); return; } setName(n); enterRoom($('#code').value); };
    $('#code').addEventListener('keydown', e => { if (e.key === 'Enter') $('#join').click(); });
    $('#rules').onclick = () => openSheet({ kind: 'rules' });
    $('#gal').onclick = () => openGallery('karty');
    bindLangs($('#app'));
  }

  const OPT_KEYS = ['events', 'gold', 'ghosts', 'extra', 'chars'];
  function optInfo(k) {
    if (k === 'extra') return [t('opt.extra'), Object.keys(D.CARDS).filter(c => D.CARDS[c].x).map(c => D.CARDS[c].n).join(', ') + '.'];
    if (k === 'chars') return [t('opt.chars'), Object.keys(D.CHARS).filter(c => D.CHARS[c].x).map(c => D.CHARS[c].n).join(', ') + '.'];
    return [t('opt.' + k), t('opt.' + k + '.d')];
  }
  function lobbyHTML() {
    const host = S.host === me.id;
    const inRoom = !!E.P(S, me.id);
    const n = S.players.length;
    let h = '<div class="lobby"><div class="topbar"><button class="btn ghost sm" id="home">←</button><div class="logo sm">si/<em>strelil</em></div><span><button class="btn ghost sm" id="gal">🃏</button><button class="btn ghost sm" id="rules">📜</button></span></div>';
    h += '<div class="codebox"><div class="muted">' + esc(t('lobby.code')) + '</div><div class="code">' + esc(code) + '</div><button class="btn red" id="share">' + esc(t('lobby.invite')) + '</button></div><button class="btn wide" id="tvbtn">' + esc(t('tv.btn')) + '</button>';
    if (!inRoom) h += '<label class="field"><span>' + esc(t('home.name')) + '</span><input id="nm" maxlength="16" value="' + esc(me.name) + '"></label><button class="btn big" id="joinme">' + esc(t('lobby.sit')) + '</button>';
    h += '<h3>' + esc(t('lobby.atTable', { n })) + '</h3><ul class="plist">';
    S.players.forEach(p => {
      h += '<li><span class="dot" data-online="' + esc(p.id) + '"></span><b>' + esc(p.name) + '</b>' + (p.bot ? ' <span class="pill">' + esc(t('pill.bot')) + '</span>' : '') + (p.id === S.host ? ' <span class="pill gold">' + esc(t('pill.host')) + '</span>' : '') + (p.id === me.id ? ' <span class="pill">' + esc(t('pill.you')) + '</span>' : '') +
        (host && p.id !== me.id ? '<button class="x" data-kick="' + esc(p.id) + '" aria-label="' + esc(t('lobby.kick')) + '">✕</button>' : '') + '</li>';
    });
    h += '</ul>';
    if (host) h += '<button class="btn" id="addbot" ' + (n >= 7 ? 'disabled' : '') + '>' + esc(t('lobby.addBot')) + '</button>';
    h += '<h3>' + esc(t('lobby.expansions')) + '</h3><div class="opts">';
    OPT_KEYS.forEach(k => { const oi = optInfo(k);
      h += '<label class="opt' + (host ? '' : ' ro') + '"><input type="checkbox" data-opt="' + k + '" ' + (S.opts[k] ? 'checked' : '') + (host ? '' : ' disabled') + '><span><b>' + esc(oi[0]) + '</b><small>' + esc(oi[1]) + '</small></span></label>';
    });
    h += '</div>';
    if (host) h += '<button class="btn big red" id="start" ' + (n < 4 ? 'disabled' : '') + '>' + esc(n < 4 ? t('lobby.need4') : t('lobby.deal')) + '</button>';
    else h += '<p class="muted center-t">' + esc(t('lobby.waitHost')) + '</p>';
    return h + '</div>';
  }
  function bindLobby() {
    $('#home').onclick = leaveRoom; $('#share').onclick = shareLink; $('#tvbtn').onclick = () => openSheet({ kind: 'tv' }); $('#rules').onclick = () => openSheet({ kind: 'rules' }); $('#gal').onclick = () => openGallery('karty');
    if ($('#joinme')) $('#joinme').onclick = async () => { const n = $('#nm').value.trim(); if (!n) { toast(t('toast.name')); return; } setName(n); await act({ a: 'join', name: n }); };
    if ($('#addbot')) $('#addbot').onclick = () => act({ a: 'bot' });
    if ($('#start')) $('#start').onclick = () => act({ a: 'start' });
    document.querySelectorAll('[data-kick]').forEach(b => b.onclick = () => act({ a: 'kick', id: b.getAttribute('data-kick') }));
    document.querySelectorAll('[data-opt]').forEach(c => c.onchange = () => { const o = {}; o[c.getAttribute('data-opt')] = c.checked; act({ a: 'opts', opts: o }); });
    refreshOnline();
  }

  function charsHTML() {
    const p = E.P(S, me.id);
    let h = '<div class="chars"><div class="topbar"><div></div><div class="logo sm">si/<em>strelil</em></div><button class="btn ghost sm" id="gal">🃏</button></div>';
    if (!p) return h + '<p class="center-t muted">' + esc(t('chars.spectator')) + '</p></div>';
    h += '<div class="ch-role"><div class="muted center-t">' + esc(t('chars.secret')) + '</div><div class="flipin">' + roleFace(p.role, { w: Math.min(170, innerWidth * 0.42) }) + '</div></div>';
    if (!p.char) {
      h += '<h3 class="center-t">' + esc(t('chars.pick')) + '</h3><div class="ch-pick">';
      const w = Math.min(165, (innerWidth - 50) / 2);
      p.charOpts.forEach(c => { h += '<button class="ch-opt' + (ui.charSel === c ? ' sel' : '') + '" data-char="' + c + '">' + charFace(c, { w, extraHp: p.role === 'serif' ? 1 : 0 }) + '</button>'; });
      const ok = ui.charSel && p.charOpts.indexOf(ui.charSel) >= 0;
      h += '</div><button class="btn big red" id="chargo" ' + (ok ? '' : 'disabled') + '>' + esc(ok ? t('chars.playAs', { c: D.CHARS[ui.charSel].n }) : t('chars.tap')) + '</button>';
    } else h += '<p class="center-t">' + t('chars.youAre', { c: '<b>' + esc(D.CHARS[p.char].n) + '</b>' }) + '</p>';
    const waiting = S.players.filter(q => !q.char).map(q => q.name);
    if (waiting.length) h += '<p class="center-t muted">' + esc(t('chars.stillPicking', { n: waiting.join(', ') })) + '</p>';
    return h + '</div>';
  }
  function bindChars() {
    document.querySelectorAll('[data-char]').forEach(b => b.onclick = () => { ui.charSel = b.getAttribute('data-char'); snd('pick'); render(); });
    const go = $('#chargo'); if (go) go.onclick = () => { const c = ui.charSel; ui.charSel = null; if (c) act({ a: 'char', char: c }); };
    const g = $('#gal'); if (g) g.onclick = () => openGallery('postavy');
  }

  // ---------- HRACÍ STÔL ----------
  function renderGame() {
    const app = $('#app');
    if (mode !== 'game' || !$('#table')) {
      mode = 'game';
      app.className = 'app app-game';
      app.innerHTML = '<div class="table" id="table">' +
        '<div class="tbar" id="tbar"></div>' +
        '<div class="opps" id="opps"></div>' +
        '<div class="arena" id="arena"><div class="ring" id="ring"><span>' + esc(t('play.go')) + '</span></div><div class="hist" id="hist"></div><div class="mid" id="mid"></div><div class="side" id="side"></div></div>' +
        '<div class="herozone" id="herozone"></div>' +
        '<div class="hand" id="hand"></div>' +
        '</div><svg class="aim" id="aim"><g id="aimsegs"></g><path id="aimhead" d="M-15,-15 L17,0 L-15,15 L-7,0 z"/><g id="aimret"><circle r="25"/><path d="M-34,0H-15M34,0H15M0,-34V-15M0,34V15"/></g></svg>' +
        '<svg class="fxsvg" id="fxsvg"></svg><div id="overwrap"></div>';
      handB.clear(); casts.clear(); aim = null;
    }
    renderBar(); renderOpps(); renderSide(); renderMid(); renderHist(); renderHero(); renderHand(); renderOver();
    refreshOnline();
    requestAnimationFrame(drawStaticAim);
  }
  const lowScreen = () => innerHeight < 720;

  function renderBar() {
    const ev = S.event && (S.opts.events || S.event === 'poludnie') ? D.EVENTS[S.event] : null;
    $('#tbar').innerHTML = '<button class="ib" id="menu" aria-label="' + esc(t('menu.t')) + '">☰</button><div class="tb-mid"><b>' + esc(code) + '</b> · ' + esc(t('bar.round', { n: S.round })) + '</div>' +
      (ev ? '<button class="evchip" id="evchip">' + ev.ic + ' ' + esc(ev.n) + '</button>' : '<span></span>') +
      '<button class="ib" id="galbtn" aria-label="' + esc(t('a.gallery')) + '">🃏</button><button class="ib" id="logbtn" aria-label="' + esc(t('a.log')) + '">📜</button>';
    $('#menu').onclick = () => openSheet({ kind: 'menu' });
    $('#galbtn').onclick = () => openGallery('karty');
    $('#logbtn').onclick = () => openSheet({ kind: 'log' });
    const ec = $('#evchip'); if (ec) ec.onclick = () => zoom(eventFace(S.event, { w: zoomW() }));
  }

  function targetsNow() {
    if (ui.play && ui.play.o.ok && ui.play.o.targets) return ui.play.o.targets;
    if (drag && drag.targets) return drag.targets;
    return null;
  }
  function portrait(p, size, opts) {
    opts = opts || {};
    const live = shownAlive(p);
    const ch = p.char ? D.CHARS[p.char] : null; const a = p.char ? charArt(p.char) : ['#e8d0a0', '#5a3a1a'];
    const tg = opts.targets; const isT = tg && tg.indexOf(p.id) >= 0;
    const roleKnown = p.role === 'serif' || !live || (S.phase === 'over' && !fxBusy()) || (p.id === me.id && ui.role);
    const h = S.q[0];
    const cls = ['pt', S.turnPid === p.id ? 'turn' : '', !live ? (p.ghost && p.ghostTurns > 0 ? 'ghost' : 'dead') : '', isT ? 'tgt' : '', tg && !isT && p.id !== me.id ? 'dim' : '', ui.play && ui.play.target === p.id ? 'chosen' : '', h && h.pid === p.id ? 'acting' : '', p.id === me.id ? 'me' : ''].join(' ');
    const meP = E.P(S, me.id);
    const dist = isT && meP && meP.alive ? E.distance(S, meP, p) : null;
    const dd = !isT && ui.dist && meP && meP.alive && p.alive && p.id !== me.id && S.phase === 'play' ? { d: E.distance(S, meP, p), ok: E.distance(S, meP, p) <= E.range(S, meP), danger: E.distance(S, p, meP) <= E.range(S, p) } : null;
    const eq = opts.noEq ? '' : p.table.map(c => { const d = E.CARDS[S.cards[c].t]; return '<i class="eq eq-' + d.c + (S.cards[c].t === 'dynamit' || S.cards[c].t === 'basa' ? ' bad' : '') + '">' + d.ic + (d.r ? '<b>' + d.r + '</b>' : '') + '</i>'; }).join('') + p.items.map(it => '<i class="eq eq-i">' + E.ITEMS[it].ic + '</i>').join('');
    return '<button class="' + cls + '" data-seat="' + esc(p.id) + '" style="--ps:' + size + 'px;--a1:' + a[0] + ';--a2:' + a[1] + (opts.pos || '') + '">' +
      '<span class="pt-ring"><span class="pt-art"' + (ch ? bg(AR.char(p.char)) : '') + '><span class="pt-emo">' + (ch ? '' : '🤠') + '</span></span></span>' +
      (live ? '<span class="pt-hp">' + shownHp(p) + '</span>' : '<span class="pt-hp dead">' + (p.ghost && p.ghostTurns > 0 ? '👻' : '☠') + '</span>') +
      (p.id !== me.id ? '<span class="pt-cards">' + p.hand.length + '</span>' : '') +
      (roleKnown && p.role ? '<span class="pt-role r-' + p.role + '" title="' + esc(D.ROLES[p.role].n) + '">' + D.ROLES[p.role].ic + '</span>' : '') +
      (S.opts.gold && live && p.id !== me.id ? '<span class="pt-gold">' + p.gold + '</span>' : '') +
      (dist ? '<span class="pt-dist">↔' + dist + '</span>' : '') +
      (dd ? '<span class="pt-dd ' + (dd.ok ? 'ok' : 'no') + '">↔' + dd.d + (dd.ok ? ' ✔' : '') + '</span>' + (dd.danger ? '<span class="pt-danger" title="' + esc(t('dist.danger')) + '">🎯</span>' : '') : '') +
      '<span class="pt-nm"><i class="dot" data-online="' + esc(p.id) + '"></i><span>' + esc(p.name) + '</span></span>' +
      (eq ? '<span class="pt-eq">' + eq + '</span>' : '') +
      '</button>';
  }

  function renderOpps() {
    const meP = E.P(S, me.id);
    const ordered = S.players.slice().sort((a, b) => a.seat - b.seat);
    const myIdx = meP ? ordered.findIndex(p => p.id === me.id) : -1;
    const others = myIdx < 0 ? ordered : ordered.slice(myIdx + 1).concat(ordered.slice(0, myIdx));
    const n = others.length, low = lowScreen();
    const W = ($('#opps') && $('#opps').clientWidth) || Math.min(innerWidth, 640);
    const size = Math.round((n <= 3 ? 74 : n === 4 ? 62 : n === 5 ? 54 : 50) * (low ? 0.86 : 1));
    const pad = (size + 34) / 2 + 4;
    const tg = targetsNow();
    const row2 = size + (low ? 40 : 48), arc = n >= 5 ? 0 : low ? 26 : 44;
    let h = '';
    others.forEach((p, i) => {
      // 5 a viac súperov sedí v dvoch radoch, nech sa mená ani karty neprekrývajú
      let left, top;
      if (n >= 5) {
const up = i % 2 ? 0 : 1;
        const x = i / (n - 1);
        left = pad + x * (W - 2 * pad); top = 4 + up * row2 * 0.72;
      } else {
        const x = n === 1 ? 0.5 : i / (n - 1);
        left = pad + x * (W - 2 * pad); top = 4 + (1 - Math.sin(Math.PI * (0.12 + x * 0.76))) * arc * 1.6;
      }
      h += portrait(p, size, { targets: tg, pos: ';left:' + left.toFixed(1) + 'px;top:' + top.toFixed(1) + 'px' });
    });
    const el = $('#opps'); el.innerHTML = h; el.style.height = (n >= 5 ? row2 * 1.72 + 18 : size + arc + (low ? 44 : 54)) + 'px';
    el.querySelectorAll('.pt').forEach(b => b.onclick = () => { if (suppressClick) return; seatTap(b.getAttribute('data-seat')); });
  }

  function lastLogLine() {
    for (let i = S.log.length - 1; i >= 0; i--) { const l = S.log[i]; if (l.k !== 'turn' || i === S.log.length - 1) return logText(l); }
    return '';
  }
  function statusText() {
    if (S.phase === 'over') return t('st.over');
    const h = S.q[0];
    const nmP = id => { const p = E.P(S, id); return p ? (id === me.id ? t('st.you') : p.name) : '?'; };
    if (h) {
      const who = nmP(h.pid);
      const auto = (E.P(S, h.pid) || {}).bot ? '' : (offlineLong(h.pid) && h.pid !== me.id ? ' ' + t('st.autopilot') : '');
      const k = { shot: 'st.shot', prepad: 'st.prepad', suboj: 'st.suboj', jarmok: 'st.jarmok', odhod: 'st.odhod', kit: 'st.kit', palo: 'st.draw', pedro: 'st.draw' }[h.k];
      return (k ? t(k, { w: who }) : '…') + auto;
    }
    const tp = E.P(S, S.turnPid);
    if (!tp) return '';
    return S.turnPid === me.id ? t('st.yourTurn') : t('st.turn', { n: tp.name }) + (tp.bot ? ' 🤖' : (offlineLong(tp.id) ? ' ' + t('st.autopilot') : ''));
  }

  // pravý okraj stola: koniec ťahu a balíček
  function renderSide() {
    const meP = E.P(S, me.id); const h = S.q[0];
    const myTurn = !!meP && S.turnPid === me.id && S.stage === 'play' && !h && S.phase === 'play';
    const anyPlayable = myTurn && meP.hand.some(c => E.cardOptions(S, me.id, c).ok);
    $('#side').innerHTML = (meP ? '<button class="endbtn' + (myTurn ? (anyPlayable ? ' on' : ' on done') : '') + '" id="endturn" ' + (myTurn ? '' : 'disabled') + '><span>' + (myTurn ? t('hero.end') : (S.phase === 'play' ? esc(t('hero.wait')) : '')) + '</span></button>' : '') +
      '<div class="deck" style="--w:' + (lowScreen() ? 44 : 54) + 'px"><i></i><i></i><i></i><b>' + S.deck.length + '</b></div>';
    const b = $('#endturn'); if (b) b.onclick = () => armed('#endturn', esc(t('armed.end')), () => act({ a: 'end' }), () => anyPlayable);
  }

  // ľavý okraj: posledné zahrané karty, najnovšia hore; ťuknutím vidno, čo sa stalo
  const HIST = { 'l.play': 1, 'l.playT': 1, 'l.placed': 1, 'l.jail': 'basa', 'l.dodge': 1, 'l.dodgeMore': 1, 'l.ambushResp': 1, 'l.duelBack': 'vystrel', 'l.doc': 'vystrel', 'l.dynBoom': 'dynamit', 'l.death': '☠️' };
  function renderHist() {
    const el = $('#hist'); if (!el || fxBusy() > 250 && el.firstChild) return;
    const idx = []; for (let i = S.log.length - 1; i >= 0 && idx.length < 9; i--) if (S.log[i].key && HIST[S.log[i].key]) idx.push(i);
    const max = Math.max(2, Math.floor((el.clientHeight || 220) / 44));
    const top = idx.length ? S.log[idx[0]].i : 0; const isNew = el.dataset.top && +el.dataset.top !== top; el.dataset.top = top;
    el.innerHTML = idx.slice(0, max).map((li, n) => {
      const l = S.log[li], P = l.p || {}, k = HIST[l.key] === 1 ? P.c0 || P.c : HIST[l.key], cd = E.CARDS[k];
      const who = S.players.find(p => p.name === P.n), a = cd ? artOf(k) : ['#999', '#222'];
      return '<button class="ht' + (n === 0 && isNew ? ' new' : '') + (who && who.id === me.id ? ' mine' : '') + '" data-h="' + li + '" style="--a1:' + a[0] + ';--a2:' + a[1] + '">' + (cd ? '<span class="tk"' + bg(AR.card(k)) + '></span>' : k) + '<small' + (who && who.char ? bg(AR.char(who.char)) : '') + '></small></button>';
    }).join('');
    el.querySelectorAll('.ht').forEach(b => b.onclick = () => {
      const li = +b.getAttribute('data-h'), l = S.log[li]; if (!l) return; const P = l.p || {}, k = HIST[l.key] === 1 ? P.c0 || P.c : HIST[l.key];
      const lines = [logText(l)]; for (let i = li + 1; i < S.log.length && lines.length < 6 && !HIST[S.log[i].key] && S.log[i].k !== 'turn'; i++) lines.push(logText(S.log[i]));
      zoom((E.CARDS[k] ? cardFace(k, { w: zoomW() * 0.8, full: true }) : '<div class="bigsk">' + k + '</div>') + '<div class="zoom-meta big">' + lines.map(esc).join('<br>') + '</div>');
    });
  }

  function pileHTML(w) {
    const n = ui.topN != null ? Math.min(ui.topN, S.discard.length) : S.discard.length;
    const cs = S.discard.slice(Math.max(0, n - 3), n);
    return cs.length ? cs.map(c => cardEl(c, { w, band: false, attrs: 'data-pile="' + c + '"' }).replace('style="', 'style="transform:rotate(' + pileRot(c) + 'deg);')).join('') : '<div class="emptyslot" style="--w:' + w + 'px"></div>';
  }
  function drawPile() { const e = $('#discard'); if (e) e.innerHTML = pileHTML(parseFloat(e.style.getPropertyValue('--w'))); }
  function renderMid() {
    const meP = E.P(S, me.id); const h = S.q[0];
    const el = $('#mid');
    const w = clamp(Math.round((($('#arena').clientHeight || 260) - 92) / 1.5), 62, 112);
    const mine = h && h.pid === me.id && meP && S.phase === 'play';
    const pr = ui.play && meP ? stageHTML(meP) : mine && fxBusy() < 260 ? promptHTML(meP, h) : '';
    el.innerHTML = '<div class="board"><div class="discard" id="discard" style="--w:' + w + 'px">' + pileHTML(w) + '</div></div>' +
      (pr ? '<div class="over-mid">' + pr + '</div>' : '<div class="status' + (S.turnPid === me.id && !h ? ' mine' : '') + '">' + esc(statusText()) + '</div>' +
        (ui.dist ? '<div class="distleg">' + esc(t('dist.legend', { r: meP ? E.range(S, meP) : 1 })) + '</div>' : '<div class="ticker">' + (fxBusy() > 250 ? '&nbsp;' : esc(lastLogLine())) + '</div>'));
    $('#arena').classList.toggle('busy', !!pr);
    bindMid();
  }

  // panel pri hraní karty: karta je zdvihnutá v ruke, tu je len ďalší krok
  const cname = cid => D.CARDS[S.cards[cid].t].n;
  function playReady(pl) {
    const o = pl.o;
    if (!o.ok) return false;
    if (o.extra && pl.extra == null) return false;
    if (o.targets && !pl.target) return false;
    if (o.tcard && pl.tcard === undefined) return false;
    return true;
  }
  // keď je na výber len jedna možnosť, netreba sa pýtať
  function autoTcard(pl) {
    if (!pl.o.tcard || !pl.target || pl.tcard !== undefined) return;
    const q = E.P(S, pl.target); if (!q.table.length) pl.tcard = 'hand'; else if (!q.hand.length && q.table.length === 1) pl.tcard = q.table[0];
  }
  function stageHTML(meP) {
    const pl = ui.play, o = pl.o, d = D.CARDS[S.cards[pl.card].t];
    const shown = o.as ? D.CARDS[o.as] : d;
    let s = '<div class="stage"><div class="st-t">' + shown.ic + ' ' + esc(shown.n) + (o.as ? ' <small>(' + esc(d.n) + ')</small>' : '') + '</div>';
    const ready = playReady(pl);
    if (!o.ok) s += '<p class="warn">' + esc(t(o.why, o.wp)) + '</p>';
    else {
      if (o.extra) s += '<div class="st-step' + (pl.extra != null ? ' done' : '') + '">' + esc(pl.extra != null ? t('play.discarding', { c: cname(pl.extra) }) : t('play.pickDiscard')) + '</div>';
      if (o.targets) s += '<div class="st-step' + (pl.target ? ' done' : '') + '">' + (pl.target ? t('play.target', { n: '<b>' + esc(E.P(S, pl.target).name) + '</b>' }) : esc(t('play.tapPlayer'))) + '</div>';
      if (o.tcard && pl.target) {
        const q = E.P(S, pl.target), k = q.table.length + (q.hand.length ? 1 : 0);
        const w = clamp((Math.min(innerWidth, 640) - 60) / k - 8, 44, 84);
        s += '<div class="st-step">' + esc(t('play.whichCard')) + '</div><div class="pickrow">' + (q.hand.length ? '<button class="tcb" data-tc="hand"><div class="cardback" style="--w:' + w + 'px"><i>★</i></div><b>' + q.hand.length + '×</b></button>' : '') + q.table.map(tc => cardEl(tc, { w, attrs: 'data-tc="' + tc + '"', band: false })).join('') + '</div>';
      }
    }
    s += '<div class="st-go">' + (ready || o.ok && !o.targets ? '<button class="btn red go" id="playgo" ' + (ready ? '' : 'disabled') + '>' + (ready ? '✔ ' : '') + esc(t('play.go')) + '</button>' : '') + '<button class="btn ghost" id="playcancel">' + esc(t('play.back')) + '</button></div>';
    return s + '</div>';
  }

  function promptHTML(meP, h) {
    const nmP = id => { const p = E.P(S, id); return p ? p.name : '?'; };
    let tt = '', body = '';
    const respBtn = () => ui.resp != null ? '<button class="btn red go" id="respgo">' + esc(t('resp.use', { c: cname(ui.resp) })) + '</button>' : '';
    if (h.k === 'shot' || h.k === 'prepad' || h.k === 'suboj') {
      const via = h.via === 'doc' ? t('resp.doc') : (D.CARDS[h.via] || D.CARDS.vystrel).n;
      const bangN = D.CARDS.vystrel.n;
      if (h.k === 'shot') tt = esc(t('resp.shot', { n: nmP(h.src) })) + ' <small>(' + esc(via + (h.need - h.got > 1 ? ', ' + t('resp.needMore', { x: h.need - h.got, c: D.CARDS.vedla.n }) : '') + (h.dmg > 1 ? ', ' + t('resp.dmg', { x: h.dmg }) : '')) + ')</small>';
      if (h.k === 'prepad') tt = esc(t('resp.ambush', { n: nmP(h.src) })) + ' <small>' + esc(t('resp.discardBang', { c: bangN })) + '</small>';
      if (h.k === 'suboj') tt = esc(t('resp.duel', { n: nmP(h.other) })) + ' <small>' + esc(t('resp.discardBang', { c: bangN })) + '</small>';
      const has = E.responseCards(S, meP, h).length > 0;
      body = '<p class="hint">' + esc(has ? (ui.resp != null ? t('resp.confirm') : t('resp.hint')) : t('resp.none')) + '</p><div class="st-go">' + respBtn() +
        '<button class="btn ' + (ui.resp != null ? 'ghost' : 'red go') + '" id="pass">' + esc(h.k === 'shot' ? t('resp.take', { x: h.dmg || 1 }) : h.k === 'suboj' ? t('resp.giveUp') : t('resp.loseLife')) + '</button></div>';
    } else if (h.k === 'jarmok' || h.k === 'kit') {
      tt = esc(h.k === 'jarmok' ? t('pick.fair', { c: D.CARDS.jarmok.n }) : t('pick.kit'));
      const cols = h.cards.length > 4 ? 4 : Math.max(3, h.cards.length), rows = Math.ceil(h.cards.length / cols); const w = Math.floor(Math.min(104, (Math.min(innerWidth, 640) - 56) / cols - 8, Math.max(64, (innerHeight * 0.4 - 90) / rows / 1.42)));
      body = '<div class="pickrow">' + h.cards.map(c => cardEl(c, { w, cls: 'pk' + (ui.pickSel === c ? ' sel' : ''), attrs: 'data-pick="' + c + '"', band: false })).join('') + '</div><div class="st-go"><button class="btn red go" id="pickgo" ' + (ui.pickSel != null ? '' : 'disabled') + '>' + esc(ui.pickSel != null ? t(h.k === 'jarmok' ? 'pick.take' : 'pick.ret', { c: cname(ui.pickSel) }) : t('pick.tap')) + '</button></div>';
    } else if (h.k === 'odhod') {
      tt = esc(t('disc.t', { x: h.n }));
      body = '<p class="hint">' + esc(t('disc.hint', { a: ui.multi.length, b: h.n })) + '</p><div class="st-go"><button class="btn red go" id="discardgo" ' + (ui.multi.length === h.n ? '' : 'disabled') + '>' + esc(t('disc.go')) + '</button></div>';
    } else if (h.k === 'palo') {
      tt = esc(t('palo.t'));
      body = '<div class="chips"><button class="chipbtn" data-from="deck">' + esc(t('from.deck')) + '</button>' + S.players.filter(q => q.alive && q.id !== me.id && q.hand.length).map(q => '<button class="chipbtn" data-from="' + esc(q.id) + '">' + esc(t('from.player', { n: q.name, x: q.hand.length })) + '</button>').join('') + '</div>';
    } else if (h.k === 'pedro') {
      const top = S.discard[S.discard.length - 1];
      tt = esc(t('pedro.t', { c: top != null ? ' (' + cname(top) + ')' : '' }));
      body = '<div class="chips"><button class="chipbtn" data-from="discard">' + esc(t('from.discard')) + '</button><button class="chipbtn" data-from="deck">' + esc(t('from.deck')) + '</button></div>';
    }
    return '<div class="prompt"><div class="pr-t">' + tt + '</div>' + body + '</div>';
  }

  function bindMid() {
    const on = (id, f) => { const b = $(id); if (b) b.onclick = f; };
    on('#playgo', () => doPlay());
    on('#playcancel', () => { ui.play = null; render(); });
    document.querySelectorAll('#mid [data-tc]').forEach(b => b.onclick = () => { if (suppressClick || !ui.play) return; const v = b.getAttribute('data-tc'); ui.play.tcard = v === 'hand' ? 'hand' : +v; snd('pick'); if (playReady(ui.play)) doPlay(); else render(); });
    on('#respgo', () => { const c = ui.resp; if (c != null) useCard(c, { a: 'respond', card: c }); });
    on('#pass', () => armed('#pass', esc(t('armed.pass')), () => { ui.resp = null; act({ a: 'respond', pass: true }); }, () => { const mp = E.P(S, me.id); const h = S.q[0]; return mp && h && E.responseCards(S, mp, h).length > 0; }));
    document.querySelectorAll('#mid [data-pick]').forEach(b => b.onclick = () => { if (suppressClick) return; const c = +b.getAttribute('data-pick'); ui.pickSel = ui.pickSel === c ? null : c; snd('pick'); render(); });
    on('#pickgo', () => { const c = ui.pickSel; ui.pickSel = null; if (c != null) act({ a: 'pick', card: c }); });
    on('#discardgo', () => { const h = S.q[0]; if (h && ui.multi.length === h.n) { const cs = ui.multi.slice(); ui.multi = []; act({ a: 'pick', cards: cs }); } });
    document.querySelectorAll('#mid [data-from]').forEach(b => b.onclick = () => act({ a: 'pick', from: b.getAttribute('data-from') }));
    const dc = $('#discard'); if (dc) dc.onclick = () => { if (suppressClick) return; const t = S.discard[S.discard.length - 1]; if (t != null) zoomCard(t); };
  }

  function renderHero() {
    const meP = E.P(S, me.id);
    const el = $('#herozone');
    if (!meP) { el.innerHTML = '<p class="muted center-t" style="grid-column:1/-1">' + esc(t('hero.spectator')) + '</p>'; return; }
    const h = S.q[0];
    const myTurn = S.turnPid === me.id && S.stage === 'play' && !h && S.phase === 'play';
    const abil = meP.char && ['sid', 'doc', 'chucho'].indexOf(meP.char) >= 0 && E.ab(S, meP, meP.char);
    const wid = meP.table.find(c => E.CARDS[S.cards[c].t].c === 'w'); const wd = wid != null ? D.CARDS[S.cards[wid].t] : null;
    const lim = E.bangLimit(S, meP), shots = myTurn ? Math.max(0, lim - meP.bangs) : 0;
    const rest = meP.table.filter(c => c !== wid);
    const roleOpen = ui.role || meP.role === 'serif' || !meP.alive;
    // moja strana stola: vyložené modré karty a vylepšenia
    let s = '<div class="myboard" id="myboard">' + rest.map(c => { const k = S.cards[c].t, a = artOf(k); return '<button class="tok' + (k === 'dynamit' || k === 'basa' ? ' bad' : '') + '" data-mt="' + c + '" style="--a1:' + a[0] + ';--a2:' + a[1] + '"><span class="tk"' + bg(AR.card(k)) + '></span><small>' + esc(D.CARDS[k].n) + '</small></button>'; }).join('') +
      meP.items.map(it => '<button class="tok it" data-mi="' + it + '" style="--a1:#fff0b0;--a2:#7a5a10"><span>' + D.ITEMS[it].ic + '</span><small>' + esc(D.ITEMS[it].n) + '</small></button>').join('') + '</div>';
    s += '<div class="hz-left"><button class="rb" id="chat" aria-label="' + esc(t('a.chat')) + '"><span>💬</span></button><button class="rb mic" id="mic" aria-label="' + esc(t('voice.hold')) + '"><span>🎙️</span></button></div>';
    s += '<button class="wpn' + (shots ? ' on' : '') + '" id="weapon" title="' + esc(t('card.range')) + '"><span class="tk"' + bg(AR.card(wid != null ? S.cards[wid].t : 'kolt')) + '></span><b>' + E.range(S, meP) + '</b><small>' + (myTurn ? (lim > 9 ? '∞' : '●'.repeat(shots) + '○'.repeat(Math.max(0, lim - shots))) : esc(t('card.range'))) + '</small></button>';
    s += '<div class="hz-mid">' + portrait(meP, lowScreen() ? 70 : 84, { noEq: true }) +
      '<button class="rolepill r-' + meP.role + (roleOpen ? ' open' : '') + '" id="myrole">' + (roleOpen ? D.ROLES[meP.role].ic + ' ' + esc(D.ROLES[meP.role].n) : esc(t('hero.role'))) + '</button></div>';
    s += '<div class="hz-right">' + (abil ? '<button class="rb power" id="abil" aria-label="' + esc(t('a.ability')) + '"><span>' + D.CHARS[meP.char].ic + '</span><b>✨</b></button>' : '') +
      (S.opts.gold ? '<button class="rb gold" id="shop" aria-label="' + esc(t('a.shop')) + '"><span>🏪</span><b>' + meP.gold + '</b></button>' : '') + '</div>';
    el.innerHTML = s;
    const on = (id, f) => { const b = $(id); if (b) b.onclick = f; };
    on('#shop', () => openSheet({ kind: 'shop' }));
    on('#abil', () => openSheet({ kind: 'ability', cards: [] }));
    on('#chat', () => openSheet({ kind: 'chat' }));
    on('#weapon', () => { if (wid != null) zoomCard(wid); else seatTap(me.id); });
    el.querySelectorAll('[data-mt]').forEach(b => b.onclick = () => zoomCard(+b.getAttribute('data-mt')));
    el.querySelectorAll('[data-mi]').forEach(b => b.onclick = () => zoom(itemFace(b.getAttribute('data-mi'), { w: zoomW() })));
    bindMic($('#mic'));
    on('#myrole', () => { ui.role = !ui.role; render(); });
    el.querySelectorAll('.pt').forEach(b => b.onclick = () => { if (suppressClick) return; seatTap(me.id); });
  }

  // ---------- RUKA (vejár na pružinách) ----------
  const handB = new Map(); // cid -> teleso
  let geo = { cw: 92, ch: 131, B: 170, BH: 241, W: 390, H: 110 };
  let peek = null;         // karta pod prstom / myšou, ukáže sa veľká
  function handState(cid, meP, h) {
    const cls = [];
    if (h && h.pid === me.id && (h.k === 'shot' || h.k === 'prepad' || h.k === 'suboj')) cls.push(E.responseCards(S, meP, h).indexOf(cid) >= 0 ? 'glow' : 'off');
    else if (h && h.pid === me.id && h.k === 'odhod') { if (ui.multi.indexOf(cid) >= 0) cls.push('marked'); }
    else if (ui.play && ui.play.o.ok && ui.play.o.extra && ui.play.card !== cid) cls.push(ui.play.extra === cid ? 'marked' : 'glow');
    else if (S.turnPid === me.id && S.stage === 'play' && !h && S.phase === 'play') cls.push(E.cardOptions(S, me.id, cid).ok ? 'glow' : 'off');
    if ((ui.play && ui.play.card === cid) || ui.resp === cid) cls.push('lifted');
    return cls;
  }
  function renderHand() {
    const meP = E.P(S, me.id); const wrap = $('#hand');
    if (!meP) { wrap.innerHTML = ''; handB.clear(); return; }
    const W = wrap.clientWidth || Math.min(innerWidth, 640), low = lowScreen();
    const cw = W < 380 ? 84 : W < 520 ? 92 : W < 700 ? 104 : 116;
    const B = Math.round(Math.min(W * 0.46, innerHeight * 0.225, 230));
    geo = { cw, ch: cw * 1.42, B, BH: B * 1.42, W, H: Math.round(cw * 1.42 * (low ? 0.68 : 0.86)) };
    wrap.style.height = geo.H + 'px';
    const h = S.q[0], wr = wrap.getBoundingClientRect();
    // karty, ktoré už nemám, odletia tam, kde naozaj skončili
    handB.forEach((b, cid) => {
      if (meP.hand.indexOf(cid) >= 0) return;
      handB.delete(cid); if (peek === cid) peek = null;
      const di = S.discard.indexOf(cid) >= 0, ow = S.players.find(p => p.hand.indexOf(cid) >= 0 || p.table.indexOf(cid) >= 0);
      const to = di ? discardPt() : ow && ow.id !== me.id ? seatPt(ow.id) : null;
      b.el.classList.add('leaving'); if (!to) { b.el.style.opacity = 0; setTimeout(() => killBody(b), 260); return; }
      const l = toLocal(b, to); aimBody(b, { x: l.x, y: l.y, s: di ? to.w / b.w : 0.2, r: di ? pileRot(cid) : 0 }, K_CAST); snd('card');
      setTimeout(() => killBody(b), 480);
    });
    let k = 0; const fresh = meP.hand.filter(c => !handB.has(c) && !casts.has(c));
    meP.hand.forEach(cid => {
      if (casts.has(cid)) return;
      let b = handB.get(cid);
      if (!b) {
        const tmp = document.createElement('div'); tmp.innerHTML = cardEl(cid, { w: geo.B, both: true, attrs: 'data-hc="' + cid + '"' });
        const el = tmp.firstChild; el.insertAdjacentHTML('beforeend', BACK_IN); wrap.appendChild(el);
        const fr = ui.prevAt && !ui.firstState ? ui.prevAt.get(cid) : null; const a = fr ? placePt(fr) : null;
        b = mkBody(el, { w: geo.B, h: geo.BH, local: true, p: a ? { x: a.x - wr.left, y: a.y - wr.top, s: 0.3, ry: fr === 'deck' || fr[0] === 'h' ? 180 : 0, r: -8 } : { x: W / 2, y: geo.H + geo.ch, s: cw / B } });
        handB.set(cid, b);
        if (a) { // potiahnutá karta: otočí sa pred tebou a až potom zapadne do ruky
          b.held = b.show = true; b.i = k++; b.n = fresh.length; el.style.opacity = '0';
          const wait = Math.max(0, (ui.drawAt || 0) - Date.now()) + b.i * Math.min(170, 800 / b.n);
          setTimeout(() => {
            if (handB.get(cid) !== b) return;
            const sc = Math.min(0.74, (geo.W - 16) / (b.n * geo.B * 1.04));
            b.held = false; el.style.opacity = ''; snd('card');
            aimBody(b, { x: geo.W / 2 + (b.i - (b.n - 1) / 2) * geo.B * sc * 1.04, y: -geo.BH * 0.42, s: sc, r: 0, ry: 0, rx: 0 }, K_CAST); layoutHand();
            setTimeout(() => { b.show = false; b.k = K_HAND; layoutHand(); }, 620);
          }, wait);
        }
      } else if (b.w !== geo.B) { b.w = geo.B; b.h = geo.BH; b.el.style.setProperty('--w', geo.B + 'px'); }
      b.el.className = 'cc cc-' + E.CARDS[S.cards[cid].t].c + (E.CARDS[S.cards[cid].t].x ? ' cc-x' : '') + ' hc ' + handState(cid, meP, h).join(' ') + (b.back ? ' back' : '') + (drag && drag.cid === cid ? ' dragging' : '');
    });
    layoutHand();
  }
  function restX(i, n) { const step = n > 1 ? Math.min(geo.cw * 0.8, (geo.W - geo.cw - 18) / (n - 1)) : 0; return geo.W / 2 + (i - (n - 1) / 2) * step; }
  function handList() { const p = S && E.P(S, me.id); return p ? p.hand.filter(c => { const b = handB.get(c); return b && !b.held; }) : []; }
  function layoutHand() {
    const list = handList(), n = list.length; if (!n) return;
    const s0 = geo.cw / geo.B, up = ui.play ? ui.play.card : ui.resp;
    const big = drag ? null : peek != null ? peek : up, fi = big != null ? list.indexOf(big) : -1;
    const rs = n > 1 ? Math.min(6, 36 / (n - 1)) : 0;
    list.forEach((cid, i) => {
      const b = handB.get(cid); b.el.style.zIndex = drag && drag.cid === cid ? 100 : cid === big ? 60 : b.show ? 50 : 10 + i;
      b.el.classList.toggle('big', cid === big || !!(drag && drag.cid === cid));
      if (b.show || (drag && drag.cid === cid)) return;
      const off = i - (n - 1) / 2;
      const g = { x: restX(i, n), y: geo.ch / 2 + 8 + off * off * (n > 6 ? 1.2 : 2.4), r: off * rs, s: s0, rx: 0, ry: 0 };
      if (fi >= 0 && i !== fi) g.x += Math.sign(i - fi) * geo.cw * 0.4 / Math.pow(Math.abs(i - fi), 0.9);
      if (cid === big) {
        const s = peek === cid ? 1 : 0.86, hw = geo.B * s / 2;
        g.x = clamp(g.x, hw + 2, geo.W - hw - 2); g.r = 0; g.s = s;
        g.y = geo.H - geo.BH * s / 2 - (peek === cid && press && press.touch ? geo.H * 0.42 : 8);
      } else if (cid === up) g.y -= 26;
      else if (b.el.classList.contains('marked')) { g.y -= 30; g.r *= 0.4; }
      aimBody(b, g, K_HAND);
    });
  }
  function cidAtX(clientX) {
    const list = handList(), n = list.length; if (!n) return null; const x = clientX - $('#hand').getBoundingClientRect().left;
    let best = 0; for (let i = 1; i < n; i++) if (Math.abs(restX(i, n) - x) < Math.abs(restX(best, n) - x)) best = i; return list[best];
  }
  function setPeek(c) { if (peek === c) return; peek = c; if (c != null) snd('tap'); layoutHand(); }
  window.addEventListener('resize', () => { if (mode === 'game' && S) render(); });
  document.addEventListener('pointerover', e => { if (e.pointerType !== 'mouse' || press || drag || mode !== 'game') return; const el = e.target.closest('.hc'); setPeek(el ? +el.getAttribute('data-hc') : null); });

  // ---------- dotyk: ťuknutie / prezeranie ruky / ťahanie ----------
  const LP_MS = 430;
  let press = null, drag = null, suppressClick = false;
  function dragKind(cid) {
    if (!S || S.phase !== 'play') return 'no';
    const meP = E.P(S, me.id); if (!meP || meP.hand.indexOf(cid) < 0) return 'no';
    const h = S.q[0];
    if (h && h.pid === me.id && (h.k === 'shot' || h.k === 'prepad' || h.k === 'suboj')) return E.responseCards(S, meP, h).indexOf(cid) >= 0 ? 'respond' : 'no';
    if (h && h.pid === me.id && h.k === 'odhod') return 'mark';
    if (!h && S.turnPid === me.id && S.stage === 'play') return E.cardOptions(S, me.id, cid).ok ? 'play' : 'no';
    return 'no';
  }
  function pressTarget(e) {
    const hc = e.target.closest('.hc'); if (hc) return { kind: 'hand', el: hc, cid: +hc.getAttribute('data-hc') };
    const cc = e.target.closest('.cc[data-pick],.cc[data-tc],.cc[data-pile]'); if (cc) return { kind: 'card', el: cc, cid: +(cc.getAttribute('data-pick') || cc.getAttribute('data-tc') || cc.getAttribute('data-pile')) };
    const pt = e.target.closest('.pt'); if (pt) { const p = E.P(S, pt.getAttribute('data-seat')); if (p && p.char) return { kind: 'char', el: pt, p }; }
    return null;
  }
  document.addEventListener('pointerdown', e => {
    if (!S || mode !== 'game' || press || drag || (e.button && e.button !== 0)) return;
    const tg = pressTarget(e); if (!tg) return;
    press = Object.assign(tg, { x: e.clientX, y: e.clientY, id: e.pointerId, t0: Date.now(), lp: false, touch: e.pointerType !== 'mouse', scrub: false });
    if (tg.kind === 'hand') { e.preventDefault(); try { $('#hand').setPointerCapture(e.pointerId); } catch (er) {} setPeek(tg.cid); layoutHand(); return; }
    press.timer = setTimeout(() => {
      if (!press || drag) return;
      press.lp = true; suppressClick = true; buzz(15);
      if (press.kind === 'char') zoom(charFace(press.p.char, { w: zoomW(), extraHp: press.p.role === 'serif' ? 1 : 0 }) + playerExtra(press.p));
      else zoomCard(press.cid);
    }, LP_MS);
  });
  document.addEventListener('pointermove', e => {
    if (!press || e.pointerId !== press.id) return;
    const dx = e.clientX - press.x, dy = e.clientY - press.y;
    if (!drag) {
      if (Math.hypot(dx, dy) > 8) clearTimeout(press.timer);
      if (press.kind !== 'hand') return;
      e.preventDefault();
      const pull = press.touch ? dy < -20 && -dy > Math.abs(dx) * 0.6 : Math.hypot(dx, dy) > 8;
      if (!pull) {
        // prst po ruke do strán: listujem v kartách
        if (press.touch && (press.scrub || Math.abs(dx) > 9)) { press.scrub = true; const c = cidAtX(e.clientX); if (c != null && c !== press.cid) { press.cid = c; setPeek(c); buzz(5); } press.y = Math.max(press.y, e.clientY); }
        return;
      }
      const b = handB.get(press.cid); if (!b || b.held) return;
      startDrag(dragKind(press.cid), e);
    }
    e.preventDefault();
    moveDrag(e.clientX, e.clientY);
  }, { passive: false });
  document.addEventListener('pointerup', e => {
    if (!press || e.pointerId !== press.id) return;
    clearTimeout(press.timer);
    const p = press; press = null;
    if (p.kind === 'hand' || drag) { suppressClick = true; setTimeout(() => { suppressClick = false; }, 60); }
    if (drag) { finishDrag(e.clientX, e.clientY); return; }
    if (p.lp) { setTimeout(() => { suppressClick = false; }, 80); return; }
    if (p.kind === 'hand') { if (p.touch) peek = null; if (!p.scrub && Date.now() - p.t0 < LP_MS) handTap(p.cid); layoutHand(); }
  });
  document.addEventListener('pointercancel', e => { if (!press || e.pointerId !== press.id) return; clearTimeout(press.timer); press = null; peek = null; if (drag) cancelDrag(); else layoutHand(); });
  document.addEventListener('click', e => { if (suppressClick) { e.stopPropagation(); e.preventDefault(); } }, true);
  document.addEventListener('contextmenu', e => { if (e.target.closest('.cc,.pt')) e.preventDefault(); });

  function startDrag(kind, e) {
    const cid = press.cid, b = handB.get(cid);
    const o = kind === 'play' ? E.cardOptions(S, me.id, cid) : null;
    const hadPlay = ui.play || ui.resp != null;
    drag = { kind, cid, b, targets: o && o.targets ? o.targets : null, over: null, aiming: false, up: false, x0: b.p.x, y0: b.p.y, px: e.clientX, py: e.clientY };
    b.show = false; peek = null; ui.play = null; ui.resp = null;
    b.el.classList.add('dragging'); $('#table').classList.add('dragmode');
    snd(kind === 'no' ? 'tap' : 'pick'); buzz(10);
    if (kind === 'no') { // karta sa nedá zahrať: povie prečo a pruží späť
      const meP = E.P(S, me.id), h = S.q[0];
      if (meP && !h && S.turnPid === me.id && S.stage === 'play') { const w = E.cardOptions(S, me.id, cid); if (!w.ok) toast(t(w.why, w.wp)); }
    }
    if (hadPlay) renderMid();
    if (drag.targets) renderOpps();
    hideAim(); layoutHand();
  }
  function moveDrag(x, y) {
    const d = drag, b = d.b, wr = $('#hand').getBoundingClientRect(), lx = x - wr.left, ly = y - wr.top;
    if (d.kind === 'no') { aimBody(b, { x: d.x0 + (x - d.px) * 0.22, y: d.y0 + Math.max(-70, (y - d.py) * 0.22), s: 0.8, r: 0 }, K_DRAG); return; }
    const up = y < wr.top - 26; d.up = up;
    if (d.targets && up) {
      // karta čaká pri tebe a mieriš šípkou
      if (!d.aiming) { d.aiming = true; snd('pick'); b.el.classList.add('aiming'); }
      const s = 0.62; aimBody(b, { x: geo.B * s / 2 + 8, y: -geo.BH * s * 0.16, s, r: -4 }, K_HAND);
      let over = null, best = 1e9;
      d.targets.forEach(id => { const q = seatEl(id); if (!q) return; const r = q.querySelector('.pt-ring').getBoundingClientRect(); const m = Math.hypot(r.left + r.width / 2 - x, r.top + r.height / 2 - y); if (m < r.width / 2 + 34 && m < best) { best = m; over = id; } });
      if (over !== d.over) { document.querySelectorAll('.pt.hover').forEach(q => q.classList.remove('hover')); if (over) { seatEl(over).classList.add('hover'); buzz(12); snd('pick'); } d.over = over; }
      setAim({ body: b, tx: x, ty: y, lock: over });
      return;
    }
    if (d.aiming) { d.aiming = false; d.over = null; b.el.classList.remove('aiming'); document.querySelectorAll('.pt.hover').forEach(q => q.classList.remove('hover')); hideAim(); }
    const s = up ? 0.8 : 0.72;
    aimBody(b, { x: lx, y: ly - geo.BH * s * (press && press.touch ? 0.32 : 0.05), s, r: 0, rx: 0, ry: 0 }, K_DRAG);
    b.el.classList.toggle('overboard', up);
    $('#ring').classList.toggle('on', up && !d.targets);
  }

  // ---------- mieriaca šípka ----------
  let aim = null; // { body|fx,fy, tx,ty, lock, threat, cx,cy,vx,vy,ph }
  const SEG = 22;
  function setAim(o) {
    const g = $('#aimsegs'); if (!g) return;
    if (!g.firstChild) g.innerHTML = '<path d="M-7,-9 L5,-9 L12,0 L5,9 L-7,9 L-1,0 z"/>'.repeat(SEG);
    aim = Object.assign(aim && !!aim.threat === !!o.threat ? aim : { ph: 0, vx: 0, vy: 0 }, { body: null, lock: null, threat: false }, o);
    const sv = $('#aim'); sv.classList.add('on'); sv.classList.toggle('locked', !!aim.lock); sv.classList.toggle('threat', !!aim.threat); sv.classList.toggle('under', !drag);
    kick();
  }
  function hideAim() { aim = null; const s = $('#aim'); if (s) s.classList.remove('on', 'locked', 'threat', 'under'); }
  function stepAim(dt) {
    if (!aim) return; const a = aim, g = $('#aimsegs'); if (!g) { aim = null; return; }
    let x1 = a.fx, y1 = a.fy;
    if (a.body) { const r = $('#hand').getBoundingClientRect(); x1 = a.body.p.x + r.left; y1 = a.body.p.y + r.top - a.body.h * a.body.p.s * 0.42; }
    let x2 = a.tx, y2 = a.ty;
    if (a.lock && !a.threat) { const c = seatPt(a.lock); x2 = c.x; y2 = c.y; }
    // hrot sa pritiahne na cieľ plynulo, oblúk šípky pruží za ním
    a.hx = a.hx == null ? x2 : a.hx + (x2 - a.hx) * Math.min(1, dt * 32); a.hy = a.hy == null ? y2 : a.hy + (y2 - a.hy) * Math.min(1, dt * 32);
    x2 = a.hx; y2 = a.hy;
    const L = Math.hypot(x2 - x1, y2 - y1), gx = x1 + (x2 - x1) * 0.32, gy = Math.min(y1, y2) + Math.abs(y2 - y1) * 0.25 - L * 0.16;
    if (a.cx == null || CALM) { a.cx = gx; a.cy = gy; }
    for (let i = 0; i < 4; i++) { const h = dt / 4; a.vx += (150 * (gx - a.cx) - 14 * a.vx) * h; a.vy += (150 * (gy - a.cy) - 14 * a.vy) * h; a.cx += a.vx * h; a.cy += a.vy * h; }
    a.ph = (a.ph + dt * (CALM ? 0 : a.threat ? 1.4 : 2.6)) % 1;
    const n = clamp(Math.round(L / 24), 4, SEG), at = q => { const u = 1 - q; return [u * u * x1 + 2 * u * q * a.cx + q * q * x2, u * u * y1 + 2 * u * q * a.cy + q * q * y2]; };
    const dir = q => Math.atan2(2 * (1 - q) * (a.cy - y1) + 2 * q * (y2 - a.cy), 2 * (1 - q) * (a.cx - x1) + 2 * q * (x2 - a.cx)) * 57.2958;
    for (let i = 0; i < SEG; i++) {
      const e = g.children[i]; if (i >= n) { e.setAttribute('opacity', 0); continue; }
      const q = (i + a.ph) / n * 0.93, p = at(q);
      e.setAttribute('transform', 'translate(' + p[0].toFixed(1) + ',' + p[1].toFixed(1) + ') rotate(' + dir(q).toFixed(1) + ') scale(' + (0.6 + q * 0.6).toFixed(2) + ')');
      e.setAttribute('opacity', Math.min(1, q * 7, (0.95 - q) * 14).toFixed(2));
    }
    $('#aimhead').setAttribute('transform', 'translate(' + x2.toFixed(1) + ',' + y2.toFixed(1) + ') rotate(' + dir(1).toFixed(1) + ') scale(1.5)');
    $('#aimret').setAttribute('transform', 'translate(' + x2.toFixed(1) + ',' + y2.toFixed(1) + ') rotate(' + (a.ph * 90).toFixed(1) + ')');
  }
  // stála šípka: moja karta -> vybraný cieľ, alebo kto práve mieri na koho
  function drawStaticAim() {
    if (drag || !S || mode !== 'game') return;
    if (ui.play && ui.play.target && handB.get(ui.play.card)) { const c = seatPt(ui.play.target); setAim({ body: handB.get(ui.play.card), tx: c.x, ty: c.y, lock: ui.play.target }); return; }
    const h = S.q[0], src = h && S.phase === 'play' && !ui.play && (h.k === 'shot' || h.k === 'prepad' ? h.src : h.k === 'suboj' ? h.other : null);
    if (src && src !== h.pid && fxBusy() < 260 && seatEl(src) && seatEl(h.pid)) {
      const a = seatPt(src), b = seatPt(h.pid), L = Math.hypot(b.x - a.x, b.y - a.y) || 1, m = Math.min(46, L * 0.25);
      setAim({ fx: a.x + (b.x - a.x) / L * m, fy: a.y + (b.y - a.y) / L * m, tx: b.x - (b.x - a.x) / L * m, ty: b.y - (b.y - a.y) / L * m, threat: true, hx: null, hy: null }); return;
    }
    hideAim();
  }
  function endDragVisual() {
    if (!drag) return;
    drag.b.el.classList.remove('dragging', 'aiming', 'overboard');
    $('#table').classList.remove('dragmode'); $('#ring').classList.remove('on');
    document.querySelectorAll('.pt.hover').forEach(q => q.classList.remove('hover'));
    hideAim();
  }
  function cancelDrag() { endDragVisual(); drag = null; pendingRender = false; render(); }
  function finishDrag(x, y) {
    const d = drag; const up = d.up; endDragVisual();
    drag = null; pendingRender = false;
    const meP = E.P(S, me.id);
    if (!meP || meP.hand.indexOf(d.cid) < 0 || (d.kind !== 'no' && dragKind(d.cid) !== d.kind)) { render(); return; } // medzitým sa hra zmenila
    if (up && d.kind === 'respond') { useCard(d.cid, { a: 'respond', card: d.cid }); return; }
    if (up && d.kind === 'mark') { handTap(d.cid); return; }
    if (d.kind === 'play' && (d.targets ? d.over : up)) {
      ui.play = { card: d.cid, o: E.cardOptions(S, me.id, d.cid), target: d.targets ? d.over : null, tcard: undefined, extra: null };
      autoTcard(ui.play);
      if (playReady(ui.play)) { doPlay(); return; }
    }
    render();
  }
  // karta opustí ruku hneď a drží si rýchlosť; keď ju server odmietne, vráti sa
  function castCard(cid) {
    const b = handB.get(cid); if (!b) return;
    handB.delete(cid); casts.set(cid, b); b.el.className = b.el.className.replace(/ (lifted|glow|off|dragging|marked)\b/g, '') + ' big casting'; b.el.style.zIndex = 90;
    const c = toLocal(b, stageCenter()); aimBody(b, { x: c.x, y: c.y, s: 0.8, r: 0, rx: 0, ry: 0 }, K_CAST); snd('swoosh');
  }
  async function useCard(cid, a) {
    if (busy) { toast(t('hero.wait')); render(); return false; }
    ui.play = null; ui.resp = null; castCard(cid); render();
    const b = casts.get(cid);
    const ok = await act(a);
    if (!ok && b && casts.get(cid) === b) { casts.delete(cid); handB.set(cid, b); if (S) render(); }
    else setTimeout(() => { if (casts.get(cid) === b && b) { casts.delete(cid); killBody(b); } }, fxBusy() + 2500);
    return ok;
  }

  function handTap(cid) {
    const meP = E.P(S, me.id); const h = S.q[0];
    if (!meP) return;
    snd('pick');
    if (h && h.pid === me.id) {
      if (h.k === 'shot' || h.k === 'prepad' || h.k === 'suboj') {
        if (E.responseCards(S, meP, h).indexOf(cid) >= 0) { ui.resp = ui.resp === cid ? null : cid; render(); } else zoomCard(cid);
        return;
      }
      if (h.k === 'odhod') { const i = ui.multi.indexOf(cid); if (i >= 0) ui.multi.splice(i, 1); else if (ui.multi.length < h.n) ui.multi.push(cid); render(); return; }
      zoomCard(cid); return;
    }
    if (ui.play && ui.play.card === cid) { ui.play = null; render(); return; }
    if (S.turnPid !== me.id || S.stage !== 'play' || S.q.length || S.phase !== 'play') { zoomCard(cid); return; }
    if (ui.play && ui.play.o.ok && ui.play.o.extra) { ui.play.extra = ui.play.extra === cid ? null : cid; render(); return; }
    ui.play = { card: cid, o: E.cardOptions(S, me.id, cid), target: null, tcard: undefined, extra: null };
    render();
  }
  function seatTap(pid) {
    if (pid === me.id && !(ui.play && ui.play.o.ok && ui.play.o.targets)) { ui.dist = !ui.dist; snd('pick'); if (ui.dist) toast(t('dist.on')); render(); return; }
    if (ui.play && ui.play.o.ok && ui.play.o.targets && ui.play.o.targets.indexOf(pid) >= 0) {
      ui.play.target = pid; ui.play.tcard = undefined; autoTcard(ui.play); snd('pick');
      if (playReady(ui.play)) doPlay(); else render(); return;
    }
    openSheet({ kind: 'player', pid });
  }
  async function doPlay() {
    const pl = ui.play; if (!pl || !playReady(pl)) return;
    const a = { a: 'play', card: pl.card };
    if (pl.target) a.target = pl.target;
    if (pl.tcard !== undefined) a.tcard = pl.tcard;
    if (pl.extra != null) a.extra = pl.extra;
    await useCard(pl.card, a);
  }

  // dvojité potvrdenie: prvé ťuknutie len „nabije“ tlačidlo
  let armedSel = null, armedTimer = null;
  function armed(sel, txt, fn, needed) {
    if (needed && !needed()) { fn(); return; }
    if (armedSel === sel) { armedSel = null; clearTimeout(armedTimer); fn(); return; }
    armedSel = sel; const b = $(sel);
    if (b) { const sp = b.querySelector('span') || b; b.dataset.orig = sp.innerHTML; sp.innerHTML = txt; b.classList.add('armed'); }
    clearTimeout(armedTimer); armedTimer = setTimeout(() => { armedSel = null; const bb = $(sel); if (bb && bb.dataset.orig) { (bb.querySelector('span') || bb).innerHTML = bb.dataset.orig; bb.classList.remove('armed'); } }, 3000);
  }

  function renderOver() {
    const w = $('#overwrap'); if (!w) return;
    if (S.phase !== 'over') { w.innerHTML = ''; return; }
    if (fxBusy() > 0) { clearTimeout(renderOver.tm); renderOver.tm = setTimeout(() => { if (S && S.phase === 'over' && mode === 'game') renderOver(); }, fxBusy() + 400); return; }
    const vs = S.votes || {}; const need = E.votesNeeded(S); const yes = S.players.filter(p => !p.bot && vs[p.id]);
    const vkey = yes.map(p => p.id).join(',');
    if (w.firstChild && w.dataset.v === vkey) return;
    w.dataset.v = vkey;
    const ws = E.winners(S);
    const title = S.winner ? t('over.' + S.winner) : t('over.end');
    const iWon = ws.indexOf(me.id) >= 0;
    let h = '<div class="over"><div class="ov-box"><div class="ov-t">' + esc(title) + '</div><div class="ov-sub">' + (E.P(S, me.id) ? esc(iWon ? t('over.won') : t('over.lost')) : '') + '</div><div class="ov-cards">';
    S.players.slice().sort((a, b) => a.seat - b.seat).forEach(p => {
      h += '<div class="ov-p' + (ws.indexOf(p.id) >= 0 ? ' win' : '') + '">' + roleFace(p.role, { w: 70 }) + '<b>' + esc(p.name) + '</b><small>' + esc(p.char ? D.CHARS[p.char].n : '') + (p.alive ? '' : ' ☠️') + '</small></div>';
    });
    h += '</div>' + (E.P(S, me.id) ? '<button class="btn big ' + (vs[me.id] ? 'ghost' : 'red') + '" id="vote">' + esc(vs[me.id] ? t('vote.undo') : t('vote.yes')) + '</button>' : '') +
      '<div class="votes"><div class="vbar"><i style="width:' + Math.min(100, Math.round(yes.length / need * 100)) + '%"></i></div><small>' + esc(t('vote.count', { a: yes.length, b: need })) + (yes.length ? ' · ' + esc(yes.map(p => p.name).join(', ')) : '') + '</small></div>' +
      (S.host === me.id ? '<button class="btn ghost sm" id="rematch">' + esc(t('vote.force')) + '</button>' : '') + '<div class="btnrow2"><button class="btn ghost" id="ovlog">' + esc(t('over.log')) + '</button><button class="btn ghost" id="ovhome">' + esc(t('over.home')) + '</button></div></div></div>';
    w.innerHTML = h;
    $('#rematch') && ($('#rematch').onclick = () => { w.innerHTML = ''; act({ a: 'rematch' }); });
    $('#vote') && ($('#vote').onclick = () => { snd('pick'); act({ a: 'vote', yes: !vs[me.id] }); });
    $('#ovhome').onclick = leaveRoom; $('#ovlog').onclick = () => openSheet({ kind: 'log' });
  }

  // ---------- detail (podržanie) a kartotéka ----------
  function zoomW() { return Math.min(280, innerWidth * 0.74, (innerHeight - 140) / 1.42); }
  function zoom(html) {
    let z = $('#zoom');
    if (!z) { z = document.createElement('div'); z.id = 'zoom'; z.className = 'zoom'; document.body.appendChild(z); z.addEventListener('click', () => { z.classList.remove('on'); setTimeout(() => { z.hidden = true; }, 180); }); }
    z.innerHTML = '<div class="zoom-in">' + html + '<div class="zoom-hint">' + esc(t('zoom.hint')) + '</div></div>';
    z.hidden = false; requestAnimationFrame(() => z.classList.add('on'));
  }
  function zoomCard(cid) {
    const k = S.cards[cid].t; const d = D.CARDS[k];
    zoom(cardEl(cid, { w: zoomW(), full: true }) + '<div class="zoom-meta">' + (d.x ? esc(t('zoom.new')) + ' · ' : '') + esc(t('gal.inDeck', { x: (E.DECK_BASE[k] || 0) + (E.DECK_EXTRA[k] || 0) })) + ' · ' + t('zoom.orig', { o: '<i>' + esc(d.o) + '</i>' }) + '</div>');
  }
  function playerExtra(p) {
    const parts = [];
    if (p.table.length) parts.push(esc(t('px.table')) + ' ' + p.table.map(c => D.CARDS[S.cards[c].t].ic + ' ' + esc(D.CARDS[S.cards[c].t].n)).join(', '));
    if (p.items.length) parts.push(esc(t('px.items')) + ' ' + p.items.map(i => D.ITEMS[i].ic + ' ' + esc(D.ITEMS[i].n)).join(', '));
    return parts.length ? '<div class="zoom-meta">' + parts.join('<br>') + '</div>' : '';
  }

  const GAL_TABS = [['karty', 'gal.cards'], ['postavy', 'gal.chars'], ['role', 'gal.roles'], ['udalosti', 'gal.events'], ['obchod', 'gal.shop']];
  function galleryItems(tab, w) {
    if (tab === 'karty') return Object.keys(E.CARDS).sort((a, b) => (E.CARDS[a].x || 0) - (E.CARDS[b].x || 0)).map(k => cardFace(k, { w, full: true }) + '<div class="gal-meta">' + esc(t('gal.inDeck', { x: (E.DECK_BASE[k] || 0) + (E.DECK_EXTRA[k] || 0) })) + (E.CARDS[k].o ? ' · <i>' + esc(E.CARDS[k].o) + '</i>' : '') + (E.CARDS[k].x ? ' · ' + esc(t('pill.new')) : '') + '</div>');
    if (tab === 'postavy') return Object.keys(E.CHARS).map(k => charFace(k, { w }) + '<div class="gal-meta">' + esc(E.CHARS[k].x ? t('gal.newChar') : t('gal.baseChar')) + (E.CHARS[k].o ? ' · <i>' + esc(E.CHARS[k].o) + '</i>' : '') + '</div>');
    if (tab === 'role') return Object.keys(E.ROLES).map(k => roleFace(k, { w }) + '<div class="gal-meta">' + esc(t('gal.at4', { x: ({ serif: '1×', odpadlik: '1×', bandita: '2×', pomocnik: '—' })[k] })) + '</div>');
    if (tab === 'udalosti') return Object.keys(E.EVENTS).map(k => eventFace(k, { w }));
    return Object.keys(E.ITEMS).map(k => itemFace(k, { w }));
  }
  function openGallery(tab) {
    tab = tab || 'karty';
    let g = $('#gallery');
    if (!g) { g = document.createElement('div'); g.id = 'gallery'; g.className = 'gallery'; document.body.appendChild(g); }
    const w = Math.min(270, innerWidth * 0.7, (innerHeight - 200) / 1.42);
    const items = galleryItems(tab, w);
    g.innerHTML = '<div class="gal-top"><div class="gal-tabs">' + GAL_TABS.map(g0 => '<button class="gtab' + (g0[0] === tab ? ' on' : '') + '" data-gtab="' + g0[0] + '">' + esc(t(g0[1])) + '</button>').join('') + '</div><button class="ib gal-x" id="galx">✕</button></div>' +
      '<div class="gal-track" id="galtrack" style="--gw:' + w + 'px">' + items.map(h => '<div class="gal-slide">' + h + '</div>').join('') + '</div>' +
      '<div class="gal-nav"><button class="ib" id="galprev">‹</button><span id="galcount">1 / ' + items.length + '</span><button class="ib" id="galnext">›</button></div>' +
      '<div class="gal-hint">' + esc(t('gal.hint')) + '</div>';
    g.hidden = false;
    const tr = $('#galtrack');
    const slideW = () => (tr.firstChild ? tr.firstChild.getBoundingClientRect().width : 1) + 18;
    const upd = () => {
      const i = Math.round(tr.scrollLeft / slideW()); $('#galcount').textContent = (i + 1) + ' / ' + items.length;
      // 3D natočenie kariet podľa polohy
      const mid = tr.getBoundingClientRect().left + tr.clientWidth / 2;
      tr.querySelectorAll('.gal-slide').forEach(s => { const r = s.getBoundingClientRect(); const off = clamp((r.left + r.width / 2 - mid) / r.width, -1.5, 1.5); s.style.transform = 'rotateY(' + (-off * 28) + 'deg) scale(' + (1 - Math.abs(off) * 0.12) + ')'; s.style.opacity = 1 - Math.abs(off) * 0.35; });
    };
    tr.addEventListener('scroll', () => requestAnimationFrame(upd), { passive: true });
    requestAnimationFrame(upd);
    const go = dir => tr.scrollBy({ left: dir * slideW(), behavior: 'smooth' });
    $('#galprev').onclick = () => go(-1); $('#galnext').onclick = () => go(1);
    $('#galx').onclick = () => { g.hidden = true; };
    g.querySelectorAll('[data-gtab]').forEach(b => b.onclick = () => openGallery(b.getAttribute('data-gtab')));
  }

  // ---------- spodné okno (detaily, obchod, menu…) ----------
  function openSheet(o) { ui.sheet = o; renderSheet(); }
  function closeSheet() { ui.sheet = null; const el = $('#sheet'); el.hidden = true; el.innerHTML = ''; }
  function renderSheet() {
    const sh = ui.sheet; const el = $('#sheet');
    if (!sh) { el.hidden = true; return; }
    let h = '';
    const meP = S ? E.P(S, me.id) : null;
    if (sh.kind === 'rules') h = rulesHTML();
    else if (sh.kind === 'player') {
      const p = E.P(S, sh.pid); if (!p) { closeSheet(); return; }
      const known = p.id === me.id || p.role === 'serif' || !p.alive || S.phase === 'over';
      h = '<h3>' + esc(p.name) + (p.bot ? ' <span class="pill">' + esc(t('pill.bot')) + '</span>' : '') + (known && p.role ? ' <span class="role r-' + p.role + '">' + D.ROLES[p.role].ic + ' ' + esc(D.ROLES[p.role].n) + '</span>' : '') + '</h3>';
      h += '<div class="pl-row">' + (p.char ? charFace(p.char, { w: 118, extraHp: p.role === 'serif' ? 1 : 0 }) : '') + '<div class="pl-info">' +
        (p.alive ? '<p>' + t('pl.hp', { a: '<b>' + p.hp + '</b>', b: p.maxHp }) + '</p>' : '<p>' + esc(p.ghost && p.ghostTurns > 0 ? t('pl.ghost', { x: p.ghostTurns }) : t('pl.dead')) + '</p>') +
        '<p>' + esc(t('pl.hand', { x: p.hand.length })) + '</p>' + (S.opts.gold ? '<p>' + esc(t('pl.gold', { x: p.gold })) + '</p>' : '') +
        (meP && meP.alive && p.alive && p.id !== me.id ? '<p>' + esc(t('pl.dist', { a: E.distance(S, meP, p), b: E.range(S, meP) })) + '</p>' : '') +
        (p.id === me.id ? '<p>' + esc(t('pl.range', { x: E.range(S, p) })) + '</p>' : '') + '</div></div>';
      if (p.table.length || p.items.length) h += '<p class="muted">' + esc(t('pl.front')) + '</p><div class="minis big">' + p.table.map(c => cardEl(c, { w: 70, attrs: 'data-zoom="' + c + '"', band: false })).join('') + p.items.map(it => itemFace(it, { w: 70, attrs: 'data-izoom="' + it + '"' })).join('') + '</div>';
      h += '<button class="btn ghost wide" id="sclose">' + esc(t('close')) + '</button>';
    }
    else if (sh.kind === 'shop') {
      const can = meP && S.turnPid === me.id && S.stage === 'play' && !S.q.length && meP.alive;
      h = '<h3>' + esc(t('shop.t')) + ' <span class="pill gold">🪙 ' + (meP ? meP.gold : 0) + '</span></h3><p class="muted">' + esc(t('shop.info')) + '</p><div class="shop">' +
        S.shop.map(id => { const it = D.ITEMS[id]; const pr = E.price(S, id); const own = !it.once && meP && meP.items.indexOf(id) >= 0; const ok = can && !own && meP.gold >= pr; return '<div class="shop-it">' + itemFace(id, { w: 96 }) + '<button class="btn sm' + (ok ? ' red' : '') + '" data-buy="' + id + '" ' + (ok ? '' : 'disabled') + '>' + esc(own ? t('shop.own') : t('shop.buy', { x: pr })) + '</button></div>'; }).join('') + '</div><button class="btn ghost wide" id="sclose">' + esc(t('close')) + '</button>';
    }
    else if (sh.kind === 'ability') {
      const k = meP.char; const ch = D.CHARS[k];
      h = '<h3>' + ch.ic + ' ' + esc(ch.n) + '</h3><p>' + esc(ch.d) + '</p>';
      if (k === 'chucho') h += '<button class="btn big red" id="abgo">' + esc(t('ab.chucho')) + '</button>';
      else {
        h += '<p class="muted">' + esc(t('ab.pick2', { x: sh.cards.length })) + '</p><div class="minis big">' + meP.hand.map(c => cardEl(c, { w: 62, cls: sh.cards.indexOf(c) >= 0 ? 'sel' : '', attrs: 'data-abc="' + c + '"', band: false })).join('') + '</div>';
        if (k === 'doc') {
          const tg = S.players.filter(q => q.alive && q.id !== me.id && E.distance(S, meP, q) <= E.range(S, meP)).map(q => q.id);
          h += '<p class="muted">' + esc(t('ab.target')) + '</p><div class="chips">' + tg.map(id => '<button class="chipbtn' + (sh.target === id ? ' on' : '') + '" data-at="' + esc(id) + '">' + esc(E.P(S, id).name) + '</button>').join('') + (tg.length ? '' : '<span class="muted">' + esc(t('ab.noneInRange')) + '</span>') + '</div>';
        }
        h += '<button class="btn big red" id="abgo" ' + (sh.cards.length === 2 && (k !== 'doc' || sh.target) ? '' : 'disabled') + '>' + esc(k === 'sid' ? t('ab.sid') : t('ab.doc')) + '</button>';
      }
      h += '<button class="btn ghost wide" id="sclose">' + esc(t('cancel')) + '</button>';
    }
    else if (sh.kind === 'chat') {
      const quick = ['🤠', '🔥', '😂', '😡', '👏', '💀', '🍺', t('chat.q1'), t('chat.q2'), t('chat.q3'), t('chat.q4'), 'GG'];
      h = '<h3>' + esc(t('react.t')) + '</h3><div class="reacts">' + E.REACTIONS.map(r => '<button class="rx" data-rx="' + r + '"><span>' + RX_IC[r] + '</span><small>' + esc(t('rx.' + r)) + '</small></button>').join('') + '</div>' +
        '<button class="btn big mic wide" id="mic2">' + esc(t('voice.hold')) + '</button>' +
        '<h3>' + esc(t('chat.t')) + '</h3><div class="chips">' + quick.map(q => '<button class="chipbtn" data-say="' + esc(q) + '">' + esc(q) + '</button>').join('') + '</div>' +
        '<div class="joinrow"><input id="saytxt" maxlength="60" placeholder="' + esc(t('chat.ph')) + '"><button class="btn" id="saygo">' + esc(t('chat.send')) + '</button></div><button class="btn ghost wide" id="sclose">' + esc(t('close')) + '</button>';
    }
    else if (sh.kind === 'log') {
      const items = S.log.map(l => ({ i: l.i, html: '<li class="lg-' + l.k + '">' + esc(logText(l)) + '</li>' })).concat((S.chat || []).map(c => ({ i: c.i, html: '<li class="lg-chat">' + (c.r ? RX_IC[c.r] || '🔊' : '💬') + ' <b>' + esc((E.P(S, c.pid) || {}).name || '?') + ':</b> ' + (c.v ? '<button class="chipbtn sm" data-play="' + esc(c.v) + '">▶ 🎙️ ' + (c.d || '') + 's</button>' : c.r ? esc(t('rx.' + c.r)) : esc(c.m)) + '</li>' })));
      items.sort((a, b) => b.i - a.i);
      h = '<h3>' + esc(t('over.log')) + '</h3><ul class="log">' + items.map(x => x.html).join('') + '</ul><button class="btn ghost wide" id="sclose">' + esc(t('close')) + '</button>';
    }
    else if (sh.kind === 'tv') {
      h = '<h3>' + esc(t('tv.btn')) + '</h3><p>' + esc(t('tv.info')) + '</p><div class="tvlink">' + esc(tvLink().replace('https://', '')) + '</div>' +
        '<div class="col"><button class="btn red" id="tvopen">' + esc(t('tv.open')) + '</button><button class="btn" id="tvcopy">' + esc(t('tv.copy')) + '</button><button class="btn ghost" id="sclose">' + esc(t('close')) + '</button></div>';
    }
    else if (sh.kind === 'menu') {
      h = '<h3>' + esc(t('menu.t')) + '</h3><div class="col"><button class="btn" id="m-share">' + esc(t('menu.share')) + '</button><button class="btn" id="m-gal">' + esc(t('home.gallery')) + '</button><button class="btn" id="m-rules">' + esc(t('menu.rules')) + '</button><button class="btn" id="m-tv">' + esc(t('tv.btn')) + '</button><button class="btn" id="m-sound">' + esc(ui.sound ? t('menu.soundOn') : t('menu.soundOff')) + '</button><div class="langbox"><div class="muted">🌐 ' + esc(t('home.lang')) + '</div>' + langPicker() + '</div><button class="btn ghost" id="m-leave">' + esc(t('menu.leave')) + '</button><button class="btn ghost" id="sclose">' + esc(t('close')) + '</button></div>';
    }
    el.innerHTML = '<div class="sh-in"><div class="grab"></div>' + h + '</div>';
    el.hidden = false;
    const on = (id, f) => { const b = el.querySelector(id); if (b) b.onclick = f; };
    on('#sclose', closeSheet);
    el.querySelectorAll('[data-zoom]').forEach(b => b.onclick = () => zoomCard(+b.getAttribute('data-zoom')));
    el.querySelectorAll('[data-izoom]').forEach(b => b.onclick = () => zoom(itemFace(b.getAttribute('data-izoom'), { w: zoomW() })));
    el.querySelectorAll('[data-buy]').forEach(b => b.onclick = () => act({ a: 'buy', item: b.getAttribute('data-buy') }));
    el.querySelectorAll('[data-abc]').forEach(b => b.onclick = () => { const c = +b.getAttribute('data-abc'); const i = sh.cards.indexOf(c); if (i >= 0) sh.cards.splice(i, 1); else if (sh.cards.length < 2) sh.cards.push(c); renderSheet(); });
    el.querySelectorAll('[data-at]').forEach(b => b.onclick = () => { sh.target = b.getAttribute('data-at'); renderSheet(); });
    on('#abgo', async () => { const k = meP.char; const a = { a: 'ability', kind: k, cards: sh.cards.slice(), target: sh.target }; closeSheet(); await act(a); });
    el.querySelectorAll('[data-say]').forEach(b => b.onclick = () => { act({ a: 'say', text: b.getAttribute('data-say') }); closeSheet(); });
    el.querySelectorAll('[data-rx]').forEach(b => b.onclick = () => sendReaction(b.getAttribute('data-rx')));
    if (el.querySelector('#mic2')) bindMic(el.querySelector('#mic2'));
    el.querySelectorAll('[data-play]').forEach(b => b.onclick = () => playVoice(b.getAttribute('data-play'), true));
    on('#tvopen', () => { window.open(tvLink(), '_blank'); });
    on('#tvcopy', () => { try { navigator.clipboard.writeText(tvLink()); toast(t('toast.copied')); } catch (e) { prompt(t('prompt.copy'), tvLink()); } });
    on('#m-tv', () => openSheet({ kind: 'tv' }));
    on('#saygo', () => { const v = el.querySelector('#saytxt').value.trim(); if (v) { act({ a: 'say', text: v }); closeSheet(); } });
    bindLangs(el);
    on('#m-share', shareLink);
    on('#m-gal', () => { closeSheet(); openGallery('karty'); });
    on('#m-rules', () => openSheet({ kind: 'rules' }));
    on('#m-sound', () => { ui.sound = !ui.sound; ls('strelil_sound', ui.sound ? '1' : '0'); renderSheet(); });
    on('#m-leave', () => { if (confirm(t('menu.leaveConfirm'))) leaveRoom(); });
  }
  $('#sheet').addEventListener('click', e => { if (e.target.id === 'sheet') closeSheet(); });

  function rulesHTML() {
    const cards = Object.keys(D.CARDS).map(k => { const c = D.CARDS[k]; return '<li>' + c.ic + ' <b>' + esc(c.n) + '</b> <span class="orig">(' + esc(c.o) + ')</span>' + (c.x ? ' <span class="pill">' + esc(t('pill.new')) + '</span>' : '') + ' — ' + esc(c.d) + '</li>'; }).join('');
    const chars = Object.keys(D.CHARS).map(k => { const c = D.CHARS[k]; return '<li>' + c.ic + ' <b>' + esc(c.n) + '</b> <span class="orig">(' + esc(c.o) + ')</span> (' + c.hp + '♥)' + (c.x ? ' <span class="pill">' + esc(t('pill.new')) + '</span>' : '') + ' — ' + esc(c.d) + '</li>'; }).join('');
    const evs = Object.keys(D.EVENTS).map(k => { const c = D.EVENTS[k]; return '<li>' + c.ic + ' <b>' + esc(c.n) + '</b>' + (c.o ? ' <span class="orig">(' + esc(c.o) + ')</span>' : '') + ' — ' + esc(c.d) + '</li>'; }).join('');
    const its = Object.keys(D.ITEMS).map(k => { const c = D.ITEMS[k]; return '<li>' + c.ic + ' <b>' + esc(c.n) + '</b> (🪙' + c.cost + ') — ' + esc(c.d) + '</li>'; }).join('');
    const para = (k, b) => '<p><b>' + esc(t('rules.' + k + '.t')) + '</b> ' + t('rules.' + k, b) + '</p>';
    return '<h3>' + esc(t('home.rules')) + '</h3>' +
      '<p class="muted">' + esc(t('rules.origNote')) + '</p>' +
      para('roles') + para('turn', { c: esc(D.CARDS.vystrel.n) }) + para('controls', { go: '<b>' + esc(t('play.go')) + '</b>' }) + para('dist') + para('check') + para('rewards') + para('online') +
      '<details><summary>' + esc(t('gal.cards')) + '</summary><ul class="infol">' + cards + '</ul></details>' +
      '<details><summary>' + esc(t('gal.chars')) + '</summary><ul class="infol">' + chars + '</ul></details>' +
      '<details><summary>' + esc(t('gal.events')) + ' (' + esc(t('opt.events').replace(/^\S+\s/, '')) + ')</summary><ul class="infol">' + evs + '</ul></details>' +
      '<details><summary>' + esc(t('gal.shop')) + ' (' + esc(t('opt.gold').replace(/^\S+\s/, '')) + ')</summary><ul class="infol">' + its + '</ul></details>' +
      '<details><summary>' + esc(t('opt.ghosts')) + '</summary><p>' + esc(t('rules.ghosts')) + '</p></details>' +
      '<p class="muted">' + esc(t('rules.disclaimer')) + '</p>' +
      '<button class="btn ghost wide" id="sclose">' + esc(t('close')) + '</button>';
  }

  // ---------- zvukové reakcie ----------
  const RX_IC = { yeehaw: '🤠', laugh: '😂', dun: '😱', trombone: '🎺', applause: '👏', whistle: '😏', drum: '🥁', bang: '🔫', boo: '👎', wow: '🤯' };
  function sendReaction(r) { playReaction(r); act({ a: 'say', r }); closeSheet(); }
  function bigReact(pid, r) {
    const el = seatEl(pid); const f = document.createElement('div'); f.className = 'bigrx'; f.textContent = RX_IC[r] || '🔊';
    if (el) { const c = centerOf(el); f.style.left = c.x + 'px'; f.style.top = c.y + 'px'; } else { f.style.left = '50%'; f.style.top = '45%'; }
    $('#fxlayer').appendChild(f); setTimeout(() => f.remove(), 2200);
  }
  function ac() { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume(); return AC; }
  function noise(len, shape, filt, freq, gain, at) {
    const A = ac(); const t0 = A.currentTime + (at || 0);
    const b = A.createBuffer(1, Math.max(1, A.sampleRate * len), A.sampleRate); const d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * shape(i / d.length);
    const src = A.createBufferSource(); src.buffer = b; const f = A.createBiquadFilter(); f.type = filt; f.frequency.value = freq;
    const g = A.createGain(); g.gain.value = gain; src.connect(f); f.connect(g); g.connect(A.destination); src.start(t0);
  }
  function tone(type, pts, gain, at) { // pts: [[freq, dĺžka], ...]
    const A = ac(); const t0 = A.currentTime + (at || 0); const o = A.createOscillator(); const g = A.createGain();
    o.type = type; o.connect(g); g.connect(A.destination); let tt = t0;
    pts.forEach(([f, d], i) => { if (i === 0) o.frequency.setValueAtTime(f, tt); else o.frequency.linearRampToValueAtTime(f, tt); tt += d; });
    g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(gain, t0 + 0.02); g.gain.setValueAtTime(gain, tt - 0.05); g.gain.exponentialRampToValueAtTime(0.0001, tt + 0.08);
    o.start(t0); o.stop(tt + 0.1);
  }
  function speak(txt, lang, rate, pitch) {
    try { const u = new SpeechSynthesisUtterance(txt); u.lang = lang || 'en-US'; u.rate = rate || 1; u.pitch = pitch || 1; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (e) {}
  }
  const SFX = {
    drumroll: () => { noise(1.7, x => (0.4 + 0.6 * x) * (0.6 + 0.4 * Math.sin(x * 1.7 * 2 * Math.PI * 22)), 'bandpass', 900, 0.5); noise(0.35, x => Math.pow(1 - x, 3), 'lowpass', 2500, 0.8, 1.72); },
    reveal: () => { tone('sawtooth', [[220, 0.25], [330, 0.25], [440, 0.6]], 0.07); tone('triangle', [[110, 1.1]], 0.12); },
    tap: () => noise(0.03, x => 1 - x, 'highpass', 3200, 0.07),
    thud: () => { noise(0.12, x => Math.pow(1 - x, 3), 'lowpass', 700, 0.7); tone('sine', [[130, 0.02], [70, 0.06]], 0.16); },
    card: () => noise(0.09, x => Math.sin(Math.PI * x), 'bandpass', 2600, 0.22),
    tick: () => { tone('square', [[1400, 0.03]], 0.05); tone('square', [[1100, 0.03]], 0.05, 0.25); tone('square', [[1400, 0.03]], 0.05, 0.5); },
  };
  function playReaction(r) {
    if (!ui.sound) return;
    try {
      if (r === 'yeehaw') { tone('sine', [[900, 0.12], [2200, 0.22], [600, 0.1], [2000, 0.25]], 0.08); speak('Yee-haw!', 'en-US', 1.1, 1.3); }
      if (r === 'laugh') { for (let i = 0; i < 5; i++) tone('triangle', [[520 - i * 25, 0.09], [420 - i * 25, 0.05]], 0.09, i * 0.16); speak('Ha ha ha ha!', 'en-US', 1.2, 1.2); }
      if (r === 'dun') { tone('sawtooth', [[294, 0.22]], 0.12); tone('sawtooth', [[277, 0.22]], 0.12, 0.3); tone('sawtooth', [[247, 1.1]], 0.14, 0.6); tone('sawtooth', [[123, 1.1]], 0.1, 0.6); }
      if (r === 'trombone') { [[392, 0.35], [370, 0.35], [349, 0.35]].forEach((n, i) => tone('triangle', [n], 0.13, i * 0.42)); tone('triangle', [[330, 0.25], [325, 0.2], [335, 0.2], [320, 0.25], [330, 0.2]], 0.13, 1.26); }
      if (r === 'applause') { for (let i = 0; i < 26; i++) noise(0.05, x => Math.pow(1 - x, 2), 'bandpass', 1500 + Math.random() * 1500, 0.5, Math.random() * 1.6); }
      if (r === 'whistle') { tone('sine', [[700, 0.05], [2100, 0.25]], 0.1); tone('sine', [[900, 0.08], [2300, 0.18], [700, 0.35]], 0.1, 0.45); }
      if (r === 'drum') { tone('sine', [[160, 0.02], [60, 0.18]], 0.6); noise(0.15, x => Math.pow(1 - x, 2), 'highpass', 1500, 0.5, 0.25); tone('sine', [[160, 0.02], [60, 0.18]], 0.6, 0.45); noise(0.6, x => Math.pow(1 - x, 1.5), 'highpass', 6000, 0.45, 0.7); }
      if (r === 'bang') { snd('shot'); setTimeout(() => snd('shot'), 260); setTimeout(() => snd('shot'), 520); }
      if (r === 'boo') { tone('sawtooth', [[180, 0.2], [140, 0.9]], 0.08); speak('Booooo!', 'en-US', 0.7, 0.6); }
      if (r === 'wow') { tone('sine', [[400, 0.1], [900, 0.5], [700, 0.3]], 0.1); speak('Wooow!', 'en-US', 0.8, 1.1); }
    } catch (e) {}
  }

  // ---------- hlasovky (podrž a hovor) ----------
  const VOICE_MAX = 8000;
  let recState = null;
  function bindMic(btn) {
    if (!btn) return;
    const start = e => { e.preventDefault(); e.stopPropagation(); startRec(btn); };
    const stop = e => { if (recState && recState.btn === btn) { e.preventDefault(); stopRec(); } };
    btn.addEventListener('pointerdown', start); btn.addEventListener('pointerup', stop); btn.addEventListener('pointerleave', stop); btn.addEventListener('pointercancel', stop);
    btn.addEventListener('contextmenu', e => e.preventDefault());
  }
  async function startRec(btn) {
    if (recState || !code || TV) return;
    if (!navigator.mediaDevices || !window.MediaRecorder) { toast(t('voice.unsupported')); return; }
    recState = { btn, chunks: [], t0: Date.now(), stopAsked: false };
    btn.classList.add('rec'); buzz(20);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
      if (!recState) { stream.getTracks().forEach(x => x.stop()); return; }
      const types = ['audio/webm;codecs=opus', 'audio/mp4', 'audio/ogg;codecs=opus', 'audio/webm'];
      const mime = types.find(x => MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(x)) || '';
      const mr = new MediaRecorder(stream, Object.assign({ audioBitsPerSecond: 24000 }, mime ? { mimeType: mime } : {}));
      recState.mr = mr; recState.stream = stream; recState.t0 = Date.now();
      mr.ondataavailable = ev => { if (ev.data && ev.data.size) recState && recState.chunks.push(ev.data); };
      mr.onstop = () => finishRec();
      mr.start();
      recState.timer = setTimeout(stopRec, VOICE_MAX);
      toast(t('voice.rec'));
      if (recState.stopAsked) stopRec();
    } catch (e) { toast(t('voice.denied')); btn.classList.remove('rec'); recState = null; }
  }
  function stopRec() {
    if (!recState) return;
    if (!recState.mr) { recState.stopAsked = true; return; }
    clearTimeout(recState.timer);
    if (recState.mr.state !== 'inactive') recState.mr.stop();
  }
  async function finishRec() {
    const R = recState; recState = null; if (!R) return;
    R.btn.classList.remove('rec'); try { R.stream.getTracks().forEach(x => x.stop()); } catch (e) {}
    const secs = Math.round((Date.now() - R.t0) / 1000);
    if (Date.now() - R.t0 < 600 || !R.chunks.length) { toast(t('voice.short')); return; }
    const blob = new Blob(R.chunks, { type: R.mr.mimeType || 'audio/webm' });
    const b64 = await new Promise(res => { const fr = new FileReader(); fr.onload = () => res(String(fr.result).split(',')[1] || ''); fr.readAsDataURL(blob); });
    try {
      const r = await rpc('strelil_voice_put', { p_code: code, p_pid: me.id, p_mime: (blob.type || 'audio/webm').slice(0, 60), p_audio: b64 }, 15000);
      if (!r.ok) { toast(t('voice.fail')); return; }
      voiceCache[r.id] = { mime: blob.type, audio: b64 };
      await act({ a: 'say', v: String(r.id), d: Math.max(1, secs) });
      closeSheet(); toast(t('voice.sent'));
    } catch (e) { toast(t('voice.fail')); }
  }
  const voiceCache = {};
  async function playVoice(id, force) {
    if (!ui.sound && !force) return;
    try {
      let v = voiceCache[id];
      if (!v) { const r = await rpc('strelil_voice_get', { p_code: code, p_id: Number(id) }, 15000); if (!r.ok) return; v = voiceCache[id] = { mime: r.mime, audio: r.audio }; }
      const a = new Audio('data:' + v.mime.split(';')[0] + ';base64,' + v.audio); a.volume = 1;
      await a.play();
    } catch (e) { if (force) toast(t('voice.cantPlay')); }
  }

  // ---------- veľká obrazovka (TV) ----------
  function tvLink() { return URL_SELF + '#' + code + '/tv'; }
  function joinLink() { return URL_SELF + '#' + code; }
  function loadQR() { if (window.qrcode || document.getElementById('qrjs')) return; const sc = document.createElement('script'); sc.id = 'qrjs'; sc.src = 'vendor/qrcode.js'; sc.onload = () => { if (TV) render(); }; document.head.appendChild(sc); }
  function qrSvg(txt) { if (!window.qrcode) return ''; try { const q = qrcode(0, 'M'); q.addData(txt); q.make(); return q.createSvgTag({ cellSize: 6, margin: 2, scalable: true }); } catch (e) { return ''; } }
  function renderTV() {
    const app = $('#app'); app.className = 'app app-tv';
    if (!S) { app.innerHTML = '<div class="center"><div class="logo">si/<em>strelil</em></div><p class="muted">' + esc(t('wait.connecting', { c: code })) + '</p></div>'; return; }
    const joinBox = '<div class="tv-join"><div class="tv-qr">' + qrSvg(joinLink()) + '</div><div><div class="muted">' + esc(t('tv.join')) + '</div><div class="tv-url">durica.si/strelil</div><div class="tv-code">' + esc(code) + '</div></div></div>';
    if (S.phase === 'lobby' || S.phase === 'chars') {
      mode = 'tv-lobby';
      app.innerHTML = '<div class="tv tv-lobby" id="tv"><div class="logo">si/<em>strelil</em></div><div class="tag">' + esc(t('home.tag')) + '</div>' + joinBox +
        '<div class="tv-plist">' + S.players.map(p => '<div class="tv-pl' + (S.phase === 'chars' && p.char ? ' done' : '') + '"><span class="dot" data-online="' + esc(p.id) + '"></span>' + esc(p.name) + (p.bot ? ' 🤖' : '') + (S.phase === 'chars' ? (p.char ? ' ✔' : ' …') : '') + '</div>').join('') + '</div>' +
        '<p class="muted tv-hint">' + esc(S.phase === 'chars' ? t('tv.picking') : t('lobby.waitHost')) + '</p></div>';
      refreshOnline(); return;
    }
    mode = 'tv-game';
    const W = innerWidth, H = innerHeight;
    const ps = S.players.slice().sort((a, b) => a.seat - b.seat);
    const n = ps.length, size = Math.round(Math.min(W, H) * (n <= 5 ? 0.15 : 0.13));
    const cx = W / 2, cy = H * 0.49, rx = W * 0.4, ry = H * 0.36;
    let seats = '';
    ps.forEach((p, i) => { const a = Math.PI / 2 + (i / n) * Math.PI * 2; const x = cx + rx * Math.cos(a), y = cy + ry * Math.sin(a) - size * 0.4; seats += portrait(p, size, { pos: ';left:' + x.toFixed(0) + 'px;top:' + y.toFixed(0) + 'px' }); });
    const ev = S.event && (S.opts.events || S.event === 'poludnie') ? D.EVENTS[S.event] : null;
    const top = S.discard[S.discard.length - 1];
    const cw = Math.round(Math.min(W, H) * 0.13);
    const logs = S.log.slice(-7).map(l => '<li class="lg-' + l.k + '">' + esc(logText(l)) + '</li>').join('');
    const over = S.phase === 'over' && fxBusy() === 0;
    app.innerHTML = '<div class="tv" id="tv"><div class="tv-top"><div class="logo sm">si/<em>strelil</em></div><div class="tv-round">' + esc(code) + ' · ' + esc(t('bar.round', { n: S.round })) + '</div>' + (ev ? '<div class="evchip">' + ev.ic + ' ' + esc(ev.n) + '<small>' + esc(ev.d) + '</small></div>' : '<span></span>') + '</div>' +
      '<div class="tv-ring">' + seats + '</div>' +
      '<div class="tv-mid" id="mid"><div class="board"><div class="deck" style="--w:' + cw + 'px"><i></i><i></i><i></i><b>' + S.deck.length + '</b></div><div class="discard" style="--w:' + cw + 'px">' + (top != null ? cardEl(top, { w: cw, cls: '', band: false }) : '<div class="emptyslot" style="--w:' + cw + 'px"></div>') + '</div></div>' +
      '<div class="status">' + esc(statusText()) + '</div><ul class="tv-log">' + logs + '</ul></div>' +
      (over ? '<div class="tv-over"><div class="ov-t">' + esc(S.winner ? t('over.' + S.winner) : t('over.end')) + '</div><div class="ov-cards">' + ps.map(p => '<div class="ov-p' + (E.winners(S).indexOf(p.id) >= 0 ? ' win' : '') + '">' + roleFace(p.role, { w: 110 }) + '<b>' + esc(p.name) + '</b></div>').join('') + '</div></div>' : '') +
      '<div class="tv-corner">' + joinBox + '</div></div>';
    if (S.phase === 'over' && !over) setTimeout(() => { if (TV && S && S.phase === 'over') render(); }, fxBusy() + 400);
    refreshOnline();
  }
  window.addEventListener('resize', () => { if (TV && S) render(); });

  // ---------- zákaz zoomovania ----------
  ['gesturestart', 'gesturechange', 'gestureend'].forEach(t => document.addEventListener(t, e => e.preventDefault(), { passive: false }));
  document.addEventListener('touchmove', e => { if (e.touches && e.touches.length > 1) e.preventDefault(); if (e.scale !== undefined && e.scale !== 1) e.preventDefault(); }, { passive: false });
  document.addEventListener('dblclick', e => e.preventDefault(), { passive: false });
  let lastTouchEnd = 0;
  document.addEventListener('touchend', e => {
    const now = Date.now();
    if (now - lastTouchEnd < 320 && !e.target.closest('input,textarea,.hc')) { e.preventDefault(); const b = e.target.closest('button'); if (b && !suppressClick) b.click(); }
    lastTouchEnd = now;
  }, { passive: false });
  window.addEventListener('wheel', e => { if (e.ctrlKey) e.preventDefault(); }, { passive: false });
  window.addEventListener('keydown', e => { if ((e.ctrlKey || e.metaKey) && ['+', '-', '=', '0'].indexOf(e.key) >= 0) e.preventDefault(); });

  // ---------- štart ----------
  buildD(); document.documentElement.lang = LANG;
  window.addEventListener('hashchange', () => { const m = /^#([A-Za-z]{4})(\/tv)?$/.exec(location.hash); if (m && (m[1].toUpperCase() !== code || !!m[2] !== TV)) enterRoom(m[1], !!m[2]); });
  loadLang(LANG, () => {
    if (!LS[LANG] && LANG !== 'sk') LANG = 'sk';
    buildD(); document.documentElement.lang = LANG;
    const hm = /^#([A-Za-z]{4})(\/tv)?$/.exec(location.hash); const startCode = hm ? hm[1] : '';
    if (hm && hm[2]) enterRoom(startCode, true);
    else if (startCode) {
      if (!me.name) { render(); const ci = $('#code'); if (ci) ci.value = startCode.toUpperCase(); toast(t('toast.joinHint')); }
      else enterRoom(startCode);
    } else render();
  });
})();
