/* si/strelil — vlastné kresby na karty a portréty postáv (SVG v štýle starej rytiny) */
(function () {
  'use strict';
  const I = '#2a190d', cache = {};
  // farby starej tlače
  const C = { red: '#b5432a', blue: '#4f7389', sand: '#d9b478', wood: '#a06a38', dark: '#5b3a20', steel: '#8f8f86', cream: '#f1e0b8', gold: '#dca43a', green: '#75803f', skin: '#dfa673' };
  const DEFS = '<defs><pattern id="h" width="3.2" height="3.2" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><path d="M0 0V3.2" stroke="' + I + '" stroke-width="1.1"/></pattern><pattern id="l" width="6" height="3.4" patternUnits="userSpaceOnUse"><path d="M0 1.5H6" stroke="' + I + '" stroke-width=".55" opacity=".42"/></pattern></defs>';
  const p = (d, f, w) => '<path d="' + d + '" fill="' + (f || 'none') + '"' + (w != null ? ' stroke-width="' + w + '"' : '') + '/>';
  const c = (x, y, r, f, w) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (f || 'none') + '"' + (w != null ? ' stroke-width="' + w + '"' : '') + '/>';
  const e = (x, y, a, b, f) => '<ellipse cx="' + x + '" cy="' + y + '" rx="' + a + '" ry="' + b + '" fill="' + (f || 'none') + '"/>';
  const r = (x, y, w, h, f, q) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (q || 0) + '" fill="' + (f || 'none') + '"/>';
  const g = (t, s) => '<g transform="' + t + '">' + s + '</g>';
  const sh = d => '<path d="' + d + '" fill="url(#h)" stroke="none" opacity=".62"/>';
  const uri = (s, vb) => 'url("data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + vb + '" preserveAspectRatio="xMidYMid slice">' + DEFS + '<g stroke="' + I + '" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">' + s + '</g></svg>') + '")';
  const sky = (a, b) => '<rect width="120" height="90" fill="' + (a || '#ecd29a') + '" stroke="none"/><rect width="120" height="66" fill="url(#l)" stroke="none"/><path d="M-2 66H122V92H-2z" fill="' + (b || C.sand) + '"/>' + sh('M-2 80Q40 74 122 82V92H-2z');
  const mesa = '<path d="M-2 66V50H14L18 40H36L41 53H50V66z" fill="#c98a52"/><path d="M80 66L84 47H92L95 36H109L113 50H122V66z" fill="#c98a52"/>' + sh('M30 40H36L41 53H50V66H30zM103 36H109L113 50H122V66H103z');
  const wall = '<rect width="120" height="90" fill="#b98350" stroke="none"/>' + p('M0 18H120M0 38H120M0 58H120M30 0V18M84 18V38M44 38V58M100 58V90', '', 1.2) + sh('M0 0H120V9H0z');
  const table = p('M-2 70H122V92H-2z', C.wood) + p('M6 79H70M50 85H116', '', 1);
  const rays = (x, y, a, b, n, f) => { let d = ''; for (let i = 0; i < n * 2; i++) { const an = Math.PI * i / n - .3, R = i % 2 ? a : b * (i % 4 ? .82 : 1); d += (i ? 'L' : 'M') + (x + R * Math.cos(an)).toFixed(1) + ' ' + (y + R * Math.sin(an)).toFixed(1); } return p(d + 'z', f); };
  // revolver mieriaci doprava
  const revolver = p('M18 47C14 60 10 70 9 80L27 82C28 72 31 64 38 58L46 57V47z', C.wood) + sh('M18 60L30 62L27 82L15 81z') + p('M22 32L15 25L25 24L31 31L104 31V39H72V50H36L18 47z', C.steel) + p('M43 32H66V49H43z', '#b6b5aa') + p('M43 38H66M43 43H66', '', 1.3) + p('M42 50Q43 62 55 60Q61 58 60 50M50 50Q48 55 52 57', '', 2) + p('M97 31L100 26L103 31', I) + sh('M72 35H104V39H72z');
  const rifle = (o) => { o = o || {}; const L = o.len || 108;
    return p('M4 50L6 66L18 66L40 53H52V44H34z', C.wood) + sh('M7 58L36 50L40 53L18 66H6z') + p('M34 44L38 40H60L62 43V52H40z', o.brass ? C.gold : C.steel) + p('M60 41H' + L + 'V45H60z', C.steel) + p('M60 45H' + (o.fore || 88) + 'V50H60z', C.wood) + (o.lever ? p('M44 52Q42 62 52 61Q60 60 58 52', '', 2) : p('M46 52Q46 59 53 58Q57 57 56 52', '', 2)) + (o.scope ? p('M38 32H74V37H38z', C.dark) + p('M44 37V41M68 37V41M36 30V39M76 30V39', '', 2.4) : '') + p('M' + (L - 4) + ' 41V37', '', 2.4); };
  const glass = (x, f) => p('M' + x + ' 38H' + (x + 26) + 'L' + (x + 23) + ' 74H' + (x + 3) + 'z', C.cream) + p('M' + (x + 1.2) + ' 52H' + (x + 24.8) + 'L' + (x + 23) + ' 74H' + (x + 3) + 'z', f) + sh('M' + (x + 16) + ' 52H' + (x + 24.8) + 'L' + (x + 23) + ' 74H' + (x + 15) + 'z') + p('M' + (x + 6) + ' 43V68', '', 1);
  const mug = (x, y) => p('M' + (x + 32) + ' ' + (y + 12) + 'H' + (x + 42) + 'Q' + (x + 47) + ' ' + (y + 13) + ' ' + (x + 47) + ' ' + (y + 20) + 'V' + (y + 32) + 'Q' + (x + 46) + ' ' + (y + 40) + ' ' + (x + 32) + ' ' + (y + 40), '', 4) + p('M' + x + ' ' + y + 'H' + (x + 33) + 'V' + (y + 48) + 'H' + x + 'z', C.gold) + p('M' + (x + 8) + ' ' + (y + 10) + 'V' + (y + 42) + 'M' + (x + 16.5) + ' ' + (y + 12) + 'V' + (y + 42), '', 1.6) + sh('M' + (x + 23) + ' ' + y + 'h10v48h-10z') + p('M' + (x - 3) + ' ' + (y + 5) + 'Q' + (x - 7) + ' ' + (y - 6) + ' ' + (x + 5) + ' ' + (y - 6) + 'Q' + (x + 10) + ' ' + (y - 15) + ' ' + (x + 19) + ' ' + (y - 9) + 'Q' + (x + 31) + ' ' + (y - 13) + ' ' + (x + 33) + ' ' + (y - 3) + 'Q' + (x + 40) + ' ' + (y + 4) + ' ' + (x + 32) + ' ' + (y + 7) + 'V' + (y + 17) + 'Q' + (x + 27) + ' ' + (y + 20) + ' ' + (x + 26) + ' ' + (y + 9) + 'Q' + (x + 12) + ' ' + (y + 13) + ' ' + (x - 3) + ' ' + (y + 5) + 'z', C.cream);
  const bottle = (x, y, f) => p('M' + (x + 7) + ' ' + y + 'h10v16q8 5 8 13v31h-26v-31q0-8 8-13z', f) + r(x, y + 34, 24, 17, C.cream) + p('M' + (x + 5) + ' ' + (y + 40) + 'h14M' + (x + 5) + ' ' + (y + 45) + 'h14', '', 1.3) + sh('M' + (x + 18) + ' ' + (y + 20) + 'q7 5 7 11v29h-8z') + r(x + 6, y - 4, 12, 7, C.dark);
  const wheel = (x, y, R) => { let s = c(x, y, R, 'none', 5) + c(x, y, R - 3.5, 'none', 1); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 4 + .2, X = Math.cos(a) * (R - 2), Y = Math.sin(a) * (R - 2); s += p('M' + (x - X) + ' ' + (y - Y) + 'L' + (x + X) + ' ' + (y + Y), '', 2.4); } return s + c(x, y, 4, C.gold); };
  // postavička strelca z profilu (súboj)
  const man = (f) => p('M-9 -36Q-7 -46 1 -46Q8 -46 9 -36z', C.dark) + p('M-15 -35Q0 -31 16 -36', '', 3.4) + p('M-6 -34H6V-24Q0 -20 -6 -25z', C.skin) + p('M-9 -21Q0 -25 9 -21L12 6H-12z', f) + sh('M-9 -21L-2 -23L-3 6H-12z') + p('M8 -18L24 -12L21 -7L5 -10z', f) + p('M22 -13H33V-9H27L25 -5L21 -7z', C.steel, 1.5) + p('M-11 6H11L13 30H4L0 14L-5 30H-14z', C.blue) + p('M-16 30H-4M4 30H16', '', 4);
  const horse = p('M34 92C32 70 38 56 46 47L30 55Q22 58 20 50Q19 44 28 39L52 20L54 8L62 17Q86 22 92 48Q97 70 96 92z', C.wood) + sh('M70 22Q88 28 92 48Q97 70 96 92H80Q86 60 70 22z') + p('M60 16Q80 16 90 34Q100 52 100 74L91 62L92 74L82 56L83 66L74 48L73 56L66 38z', C.dark) + c(50, 30, 2.4, I) + p('M27 47L31 48M29 53Q36 53 40 48M44 24L42 48M42 35L68 47M68 47Q74 60 70 78', '', 2);
  const saloonDoor = x => r(x, 26, 24, 44, C.wood) + p('M' + (x + 4) + ' 34H' + (x + 20) + 'M' + (x + 4) + ' 39H' + (x + 20) + 'M' + (x + 4) + ' 44H' + (x + 20) + 'M' + (x + 4) + ' 49H' + (x + 20) + 'M' + (x + 4) + ' 54H' + (x + 20) + 'M' + (x + 4) + ' 59H' + (x + 20), '', 1.5) + sh('M' + (x + 14) + ' 26h10v44h-10z');

  const A = {
    vystrel: () => sky('#eec27a') + rays(92, 34, 15, 38, 11, C.red) + rays(92, 34, 7, 21, 9, C.gold) + g('translate(-14 0)', revolver),
    vedla: () => sky() + mesa + g('translate(4 10)', p('M16 48Q56 34 100 46Q112 51 96 57Q58 66 20 57Q6 53 16 48z', C.dark) + p('M34 48Q34 18 46 18Q56 23 66 17Q80 18 80 47Q58 55 34 48z', C.wood) + p('M34 42Q58 50 80 41V47Q58 56 34 48z', C.red) + sh('M66 17Q80 18 80 47L66 51z') + c(47, 31, 4.5, I) + c(70, 28, 4.5, '#ecd29a')) + p('M4 41H34M8 36H26M84 38H118M92 33H112', '', 1.8),
    pivo: () => wall + table + mug(40, 28),
    krcma: () => '<rect width="120" height="90" fill="#6b4526" stroke="none"/>' + r(30, 0, 60, 70, '#efc46c') + p('M46 70V22M74 70V22', '', 1) + r(22, -2, 10, 80, C.dark) + r(88, -2, 10, 80, C.dark) + saloonDoor(33) + saloonDoor(63) + r(16, 2, 88, 15, C.cream) + p('M24 9.5H36M84 9.5H96M46 6V13M52 6V13M58 6V13M64 6V13M70 6V13M76 6V13', '', 2) + p('M-2 74H122V92H-2z', C.wood) + p('M0 82H120', '', 1),
    dostavnik: () => sky() + mesa + p('M22 22H92L98 30L93 60H28L18 34z', C.red) + sh('M76 22H92L98 30L93 60H76z') + p('M20 22Q56 12 94 22', C.dark) + r(34, 29, 16, 14, C.cream) + r(66, 29, 16, 14, C.cream) + r(53, 28, 10, 30, C.gold) + r(38, 10, 30, 8, C.wood) + p('M92 38H108L112 46', '', 3) + wheel(34, 65, 16) + wheel(86, 65, 16),
    vlak: () => sky() + mesa + p('M86 6Q94 -4 104 5Q118 2 114 14Q104 20 94 14Q84 16 86 6z', C.cream) + p('M8 24H38V66H8z', C.red) + p('M4 24H42V18H4z', C.dark) + r(14, 30, 16, 13, C.cream) + p('M38 36H88V62H38z', C.dark) + c(88, 49, 13, C.gold) + c(88, 49, 7, C.dark) + p('M72 36V20L66 12H86L80 20V36z', C.dark) + p('M50 36Q50 26 56 26Q62 26 62 36z', C.gold) + p('M94 62L116 74H86z', C.red) + sh('M38 52H76V62H38z') + wheel(22, 70, 10) + wheel(50, 70, 10) + wheel(74, 70, 10) + p('M0 81H120', '', 2.6) + p('M8 81v6M28 81v6M48 81v6M68 81v6M88 81v6M108 81v6', '', 2.4),
    vreckar: () => '<rect width="120" height="90" fill="#7c5a3a" stroke="none"/><rect width="120" height="90" fill="url(#l)" stroke="none"/>' + g('rotate(-12 78 34)', r(66, 12, 26, 36, C.cream, 3) + p('M79 21L86 31L79 41L72 31z', C.red)) + p('M44 44H122V92H50z', C.blue) + p('M44 44Q80 56 122 44M48 52Q82 63 122 52', '', 1.5) + sh('M90 52H122V92H86z') + p('M-4 40L34 28Q48 22 62 28L84 25Q91 28 85 33L68 37L86 38Q92 42 85 45L66 45L76 50Q79 56 71 55L50 53Q38 58 22 62L-4 72z', C.skin) + p('M-4 36L26 27L34 62L-4 76z', C.red) + sh('M-4 60L32 50L34 62L-4 76z'),
    sabotaz: () => wall + g('rotate(-8 60 50)', r(26, 26, 34, 48, C.cream, 3) + p('M43 38L52 50L43 62L34 50z', C.red)) + g('rotate(16 84 50) translate(2 0)', r(64, 24, 34, 48, C.cream, 3) + p('M81 34Q92 46 88 52Q84 56 82 51L84 60H78L80 51Q78 56 74 52Q70 46 81 34z', I)) + g('translate(60 44)', c(-13, 30, 9, C.red, 2) + c(13, 30, 9, C.red, 2) + c(-13, 30, 4.5, C.cream, 2) + c(13, 30, 4.5, C.cream, 2) + p('M-15 -36L4 4L11 21L5 24L-4 7z', C.steel) + p('M15 -36L-4 4L-11 21L-5 24L4 7z', C.steel) + c(0, 4, 2.6, C.gold)),
    suboj: () => sky('#eab36c') + '<circle cx="60" cy="40" r="25" fill="' + C.gold + '"/>' + p('M46 40H74M40 47H80M44 54H76', '', 1) + mesa + g('translate(26 52)', man(C.red)) + g('translate(94 52) scale(-1 1)', man(C.green)),
    gulomet: () => sky('#e7a562') + rays(100, 32, 8, 25, 9, C.gold) + p('M38 30H92V46H38z', C.gold) + p('M42 34H92M42 38H92M42 42H92', '', 1.4) + p('M90 27H95V49H90z', C.steel) + p('M22 27H42V49H22z', C.steel) + p('M54 30V12H66V30z', C.dark) + p('M22 40H12V52M8 52H17', '', 3.4) + p('M52 48L20 82M56 48L84 82', '', 5) + sh('M22 40H92V49H22z') + wheel(54, 66, 18),
    prepad: () => sky('#eab36c') + mesa + p('M20 76Q38 36 62 40L78 38Q98 40 104 74z', C.green) + sh('M66 40Q98 36 104 74H74z') + [[-34, 28], [-12, 46], [14, 60], [38, 74]].map(a => g('translate(' + (54 + a[0]) + ' ' + (a[1] - 14) + ') rotate(52)', p('M-34 0H24', '', 2.6) + p('M24 -5L36 0L24 5z', C.steel) + p('M-34 0L-42 -6H-32L-26 0L-32 6H-42z', C.red))).join(''),
    jarmok: () => sky() + p('M12 34H108V72H12z', C.wood) + p('M8 14H112L118 36Q108 44 98 36Q88 44 78 36Q68 44 58 36Q48 44 38 36Q28 44 18 36Q10 42 3 36z', C.cream) + p('M22 14H36L38 36Q28 44 18 36zM52 14H66L78 36Q68 44 58 36zM82 14H97L118 36Q108 44 98 36z', C.red) + bottle(20, 38, C.green) + r(52, 48, 16, 20, C.gold) + e(60, 48, 8, 3, C.cream) + p('M80 68Q74 50 88 48Q102 50 98 68z', C.cream) + p('M83 52Q89 56 95 52', '', 2) + r(4, 66, 112, 26, C.wood) + p('M4 78H116M40 66V78M80 78V92', '', 1.4),
    sud: () => wall + p('M-2 80H122V92H-2z', C.dark) + p('M36 14H84Q98 48 84 84H36Q22 48 36 14z', C.wood) + e(60, 14, 24, 6, C.dark) + p('M48 20Q41 48 48 84M60 20V84M72 20Q79 48 72 84', '', 1.4) + sh('M72 19L84 14Q98 48 84 84H72Q79 48 72 19z') + p('M31 28Q60 37 89 28L91 35Q60 44 29 35zM29 62Q60 71 91 62L89 69Q60 78 31 69z', C.steel) + c(50, 50, 3.4, I) + p('M50 50l-7-4M50 50l6-6M50 50l4 7', '', 1),
    dynamit: () => sky('#e39a5a') + g('rotate(-10 60 54)', r(28, 30, 18, 50, C.red, 3) + r(46, 26, 18, 54, C.red, 3) + r(64, 30, 18, 50, C.red, 3) + sh('M56 26h8v54h-8zM74 30h8v50h-8zM38 30h8v50h-8z') + r(25, 44, 60, 9, C.cream) + r(25, 64, 60, 6, C.dark)) + p('M50 26Q50 6 70 12Q86 18 94 14', '', 3) + rays(98, 14, 5, 17, 8, C.gold),
    basa: () => '<rect width="120" height="90" fill="#8b8778" stroke="none"/>' + p('M0 22H120M0 46H120M0 70H120M24 0V22M96 0V22M12 22V46M108 22V46M22 46V70M100 46V70M12 70V90M106 70V90', '', 1.4) + r(26, 10, 68, 66, '#2f241a') + g('translate(60 46)', p('M-17 30Q-18 14 0 14Q18 14 17 30z', C.sand) + p('M-10 -8H10V6Q0 18 -10 6z', C.skin) + p('M-11 -8Q-10 -22 0 -21Q10 -22 11 -8z', C.dark) + c(-4, 0, 1.4, I) + c(4, 0, 1.4, I) + p('M-4 8Q0 5 4 8', '', 1.5)) + p('M34 10V76M47 10V76M60 10V76M73 10V76M86 10V76', '', 7) + '<path d="M34 11V75M47 11V75M60 11V75M73 11V75M86 11V75" stroke="' + C.steel + '" stroke-width="3.4"/>' + p('M24 8H96V13H24zM24 73H96V79H24z', C.steel),
    mustang: () => sky() + mesa + horse,
    dalekohlad: () => sky('#cfd6bd') + mesa + g('rotate(-20 60 46)', r(10, 37, 28, 16, C.gold) + r(38, 34, 32, 22, C.wood) + r(70, 30, 34, 30, C.dark) + r(98, 27, 9, 36, C.gold) + r(5, 34, 7, 22, C.gold) + sh('M12 46H98V60H70V56H38V53H12z')) + p('M50 62L36 92M56 62L76 92', '', 4),
    ukryt: () => sky() + mesa + p('M2 82L8 54L24 36L44 30L58 42L64 82z', '#a89c86') + p('M50 82L56 48L76 28L98 34L114 58L118 82z', '#bdb096') + sh('M84 30L98 34L114 58L118 82H92zM36 32L44 30L58 42L62 82H42z') + p('M20 52L32 48L38 60M72 44L84 52L80 66', '', 1.4) + p('M44 28Q58 20 74 28', C.dark) + p('M50 25Q51 12 59 13Q68 12 69 25z', C.dark),
    past: () => sky('#eec27a') + rays(76, 42, 26, 48, 12, C.red) + p('M-4 40L34 30V66L-4 78z', C.blue) + p('M30 28H40V68H30z', C.cream) + p('M40 34Q48 20 62 22L84 22Q94 24 92 34Q97 38 93 45Q96 51 90 56Q90 66 80 66L52 68Q42 66 40 58z', C.skin) + p('M66 34H92M66 45H93M66 56H90M66 22V60M66 34Q50 30 48 42Q58 48 68 42', '', 2) + sh('M44 56L88 58Q88 66 80 66L52 68Q42 66 40 58z'),
    uskok: () => sky() + mesa + p('M6 84Q40 74 40 52M2 70Q24 62 26 44M20 34H34', '', 2) + g('translate(70 44) rotate(38) scale(1.08)', man(C.red)) + p('M92 62H116M96 70H112', '', 2),
    odstrelovac: () => '<rect width="120" height="90" fill="#241810" stroke="none"/><circle cx="60" cy="45" r="39" fill="#ecd29a" stroke-width="5"/><circle cx="60" cy="45" r="36" fill="url(#l)" stroke="none"/>' + p('M26 62Q60 54 94 62Q80 82 60 81Q40 82 26 62z', C.sand) + g('translate(60 50) scale(.72)', man(C.red)) + p('M60 6V38M60 52V84M21 45H53M67 45H99', '', 1.6) + c(60, 45, 7, 'none', 1.6),
    whisky: () => wall + table + bottle(26, 18, C.wood) + glass(66, '#c77a2a'),
    bitka: () => sky('#eab36c') + rays(68, 40, 16, 46, 11, C.red) + g('rotate(-42 50 52)', p('M42 40h16v22h7l-5 9l-4-6l-5 9l-5-9l-7 6l-3-9h6z', C.green) + p('M45 12H55V32Q60 36 58 40H42Q40 36 45 32z', C.green) + p('M36 -4H64V14H36z', C.skin)) + [[88, 22, 20], [98, 48, 70], [80, 68, 140], [58, 72, 10]].map(a => g('translate(' + a[0] + ' ' + a[1] + ') rotate(' + a[2] + ')', p('M-6 5L0 -8L7 4z', '#9aa75a'))).join(''),
    sedmicka: () => sky() + mesa + g('translate(10 6) scale(.86)', revolver),
    kolt: () => wall + p('M-2 78H122V92H-2z', C.dark) + g('translate(2 4)', revolver),
    puska: () => sky() + mesa + g('rotate(-14 60 48)', rifle({ lever: 1 })),
    karabina: () => wall + g('rotate(-14 60 48)', rifle({ len: 92, fore: 76, brass: 1 })) + p('M84 72l0-10l3-5l3 5v10zM96 72l0-10l3-5l3 5v10z', C.gold),
    ostrostrel: () => sky('#cfd6bd') + mesa + g('rotate(-14 60 48)', rifle({ len: 114, fore: 82, scope: 1, lever: 1 })),
  };

  // ---------- portréty: jedna kresba tváre, veľa typov ----------
  function face(o) {
    const S = o.skin || C.skin, H = o.hair || '#4a2c16', K = o.hatc || C.dark, w = o.wide || 0;
    let s = o.bg === 'none' ? '' : '<rect width="100" height="100" fill="' + (o.bg || '#dcc08a') + '" stroke="none"/><rect width="100" height="100" fill="url(#l)" stroke="none"/>';
    if (o.long) s += p('M' + (26 - w) + ' 42Q18 74 28 88H72Q82 74 ' + (74 + w) + ' 42z', H) + sh('M66 42H74Q82 74 72 88H64z');
    s += p('M8 102Q10 82 36 78H64Q90 82 92 102z', o.coat || C.blue) + sh('M66 79Q90 82 92 102H70z') + p('M40 70H60V82L50 90L40 82z', S);
    s += p('M' + (30 - w) + ' 40Q' + (28 - w) + ' 62 38 72Q50 82 62 72Q' + (72 + w) + ' 62 ' + (70 + w) + ' 40Q50 32 ' + (30 - w) + ' 40z', S) + sh('M62 40H' + (70 + w) + 'Q' + (72 + w) + ' 62 62 72L55 76Q66 62 62 40z');
    if (o.side) s += p('M' + (30 - w) + ' 40Q29 54 33 60L36 44zM' + (70 + w) + ' 40Q71 54 67 60L64 44z', H);
    s += o.squint ? p('M37 50H46M54 50H63', '', 2.6) : c(42, 51, 2.3, I) + c(58, 51, 2.3, I);
    s += p(o.angry ? 'M35 43L47 47M65 43L53 47' : 'M36 45Q41 42 46 45M54 45Q59 42 64 45', '', 2.8) + p('M50 50L46 60Q50 63 54 60', '', 1.8);
    if (o.beard) s += p('M' + (30 - w) + ' 54Q32 80 50 ' + (o.beard > 1 ? 96 : 84) + 'Q68 80 ' + (70 + w) + ' 54Q62 62 50 61Q38 62 ' + (30 - w) + ' 54z', H) + p('M44 69Q50 72 56 69', '', 1.8);
    else s += p(o.smile ? 'M42 67Q50 74 58 66' : o.lips ? 'M44 68Q50 64 56 68Q50 73 44 68z' : 'M43 69H57', o.lips ? C.red : '', 2);
    if (o.stache) s += p('M50 62Q42 60 33 70Q43 71 50 66Q57 71 67 70Q58 60 50 62z', H);
    if (o.scar) s += p('M62 54L67 64M61 60L67 57', '', 1.5);
    if (o.patch) s += p('M53 46H65V56Q59 60 53 55z', I) + p('M30 40L72 52', '', 1.8);
    if (o.specs) s += c(41, 51, 7, 'none', 1.8) + c(59, 51, 7, 'none', 1.8) + p('M48 51H52', '', 1.8);
    if (o.mask) s += p('M' + (29 - w) + ' 56Q50 62 ' + (71 + w) + ' 56Q70 76 50 90Q30 76 ' + (29 - w) + ' 56z', o.mask) + sh('M58 60L71 56Q70 76 50 90z') + c(42, 67, 1.3, C.cream, 0) + c(52, 72, 1.3, C.cream, 0) + c(58, 65, 1.3, C.cream, 0);
    if (o.scarf) s += p('M34 78Q50 90 66 78L70 86Q50 98 30 86z', o.scarf);
    const h = o.hat;
    if (h === 'cow') s += p('M4 34Q14 44 50 40Q86 44 96 34Q90 50 50 48Q10 50 4 34z', K) + p('M27 39Q28 10 40 12Q50 18 60 12Q72 10 73 39Q50 44 27 39z', K) + p('M27 33Q50 39 73 33V39Q50 44 27 39z', o.band || C.red) + sh('M62 12Q72 10 73 39L62 41z');
    if (h === 'som') s += p('M2 42Q50 30 98 42Q90 52 50 49Q10 52 2 42z', C.gold) + p('M34 38Q38 4 50 4Q62 4 66 38Q50 42 34 38z', C.gold) + p('M8 43Q50 35 92 43', '', 1.4) + p('M35 31Q50 36 65 31V37Q50 41 35 37z', C.red);
    if (h === 'top') s += p('M14 38Q50 48 86 38Q80 48 50 47Q20 48 14 38z', K) + p('M30 40L27 4H73L70 40Q50 45 30 40z', K) + p('M29 32Q50 37 71 32L70 40Q50 45 30 40z', o.band || C.red) + sh('M60 4H73L70 40L60 42z');
    if (h === 'bowl') s += p('M18 40Q50 48 82 40Q78 48 50 47Q22 48 18 40z', K) + p('M29 40Q28 12 50 12Q72 12 71 40Q50 45 29 40z', K) + p('M29 33Q50 38 71 33V40Q50 45 29 40z', I);
    if (h === 'none') s += p('M' + (29 - w) + ' 44Q24 20 50 19Q76 20 ' + (71 + w) + ' 44Q64 34 52 33Q38 33 ' + (29 - w) + ' 44z', H);
    return s + (o.extra || '');
  }
  const star = (x, y, R, f, n) => { let d = ''; n = n || 5; for (let i = 0; i < n * 2; i++) { const a = Math.PI * i / n - Math.PI / 2, q = i % 2 ? R * .46 : R; d += (i ? 'L' : 'M') + (x + q * Math.cos(a)).toFixed(1) + ' ' + (y + q * Math.sin(a)).toFixed(1); } return p(d + 'z', f); };
  const mini = (x, y, a, f) => g('translate(' + x + ' ' + y + ') rotate(' + a + ')', r(-8, -11, 16, 22, C.cream, 2) + p('M0 -6L5 0L0 6L-5 0z', f));
  const F = {
    tono: { hat: 'cow', beard: 1, angry: 1, wide: 4, scar: 1, coat: C.wood }, jano: { hat: 'som', stache: 1, angry: 1, coat: C.red, skin: '#c98a58', hair: '#2a180c' },
    kata: { hat: 'cow', long: 1, lips: 1, hair: '#a5502a', hatc: C.wood, coat: C.green, scarf: C.red }, palo: { hat: 'bowl', stache: 1, side: 1, squint: 1, coat: '#3c3a38', extra: mini(76, 84, 16, C.red) + mini(86, 88, 34, I) },
    lucka: { hat: 'cow', long: 1, lips: 1, smile: 1, hair: '#dba850', hatc: C.green, band: C.gold, coat: C.cream }, fero: { hat: 'bowl', beard: 1, wide: 5, coat: C.steel, extra: p('M26 86H74M24 94H76M50 82V100', '', 1.8) + c(30, 90, 1.5, I) + c(70, 90, 1.5, I) },
    kit: { hat: 'cow', squint: 1, smile: 1, side: 1, hair: '#b5602a', hatc: '#9a5a2c', coat: C.dark }, miro: { hat: 'cow', long: 1, stache: 1, hair: '#8a5a30', hatc: C.sand, coat: C.wood, scarf: C.blue },
    rudo: { hat: 'cow', patch: 1, stache: 1, hair: '#7a7468', hatc: '#6e6a4c', coat: C.green }, viktor: { hat: 'top', side: 1, squint: 1, hair: '#5a5650', hatc: '#2f2a26', coat: '#2f2a26', skin: '#d8b48c' },
    willy: { hat: 'cow', smile: 1, side: 1, hair: '#d29a3e', hatc: C.sand, coat: C.blue, scarf: C.red }, zuzka: { hat: 'som', long: 1, lips: 1, angry: 1, skin: '#c98a58', hair: '#20140c', coat: C.green },
    sid: { hat: 'bowl', specs: 1, stache: 1, hair: '#8a8478', coat: C.dark, hatc: C.wood }, slim: { hat: 'cow', wide: 7, stache: 1, beard: 1, angry: 1, hatc: '#3a2a1c', hair: '#20140c', coat: C.red },
    pedro: { hat: 'som', stache: 1, smile: 1, skin: '#c98a58', hair: '#20140c', coat: C.sand, scarf: C.green }, jack: { hat: 'top', stache: 1, squint: 1, hair: '#20140c', hatc: '#231c18', coat: '#231c18', band: C.gold },
    jozo: { hat: 'none', wide: 5, stache: 1, smile: 1, hair: '#a5502a', coat: C.cream, extra: p('M36 92L50 86L64 92V84L50 88L36 84z', C.red) }, doc: { hat: 'top', specs: 1, beard: 2, hair: '#cfc8b8', hatc: C.blue, coat: '#3a4650', extra: p('M86 4L76 24H84L78 42L96 18H87L94 4z', C.gold) },
    bill: { hat: 'cow', beard: 1, scar: 1, squint: 1, angry: 1, hatc: '#231c18', band: C.cream, hair: '#3a2a1c', coat: '#3a2a22' }, greg: { hat: 'top', angry: 1, squint: 1, hair: '#b8b0a0', beard: 2, hatc: '#38342e', coat: '#38342e', skin: '#d8b48c' },
    chucho: { hat: 'som', stache: 1, scar: 1, skin: '#bd7a4a', hair: '#20140c', coat: C.red, extra: p('M12 98V74Q12 66 18 66Q24 66 24 74V98M24 84H32V74', C.green, 2) }, molly: { hat: 'cow', long: 1, mask: C.blue, squint: 1, hair: '#20140c', hatc: '#2f3a44', coat: '#2f3a44', bg: '#9aa38f' },
  };
  const R = {
    serif: () => sky() + star(60, 43, 38, C.gold) + [0, 1, 2, 3, 4].map(i => { const a = i * 1.2566 - 1.5708; return c(60 + 38 * Math.cos(a), 43 + 38 * Math.sin(a), 5, C.gold); }).join('') + c(60, 43, 15, C.cream) + star(60, 43, 10, C.red) + sh('M60 43L95 31L73 48L82 74z'),
    pomocnik: () => sky('#cfd6bd') + c(60, 44, 36, C.steel) + c(60, 44, 30, C.cream, 1.4) + star(60, 44, 26, C.steel) + c(60, 44, 7, C.blue) + sh('M60 14A30 30 0 0 1 60 74L76 65L68 48L85 36L66 34z'),
    bandita: () => sky('#e39a5a') + g('translate(13 0) scale(.94)', face({ hat: 'cow', mask: C.red, angry: 1, hatc: '#231c18', coat: C.dark, bg: 'none' })),
    odpadlik: () => sky('#a9ad8a') + g('translate(13 0) scale(.94)', face({ hat: 'cow', stache: 1, squint: 1, patch: 1, hatc: C.green, band: I, coat: '#38342e', bg: 'none' })),
  };
  function get(k, fn, vb) { return cache[k] || (cache[k] = uri(fn(), vb)); }
  window.StrelilArt = {
    card: k => A[k] ? get('c' + k, A[k], '0 0 120 90') : '',
    role: k => R[k] ? get('r' + k, R[k], '0 0 120 90') : '',
    char: k => F[k] ? get('f' + k, () => face(F[k]), '0 0 100 100') : '',
  };
})();
