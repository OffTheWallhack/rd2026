/* Titulka: parallax (len transform, jeden rAF) a 3D história. Všetko sa vypne pri „obmedziť pohyb“. */
const $ = q => document.querySelector(q), $$ = q => [...document.querySelectorAll(q)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const hero = $('[data-hero]'), ps = $$('[data-p]'), sec = $('.hist'), stage = $('#stage'), caps = $$('.hcap li'), sts = $$('.st img'), yrs = $$('.hyrs button');
const steps = ['beton', 'lak', 'chrom', 'sklo', 'beton', 'lak'], state = { t: 0, draw: null };
let q = 0, mx = 0, cur = -1;
function tick() {
  q = 0; const H = innerHeight, y = scrollY;
  if (!calm) {
    if (y < H * 1.2) hero.style.transform = `translate3d(${(mx * -12).toFixed(1)}px,${(y * .22).toFixed(1)}px,0)`;
    for (const e of ps) { const r = e.parentElement.getBoundingClientRect(); if (r.bottom < -200 || r.top > H + 200) continue; e.style.transform = `translate3d(0,${((r.top + r.height / 2 - H / 2) * e.dataset.p).toFixed(1)}px,0)`; }
  }
  const r = sec.getBoundingClientRect();
  if (r.bottom < -50 || r.top > H + 50) return;
  const t = state.t = Math.max(0, Math.min(steps.length - 1, -r.top / (r.height - stage.offsetHeight) * (steps.length - 1))), n = Math.round(t);
  if (n !== cur) { cur = n; caps.forEach((c, i) => c.classList.toggle('on', i === n)); sts.forEach((c, i) => c.classList.toggle('on', i === n)); yrs.forEach((b, i) => i === n ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current')); }
  if (state.draw) state.draw();
}
const ask = () => { q || (q = requestAnimationFrame(tick)); };
addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask);
if (matchMedia('(hover: hover)').matches) addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; if (scrollY < innerHeight) ask(); }, { passive: true });
yrs.forEach((b, i) => b.addEventListener('click', () => scrollTo({ top: sec.getBoundingClientRect().top + scrollY + (sec.offsetHeight - stage.offsetHeight) * i / (steps.length - 1), behavior: calm ? 'auto' : 'smooth' })));
tick();
// 3D sa sťahuje až keď sa človek blíži k histórii; bez WebGL ostanú obrázky
new IntersectionObserver((es, o) => {
  if (!es[0].isIntersecting) return; o.disconnect();
  import('./d3d.js').then(m => m.start({ canvas: $('#gl'), stage, url: new URL('../img/brand/D.glb', import.meta.url).href, steps, state, calm })).then(() => { stage.classList.add('live'); ask(); }).catch(() => {});
}, { rootMargin: '900px 0px' }).observe(sec);
