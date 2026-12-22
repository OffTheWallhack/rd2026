/* Titulka, časť Moja história. Scroll len vyberie rok; text, fotky aj 3D písmeno sa potom zmenia samy.
   Žiadny skript tu neposúva stránku ani obrázky podľa prsta, preto sa nemá čo triasť. Parallax pri scrollovaní je čisto v CSS (brand.css, home.css). */
const $ = q => document.querySelector(q), $$ = q => [...document.querySelectorAll(q)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const sec = $('.hist'), stage = $('#stage'), caps = $$('.hcap li'), pics = $$('.d3 img'), yrs = $$('.hyrs button');
const SEQ = ['beton', 'lak', 'chrom', 'sklo', 'beton', 'lak'], LAST = SEQ.length - 1;
const list = $('.hcap'), nav = $('.hyrs');
let cur = 0, shown = 0, run = null, raf = 0, three = null;   // cur = rok, ktorý chce scroll; shown = rok, ktorý je práve napísaný

function show(n) {
  if (n === cur) return; cur = n;
  pics.forEach(p => p.classList.toggle('on', p.dataset.k === SEQ[n]));
  nav.style.setProperty('--i', n); yrs.forEach((b, i) => i === n ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'));
  if (three) three.go(n);
  if (run) run.forEach(a => a.updatePlaybackRate(3.2)); else swap();   // pri rýchlom scrolle sa rozbehnutá výmena dokončí zrýchlene, nikdy sa nepreruší
}
function swap() {
  if (shown === cur) return;
  const a = caps[shown], b = caps[cur]; list.classList.toggle('back', cur < shown); shown = cur;
  a.classList.replace('on', 'out'); b.classList.add('on', 'in');
  run = list.getAnimations ? list.getAnimations({ subtree: true }) : [];
  Promise.allSettled(run.map(x => x.finished)).then(() => { a.classList.remove('out'); b.classList.remove('in'); run = null; void list.offsetWidth; swap(); });
}
const range = () => sec.offsetHeight - stage.offsetHeight;   // koľko sa scrolluje, kým javisko stojí (na šírku telefónu 0)
let OFF = 0; const measure = () => { OFF = parseFloat(getComputedStyle(stage).top) || 0; }; measure(); addEventListener('resize', measure);   // výška hornej lišty
function check() {
  raf = 0; const r = sec.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight || range() < 99) return;
  const p = Math.max(0, Math.min(1, (OFF - r.top) / range())) * LAST;
  if (Math.abs(p - cur) > .62) show(Math.round(p));          // vôľa okolo hranice: rok nepreskakuje tam a späť
}
addEventListener('scroll', () => { raf = raf || requestAnimationFrame(check); }, { passive: true });
yrs.forEach((b, i) => b.addEventListener('click', () => {
  const r = sec.getBoundingClientRect(), pinned = r.top <= OFF + 1 && r.bottom >= OFF + stage.offsetHeight - 1;
  show(i); if (range() > 98) scrollTo({ top: scrollY + r.top - OFF + range() * i / LAST, behavior: pinned || calm ? 'instant' : 'smooth' });   // keď časť stojí, skok nie je vidno
}));
check();

// Predmety v časti Môj svet a v cenníku raz dopadnú na miesto, keď prídu na obrazovku. Potom sa už nehýbu.
if (!calm && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .2 });
  $$('.wo li, .offer, .gift').forEach((el, i) => { const im = el.querySelector('.ob, img'); im.style.transitionDelay = el.closest('.wo') ? i * 70 + 'ms' : '0s'; el.classList.add('drop'); io.observe(el); });
}

// Úvod na počítači: vrstvy sa jemne natočia za myšou. V mobile ich rozchádza len scroll cez CSS (home.css), tu sa nič nepočíta.
const sc = $('.sc');
if (sc && !calm && matchMedia('(hover: hover) and (pointer: fine)').matches) $('.h-hero').addEventListener('pointermove', e => {
  const r = e.currentTarget.getBoundingClientRect(); sc.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 2 - 1).toFixed(3)); sc.style.setProperty('--my', ((e.clientY - r.top) / r.height * 2 - 1).toFixed(3));
});

// 3D sa stiahne a pripraví po prvom pohybe na stránke, dávno pred históriou. Bez WebGL ostanú obrázky.
const wakes = ['scroll', 'pointerdown', 'keydown'], idle = window.requestIdleCallback || (f => setTimeout(f, 300));
function boot() {
  wakes.forEach(n => removeEventListener(n, boot));
  $$('.hi img').forEach(i => { i.loading = 'eager'; if (i.decode) i.decode().catch(() => {}); });   // fotky pripravené vopred, pri zmene roka nič nezabliká
  idle(() => import('./d3d.js').then(m => m.start({
    canvas: $('#gl'), url: new URL('../img/brand/D.glb', import.meta.url).href, seq: SEQ, calm,
    onLost: () => stage.classList.remove('live'), onBack: () => stage.classList.add('live')
  })).then(t => { three = t; t.go(cur, true); stage.classList.add('live'); window.__d3 = t; }).catch(() => {}), { timeout: 1200 });
}
wakes.forEach(n => addEventListener(n, boot, { passive: true }));
if (scrollY > 0) boot();
