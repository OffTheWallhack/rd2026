/* si/odkazal: hlasovky ukryté na miestach. Zvuk a šifrovanie sú v zvuk.js, server je edge funkcia odkazal. */
(function () {
  'use strict';
  var API = 'https://znsrokpaoczljisaoulu.supabase.co/functions/v1/odkazal?a=';
  var DOMOV = 'https://durica.si/odkazal/', MAX_S = 60;
  var $ = function (id) { return document.getElementById(id); };
  var audio = $('audio');

  /* ---------- pomôcky ---------- */
  function ls(k, v) { try { if (v === undefined) return JSON.parse(localStorage.getItem(k)); localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return v === undefined ? null : false; } }
  function el(t, cls, txt) { var e = document.createElement(t); if (cls) e.className = cls; if (txt !== undefined) e.textContent = txt; return e; }
  function ikona(n) { var s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), u = document.createElementNS('http://www.w3.org/2000/svg', 'use'); u.setAttribute('href', '#i-' + n); s.appendChild(u); return s; }
  var toastT; function toast(t) { var x = $('toast'); x.textContent = t; x.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(function () { x.classList.remove('on'); }, 3400); }
  function gc(co) { try { if (window.goatcounter && goatcounter.count) goatcounter.count({ path: '/odkazal/' + co, title: 'si/odkazal: ' + co, event: true }); } catch (e) {} }
  function mmss(s) { s = Math.max(0, Math.round(s)); return (s / 60 | 0) + ':' + ('0' + s % 60).slice(-2); }
  function metre(m) { return m < 1000 ? Math.round(m < 100 ? m : m / 10) * (m < 100 ? 1 : 10) + ' m' : (m / 1000).toFixed(m < 10000 ? 1 : 0).replace('.', ',') + ' km'; }
  function den(d) { return new Date(d).toLocaleDateString('sk-SK', { day: 'numeric', month: 'long', year: 'numeric' }); }
  function vzdial(a, b) {
    var r = Math.PI / 180, x = Math.sin((b.lat - a.lat) * r / 2), y = Math.sin((b.lng - a.lng) * r / 2);
    return 12742000 * Math.asin(Math.sqrt(x * x + Math.cos(a.lat * r) * Math.cos(b.lat * r) * y * y));
  }
  function smer(a, b) {
    var r = Math.PI / 180, y = Math.sin((b.lng - a.lng) * r) * Math.cos(b.lat * r), x = Math.cos(a.lat * r) * Math.sin(b.lat * r) - Math.sin(a.lat * r) * Math.cos(b.lat * r) * Math.cos((b.lng - a.lng) * r);
    return (Math.atan2(y, x) / r + 360) % 360;
  }
  var CHYBY = {
    vela: 'Priveľa pokusov. Skús to o chvíľu.', nie_je: 'Taký odkaz tu nie je. Možno už vypršal.', daleko: 'Ešte nie si na mieste. Podíď bližšie.',
    velke: 'Nahrávka je príliš dlhá.', plno: 'Úložisko je plné. Skús to neskôr.', nazov: 'Napíš názov odkazu.', kluc: 'Tento kľúč nesedí.', siet: 'Nejde internet. Skús to znova.'
  };
  function hlaska(e) { return CHYBY[e && e.kod] || 'Niečo sa pokazilo. Skús to znova.'; }
  function volaj(a, telo, bin) {
    var f = telo instanceof FormData;
    return fetch(API + a, telo ? { method: 'POST', body: f ? telo : JSON.stringify(telo), headers: f ? {} : { 'content-type': 'application/json' } } : {})
      .catch(function () { throw { kod: 'siet' }; })
      .then(function (r) {
        if (r.ok) return bin ? r.arrayBuffer().then(function (b) { return new Uint8Array(b); }) : r.json();
        return r.json().catch(function () { return {}; }).then(function (j) { j.kod = j.chyba; throw j; });
      });
  }
  function opytaj(nadpis, txt, ano) {
    var d = $('okno'); d.querySelector('h2').textContent = nadpis; d.querySelector('p').textContent = txt; d.querySelector('.primary').textContent = ano;
    return new Promise(function (ok) {
      d.returnValue = ''; d.showModal();
      d.onclick = function (e) { var b = e.target.closest('button'); if (b) d.close(b.value); else if (e.target === d) d.close(''); };
      d.onclose = function () { ok(d.returnValue === 'ano'); };
    });
  }
  function skopiruj(t) { return navigator.clipboard ? navigator.clipboard.writeText(t).then(function () { toast('Skopírované'); }, function () { toast(t); }) : Promise.resolve(toast(t)); }

  /* ---------- obrazovky ---------- */
  var VIEWS = [].slice.call(document.querySelectorAll('.view')), kde = 'home';
  function ukaz(id) {
    if (kde !== id) { stopAudio(); if (kde === 'nahrat' && rec) zrusRec(); }
    kde = id; VIEWS.forEach(function (v) { v.hidden = v.id !== id; }); document.body.classList.toggle('on', id !== 'home');
    if (id === 'home') { ciel = null; if (location.hash) history.replaceState(null, '', location.pathname); mapa.invalidateSize(); karta(); }
  }
  document.addEventListener('click', function (e) {
    var z = e.target.closest('[data-zavri]'), s = e.target.closest('[data-spat]');
    if (s) return ukaz(s.dataset.spat);
    if (!z) return;
    if (['nahrat'].indexOf(kde) >= 0 && nahr) return opytaj('Zahodiť nahrávku?', 'Ešte si ju nikde nenechal.', 'Zahodiť').then(function (a) { if (a) { nahr = null; ukaz('home'); } });
    ukaz('home');
  });
  ['gesturestart', 'gesturechange'].forEach(function (n) { document.addEventListener(n, function (e) { e.preventDefault(); }, { passive: false }); });

  /* ---------- kazeta ---------- */
  function kazeta(box, nazov) {
    if (!box.firstChild) box.innerHTML = '<svg viewBox="0 0 320 204" aria-hidden="true"><defs><linearGradient id="kg' + box.id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a3a43"/><stop offset=".06" stop-color="#1d1d23"/><stop offset="1" stop-color="#0b0b0f"/></linearGradient><linearGradient id="kr' + box.id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F5181A"/><stop offset="1" stop-color="#B80305"/></linearGradient></defs>' +
      '<rect x="1" y="1" width="318" height="202" rx="17" fill="url(#kg' + box.id + ')" stroke="#54545f" stroke-width="1.500"/><rect x="21" y="17" width="278" height="134" rx="9" fill="url(#kr' + box.id + ')"/><rect x="33" y="28" width="254" height="35" rx="4" fill="#F0EEE9"/>' +
      '<rect x="72" y="78" width="176" height="56" rx="28" fill="#101014"/><circle class="nav a" cx="104" cy="106" r="25" fill="#2b1a16"/><circle class="nav b" cx="216" cy="106" r="25" fill="#2b1a16"/><rect x="137" y="88" width="46" height="36" rx="4" fill="#24242b"/>' +
      ['104', '216'].map(function (x) { return '<g class="kolo" style="transform-origin:' + x + 'px 106px"><circle cx="' + x + '" cy="106" r="17" fill="#F0EEE9"/><circle cx="' + x + '" cy="106" r="8.500" fill="#101014"/>' + [0, 60, 120, 180, 240, 300].map(function (a) { return '<rect x="' + (x - 1.7) + '" y="93" width="3.400" height="7" rx="1" fill="#101014" transform="rotate(' + a + ' ' + x + ' 106)"/>'; }).join('') + '</g>'; }).join('') +
      '<path d="M70 203l10-37h160l10 37z" fill="#17171c" stroke="#33333c"/><g fill="#0b0b0f" stroke="#54545f"><circle cx="112" cy="187" r="5"/><circle cx="208" cy="187" r="5"/><circle cx="12" cy="12" r="4"/><circle cx="308" cy="12" r="4"/><circle cx="12" cy="192" r="4"/><circle cx="308" cy="192" r="4"/></g></svg><span></span>';
    box.lastChild.textContent = nazov || '';
  }
  function toci(box, ano) { box.classList.toggle('hra', !!ano); }

  /* ---------- prehrávanie ---------- */
  var TICHO = URL.createObjectURL(Zvuk.wav(new Float32Array(400))), hraKde = null, hraUrl = null, naKoniec = null;
  function stopAudio() { audio.pause(); if (hraKde) toci(hraKde, false); if (naKoniec) { var f = naKoniec; naKoniec = null; f(); } hraKde = null; if (hraUrl) { URL.revokeObjectURL(hraUrl); hraUrl = null; } }
  // iPhone dovolí zvuk len hneď po ťuknutí: prvok odomkneme tichom a zvuk doň vložíme, keď príde zo servera
  function odomkni() { stopAudio(); audio.src = TICHO; var p = audio.play(); if (p) p.catch(function () {}); }
  function hraj(x, box, koniec) {
    stopAudio(); hraUrl = URL.createObjectURL(Zvuk.wav(x)); audio.src = hraUrl; hraKde = box; naKoniec = koniec || null;
    return audio.play().then(function () { if (box) toci(box, true); });
  }
  audio.addEventListener('ended', function () { if (audio.src !== TICHO) stopAudio(); });

  /* ---------- poloha ---------- */
  var ja = null, sleduj = null, cakaju = [], kompas = null, jaZnak, jaKruh;
  function poloha() {
    if (ja && Date.now() - ja.t < 20000) return Promise.resolve(ja);
    return new Promise(function (ok, zle) {
      if (!navigator.geolocation) return zle({ code: 2 });
      cakaju.push([ok, zle]); if (sleduj === null) spustiGps();
    });
  }
  function spustiGps() {
    sleduj = navigator.geolocation.watchPosition(function (p) {
      ja = { lat: p.coords.latitude, lng: p.coords.longitude, acc: p.coords.accuracy, t: Date.now() }; ls('odk_gps', 1);
      cakaju.splice(0).forEach(function (c) { c[0](ja); }); naPolohu();
    }, function (e) {
      if (e.code === 1) { navigator.geolocation.clearWatch(sleduj); sleduj = null; ls('odk_gps', 0); } else if (!cakaju.length) return;
      cakaju.splice(0).forEach(function (c) { c[1](e); });
    }, { enableHighAccuracy: true, maximumAge: 4000, timeout: 20000 });
  }
  function bezPolohy(e) { toast(e && e.code === 1 ? 'Povoľ polohu v nastaveniach prehliadača, bez nej to nejde.' : 'Neviem nájsť tvoju polohu. Skús to vonku.'); }
  function naPolohu() {
    if (!jaZnak) { jaKruh = L.circle(ja, { radius: ja.acc, stroke: false, fillColor: '#fff', fillOpacity: .08, interactive: false }).addTo(mapa); jaZnak = L.marker(ja, { icon: L.divIcon({ className: 'ja', iconSize: [18, 18] }), interactive: false, zIndexOffset: 900 }).addTo(mapa); }
    jaZnak.setLatLng(ja); jaKruh.setLatLng(ja).setRadius(ja.acc);
    if (kde === 'home') karta(); if (kde === 'hladat') meraj(); if (kde === 'komu') overKomu();
  }
  function spustiKompas() {
    var f = function (e) { var h = typeof e.webkitCompassHeading === 'number' ? e.webkitCompassHeading : e.absolute && e.alpha !== null ? 360 - e.alpha : null; if (h === null) return; kompas = h; if (kde === 'hladat') natoc(); };
    var D = window.DeviceOrientationEvent; if (!D || spustiKompas.ok) return;
    var on = function () { spustiKompas.ok = 1; window.addEventListener('ondeviceorientationabsolute' in window ? 'deviceorientationabsolute' : 'deviceorientation', f); };
    if (D.requestPermission) D.requestPermission().then(function (s) { if (s === 'granted') on(); }).catch(function () {}); else on();
  }

  /* ---------- mapa ---------- */
  function novaMapa(id) {
    var m = L.map(id, { zoomControl: false, attributionControl: false, minZoom: 3, maxZoom: 19, maxBoundsViscosity: 1, maxBounds: [[-85, -220], [85, 220]] });
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', { subdomains: 'abcd', maxZoom: 20, attribution: '© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>, © <a href="https://carto.com/attributions" target="_blank" rel="noopener">CARTO</a>' }).addTo(m);
    L.control.attribution({ prefix: false, position: 'bottomright' }).addTo(m);
    return m;
  }
  var mapa = novaMapa('mapa').setView([48.1435, 17.1083], 13), mapa2 = null, odkazy = [], vrstva = L.layerGroup().addTo(mapa), vybrany = null;
  new ResizeObserver(function () { document.body.style.setProperty('--dok', $('dok').offsetHeight + 'px'); }).observe($('dok'));
  mapa.on('click', function () { vybrany = null; karta(); });
  function nacitaj() {
    return volaj('mapa').then(function (r) {
      odkazy = r.odkazy; vrstva.clearLayers();
      odkazy.forEach(function (o) {
        L.marker(o, { icon: L.divIcon({ className: 'pin', html: '<i></i><img src="../img/brand/3d/kazeta_a.webp" alt="">', iconSize: [62, 62], iconAnchor: [31, 34] }), alt: o.nazov, title: o.nazov }).on('click', function () { vybrany = o; karta(); mapa.panTo(o); }).addTo(vrstva);
      });
      if (!ja && odkazy.length) mapa.fitBounds(L.latLngBounds(odkazy), { maxZoom: 14, paddingTopLeft: [40, 90], paddingBottomRight: [40, 260] });
      karta();
    }).catch(function (e) { if (e.kod === 'siet') toast(CHYBY.siet); });
  }
  function karta() {
    var o = vybrany, k = $('karta');
    if (!o && ja && odkazy.length) { o = odkazy.reduce(function (a, b) { return vzdial(ja, a) < vzdial(ja, b) ? a : b; }); if (vzdial(ja, o) > 30000) o = null; }
    k.hidden = !o; $('uvod').hidden = !!o; k.textContent = ''; if (!o) return;
    var t = el('div'); t.appendChild(el('b', '', o.nazov));
    var pod = []; if (o.autor) pod.push(o.autor); pod.push(mmss(o.dlzka)); if (ja) pod.push(metre(vzdial(ja, o)) + ' od teba');
    t.appendChild(el('small', '', pod.join(', '))); k.appendChild(t);
    var b = el('button', 'sklo', 'Otvoriť'); b.onclick = function () { otvorVerejny(o); }; k.appendChild(b);
  }
  $('bPoloha').onclick = function () { poloha().then(function (p) { mapa.flyTo(p, Math.max(16, mapa.getZoom()), { duration: .8 }); }, bezPolohy); };

  /* ---------- nahrávanie ---------- */
  var rec = null, nahr = null, hlas = 'moj', tik = 0; // nahr = { ab, x: {hlas: Float32Array} }
  var vlna = $('vlna'), vc = vlna.getContext('2d');
  function kresli(x, cast) {
    var W = vlna.width, H = vlna.height, n = 64, w = W / n; vc.clearRect(0, 0, W, H);
    for (var i = 0; i < n; i++) { var h = Math.max(6, Math.min(1, x[i] || 0) * H); vc.fillStyle = cast === undefined || i / n < cast ? '#FF3B3D' : '#55555F'; vc.beginPath(); if (vc.roundRect) vc.roundRect(i * w + 2, (H - h) / 2, w - 4, h, 3); else vc.rect(i * w + 2, (H - h) / 2, w - 4, h); vc.fill(); }
  }
  function vrcholy(x) { var n = 64, k = x.length / n, v = [], max = .01; for (var i = 0; i < n; i++) { var s = 0, a = i * k | 0, b = (i + 1) * k | 0; for (var j = a; j < b; j += 4) s += x[j] * x[j]; v[i] = Math.sqrt(s / Math.max(1, (b - a) / 4)); max = Math.max(max, v[i]); } return v.map(function (y) { return y / max * .95; }); }
  function stavNahr() {
    var m = !!nahr, r = !!rec;
    $('bRec').hidden = m; $('bRec').classList.toggle('on', r); $('bRec').setAttribute('aria-label', r ? 'Zastaviť' : 'Nahrávať'); $('poRec').hidden = !m; $('hlasy').hidden = !m; $('recNote').hidden = m;
    $('recNote').textContent = r ? 'Ťukni, keď skončíš.' : 'Ťukni a hovor. Najviac 60 sekúnd.'; $('nNadpis').textContent = m ? 'Takto to bude znieť' : r ? 'Počúvam ťa' : 'Čo mu chceš povedať?'; toci($('kaz1'), r);
  }
  function otvorNahravanie() { nahr = null; hlas = 'moj'; oznacHlas(); kazeta($('kaz1'), ''); $('cas').textContent = '0:00'; kresli([]); stavNahr(); ukaz('nahrat'); }
  function typ() { return ['audio/mp4;codecs=mp4a.40.2', 'audio/mp4', 'audio/webm;codecs=opus', 'audio/webm'].filter(function (t) { return MediaRecorder.isTypeSupported(t); })[0]; }
  function zacni() {
    if (!navigator.mediaDevices || !window.MediaRecorder) return toast('Tento prehliadač nevie nahrávať. Otvor stránku v Safari alebo Chrome.');
    if (zacni.caka) return; zacni.caka = 1;
    navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: true, autoGainControl: true } }).then(function (st) {
      zacni.caka = 0; if (kde !== 'nahrat') return st.getTracks().forEach(function (t) { t.stop(); });
      var t = typ(), mr = new MediaRecorder(st, t ? { mimeType: t, audioBitsPerSecond: 128000 } : {}), kusy = [], C = window.AudioContext || window.webkitAudioContext, ac = new C(), an = ac.createAnalyser(), buf = new Uint8Array(1024), pas = [];
      an.fftSize = 1024; ac.createMediaStreamSource(st).connect(an); if (ac.resume) ac.resume();
      rec = { mr: mr, st: st, ac: ac, od: Date.now(), zrus: false };
      mr.ondataavailable = function (e) { if (e.data.size) kusy.push(e.data); };
      mr.onstop = function () {
        var r = rec; rec = null; clearInterval(tik); st.getTracks().forEach(function (x) { x.stop(); }); ac.close(); if (!r || r.zrus) return stavNahr();
        if (Date.now() - r.od < 900) { toast('To bolo krátke. Skús to znova.'); $('cas').textContent = '0:00'; kresli([]); return stavNahr(); }
        $('recNote').textContent = 'Chvíľu.'; toci($('kaz1'), false);
        new Blob(kusy, { type: mr.mimeType }).arrayBuffer().then(Zvuk.dekoduj).then(function (ab) { nahr = { ab: ab, x: {} }; return zvukHlasu(); }).then(function () { stavNahr(); gc('nahral'); })
          .catch(function (e) { console.error(e); nahr = null; stavNahr(); toast('Nahrávka sa nepodarila. Skús to znova.'); });
      };
      mr.start(1000); stavNahr();
      tik = setInterval(function () {
        an.getByteTimeDomainData(buf); for (var i = 0, m = 0; i < buf.length; i++) m = Math.max(m, Math.abs(buf[i] - 128)); pas.push(Math.min(1, m / 70)); if (pas.length > 64) pas.shift(); kresli(pas);
        var s = (Date.now() - rec.od) / 1000; $('cas').textContent = mmss(s); if (s >= MAX_S) dost();
      }, 80);
    }).catch(function (e) { zacni.caka = 0; toast(e && e.name === 'NotAllowedError' ? 'Povoľ mikrofón v nastaveniach prehliadača.' : 'Mikrofón sa nedá zapnúť.'); });
  }
  function dost() { if (rec && rec.mr.state !== 'inactive') rec.mr.stop(); }
  function zrusRec() { rec.zrus = true; dost(); }
  $('bRec').onclick = function () { if (rec) dost(); else zacni(); };
  document.addEventListener('visibilitychange', function () { if (document.hidden && rec) dost(); });
  function zvukHlasu() {
    var h = hlas, n = nahr, p = n.x[h] ? Promise.resolve(n.x[h]) : Zvuk.uprav(n.ab, h).then(function (x) { return n.x[h] = x; });
    return p.then(function (x) { if (h === hlas && n === nahr) { kresli(vrcholy(x)); $('cas').textContent = mmss(x.length / Zvuk.HZ); } return x; });
  }
  function oznacHlas() { [].forEach.call($('hlasy').children, function (b) { b.setAttribute('aria-pressed', b.dataset.h === hlas); }); }
  function prehrajMoj() {
    odomkni(); $('bPocut').textContent = 'Stop';
    zvukHlasu().then(function (x) { return hraj(x, $('kaz1'), function () { $('bPocut').textContent = 'Vypočuť'; }); }).catch(function () { $('bPocut').textContent = 'Vypočuť'; });
  }
  $('hlasy').onclick = function (e) { var b = e.target.closest('button'); if (!b) return; hlas = b.dataset.h; oznacHlas(); prehrajMoj(); };
  $('bPocut').onclick = function () { if (hraKde) stopAudio(); else prehrajMoj(); };
  $('bZnova').onclick = function () { stopAudio(); otvorNahravanie(); };
  $('bNovy').onclick = otvorNahravanie;

  /* ---------- miesto ---------- */
  var polomer = 50, kruh2;
  $('bMiesto').onclick = function () {
    stopAudio(); ukaz('miesto');
    if (!mapa2) {
      mapa2 = novaMapa('mapa2').setView(mapa.getCenter(), 15); kruh2 = L.circle(mapa2.getCenter(), { radius: polomer, color: '#FF3B3D', weight: 1.5, fillColor: '#E30406', fillOpacity: .16, interactive: false }).addTo(mapa2);
      mapa2.on('move', function () { kruh2.setLatLng(mapa2.getCenter()); }); mapa2.on('movestart', function () { $('spendlik').classList.add('hore'); }); mapa2.on('moveend', function () { $('spendlik').classList.remove('hore'); });
      poloha().then(function (p) { mapa2.setView(p, 18); }, function (e) { bezPolohy(e); });
    } else mapa2.invalidateSize();
  };
  $('bTu').onclick = function () { poloha().then(function (p) { mapa2.flyTo(p, 18, { duration: .6 }); }, bezPolohy); };
  $('polomer').onclick = function (e) { var b = e.target.closest('button'); if (!b) return; polomer = +b.dataset.p; [].forEach.call(this.children, function (x) { x.setAttribute('aria-pressed', x === b); }); kruh2.setRadius(polomer); };
  $('bKomu').onclick = function () { var d = new Date(Date.now() + 864e5); $('iOd').min = d.toLocaleDateString('sv-SE'); ukaz('komu'); poloha().catch(function () {}); overKomu(); };

  /* ---------- pre koho ---------- */
  function druh() { return document.querySelector('input[name=druh]:checked').value; }
  function overKomu() {
    var v = druh() === 'verejny', zle = '';
    document.querySelectorAll('[data-len]').forEach(function (r) { r.hidden = v; });
    $('lNazov').textContent = v ? 'Názov na mape' : 'Názov alebo nápoveda';
    if (v && !ja) zle = 'Verejný odkaz sa dá nechať len tam, kde práve stojíš. Povoľ polohu.';
    else if (v && vzdial(ja, mapa2.getCenter()) > 150) zle = 'Verejný odkaz sa dá nechať len tam, kde práve stojíš. Vráť sa a posuň kazetu k sebe.';
    $('kNote').textContent = zle || (v ? 'Pred zverejnením si ho vypočujem. Nenechávaj ho pri svojom byte a nehovor v ňom cudzie mená ani čísla.' : 'Nahrávka sa zamkne kódom už v tvojom telefóne. Bez kódu ju neotvorí nikto, ani ja.');
    $('kNote').classList.toggle('zle', !!zle); $('bUloz').disabled = !!zle || !!overKomu.ide;
  }
  document.querySelectorAll('input[name=druh]').forEach(function (r) { r.onchange = overKomu; });
  $('fKomu').onsubmit = function (e) {
    e.preventDefault(); if (overKomu.ide || !nahr) return;
    var v = druh() === 'verejny', nazov = $('iNazov').value.trim(), autor = $('iAutor').value.trim(), c = mapa2.getCenter().wrap(), od = $('iOd').value;
    if (v && !nazov) { $('iNazov').focus(); return toast('Napíš názov, aby na mape vedeli, čo to je.'); }
    document.activeElement && document.activeElement.blur();
    overKomu.ide = 1; $('bUloz').disabled = true; $('bUloz').textContent = v ? 'Nechávam ho tu' : 'Zamykám ho';
    var vl = Zvuk.hex(crypto.getRandomValues(new Uint8Array(32))), kod = v ? null : Zvuk.novyKod();
    var meta = { druh: v ? 'verejny' : 'sukromny', vlastnik: vl, lat: c.lat, lng: c.lng, polomer: polomer, dni: +$('iDni').value, otvorit_od: od ? new Date(od + 'T00:00').toISOString() : null };
    zvukHlasu().then(function (x) {
      var d = Zvuk.zabal(x); if (v) { meta.nazov = nazov; meta.autor = autor; return d; }
      meta.skryt = $('iSkryt').checked; meta.raz = $('iRaz').checked;
      return Zvuk.kluce(kod).then(function (k) {
        meta.token = k.token;
        return Zvuk.sifruj(k.aes, new TextEncoder().encode(JSON.stringify({ n: nazov, a: autor }))).then(function (s) { meta.sifra = Zvuk.b64(s); return Zvuk.sifruj(k.aes, d); });
      });
    }).then(function (d) {
      var f = new FormData(); f.append('meta', JSON.stringify(meta)); f.append('zvuk', new Blob([d], { type: 'application/octet-stream' }), 'odkaz'); return volaj('uloz', f);
    }).then(function (r) {
      var m = ls('odk_moje') || []; m.unshift({ id: r.id, vlastnik: vl, kod: kod, nazov: nazov, druh: meta.druh, lat: c.lat, lng: c.lng, vyprsi: r.vyprsi });
      var ulozene = ls('odk_moje', m.slice(0, 60)); gc(v ? 'nechal-verejny' : 'nechal-sukromny');
      nahr = null; $('fKomu').reset(); ukazHotovo(m[0], r.stav); if (!ulozene && kod) toast('Kód si odlož, telefón si ho nezapamätal.');
    }).catch(function (er) { console.error(er); toast(hlaska(er)); }).then(function () { overKomu.ide = 0; $('bUloz').textContent = 'Nechať odkaz tu'; $('bUloz').disabled = false; });
  };

  /* ---------- hotovo a posielanie ---------- */
  function posli(o) {
    var url = DOMOV + (o.kod ? '#' + o.kod : ''), t = o.kod ? 'Nechal som ti odkaz. Vypočuješ si ho, až keď tam prídeš. Kód: ' + o.kod : 'Nechal som na mape odkaz' + (o.nazov ? ' „' + o.nazov + '“' : '') + '. Vypočuješ si ho, až keď tam prídeš.';
    if (navigator.share) navigator.share({ text: t, url: url }).catch(function (e) { if (e.name !== 'AbortError') skopiruj(t + ' ' + url); }); else skopiruj(t + ' ' + url);
  }
  function ukazHotovo(o, stav) {
    kazeta($('kaz2'), o.nazov); $('hKod').hidden = !o.kod; $('hKod').textContent = o.kod || '';
    $('hNadpis').textContent = o.kod ? 'Odkaz čaká na mieste' : stav === 'caka' ? 'Odkaz čaká na schválenie' : 'Odkaz je na mape';
    $('hTxt').textContent = o.kod ? 'Pošli kód tomu, kto ho má nájsť.' : stav === 'caka' ? 'Keď si ho vypočujem, objaví sa na mape.' : 'Vypočuje si ho každý, kto tam príde.';
    $('hNote').textContent = o.kod ? 'Kto má kód, ten ho otvorí. Neposielaj ho do verejného chatu.' : ''; $('bPoslat').hidden = !o.kod && stav === 'caka';
    $('hKod').onclick = function () { skopiruj(o.kod); }; $('bPoslat').onclick = function () { posli(o); }; ukaz('hotovo');
  }

  /* ---------- otvorenie odkazu ---------- */
  var ciel = null;
  $('bKod').onclick = function () { $('iKod').value = ''; ukaz('kod'); $('iKod').focus(); };
  $('iKod').oninput = function () { var s = this.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 10); this.value = s.length > 5 ? s.slice(0, 5) + '-' + s.slice(5) : s; };
  $('fKod').onsubmit = function (e) { e.preventDefault(); var k = Zvuk.cistyKod($('iKod').value); if (!k) return toast('Kód má 10 znakov, napríklad K7MQA-4XWPT.'); $('iKod').blur(); spustiKompas(); otvorKod(k); };
  function otvorKod(kod) {
    var b = $('bOtvor'), kl; b.disabled = true; b.textContent = 'Otváram';
    return Zvuk.kluce(kod).then(function (k) { kl = k; return volaj('kod', { token: k.token }); }).then(function (o) {
      return Zvuk.desifruj(kl.aes, Zvuk.zB64(o.sifra)).then(function (d) { var m = JSON.parse(new TextDecoder().decode(d)); o.nazov = m.n; o.autor = m.a; o.token = kl.token; o.aes = kl.aes; gc('otvoril-kod'); hladaj(o); });
    }).catch(function (e) { if (kde !== 'kod') { ukaz('kod'); $('iKod').value = kod; } toast(e.kod === 'nie_je' ? 'Tento kód nič neotvára. Možno už odkaz vypršal.' : hlaska(e)); })
      .then(function () { b.disabled = false; b.textContent = 'Otvoriť'; });
  }
  function otvorVerejny(o) { spustiKompas(); hladaj(Object.assign({}, o)); }
  function hladaj(o) {
    ukaz('hladat'); ciel = o; o.m = null; o.tu = false; o.dopyt = 0;
    $('gNazov').textContent = o.nazov || 'Niekto ti nechal odkaz'; $('gAutor').textContent = o.autor ? 'Od koho: ' + o.autor : ''; $('gAutor').hidden = !o.autor;
    kazeta($('kaz3'), o.nazov); $('kaz3').hidden = true; $('radar').hidden = false; $('ciara').hidden = true; $('sipka').setAttribute('hidden', ''); $('gCislo').firstChild.textContent = ''; $('gCislo').lastChild.textContent = '';
    $('bNavig').hidden = o.lat === undefined; stavCiela(); poloha().then(meraj, function (e) { bezPolohy(e); $('gNote').textContent = 'Bez polohy neviem, či si na mieste.'; $('bPusti').textContent = 'Povoliť polohu'; $('bPusti').disabled = false; });
  }
  function zamknuty(o) { return o.otvorit_od && Date.parse(o.otvorit_od) > Date.now(); }
  function stavCiela() {
    var o = ciel, b = $('bPusti'); if (!o || o.x) return;
    var z = zamknuty(o); b.disabled = z || !o.tu; b.textContent = z ? 'Zamknuté do ' + den(o.otvorit_od) : o.tu ? 'Pustiť odkaz' : 'Najprv tam príď';
    $('gNote').textContent = z ? '' : o.tu ? (o.raz ? 'Po vypočutí sa zmaže. Priprav si uši.' : 'Si na mieste.') : ja && ja.acc > 80 ? 'Poloha je zatiaľ nepresná. Pomôže výhľad na oblohu.' : o.skryt ? 'Miesto ti neukážem. Choď a sleduj, či je teplejšie.' : 'Otvorí sa, keď prídeš do ' + o.polomer + ' metrov.';
  }
  function meraj() {
    var o = ciel; if (!o || !ja || o.x) return;
    if (o.lat !== undefined) { var m = vzdial(ja, o); return zmerane(m, m <= o.polomer + Math.min(30, ja.acc)); }
    var cakaj = 3500 - (Date.now() - o.dopyt); if (cakaj > 0) { clearTimeout(o.neskor); o.neskor = setTimeout(function () { if (ciel === o) meraj(); }, cakaj + 50); return; } o.dopyt = Date.now();
    volaj('blizko', { id: o.id, token: o.token, lat: ja.lat, lng: ja.lng, acc: ja.acc }).then(function (r) { if (ciel === o) zmerane(r.m, r.tu); }).catch(function (e) { if (e.kod === 'nie_je' && ciel === o) { toast(hlaska(e)); ukaz('home'); } });
  }
  function zmerane(m, tu) {
    var o = ciel, bolo = o.tu; o.m = m; o.tu = tu;
    var t = tu ? 1 : Math.max(0, Math.min(.92, 1 - Math.log(Math.max(m, 30) / 30) / Math.log(100))), slovo = tu ? 'Horí' : m < 120 ? 'Horúco' : m < 400 ? 'Teplo' : m < 1200 ? 'Vlažno' : 'Zima';
    $('radar').style.setProperty('--t', t.toFixed(3)); $('radar').style.setProperty('--r', (2.6 - 1.9 * t).toFixed(2) + 's'); $('radar').classList.toggle('tu', tu);
    $('gCislo').firstChild.textContent = o.skryt ? slovo : tu ? 'Si tu' : metre(m); $('gCislo').lastChild.textContent = o.skryt && !tu ? 'asi ' + metre(m) : ''; natoc();
    if (tu && !bolo && navigator.vibrate) navigator.vibrate([80, 60, 160]); stavCiela();
  }
  function natoc() { var o = ciel, s = $('sipka'), v = o && o.lat !== undefined && ja && kompas !== null && !o.tu && !o.x; if (!v) return s.setAttribute('hidden', ''); s.removeAttribute('hidden'); s.style.transform = 'rotate(' + (smer(ja, o) - kompas) + 'deg)'; }
  $('bNavig').onclick = function () { if (!ciel) return; var p = ciel.lat + ',' + ciel.lng; window.open(/iPhone|iPad|Mac/.test(navigator.userAgent) ? 'https://maps.apple.com/?dirflg=w&daddr=' + p : 'https://www.google.com/maps/dir/?api=1&travelmode=walking&destination=' + p, '_blank', 'noopener'); };
  $('bPusti').onclick = function () {
    var o = ciel, b = this; if (!o) return; spustiKompas();
    if (o.x) { if (hraKde) return stopAudio(); return prehraj(o); }
    if (!ja) return hladaj(o);
    odomkni(); b.disabled = true; b.textContent = 'Otváram';
    volaj('pusti', { id: o.id, token: o.token, lat: ja.lat, lng: ja.lng, acc: ja.acc }, true).then(function (d) { return o.aes ? Zvuk.desifruj(o.aes, d) : d; }).then(function (d) {
      if (ciel !== o) return; o.x = Zvuk.rozbal(d); gc('vypocul'); $('radar').hidden = true; $('kaz3').hidden = false; $('ciara').hidden = false; $('bNavig').hidden = true; $('gNote').textContent = o.raz ? 'Ešte 10 minút si ho môžeš pustiť znova.' : ''; b.disabled = false; prehraj(o);
    }).catch(function (e) { if (ciel !== o) return; toast(hlaska(e)); o.tu = false; stavCiela(); meraj(); });
  };
  function prehraj(o) { var b = $('bPusti'); b.textContent = 'Stop'; hraj(o.x, $('kaz3'), function () { b.textContent = 'Pustiť znova'; $('ciara').firstChild.style.transform = 'scaleX(0)'; }).catch(function () { stopAudio(); b.textContent = 'Pustiť'; }); }
  audio.addEventListener('timeupdate', function () { if (hraKde === $('kaz3') && audio.duration) $('ciara').firstChild.style.transform = 'scaleX(' + audio.currentTime / audio.duration + ')'; });
  $('bNahlas').onclick = function () { var o = ciel; if (!o) return; opytaj('Nahlásiť odkaz?', 'Ak je vulgárny, nebezpečný alebo o cudzom človeku, pozriem sa naň a zmažem ho.', 'Nahlásiť').then(function (a) { if (a) volaj('nahlas', { id: o.id, token: o.token }).then(function () { toast('Ďakujem, pozriem sa na to.'); }, function (e) { toast(hlaska(e)); }); }); };

  /* ---------- moje odkazy ---------- */
  var krat = function (n) { return n ? 'Vypočutý ' + n + '×' : 'Ešte ho nikto nepočul'; };
  $('bMoje').onclick = function () { ukaz('moje'); mojeRiadky(ls('odk_moje') || [], null); var m = ls('odk_moje') || []; if (m.length) volaj('stav', { moje: m.map(function (o) { return { id: o.id, vlastnik: o.vlastnik }; }) }).then(function (r) { var s = {}; r.moje.forEach(function (o) { s[o.id] = o; }); if (kde === 'moje') mojeRiadky(m, s); }).catch(function (e) { toast(hlaska(e)); }); };
  function mojeRiadky(m, stav) {
    var z = $('mojeZ'); z.textContent = ''; $('mojeN').hidden = !!m.length;
    m.forEach(function (o) {
      var li = el('li'), t = el('div'), s = stav && stav[o.id], akc = el('div', 'dva'); t.appendChild(el('b', '', o.nazov || (o.kod ? 'Súkromný odkaz' : 'Odkaz'))); if (o.kod) t.appendChild(el('code', '', o.kod));
      t.appendChild(el('small', '', !stav ? '' : !s ? 'Už neexistuje' : s.stav === 'caka' ? 'Čaká na schválenie' : s.stav === 'skryte' ? 'Skrytý, niekto ho nahlásil' : krat(s.vypocute) + ', zmaže sa ' + den(s.vyprsi))); li.appendChild(t);
      if (s) {
        var p = el('button', 'sklo', 'Vypočuť'); p.onclick = function () {
          if (p.textContent === 'Stop') return stopAudio(); odomkni(); p.textContent = 'Stop';
          Promise.all([volaj('pusti', { id: o.id, vlastnik: o.vlastnik }, true), o.kod ? Zvuk.kluce(o.kod) : null]).then(function (r) { return r[1] ? Zvuk.desifruj(r[1].aes, r[0]) : r[0]; }).then(function (d) { return hraj(Zvuk.rozbal(d), p, function () { p.textContent = 'Vypočuť'; }); }).catch(function (e) { p.textContent = 'Vypočuť'; toast(hlaska(e)); });
        }; akc.appendChild(p);
        if (o.kod || s.stav === 'zive') { var q = el('button', 'sklo', 'Poslať'); q.onclick = function () { posli(o); }; akc.appendChild(q); }
      }
      var x = el('button', 'sklo', s || !stav ? 'Zmazať' : 'Odstrániť zo zoznamu'); x.onclick = function () {
        var prec = function () { var n = (ls('odk_moje') || []).filter(function (y) { return y.id !== o.id; }); ls('odk_moje', n); stopAudio(); mojeRiadky(n, stav); };
        if (stav && !s) return prec();
        opytaj('Zmazať odkaz?', 'Nikto si ho už nevypočuje. Nedá sa to vrátiť.', 'Zmazať').then(function (a) { if (a) volaj('zmaz', { id: o.id, vlastnik: o.vlastnik }).then(function () { prec(); nacitaj(); }, function (e) { if (e.kod === 'nie_je') prec(); else toast(hlaska(e)); }); });
      }; akc.appendChild(x); li.appendChild(akc); z.appendChild(li);
    });
  }

  /* ---------- správa (len majiteľ s kľúčom) ---------- */
  function sprava(kluc) {
    return volaj('spravca-zoznam', { kluc: kluc }).then(function (r) {
      ls('odk_spravca', kluc); $('fSprava').hidden = true; var z = $('spravaZ'); z.textContent = '';
      var por = { caka: 0, skryte: 1, zive: 2 }; r.odkazy.sort(function (a, b) { return por[a.stav] - por[b.stav]; }); if (!r.odkazy.length) z.appendChild(el('li', '', 'Nič nečaká.'));
      r.odkazy.forEach(function (o) {
        var li = el('li'), t = el('div'), akc = el('div', 'dva'); t.appendChild(el('b', '', o.nazov || 'Súkromný, nahlásený')); t.appendChild(el('small', '', [o.stav === 'caka' ? 'Čaká' : o.stav === 'skryte' ? 'Skrytý' : 'Na mape', o.autor, mmss(o.dlzka), o.nahlasene ? 'nahlásený ' + o.nahlasene + '×' : ''].filter(Boolean).join(', '))); li.appendChild(t);
        var urob = function (a) { return volaj(a, { kluc: kluc, id: o.id }).then(function () { sprava(kluc); nacitaj(); }, function (e) { toast(hlaska(e)); }); };
        if (o.druh === 'verejny') { var p = el('button', 'sklo', 'Vypočuť'); p.onclick = function () { if (p.textContent === 'Stop') return stopAudio(); odomkni(); p.textContent = 'Stop'; volaj('spravca-zvuk', { kluc: kluc, id: o.id }, true).then(function (d) { return hraj(Zvuk.rozbal(d), p, function () { p.textContent = 'Vypočuť'; }); }).catch(function (e) { p.textContent = 'Vypočuť'; toast(hlaska(e)); }); }; akc.appendChild(p); }
        var kdeje = el('a', 'sklo', 'Miesto'); kdeje.href = 'https://www.google.com/maps?q=' + o.lat + ',' + o.lng; kdeje.target = '_blank'; kdeje.rel = 'noopener'; akc.appendChild(kdeje);
        if (o.stav !== 'zive' || o.nahlasene) { var s = el('button', 'primary', 'Schváliť'); s.onclick = function () { urob('spravca-schval'); }; akc.appendChild(s); }
        var x = el('button', 'sklo', 'Zmazať'); x.onclick = function () { opytaj('Zmazať odkaz?', 'Nedá sa to vrátiť.', 'Zmazať').then(function (a) { if (a) urob('spravca-zmaz'); }); }; akc.appendChild(x);
        li.appendChild(akc); z.appendChild(li);
      });
    });
  }
  $('fSprava').onsubmit = function (e) { e.preventDefault(); sprava($('iKluc').value.trim()).catch(function (x) { toast(hlaska(x)); }); };

  /* ---------- štart ---------- */
  function zHashu() {
    var h = decodeURIComponent(location.hash.slice(1)); if (!h) return;
    if (h === 'sprava') { ukaz('sprava'); var k = ls('odk_spravca'); if (k) sprava(k).catch(function (e) { $('fSprava').hidden = false; toast(hlaska(e)); }); return; }
    var kod = Zvuk.cistyKod(h); if (kod) { ukaz('kod'); $('iKod').value = kod; otvorKod(kod); }
  }
  window.addEventListener('hashchange', zHashu);
  kazeta($('kaz1'), ''); nacitaj(); zHashu();
  if (ls('odk_gps')) poloha().then(function (p) { if (kde === 'home' && !vybrany) mapa.setView(p, 15); }, function () {});
})();
