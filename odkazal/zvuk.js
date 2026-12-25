/* si/odkazal: zvuk a šifrovanie.
   Nahrávka sa v telefóne prevedie na mono 22 050 Hz (µ-law), aby hrala na každom zariadení.
   Formát: "ODK1" + vzorkovanie (4 bajty) + µ-law dáta.
   Súkromný odkaz sa zašifruje kľúčom z kódu (PBKDF2 + AES-GCM). Kód sa na server neposiela. */
var Zvuk = (function () {
  'use strict';
  var HZ = 22050;

  function dekoduj(buf) {
    var C = window.AudioContext || window.webkitAudioContext, c = new C();
    return new Promise(function (ok, zle) { c.decodeAudioData(buf, ok, zle); })
      .finally(function () { if (c.close) c.close(); });
  }

  // hlasy: rýchlosť mení výšku, robot je kruhová modulácia, kazeta je úzke pásmo, kolísanie a šum
  function uprav(ab, hlas) {
    var rych = hlas === 'hlboky' ? .8 : hlas === 'veverica' ? 1.45 : 1;
    var n = Math.ceil(ab.duration / rych * HZ), oc = new OfflineAudioContext(1, n, HZ);
    var src = oc.createBufferSource(); src.buffer = ab; src.playbackRate.value = rych;
    var hp = oc.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = hlas === 'kazeta' ? 260 : 70;
    src.connect(hp); var von = hp;
    if (hlas === 'robot') {
      var g = oc.createGain(), o = oc.createOscillator(); g.gain.value = 0; o.type = 'square'; o.frequency.value = 58; o.connect(g.gain); o.start();
      hp.connect(g); von = oc.createGain(); g.connect(von);
      var d = oc.createDelay(.05); d.delayTime.value = .011; g.connect(d); d.connect(von);
    }
    if (hlas === 'kazeta') {
      var lp = oc.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 3400;
      var w = oc.createDelay(.05), lfo = oc.createOscillator(), lg = oc.createGain(); w.delayTime.value = .012; lfo.frequency.value = .9; lg.gain.value = .0022;
      lfo.connect(lg); lg.connect(w.delayTime); lfo.start(); hp.connect(lp); lp.connect(w); von = oc.createGain(); w.connect(von);
    }
    von.connect(oc.destination); src.start();
    return oc.startRendering().then(function (b) {
      var x = b.getChannelData(0), i, max = 0;
      // hlasitosť podľa 99,5. percentilu, aby jeden buchot nestíšil celý odkaz
      var h = new Uint32Array(1001); for (i = 0; i < x.length; i++) h[Math.min(1000, Math.abs(x[i]) * 1000 | 0)]++;
      for (var s = 0, k = 1000; k >= 0; k--) { s += h[k]; if (s > x.length * .005) { max = (k + 1) / 1000; break; } }
      var zos = Math.min(12, .7 / Math.max(max, .01)), von = new Float32Array(x.length);
      for (i = 0; i < x.length; i++) { var v = x[i] * zos; if (hlas === 'kazeta') v += (Math.random() - .5) * .022; von[i] = Math.tanh(v * 1.1) / Math.tanh(1.1) * .92; }
      return von;
    });
  }

  function zabal(x) {
    var d = new Uint8Array(8 + x.length); d.set([79, 68, 75, 49]); new DataView(d.buffer).setUint32(4, HZ);
    for (var i = 0; i < x.length; i++) {
      var v = Math.max(-1, Math.min(1, x[i])), y = Math.log(1 + 255 * Math.abs(v)) / Math.log(256);
      d[8 + i] = Math.round((v < 0 ? -y : y) * 127) + 128;
    }
    return d;
  }
  function rozbal(d) {
    if (d.length < 9 || d[0] !== 79 || d[1] !== 68 || d[2] !== 75 || d[3] !== 49) throw new Error('format');
    var x = new Float32Array(d.length - 8);
    for (var i = 0; i < x.length; i++) { var y = (d[8 + i] - 128) / 127; x[i] = (y < 0 ? -1 : 1) * (Math.pow(256, Math.abs(y)) - 1) / 255; }
    return x;
  }
  // WAV pre <audio>: na rozdiel od Web Audio hrá na iPhone aj so stlmeným zvonením
  function wav(x) {
    var b = new ArrayBuffer(44 + x.length * 2), v = new DataView(b), t = function (o, s) { for (var i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
    t(0, 'RIFF'); v.setUint32(4, 36 + x.length * 2, true); t(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
    v.setUint32(24, HZ, true); v.setUint32(28, HZ * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); t(36, 'data'); v.setUint32(40, x.length * 2, true);
    for (var i = 0; i < x.length; i++) v.setInt16(44 + i * 2, x[i] * 32767, true);
    return new Blob([b], { type: 'audio/wav' });
  }

  /* kód: 10 znakov bez 0 O 1 I L, aby sa dal nadiktovať */
  var ABC = '23456789ABCDEFGHJKMNPQRSTUVWXYZ';
  function novyKod() {
    var s = ''; while (s.length < 10) { var b = crypto.getRandomValues(new Uint8Array(1))[0]; if (b < 248) s += ABC[b % 31]; }
    return s.slice(0, 5) + '-' + s.slice(5);
  }
  function cistyKod(s) {
    s = String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
    return s.length === 10 && !/[^2-9A-HJKMNP-Z]/.test(s) ? s.slice(0, 5) + '-' + s.slice(5) : null;
  }
  function hex(b) { return Array.prototype.map.call(new Uint8Array(b), function (x) { return (x < 16 ? '0' : '') + x.toString(16); }).join(''); }
  function kluce(kod) {
    var e = new TextEncoder();
    return crypto.subtle.importKey('raw', e.encode(kod), 'PBKDF2', false, ['deriveBits']).then(function (k) {
      return crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: e.encode('durica.si/odkazal/v1'), iterations: 310000 }, k, 512);
    }).then(function (b) {
      return crypto.subtle.importKey('raw', b.slice(32), 'AES-GCM', false, ['encrypt', 'decrypt']).then(function (k) { return { token: hex(b.slice(0, 32)), aes: k }; });
    });
  }
  function sifruj(aes, data) {
    var iv = crypto.getRandomValues(new Uint8Array(12));
    return crypto.subtle.encrypt({ name: 'AES-GCM', iv: iv }, aes, data).then(function (c) { var o = new Uint8Array(12 + c.byteLength); o.set(iv); o.set(new Uint8Array(c), 12); return o; });
  }
  function desifruj(aes, d) { return crypto.subtle.decrypt({ name: 'AES-GCM', iv: d.slice(0, 12) }, aes, d.slice(12)).then(function (b) { return new Uint8Array(b); }); }
  function b64(d) { var s = ''; for (var i = 0; i < d.length; i++) s += String.fromCharCode(d[i]); return btoa(s); }
  function zB64(s) { return Uint8Array.from(atob(s), function (c) { return c.charCodeAt(0); }); }

  return { HZ: HZ, dekoduj: dekoduj, uprav: uprav, zabal: zabal, rozbal: rozbal, wav: wav, novyKod: novyKod, cistyKod: cistyKod, kluce: kluce, sifruj: sifruj, desifruj: desifruj, b64: b64, zB64: zB64, hex: hex };
})();
