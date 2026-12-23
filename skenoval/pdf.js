/* si/skenoval — malý zapisovač PDF: obrázok na stranu + neviditeľný text, ktorý sa dá hľadať a kopírovať. */
(function () {
  'use strict';
  var EXT = 'áäčďéíĺľňóôŕšťúýžÁÄČĎÉÍĹĽŇÓÔŔŠŤÚÝŽěřůĚŘŮöüßÖÜőűŐŰ€„“”‚‘’–—…§°×•';
  var GN = 'aacute adieresis ccaron dcaron eacute iacute lacute lcaron ncaron oacute ocircumflex racute scaron tcaron uacute yacute zcaron Aacute Adieresis Ccaron Dcaron Eacute Iacute Lacute Lcaron Ncaron Oacute Ocircumflex Racute Scaron Tcaron Uacute Yacute Zcaron ecaron rcaron uring Ecaron Rcaron Uring odieresis udieresis germandbls Odieresis Udieresis ohungarumlaut uhungarumlaut Ohungarumlaut Uhungarumlaut Euro quotedblbase quotedblleft quotedblright quotesinglbase quoteleft quoteright endash emdash ellipsis section degree multiply bullet'.split(' ');
  var hex = function (n, l) { return n.toString(16).toUpperCase().padStart(l, '0'); };
  function code(ch) { var c = ch.charCodeAt(0); if (c >= 32 && c < 127) return c; var i = EXT.indexOf(ch); if (i >= 0) return 128 + i; var b = ch.normalize('NFD').charCodeAt(0); return b >= 32 && b < 127 ? b : 63; }
  function cmap() {
    var L = []; for (var c = 32; c < 127; c++) L.push('<' + hex(c, 2) + '> <' + hex(c, 4) + '>'); for (var i = 0; i < EXT.length; i++) L.push('<' + hex(128 + i, 2) + '> <' + hex(EXT.charCodeAt(i), 4) + '>');
    var s = '/CIDInit /ProcSet findresource begin 12 dict begin begincmap /CMapName /X def /CMapType 2 def 1 begincodespacerange <00> <FF> endcodespacerange\n';
    for (var k = 0; k < L.length; k += 100) { var p = L.slice(k, k + 100); s += p.length + ' beginbfchar\n' + p.join('\n') + '\nendbfchar\n'; }
    return s + 'endcmap end end';
  }
  function utf16(s) { var o = 'FEFF'; for (var i = 0; i < s.length; i++) o += hex(s.charCodeAt(i), 4); return '<' + o + '>'; }
  var f = function (n) { return (+n).toFixed(2); };
  /* pages: [{w,h (body), images:[{bytes,pw,ph,bits,x,y,w,h}], words:[{t,x,y,w,h}]}]  súradnice zľava zhora v bodoch */
  window.makePDF = function (pages, title) {
    var enc = new TextEncoder(), parts = [], len = 0, off = [0], put = function (x) { var b = typeof x === 'string' ? enc.encode(x) : x; parts.push(b); len += b.length; };
    var n = 5, plan = pages.map(function (p) { var o = { page: n++, content: n++, img: p.images.map(function () { return n++; }) }; return o; });
    var obj = function (id, body) { off[id] = len; put(id + ' 0 obj\n' + body + '\nendobj\n'); };
    var stream = function (id, dict, bytes) { off[id] = len; put(id + ' 0 obj\n<<' + dict + '/Length ' + bytes.length + '>>\nstream\n'); put(bytes); put('\nendstream\nendobj\n'); };
    put('%PDF-1.5\n'); put(new Uint8Array([37, 226, 227, 207, 211, 10]));
    obj(1, '<</Type/Catalog/Pages 2 0 R/Lang(sk)>>');
    obj(2, '<</Type/Pages/Count ' + pages.length + '/Kids[' + plan.map(function (o) { return o.page + ' 0 R'; }).join(' ') + ']>>');
    var W = []; for (var i = 32; i < 256; i++) W.push(500);
    obj(3, '<</Type/Font/Subtype/Type1/BaseFont/Helvetica/FirstChar 32/LastChar 255/Widths[' + W.join(' ') + ']/Encoding<</Type/Encoding/BaseEncoding/WinAnsiEncoding/Differences[128/' + GN.join('/') + ']>>/ToUnicode 4 0 R>>');
    stream(4, '', enc.encode(cmap()));
    pages.forEach(function (p, k) {
      var o = plan[k], s = '';
      obj(o.page, '<</Type/Page/Parent 2 0 R/MediaBox[0 0 ' + f(p.w) + ' ' + f(p.h) + ']/Contents ' + o.content + ' 0 R/Resources<</Font<</F1 3 0 R>>/XObject<<' + o.img.map(function (id, j) { return '/I' + j + ' ' + id + ' 0 R'; }).join('') + '>>>>>>');
      p.images.forEach(function (m, j) { s += 'q ' + f(m.w) + ' 0 0 ' + f(m.h) + ' ' + f(m.x) + ' ' + f(p.h - m.y - m.h) + ' cm /I' + j + ' Do Q\n'; });
      if (p.words && p.words.length) {
        s += 'BT 3 Tr\n';
        p.words.forEach(function (w) { var h = '', c = 0; for (var ch of w.t) { h += hex(code(ch), 2); c++; } if (!c || w.w <= 0 || w.h <= 0) return; var z = Math.max(3, w.h); s += '/F1 ' + f(z) + ' Tf ' + f(100 * w.w / (c * .5 * z)) + ' Tz 1 0 0 1 ' + f(w.x) + ' ' + f(p.h - w.y - w.h * .8) + ' Tm <' + h + '20> Tj\n'; });
        s += 'ET\n';
      }
      stream(o.content, '', enc.encode(s));
      p.images.forEach(function (m, j) { stream(o.img[j], '/Type/XObject/Subtype/Image/Width ' + m.pw + '/Height ' + m.ph + (m.bits === 1 ? '/ColorSpace/DeviceGray/BitsPerComponent 1/Filter/FlateDecode' : '/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode'), m.bytes); });
    });
    obj(n, '<</Title ' + utf16(title) + '/Producer(durica.si/skenoval)>>');
    var x = len, t = 'xref\n0 ' + (n + 1) + '\n0000000000 65535 f \n'; for (var q = 1; q <= n; q++) t += String(off[q]).padStart(10, '0') + ' 00000 n \n';
    put(t + 'trailer\n<</Size ' + (n + 1) + '/Root 1 0 R/Info ' + n + ' 0 R>>\nstartxref\n' + x + '\n%%EOF');
    return new Blob(parts, { type: 'application/pdf' });
  };
})();
