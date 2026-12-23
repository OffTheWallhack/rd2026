/* si/skenoval — ovládanie. Skeny sa ukladajú len do tohto prehliadača (IndexedDB), nič sa neposiela. */
(function () {
'use strict';
const $ = id => document.getElementById(id), on = (e, t, f, o) => e.addEventListener(t, f, o), uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), sleep = ms => new Promise(r => setTimeout(r, ms));
const ls = (k, v) => { try { if (v === undefined) return localStorage.getItem('sken_' + k); localStorage.setItem('sken_' + k, v); } catch (e) { } return null; };
const el = (t, a, ...c) => { const e = document.createElement(t); for (const k in a || {}) k === 'text' ? e.textContent = a[k] : k.startsWith('on') ? on(e, k.slice(2), a[k]) : e.setAttribute(k, a[k]); e.append(...c); return e; };
const icon = n => { const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), u = document.createElementNS('http://www.w3.org/2000/svg', 'use'); u.setAttribute('href', '#i-' + n); s.append(u); return s; };
const pl = n => n + (n === 1 ? ' strana' : n > 1 && n < 5 ? ' strany' : ' strán');
let toastT; const toast = m => { const t = $('toast'), d = document.querySelector('dialog[open]'); (d || document.body).append(t); t.textContent = m; t.classList.add('go'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('go'), 2800); };

const TYPES = {
  doc: { name: 'Sken', paper: 'auto', filter: 'doc', note: 'Zmluvy, faktúry, listy. A4 spozná sám.', find: 'Namier na papier' },
  rec: { name: 'Bloček', paper: 'free', filter: 'gray', note: 'Vyrovnaj ho, aby nebol pokrčený. Dĺžka môže byť akákoľvek.', find: 'Namier na bloček' },
  card: { name: 'Preukaz', paper: 'card', filter: 'photo', note: 'Odfoť prednú a zadnú stranu. V PDF budú obe na jednej A4 v skutočnej veľkosti.', find: 'Namier na preukaz' }
};
const LOOKS = [['doc', 'Čistý papier'], ['gray', 'Sivý'], ['bw', 'Čiernobiely'], ['photo', 'Fotka'], ['orig', 'Bez úprav']];
let type = TYPES[ls('type')] ? ls('type') : 'doc';

/* ---------- úložisko ---------- */
let dbp; const db = () => dbp || (dbp = new Promise((ok, no) => { const r = indexedDB.open('skenoval', 1); r.onupgradeneeded = () => { r.result.createObjectStore('docs', { keyPath: 'id' }); r.result.createObjectStore('pages', { keyPath: 'id' }); }; r.onsuccess = () => ok(r.result); r.onerror = () => { dbp = null; no(r.error); }; }));
const tx = async (s, mode, f) => { const d = await db(); return new Promise((ok, no) => { const t = d.transaction(s, mode), q = f(t.objectStore(s)); t.oncomplete = () => ok(q && q.result); t.onabort = t.onerror = () => no(t.error); }); };
const put = (s, v) => tx(s, 'readwrite', o => o.put(v)).catch(e => { toast(e && e.name === 'QuotaExceededError' ? 'V telefóne došlo miesto. Zmaž staré skeny.' : 'Sken sa nepodarilo uložiť do histórie.'); throw e; });
const get = (s, k) => tx(s, 'readonly', o => o.get(k)), del = (s, k) => tx(s, 'readwrite', o => o.delete(k)), all = s => tx(s, 'readonly', o => o.getAll());

/* ---------- worker a obrázky ---------- */
let wk, wid = 0; const wait = new Map();
function worker() { if (wk) return wk; wk = new Worker('scan-worker.js'); wk.onmessage = e => { const p = wait.get(e.data.id); wait.delete(e.data.id); if (p) e.data.err ? p[1](new Error(e.data.err)) : p[0](e.data.r); }; wk.onerror = () => { wait.forEach(p => p[1](new Error('worker'))); wait.clear(); wk = null; }; return wk; }
const ask = (op, cv, x) => new Promise((ok, no) => { const d = cv.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, cv.width, cv.height), id = ++wid; wait.set(id, [ok, no]); worker().postMessage(Object.assign({ id, op, w: cv.width, h: cv.height, buf: d.data.buffer }, x), [d.data.buffer]); });
const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; };
const drop = c => { c.width = c.height = 1; }; // iPhone drží pamäť plátna, kým ho nezmenšíš
const scaled = (src, w, h, max) => { const k = Math.min(1, max / Math.max(w, h)), c = canvas(w * k, h * k), g = c.getContext('2d', { willReadFrequently: true }); g.imageSmoothingQuality = 'high'; g.drawImage(src, 0, 0, c.width, c.height); return c; };
const toBuf = (c, t, q) => new Promise((ok, no) => c.toBlob(b => b ? b.arrayBuffer().then(ok, no) : no(new Error('blob')), t || 'image/jpeg', q || .92));
const loadImg = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(new Error('img')); i.src = src; });
const bufImg = async (buf, mime) => { const u = URL.createObjectURL(new Blob([buf], { type: mime || 'image/jpeg' })); try { return await loadImg(u); } finally { setTimeout(() => URL.revokeObjectURL(u), 4000); } };
const FULL = [[0, 0], [1, 0], [1, 1], [0, 1]];

async function render(p) {
  const im = await bufImg(p.orig), c = scaled(im, im.naturalWidth, im.naturalHeight, 4032), v = p.v = (p.v || 0) + 1;
  const r = await ask('process', c, { o: { q: p.q, paper: p.paper, filter: p.filter, rot: p.rot, max: p.type === 'card' ? 1600 : 3000 } }); drop(c);
  if (p.v !== v) return; // medzitým prišla novšia úprava
  const o = canvas(r.w, r.h); o.getContext('2d').putImageData(new ImageData(r.data, r.w, r.h), 0, 0);
  p.mime = p.filter === 'bw' ? 'image/png' : 'image/jpeg'; p.out = await toBuf(o, p.mime, .92); p.w = r.w; p.h = r.h; p.used = r.used; p.ocr = null;
  const t = scaled(o, r.w, r.h, 320); p.thumb = t.toDataURL('image/jpeg', .7); drop(t); drop(o);
}
async function makePage(cv, t) {
  const s = scaled(cv, cv.width, cv.height, 800), d = await ask('detect', s, { kind: t }); drop(s);
  const p = { id: uid(), type: t, orig: await toBuf(cv, 'image/jpeg', .92), ow: cv.width, oh: cv.height, q: d ? d.q : FULL, sure: !!d && d.score > .7, paper: d ? TYPES[t].paper : 'free', filter: TYPES[t].filter, rot: 0, sigs: [] };
  await render(p); return p;
}

/* ---------- domov ---------- */
let cur = null, pages = [], idx = 0, jobs = Promise.resolve(), pending = 0, retake = null;
function syncType() { document.querySelectorAll('[data-types] button').forEach(b => b.setAttribute('aria-pressed', b.dataset.t === type)); $('typeNote').textContent = TYPES[type].note; }
document.querySelectorAll('[data-types]').forEach(g => on(g, 'click', e => { const t = e.target.dataset.t; if (!t) return; type = t; ls('type', t); syncType(); lastQ = null; stable = 0; }));
const when = t => { const d = new Date(t), n = new Date(), day = x => new Date(x.getFullYear(), x.getMonth(), x.getDate()), k = Math.round((day(n) - day(d)) / 864e5); return k === 0 ? 'dnes ' + d.toLocaleTimeString('sk', { hour: '2-digit', minute: '2-digit' }) : k === 1 ? 'včera' : d.toLocaleDateString('sk'); };
async function history_() {
  let l = []; try { l = await all('docs'); } catch (e) { } l.sort((a, b) => b.updated - a.updated); $('histEmpty').hidden = l.length > 0;
  $('hist').replaceChildren(...l.map(d => el('li', {}, el('button', { onclick: () => openDoc(d.id) }, el('img', { src: d.thumb || 'data:,', alt: '' }), el('div', {}, el('b', { text: d.name }), el('span', { text: pl(d.pages.length) + ', ' + when(d.updated) }))))));
}
const views = ['cam', 'doc', 'crop', 'sign'];
function show(...v) { views.forEach(x => $(x).hidden = !v.includes(x)); const o = v.length > 0; if (o && !document.body.classList.contains('on')) history.pushState({ v: 1 }, ''); document.body.classList.toggle('on', o); }
function goHome() { stopCam(); document.querySelectorAll('dialog[open]').forEach(d => d.close()); freeUrls(); show(); cur = null; pages = []; retake = null; history_(); scrollTo(0, 0); }
on(window, 'popstate', goHome); const home = () => history.state && history.state.v ? history.back() : goHome();

async function openDoc(id) { await jobs; const d = await get('docs', id); if (!d) return; cur = d; pages = (await Promise.all(d.pages.map(p => get('pages', p)))).filter(Boolean); if (!pages.length) { await del('docs', id); return history_(); } idx = 0; showDoc(); }
async function saveDoc() { if (!cur) return; cur.pages = pages.map(p => p.id); cur.thumb = pages[0] && pages[0].thumb; cur.updated = Date.now(); await put('docs', cur); }
const newDoc = () => { const n = new Date(); cur = { id: uid(), name: TYPES[type].name + ' ' + n.toLocaleDateString('sk') , created: +n, updated: +n, pages: [] }; pages = []; };
const savePage = async p => { await put('pages', p); await saveDoc(); };

// fotky sa spracujú po jednej na pozadí, fotiť sa dá ďalej
function enqueue(getCanvas, t) {
  if (!cur) newDoc(); const own = cur, list = pages, rt = retake; retake = null; pending++; count();
  jobs = jobs.then(async () => {
    const cv = await getCanvas(); const p = await makePage(cv, t); drop(cv);
    if (own.dead) return;
    let i = rt ? list.findIndex(x => x.id === rt) : -1; if (i >= 0) { const old = list[i]; list[i] = p; await del('pages', old.id); } else { list.push(p); i = list.length - 1; }
    own.pages = list.map(x => x.id); own.thumb = list[0].thumb; own.updated = Date.now();
    try { await put('pages', p); await put('docs', own); } catch (e) { }
    if (cur === own) idx = i;
  }).catch(e => { console.error(e); toast('Túto fotku sa nepodarilo spracovať. Skús ju ešte raz.'); }).then(() => { pending--; count(); if (!$('doc').hidden && cur === own) draw(); else if (!document.body.classList.contains('on')) history_(); });
  return jobs;
}
function count() { const n = pages.length + pending; $('cCount').textContent = n; $('cDone').disabled = !n; }

async function pickFiles(files) {
  files = [...files].filter(f => /^image\//.test(f.type) || /\.(jpe?g|png|heic|webp)$/i.test(f.name)); if (!files.length) return toast('Vyber fotku, nie iný súbor.');
  stopCam(); if (!cur) newDoc(); show('doc'); for (const f of files) enqueue(async () => { const u = URL.createObjectURL(f); try { const im = await loadImg(u); return scaled(im, im.naturalWidth, im.naturalHeight, 4032); } finally { URL.revokeObjectURL(u); } }, type); draw();
}
['file', 'native'].forEach(i => on($(i), 'change', e => { const f = [...e.target.files]; e.target.value = ''; if (f.length) pickFiles(f); }));
$('bPick').onclick = $('cPick').onclick = () => $('file').click(); $('cNative').onclick = () => $('native').click(); $('bScan').onclick = () => { cur = null; pages = []; retake = null; openCam(); };
on(document, 'dragover', e => e.preventDefault()); on(document, 'drop', e => { e.preventDefault(); if (e.dataTransfer.files.length) pickFiles(e.dataTransfer.files); });

/* ---------- fotoaparát ---------- */
let stream = null, camTok = 0, lastQ = null, stable = 0, armed = true, lostN = 0, shooting = false, shotQ = null, auto = ls('auto') !== '0';
$('cAuto').setAttribute('aria-pressed', auto);
$('cAuto').onclick = () => { auto = !auto; ls('auto', auto ? 1 : 0); $('cAuto').setAttribute('aria-pressed', auto); stable = 0; };
async function openCam() {
  show('cam'); count(); const tok = ++camTok, v = $('vid'); $('camErr').hidden = true; $('hint').textContent = ''; $('poly').style.opacity = 0; $('cTorch').hidden = true; armed = true; lastQ = shotQ = null; stable = 0; shooting = false; $('cShot').disabled = false; worker();
  try {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) throw new Error('none');
    const s = await navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: { ideal: 'environment' }, width: { ideal: 3840 }, height: { ideal: 2160 } } });
    if (tok !== camTok) return s.getTracks().forEach(t => t.stop());
    stream = s; v.srcObject = s; await v.play(); const tr = s.getVideoTracks()[0]; on(tr, 'ended', () => { if (tok === camTok && !$('cam').hidden) openCam(); });
    try { if (tr.getCapabilities && tr.getCapabilities().torch) $('cTorch').hidden = false; } catch (e) { }
    loop(tok);
  } catch (e) {
    if (tok !== camTok) return; $('camErr').hidden = false; $('camErrT').textContent = e.name === 'NotAllowedError' ? 'Povoľ fotoaparát pre durica.si v nastaveniach Safari. Alebo odfoť papier cez appku Fotoaparát, výsledok bude rovnaký.' : 'Odfoť papier cez appku Fotoaparát, výsledok bude rovnaký.';
  }
}
function stopCam() { camTok++; if (stream) stream.getTracks().forEach(t => t.stop()); stream = null; $('vid').srcObject = null; $('cTorch').setAttribute('aria-pressed', false); }
$('cTorch').onclick = async () => { const b = $('cTorch'), x = b.getAttribute('aria-pressed') !== 'true'; try { await stream.getVideoTracks()[0].applyConstraints({ advanced: [{ torch: x }] }); b.setAttribute('aria-pressed', x); } catch (e) { toast('Svetlo sa nedá zapnúť.'); } };
$('cClose').onclick = () => { retake = null; if (pages.length + pending) return finish(); stopCam(); cur ? showDoc() : home(); };
$('cDone').onclick = finish; function finish() { stopCam(); showDoc(); if (!pending) idx = pages.length - 1; draw(); }
const far = (a, b) => a && b ? Math.max(...a.map((p, i) => Math.hypot(p[0] - b[i][0], p[1] - b[i][1]))) : 1;
async function loop(tok) {
  const v = $('vid'), small = canvas(8, 8), g = small.getContext('2d', { willReadFrequently: true }); let t0 = 0, miss = 0;
  while (tok === camTok) {
    await sleep(40); if (!v.videoWidth || document.hidden || shooting || pending > 2) continue;
    const k = 480 / Math.max(v.videoWidth, v.videoHeight), w = Math.round(v.videoWidth * k), h = Math.round(v.videoHeight * k); if (small.width !== w || small.height !== h) { small.width = w; small.height = h; }
    g.drawImage(v, 0, 0, w, h); let d = null; try { d = await ask('detect', small, { kind: type }); } catch (e) { } if (tok !== camTok) return; if (shooting) continue;
    if (!d) { miss++; if (miss > 2) { lastQ = null; stable = 0; if (!armed && ++lostN > 2) armed = true; } }
    else {
      miss = 0; const mv = far(d.q, lastQ), good = d.score > .8; if (mv < .014 && good) { if (!stable) t0 = Date.now(); stable++; } else stable = 0;
      lastQ = lastQ && mv < .03 ? lastQ.map((p, i) => [p[0] * .5 + d.q[i][0] * .5, p[1] * .5 + d.q[i][1] * .5]) : d.q;
      if (!armed && far(d.q, shotQ) > .07) { armed = true; stable = 0; }
      $('poly').classList.toggle('good', good && armed && stable > 1);
    }
    overlay(lastQ, v); const n = pages.length + pending;
    $('hint').textContent = !armed ? (type === 'card' ? (n % 2 ? 'Teraz otoč preukaz' : 'Hotovo, obe strany sú tu') : 'Hotovo. Polož ďalšiu stranu') : !lastQ ? TYPES[type].find : auto ? (stable > 1 ? 'Drž, fotím' : 'Podrž telefón pokojne') : 'Papier vidím, odfoť ho';
    if (auto && armed && stable >= 4 && Date.now() - t0 > 650) shoot();
  }
}
function overlay(q, v) {
  const p = $('poly'); if (!q) { p.style.opacity = 0; return; } const W = v.clientWidth, H = v.clientHeight, k = Math.min(W / v.videoWidth, H / v.videoHeight), w = v.videoWidth * k, h = v.videoHeight * k, x = (W - w) / 2, y = (H - h) / 2;
  p.setAttribute('points', q.map(c => (x + c[0] * w).toFixed(1) + ',' + (y + c[1] * h).toFixed(1)).join(' ')); p.style.opacity = armed ? 1 : .25;
}
const sharp = (v, c) => { const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(v, v.videoWidth * .25, v.videoHeight * .25, v.videoWidth * .5, v.videoHeight * .5, 0, 0, c.width, c.height); const d = g.getImageData(0, 0, c.width, c.height).data; let s = 0; for (let i = 4; i < d.length - 4; i += 4) { const e = 2 * d[i + 1] - d[i - 3] - d[i + 5]; s += e * e; } return s; };
async function shoot() {
  const v = $('vid'); if (shooting || !v.videoWidth) return; shooting = true; $('cShot').disabled = true;
  // z troch záberov po sebe necháme najostrejší
  const probe = canvas(480, 480), best = canvas(v.videoWidth, v.videoHeight), g = best.getContext('2d', { willReadFrequently: true }); let bs = -1;
  for (let i = 0; i < 3; i++) { const s = sharp(v, probe); if (s > bs) { bs = s; g.drawImage(v, 0, 0); } await sleep(45); } drop(probe);
  $('flash').classList.remove('go'); void $('flash').offsetWidth; $('flash').classList.add('go'); shotQ = lastQ; armed = false; lostN = 0; stable = 0; const rt = retake;
  enqueue(async () => best, type); if (rt) { finish(); return; }
  await sleep(450); shooting = false; $('cShot').disabled = false;
}
$('cShot').onclick = shoot;
on(document, 'visibilitychange', () => { if (!document.hidden && !$('cam').hidden && stream && stream.getVideoTracks()[0].readyState === 'ended') openCam(); });

/* ---------- sken ---------- */
let urls = new Map(); const freeUrls = () => { urls.forEach(u => URL.revokeObjectURL(u.u)); urls.clear(); };
const url = p => { const o = urls.get(p.id); if (o && o.b === p.out) return o.u; if (o) URL.revokeObjectURL(o.u); const u = URL.createObjectURL(new Blob([p.out], { type: p.mime })); urls.set(p.id, { u, b: p.out }); return u; };
function showDoc() { show('doc'); draw(); }
const sigImg = s => { const i = el('img', { src: s.img, alt: 'Podpis', class: 'sig' }); i.style.cssText = `left:${s.x * 100}%;top:${s.y * 100}%;width:${s.w * 100}%;--a:${s.a}deg`; return i; };
function draw() {
  idx = clamp(idx, 0, Math.max(0, pages.length - 1)); $('dName').value = cur ? cur.name : ''; const P = $('pages');
  const L = pages.map(p => { const b = el('div', {}); b.style.setProperty('--r', p.w / p.h); b.append(el('img', { alt: 'Strana skenu', draggable: 'false' }), ...p.sigs.map(sigImg)); return el('div', { class: 'pg' }, b); });
  if (pending) L.push(el('div', { class: 'pg' }, el('div', { class: 'spin', role: 'img', 'aria-label': 'Spracúvam' })));
  if (!pages.length && !pending) return home();
  P.replaceChildren(...L); P.scrollLeft = idx * P.clientWidth; P.scrollTo({ left: idx * P.clientWidth, behavior: 'instant' }); near(); strip(); state();
}
function near() { [...$('pages').children].forEach((e, i) => { const p = pages[i], im = p && e.querySelector('img'); if (!im) return; const s = Math.abs(i - idx) < 2 ? url(p) : p.thumb; if (im.getAttribute('src') !== s) im.src = s; }); }
function strip() { $('strip').replaceChildren(...pages.map((p, i) => el('button', { 'aria-label': 'Strana ' + (i + 1), 'aria-current': i === idx, onclick: () => { $('pages').scrollTo({ left: i * $('pages').clientWidth, behavior: 'smooth' }); } }, el('img', { src: p.thumb, alt: '' }))), el('button', { 'aria-label': 'Pridať stranu', onclick: () => { retake = null; openCam(); } }, icon('plus'))); }
function state() { const p = pages[idx]; $('warn').hidden = !p || p.sure; document.querySelectorAll('.tools button').forEach(b => b.disabled = !p); $('dExport').disabled = !pages.length || pending > 0; [...$('strip').children].forEach((b, i) => { if (i < pages.length) b.setAttribute('aria-current', i === idx); }); const c = $('strip').children[idx]; if (c) $('strip').scrollLeft = c.offsetLeft - $('strip').clientWidth / 2; }
on($('pages'), 'scroll', () => { const i = clamp(Math.round($('pages').scrollLeft / $('pages').clientWidth), 0, Math.max(0, pages.length - 1)); if (i !== idx) { idx = i; near(); state(); } }, { passive: true });
on(window, 'resize', () => { if (!$('doc').hidden) $('pages').scrollLeft = idx * $('pages').clientWidth; if (!$('crop').hidden) kLayout(); if (!$('sign').hidden) sLayout(); });
$('dBack').onclick = home; on($('dName'), 'change', () => { if (cur) { cur.name = $('dName').value.trim() || TYPES[type].name; $('dName').value = cur.name; saveDoc().catch(() => { }); } }); on($('dName'), 'keydown', e => { if (e.key === 'Enter') e.target.blur(); });
let editing = false;
async function edit(p, f) {
  if (editing) return; editing = true; f(p); const b = $('pages').children[pages.indexOf(p)]; if (b) b.firstChild.append(el('div', { class: 'busy' }, el('div', { class: 'spin' })));
  try { await render(p); await savePage(p); } catch (e) { console.error(e); toast('Úprava sa nepodarila. Skús to znova.'); } editing = false; if (!$('doc').hidden) draw();
}
$('tRot').onclick = () => edit(pages[idx], p => { const r = p.h / p.w; p.rot = (p.rot + 1) % 4; p.sigs.forEach(s => { [s.x, s.y] = [1 - s.y, s.x]; s.w /= r; s.a = (s.a + 90) % 360; }); });
$('tCrop').onclick = $('warn').onclick = () => openCrop(pages[idx]);

const sheet = (...c) => { $('sheetIn').replaceChildren(...c); if (!$('sheet').open) $('sheet').showModal(); };
['sheet', 'pad'].forEach(i => on($(i), 'click', e => { if (e.target === $(i)) $(i).close(); })); on($('sheet'), 'close', () => { expTok++; });
$('tFilter').onclick = async () => {
  const p = pages[idx], im = await bufImg(p.orig), tok = {}; sheet.t = tok;
  const g = el('div', { class: 'looks' }, ...LOOKS.map(([k, n]) => el('button', { 'aria-pressed': p.filter === k, 'data-k': k, onclick: () => { $('sheet').close(); if (p.filter !== k) edit(p, x => { x.filter = k; }); } }, el('span', { class: 'ph' }), n)));
  sheet(el('h2', { text: 'Vzhľad strany' }), g);
  if (pages.length > 1) g.after(el('div', { class: 'btns' }, el('button', { class: 'soft', text: 'Tento vzhľad na všetky strany', onclick: async () => { $('sheet').close(); for (const x of pages) if (x.filter !== p.filter) await edit(x, y => { y.filter = p.filter; }); toast('Hotovo, všetky strany sú rovnaké.'); } })));
  const c = scaled(im, im.naturalWidth, im.naturalHeight, 1100); for (const [k] of LOOKS) { if (sheet.t !== tok || !$('sheet').open) break; const r = await ask('process', c, { o: { q: p.q, paper: p.paper, filter: k, rot: p.rot, max: 640 } }), o = canvas(r.w, r.h); o.getContext('2d').putImageData(new ImageData(r.data, r.w, r.h), 0, 0); const b = g.querySelector(`[data-k=${k}] .ph`); if (b) b.replaceWith(el('img', { src: o.toDataURL('image/jpeg', .85), alt: '' })); drop(o); } drop(c);
};
$('tMore').onclick = () => {
  const p = pages[idx], i = idx, close = f => () => { $('sheet').close(); f(); }, B = (t, f, c) => el('button', Object.assign({ text: t, onclick: close(f) }, c ? { class: c } : {}));
  const move = d => async () => { pages.splice(i, 1); pages.splice(i + d, 0, p); idx = i + d; await saveDoc().catch(() => { }); draw(); }, L = el('div', { class: 'list' });
  if (i > 0) L.append(B('Posunúť dopredu', move(-1))); if (i < pages.length - 1) L.append(B('Posunúť dozadu', move(1)));
  L.append(B('Odfotiť túto stranu znova', () => { retake = p.id; type = p.type; syncType(); openCam(); }), B('Zmazať túto stranu', async () => { if (pages.length === 1) return kill(); pages.splice(i, 1); await del('pages', p.id); await saveDoc().catch(() => { }); draw(); }, 'del'), B('Zmazať celý sken', kill, 'del'));
  const seg = el('div', { class: 'seg' }, ...[['auto', 'Samo'], ['a4', 'A4'], ['a5', 'A5'], ['letter', 'Letter'], ['free', 'Voľný']].map(([k, n]) => el('button', { text: n, 'aria-pressed': p.paper === k, onclick: close(() => edit(p, x => { x.paper = k; if (x.type === 'card') x.type = 'doc'; })) })));
  sheet(el('h2', { text: 'Strana ' + (i + 1) + ' z ' + pages.length }), L, el('p', { class: 'lab', text: 'Veľkosť papiera' }), seg);
};
async function kill() { if (!confirm('Naozaj zmazať celý sken? Nedá sa to vrátiť.')) return; const d = cur, l = pages; d.dead = true; cur = null; for (const p of l) await del('pages', p.id); await del('docs', d.id); home(); }

/* ---------- rohy ---------- */
let kp = null, kq = null, kI = null;
async function openCrop(p) { kp = p; kq = p.q.map(c => c.slice()); kI = await bufImg(p.orig); $('kImg').src = kI.src; $('kImg').src = URL.createObjectURL(new Blob([p.orig], { type: 'image/jpeg' })); show('doc', 'crop'); kLayout(); }
const fitBox = (box, wrap, r) => { const W = wrap.clientWidth, H = wrap.clientHeight, w = Math.min(W, H * r); box.style.width = w + 'px'; box.style.height = w / r + 'px'; };
function kLayout() { fitBox($('kBox'), $('kFit'), kp.ow / kp.oh); $('kBox').querySelectorAll('.h').forEach(e => e.remove()); for (let i = 0; i < 8; i++) $('kBox').append(el('div', { class: 'h' + (i > 3 ? ' e' : ''), 'data-i': i })); kDraw(); }
const convex = q => { let s = 0; for (let i = 0; i < 4; i++) { const a = q[i], b = q[(i + 1) % 4], c = q[(i + 2) % 4], z = (b[0] - a[0]) * (c[1] - b[1]) - (b[1] - a[1]) * (c[0] - b[0]); if (z < .0008) return false; s += z; } return true; };
function kDraw() {
  const W = $('kBox').clientWidth, H = $('kBox').clientHeight, S = kq.map(c => [c[0] * W, c[1] * H]), pts = S.map(c => c.join(',')).join(' '); $('kPoly').setAttribute('points', pts); $('kDim').setAttribute('d', `M0 0H${W}V${H}H0ZM${S.map(c => c.join(' ')).join('L')}Z`);
  $('kBox').querySelectorAll('.h').forEach((e, i) => { const a = S[i % 4], b = S[(i + 1) % 4], m = i < 4 ? a : [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; e.style.left = m[0] + 'px'; e.style.top = m[1] + 'px'; if (i > 3) e.style.setProperty('--a', Math.atan2(b[1] - a[1], b[0] - a[0]) + 'rad'); });
}
on($('kBox'), 'pointerdown', e => {
  const h = e.target.closest('.h'); if (!h) return; e.preventDefault(); h.setPointerCapture(e.pointerId); const i = +h.dataset.i, x0 = e.clientX, y0 = e.clientY, q0 = kq.map(c => c.slice()), W = $('kBox').clientWidth, H = $('kBox').clientHeight, lp = $('loupe'), g = lp.getContext('2d');
  const mv = ev => {
    const dx = (ev.clientX - x0) / W, dy = (ev.clientY - y0) / H, q = q0.map(c => c.slice()); for (const j of i < 4 ? [i] : [i - 4, (i - 3) % 4]) q[j] = [clamp(q0[j][0] + dx, 0, 1), clamp(q0[j][1] + dy, 0, 1)]; if (convex(q)) kq = q; kDraw();
    if (i < 4) { const c = kq[i], r = kI.naturalWidth * .07; lp.hidden = false; lp.classList.toggle('r', c[0] < .5); g.fillStyle = '#000'; g.fillRect(0, 0, 260, 260); g.drawImage(kI, c[0] * kI.naturalWidth - r, c[1] * kI.naturalHeight - r, 2 * r, 2 * r, 0, 0, 260, 260); g.strokeStyle = '#ff3b3d'; g.lineWidth = 3; for (const j of [(i + 1) % 4, (i + 3) % 4]) { g.beginPath(); g.moveTo(130, 130); g.lineTo(130 + (kq[j][0] - c[0]) * kI.naturalWidth / r * 130, 130 + (kq[j][1] - c[1]) * kI.naturalHeight / r * 130); g.stroke(); } }
  }, up = () => { lp.hidden = true; h.removeEventListener('pointermove', mv); };
  on(h, 'pointermove', mv); on(h, 'pointerup', up, { once: true }); on(h, 'pointercancel', up, { once: true }); mv(e);
});
const kClose = () => { URL.revokeObjectURL($('kImg').src); show('doc'); };
$('kX').onclick = kClose; $('kAll').onclick = () => { kq = FULL.map(c => c.slice()); kDraw(); };
$('kAuto').onclick = async () => { const c = scaled(kI, kI.naturalWidth, kI.naturalHeight, 800), d = await ask('detect', c, { kind: kp.type }); drop(c); if (d) { kq = d.q; kDraw(); } else toast('Papier som nenašiel. Potiahni rohy ručne.'); };
$('kOk').onclick = () => { const p = kp, q = kq; kClose(); edit(p, x => { x.q = q; x.sure = true; if (x.paper === 'free' && x.type === 'doc') x.paper = 'auto'; }); };

/* ---------- podpis ---------- */
let sp = null, sg = [], sel = -1, strokes = [], col = '#1D3FA8';
$('tSign').onclick = () => { sp = pages[idx]; sg = sp.sigs.map(s => Object.assign({}, s)); sel = sg.length - 1; $('sImg').src = url(sp); show('doc', 'sign'); sLayout(); if (!sg.length) ls('sig') ? addSig() : openPad(); };
function sLayout() { fitBox($('sBox'), $('sFit'), sp.w / sp.h); sDraw(); }
function sPos(e, s) { e.style.cssText = `left:${s.x * 100}%;top:${s.y * 100}%;width:${s.w * 100}%;--a:${s.a}deg`; }
function sDraw() { $('sBox').querySelectorAll('.sbox').forEach(e => e.remove()); sg.forEach((s, i) => { const e = el('div', { class: 'sbox' + (i === sel ? ' sel' : ''), 'data-i': i }, el('img', { src: s.img, alt: 'Podpis' }), el('i', {})); sPos(e, s); $('sBox').append(e); }); $('sDel').disabled = sel < 0; $('sNew').hidden = !ls('sig'); }
async function addSig() { const img = ls('sig'); if (!img) return openPad(); const i = await loadImg(img), w = .32; sg.push({ img, x: .68, y: .82, w, a: 0, r: i.naturalHeight / i.naturalWidth }); sel = sg.length - 1; sDraw(); }
on($('sBox'), 'pointerdown', e => {
  const b = e.target.closest('.sbox'); if (!b) { sel = -1; return sDraw(); } e.preventDefault(); const i = +b.dataset.i, s = sg[i], size = e.target.tagName === 'I', x0 = e.clientX, y0 = e.clientY, o = Object.assign({}, s), R = $('sBox').getBoundingClientRect(); sel = i; $('sBox').querySelectorAll('.sbox').forEach((n, j) => n.classList.toggle('sel', j === i)); $('sDel').disabled = false; b.setPointerCapture(e.pointerId);
  const cx = R.left + o.x * R.width, cy = R.top + o.y * R.height, d0 = Math.hypot(x0 - cx, y0 - cy), mv = ev => { if (size) s.w = clamp(o.w * Math.hypot(ev.clientX - cx, ev.clientY - cy) / d0, .06, .95); else { s.x = clamp(o.x + (ev.clientX - x0) / R.width, 0, 1); s.y = clamp(o.y + (ev.clientY - y0) / R.height, 0, 1); } sPos(b, s); }, up = () => b.removeEventListener('pointermove', mv);
  on(b, 'pointermove', mv); on(b, 'pointerup', up, { once: true }); on(b, 'pointercancel', up, { once: true });
});
$('sAdd').onclick = addSig; $('sNew').onclick = openPad; $('sDel').onclick = () => { sg.splice(sel, 1); sel = -1; sDraw(); }; $('sX').onclick = () => show('doc');
$('sOk').onclick = async () => { sp.sigs = sg; show('doc'); draw(); await savePage(sp).catch(() => { }); };
function openPad() { strokes = []; $('pad').showModal(); const c = $('padC'), k = Math.min(3, devicePixelRatio || 1); c.width = c.clientWidth * k; c.height = c.clientHeight * k; pDraw(); }
// ťah pera: rýchlejší pohyb = tenšia čiara
function ink(g, k, ox, oy) { g.lineCap = g.lineJoin = 'round'; g.strokeStyle = g.fillStyle = col; for (const s of strokes) { if (s.length === 1) { g.beginPath(); g.arc((s[0][0] - ox) * k, (s[0][1] - oy) * k, 1.9 * k, 0, 7); g.fill(); continue; } let w = 3; for (let i = 1; i < s.length; i++) { const a = s[Math.max(0, i - 2)], b = s[i - 1], c = s[i], v = Math.hypot(c[0] - b[0], c[1] - b[1]) / Math.max(4, c[2] - b[2]); w += (clamp(3.9 - v * 1.5, 1.6, 3.9) - w) * .3; g.lineWidth = w * k; g.beginPath(); g.moveTo(((a[0] + b[0]) / 2 - ox) * k, ((a[1] + b[1]) / 2 - oy) * k); g.quadraticCurveTo((b[0] - ox) * k, (b[1] - oy) * k, ((b[0] + c[0]) / 2 - ox) * k, ((b[1] + c[1]) / 2 - oy) * k); g.stroke(); } } }
function pDraw() { const c = $('padC'), g = c.getContext('2d'); g.clearRect(0, 0, c.width, c.height); ink(g, c.width / c.clientWidth, 0, 0); $('padOk').disabled = !strokes.length; $('padCol').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.c === col)); }
on($('padC'), 'pointerdown', e => { e.preventDefault(); const c = $('padC'); c.setPointerCapture(e.pointerId); const R = c.getBoundingClientRect(), s = [[e.clientX - R.left, e.clientY - R.top, e.timeStamp]]; strokes.push(s); pDraw(); const mv = ev => { for (const x of ev.getCoalescedEvents && ev.getCoalescedEvents().length ? ev.getCoalescedEvents() : [ev]) { const l = s[s.length - 1], X = x.clientX - R.left, Y = x.clientY - R.top; if (Math.hypot(X - l[0], Y - l[1]) > 1.2) s.push([X, Y, x.timeStamp]); } pDraw(); }, up = () => c.removeEventListener('pointermove', mv); on(c, 'pointermove', mv); on(c, 'pointerup', up, { once: true }); on(c, 'pointercancel', up, { once: true }); });
on($('padCol'), 'click', e => { if (e.target.dataset.c) { col = e.target.dataset.c; pDraw(); } }); $('padClr').onclick = () => { strokes = []; pDraw(); };
$('padOk').onclick = () => { const P = strokes.flat(), x0 = Math.min(...P.map(p => p[0])) - 5, y0 = Math.min(...P.map(p => p[1])) - 5, w = Math.max(...P.map(p => p[0])) + 5 - x0, h = Math.max(...P.map(p => p[1])) + 5 - y0, k = 900 / Math.max(w, h), c = canvas(w * k, h * k); ink(c.getContext('2d'), k, x0, y0); ls('sig', c.toDataURL('image/png')); drop(c); $('pad').close(); addSig(); };

/* ---------- čítanie textu ---------- */
let tess = null, prog = null;
async function reader() {
  if (tess) return tess; if (!window.Tesseract) await new Promise((ok, no) => { const s = el('script', { src: 'ocr/tesseract.min.js' }); s.onload = ok; s.onerror = () => { s.remove(); no(new Error('ocr')); }; document.head.append(s); });
  const u = f => new URL('ocr/' + f, location.href).href.replace(/\/$/, '');
  tess = await Tesseract.createWorker('slk', 1, { workerPath: u('worker.min.js'), corePath: u('tesseract-core-simd-lstm.wasm.js'), langPath: u(''), gzip: true, logger: m => { if (m.status === 'recognizing text' && prog) prog(m.progress); } }); return tess;
}
let ocrQ = Promise.resolve(); const readPage = (p, f) => ocrQ = ocrQ.catch(() => { }).then(() => readNow(p, f));
async function readNow(p, f) {
  if (p.ocr) return p.ocr; const out = p.out, w = await reader(), im = await bufImg(out, p.mime), c = scaled(im, p.w, p.h, 2500); prog = f; const { data } = await w.recognize(c, {}, { text: true, blocks: true }); prog = null; const W = c.width, H = c.height; drop(c);
  const words = []; (data.blocks || []).forEach(b => b.paragraphs.forEach(g => g.lines.forEach(l => l.words.forEach(x => { if (x.confidence > 3 && x.text.trim()) words.push([x.text, x.bbox.x0 / W, l.bbox.y0 / H, (x.bbox.x1 - x.bbox.x0) / W, (l.bbox.y1 - l.bbox.y0) / H]); }))));
  const r = { text: data.text.trim(), words }; if (p.out === out) { p.ocr = r; put('pages', p).catch(() => { }); } return r;
}
$('tText').onclick = async () => {
  const p = pages[idx], st = el('p', { class: 'stat', role: 'status', text: 'Čítam text…' }); sheet(el('h2', { text: 'Text zo strany' }), st);
  try { const r = await readPage(p, x => { st.textContent = 'Čítam text, ' + Math.round(x * 100) + ' %'; }); if (!st.isConnected) return; if (!r.text) { st.textContent = 'Na tejto strane som žiadny text nenašiel.'; return; }
    const t = el('textarea', { id: 'ocrT', 'aria-label': 'Prečítaný text', spellcheck: 'false' }); t.value = r.text; st.replaceWith(t, el('p', { class: 'note', text: 'Mená, čísla a sumy si skontroluj, čítanie sa môže pomýliť.' }), el('div', { class: 'btns' }, el('button', { class: 'primary', text: 'Kopírovať', onclick: async () => { try { await navigator.clipboard.writeText(t.value); toast('Skopírované'); } catch (e) { t.select(); document.execCommand('copy'); toast('Skopírované'); } } })));
  } catch (e) { console.error(e); st.textContent = 'Text sa nepodarilo prečítať. Prvýkrát treba internet, skús to znova.'; }
};

/* ---------- uloženie ---------- */
let expTok = 0; const opt = { fmt: 'pdf', q: ls('q') || 'mid', ocr: ls('ocr') === '1' };
const Q = { small: [1500, .5, 2000], mid: [2200, .74, 2600], max: [9999, .9, 9999] };
const size = b => b > 1048576 ? (b / 1048576).toFixed(1).replace('.', ',') + ' MB' : Math.max(1, Math.round(b / 1024)) + ' kB';
const fname = () => (cur.name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^\w.-]+/g, '-').replace(/\.?-+|\.$/g, '-').replace(/^-+|-+$/g, '')) || 'sken';
async function pageCanvas(p, max) { const im = await bufImg(p.out, p.mime), c = canvas(p.w * Math.min(1, max / Math.max(p.w, p.h)), p.h * Math.min(1, max / Math.max(p.w, p.h))), g = c.getContext('2d', { willReadFrequently: true }); g.imageSmoothingQuality = 'high'; g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(im, 0, 0, c.width, c.height); for (const s of p.sigs) { const i = await loadImg(s.img), w = s.w * c.width, h = w * i.naturalHeight / i.naturalWidth; g.save(); g.translate(s.x * c.width, s.y * c.height); g.rotate(s.a * Math.PI / 180); g.drawImage(i, -w / 2, -h / 2, w, h); g.restore(); } return c; }
async function bits(c) { const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data, rb = (c.width + 7) >> 3, o = new Uint8Array(rb * c.height); for (let y = 0, i = 0; y < c.height; y++) for (let x = 0; x < c.width; x++, i += 4) if (d[i] > 140) o[y * rb + (x >> 3)] |= 128 >> (x & 7); return new Uint8Array(await new Response(new Blob([o]).stream().pipeThrough(new CompressionStream('deflate'))).arrayBuffer()); }
async function pack(p, q) { const bw = p.filter === 'bw' && !p.sigs.length && 'CompressionStream' in window, c = await pageCanvas(p, bw ? q[2] : q[0]), o = { pw: c.width, ph: c.height, bits: bw ? 1 : 8 }; o.bytes = bw ? await bits(c) : new Uint8Array(await toBuf(c, 'image/jpeg', q[1])); drop(c); return o; }
const isCard = p => p.type === 'card' && p.used === 'card';
function groups() { const g = []; pages.forEach(p => { const l = g[g.length - 1]; if (isCard(p) && l && l.length === 1 && isCard(l[0])) l.push(p); else g.push([p]); }); return g; }
function body(p) { let s = p.used === 'a5' ? [419.53, 595.28] : p.used === 'letter' ? [612, 792] : p.used === 'a4' ? [595.28, 841.89] : null; const land = p.w > p.h; if (s) return land ? [s[1], s[0]] : s; const w = p.type === 'rec' ? 226.77 : land ? 841.89 : Math.min(595.28, 841.89 * p.w / p.h); return [w, w * p.h / p.w]; }
// preukaz: predná a zadná strana pod sebou na A4, v skutočnej veľkosti 85,6 × 54 mm
const cardAt = (p, i, n) => { const L = 242.65, S = 153.07, w = p.w > p.h ? L : S, h = p.w > p.h ? S : L, y = n === 1 ? 421 - h / 2 : i ? 421 + 24 : 421 - 24 - h; return { x: (595.28 - w) / 2, y, w, h }; };
async function build(tok, say) {
  const live = () => { if (tok !== expTok) throw new Error('stop'); }, q = Q[opt.q], G = groups(), name = fname();
  if (opt.fmt === 'pdf') {
    const out = []; let n = 0;
    for (const g of G) {
      const card = isCard(g[0]), b = card ? [595.28, 841.89] : body(g[0]), pg = { w: b[0], h: b[1], images: [], words: [] };
      for (let i = 0; i < g.length; i++) {
        const p = g[i]; n++; say('Pripravujem stranu ' + n + ' z ' + pages.length); const r = card ? cardAt(p, i, g.length) : { x: 0, y: 0, w: b[0], h: b[1] };
        if (opt.ocr) { const t = await readPage(p, x => { if (tok === expTok) say('Čítam text, strana ' + n + ' z ' + pages.length + ', ' + Math.round(x * 100) + ' %'); }); live(); t.words.forEach(w => pg.words.push({ t: w[0], x: r.x + w[1] * r.w, y: r.y + w[2] * r.h, w: w[3] * r.w, h: w[4] * r.h })); }
        pg.images.push(Object.assign(await pack(p, q), r)); live();
      } out.push(pg);
    }
    return [new File([makePDF(out, cur.name)], name + '.pdf', { type: 'application/pdf' })];
  }
  const F = []; for (let i = 0; i < G.length; i++) {
    const g = G[i]; say('Pripravujem obrázok ' + (i + 1) + ' z ' + G.length); let c;
    if (isCard(g[0])) { const k = Math.min(3200, q[0] * 1.3) / 841.89; c = canvas(595.28 * k, 841.89 * k); const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.imageSmoothingQuality = 'high'; for (let j = 0; j < g.length; j++) { const m = await pageCanvas(g[j], 9999), r = cardAt(g[j], j, g.length); x.drawImage(m, r.x * k, r.y * k, r.w * k, r.h * k); drop(m); } }
    else c = await pageCanvas(g[0], q[0]);
    F.push(new File([await toBuf(c, 'image/jpeg', q[1])], name + (G.length > 1 ? '-' + (i + 1) : '') + '.jpg', { type: 'image/jpeg' })); drop(c); live();
  } return F;
}
$('dExport').onclick = () => {
  if (document.activeElement === $('dName')) $('dName').blur(); let files = null;
  const st = el('p', { class: 'stat', role: 'status' }), share = el('button', { class: 'primary', text: 'Zdieľať' }), save = el('button', { class: 'soft', text: 'Stiahnuť' }), touch = matchMedia('(pointer: coarse)').matches;
  const seg = (k, l) => el('div', { class: 'seg', role: 'group' }, ...l.map(([v, n]) => el('button', { text: n, 'data-v': v, 'aria-pressed': opt[k] === v, onclick: e => { opt[k] = v; if (k === 'q') ls('q', v); e.target.parentNode.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b === e.target)); go(); } })));
  const chk = el('input', { type: 'checkbox', onchange: () => { opt.ocr = chk.checked; ls('ocr', chk.checked ? 1 : 0); go(); } }); chk.checked = opt.ocr; const sw = el('label', { class: 'sw' }, el('span', {}, 'Text sa dá hľadať', el('small', { text: 'V PDF sa dá vyhľadávať a kopírovať. Trvá to dlhšie.' })), chk);
  async function go() {
    const tok = ++expTok; files = null; share.disabled = save.disabled = true; sw.hidden = opt.fmt !== 'pdf'; st.textContent = 'Pripravujem…';
    try { const f = await build(tok, m => { if (tok === expTok) st.textContent = m; }); if (tok !== expTok) return; files = f; share.disabled = save.disabled = false; st.textContent = (f.length > 1 ? f.length + (f.length < 5 ? ' obrázky, ' : ' obrázkov, ') : '') + size(f.reduce((a, x) => a + x.size, 0)); }
    catch (e) { if (e.message === 'stop' || tok !== expTok) return; console.error(e); st.textContent = opt.ocr && opt.fmt === 'pdf' ? 'Čítanie textu sa nepodarilo. Vypni „Text sa dá hľadať“ alebo skús znova s internetom.' : 'Nepodarilo sa. Skús menšiu kvalitu.'; }
  }
  share.onclick = async () => { if (!files) return; try { await navigator.share({ files }); } catch (e) { if (e.name !== 'AbortError') { toast('Zdieľanie nešlo, súbor sťahujem.'); down(); } } };
  const down = async () => { for (const f of files || []) { const u = URL.createObjectURL(f), a = el('a', { href: u, download: f.name }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 60000); await sleep(350); } }; save.onclick = down;
  let can = false; try { can = navigator.canShare && navigator.canShare({ files: [new File(['x'], 'a.pdf', { type: 'application/pdf' })] }); } catch (e) { }
  if (!can) { share.hidden = true; save.className = 'primary'; }
  sheet(el('h2', { text: 'Uložiť sken' }), seg('fmt', [['pdf', 'PDF'], ['jpg', 'JPEG']]), el('p', { class: 'lab', text: 'Veľkosť súboru' }), seg('q', [['small', 'Malý do mailu'], ['mid', 'Bežný'], ['max', 'Najlepší']]), sw, st, el('div', { class: 'btns' }, save, share), ...(can && touch ? [el('p', { class: 'note', text: 'Do Súborov alebo mailu ho pošleš cez Zdieľať.' })] : [])); go();
};

/* ---------- štart ---------- */
syncType(); if (history.state) history.replaceState(null, ''); history_();
const alone = navigator.standalone || matchMedia('(display-mode: standalone)').matches, ios = /iPhone|iPad/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
if (ios && !alone && !ls('tip')) { $('tip').hidden = false; $('tipOk').onclick = () => { ls('tip', 1); $('tip').hidden = true; }; document.querySelector('main .wrap').insertBefore($('tip'), $('histCard')); }
try { navigator.storage && navigator.storage.persist && navigator.storage.persist().catch(() => { }); } catch (e) { }
on(document, 'gesturestart', e => e.preventDefault());
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => { });
})();
