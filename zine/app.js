/* zine.sk – mobilný editor zinov na tlač doma.
   Všetko beží v prehliadači. Projekty a fotky sú v IndexedDB v mobile, nič sa neposiela na server.
   Súradnice prvkov sú v „jednotkách“: výška strany = 1000, šírka = 1000 × pomer strany. */
(function(){
'use strict';

/* ---------- pomocníci ---------- */
var $=function(s,r){return (r||document).querySelector(s);};
var $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s));};
function uid(){return Math.random().toString(36).slice(2,9)+Date.now().toString(36).slice(-4);}
function clamp(v,a,b){return v<a?a:v>b?b:v;}
function el(tag,attrs,kids){var e=document.createElement(tag);if(attrs)for(var k in attrs){var v=attrs[k];if(v==null||v===false)continue;if(k==='class')e.className=v;else if(k==='text')e.textContent=v;else if(k==='html')e.innerHTML=v;else if(k.slice(0,2)==='on')e.addEventListener(k.slice(2),v);else e.setAttribute(k,v===true?'':v);}
  if(kids)(Array.isArray(kids)?kids:[kids]).forEach(function(c){if(c==null)return;e.appendChild(typeof c==='string'?document.createTextNode(c):c);});return e;}
function mkCanvas(w,h){var c=document.createElement('canvas');c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h));return c;}
function hex2rgb(h){h=h.replace('#','');if(h.length===3)h=h.split('').map(function(x){return x+x;}).join('');var n=parseInt(h,16);return [n>>16&255,n>>8&255,n&255];}
function lum(h){var c=hex2rgb(h).map(function(v){v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4);});return .2126*c[0]+.7152*c[1]+.0722*c[2];}
function ink(h){return lum(h)>.36?'#111111':'#ffffff';}
function rgba(h,a){var c=hex2rgb(h);return 'rgba('+c[0]+','+c[1]+','+c[2]+','+a+')';}
function hashStr(s){var h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
function deb(fn,ms){var t;return function(){clearTimeout(t);var a=arguments;t=setTimeout(function(){fn.apply(null,a);},ms);};}
var reduceMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
var BETA=true; // počas bety je export zadarmo; platby (Stripe) sa napoja neskôr

/* ---------- ikony ---------- */
var IC={
  back:'<path d="M15 5l-7 7 7 7"/>',
  undo:'<path d="M9 14L4 9l5-5"/><path d="M4 9h10a6 6 0 010 12h-3"/>',
  redo:'<path d="M15 14l5-5-5-5"/><path d="M20 9H10a6 6 0 000 12h3"/>',
  eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  photo:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9.5" r="1.6"/><path d="M21 16l-5-5-9 9"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  text:'<path d="M5 6V4h14v2M12 4v16M9 20h6"/>',
  layout:'<rect x="3" y="3" width="8" height="18" rx="1.5"/><rect x="13" y="3" width="8" height="8" rx="1.5"/><rect x="13" y="13" width="8" height="8" rx="1.5"/>',
  paper:'<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5"/><path d="M9 13h7M9 17h5"/>',
  filter:'<circle cx="9" cy="10" r="5.5"/><circle cx="15" cy="10" r="5.5"/><circle cx="12" cy="15" r="5.5"/>',
  adjust:'<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>',
  frame:'<rect x="3" y="3" width="18" height="18" rx="1.5"/><rect x="7" y="7" width="10" height="8"/>',
  crop:'<path d="M6 2v14a2 2 0 002 2h14"/><path d="M2 6h14a2 2 0 012 2v14"/>',
  more:'<circle cx="5" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="19" cy="12" r="1.3"/>',
  edit:'<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
  font:'<path d="M4 20L10 4h1l6 16"/><path d="M6.5 14h8"/><path d="M17 20h4"/>',
  color:'<path d="M12 3s6 6.4 6 11a6 6 0 01-12 0c0-4.6 6-11 6-11z"/>',
  style:'<path d="M4 7V5h16v2M9 19h6M12 5v14"/><rect x="2.5" y="2.5" width="19" height="19" rx="3" stroke-dasharray="2 3"/>',
  check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  x:'<path d="M6 6l12 12M18 6L6 18"/>',
  up:'<path d="M12 19V5M6 11l6-6 6 6"/>',
  down:'<path d="M12 5v14M6 13l6 6 6-6"/>',
  copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V5a2 2 0 00-2-2H5a2 2 0 00-2 2v9a2 2 0 002 2h3"/>',
  trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
  rotate:'<path d="M20 11a8 8 0 10-2.3 5.7"/><path d="M20 4v7h-7"/>',
  flip:'<path d="M12 3v18"/><path d="M8 7L3 12l5 5z"/><path d="M16 7l5 5-5 5z"/>',
  fill:'<path d="M3 8V3h5M21 8V3h-5M3 16v5h5M21 16v5h-5"/>',
  center:'<path d="M12 3v18M3 12h18"/><rect x="8" y="8" width="8" height="8" rx="1"/>',
  swap:'<path d="M4 8h13l-3-3M20 16H7l3 3"/>',
  alL:'<path d="M4 6h16M4 10h10M4 14h16M4 18h10"/>',
  alC:'<path d="M4 6h16M7 10h10M4 14h16M7 18h10"/>',
  alR:'<path d="M4 6h16M10 10h10M4 14h16M10 18h10"/>',
  bg0:'<path d="M7 18L12 6l5 12M9 14h6"/>',
  bg1:'<rect x="3" y="4" width="18" height="16" rx="3" fill="currentColor" stroke="none" opacity=".9"/><path d="M8.5 16.5L12 8l3.5 8.5M10 13.5h4" stroke="#000"/>',
  bg2:'<rect x="3" y="4" width="18" height="16" rx="3" fill="currentColor" stroke="none" opacity=".4"/><path d="M8.5 16.5L12 8l3.5 8.5M10 13.5h4"/>',
  outline:'<path d="M7 19L12 5l5 14M9 14h6" stroke-width="3.2"/><path d="M7 19L12 5l5 14M9 14h6" stroke="#18181a" stroke-width="1.2"/>',
  drop:'<path d="M14 4l6 6-2 2-6-6z"/><path d="M12 6l-8 8v4h4l8-8"/>',
  print:'<path d="M6 9V3h12v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/>',
  dl:'<path d="M12 3v12M7 10l5 5 5-5M4 20h16"/>',
  share:'<path d="M12 15V3M7 8l5-5 5 5"/><path d="M5 12v8h14v-8"/>',
  guide:'<path d="M4 5h7v14H4zM13 5h7v14h-7z"/>',
  minus:'<path d="M5 12h14"/>',
  open:'<path d="M3 7h6l2 2h10v10H3z"/>',
  save:'<path d="M5 3h11l3 3v15H5z"/><path d="M8 3v6h8V3M8 21v-7h8v7"/>',
  sparkle:'<path d="M12 2.5c.9 5.6 3.9 8.6 9.5 9.5-5.6.9-8.6 3.9-9.5 9.5-.9-5.6-3.9-8.6-9.5-9.5 5.6-.9 8.6-3.9 9.5-9.5z"/>',
  sh_line:'<path d="M4 12h16"/><path d="M8 8l-4 4 4 4M16 8l4 4-4 4"/>',
  sh_arc:'<path d="M4 17C6 9 18 9 20 17"/>',
  sh_circle:'<circle cx="12" cy="12" r="8"/><path d="M12 4v2"/>',
  sh_wave:'<path d="M3 12c2.2-4 4.4-4 6 0s3.8 4 6 0 3.8-4 6 0"/>'
};
function ic(n){return '<svg class="i" viewBox="0 0 24 24" aria-hidden="true">'+(IC[n]||'')+'</svg>';}

/* ---------- jazyk ---------- */
var I18N={
sk:{mark:'foto zine appka',label:'Pre fotografov / dizajnérov / študentov',tagline:'Tvoje fotky patria na papier.',fUp:'Nahraj',fCo:'Zlož',fPr:'Vytlač',mkSub:'Foto zine',spCap:'Ukážka dvojstrany: skatepark Pod UFOm, Bratislava.',stk:'Prvky',stkT:'Tvar',tShape:'Tvar textu',shLine:'Rovno',shArc:'Oblúk',shCircle:'Kruh',shWave:'Vlna',bend:'Ohyb',ringSize:'Veľkosť kruhu',fCobalt:'Kobalt',tplTitle:'Začni so šablónou',hl1:'Jeden papier,',hl2:'osem strán.',sc1:'Papier',sc2:'Strih',sc3:'Prehyb',sc4:'Kríž',sc5:'Zine',matColorT:'Farba podložky',foldAria:'Papier A4, ktorý sa skladá na zine. Potiahni prstom do strany.',scrubAria:'Poskladať papier',refold:'Poskladať',prevS:'Späť',nextS:'Ďalší krok',again:'Od začiatku',tplYear:'Rok 2026',tplYearD:'Štyri ročné obdobia',tplSkate:'Skate jam',tplSkateD:'Fotoreport z akcie',tplInvite:'Pozvánka',tplInviteD:'Program akcie',stk_sparkle:'Iskra',stk_star:'Hviezda',stk_burst:'Odznak',stk_asterisk:'Hviezdička',stk_heart:'Srdce',stk_flower:'Kvet',stk_bolt:'Blesk',stk_arrow:'Šípka',stk_swoosh:'Podčiarknutie',stk_squiggle:'Vlnovka',stk_ring:'Krúžok',stk_smile:'Smajlík',stk_cross:'Krížik',stk_dots:'Bodky',t8:'strán z jedného papiera A4',tApp:'Foto zine appka',tBeta:'počas bety, PDF na tlač zadarmo',h1:'Zine z tvojich fotiek.',lead:'Nahraj fotky, uprav ich v mobile a vytlač doma. Zadarmo.',heroNote:'Vytlačíš doma na 1 papier A4',steps:'Nahraj / Zlož / Vytlač',noteCut:'ustrihni',noteCover:'obálka',noteFold:'prelož po čiarach',newZine:'Vytvoriť zine',yourZines:'Tvoje ziny',howTitle:'Ako to funguje',
how1:'Vyber formát a počet strán. Vždy tak, aby to vyšlo na papier.',how2:'Nahraj fotky. Appka ich sama rozloží po stranách.',how3:'Hýb fotkami, pridaj filtre, pasparty a texty.',how4:'Stiahni PDF, vytlač doma, prestrihni a poskladaj podľa návodu.',
installTip:'Tip: pridaj si appku na plochu (Zdieľať → Pridať na plochu). Inak môže iPhone po pár dňoch projekty zmazať.',privacy:'Fotky ostávajú v tvojom mobile. Nikam ich neposielame.',openFile:'Otvoriť zo súboru',foldGuide:'Návod na skladanie',
empty:'Sem si odložíš svoj prvý zine.',untitled:'Môj zine',print:'Tlačiť',margins:'Okraje',done:'Hotovo',
toProjects:'Späť na projekty',undo:'Späť',redo:'Znova',preview:'Náhľad',
cover:'Obálka',back:'Zadná',mini:'Mini zine',booklet:'Brožúrka A5',pages:'strán',sheets:'hárky',sheet1:'hárok',
miniDesc:'8 strán z 1 papiera. Tlač jednostranne, 1 strih a skladanie.',bookletDesc:'8 až 40 strán. Tlač obojstranne, prelož a zošij zošívačkou.',
whatZine:'Aký zine?',paper:'Papier',howMany:'Koľko strán?',pagesNote:'Jeden hárok A4 = 4 strany brožúrky, preto počet ide po štyroch.',addPhotos:'Pridaj fotky',addPhotosNote:'Vyber všetky naraz. Appka ich rozloží po stranách a potom s nimi môžeš hýbať.',pickPhotos:'Vybrať fotky',skip:'Začať bez fotiek',next:'Ďalej',
loading:'Načítavam {a} z {b}…',
addPhoto:'Fotka',addText:'Text',layout:'Rozloženie',pageBg:'Pozadie',filters:'Filtre',adjust:'Úpravy',frame:'Rám',crop:'Orez',more:'Viac',edit:'Upraviť',fontT:'Písmo',colorT:'Farba',styleT:'Štýl',
strength:'Sila',br:'Jas',ct:'Kontrast',sa:'Sýtosť',wa:'Teplota',fa:'Vyblednutie',gr:'Zrno',vi:'Vinetácia',reset:'Vynulovať',
fNone:'Žiadny',fFilm:'Film',fBwFilm:'ČB film',fGrain:'Zrno',grType:'Druh zrna',gtFine:'Jemné',gtFilm:'Film',gtCoarse:'Hrubé',fBw:'ČB',fNoir:'Noir',fXerox:'Kopírka',fFade:'Fade',fWarm:'Leto',fCold:'Zima',fSepia:'Sépia',fVivid:'Šťavnatý',fRiso:'Riso',fSunset:'Západ',
frNone:'Bez rámu',frMat:'Pasparta',frPol:'Polaroid',frFilm:'Film',thick:'Hrúbka',bottomExtra:'Spodok navyše',radius:'Zaoblenie',matColor:'Farba rámu',shadow:'Tieň',tape:'Lepiaca páska',
cropHint:'Ťahaj fotku v ráme, dvoma prstami približuj',zoom:'Priblíženie',
replace:'Vymeniť fotku',choosePhoto:'Vybrať fotku',fwd:'Dopredu',bwd:'Dozadu',rot90:'Otočiť o 90°',flipT:'Zrkadliť',fillPage:'Vyplniť stranu',fillSpread:'Cez celú dvojstranu',centerT:'Na stred strany',dup:'Kópia',del:'Zmazať',deleted:'Zmazané',
align:'Zarovnanie',tbg:'Pozadie textu',olT:'Obrys',size:'Veľkosť',lh:'Riadkovanie',ls:'Rozostup',eyedrop:'Kvapkadlo',pickHint:'Ťukni do fotky a vezmem farbu',
left:'Ľavá',right:'Pravá',both:'Obe',acrossBoth:'Cez obe',thisPage:'Strana',texture:'Textúra',txNone:'Hladký',txPaper:'Papier',txGrain:'Zrno',txSpecks:'Recykel',txDots:'Raster',
lFull:'Celá',lMat:'S okrajom',lPol:'Polaroid',lTwoV:'2 pod sebou',lTwoH:'2 vedľa',lThree:'3 fotky',lFour:'4 mriežka',lScatter:'Na stole',lSpan:'Cez dvojstranu',lSpanMat:'Dvojstrana s okrajom',
typeHere:'Píš sem',project:'Projekt',name:'Názov',pageCount:'Počet strán',saveFile:'Uložiť do súboru',saved:'Uložené',
printTitle:'Vytlačiť zine',miniSum:'1 hárok {p}, tlač jednostranne',bookSum:'{n} hárky {p}, tlač obojstranne',
tip1:'V tlači nastav Skutočná veľkosť (100 %), nie Prispôsobiť stránke.',tip2:'Obojstranne: otočiť po krátkej strane. Bez obojstrannej tlače vytlač najprv nepárne strany PDF, papiere otoč a vlož späť.',tip3:'Pár milimetrov pri okraji papiera domáca tlačiareň nevytlačí. V editore to ukazujú Okraje.',tip4:'Prvý raz si vytlač skúšobný hárok a poskladaj ho na skúšku.',
marks:'Čiara na strihanie',downloadPdf:'Stiahnuť PDF na tlač',testSheet:'Skúšobný hárok',preparing:'Pripravujem hárok {a} z {b}…',pdfReady:'PDF je hotové',download:'Stiahnuť',share:'Zdieľať',emptyPages:'Prázdne strany: {n}. Aj tak to pôjde vytlačiť.',
priceTitle:'Export na tlač',p1:'1 zine',p5:'5 zinov',p10:'10 zinov',pUnl:'Neobmedzene',perMonth:'mesačne',betaNote:'Appka je v bete, export je zatiaľ zadarmo. Platby zapneme čoskoro.',freeBeta:'Stiahnuť zadarmo (beta)',
gTitle:'Ako poskladať zine',gMini:'Mini zine z 1 papiera',gBook:'Brožúrka A5',
g1:'Vytlač na jednu stranu papiera, Skutočná veľkosť 100 %.',g2:'Prelož papier napoly pozdĺž dlhšej strany, poriadne prehni a roztvor.',g3:'Prelož ho na tri prehyby po kratšej strane (napoly a každú polovicu ešte raz). Roztvor – máš 8 políčok.',g4:'Ustrihni vyznačenú čiaru v strede. Len cez dve prostredné políčka.',g5:'Prelož papier znova po dlhšej strane a zatlač oba konce k stredu. Diera v strede sa roztvorí do kríža.',g6:'Poskladaj strany dookola tak, aby bola obálka navrchu. Uhlaď prehyby a máš zine.',
b1:'Vytlač obojstranne, otočiť po krátkej strane.',b2:'Hárky poukladaj na seba presne v poradí, ako vyšli z tlačiarne.',b3:'Celý kôpku prelož napoly a poriadne prehni.',b4:'V prehybe zošij 2 sponkami (otvorenú zošívačku daj na kartón) alebo zviaž niťou.',b5:'Hotovo. Ak hárky vytŕčajú, orež okraj nožníkom.',
delProj:'Zmazať zine?',delProjTxt:'Zmaže sa „{n}“ aj s fotkami v tejto appke. Nedá sa to vrátiť.',cancel:'Zrušiť',rename:'Premenovať',duplicate:'Duplikovať',open:'Otvoriť',
importErr:'Súbor sa nepodarilo otvoriť. Vyber súbor .zine z tejto appky.',photoErr:'Niektorú fotku sa nepodarilo načítať. Skús iný formát (JPG, PNG).',storeErr:'Nepodarilo sa uložiť. V mobile asi chýba miesto.',
removePages:'Ubrať strany zmaže obsah posledných strán. Pokračovať?',wait:'Chvíľku…',edited:'upravené',close:'Zavrieť',pageOf:'{a} / {b}',fotky:'fotky'},
en:{mark:'photo zine app',label:'For photographers / designers / students',tagline:'Your photos belong on paper.',fUp:'Upload',fCo:'Compose',fPr:'Print',mkSub:'Photo zine',spCap:'Sample spread: the skatepark under the UFO bridge, Bratislava.',stk:'Shapes',stkT:'Shape',tShape:'Text shape',shLine:'Straight',shArc:'Arc',shCircle:'Circle',shWave:'Wave',bend:'Bend',ringSize:'Circle size',fCobalt:'Cobalt',tplTitle:'Start from a template',hl1:'One sheet,',hl2:'eight pages.',sc1:'Sheet',sc2:'Cut',sc3:'Fold',sc4:'Cross',sc5:'Zine',matColorT:'Mat color',foldAria:'A sheet of paper folding into a zine. Drag sideways.',scrubAria:'Fold the sheet',refold:'Fold it',prevS:'Back',nextS:'Next step',again:'Start over',tplYear:'Year 2026',tplYearD:'Four seasons',tplSkate:'Skate jam',tplSkateD:'Event photo report',tplInvite:'Invitation',tplInviteD:'Event program',stk_sparkle:'Sparkle',stk_star:'Star',stk_burst:'Badge',stk_asterisk:'Asterisk',stk_heart:'Heart',stk_flower:'Flower',stk_bolt:'Bolt',stk_arrow:'Arrow',stk_swoosh:'Underline',stk_squiggle:'Squiggle',stk_ring:'Circle',stk_smile:'Smiley',stk_cross:'Cross',stk_dots:'Dots',t8:'pages from one sheet of paper',tApp:'A photo zine app',tBeta:'during beta, print PDF is free',h1:'A zine from your photos.',lead:'Add photos, edit them on your phone, print at home. Free.',heroNote:'Print at home on 1 sheet of paper',steps:'Upload / Compose / Print',noteCut:'cut here',noteCover:'cover',noteFold:'fold on the lines',newZine:'Create a zine',yourZines:'Your zines',howTitle:'How it works',
how1:'Pick a format and page count. It always fits the paper.',how2:'Add photos. The app spreads them across the pages.',how3:'Move photos around, add filters, frames and text.',how4:'Download the PDF, print at home, cut and fold with the guide.',
installTip:'Tip: add the app to your home screen (Share → Add to Home Screen). Otherwise iPhone may delete projects after a few days.',privacy:'Your photos stay on your phone. We never upload them.',openFile:'Open project from file',foldGuide:'Folding guide',
empty:'Your first zine goes here.',untitled:'My zine',print:'Print',margins:'Margins',done:'Done',
toProjects:'Back to projects',undo:'Undo',redo:'Redo',preview:'Preview',
cover:'Cover',back:'Back',mini:'Mini zine',booklet:'A5 booklet',pages:'pages',sheets:'sheets',sheet1:'sheet',
miniDesc:'8 pages from 1 sheet. Print one side, 1 cut and fold.',bookletDesc:'8 to 40 pages. Print both sides, fold and staple.',
whatZine:'What kind of zine?',paper:'Paper',howMany:'How many pages?',pagesNote:'One sheet = 4 booklet pages, so the count goes up by four.',addPhotos:'Add photos',addPhotosNote:'Pick them all at once. The app spreads them across the pages, then you can move them.',pickPhotos:'Choose photos',skip:'Start without photos',next:'Next',
loading:'Loading {a} of {b}…',
addPhoto:'Photo',addText:'Text',layout:'Layout',pageBg:'Background',filters:'Filters',adjust:'Adjust',frame:'Frame',crop:'Crop',more:'More',edit:'Edit',fontT:'Font',colorT:'Color',styleT:'Style',
strength:'Strength',br:'Brightness',ct:'Contrast',sa:'Saturation',wa:'Warmth',fa:'Fade',gr:'Grain',vi:'Vignette',reset:'Reset',
fNone:'None',fFilm:'Film',fBwFilm:'B&W film',fGrain:'Grain',grType:'Grain type',gtFine:'Fine',gtFilm:'Film',gtCoarse:'Coarse',fBw:'B&W',fNoir:'Noir',fXerox:'Xerox',fFade:'Fade',fWarm:'Summer',fCold:'Winter',fSepia:'Sepia',fVivid:'Vivid',fRiso:'Riso',fSunset:'Sunset',
frNone:'No frame',frMat:'Mat',frPol:'Polaroid',frFilm:'Film',thick:'Thickness',bottomExtra:'Extra bottom',radius:'Corners',matColor:'Frame color',shadow:'Shadow',tape:'Tape',
cropHint:'Drag the photo inside the frame, pinch to zoom',zoom:'Zoom',
replace:'Replace photo',choosePhoto:'Choose photo',fwd:'Forward',bwd:'Backward',rot90:'Rotate 90°',flipT:'Mirror',fillPage:'Fill page',fillSpread:'Across spread',centerT:'Center on page',dup:'Duplicate',del:'Delete',deleted:'Deleted',
align:'Align',tbg:'Text background',olT:'Outline',size:'Size',lh:'Line height',ls:'Spacing',eyedrop:'Eyedropper',pickHint:'Tap the photo to pick a color',
left:'Left',right:'Right',both:'Both',acrossBoth:'Across both',thisPage:'Page',texture:'Texture',txNone:'Smooth',txPaper:'Paper',txGrain:'Grain',txSpecks:'Recycled',txDots:'Halftone',
lFull:'Full',lMat:'With margin',lPol:'Polaroid',lTwoV:'2 stacked',lTwoH:'2 side by side',lThree:'3 photos',lFour:'4 grid',lScatter:'On the table',lSpan:'Across spread',lSpanMat:'Spread with margin',
typeHere:'Type here',project:'Project',name:'Name',pageCount:'Page count',saveFile:'Save to file',saved:'Saved',
printTitle:'Print your zine',miniSum:'1 {p} sheet, print one side',bookSum:'{n} {p} sheets, print both sides',
tip1:'In the print dialog choose Actual size (100%), not Fit to page.',tip2:'Double-sided: flip on short edge. No duplex? Print odd PDF pages first, flip the paper and feed it back.',tip3:'Home printers skip a few millimetres at the paper edge. Margins in the editor show where.',tip4:'The first time, print the test sheet and fold it as a trial.',
marks:'Cut line',downloadPdf:'Download print PDF',testSheet:'Test sheet',preparing:'Preparing sheet {a} of {b}…',pdfReady:'PDF is ready',download:'Download',share:'Share',emptyPages:'Empty pages: {n}. It will still print.',
priceTitle:'Print export',p1:'1 zine',p5:'5 zines',p10:'10 zines',pUnl:'Unlimited',perMonth:'per month',betaNote:'The app is in beta, export is free for now. Payments are coming soon.',freeBeta:'Download free (beta)',
gTitle:'How to fold your zine',gMini:'Mini zine from 1 sheet',gBook:'A5 booklet',
g1:'Print on one side of the paper, Actual size 100%.',g2:'Fold the paper in half along the long edge, crease well and unfold.',g3:'Fold it into eighths along the short edge (in half, then each half again). Unfold – you have 8 panels.',g4:'Cut the marked line in the middle. Only across the two middle panels.',g5:'Fold along the long edge again and push both ends to the middle. The slit opens into a cross.',g6:'Wrap the pages around so the cover is on top. Crease it flat – done.',
b1:'Print both sides, flip on short edge.',b2:'Stack the sheets exactly in the order they came out.',b3:'Fold the whole stack in half and crease well.',b4:'Staple twice on the fold (open stapler on cardboard) or sew with thread.',b5:'Done. If sheets stick out, trim the edge with a knife.',
delProj:'Delete zine?',delProjTxt:'“{n}” and its photos will be deleted from this app. This can’t be undone.',cancel:'Cancel',rename:'Rename',duplicate:'Duplicate',open:'Open',
importErr:'Couldn’t open the file. Choose a .zine file from this app.',photoErr:'Some photo couldn’t load. Try another format (JPG, PNG).',storeErr:'Couldn’t save. Your phone may be out of space.',
removePages:'Removing pages deletes the content of the last pages. Continue?',wait:'One moment…',edited:'edited',close:'Close',pageOf:'{a} / {b}',fotky:'photos'}
};
var LANG=(function(){try{var l=localStorage.getItem('zine_lang');if(l)return l;}catch(e){}return /^(sk|cs)/i.test(navigator.language||'sk')?'sk':'en';})();
function t(k,v){var s=(I18N[LANG]&&I18N[LANG][k])||I18N.sk[k]||k;if(v)for(var x in v)s=s.split('{'+x+'}').join(v[x]);return s;}
function themeColor(){var c=getComputedStyle(document.documentElement),m=MATS[document.documentElement.dataset.mat]||MATS.zelena;document.querySelector('meta[name=theme-color]').content=$('#editor').hidden?m[0]:m[1];}
var MATS={zelena:['#0f5a49','#0a4337','207,230,184'],modra:['#1d4a86','#143766','196,220,250'],cierna:['#2a2e2f','#1b1e1f','214,222,220']};
function nextMat(){var k=Object.keys(MATS),r=document.documentElement,i=(k.indexOf(r.dataset.mat)+1)%k.length;r.dataset.mat=k[i];try{localStorage.setItem('zine_mat',k[i]);}catch(e){}themeColor();}
function applyLang(){document.documentElement.lang=LANG;$$('[data-t]').forEach(function(n){n.textContent=t(n.getAttribute('data-t'));});
  $$('[data-ta]').forEach(function(n){n.setAttribute('aria-label',t(n.getAttribute('data-ta')));});
  themeColor();var b=$('#lang');b.textContent=LANG==='sk'?'EN':'SK';b.setAttribute('aria-label',LANG==='sk'?'Switch to English':'Prepnúť do slovenčiny');}

/* ---------- formáty ---------- */
var PAPERS={a4:{w:297,h:210,n:'A4'},letter:{w:279.4,h:215.9,n:'US Letter'}};
function pageMM(p){var P=PAPERS[p.paper];return p.format==='mini'?{w:P.w/4,h:P.h/2}:{w:P.w/2,h:P.h};}
function geom(p){var mm=pageMM(p);return {W:1000*mm.w/mm.h,H:1000,mm:mm};}
function spreadPages(p,si){var n=p.pages;if(si===0)return [1];if(si===n/2)return [n];return [2*si,2*si+1];}
function spreadLabel(p,si){var n=p.pages;if(si===0)return t('cover');if(si===n/2)return t('back');return (2*si)+'–'+(2*si+1);}
function pageToSpread(p,pg){if(pg===1)return [0,0];if(pg===p.pages)return [p.pages/2,0];return [Math.floor(pg/2),pg%2];}
function emptySpread(n){var bg=[];for(var i=0;i<n;i++)bg.push({c:'#ffffff',tx:'none'});return {bgs:bg,els:[]};}

/* ---------- fonty ---------- */
var FONTS=[['Bodoni Moda',400],['Inter Tight',600],['Instrument Serif',400],['Anton',400],['Bebas Neue',400],['Oswald',600],['Archivo Black',400],['Bungee',400],['Rubik Mono One',400],['Syne',800],['Shrikhand',400],['DM Serif Display',400],['Instrument Serif',400],['Playfair Display',700],['Fraunces',600],['Courier Prime',400],['Space Mono',400],['Caveat',600],['Sedgwick Ave',400],['Archivo',500]];
var FW={};FONTS.forEach(function(f){FW[f[0]]=f[1];});
function fontStr(e,px){return (FW[e.font]||400)+' '+px+'px "'+e.font+'"';}
var COLORS=['#111111','#ffffff','#ff5fa8','#ff3b30','#ff8a00','#ffd60a','#34c759','#0a84ff','#1d2b8f','#7a5cff','#8e8e93','#f4efe6','#c9a37a','#5a3e2b','#0f5132','#ffb3c7'];

/* ---------- filtre ---------- */
var PRESETS={none:{},film:{ct:10,sa:-12,wa:8,fa:12,gr:38,vi:16},bwfilm:{bwf:1,ct:12,gr:42,vi:12},grain:{gr:90},bw:{bw:1,ct:8},noir:{bw:1,ct:45,br:-6,gr:20,vi:35},xerox:{bw:1,ct:85,br:8,gr:30},
  fade:{fa:38,ct:-12,sa:-22},warm:{wa:28,sa:12,br:4},cold:{wa:-26,sa:-10,br:2},sepia:{sep:1,fa:12,gr:10,vi:12},vivid:{sa:38,ct:16},
  riso:{duo:['#1d2b8f','#ff9fd0'],ct:10,gr:12},cobalt:{duo:['#14205f','#f2ede2'],ct:12,gr:16},sunset:{duo:['#3a0d4d','#ffb36b'],ct:6}};
var PRESET_ORDER=[['film','fFilm'],['bwfilm','fBwFilm'],['grain','fGrain'],['none','fNone'],['bw','fBw'],['noir','fNoir'],['xerox','fXerox'],['fade','fFade'],['warm','fWarm'],['cold','fCold'],['sepia','fSepia'],['vivid','fVivid'],['cobalt','fCobalt'],['riso','fRiso'],['sunset','fSunset']];
var ADJ=[['br',-100,100],['ct',-100,100],['sa',-100,100],['wa',-100,100],['fa',0,100],['gr',0,100],['vi',0,100]];
function fParams(f){var P=PRESETS[f.p]||{},s=f.s/100;function g(k){return (P[k]||0)*s+(f[k]||0);}
  return {br:g('br'),ct:clamp(g('ct'),-100,100),sa:g('sa'),wa:g('wa'),fa:clamp(g('fa'),0,100),gr:clamp(g('gr'),0,100),vi:clamp(g('vi'),0,100),bw:(P.bw||0)*s,bwf:(P.bwf||0)*s,gt:f.gt||'film',sep:(P.sep||0)*s,duo:P.duo?{a:hex2rgb(P.duo[0]),b:hex2rgb(P.duo[1]),m:s}:null};}
function fNeutral(f){return (f.p==='none'||f.s===0)&&!f.br&&!f.ct&&!f.sa&&!f.wa&&!f.fa&&!f.gr&&!f.vi;}
function fKey(f){return [f.p,f.s,f.br,f.ct,f.sa,f.wa,f.fa,f.gr,f.vi,f.gt||'film'].join(',');}
/* ČB film: mäkké čierne, kontrast v stredných tónoch, jemne stlačené svetlá */
var BWLUT=(function(){var a=new Float32Array(256);for(var i=0;i<256;i++){var x=i/255,sm=x*x*(3-2*x),y=.035+.93*(.42*x+.58*sm);a[i]=y*255;}return a;})();
/* filmové zrno: dve vrstvy šumu (jemná + zhluky), veľkosť zŕn je pomerná k fotke, takže náhľad aj tlač vyzerajú rovnako */
function grainField(w,h,type,seed){var N=type==='fine'?1500:type==='coarse'?540:900,cell=Math.max(.75,Math.max(w,h)/N),out=new Float32Array(w*h),r=(seed>>>0)||7;
  function rnd(){r=(Math.imul(r,1664525)+1013904223)>>>0;return r/4294967296;}
  function layer(cs,wt){var gw=Math.ceil(w/cs)+2,gh=Math.ceil(h/cs)+2,c=mkCanvas(gw,gh),x=c.getContext('2d'),id=x.createImageData(gw,gh),d=id.data;
    for(var i=0;i<gw*gh;i++){var v=(rnd()+rnd()+rnd()+rnd()-2)*1.73;d[i*4]=d[i*4+1]=d[i*4+2]=clamp(128+v*42,0,255);d[i*4+3]=255;}
    x.putImageData(id,0,0);var big=mkCanvas(w,h),bx=big.getContext('2d');bx.imageSmoothingEnabled=cs>1.2;bx.imageSmoothingQuality='low';bx.drawImage(c,0,0,gw*cs,gh*cs);
    var bd=bx.getImageData(0,0,w,h).data;for(var j=0;j<w*h;j++)out[j]+=(bd[j*4]-128)/42*wt;big.width=big.height=0;}
  layer(cell,.8);layer(cell*2.4,.55);if(type==='coarse')layer(cell*5,.3);return out;}
function filterImage(src,f,size,seed){
  var sw=src.width,sh=src.height,sc=Math.min(1,size/Math.max(sw,sh)),w=Math.max(1,Math.round(sw*sc)),h=Math.max(1,Math.round(sh*sc));
  var c=mkCanvas(w,h),x=c.getContext('2d',{willReadFrequently:true});x.drawImage(src,0,0,w,h);
  var q=fParams(f);var id=x.getImageData(0,0,w,h),d=id.data;
  var brA=q.br*1.1,ctK=q.ct>=0?1+q.ct/60:1+q.ct/110,saK=1+q.sa/100,waA=q.wa*.35,fa=q.fa/100*.32,gr=q.gr/100,vi=q.vi/100*.8,bw=q.bw,bwf=q.bwf,sep=q.sep,duo=q.duo;
  var cx=w/2,cy=h/2,inv=1/(cx*cx+cy*cy),G=gr?grainField(w,h,q.gt,seed):null,gAmp=gr*(q.gt==='coarse'?46:q.gt==='fine'?30:38);
  for(var y=0,i=0;y<h;y++){var dy2=(y-cy)*(y-cy);for(var xx=0;xx<w;xx++,i+=4){
    var r=d[i],g=d[i+1],b=d[i+2],l;
    if(brA){r+=brA;g+=brA;b+=brA;}
    if(ctK!==1){r=(r-128)*ctK+128;g=(g-128)*ctK+128;b=(b-128)*ctK+128;}
    if(saK!==1){l=.299*r+.587*g+.114*b;r=l+(r-l)*saK;g=l+(g-l)*saK;b=l+(b-l)*saK;}
    if(waA){r+=waA;b-=waA;}
    if(bw){l=.299*r+.587*g+.114*b;r+=(l-r)*bw;g+=(l-g)*bw;b+=(l-b)*bw;}
    if(bwf){l=BWLUT[clamp(Math.round(.36*r+.56*g+.08*b),0,255)];r+=(l-r)*bwf;g+=(l-g)*bwf;b+=(l-b)*bwf;}
    if(sep){var sr=.393*r+.769*g+.189*b,sg=.349*r+.686*g+.168*b,sb=.272*r+.534*g+.131*b;r+=(sr-r)*sep;g+=(sg-g)*sep;b+=(sb-b)*sep;}
    if(duo){l=clamp((.299*r+.587*g+.114*b)/255,0,1);var m=duo.m;r+=(duo.a[0]+(duo.b[0]-duo.a[0])*l-r)*m;g+=(duo.a[1]+(duo.b[1]-duo.a[1])*l-g)*m;b+=(duo.a[2]+(duo.b[2]-duo.a[2])*l-b)*m;}
    if(fa){r=r*(1-fa)+fa*140;g=g*(1-fa)+fa*140;b=b*(1-fa)+fa*140;}
    if(vi){var v=1-vi*((xx-cx)*(xx-cx)+dy2)*inv;r*=v;g*=v;b*=v;}
    if(G){l=clamp((.299*r+.587*g+.114*b)/255,0,1);var n=G[xx+y*w]*gAmp*(.3+2.8*l*(1-l));r+=n;g+=n;b+=n;}
    d[i]=r;d[i+1]=g;d[i+2]=b;}}
  x.putImageData(id,0,0);return c;}

/* ---------- textúry papiera ---------- */
var TEX={};
function texCanvas(n){if(TEX[n])return TEX[n];var S=256,c=mkCanvas(S,S),x=c.getContext('2d'),id=x.createImageData(S,S),d=id.data,r=hashStr(n)||7;
  function rand(){r=(Math.imul(r,1664525)+1013904223)>>>0;return r/4294967296;}
  for(var i=0;i<S*S;i++){var a=0,v=0;
    if(n==='paper'){v=rand()<.5?0:255;a=rand()*16;}
    else if(n==='grain'){v=rand()<.5?0:255;a=rand()*42;}
    else if(n==='specks'){var q=rand();if(q<.004){v=40;a=140;}else if(q<.03){v=90;a=40;}else{v=0;a=rand()*8;}}
    else if(n==='dots'){var px=i%S,py=(i/S)|0,cx=(px%6)-3,cy=(py%6)-3;a=(cx*cx+cy*cy<4)?22:0;v=0;}
    d[i*4]=d[i*4+1]=d[i*4+2]=v;d[i*4+3]=a;}
  x.putImageData(id,0,0);TEX[n]=c;return c;}

/* ---------- IndexedDB ---------- */
var DB={db:null,
  open:function(){return new Promise(function(res,rej){var r=indexedDB.open('zinesk',1);r.onupgradeneeded=function(){var d=r.result;d.createObjectStore('projects',{keyPath:'id'});d.createObjectStore('images',{keyPath:'id'});};r.onsuccess=function(){DB.db=r.result;res();};r.onerror=function(){rej(r.error);};});},
  tx:function(s,m,fn){return new Promise(function(res,rej){var tx=DB.db.transaction(s,m),st=tx.objectStore(s),out;var q=fn(st);if(q)q.onsuccess=function(){out=q.result;};tx.oncomplete=function(){res(out);};tx.onerror=function(){rej(tx.error);};tx.onabort=function(){rej(tx.error);};});},
  get:function(s,k){return DB.tx(s,'readonly',function(st){return st.get(k);});},
  put:function(s,v){return DB.tx(s,'readwrite',function(st){return st.put(v);});},
  del:function(s,k){return DB.tx(s,'readwrite',function(st){return st.delete(k);});},
  all:function(s){return DB.tx(s,'readonly',function(st){return st.getAll();});}
};

/* ---------- fotky ---------- */
function loadImgEl(blob){return new Promise(function(res,rej){var u=URL.createObjectURL(blob),im=new Image();im.onload=function(){res(im);};im.onerror=function(){URL.revokeObjectURL(u);rej(new Error('img'));};im.src=u;});}
function toBlob(c,type,q){return new Promise(function(res){c.toBlob(res,type||'image/jpeg',q||.9);});}
async function importFile(file){
  var im=await loadImgEl(file);var w=im.naturalWidth,h=im.naturalHeight;URL.revokeObjectURL(im.src);
  async function scaled(max,q){var s=Math.min(1,max/Math.max(w,h)),c=mkCanvas(w*s,h*s);c.getContext('2d').drawImage(im,0,0,c.width,c.height);var b=await toBlob(c,'image/jpeg',q);c.width=c.height=0;return b;}
  var full=await scaled(2600,.92),prev=await scaled(1100,.86);
  var rec={id:uid(),full:full,prev:prev,ar:w/h};await DB.put('images',rec);return rec;}
var PREV=new Map(),PLOAD={};
function getPrev(id){var p=PREV.get(id);if(p){PREV.delete(id);PREV.set(id,p);return p;}
  if(!PLOAD[id]){PLOAD[id]=DB.get('images',id).then(function(r){if(!r)return;return (window.createImageBitmap?createImageBitmap(r.prev):loadImgEl(r.prev)).then(function(b){PREV.set(id,b);while(PREV.size>36){var k=PREV.keys().next().value;var o=PREV.get(k);if(o&&o.close)o.close();PREV.delete(k);}delete PLOAD[id];requestRender();thumbsDirty();});}).catch(function(){delete PLOAD[id];});}
  return null;}
var FC=new Map();
function fcGet(k){var c=FC.get(k);if(c){FC.delete(k);FC.set(k,c);}return c;}
function fcSet(k,c){FC.set(k,c);while(FC.size>40){var kk=FC.keys().next().value;FC.delete(kk);}}
function editorSrc(e,needPx){var b=getPrev(e.img);if(!b)return null;if(fNeutral(e.f))return b;
  var q=needPx<=200?192:needPx<=420?384:needPx<=820?768:1100;if(S.sliding)q=Math.min(q,384);
  var k=e.img+'|'+fKey(e.f)+'|'+q,c=fcGet(k);if(c)return c;c=filterImage(b,e.f,q,hashStr(e.img));fcSet(k,c);return c;}

/* ---------- prvky ---------- */
function newFilter(){return {p:'none',s:100,br:0,ct:0,sa:0,wa:0,fa:0,gr:0,vi:0,gt:'film'};}
function newFrame(){return {st:'none',m:.06,b:0,c:'#ffffff',sh:0,r:0,tp:0};}
function mkPhoto(x,y,w,h,img,ar){return {id:uid(),t:'photo',x:x,y:y,w:w,h:h,rot:0,img:img||null,ar:ar||1.333,crop:{z:1,ox:0,oy:0},fl:0,f:newFilter(),fr:newFrame()};}
function mkText(x,y,txt,o){var e={id:uid(),t:'text',x:x,y:y,rot:0,text:txt,font:'Bodoni Moda',size:76,color:'#111111',bgm:0,al:'center',lh:1.1,ls:0,ol:0,sd:0};if(o)for(var k in o)e[k]=o[k];return e;}
function frameGeo(e){var m=Math.min(e.w,e.h),fr=e.fr,pad=fr.st==='none'?0:fr.m*m,bot=fr.st==='none'?0:fr.b*m;
  return {m:m,pad:pad,bot:bot,ix:-e.w/2+pad,iy:-e.h/2+pad,iw:Math.max(1,e.w-2*pad),ih:Math.max(1,e.h-2*pad-bot)};}
function coverGeo(e,iw,ih){var ar=e.ar,dw=Math.max(iw,ih*ar)*e.crop.z,dh=dw/ar;return {dw:dw,dh:dh,mx:(dw-iw)/2,my:(dh-ih)/2};}

/* ---------- kreslenie ---------- */
function rr(c,x,y,w,h,r){r=Math.min(r,w/2,h/2);c.beginPath();if(r<=0){c.rect(x,y,w,h);return;}c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}
var BB=new Map(); // rozmery textov z posledného kreslenia
function lineW(c,s,lsPx){if(!lsPx)return c.measureText(s).width;var ch=Array.from(s),w=0;for(var i=0;i<ch.length;i++)w+=c.measureText(ch[i]).width;return w+lsPx*Math.max(0,ch.length-1);}
function fillLine(c,s,x,y,lsPx,stroke){if(!lsPx){stroke?c.strokeText(s,x,y):c.fillText(s,x,y);return;}var ch=Array.from(s);for(var i=0;i<ch.length;i++){stroke?c.strokeText(ch[i],x,y):c.fillText(ch[i],x,y);x+=c.measureText(ch[i]).width+lsPx;}}
function textLayout(c,e){c.font=fontStr(e,e.size);var lines=(e.text||' ').split('\n'),ls=e.ls*e.size,ws=lines.map(function(l){return lineW(c,l,ls);});
  var mw=Math.max.apply(null,ws.concat([e.size*.3])),L=e.size*e.lh,padX=e.bgm?e.size*.3:e.size*.08;
  return {lines:lines,ws:ws,mw:mw,L:L,ls:ls,padX:padX,w:mw+padX*2,h:L*lines.length+e.size*.2};}
function drawText(c,e,rc){
  if(!fontReady(e)){/* nakreslí sa po načítaní písma */}
  c.save();c.translate(e.x,e.y);c.rotate(e.rot*Math.PI/180);
  if(isCurved(e)){drawCurved(c,e,rc);c.restore();return;}
  var Lo=textLayout(c,e);BB.set(e.id,{w:Lo.w,h:Lo.h});
  c.textBaseline='middle';c.textAlign='left';
  var tc=e.bgm?ink(e.color):e.color,top=-Lo.L*Lo.lines.length/2;
  function lx(i){return e.al==='left'?-Lo.mw/2:e.al==='right'?Lo.mw/2-Lo.ws[i]:-Lo.ws[i]/2;}
  if(e.bgm){c.fillStyle=e.bgm===2?rgba(e.color,.6):e.color;
    for(var i=0;i<Lo.lines.length;i++){if(!Lo.lines[i].trim())continue;var y0=top+i*Lo.L-e.size*.02;rr(c,lx(i)-Lo.padX,y0,Lo.ws[i]+Lo.padX*2,Lo.L+e.size*.06,e.size*.22);c.fill();}}
  if(e.sd){c.shadowColor='rgba(0,0,0,.55)';c.shadowBlur=e.size*.18*rc.unitPx;c.shadowOffsetY=e.size*.05*rc.unitPx;}
  if(e.ol){c.lineJoin='round';c.lineWidth=e.size*.12;c.strokeStyle=ink(tc);for(i=0;i<Lo.lines.length;i++)fillLine(c,Lo.lines[i],lx(i),top+(i+.5)*Lo.L,Lo.ls,true);c.shadowColor='transparent';}
  c.fillStyle=tc;for(i=0;i<Lo.lines.length;i++)fillLine(c,Lo.lines[i],lx(i),top+(i+.5)*Lo.L,Lo.ls,false);
  c.restore();}
/* ---------- tvary textu (oblúk, kruh, vlna) ---------- */
function isCurved(e){return e.t==='text'&&e.sh&&e.sh!=='line';}
function curveGeo(c,e){c.font=fontStr(e,e.size);var txt=(e.text||' ').replace(/\s*\n\s*/g,' '),ch=Array.from(txt),ls=(e.ls||0)*e.size,s=e.size;
  var ws=ch.map(function(x){return c.measureText(x).width+ls;}),tot=ws.reduce(function(a,b){return a+b;},0)||1,G={ch:ch,ws:ws,tot:tot,ls:ls},cv=e.cv==null?40:e.cv;
  if(e.sh==='circle'){G.R=Math.max(tot/(2*Math.PI)*(1+Math.max(0,cv)/100),s*.6);G.w=G.h=2*G.R+s*(e.bgm?1.9:1.2);}
  else if(e.sh==='arc'){var th=clamp(Math.abs(cv),4,100)/100*Math.PI*1.8,half=th/2;G.R=tot/th;G.half=half;G.dir=cv<0?-1:1;
    G.w=(half>=Math.PI/2?2*G.R:2*G.R*Math.sin(half))+s*1.1;G.h=G.R*(1-Math.cos(half))+s*1.2;G.cy=G.R*(1+Math.cos(half))/2;}
  else{G.A=s*cv/100*.7;G.L=s*8;G.w=tot+s*.4;G.h=2*Math.abs(G.A)+s*1.2;}
  return G;}
function drawCurved(c,e,rc){var G=curveGeo(c,e),s=e.size,tc=e.bgm&&e.sh==='circle'?ink(e.color):e.color;BB.set(e.id,{w:G.w,h:G.h});
  c.textAlign='center';c.textBaseline='middle';
  if(e.bgm&&e.sh==='circle'){c.fillStyle=e.bgm===2?rgba(e.color,.6):e.color;c.beginPath();c.arc(0,0,G.R+s*.9,0,Math.PI*2);c.fill();}
  var acc=0,pos=[];
  for(var i=0;i<G.ch.length;i++){var w=G.ws[i],m=acc+(w-G.ls)/2,x,y,r;
    if(e.sh==='circle'){var a=-Math.PI/2-G.tot/G.R/2+m/G.R;x=G.R*Math.cos(a);y=G.R*Math.sin(a);r=a+Math.PI/2;}
    else if(e.sh==='arc'){if(G.dir>0){a=-Math.PI/2-G.half+m/G.R;x=G.R*Math.cos(a);y=G.cy+G.R*Math.sin(a);r=a+Math.PI/2;}
      else{a=Math.PI/2+G.half-m/G.R;x=G.R*Math.cos(a);y=-G.cy+G.R*Math.sin(a);r=a-Math.PI/2;}}
    else{x=-G.tot/2+m;var k=2*Math.PI/G.L;y=G.A*Math.sin(k*x);r=Math.atan(G.A*k*Math.cos(k*x));}
    pos.push([x,y,r]);acc+=w;}
  function each(fn){for(var j=0;j<G.ch.length;j++){if(!G.ch[j].trim())continue;c.save();c.translate(pos[j][0],pos[j][1]);c.rotate(pos[j][2]);fn(G.ch[j]);c.restore();}}
  if(e.sd){c.shadowColor='rgba(0,0,0,.55)';c.shadowBlur=s*.18*rc.unitPx;c.shadowOffsetY=s*.05*rc.unitPx;}
  if(e.ol){c.lineJoin='round';c.lineWidth=s*.12;c.strokeStyle=ink(tc);each(function(ch){c.strokeText(ch,0,0);});c.shadowColor='transparent';}
  c.fillStyle=tc;each(function(ch){c.fillText(ch,0,0);});}

/* ---------- prvky: hviezdičky, šípky, čiarky ---------- */
function starPath(n,R,r){var d='';for(var i=0;i<n*2;i++){var a=-Math.PI/2+i*Math.PI/n,q=i%2?r:R;d+=(i?'L':'M')+(50+q*Math.cos(a)).toFixed(1)+' '+(50+q*Math.sin(a)).toFixed(1);}return d+'Z';}
function circPath(cx_,cy_,r){return 'M'+(cx_+r)+' '+cy_+'A'+r+' '+r+' 0 1 0 '+(cx_-r)+' '+cy_+'A'+r+' '+r+' 0 1 0 '+(cx_+r)+' '+cy_+'Z';}
var STK=(function(){var fl='';for(var i=0;i<6;i++){var a=i*Math.PI/3-Math.PI/2;fl+=circPath(50+27*Math.cos(a),50+27*Math.sin(a),20);}fl+=circPath(50,50,20);
  return {sparkle:[['f','M50 2C54 34 66 46 98 50C66 54 54 66 50 98C46 66 34 54 2 50C34 46 46 34 50 2Z']],
  star:[['f',starPath(5,48,21)]],burst:[['f',starPath(16,49,39)]],asterisk:[['s','M50 10V90M15.4 30L84.6 70M84.6 30L15.4 70',13]],
  heart:[['f','M50 90C22 70 4 52 4 32C4 16 16 6 29 6C39 6 46 12 50 20C54 12 61 6 71 6C84 6 96 16 96 32C96 52 78 70 50 90Z']],
  flower:[['f',fl]],bolt:[['f','M60 2L16 58H46L38 98L84 38H54Z']],
  arrow:[['s','M8 66C30 42 56 34 86 42',7],['s','M70 26L88 42L70 58',7]],swoosh:[['s','M6 64C34 44 68 42 94 52',9]],
  squiggle:[['s','M6 50Q15 30 24 50T42 50T60 50T78 50T96 50',7]],ring:[['s','M82 24C68 8 26 10 12 36C0 60 20 88 52 88C84 88 98 60 88 36C84 26 72 18 58 16',5]],
  smile:[['s',circPath(50,50,44),6],['f',circPath(36,40,6)+circPath(64,40,6)],['s','M30 60C38 74 62 74 70 60',6]],
  cross:[['s','M22 22L78 78M78 22L22 78',10]],dots:[['f',circPath(20,50,11)+circPath(50,50,11)+circPath(80,50,11)]]};})();
var STK_ORDER=['sparkle','star','burst','asterisk','heart','flower','bolt','arrow','swoosh','squiggle','ring','smile','cross','dots'];
var P2D={};
function drawStk(c,e){var parts=STK[e.k]||STK.sparkle,k=e.size/100;c.save();c.translate(e.x,e.y);c.rotate(e.rot*Math.PI/180);if(e.fl)c.scale(-1,1);c.scale(k,k);c.translate(-50,-50);
  c.fillStyle=c.strokeStyle=e.color;c.lineCap='round';c.lineJoin='round';
  parts.forEach(function(pt){var key=pt[1];var P=P2D[key]||(P2D[key]=new Path2D(key));if(pt[0]==='f')c.fill(P);else{c.lineWidth=pt[2];c.stroke(P);}});c.restore();}
function stkSvg(k){return '<svg viewBox="-4 -4 108 108" aria-hidden="true">'+STK[k].map(function(pt){return pt[0]==='f'?'<path d="'+pt[1]+'" fill="currentColor"/>':'<path d="'+pt[1]+'" fill="none" stroke="currentColor" stroke-width="'+pt[2]+'" stroke-linecap="round" stroke-linejoin="round"/>';}).join('')+'</svg>';}
function mkStk(x,y,k,size,color,rot){return {id:uid(),t:'stk',x:x,y:y,rot:rot||0,k:k,size:size||140,color:color||'#111111',fl:0};}
function stkGrid(cur,on){return el('div',{class:'stk-grid'},STK_ORDER.map(function(k){return el('button',{class:'stk-b',type:'button','aria-label':t('stk_'+k),'aria-pressed':String(cur===k),html:stkSvg(k),onclick:function(){on(k);}});}));}
function popIn(ids){if(!reduceMotion)S.pop={ids:ids,t:performance.now()};}
function addStk(k){var g=geom(S.p),pi=freePage(),bg=S.p.spreads[S.si].bgs[pi].c,e=mkStk(pi*g.W+g.W/2,g.H/2,k,Math.round(g.W*.24),ink(bg)==='#ffffff'?'#f5f1e8':'#111111');
  S.p.spreads[S.si].els.push(e);S.sel=e.id;popIn([e.id]);closeSheet();commit();renderDock();requestRender();}

/* ---------- šablóny ---------- */
function L2(sk,en){return LANG==='sk'?sk:en;}
var IVORY='#f5f1e8',COBALT='#1f3fc4',INK='#111111';
var TPLS={
skate:{name:function(){return 'Skate jam';},img:['skate','ufo','park'],build:function(A){var bw={f:'bwfilm'};
  // obálka
  A.ph(1,0,0,1,1,'skate',{f:'bwfilm',crop:{z:1.05,ox:-.2,oy:0}});
  A.tx(1,.5,.23,'SKATE\nJAM',{font:'Anton',size:176,color:IVORY,lh:.9,ls:.01});
  A.st(1,.13,.09,'sparkle',70,IVORY,0);A.st(1,.88,.31,'sparkle',46,IVORY,0);
  A.tx(1,.74,.8,L2('• POD UFOM • BRATISLAVA • LETO 2026 ','• UNDER THE UFO • BRATISLAVA • SUMMER 2026 '),{font:'Inter Tight',size:21,color:COBALT,sh:'circle',cv:0,bgm:1,ls:.08});
  A.st(1,.74,.8,'star',58,IVORY,0);
  A.tx(1,.06,.955,'No. 01',{font:'Inter Tight',size:24,color:IVORY,al:'left',ax:'l',ls:.06,sd:1});
  // 2–3
  A.bg(2,IVORY,'paper');
  A.tx(2,.1,.2,L2('Leto pod\nmostom.','Summer\nunder the\nbridge.'),{font:'Bodoni Moda',size:112,color:INK,al:'left',ax:'l',lh:1.02});
  A.st(2,.36,.37,'swoosh',230,COBALT,-4);
  A.tx(2,.1,.56,L2('Jeden deň, dvadsať\nskejterov a betón\npod UFOm. Toto je\nnáš fotoreport.','One day, twenty\nskaters and the\nconcrete under the\nUFO. Our photo report.'),{font:'Inter Tight',size:33,color:INK,al:'left',ax:'l',lh:1.35});
  A.st(2,.8,.86,'arrow',150,INK,8);
  A.ph(3,0,0,1,1,'ufo',bw);
  A.tx(3,.5,.94,L2('Most SNP, 18:40','SNP bridge, 6:40 pm'),{font:'Inter Tight',size:22,color:IVORY,ls:.06,sd:1});
  // 4–5 cez dvojstranu
  A.span(4,'park',{f:'bwfilm'});
  A.tx(4,1,.86,L2('session · session · session · session · ','session · session · session · session · '),{font:'Anton',size:64,color:IVORY,sh:'wave',cv:40,ls:.02,sd:1,pxw:true});
  // 6–7
  A.bg(6,INK,'grain');
  A.ph(6,.1,.06,.62,.4,'skate',{f:'bwfilm',rot:-6,crop:{z:1.35,ox:-.45,oy:-.25},fr:{st:'polaroid',m:.055,b:.17,c:'#fbfbf8',sh:1,tp:1}});
  A.ph(6,.3,.42,.6,.36,'ufo',{f:'bwfilm',rot:5,crop:{z:1.7,ox:.75,oy:-.85},fr:{st:'polaroid',m:.055,b:.17,c:'#fbfbf8',sh:1,tp:1}});
  A.tx(6,.3,.88,L2('best trick?','best trick?'),{font:'Caveat',size:64,color:IVORY,rot:-4});
  A.st(6,.66,.88,'arrow',110,IVORY,-30);
  A.bg(7,COBALT,'grain');
  A.tx(7,.12,.13,L2('Výsledky','Results'),{font:'Bodoni Moda',size:96,color:IVORY,al:'left',ax:'l'});
  A.tx(7,.12,.45,L2('1. Meno Priezvisko\n2. Meno Priezvisko\n3. Meno Priezvisko\n\nBest trick\nMeno Priezvisko','1. First Last\n2. First Last\n3. First Last\n\nBest trick\nFirst Last'),{font:'Inter Tight',size:34,color:IVORY,al:'left',ax:'l',lh:1.6});
  A.st(7,.86,.3,'star',64,IVORY,12);A.st(7,.78,.86,'smile',120,IVORY,-8);
  // zadná strana
  A.bg(8,IVORY,'paper');
  A.tx(8,.5,.45,L2('ĎAKUJEME • VIDÍME SA NABUDÚCE • ','THANK YOU • SEE YOU NEXT TIME • '),{font:'Inter Tight',size:40,color:COBALT,sh:'circle',cv:25,ls:.06});
  A.st(8,.5,.45,'sparkle',120,INK,0);
  A.tx(8,.5,.92,L2('Vytvorené na zine.sk','Made with zine.sk'),{font:'Inter Tight',size:22,color:'#6b6558',ls:.04});}},
invite:{name:function(){return L2('Pozvánka','Invitation');},img:['ufo','skate','park'],build:function(A){var co={f:'cobalt'};
  // obálka
  A.bg(1,COBALT,'grain');
  A.tx(1,.5,.12,L2('pozývame ťa na','you are invited to'),{font:'Bodoni Moda',size:50,color:IVORY,sh:'arc',cv:22});
  A.tx(1,.08,.43,L2('SOBOTA\n14/06','SATURDAY\n14/06'),{font:'Anton',size:L2(186,150),color:IVORY,al:'left',ax:'l',lh:.92});
  A.st(1,.7,.75,'burst',300,IVORY,-10);
  A.tx(1,.7,.75,L2('VSTUP\nZADARMO','FREE\nENTRY'),{font:'Anton',size:46,color:COBALT,rot:-10,lh:1});
  A.tx(1,.08,.95,L2('Pod UFOm, Bratislava','Under the UFO, Bratislava'),{font:'Inter Tight',size:24,color:IVORY,al:'left',ax:'l',ls:.04});
  // 2–3
  A.bg(2,IVORY,'paper');
  A.tx(2,.1,.13,L2('Čo sa\nbude diať','What’s\nhappening'),{font:'Bodoni Moda',size:92,color:COBALT,al:'left',ax:'l',lh:1});
  A.st(2,.84,.1,'asterisk',90,COBALT,0);
  A.tx(2,.1,.6,L2('14:00   Otvorenie\n15:00   Game of skate\n17:00   Best trick\n19:00   DJ set\n21:00   Afterka','2 pm     Doors open\n3 pm     Game of skate\n5 pm     Best trick\n7 pm     DJ set\n9 pm     Afterparty'),{font:'Inter Tight',size:32,color:INK,al:'left',ax:'l',lh:1.9});
  A.ph(3,0,0,1,1,'ufo',co);
  A.tx(3,.72,.82,L2('• PRÍĎ • PRÍĎ • PRÍĎ ','• COME • COME • COME '),{font:'Anton',size:42,color:COBALT,sh:'circle',cv:0,bgm:1,ls:.08});
  A.st(3,.72,.82,'heart',70,IVORY,0);
  // 4–5
  A.bg(4,COBALT,'grain');
  A.tx(4,.1,.2,L2('Zober\ndosku.','Bring\nyour\nboard.'),{font:'Bodoni Moda',size:120,color:IVORY,al:'left',ax:'l',lh:1});
  A.tx(4,.1,.62,L2('Aj kamarátov.\nAj keď nejazdia.','And your friends.\nEven if they\ndon’t skate.'),{font:'Inter Tight',size:32,color:IVORY,al:'left',ax:'l',lh:1.35});
  A.st(4,.78,.86,'bolt',120,IVORY,8);
  A.ph(5,0,0,1,1,'skate',{f:'cobalt',crop:{z:1.05,ox:-.2,oy:0}});
  // 6–7
  A.bg(6,IVORY,'paper');
  A.tx(6,.12,.16,L2('Kde?','Where?'),{font:'Bodoni Moda',size:130,color:COBALT,al:'left',ax:'l'});
  A.st(6,L2(.34,.43),.17,'ring',L2(380,450),COBALT,-4);
  A.tx(6,.12,.44,L2('Skatepark Pod UFOm\nPod Mostom SNP\nBratislava','Skatepark under the UFO\nbelow SNP bridge\nBratislava'),{font:'Inter Tight',size:31,color:INK,al:'left',ax:'l',lh:1.45});
  A.tx(6,.5,.83,L2('vidíme sa · vidíme sa · vidíme sa · ','see you · see you · see you · '),{font:'Anton',size:44,color:COBALT,sh:'wave',cv:45,ls:.02});
  A.bg(7,IVORY,'paper');
  A.ph(7,.12,.12,.76,.56,'park',{f:'cobalt',rot:4,crop:{z:1.3,ox:0,oy:0},fr:{st:'polaroid',m:.055,b:.17,c:'#fbfbf8',sh:1,tp:1}});
  A.tx(7,.48,.82,L2('tu sa stretneme','meet us here'),{font:'Caveat',size:62,color:COBALT,rot:-5});
  A.st(7,.2,.86,'arrow',120,COBALT,-150);
  // zadná strana
  A.bg(8,COBALT,'grain');
  A.tx(8,.5,.45,L2('VYTLAČ • ZLOŽ • ROZDAJ • ','PRINT • FOLD • HAND OUT • '),{font:'Anton',size:54,color:IVORY,sh:'circle',cv:25,ls:.08});
  A.st(8,.5,.45,'heart',110,IVORY,0);
  A.tx(8,.5,.92,L2('Vytvorené na zine.sk','Made with zine.sk'),{font:'Inter Tight',size:22,color:IVORY,ls:.04});}},
year:{name:function(){return L2('Rok 2026','Year 2026');},img:[],build:function(A){var O='#ff6b1a',K='#10201b',B='Archivo Black',po={rot:-3,fr:{st:'polaroid',m:.055,b:.17,c:'#fbfbf8',sh:1,tp:1}};
  A.bg(1,O,'grain');
  A.tx(1,.5,.09,L2('čo sa tento rok podarilo','what went right this year'),{font:'Archivo',size:38,color:K});
  A.tx(1,.5,.5,'20\n26',{font:B,size:470,color:K,lh:.78,ls:-.05});
  A.tx(1,.5,.93,L2('Tvoje meno','Your name'),{font:'Archivo',size:38,color:K});
  A.bg(2,'#dbe6ec','paper');A.tx(2,.08,.12,L2('Zima','Winter'),{font:B,size:130,color:K,al:'left',ax:'l',ls:-.04});A.ph(2,.08,.24,.84,.68,null);
  A.bg(3,'#cfe6b8','paper');A.ph(3,.08,.08,.84,.44,null);A.ph(3,.08,.545,.41,.21,null);A.ph(3,.51,.545,.41,.21,null);A.tx(3,.08,.87,L2('Jar','Spring'),{font:B,size:130,color:K,al:'left',ax:'l',ls:-.04});
  A.bg(4,O,'grain');A.tx(4,.08,.12,L2('Leto','Summer'),{font:B,size:130,color:K,al:'left',ax:'l',ls:-.04});A.ph(4,.12,.26,.6,.38,null,po);A.ph(4,.32,.54,.58,.37,null,{rot:5,fr:po.fr});A.st(4,.82,.27,'sparkle',120,K,0);
  A.ph(5,0,0,1,1,null);
  A.bg(6,'#5c2418','grain');A.ph(6,.08,.08,.84,.62,null);A.tx(6,.08,.84,L2('Jeseň','Autumn'),{font:B,size:L2(130,112),color:IVORY,al:'left',ax:'l',ls:-.04});
  A.bg(7,'#fbfbf8','paper');A.tx(7,.08,.12,L2('Naj roka','Best of'),{font:B,size:L2(96,104),color:K,al:'left',ax:'l',ls:-.04});
  A.tx(7,.08,.54,L2('Výlet\n____________________________\nJedlo\n____________________________\nPesnička\n____________________________\nČlovek\n____________________________','Trip\n____________________________\nMeal\n____________________________\nSong\n____________________________\nPerson\n____________________________'),{font:'Archivo',size:42,color:K,al:'left',ax:'l',lh:1.6});A.st(7,.84,.92,'heart',80,O,8);
  A.bg(8,'#0f5a49','grain');A.tx(8,.5,.45,L2('ĎAKUJEM • IDEME ĎALEJ • ','THANK YOU • ON TO THE NEXT • '),{font:B,size:44,color:IVORY,sh:'circle',cv:22,ls:.04});A.st(8,.5,.45,'smile',130,O,0);
  A.tx(8,.5,.92,L2('Vytvorené na zine.sk','Made with zine.sk'),{font:'Archivo',size:24,color:IVORY});}}

};
async function fromTemplate(key,from){var T=TPLS[key];if(!T)return;var m=progressModal(t('loading',{a:1,b:T.img.length})),R={};
  try{for(var i=0;i<T.img.length;i++){m.set(t('loading',{a:i+1,b:T.img.length}),i/T.img.length);var n=T.img[i];if(R[n])continue;var b=await (await fetch('foto/'+n+'.webp')).blob();R[n]=await importFile(b);}}
  catch(er){m.close();toast(t('photoErr'));return;}
  var paper=/^en-US/i.test(navigator.language||'')?'letter':'a4',p=newProject('mini',paper,8),g=geom(p),W=g.W,H=g.H,anch=[];p.name=T.name();
  function at(pg){return pageToSpread(p,pg);}
  var A={bg:function(pg,c,tx){var s=at(pg);p.spreads[s[0]].bgs[s[1]]={c:c,tx:tx||'none'};},
    ph:function(pg,fx,fy,fw,fh,n,o){o=o||{};var s=at(pg),r=R[n]||{},e=mkPhoto(s[1]*W+(fx+fw/2)*W,(fy+fh/2)*H,fw*W,fh*H,r.id,r.ar);if(o.rot)e.rot=o.rot;if(o.f)e.f.p=o.f;if(o.crop)e.crop=o.crop;if(o.fr)for(var k in o.fr)e.fr[k]=o.fr[k];p.spreads[s[0]].els.push(e);return e;},
    span:function(pg,n,o){o=o||{};var s=at(pg),r=R[n],e=mkPhoto(W,H/2,2*W,H,r.id,r.ar);if(o.f)e.f.p=o.f;p.spreads[s[0]].els.push(e);},
    tx:function(pg,fx,fy,txt,o){var s=at(pg),q={};for(var k in o)if(k!=='ax'&&k!=='pxw')q[k]=o[k];var e=mkText(s[1]*W+fx*W,fy*H,txt,q);if(o.rot)e.rot=o.rot;p.spreads[s[0]].els.push(e);if(o.ax)anch.push([e,o.ax,s[1]*W+fx*W]);},
    st:function(pg,fx,fy,k,size,color,rot){var s=at(pg);p.spreads[s[0]].els.push(mkStk(s[1]*W+fx*W,fy*H,k,size,color,rot));}};
  T.build(A);m.set(t('wait'),.95);await loadFontsFor(p);
  var mc=mkCanvas(10,10).getContext('2d');anch.forEach(function(a){var L=textLayout(mc,a[0]);a[0].x=a[1]==='l'?a[2]+L.w/2:a[2]-L.w/2;});
  await DB.put('projects',p);m.close();openProject(p,from);saveSoon();}

function drawPhoto(c,e,rc){
  if(!e.img&&!rc.editor&&!rc.slots)return;
  var G=frameGeo(e),fr=e.fr,rad=fr.r*G.m*.5,x0=-e.w/2,y0=-e.h/2;
  c.save();c.translate(e.x,e.y);c.rotate(e.rot*Math.PI/180);
  if(fr.sh){c.save();c.shadowColor='rgba(0,0,0,.38)';c.shadowBlur=G.m*.06*rc.unitPx;c.shadowOffsetY=G.m*.022*rc.unitPx;c.fillStyle=fr.st==='none'?'#777':fr.c;rr(c,x0,y0,e.w,e.h,rad);c.fill();c.restore();}
  if(fr.st!=='none'){c.fillStyle=fr.c;rr(c,x0,y0,e.w,e.h,rad);c.fill();}
  if(fr.st==='film'){var k=G.m*.018;c.fillStyle='#0b0b0b';c.fillRect(G.ix-k,G.iy-k,G.iw+2*k,G.ih+2*k);}
  c.save();if(fr.st==='none')rr(c,G.ix,G.iy,G.iw,G.ih,rad);else{c.beginPath();c.rect(G.ix,G.iy,G.iw,G.ih);}c.clip();
  if(e.img){var CG=coverGeo(e,G.iw,G.ih),need=Math.max(CG.dw,CG.dh)*rc.unitPx,src=rc.src(e,need);
    var cx=G.ix+G.iw/2+e.crop.ox*CG.mx,cy=G.iy+G.ih/2+e.crop.oy*CG.my;
    if(src){c.translate(cx,cy);if(e.fl)c.scale(-1,1);c.drawImage(src,-CG.dw/2,-CG.dh/2,CG.dw,CG.dh);}
    else{c.fillStyle='#d6d6d3';c.fillRect(G.ix,G.iy,G.iw,G.ih);}}
  else{c.fillStyle='rgba(120,120,128,.18)';c.fillRect(G.ix,G.iy,G.iw,G.ih);c.strokeStyle='rgba(90,90,98,.55)';c.lineWidth=2/rc.unitPx*(window.devicePixelRatio||1);c.setLineDash([8/rc.unitPx*2,6/rc.unitPx*2]);c.strokeRect(G.ix,G.iy,G.iw,G.ih);c.setLineDash([]);
    var s=Math.min(G.iw,G.ih)*.18;c.strokeStyle='rgba(80,80,88,.8)';c.lineWidth=s*.12;c.beginPath();c.moveTo(-s/2+G.ix+G.iw/2,G.iy+G.ih/2);c.lineTo(s/2+G.ix+G.iw/2,G.iy+G.ih/2);c.moveTo(G.ix+G.iw/2,G.iy+G.ih/2-s/2);c.lineTo(G.ix+G.iw/2,G.iy+G.ih/2+s/2);c.stroke();}
  c.restore();
  if(fr.tp){c.fillStyle='rgba(236,229,206,.8)';var tw=G.m*.34,th=G.m*.1;[[x0+G.m*.06,y0+G.m*.02,-38],[x0+e.w-G.m*.06,y0+G.m*.02,38]].forEach(function(q){c.save();c.translate(q[0],q[1]);c.rotate(q[2]*Math.PI/180);c.fillRect(-tw/2,-th/2,tw,th);c.restore();});}
  c.restore();}
function drawSpread(c,p,si,rc){
  var g=geom(p),sp=p.spreads[si],n=sp.bgs.length,W=g.W*n;
  c.save();c.beginPath();c.rect(0,0,W,g.H);c.clip();
  for(var i=0;i<n;i++){var bg=sp.bgs[i];c.fillStyle=bg.c;c.fillRect(i*g.W,0,g.W,g.H);
    if(bg.tx&&bg.tx!=='none'){var pat=c.createPattern(texCanvas(bg.tx),'repeat');var k=.22*1000/g.mm.h;try{pat.setTransform(new DOMMatrix().scale(k));}catch(er){}c.fillStyle=pat;c.fillRect(i*g.W,0,g.W,g.H);}}
  sp.els.forEach(function(e){var P=rc.editor&&S.pop&&S.pop.ids.indexOf(e.id)>=0?S.pop:null;if(P){var q=(performance.now()-P.t)/360;if(q>=1){S.pop=null;P=null;}else{var z=1+.22*Math.pow(1-q,3);c.save();c.globalAlpha=Math.min(1,q*4);c.translate(e.x,e.y);c.scale(z,z);c.translate(-e.x,-e.y);setTimeout(requestRender,0);}}
    if(e.t==='photo')drawPhoto(c,e,rc);else if(e.t==='stk')drawStk(c,e);else drawText(c,e,rc);if(P)c.restore();});
  c.restore();}

/* písma pre canvas */
var FONT_OK={};
function fontReady(e){var k=e.font;if(FONT_OK[k])return true;var fs=fontStr(e,40);
  if(document.fonts&&document.fonts.check(fs)){FONT_OK[k]=1;return true;}
  if(document.fonts&&!FONT_OK['l'+k]){FONT_OK['l'+k]=1;document.fonts.load(fs,'AÁčšžľ').then(function(){FONT_OK[k]=1;requestRender();thumbsDirty();});}
  return false;}
function loadFontsFor(p){if(!document.fonts)return Promise.resolve();var set={};p.spreads.forEach(function(s){s.els.forEach(function(e){if(e.t==='text')set[e.font]=e;});});
  return Promise.all(Object.keys(set).map(function(k){return document.fonts.load(fontStr(set[k],40),'AÁčšžľ').catch(function(){});}));}

/* ---------- stav ---------- */
var S={p:null,si:0,sel:null,crop:false,sheet:null,ptrs:new Map(),g:null,view:{z:1,px:0,py:0},k:1,ox:0,oy:0,guides:[],showGuides:true,sliding:false,pick:false,hist:[],hi:-1,lastTap:null,pageTab:0};
var cv,cx,dpr=1;

/* ---------- uloženie + história ---------- */
var saveSoon=deb(function(){saveNow();},500);
function saveNow(){if(!S.p)return;S.p.updated=Date.now();return makeThumb(S.p).then(function(th){S.p.thumb=th;return DB.put('projects',JSON.parse(JSON.stringify(S.p)));}).catch(function(){toast(t('storeErr'));});}
function snapshot(){return JSON.stringify(S.p.spreads);}
function commit(){S.hist=S.hist.slice(0,S.hi+1);S.hist.push(snapshot());if(S.hist.length>60)S.hist.shift();S.hi=S.hist.length-1;updUndo();saveSoon();thumbsDirty(S.si);}
function updUndo(){$('#eUndo').disabled=S.hi<=0;$('#eRedo').disabled=S.hi>=S.hist.length-1;}
function restore(i){S.hi=i;S.p.spreads=JSON.parse(S.hist[i]);if(S.si>=S.p.spreads.length)S.si=S.p.spreads.length-1;S.sel=null;S.crop=false;closeSheet();renderDock();requestRender();updUndo();saveSoon();thumbsDirty();}
function findEl(id){var sp=S.p.spreads[S.si];for(var i=0;i<sp.els.length;i++)if(sp.els[i].id===id)return sp.els[i];return null;}
function selEl(){return S.sel?findEl(S.sel):null;}

/* ---------- render editora ---------- */
var rq=0;function requestRender(){if(rq||!S.p)return;rq=requestAnimationFrame(function(){rq=0;draw();});}
function layout(){var st=$('#stage'),r=st.getBoundingClientRect();dpr=Math.min(3,window.devicePixelRatio||1);
  cv.width=Math.round(r.width*dpr);cv.height=Math.round(r.height*dpr);S.cw=r.width;S.ch=r.height;requestRender();}
function fit(){var g=geom(S.p),n=S.p.spreads[S.si].bgs.length,W=g.W*n,pad=28;
  var fs=Math.min((S.cw-pad*2)/W,(S.ch-pad*2)/g.H);S.fs=fs;S.k=fs*S.view.z;
  S.ox=S.cw/2-W*S.k/2+S.view.px;S.oy=S.ch/2-g.H*S.k/2+S.view.py;matGrid(g);return {W:W,H:g.H,g:g,n:n};}
/* mriežka podložky v skutočných centimetroch strany */
function matGrid(g){var cm=10000/g.mm.h*S.k,st=$('#stage').style;st.backgroundSize=[5,5,1,1].map(function(m){return cm*m+'px '+cm*m+'px';}).join(',');st.backgroundPosition=S.ox+'px '+S.oy+'px';}
function rulers(c,F){var mm=1000/F.g.mm.h,col=(MATS[document.documentElement.dataset.mat]||MATS.zelena)[2],u=1/S.k;c.fillStyle='rgba('+col+',.85)';c.font='500 '+9.5*u+'px "Zine UI",Archivo,sans-serif';c.textBaseline='alphabetic';
  var i,l,n=Math.round(F.n*F.g.mm.w);c.textAlign='left';for(i=0;i<=n;i++){l=i%10===0?11:i%5===0?7:4;c.fillRect(i*mm,-(l+4)*u,u*.9,l*u);if(i%10===0&&i<n-3)c.fillText(String(i/10),i*mm+3*u,-8.5*u);}
  n=Math.round(F.g.mm.h);for(i=0;i<=n;i++){l=i%10===0?11:i%5===0?7:4;c.fillRect(-(l+4)*u,i*mm,l*u,u*.9);if(i%10===0&&i>0&&i<n-2){c.save();c.translate(-8.5*u,i*mm+3*u);c.rotate(Math.PI/2);c.fillText(String(i/10),0,0);c.restore();}}}
function draw(){if(!S.p||$('#editor').hidden)return;var F=fit(),c=cx,k=S.k*dpr;
  c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,cv.width,cv.height);
  c.setTransform(k,0,0,k,S.ox*dpr,S.oy*dpr);
  rulers(c,F);c.save();c.shadowColor='rgba(0,20,15,.5)';c.shadowBlur=16*dpr;c.shadowOffsetY=7*dpr;c.shadowOffsetX=3*dpr;c.fillStyle='#fff';c.fillRect(0,0,F.W,F.H);c.restore();
  drawSpread(c,S.p,S.si,{editor:true,unitPx:k,src:editorSrc});
  var lw=1/S.k;
  if(F.n===2){c.strokeStyle='rgba(0,0,0,.18)';c.lineWidth=lw;c.beginPath();c.moveTo(F.g.W,0);c.lineTo(F.g.W,F.H);c.stroke();}
  if(S.showGuides){var m=4*1000/F.g.mm.h;c.strokeStyle='rgba(255,107,26,.75)';c.setLineDash([4/S.k,4/S.k]);c.lineWidth=lw;for(var i=0;i<F.n;i++)c.strokeRect(i*F.g.W+m,m,F.g.W-2*m,F.H-2*m);c.setLineDash([]);}
  S.guides.forEach(function(gd){c.strokeStyle='#ff6b1a';c.lineWidth=1.25/S.k;c.beginPath();if(gd[0]==='x'){c.moveTo(gd[1],-40/S.k);c.lineTo(gd[1],F.H+40/S.k);}else{c.moveTo(-40/S.k,gd[1]);c.lineTo(F.W+40/S.k,gd[1]);}c.stroke();});
  var e=selEl();if(e){var b=elBox(e);c.save();c.translate(e.x,e.y);c.rotate(e.rot*Math.PI/180);
    if(S.crop&&e.t==='photo'&&e.img){var G=frameGeo(e),CG=coverGeo(e,G.iw,G.ih),qx=G.ix+G.iw/2+e.crop.ox*CG.mx,qy=G.iy+G.ih/2+e.crop.oy*CG.my;c.strokeStyle='rgba(255,255,255,.7)';c.lineWidth=lw;c.setLineDash([5/S.k,4/S.k]);c.strokeRect(qx-CG.dw/2,qy-CG.dh/2,CG.dw,CG.dh);c.setLineDash([]);
      c.strokeStyle='rgba(255,255,255,.35)';for(var j=1;j<3;j++){c.beginPath();c.moveTo(G.ix+G.iw*j/3,G.iy);c.lineTo(G.ix+G.iw*j/3,G.iy+G.ih);c.moveTo(G.ix,G.iy+G.ih*j/3);c.lineTo(G.ix+G.iw,G.iy+G.ih*j/3);c.stroke();}}
    c.strokeStyle='#ff6b1a';c.lineWidth=2/S.k;c.strokeRect(-b.w/2,-b.h/2,b.w,b.h);
    if(!S.crop){c.fillStyle='#ff6b1a';c.strokeStyle='#fff';c.lineWidth=2/S.k;c.beginPath();c.arc(b.w/2,b.h/2,11/S.k,0,Math.PI*2);c.fill();c.stroke();
      c.strokeStyle='#10201b';c.lineWidth=1.8/S.k;c.beginPath();c.arc(b.w/2,b.h/2,4.5/S.k,-.4,2.6);c.stroke();}
    c.restore();}}
function elBox(e){if(e.t==='photo')return {w:e.w,h:e.h};if(e.t==='stk')return {w:e.size,h:e.size};var b=BB.get(e.id);if(!b){cx.save();var L=isCurved(e)?curveGeo(cx,e):textLayout(cx,e);cx.restore();b={w:L.w,h:L.h};BB.set(e.id,b);}return b;}

/* ---------- gestá ---------- */
function ptU(x,y){return {x:(x-S.ox)/S.k,y:(y-S.oy)/S.k};}
function local(e,u){var a=-e.rot*Math.PI/180,dx=u.x-e.x,dy=u.y-e.y;return {x:dx*Math.cos(a)-dy*Math.sin(a),y:dx*Math.sin(a)+dy*Math.cos(a)};}
function hit(u){var els=S.p.spreads[S.si].els;for(var i=els.length-1;i>=0;i--){var e=els[i],b=elBox(e),l=local(e,u),pad=6/S.k;if(Math.abs(l.x)<=b.w/2+pad&&Math.abs(l.y)<=b.h/2+pad)return e;}return null;}
function handleScreen(e){var b=elBox(e),a=e.rot*Math.PI/180,hx=b.w/2,hy=b.h/2;return {x:S.ox+(e.x+hx*Math.cos(a)-hy*Math.sin(a))*S.k,y:S.oy+(e.y+hx*Math.sin(a)+hy*Math.cos(a))*S.k};}
function evXY(ev){var r=cv.getBoundingClientRect();return {x:ev.clientX-r.left,y:ev.clientY-r.top};}
function snapRot(r){r=((r%360)+540)%360-180;for(var a=-180;a<=180;a+=90)if(Math.abs(r-a)<3)return a===-180?180:a;return r;}
function applyScale(e,e0,k){if(e.t==='photo'){var nw=e0.w*k,nh=e0.h*k,mn=Math.min(nw,nh);if(mn<40){var f=40/Math.min(e0.w,e0.h);nw=e0.w*f;nh=e0.h*f;}e.w=Math.min(nw,6000);e.h=Math.min(nh,6000);}else e.size=clamp(e0.size*k,8,1400);}
function snapMove(e){var g=geom(S.p),n=S.p.spreads[S.si].bgs.length,th=9/S.k,m=4*1000/g.mm.h,b=elBox(e),r=((e.rot%180)+180)%180,hw,hh;S.guides=[];
  if(r<1||r>179){hw=b.w/2;hh=b.h/2;}else if(Math.abs(r-90)<1){hw=b.h/2;hh=b.w/2;}else{hw=null;}
  var xs=[],ys=[0,g.H/2,g.H,m,g.H-m];for(var i=0;i<n;i++)xs.push(i*g.W,i*g.W+g.W/2,(i+1)*g.W,i*g.W+m,(i+1)*g.W-m);
  function sn(v,arr){for(var j=0;j<arr.length;j++)if(Math.abs(v-arr[j])<th)return arr[j];return null;}
  var s=sn(e.x,xs);if(s!=null){e.x=s;S.guides.push(['x',s]);}else if(hw!=null){s=sn(e.x-hw,xs);if(s!=null){e.x=s+hw;S.guides.push(['x',s]);}else{s=sn(e.x+hw,xs);if(s!=null){e.x=s-hw;S.guides.push(['x',s]);}}}
  s=sn(e.y,ys);if(s!=null){e.y=s;S.guides.push(['y',s]);}else if(hw!=null){s=sn(e.y-hh,ys);if(s!=null){e.y=s+hh;S.guides.push(['y',s]);}else{s=sn(e.y+hh,ys);if(s!=null){e.y=s-hh;S.guides.push(['y',s]);}}}}
function pair(){var a=Array.from(S.ptrs.values());return {d:Math.hypot(a[1].x-a[0].x,a[1].y-a[0].y)||1,a:Math.atan2(a[1].y-a[0].y,a[1].x-a[0].x),m:{x:(a[0].x+a[1].x)/2,y:(a[0].y+a[1].y)/2}};}
function onDown(ev){ev.preventDefault();try{cv.setPointerCapture(ev.pointerId);}catch(er){}var p=evXY(ev);S.ptrs.set(ev.pointerId,p);
  if(S.pick){pickColorAt(p);return;}
  if(S.ptrs.size===1)startOne(p);else if(S.ptrs.size===2)startTwo();}
function startOne(p){var u=ptU(p.x,p.y),e=selEl(),g={p0:p,u0:u,t0:Date.now(),moved:false,two:false};
  if(S.crop&&e&&e.t==='photo'){g.type='cropPan';g.c0={ox:e.crop.ox,oy:e.crop.oy};g.el=e;}
  else if(e&&!S.crop&&Math.hypot(p.x-handleScreen(e).x,p.y-handleScreen(e).y)<26){g.type='handle';g.el=e;g.e0=JSON.parse(JSON.stringify(e));var C={x:S.ox+e.x*S.k,y:S.oy+e.y*S.k};g.C=C;g.v0={x:p.x-C.x,y:p.y-C.y};}
  else{var h=hit(u);if(S.crop&&(!h||h.id!==S.sel)){exitCrop();}
    if(h){g.wasSel=S.sel===h.id;if(!g.wasSel){S.sel=h.id;onSelChange();}g.type='move';g.el=h;g.e0={x:h.x,y:h.y};g.hitEl=h.id;}
    else{g.type=S.view.z>1?'viewPan':'none';g.v0={px:S.view.px,py:S.view.py};}}
  S.g=g;requestRender();}
function startTwo(){var P=pair(),e=selEl(),g={two:true,moved:true,P0:P};
  if(e&&S.crop&&e.t==='photo'){g.type='cropPinch';g.el=e;g.z0=e.crop.z;}
  else if(e){g.type='pinch';g.el=e;g.e0=JSON.parse(JSON.stringify(e));g.mu0=ptU(P.m.x,P.m.y);}
  else{g.type='viewPinch';g.z0=S.view.z;g.mu=ptU(P.m.x,P.m.y);}
  S.g=g;}
function onMove(ev){if(!S.ptrs.has(ev.pointerId))return;var p=evXY(ev);S.ptrs.set(ev.pointerId,p);var g=S.g;if(!g)return;
  if(g.two){if(S.ptrs.size<2)return;var P=pair(),k=P.d/g.P0.d,da=(P.a-g.P0.a)*180/Math.PI,e=g.el;
    if(g.type==='pinch'){applyScale(e,g.e0,k);e.rot=snapRot(g.e0.rot+da);var mu=ptU(P.m.x,P.m.y);e.x=g.e0.x+(mu.x-g.mu0.x);e.y=g.e0.y+(mu.y-g.mu0.y);}
    else if(g.type==='cropPinch'){e.crop.z=clamp(g.z0*k,1,6);clampCrop(e);}
    else if(g.type==='viewPinch'){S.view.z=clamp(g.z0*k,1,5);var F=geom(S.p),n=S.p.spreads[S.si].bgs.length,K=S.fs*S.view.z;S.view.px=P.m.x-g.mu.x*K-(S.cw/2-F.W*n*K/2);S.view.py=P.m.y-g.mu.y*K-(S.ch/2-F.H*K/2);if(S.view.z===1){S.view.px=S.view.py=0;}}
    requestRender();return;}
  var dx=p.x-g.p0.x,dy=p.y-g.p0.y;if(!g.moved&&Math.hypot(dx,dy)>5)g.moved=true;if(!g.moved)return;
  if(g.type==='move'){g.el.x=g.e0.x+dx/S.k;g.el.y=g.e0.y+dy/S.k;snapMove(g.el);}
  else if(g.type==='handle'){var v={x:p.x-g.C.x,y:p.y-g.C.y},kk=Math.hypot(v.x,v.y)/(Math.hypot(g.v0.x,g.v0.y)||1),a=(Math.atan2(v.y,v.x)-Math.atan2(g.v0.y,g.v0.x))*180/Math.PI;applyScale(g.el,g.e0,kk);g.el.rot=snapRot(g.e0.rot+a);}
  else if(g.type==='cropPan'){var e2=g.el,G=frameGeo(e2),CG=coverGeo(e2,G.iw,G.ih),a2=-e2.rot*Math.PI/180,lx=(dx*Math.cos(a2)-dy*Math.sin(a2))/S.k,ly=(dx*Math.sin(a2)+dy*Math.cos(a2))/S.k;
    e2.crop.ox=CG.mx>0?clamp(g.c0.ox+lx/CG.mx,-1,1):0;e2.crop.oy=CG.my>0?clamp(g.c0.oy+ly/CG.my,-1,1):0;}
  else if(g.type==='viewPan'){S.view.px=g.v0.px+dx;S.view.py=g.v0.py+dy;}
  requestRender();}
function clampCrop(e){e.crop.ox=clamp(e.crop.ox,-1,1);e.crop.oy=clamp(e.crop.oy,-1,1);}
function onUp(ev){if(!S.ptrs.has(ev.pointerId))return;S.ptrs.delete(ev.pointerId);var g=S.g;if(!g)return;
  if(S.ptrs.size>0){if(g.two){g.type='idle';g.two=false;g.moved=true;g.p0=S.ptrs.values().next().value;}return;}
  S.g=null;S.guides=[];
  if(g.type==='none'&&g.moved){var sw=evXY(ev).x-g.p0.x;if(Math.abs(sw)>44)goSpread(clamp(S.si+(sw<0?1:-1),0,S.p.spreads.length-1));}
  if(g.type==='idle'||g.moved){if(g.type!=='viewPan'&&g.type!=='viewPinch'&&g.type!=='none')commit();requestRender();if(g.type==='pinch'||g.type==='handle'||g.type==='move')refreshSheet();return;}
  // ťuknutie
  var now=Date.now(),lt=S.lastTap,dbl=lt&&now-lt.t<320&&lt.id===(g.hitEl||null)&&Math.hypot(lt.p.x-g.p0.x,lt.p.y-g.p0.y)<30;S.lastTap={t:now,id:g.hitEl||null,p:g.p0};
  if(g.type==='none'){if(dbl){S.view={z:1,px:0,py:0};}else if(S.sel){S.sel=null;onSelChange();}}
  else if(g.hitEl){var e=findEl(g.hitEl);if(e&&dbl){S.lastTap=null;if(e.t==='text')openTed(e);else if(!e.img)pickOne();else toggleCrop();}
    else if(e&&e.t==='photo'&&!e.img&&g.wasSel)pickOne();}
  requestRender();}

/* ---------- výber, dock, panely ---------- */
function onSelChange(){if(S.crop)S.crop=false;if(S.sheet){var e=selEl();var keep={layout:1,bg:1,stkadd:1};if(!(e&&S.sheetFor===e.t)&&!(!e&&keep[S.sheet]))closeSheet();else refreshSheet();}renderDock();}
function dk(id,icon,label,on,pressed,pri){return el('button',{class:'dk'+(pri?' dk-pri':''),type:'button','data-id':id,'aria-pressed':pressed==null?null:String(!!pressed),html:ic(icon)+'<span>'+label+'</span>',onclick:on});}
function renderDock(){var d=$('#dock');d.innerHTML='';var e=selEl();
  if(S.crop&&e){d.appendChild(dk('crop-reset','rotate',t('reset'),function(){e.crop={z:1,ox:0,oy:0};commit();requestRender();}));
    var z=el('input',{type:'range',min:'1',max:'6',step:'0.01',value:String(e.crop.z),'aria-label':t('zoom'),class:'grow',style:'max-width:220px;align-self:center'});
    z.addEventListener('input',function(){e.crop.z=+z.value;clampCrop(e);requestRender();});z.addEventListener('change',commit);d.appendChild(z);
    d.appendChild(dk('crop-done','check',t('done'),exitCrop,null,true));hint(t('cropHint'));return;}
  if(!e){[['addp','photo',t('addPhoto'),function(){pickMulti();}],['addt','text',t('addText'),addText],['adds','sparkle',t('stk'),function(){toggleSheet('stkadd');}],['layout','layout',t('layout'),function(){toggleSheet('layout');}],['bg','paper',t('pageBg'),function(){toggleSheet('bg');}]].forEach(function(b){d.appendChild(dk(b[0],b[1],b[2],b[3],b[0]==='layout'||b[0]==='bg'||b[0]==='adds'?S.sheet===({adds:'stkadd'}[b[0]]||b[0]):null));});return;}
  if(e.t==='stk'){[['shape','sparkle',t('stkT'),'stkpick'],['color','color',t('colorT'),'color'],['more','more',t('more'),'tmore']].forEach(function(b){d.appendChild(dk(b[0],b[1],b[2],function(){toggleSheet(b[3]);},S.sheet===b[3]));});return;}
  if(e.t==='photo'){if(!e.img){d.appendChild(dk('choose','photo',t('choosePhoto'),pickOne,null,true));d.appendChild(dk('frame','frame',t('frame'),function(){toggleSheet('frame');},S.sheet==='frame'));d.appendChild(dk('more','more',t('more'),function(){toggleSheet('pmore');},S.sheet==='pmore'));return;}
    [['filters','filter',t('filters'),'filters'],['adjust','adjust',t('adjust'),'adjust'],['frame','frame',t('frame'),'frame'],['crop','crop',t('crop'),null],['more','more',t('more'),'pmore']].forEach(function(b){d.appendChild(dk(b[0],b[1],b[2],b[3]?function(){toggleSheet(b[3]);}:toggleCrop,b[3]?S.sheet===b[3]:false));});}
  else{[['edit','edit',t('edit'),null],['font','font',t('fontT'),'font'],['color','color',t('colorT'),'color'],['style','style',t('styleT'),'tstyle'],['more','more',t('more'),'tmore']].forEach(function(b){d.appendChild(dk(b[0],b[1],b[2],b[3]?function(){toggleSheet(b[3]);}:function(){openTed(selEl());},b[3]?S.sheet===b[3]:null));});}}
function toggleCrop(){var e=selEl();if(!e||e.t!=='photo'||!e.img)return;S.crop=!S.crop;closeSheet();renderDock();requestRender();if(!S.crop)hint('');}
function exitCrop(){S.crop=false;hint('');renderDock();requestRender();}
var hintT;function hint(s){var h=$('#hint');clearTimeout(hintT);if(!s){h.classList.remove('on');return;}h.textContent=s;h.classList.add('on');hintT=setTimeout(function(){h.classList.remove('on');},3200);}
function toggleSheet(n){if(S.sheet===n){closeSheet();renderDock();return;}S.sheet=n;var e=selEl();S.sheetFor=e?e.t:null;buildSheet();renderDock();}
function closeSheet(){S.sheet=null;var s=$('#sheet');s.hidden=true;s.innerHTML='';$('#strip').hidden=false;requestAnimationFrame(layout);}
function refreshSheet(){if(S.sheet)buildSheet(true);}
function buildSheet(keepScroll){var s=$('#sheet'),sc=s.scrollTop,e=selEl();s.innerHTML='';s.hidden=false;$('#strip').hidden=true;
  var f=SHEETS[S.sheet];if(!f){closeSheet();return;}f(s,e);if(keepScroll)s.scrollTop=sc;requestAnimationFrame(layout);}
function shHead(title){return el('div',{class:'sh-head'},[el('h2',{text:title}),el('button',{class:'ib',type:'button','aria-label':t('close'),html:ic('check'),onclick:function(){closeSheet();renderDock();}})]);}
function slider(label,min,max,step,val,onIn,onCh,fmt){var o=el('output',{text:fmt?fmt(val):String(Math.round(val))}),r=el('input',{type:'range',min:String(min),max:String(max),step:String(step),value:String(val),'aria-label':label});
  r.addEventListener('input',function(){S.sliding=true;o.textContent=fmt?fmt(+r.value):String(Math.round(+r.value));onIn(+r.value);requestRender();});
  r.addEventListener('change',function(){S.sliding=false;onCh&&onCh(+r.value);commit();requestRender();});
  return el('div',{},[el('div',{class:'row-label',text:label}),el('div',{class:'slider'},[r,o])]);}
function seg(opts,cur,on){var w=el('div',{class:'seg',role:'group'});opts.forEach(function(o){w.appendChild(el('button',{type:'button','aria-pressed':String(o[0]===cur),html:(o[2]?ic(o[2]):'')+(o[1]?'<span>'+o[1]+'</span>':''),'aria-label':o[3]||null,onclick:function(){on(o[0]);}}));});return w;}
function swatches(cur,on,extra){var w=el('div',{class:'hscroll swatches'});
  if(extra)w.appendChild(extra);
  COLORS.forEach(function(c){w.appendChild(el('button',{class:'sw',type:'button','aria-label':c,'aria-pressed':String(cur&&cur.toLowerCase()===c),html:'<i style="background:'+c+'"></i>',onclick:function(){on(c);}}));});
  var inp=el('input',{type:'color',value:cur&&/^#[0-9a-f]{6}$/i.test(cur)?cur:'#1f3fc4','aria-label':'Vlastná farba'});inp.addEventListener('input',function(){on(inp.value,true);});inp.addEventListener('change',function(){on(inp.value);});
  w.appendChild(el('span',{class:'sw'},[el('i',{class:'sw-rb'}),inp]));return w;}

var SHEETS={
filters:function(s,e){s.appendChild(shHead(t('filters')));var row=el('div',{class:'hscroll'});var b=getPrev(e.img);
  PRESET_ORDER.forEach(function(pr){var c=mkCanvas(132,132);if(b){var sc=Math.max(132/b.width,132/b.height);var tmp=mkCanvas(b.width*sc,b.height*sc);tmp.getContext('2d').drawImage(b,0,0,tmp.width,tmp.height);
      var fc=filterImage(tmp,{p:pr[0],s:100,br:0,ct:0,sa:0,wa:0,fa:0,gr:0,vi:0,gt:'film'},200,1);c.getContext('2d').drawImage(fc,(132-fc.width)/2,(132-fc.height)/2);}
    row.appendChild(el('button',{class:'tile',type:'button','aria-pressed':String(e.f.p===pr[0])},[c,t(pr[1])]));row.lastChild.addEventListener('click',function(){e.f.p=pr[0];e.f.s=pr[0]==='grain'?45:(e.f.s||100);commit();requestRender();refreshSheet();});});
  s.appendChild(row);if(e.f.p!=='none')s.appendChild(slider(e.f.p==='grain'?t('gr'):t('strength'),0,100,1,e.f.s,function(v){e.f.s=v;}));
  if((PRESETS[e.f.p]||{}).gr)s.appendChild(grainSeg(e));
  var cur=e.f.p!=='none'&&row.querySelector('[aria-pressed="true"]');if(cur)requestAnimationFrame(function(){row.scrollLeft=cur.offsetLeft-row.clientWidth/2+cur.clientWidth/2;});},
adjust:function(s,e){s.appendChild(shHead(t('adjust')));var cur=S.adjKey||'br';var chips=el('div',{class:'hscroll'});
  ADJ.forEach(function(a){chips.appendChild(el('button',{class:'chip',type:'button','aria-pressed':String(a[0]===cur),text:t(a[0])+(e.f[a[0]]?' •':''),onclick:function(){S.adjKey=a[0];refreshSheet();}}));});
  s.appendChild(chips);var A=ADJ.filter(function(a){return a[0]===cur;})[0];if(cur==='gr')s.appendChild(grainSeg(e,true));
  s.appendChild(slider(t(cur),A[1],A[2],1,e.f[cur]||0,function(v){e.f[cur]=v;},function(){refreshSheet();},function(v){return (v>0&&A[1]<0?'+':'')+Math.round(v);}));
  s.appendChild(el('div',{class:'row'},[el('button',{class:'btn btn-ghost btn-sm',type:'button',text:t('reset'),onclick:function(){ADJ.forEach(function(a){e.f[a[0]]=0;});commit();requestRender();refreshSheet();}})]));},
frame:function(s,e){s.appendChild(shHead(t('frame')));
  s.appendChild(el('div',{class:'row'},[seg([['none',t('frNone')],['mat',t('frMat')],['polaroid',t('frPol')],['film',t('frFilm')]],e.fr.st,function(v){setFrame(e,v);})]));
  if(e.fr.st!=='none'){s.appendChild(slider(t('thick'),0,30,.5,e.fr.m*100,function(v){e.fr.m=v/100;},null,function(v){return v.toFixed(0);}));
    s.appendChild(slider(t('bottomExtra'),0,40,.5,e.fr.b*100,function(v){e.fr.b=v/100;},null,function(v){return v.toFixed(0);}));
    s.appendChild(el('div',{class:'row-label',text:t('matColor')}));s.appendChild(swatches(e.fr.c,function(c,live){e.fr.c=c;requestRender();if(!live){commit();refreshSheet();}}));}
  s.appendChild(slider(t('radius'),0,40,1,e.fr.r*100,function(v){e.fr.r=v/100;}));
  [['sh','shadow'],['tp','tape']].forEach(function(q){var inp=el('input',{type:'checkbox'});inp.checked=!!e.fr[q[0]];inp.addEventListener('change',function(){e.fr[q[0]]=inp.checked?1:0;commit();requestRender();});s.appendChild(el('label',{class:'toggle'},[t(q[1]),inp]));});},
pmore:function(s,e){s.appendChild(shHead(t('more')));var g=geom(S.p),n=S.p.spreads[S.si].bgs.length;
  var items=[];if(e.img)items.push(['swap',t('replace'),pickOne]);
  items.push(['up',t('fwd'),function(){zMove(e,1);}],['down',t('bwd'),function(){zMove(e,-1);}],['rotate',t('rot90'),function(){e.rot=snapRot(e.rot+90);commit();requestRender();}]);
  if(e.img)items.push(['flip',t('flipT'),function(){e.fl=e.fl?0:1;commit();requestRender();}]);
  items.push(['fill',t('fillPage'),function(){var pi=pageOf(e);e.rot=0;e.x=pi*g.W+g.W/2;e.y=g.H/2;e.w=g.W;e.h=g.H;e.fr.st='none';commit();requestRender();}]);
  if(n===2)items.push(['fill',t('fillSpread'),function(){e.rot=0;e.x=g.W;e.y=g.H/2;e.w=g.W*2;e.h=g.H;e.fr.st='none';commit();requestRender();}]);
  items.push(['center',t('centerT'),function(){var pi=pageOf(e);e.x=pi*g.W+g.W/2;e.y=g.H/2;commit();requestRender();}],['copy',t('dup'),function(){dupEl(e);}]);
  s.appendChild(listBtns(items));s.appendChild(el('div',{class:'row'},[el('button',{class:'lb danger',type:'button',html:ic('trash')+'<span>'+t('del')+'</span>',onclick:function(){delEl(e);}})]));},
font:function(s,e){s.appendChild(shHead(t('fontT')));s.appendChild(fontChips(e.font,function(f){e.font=f;BB.delete(e.id);commit();requestRender();refreshSheet();}));
  s.appendChild(slider(t('size'),8,500,1,e.size,function(v){e.size=v;BB.delete(e.id);}));},
color:function(s,e){s.appendChild(shHead(t('colorT')));
  var drop=el('button',{class:'sw',type:'button','aria-label':t('eyedrop'),'aria-pressed':String(S.pick),html:'<i style="display:flex;align-items:center;justify-content:center;background:var(--surface-3)">'+ic('drop')+'</i>',onclick:function(){S.pick=!S.pick;S.pickFor='text';hint(S.pick?t('pickHint'):'');refreshSheet();}});
  s.appendChild(swatches(e.color,function(c,live){e.color=c;requestRender();if(!live){commit();refreshSheet();}},drop));},
tstyle:function(s,e){s.appendChild(shHead(t('styleT')));
  s.appendChild(el('div',{class:'row-label',text:t('tShape')}));s.appendChild(el('div',{class:'row'},[seg([['line',t('shLine')],['arc',t('shArc')],['circle',t('shCircle')],['wave',t('shWave')]],e.sh||'line',function(v){e.sh=v;if(e.cv==null||(v==='circle'&&e.cv<0))e.cv=v==='circle'?0:40;BB.delete(e.id);commit();requestRender();refreshSheet();})]));
  if(isCurved(e))s.appendChild(slider(e.sh==='circle'?t('ringSize'):t('bend'),e.sh==='circle'?0:-100,100,1,e.cv==null?40:e.cv,function(v){e.cv=v;BB.delete(e.id);}));
  s.appendChild(el('div',{class:'row'},[seg([['left','','alL',t('align')],['center','','alC',t('align')],['right','','alR',t('align')]],e.al,function(v){e.al=v;commit();requestRender();refreshSheet();}),
    seg([[0,'','bg0',t('tbg')],[1,'','bg1',t('tbg')],[2,'','bg2',t('tbg')]],e.bgm,function(v){e.bgm=v;BB.delete(e.id);commit();requestRender();refreshSheet();})]));
  [['ol','olT'],['sd','shadow']].forEach(function(q){var inp=el('input',{type:'checkbox'});inp.checked=!!e[q[0]];inp.addEventListener('change',function(){e[q[0]]=inp.checked?1:0;commit();requestRender();});s.appendChild(el('label',{class:'toggle'},[t(q[1]),inp]));});
  s.appendChild(slider(t('lh'),.7,2.2,.01,e.lh,function(v){e.lh=v;BB.delete(e.id);},null,function(v){return v.toFixed(2);}));
  s.appendChild(slider(t('ls'),-.1,.6,.005,e.ls,function(v){e.ls=v;BB.delete(e.id);},null,function(v){return v.toFixed(2);}));},
tmore:function(s,e){s.appendChild(shHead(t('more')));var g=geom(S.p);
  s.appendChild(listBtns([['up',t('fwd'),function(){zMove(e,1);}],['down',t('bwd'),function(){zMove(e,-1);}],['rotate',t('rot90'),function(){e.rot=snapRot(e.rot+90);commit();requestRender();}],['center',t('centerT'),function(){var pi=pageOf(e);e.x=pi*g.W+g.W/2;e.y=g.H/2;commit();requestRender();}],['copy',t('dup'),function(){dupEl(e);}]]));
  s.appendChild(el('div',{class:'row'},[el('button',{class:'lb danger',type:'button',html:ic('trash')+'<span>'+t('del')+'</span>',onclick:function(){delEl(e);}})]));},
stkadd:function(s){s.appendChild(shHead(t('stk')));s.appendChild(stkGrid(null,addStk));},
stkpick:function(s,e){s.appendChild(shHead(t('stkT')));s.appendChild(stkGrid(e.k,function(k){e.k=k;commit();requestRender();refreshSheet();}));
  s.appendChild(slider(t('size'),20,1200,1,e.size,function(v){e.size=v;}));
  var inp=el('input',{type:'checkbox'});inp.checked=!!e.fl;inp.addEventListener('change',function(){e.fl=inp.checked?1:0;commit();requestRender();});s.appendChild(el('label',{class:'toggle'},[t('flipT'),inp]));},
layout:function(s){s.appendChild(shHead(t('layout')));var n=S.p.spreads[S.si].bgs.length;
  if(n===2){s.appendChild(el('div',{class:'row'},[seg([[0,t('left')],[1,t('right')],[2,t('acrossBoth')]],S.pageTab,function(v){S.pageTab=v;refreshSheet();})]));}
  var tab=n===2?S.pageTab:0,list=tab===2?SPREAD_TPL:PAGE_TPL,row=el('div',{class:'hscroll'});
  list.forEach(function(tp){row.appendChild(el('button',{class:'tile',type:'button',onclick:function(){applyTpl(tp,tab);}},[el('span',{class:'tl-box',html:tplSvg(tp,tab===2)}),t(tp.n)]));});s.appendChild(row);},
bg:function(s){s.appendChild(shHead(t('pageBg')));var sp=S.p.spreads[S.si],n=sp.bgs.length;
  if(n===2)s.appendChild(el('div',{class:'row'},[seg([[0,t('left')],[1,t('right')],[2,t('both')]],S.pageTab,function(v){S.pageTab=v;refreshSheet();})]));
  var tgt=n===2?(S.pageTab===2?[0,1]:[S.pageTab]):[0],cur=sp.bgs[tgt[0]];
  s.appendChild(swatches(cur.c,function(c,live){tgt.forEach(function(i){sp.bgs[i].c=c;});requestRender();if(!live){commit();refreshSheet();}}));
  s.appendChild(el('div',{class:'row-label',text:t('texture')}));
  s.appendChild(el('div',{class:'row'},[seg([['none',t('txNone')],['paper',t('txPaper')],['grain',t('txGrain')],['specks',t('txSpecks')],['dots',t('txDots')]],cur.tx||'none',function(v){tgt.forEach(function(i){sp.bgs[i].tx=v;});commit();requestRender();refreshSheet();})]));
  s.lastChild.firstChild.style.flexWrap='wrap';}
};
function grainSeg(e,bump){return el('div',{},[el('div',{class:'row-label',text:t('grType')}),el('div',{class:'row'},[seg([['fine',t('gtFine')],['film',t('gtFilm')],['coarse',t('gtCoarse')]],e.f.gt||'film',function(v){e.f.gt=v;if(bump&&!e.f.gr)e.f.gr=35;commit();requestRender();refreshSheet();})])]);}
function listBtns(items){return el('div',{class:'list-btns'},items.map(function(it){return el('button',{class:'lb',type:'button',html:ic(it[0])+'<span>'+it[1]+'</span>',onclick:it[2]});}));}
function fontChips(cur,on){var w=el('div',{class:'hscroll fonts'});FONTS.forEach(function(f){w.appendChild(el('button',{class:'chip',type:'button','aria-pressed':String(cur===f[0]),style:'font-family:"'+f[0]+'";font-weight:'+f[1],text:f[0],onclick:function(){on(f[0]);}}));});
  requestAnimationFrame(function(){var c=w.querySelector('[aria-pressed="true"]');if(c)w.scrollLeft=c.offsetLeft-w.clientWidth/2+c.clientWidth/2;});return w;}
function setFrame(e,st){var was=e.fr.st;e.fr.st=st;
  if(st==='mat'){e.fr.m=.07;e.fr.b=0;if(was==='none')e.fr.c='#ffffff';}else if(st==='polaroid'){e.fr.m=.055;e.fr.b=.17;e.fr.c='#fbfbf8';e.fr.sh=1;}else if(st==='film'){e.fr.m=.06;e.fr.b=0;e.fr.c='#ffffff';}
  if(st!=='none'&&e.img){var G=frameGeo(e);e.h=(e.w-2*G.pad)/e.ar+2*G.pad+G.bot;}
  commit();requestRender();refreshSheet();}
function pageOf(e){var g=geom(S.p),n=S.p.spreads[S.si].bgs.length;return n===2&&e.x>g.W?1:0;}
function zMove(e,d){var els=S.p.spreads[S.si].els,i=els.indexOf(e),j=clamp(i+d,0,els.length-1);if(i===j)return;els.splice(i,1);els.splice(j,0,e);commit();requestRender();}
function dupEl(e){var c=JSON.parse(JSON.stringify(e));c.id=uid();c.x+=30;c.y+=30;S.p.spreads[S.si].els.push(c);S.sel=c.id;commit();onSelChange();requestRender();}
function delEl(e){var els=S.p.spreads[S.si].els,i=els.indexOf(e);if(i<0)return;els.splice(i,1);S.sel=null;closeSheet();commit();renderDock();requestRender();
  toast(t('deleted'),t('undo'),function(){if(S.hi>0)restore(S.hi-1);});}

/* ---------- šablóny rozloženia ---------- */
var PAGE_TPL=[
 {n:'lFull',s:[[0,0,1,1]]},{n:'lMat',s:[[.1,.09,.8,.82]]},{n:'lPol',s:[[.13,.14,.74,.66]],fr:'polaroid'},
 {n:'lTwoV',s:[[.08,.06,.84,.42],[.08,.52,.84,.42]]},{n:'lTwoH',s:[[.06,.16,.42,.5],[.52,.34,.42,.5]]},
 {n:'lThree',s:[[.08,.06,.84,.5],[.08,.6,.4,.34],[.52,.6,.4,.34]]},{n:'lFour',s:[[.07,.07,.42,.42],[.51,.07,.42,.42],[.07,.51,.42,.42],[.51,.51,.42,.42]]},
 {n:'lScatter',s:[[.08,.06,.62,.44,-7],[.32,.32,.6,.42,6],[.1,.56,.56,.38,-3]],fr:'polaroid'}];
var SPREAD_TPL=[{n:'lSpan',s:[[0,0,1,1]]},{n:'lSpanMat',s:[[.05,.12,.9,.76]]},{n:'lTwoH',s:[[.04,.1,.42,.8],[.54,.1,.42,.8]]}];
function tplSvg(tp,spread){var W=spread?120:60,H=80,ox=spread?3:33,o='<svg viewBox="0 0 126 86"><rect x="'+ox+'" y="3" width="'+W+'" height="'+H+'" fill="#f2f2ee" rx="2"/>';if(spread)o+='<line x1="63" y1="3" x2="63" y2="83" stroke="#bbb" stroke-width=".8"/>';
  tp.s.forEach(function(r){var x=ox+r[0]*W,y=3+r[1]*H,w=r[2]*W,h=r[3]*H,cx_=x+w/2,cy_=y+h/2;o+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+(tp.fr?'#fff':'#0f5a49')+'" stroke="'+(tp.fr?'#999':'none')+'" stroke-width=".8"'+(r[4]?' transform="rotate('+r[4]+' '+cx_+' '+cy_+')"':'')+'/>';if(tp.fr)o+='<rect x="'+(x+w*.08)+'" y="'+(y+h*.07)+'" width="'+w*.84+'" height="'+h*.68+'" fill="#0f5a49"'+(r[4]?' transform="rotate('+r[4]+' '+cx_+' '+cy_+')"':'')+'/>';});
  return o+'</svg>';}
function applyTpl(tp,tab){var g=geom(S.p),sp=S.p.spreads[S.si],n=sp.bgs.length;
  var x0=tab===2?0:tab*g.W,W=tab===2?g.W*n:g.W,inArea=function(e){return e.t==='photo'&&e.x>=x0&&e.x<=x0+W;};
  var ph=sp.els.filter(inArea);ph.sort(function(a,b){return (a.y-b.y)||(a.x-b.x);});
  tp.s.forEach(function(r,i){var e=ph[i];if(!e){e=mkPhoto(0,0,10,10,null,1.333);sp.els.push(e);}
    e.x=x0+(r[0]+r[2]/2)*W;e.y=(r[1]+r[3]/2)*g.H;e.w=r[2]*W;e.h=r[3]*g.H;e.rot=r[4]||0;e.crop={z:1,ox:0,oy:0};
    if(tp.fr==='polaroid'){e.fr.st='polaroid';e.fr.m=.055;e.fr.b=.17;e.fr.c='#fbfbf8';e.fr.sh=1;}else{e.fr.st='none';e.fr.sh=0;}});
  S.sel=null;commit();renderDock();requestRender();}

/* ---------- pridávanie ---------- */
function freePage(){var sp=S.p.spreads[S.si],n=sp.bgs.length,g=geom(S.p);if(n===1)return 0;var c=[0,0];sp.els.forEach(function(e){c[e.x>g.W?1:0]++;});return c[1]<c[0]?1:0;}
function addText(){var g=geom(S.p),pi=freePage(),bg=S.p.spreads[S.si].bgs[pi].c;var e=mkText(pi*g.W+g.W/2,g.H/2,'',{color:ink(bg),size:Math.round(g.W*.16)});
  S.p.spreads[S.si].els.push(e);S.sel=e.id;S.newText=e.id;renderDock();openTed(e);}
function pickMulti(){S.pickMode='add';$('#fileMulti').value='';$('#fileMulti').click();}
function pickOne(){S.pickMode='one';$('#fileOne').value='';$('#fileOne').click();}
async function importMany(files,onProg){var out=[],err=0;for(var i=0;i<files.length;i++){onProg&&onProg(i,files.length);try{out.push(await importFile(files[i]));}catch(er){err++;}}if(err)toast(t('photoErr'));return out;}
async function onFilesAdd(files){if(!files.length)return;var m=progressModal(t('loading',{a:1,b:files.length}));
  var recs=await importMany(files,function(i,n){m.set(t('loading',{a:i+1,b:n}),i/n);});m.close();
  var g=geom(S.p),pi=freePage(),sp=S.p.spreads[S.si];
  recs.forEach(function(r,i){var h=g.H*.55,w=h*r.ar;if(w>g.W*.8){w=g.W*.8;h=w/r.ar;}var e=mkPhoto(pi*g.W+g.W/2+i*28,g.H/2+i*28,w,h,r.id,r.ar);sp.els.push(e);S.sel=e.id;});
  popIn(sp.els.slice(-recs.length).map(function(e){return e.id;}));commit();renderDock();requestRender();}
async function onFileOne(file){var e=selEl();if(!file||!e||e.t!=='photo')return;try{var r=await importFile(file);}catch(er){toast(t('photoErr'));return;}
  e.img=r.id;e.ar=r.ar;e.crop={z:1,ox:0,oy:0};commit();renderDock();requestRender();refreshSheet();}

/* ---------- editor textu ---------- */
var TE=null;
function openTed(e){if(!e)return;TE=e;closeSheet();var o=$('#ted');o.hidden=false;var inp=$('#tedInput');inp.value=e.text;inp.placeholder=t('typeHere');
  $('#tedSize').value=String(clamp(e.size,14,320));tedFonts();tedColors();tedApply();vv();setTimeout(function(){inp.focus();inp.setSelectionRange(inp.value.length,inp.value.length);},60);}
function tedApply(){var e=TE;if(!e)return;var inp=$('#tedInput'),mir=$('#tedMirror');var px=clamp(e.size*S.k*1.05,20,72);
  [inp,mir].forEach(function(n){n.style.fontFamily='"'+e.font+'"';n.style.fontWeight=FW[e.font]||400;n.style.fontSize=px+'px';n.style.textAlign=e.al;n.style.lineHeight=String(Math.max(e.lh,1.05));n.style.letterSpacing=e.ls+'em';});
  var tc=e.bgm?ink(e.color):e.color,bg=e.bgm===1?e.color:e.bgm===2?rgba(e.color,.6):'transparent';mir.innerHTML='';
  (inp.value||'').split('\n').forEach(function(l,i){if(i)mir.appendChild(document.createTextNode('\n'));var sp=el('span',{text:l||'​'});sp.style.background=l?bg:'transparent';sp.style.color=tc;if(e.ol)sp.style.webkitTextStroke=(px*.04)+'px '+ink(tc);mir.appendChild(sp);});
  if(!inp.value){var ph=el('span',{text:t('typeHere')});ph.style.opacity='.45';ph.style.color='#fff';mir.innerHTML='';mir.appendChild(ph);}
  inp.style.height='auto';inp.style.height=inp.scrollHeight+'px';
  $('#tedAlign').innerHTML=ic(e.al==='left'?'alL':e.al==='right'?'alR':'alC');$('#tedBg').innerHTML=ic('bg'+e.bgm);$('#tedOl').innerHTML=ic('outline');$('#tedShape').innerHTML=ic('sh_'+(e.sh||'line'));$('#tedShape').setAttribute('aria-pressed',String(isCurved(e)));$('#tedOl').setAttribute('aria-pressed',String(!!e.ol));}
function tedFonts(){var w=$('#tedFonts'),keep=w.scrollLeft;w.innerHTML='';var src=fontChips(TE.font,function(f){TE.font=f;BB.delete(TE.id);fontReady(TE);$$('.chip',w).forEach(function(c){c.setAttribute('aria-pressed',String(c.textContent===f));});tedApply();requestRender();});
  while(src.firstChild)w.appendChild(src.firstChild);requestAnimationFrame(function(){var c=w.querySelector('[aria-pressed="true"]');if(c)w.scrollLeft=c.offsetLeft-w.clientWidth/2+c.clientWidth/2;});}
function tedColors(){var w=$('#tedColors');w.innerHTML='';var s=swatches(TE.color,function(c){TE.color=c;tedColors();tedApply();requestRender();});while(s.firstChild)w.appendChild(s.firstChild);}
function closeTed(){var e=TE;TE=null;$('#ted').hidden=true;$('#tedInput').blur();if(!e)return;
  if(!e.text.trim()){var els=S.p.spreads[S.si].els,i=els.indexOf(e);if(i>=0)els.splice(i,1);S.sel=null;if(S.newText===e.id){S.newText=null;renderDock();requestRender();return;}}
  S.newText=null;BB.delete(e.id);commit();renderDock();requestRender();}
function vv(){var v=window.visualViewport;if(!v)return;var r=document.documentElement.style;r.setProperty('--vvh',v.height+'px');r.setProperty('--vvt',v.offsetTop+'px');}

/* kvapkadlo */
function pickColorAt(p){S.pick=false;var d=cx.getImageData(Math.round(p.x*dpr),Math.round(p.y*dpr),1,1).data;var hex='#'+[d[0],d[1],d[2]].map(function(v){return ('0'+v.toString(16)).slice(-2);}).join('');
  var e=selEl();if(e&&(e.t==='text'||e.t==='stk')){e.color=hex;commit();requestRender();}S.ptrs.clear();hint('');refreshSheet();}

/* ---------- pás strán ---------- */
var TH_DIRTY={};var thumbsDirty=function(si){if(!S.p)return;if(si==null)S.p.spreads.forEach(function(_,i){TH_DIRTY[i]=1;});else TH_DIRTY[si]=1;thumbLater();};
var thumbLater=deb(function(){if(!S.p||$('#editor').hidden)return;Object.keys(TH_DIRTY).forEach(function(i){drawThumb(+i);});TH_DIRTY={};},250);
function renderStrip(){var st=$('#strip');st.innerHTML='';S.p.spreads.forEach(function(sp,i){var c=el('canvas');var b=el('button',{class:'sp',type:'button','aria-current':String(i===S.si),'aria-label':spreadLabel(S.p,i)},[c,el('span',{text:spreadLabel(S.p,i)})]);
  b.addEventListener('click',function(){goSpread(i);});st.appendChild(b);});S.p.spreads.forEach(function(_,i){drawThumb(i);});}
function drawThumb(i){var b=$('#strip').children[i];if(!b)return;var c=b.querySelector('canvas'),g=geom(S.p),n=S.p.spreads[i].bgs.length,H=56,d=Math.min(2,window.devicePixelRatio||1),k=H/g.H;
  c.width=Math.round(g.W*n*k*d);c.height=Math.round(H*d);c.style.height=H+'px';c.style.width=(g.W*n*k)+'px';var x=c.getContext('2d');x.setTransform(k*d,0,0,k*d,0,0);drawSpread(x,S.p,i,{editor:false,slots:true,unitPx:k*d,src:editorSrc});}
function goSpread(i){if(i===S.si)return;var dir=i>S.si?1:-1;S.si=i;if(cv.animate&&!reduceMotion)cv.animate([{transform:'translateX('+dir*34+'%) rotate('+dir*3+'deg)',opacity:0},{transform:'none',opacity:1}],{duration:380,easing:'cubic-bezier(.22,1,.36,1)'});S.sel=null;S.crop=false;S.view={z:1,px:0,py:0};S.pageTab=0;if(S.sheet&&S.sheet!=='layout'&&S.sheet!=='bg')closeSheet();else refreshSheet();
  $$('#strip .sp').forEach(function(b,j){b.setAttribute('aria-current',String(j===i));});var cur=$('#strip').children[i];if(cur&&cur.scrollIntoView)cur.scrollIntoView({block:'nearest',inline:'center',behavior:reduceMotion?'auto':'smooth'});
  renderDock();requestRender();}

/* ---------- projekty ---------- */
async function openProject(p,from){var src=from&&from.getBoundingClientRect?from.getBoundingClientRect():null;S.p=p;S.si=0;S.sel=null;S.crop=false;S.view={z:1,px:0,py:0};S.hist=[snapshot()];S.hi=0;
  $('#home').hidden=true;$('#editor').hidden=false;themeColor();document.body.style.overflow='hidden';$('#eNameTxt').textContent=p.name;
  history.replaceState(null,'','#p='+p.id);updUndo();renderStrip();renderDock();closeSheet();layout();requestRender();if(src&&src.width&&!reduceMotion)flyCover(from,src);
  if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(function(){});}
function flyCover(img,a){var F=fit(),r=$('#stage').getBoundingClientRect(),W=F.W*S.k,H=F.H*S.k,x=r.left+S.ox,y=r.top+S.oy,g=el('img',{class:'ghost',src:img.src,alt:''});g.style.cssText='left:'+x+'px;top:'+y+'px;width:'+W+'px;height:'+H+'px';document.body.appendChild(g);
  g.animate([{transform:'translate('+(a.left-x)+'px,'+(a.top-y)+'px) scale('+a.width/W+','+a.height/H+')'},{transform:'none'}],{duration:520,easing:'cubic-bezier(.22,1,.36,1)'}).onfinish=function(){g.animate([{opacity:1},{opacity:0}],{duration:160}).onfinish=function(){g.remove();};};setTimeout(function(){g.remove();},1200);}
async function closeProject(){await saveNow();S.p=null;closeSheet();$('#editor').hidden=true;$('#home').hidden=false;themeColor();document.body.style.overflow='';history.replaceState(null,'',location.pathname);renderHome();}
function autoFill(p,recs){var g=geom(p),N=p.pages,inner=N-2,photos=recs.slice();
  var cov=p.spreads[0];if(photos.length){var r=photos.shift(),w=g.W*.82,h=Math.min(g.H*.66,w/r.ar);w=Math.min(w,h*r.ar);var e=mkPhoto(g.W/2,g.H*.42,w,h,r.id,r.ar);cov.els.push(e);}
  cov.els.push(mkText(g.W/2,g.H*.86,t('untitled'),{size:Math.round(g.W*.19),color:'#111111'}));
  if(!photos.length)return;var P=photos.length,tpls={1:['lMat','lPol','lFull'],2:['lTwoV'],3:['lThree'],4:['lFour']};
  for(var pg=2;pg<N&&photos.length;pg++){var j=pg-2,cnt=P<=inner?1:Math.min(4,Math.floor(P/inner)+(j<P%inner?1:0));
    var sp_=pageToSpread(p,pg),sp=p.spreads[sp_[0]],pi=sp_[1],take=photos.splice(0,cnt),names=tpls[take.length]||tpls[1],tp=PAGE_TPL.filter(function(x){return x.n===names[(pg)%names.length];})[0];
    take.forEach(function(r,i){var s=tp.s[i]||tp.s[0],e=mkPhoto(pi*g.W+(s[0]+s[2]/2)*g.W,(s[1]+s[3]/2)*g.H,s[2]*g.W,s[3]*g.H,r.id,r.ar);e.rot=s[4]||0;
      if(tp.fr==='polaroid'){e.fr.st='polaroid';e.fr.m=.055;e.fr.b=.17;e.fr.c='#fbfbf8';e.fr.sh=1;}sp.els.push(e);});}}
function newProject(format,paper,pages){var p={id:uid(),v:1,name:t('untitled'),format:format,paper:paper,pages:pages,created:Date.now(),updated:Date.now(),spreads:[],marks:true};
  for(var i=0;i<=pages/2;i++)p.spreads.push(emptySpread(i===0||i===pages/2?1:2));return p;}
function makeThumb(p){return new Promise(function(res){var g=geom(p),H=560,k=H/g.H,c=mkCanvas(g.W*k,H),x=c.getContext('2d');x.setTransform(k,0,0,k,0,0);drawSpread(x,p,0,{editor:false,unitPx:k,src:editorSrc});
  try{res(c.toDataURL('image/jpeg',.82));}catch(er){res(p.thumb||'');}});}
function fmtDate(ms){try{return new Date(ms).toLocaleDateString(LANG==='sk'?'sk-SK':'en-GB',{day:'numeric',month:'short'});}catch(e){return '';}}
async function renderHome(){var list=$('#hList');list.innerHTML='';var ps=[];try{ps=await DB.all('projects');}catch(e){}
  ps.sort(function(a,b){return b.updated-a.updated;});
  $('#home').classList.toggle('has',ps.length>0);
  if(!ps.length){list.appendChild(el('button',{class:'slot',type:'button','aria-label':t('newZine'),html:ic('plus'),onclick:wizard}));list.appendChild(el('p',{class:'empty',text:t('empty')}));}
  ps.forEach(function(p){var im=p.thumb?el('img',{src:p.thumb,alt:''}):null,card=el('div',{class:'pcard'},[
    el('button',{class:'popen',type:'button','aria-label':t('open')+': '+p.name,onclick:function(){openProject(p,im);}},[el('span',{class:'book'+(p.format==='mini'?'':' b5')},[el('span',{class:'cov'},im?[im]:[])]),el('div',{class:'pname',text:p.name}),el('div',{class:'pmeta',text:(p.format==='mini'?t('mini'):t('booklet'))+', '+p.pages+' '+t('pages')})]),
    el('button',{class:'ib pmore',type:'button','aria-label':t('more')+': '+p.name,html:ic('more'),onclick:function(){projMenu(p);}})]);list.appendChild(card);});
  heroSource(ps[0]);
  var ios=/iPhone|iPad|iPod/.test(navigator.userAgent),standalone=navigator.standalone||matchMedia('(display-mode: standalone)').matches;$('#hInstall').hidden=!(ios&&!standalone&&ps.length);}
function projMenu(p){var m=modal(p.name,[listBtns([['open',t('open'),function(){m.close();openProject(p);}],['edit',t('rename'),function(){m.close();renameProj(p);}],['copy',t('duplicate'),async function(){m.close();var c=JSON.parse(JSON.stringify(p));c.id=uid();c.name=p.name+' 2';c.updated=Date.now();await DB.put('projects',c);renderHome();}],['save',t('saveFile'),function(){m.close();exportProjectFile(p);}]]),
  el('div',{class:'row'},[el('button',{class:'lb danger',type:'button',html:ic('trash')+'<span>'+t('del')+'</span>',onclick:function(){m.close();confirmDel(p);}})])]);}
function renameProj(p,after){var inp=el('input',{id:'fName',type:'text',value:p.name,maxlength:'60',autocomplete:'off'});var m=modal(t('rename'),[el('div',{class:'field'},[el('label',{for:'fName',text:t('name')}),inp])],[[t('done'),async function(){p.name=inp.value.trim()||t('untitled');await DB.put('projects',JSON.parse(JSON.stringify(p)));m.close();after?after():renderHome();},true]]);}
function confirmDel(p){var m=modal(t('delProj'),[el('p',{class:'mp',text:t('delProjTxt',{n:p.name})})],[[t('del'),async function(){var imgs=usedImages(p);var all=await DB.all('projects');var other={};all.forEach(function(q){if(q.id!==p.id)usedImages(q).forEach(function(i){other[i]=1;});});
  for(var i=0;i<imgs.length;i++)if(!other[imgs[i]])await DB.del('images',imgs[i]);await DB.del('projects',p.id);m.close();renderHome();},'danger'],[t('cancel'),function(){m.close();}]]);}
function usedImages(p){var o={};p.spreads.forEach(function(s){s.els.forEach(function(e){if(e.img)o[e.img]=1;});});return Object.keys(o);}

/* uloženie / otvorenie súboru */
function blobToDataURL(b){return new Promise(function(res){var r=new FileReader();r.onload=function(){res(r.result);};r.readAsDataURL(b);});}
async function exportProjectFile(p){var imgs={};var ids=usedImages(p);for(var i=0;i<ids.length;i++){var r=await DB.get('images',ids[i]);if(r)imgs[r.id]={ar:r.ar,full:await blobToDataURL(r.full)};}
  var blob=new Blob([JSON.stringify({app:'zine.sk',v:1,project:p,images:imgs})],{type:'application/json'});saveBlob(blob,safeName(p.name)+'.zine');toast(t('saved'));}
async function importProjectFile(file){try{var j=JSON.parse(await file.text());if(j.app!=='zine.sk'||!j.project)throw 0;var m=progressModal(t('loading',{a:1,b:1}));
  var ids=Object.keys(j.images||{});for(var i=0;i<ids.length;i++){m.set(t('loading',{a:i+1,b:ids.length}),i/ids.length);var d=j.images[ids[i]];var full=await (await fetch(d.full)).blob();var im=await loadImgEl(full);var s=Math.min(1,1100/Math.max(im.naturalWidth,im.naturalHeight)),c=mkCanvas(im.naturalWidth*s,im.naturalHeight*s);c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(im.src);
    await DB.put('images',{id:ids[i],full:full,prev:await toBlob(c,'image/jpeg',.86),ar:d.ar});}
  var p=j.project;var ex=await DB.get('projects',p.id);if(ex){p.id=uid();}p.updated=Date.now();await DB.put('projects',p);m.close();renderHome();openProject(p);}catch(er){toast(t('importErr'));}}
function safeName(s){return (s||'zine').normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^A-Za-z0-9 _.-]+/g,'').trim().replace(/\s+/g,'-').slice(0,40)||'zine';}
function saveBlob(blob,name){var u=URL.createObjectURL(blob),a=el('a',{href:u,download:name});document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(u);a.remove();},4000);}

/* ---------- nový zine: sprievodca ---------- */
function miniIcon(){return '<svg viewBox="0 0 56 56"><rect x="4" y="12" width="48" height="34" rx="2" fill="#f2f2ee"/><path d="M16 12v34M28 12v34M40 12v34M4 29h48" stroke="#bbb" stroke-dasharray="2 2"/><path d="M16 29h24" stroke="#ff6b1a" stroke-width="2.2"/></svg>';}
function bookIcon(){return '<svg viewBox="0 0 56 56"><path d="M28 14c-6-3-14-3-20-1v30c6-2 14-2 20 1 6-3 14-3 20-1V13c-6-2-14-2-20 1z" fill="#f2f2ee"/><path d="M28 14v30" stroke="#ff6b1a" stroke-width="2"/><circle cx="28" cy="22" r="1.6" fill="#555"/><circle cx="28" cy="36" r="1.6" fill="#555"/></svg>';}
function wizard(){var st={format:'mini',paper:/^en-US/i.test(navigator.language||'')?'letter':'a4',pages:12};
  function step1(){var body=[];['mini','booklet'].forEach(function(f){body.push(el('button',{class:'choice',type:'button','data-f':f,'aria-pressed':String(st.format===f),onclick:function(){st.format=f;$$('.choice',m.panel).forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.f===f));});}},[el('span',{html:f==='mini'?miniIcon():bookIcon()}),el('span',{},[el('b',{text:t(f)}),el('small',{text:t(f+'Desc')})])]));});
    var sg=seg([['a4','A4'],['letter','US Letter']],st.paper,function(v){st.paper=v;$$('button',sg).forEach(function(b,i){b.setAttribute('aria-pressed',String(['a4','letter'][i]===v));});});
    body.push(el('div',{class:'row-label',text:t('paper')}));body.push(el('div',{class:'row'},[sg]));
    var m=modal(t('whatZine'),body,[[t('next'),function(){m.close();st.format==='booklet'?step2():step3();},true]]);}
  function step2(){var out=el('output',{text:String(st.pages)});var note=el('p',{class:'mp'});function upd(){out.textContent=st.pages;note.textContent=(st.pages/4)+' '+(st.pages/4===1?t('sheet1'):t('sheets'))+' '+PAPERS[st.paper].n+'. '+t('pagesNote');}
    var minus=el('button',{class:'ib btn-sec',type:'button','aria-label':'−4',html:ic('minus'),onclick:function(){st.pages=Math.max(8,st.pages-4);upd();}}),plus=el('button',{class:'ib btn-sec',type:'button','aria-label':'+4',html:ic('plus'),onclick:function(){st.pages=Math.min(40,st.pages+4);upd();}});
    upd();var m=modal(t('howMany'),[el('div',{class:'stepper'},[minus,out,plus,el('span',{text:t('pages')})]),note],[[t('next'),function(){m.close();step3();},true]]);}
  function step3(){var pages=st.format==='mini'?8:st.pages;var m=modal(t('addPhotos'),[el('p',{class:'mp',text:t('addPhotosNote')})],[[t('pickPhotos'),function(){S.pickMode='wizard';S.wiz=function(files){m.close();create(files);};$('#fileMulti').value='';$('#fileMulti').click();},true],[t('skip'),function(){m.close();create([]);}]]);
    function create(files){(async function(){var p=newProject(st.format,st.paper,pages);var recs=[];if(files.length){var pm=progressModal(t('loading',{a:1,b:files.length}));recs=await importMany(files,function(i,n){pm.set(t('loading',{a:i+1,b:n}),i/n);});pm.close();}
      autoFill(p,recs);await DB.put('projects',p);openProject(p);saveSoon();})();}}
  step1();}

/* ---------- modaly, toast ---------- */
function modal(title,body,actions,noClose,onClose){var root=$('#modal'),prev=document.activeElement;root.innerHTML='';root.hidden=false;
  var panel=el('div',{class:'mpanel',role:'dialog','aria-modal':'true','aria-labelledby':'mTitle'});
  panel.appendChild(el('div',{class:'mhead'},[el('h2',{id:'mTitle',text:title}),noClose?null:el('button',{class:'ib',type:'button','aria-label':t('close'),html:ic('x'),onclick:function(){close();}})]));
  (body||[]).forEach(function(b){if(b)panel.appendChild(b);});
  if(actions&&actions.length){var a=el('div',{class:'mactions'});actions.forEach(function(x){a.appendChild(el('button',{class:'btn btn-block '+(x[2]===true?'btn-pri':x[2]==='danger'?'btn-danger':'btn-ghost'),type:'button',text:x[0],onclick:x[1]}));});panel.appendChild(a);}
  root.appendChild(panel);var closed=false;
  function close(){if(closed)return;closed=true;if(onClose)onClose();root.hidden=true;root.innerHTML='';document.removeEventListener('keydown',esc);if(prev&&prev.focus)prev.focus();}
  function esc(ev){if(ev.key==='Escape'&&!noClose)close();}document.addEventListener('keydown',esc);
  root.onclick=function(ev){if(ev.target===root&&!root.dataset.lock)close();};
  setTimeout(function(){var f=panel.querySelector('.mactions .btn')||panel.querySelector('button');if(f&&matchMedia('(pointer:fine)').matches)f.focus();},50);
  return {close:close,panel:panel};}
function progressModal(msg){var p=el('p',{class:'mp',text:msg}),bar=el('div',{class:'progress'},[el('i')]);var m=modal(t('wait'),[p,bar],null,true);$('#modal').dataset.lock='1';
  return {set:function(s,f){p.textContent=s;bar.firstChild.style.width=Math.round(clamp(f,0,1)*100)+'%';},close:function(){delete $('#modal').dataset.lock;m.close();},panel:m.panel};}
var toastT;function toast(msg,act,fn){var tt=$('#toast');tt.innerHTML='';tt.appendChild(el('span',{text:msg}));if(act)tt.appendChild(el('button',{type:'button',text:act,onclick:function(){tt.classList.remove('on');fn();}}));tt.classList.add('on');clearTimeout(toastT);toastT=setTimeout(function(){tt.classList.remove('on');},act?5000:2400);}
function pulse(n){if(!n||reduceMotion)return;n.classList.remove('pulse');void n.offsetWidth;n.classList.add('pulse');}

/* ---------- projektové menu v editore ---------- */
function editorMenu(){var p=S.p,body=[];var inp=el('input',{id:'pName',type:'text',value:p.name,maxlength:'60',autocomplete:'off'});
  inp.addEventListener('change',function(){p.name=inp.value.trim()||t('untitled');$('#eNameTxt').textContent=p.name;saveSoon();});
  body.push(el('div',{class:'field'},[el('label',{for:'pName',text:t('name')}),inp]));
  body.push(el('div',{class:'row-label',text:t('paper')}));body.push(el('div',{class:'row'},[seg([['a4','A4'],['letter','US Letter']],p.paper,function(v){changePaper(v);m.close();editorMenu();})]));
  if(p.format==='booklet'){var out=el('output',{text:String(p.pages)});body.push(el('div',{class:'row-label',text:t('pageCount')}));
    body.push(el('div',{class:'stepper'},[el('button',{class:'ib btn-sec',type:'button','aria-label':'−4',html:ic('minus'),onclick:function(){changePages(-4,function(){m.close();editorMenu();});}}),out,el('button',{class:'ib btn-sec',type:'button','aria-label':'+4',html:ic('plus'),onclick:function(){changePages(4,function(){m.close();editorMenu();});}})]));}
  body.push(listBtns([['save',t('saveFile'),function(){exportProjectFile(p);}],['guide',t('foldGuide'),function(){m.close();foldGuide(p.format);}]]));
  var m=modal(t('project'),body);}
function changePaper(v){var p=S.p;if(p.paper===v)return;var g0=geom(p);p.paper=v;var g1=geom(p),k=g1.W/g0.W;p.spreads.forEach(function(sp){sp.els.forEach(function(e){var pi=Math.floor(e.x/g0.W),lx=e.x-pi*g0.W;e.x=pi*g1.W+lx*k;if(e.t==='photo'&&Math.abs(e.w-g0.W)<1)e.w=g1.W;});});commit();renderStrip();requestRender();}
function changePages(d,after){var p=S.p,n=p.pages+d;if(n<8||n>40)return;
  function go(){var back=p.spreads.pop();if(d>0){p.spreads.push(emptySpread(2),emptySpread(2));}else{p.spreads.splice(p.spreads.length-2,2);}p.spreads.push(back);p.pages=n;S.si=Math.min(S.si,p.spreads.length-1);commit();renderStrip();renderDock();requestRender();after&&after();}
  if(d<0){var lost=p.spreads.slice(-3,-1).some(function(s){return s.els.length;});if(lost){var m=modal(t('pageCount'),[el('p',{class:'mp',text:t('removePages')})],[[t('del'),function(){m.close();go();},'danger'],[t('cancel'),function(){m.close();}]]);return;}}go();}

/* ---------- náhľad ---------- */
function preview2D(){var i=S.si,wrap=el('div',{class:'preview-wrap',role:'dialog','aria-modal':'true','aria-label':t('preview')}),c=el('canvas'),out=el('output');
  var prevB=el('button',{class:'ib btn-sec',type:'button','aria-label':'←',html:ic('back')}),nextB=el('button',{class:'ib btn-sec',type:'button','aria-label':'→',html:'<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>'});
  wrap.appendChild(el('div',{class:'pv-bar'},[el('span',{class:'pv-name',text:S.p.name}),el('button',{class:'ib',type:'button','aria-label':t('close'),html:ic('x'),onclick:close})]));wrap.appendChild(c);wrap.appendChild(el('div',{class:'pv-nav'},[prevB,out,nextB]));document.body.appendChild(wrap);
  function rd(){var r=c.getBoundingClientRect(),d=Math.min(2.5,window.devicePixelRatio||1),g=geom(S.p),n=S.p.spreads[i].bgs.length,W=g.W*n,k=Math.min((r.width-24)/W,(r.height-24)/g.H);c.width=r.width*d;c.height=r.height*d;var x=c.getContext('2d');x.setTransform(k*d,0,0,k*d,(r.width-W*k)/2*d,(r.height-g.H*k)/2*d);
    x.save();x.shadowColor='rgba(0,20,15,.5)';x.shadowBlur=24*d;x.fillStyle='#fff';x.fillRect(0,0,W,g.H);x.restore();drawSpread(x,S.p,i,{editor:false,unitPx:k*d,src:editorSrc});
    out.textContent=spreadLabel(S.p,i);prevB.disabled=i===0;nextB.disabled=i===S.p.spreads.length-1;}
  prevB.onclick=function(){if(i>0){i--;rd();}};nextB.onclick=function(){if(i<S.p.spreads.length-1){i++;rd();}};
  var sx=null;c.addEventListener('pointerdown',function(e){sx=e.clientX;});c.addEventListener('pointerup',function(e){if(sx==null)return;var d=e.clientX-sx;sx=null;if(d<-40)nextB.onclick();else if(d>40)prevB.onclick();});
  function key(e){if(e.key==='Escape')close();if(e.key==='ArrowRight')nextB.onclick();if(e.key==='ArrowLeft')prevB.onclick();}document.addEventListener('keydown',key);
  function close(){document.removeEventListener('keydown',key);wrap.remove();$('#ePreview').focus();}
  requestAnimationFrame(rd);loadFontsFor(S.p).then(rd);}

/* ---------- 3D papier (fold.js) ---------- */
/* strany projektu ako textúry, jedna po druhej, aby sa mobil nezasekol */
function pageTextures(p,h){var q=loadFontsFor(p),g=geom(p),pw=Math.round(h*g.W/g.H);
  return function(pg){return q=q.then(async function(){var m=new Map(),ids=pageImages(p,pg);for(var i=0;i<ids.length;i++){var r=await DB.get('images',ids[i]);if(r)m.set(ids[i],window.createImageBitmap?await createImageBitmap(r.prev):await loadImgEl(r.prev));}
    var c=renderPage(p,pg,pw,h,m);m.forEach(function(b){if(b.close)b.close();});await new Promise(function(r){setTimeout(r,0);});return c;}).catch(function(){return null;});};}
var demoImg=null;function demoPage(pg){demoImg=demoImg||new Promise(function(res,rej){var i=new Image();i.onload=function(){res(i);};i.onerror=rej;i.src='foto/strany.webp';});
  return demoImg.then(function(im){var c=mkCanvas(512,724),n=pg-1;c.getContext('2d').drawImage(im,(n%4)*512,(n>>2)*724,512,724,0,0,512,724);return c;});}
/* ťahanie prstom: unit = koľko px je jeden krok */
function dragFold(c,F,o){var g=null;c.addEventListener('pointerdown',function(e){if(e.button)return;g={x:e.clientX,y:e.clientY,q:F.q(),id:e.pointerId,lx:e.clientX,lt:performance.now(),v:0,on:false};});
  c.addEventListener('pointermove',function(e){if(!g||e.pointerId!==g.id)return;var dx=e.clientX-g.x;if(!g.on){if(Math.abs(dx)<7)return;if(Math.abs(e.clientY-g.y)>Math.abs(dx)){g=null;return;}g.on=true;g.x=e.clientX;dx=0;g.q=F.q();try{c.setPointerCapture(g.id);}catch(er){}}
    var n=performance.now();g.v=g.v*.6+.4*(e.clientX-g.lx)/Math.max(1,n-g.lt);g.lx=e.clientX;g.lt=n;F.q(Math.max(o.min||0,g.q-dx/o.unit()));o.move&&o.move();});
  function up(e){if(!g||e.pointerId!==g.id)return;var G=g;g=null;if(!G.on){if(e.type==='pointerup')o.tap(e);return;}o.end(G.v);}
  c.addEventListener('pointerup',up);c.addEventListener('pointercancel',up);}

/* titulka */
var HF=null,heroP=null,heroPlayed=false;
function heroSource(p){heroP=p||null;if(!HF)return;var f=p&&p.format==='mini'&&p.spreads.some(function(s){return s.els.length;});HF.source(f?pageTextures(p,640):demoPage,f?geom(p).W/1000:74.25/105);}
function heroInit(){var c=$('#hFold'),sc=$('#hScrub'),h1=$('#hTitle'),lab=$$('.sc-l'),ST_=[0,.17,.46,.72,1];
  HF=window.ZineFold&&ZineFold(c,{ratio:74.25/105,pages:8,get:demoPage,yaw:-.34,pitch:.16,onDraw:function(X){sc.value=X.t;h1.style.setProperty('--k',Math.round(X.t*200)/200);var on=0;ST_.forEach(function(v,i){if(X.t>=v-.015)on=i;});lab.forEach(function(l,i){l.classList.toggle('on',i===on);});}});
  if(!HF){c.parentNode.innerHTML='<img src="foto/tpl-skate.webp" alt="" style="display:block;height:100%;margin:auto">';$('.scrub').hidden=true;h1.style.setProperty('--k',1);return;}
  sc.addEventListener('input',function(){heroPlayed=true;HF.set(+sc.value,0);});
  function snap(v){var q=HF.q();if(q>1){var n=clamp(Math.round(q-(v||0)*.5),1,1+HF.L);HF.to(n,reduceMotion?1:420,function(k){return 1-Math.pow(1-k,3);});}}
  dragFold(c,HF,{unit:function(){return HF.q()<1?c.clientWidth*.9:c.clientWidth*.42;},end:snap,tap:function(e){heroPlayed=true;var q=HF.q();if(q<1)HF.to(1,2600*(1-q)+300);else{var r=c.getBoundingClientRect(),n=Math.round(q)+(e.clientX-r.left<r.width*.32?-1:1);HF.to(n>1+HF.L?1:Math.max(1,n),700);}}});
  /* jedna orchestrovaná chvíľa pri príchode: hárok sa sám poskladá */
  if(reduceMotion){HF.set(1,0);return;}
  setTimeout(async function(){var stops=[[.17,700],[.46,900],[.72,850],[1,950]];for(var i=0;i<stops.length;i++){if(heroPlayed||$('#home').hidden)return;if(!await HF.to(stops[i][0],stops[i][1]))return;await new Promise(function(r){setTimeout(r,i===0?160:90);});}},900);}

/* náhľad: tvoj zine v ruke */
function preview(){var p=S.p,mini=p.format==='mini',c=el('canvas',{'aria-label':t('preview')}),out=el('output'),wrap=el('div',{class:'preview-wrap',role:'dialog','aria-modal':'true','aria-label':t('preview')}),F;
  var prevB=el('button',{class:'ib',type:'button','aria-label':'←',html:ic('back')}),nextB=el('button',{class:'ib',type:'button','aria-label':'→',html:'<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>'});
  var again=mini?el('button',{class:'btn btn-sm',type:'button',text:t('refold'),onclick:play}):null;
  wrap.appendChild(el('div',{class:'pv-bar'},[el('span',{class:'pv-name',text:p.name}),el('button',{class:'ib',type:'button','aria-label':t('close'),html:ic('x'),onclick:close})]));wrap.appendChild(c);wrap.appendChild(el('div',{class:'pv-nav'},[prevB,out,nextB,again]));document.body.appendChild(wrap);
  F=window.ZineFold&&ZineFold(c,{ratio:geom(p).W/1000,pages:p.pages,get:pageTextures(p,p.pages>16?900:1100),sheet:mini,margin:1.13,yaw:-.3,pitch:.14,onDraw:function(X){var i=clamp(Math.round(X.p),0,p.pages/2);out.textContent=X.t<1?'':spreadLabel(p,i);prevB.disabled=X.t<1||X.p<.05;nextB.disabled=X.p>p.pages/2-.05;}});
  if(!F){wrap.remove();return preview2D();}
  function go(n,ms){F.to(clamp(n,1,1+F.L),reduceMotion?1:ms||750);}
  var cur=function(){return Math.round(F.q());};
  async function play(){if(reduceMotion){F.set(1,0);return;}F.set(0,0);await new Promise(function(r){setTimeout(r,650);});if(await F.to(1,3300))go(2,900);}
  prevB.onclick=function(){go(cur()-1);};nextB.onclick=function(){go(cur()+1);};
  dragFold(c,F,{min:mini?0:1,unit:function(){return F.q()<1?c.clientWidth*.9:c.clientWidth*.45;},end:function(v){var q=F.q();if(q>1)go(Math.round(q-v*.6),420);else if(q>.5)F.to(1,900*(1-q)+200);},tap:function(e){var r=c.getBoundingClientRect();if(F.q()<1)F.to(1,700);else go(cur()+(e.clientX-r.left<r.width*.4?-1:1));}});
  function key(e){if(e.key==='Escape')close();if(e.key==='ArrowRight')nextB.onclick();if(e.key==='ArrowLeft')prevB.onclick();}document.addEventListener('keydown',key);
  function close(){document.removeEventListener('keydown',key);var i=clamp(Math.round(F.x.p),0,S.p.spreads.length-1),full=F.x.t>=1;F.destroy();wrap.remove();if(full)goSpread(i);$('#ePreview').focus({preventScroll:true});}
  if(mini&&S.si===0)play();else F.set(1,S.si);}

/* návod: papier robí to isté, čo máš robiť ty */
function guide3D(wrap){var c=el('canvas',{'aria-hidden':'true'}),num=el('b'),txt=el('p',{'aria-live':'polite'}),bk=el('button',{class:'btn btn-ghost',type:'button',text:t('prevS')}),nx=el('button',{class:'btn btn-pri',type:'button'}),box=el('div',{class:'g3'},[c,el('div',{class:'g3-t'},[num,txt]),el('div',{class:'g3-n'},[bk,nx])]);wrap.appendChild(box);
  var own=S.p&&S.p.format==='mini',p=S.p,F=window.ZineFold&&ZineFold(c,{ratio:own?geom(p).W/1000:74.25/105,pages:8,margin:1.16,yaw:-.34,get:own?pageTextures(p,560):function(pg){return testPage({pages:8},pg,396,560);}});if(!F){box.remove();return null;}
  var at=[0,.36,0,.17,.72,1],i=0;
  function show(n){var d=at[n]-F.q();i=n;num.textContent=n+1;txt.textContent=t('g'+(n+1));bk.disabled=n===0;nx.textContent=n===5?t('again'):t('nextS');F.to(at[n],reduceMotion?1:Math.max(500,Math.abs(d)*3200));}
  bk.onclick=function(){show(Math.max(0,i-1));};nx.onclick=function(){show(i===5?0:i+1);};
  dragFold(c,F,{unit:function(){return c.clientWidth*.9;},end:function(){if(F.q()>1)F.to(1,300);},tap:function(){nx.onclick();}});show(0);return F;}

/* ---------- tlač ---------- */
function sheetMM(p){var P=PAPERS[p.paper];return {w:P.w,h:P.h};}
function sheetCount(p){return p.format==='mini'?1:p.pages/4;}
function emptyPages(p){var c=0,g=geom(p);for(var pg=1;pg<=p.pages;pg++){var a=pageToSpread(p,pg),sp=p.spreads[a[0]],x0=a[1]*g.W,x1=x0+g.W;
  var has=sp.els.some(function(e){var ok=(e.t==='text'&&e.text.trim())||(e.t==='photo'&&e.img);if(!ok)return false;if(sp.bgs.length===1)return true;var hw=(e.t==='photo'?e.w:(BB.get(e.id)||{w:200}).w)/2;return e.x-hw<x1&&e.x+hw>x0;});
  var bg=sp.bgs[a[1]];if(!has&&(!bg||bg.c.toLowerCase()==='#ffffff'))c++;}return c;}
function printScreen(){var p=S.p,P=PAPERS[p.paper],n=sheetCount(p),body=[];
  body.push(el('p',{class:'mp',text:p.format==='mini'?t('miniSum',{p:P.n}):t('bookSum',{n:n,p:P.n})}));
  var ep=emptyPages(p);if(ep)body.push(el('p',{class:'beta',text:t('emptyPages',{n:ep})}));
  body.push(el('ul',{class:'tips'},[el('li',{text:t('tip1')}),p.format==='booklet'?el('li',{text:t('tip2')}):null,el('li',{text:t('tip3')}),el('li',{text:t('tip4')})].filter(Boolean)));
  if(p.format==='mini'){var inp=el('input',{type:'checkbox'});inp.checked=p.marks!==false;inp.addEventListener('change',function(){p.marks=inp.checked;saveSoon();});body.push(el('label',{class:'toggle'},[t('marks'),inp]));}
  body.push(listBtns([['print',t('testSheet'),function(){m.close();runExport(true);}],['guide',t('foldGuide'),function(){m.close();foldGuide(p.format);}]]));
  var m=modal(t('printTitle'),body,[[t('downloadPdf'),function(){m.close();pricing();},true]]);}
function pricing(){var plans=[['1',t('p1'),'1 €'],['5',t('p5'),'3 €'],['10',t('p10'),'5 €'],['unl',t('pUnl')+' · '+t('perMonth'),'10 €']],cur='1',grid=el('div',{class:'plans'});
  plans.forEach(function(pl){var b=el('button',{class:'plan',type:'button','aria-pressed':String(pl[0]===cur),onclick:function(){cur=pl[0];$$('.plan',grid).forEach(function(x,i){x.setAttribute('aria-pressed',String(plans[i][0]===cur));});}},[el('b',{text:pl[2]}),el('span',{text:pl[1]})]);grid.appendChild(b);});
  var body=[grid];if(BETA)body.push(el('p',{class:'beta',text:t('betaNote')}));
  var m=modal(t('priceTitle'),body,[[BETA?t('freeBeta'):t('downloadPdf'),function(){m.close();runExport(false);},true]]);}
async function runExport(test){var p=S.p,n=sheetCount(p),sides=p.format==='mini'?1:n*2,pm=progressModal(t('preparing',{a:1,b:sides}));
  try{await loadFontsFor(p);var pdf=await buildPdf(p,test,function(a){pm.set(t('preparing',{a:Math.min(a+1,sides),b:sides}),a/sides);});pm.close();
    var name=safeName(p.name)+(test?'-test':'')+'.pdf',blob=new Blob([pdf],{type:'application/pdf'});
    if(!test){p.exported=(p.exported||0)+1;saveSoon();}
    var file=null;try{file=new File([blob],name,{type:'application/pdf'});}catch(er){}
    var acts=[[t('download'),function(){saveBlob(blob,name);m.close();},true]];
    if(file&&navigator.canShare&&navigator.canShare({files:[file]}))acts.push([t('share'),function(){navigator.share({files:[file],title:p.name}).catch(function(){});}]);
    acts.push([t('foldGuide'),function(){m.close();foldGuide(p.format);}]);
    var m=modal(t('pdfReady'),[el('p',{class:'mp',text:p.format==='mini'?t('tip1'):t('tip2')})],acts);}
  catch(er){pm.close();console.error(er);toast(t('storeErr'));}}
async function loadFulls(ids){var m=new Map();for(var i=0;i<ids.length;i++){var r=await DB.get('images',ids[i]);if(!r)continue;m.set(ids[i],window.createImageBitmap?await createImageBitmap(r.full):await loadImgEl(r.full));}return m;}
function pageImages(p,pg){var a=pageToSpread(p,pg),o={};p.spreads[a[0]].els.forEach(function(e){if(e.img)o[e.img]=1;});return Object.keys(o);}
function renderPage(p,pg,pw,ph,fulls){var a=pageToSpread(p,pg),g=geom(p),c=mkCanvas(pw,ph),x=c.getContext('2d'),k=ph/g.H;x.fillStyle='#fff';x.fillRect(0,0,pw,ph);
  x.setTransform(k,0,0,k,-a[1]*g.W*k,0);x.beginPath();x.rect(a[1]*g.W,0,g.W,g.H);x.clip();
  var cache={};drawSpread(x,p,a[0],{editor:false,unitPx:k,src:function(e,need){var b=fulls.get(e.img);if(!b)return null;if(fNeutral(e.f))return b;var q=Math.min(2600,Math.ceil(need/64)*64),key=e.img+'|'+fKey(e.f)+'|'+q;return cache[key]||(cache[key]=filterImage(b,e.f,q,hashStr(e.img)));}});return c;}
function testPage(p,pg,pw,ph){var c=mkCanvas(pw,ph),x=c.getContext('2d');x.fillStyle=pg===1?'#ff6b1a':'#f2f2ee';x.fillRect(0,0,pw,ph);x.strokeStyle='#999';x.lineWidth=ph*.004;x.strokeRect(0,0,pw,ph);
  x.fillStyle='#111';x.textAlign='center';x.textBaseline='middle';x.font='400 '+Math.round(ph*.34)+'px "Anton", Impact, sans-serif';x.fillText(String(pg),pw/2,ph*.5);
  x.font='700 '+Math.round(ph*.055)+'px "Archivo", sans-serif';x.fillText(pg===1?t('cover'):pg===p.pages?t('back'):t('thisPage')+' '+pg,pw/2,ph*.8);
  x.beginPath();x.moveTo(pw/2,ph*.08);x.lineTo(pw/2-ph*.04,ph*.14);x.moveTo(pw/2,ph*.08);x.lineTo(pw/2+ph*.04,ph*.14);x.moveTo(pw/2,ph*.08);x.lineTo(pw/2,ph*.2);x.lineWidth=ph*.012;x.strokeStyle='#111';x.stroke();return c;}
async function buildPdf(p,test,prog){var sm=sheetMM(p),DPI=300,SW=Math.round(sm.w/25.4*DPI),SH=Math.round(sm.h/25.4*DPI),pages=[];
  async function sheetSide(layoutArr,cols,rows,rot){var c=mkCanvas(SW,SH),x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,SW,SH);var pw=SW/cols,ph=SH/rows;
    var ids={};layoutArr.forEach(function(pg){if(!test)pageImages(p,pg).forEach(function(i){ids[i]=1;});});var fulls=test?new Map():await loadFulls(Object.keys(ids));
    for(var i=0;i<layoutArr.length;i++){var pg=layoutArr[i],col=i%cols,row=Math.floor(i/cols),pc=test?testPage(p,pg,Math.round(pw),Math.round(ph)):renderPage(p,pg,Math.round(pw),Math.round(ph),fulls);
      x.save();x.translate(col*pw,row*ph);if(rot&&rot[i]){x.translate(pw,ph);x.rotate(Math.PI);}x.drawImage(pc,0,0,pw,ph);x.restore();pc.width=pc.height=0;}
    fulls.forEach(function(b){if(b.close)b.close();});return c;}
  async function push(c){var b=await toBlob(c,'image/jpeg',.92);c.width=c.height=0;pages.push({jpg:new Uint8Array(await b.arrayBuffer()),w:SW,h:SH});}
  if(p.format==='mini'){var c=await sheetSide([5,4,3,2,6,7,8,1],4,2,[1,1,1,1,0,0,0,0]);
    if(p.marks!==false||test){var x=c.getContext('2d');x.strokeStyle='#8a8a8a';x.lineWidth=Math.max(2,SW*.0008);x.setLineDash([SW*.008,SW*.006]);x.beginPath();x.moveTo(SW/4,SH/2);x.lineTo(SW*3/4,SH/2);x.stroke();}
    prog(0);await push(c);}
  else{var N=p.pages,sheets=N/4;for(var s=0;s<sheets;s++){prog(s*2);await push(await sheetSide([N-2*s,2*s+1],2,1));prog(s*2+1);await push(await sheetSide([2*s+2,N-2*s-1],2,1));}}
  return makePdf(pages,sm.w/25.4*72,sm.h/25.4*72);}
function makePdf(imgs,pw,ph){var enc=new TextEncoder(),parts=[],off=0,xref=[];
  function w(s){var b=typeof s==='string'?enc.encode(s):s;parts.push(b);off+=b.length;}
  var n=imgs.length,obj=function(i){xref[i]=off;};
  w('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');
  obj(1);w('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');
  var kids=[];for(var i=0;i<n;i++)kids.push((3+i*3)+' 0 R');
  obj(2);w('2 0 obj\n<< /Type /Pages /Count '+n+' /Kids ['+kids.join(' ')+'] >>\nendobj\n');
  for(i=0;i<n;i++){var pid=3+i*3,cid=pid+1,iid=pid+2,im=imgs[i],W=pw.toFixed(2),H=ph.toFixed(2),cs='q '+W+' 0 0 '+H+' 0 0 cm /Im0 Do Q\n';
    obj(pid);w(pid+' 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 '+W+' '+H+'] /Resources << /XObject << /Im0 '+iid+' 0 R >> >> /Contents '+cid+' 0 R >>\nendobj\n');
    obj(cid);w(cid+' 0 obj\n<< /Length '+cs.length+' >>\nstream\n'+cs+'endstream\nendobj\n');
    obj(iid);w(iid+' 0 obj\n<< /Type /XObject /Subtype /Image /Width '+im.w+' /Height '+im.h+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+im.jpg.length+' >>\nstream\n');w(im.jpg);w('\nendstream\nendobj\n');}
  var total=3+n*3,xo=off;var xs='xref\n0 '+total+'\n0000000000 65535 f \n';for(i=1;i<total;i++)xs+=('0000000000'+xref[i]).slice(-10)+' 00000 n \n';
  w(xs+'trailer\n<< /Size '+total+' /Root 1 0 R >>\nstartxref\n'+xo+'\n%%EOF');
  var out=new Uint8Array(off),o=0;parts.forEach(function(b){out.set(b,o);o+=b.length;});return out;}

/* ---------- návod na skladanie ---------- */
function gsvg(inner){return '<svg viewBox="0 0 116 84" aria-hidden="true">'+inner+'</svg>';}
var SHEET='<rect x="10" y="12" width="96" height="60" rx="2" fill="#f2f2ee"/>';
var GUIDE_MINI=[
 gsvg(SHEET+'<g fill="#999" font-family="Zine UI,Archivo,sans-serif" font-weight="800" font-size="13" text-anchor="middle"><text x="22" y="36" transform="rotate(180 22 32)">5</text><text x="46" y="36" transform="rotate(180 46 32)">4</text><text x="70" y="36" transform="rotate(180 70 32)">3</text><text x="94" y="36" transform="rotate(180 94 32)">2</text><text x="22" y="62">6</text><text x="46" y="62">7</text><text x="70" y="62">8</text><text x="94" y="62" fill="#ff6b1a">1</text></g>'),
 gsvg(SHEET+'<path d="M10 42h96" stroke="#ff6b1a" stroke-width="2" stroke-dasharray="4 3"/><path d="M58 20v-6M58 64v6" stroke="#666" stroke-width="1.5"/><path d="M52 24l6 6 6-6" fill="none" stroke="#ff6b1a" stroke-width="1.6"/>'),
 gsvg(SHEET+'<path d="M34 12v60M58 12v60M82 12v60M10 42h96" stroke="#ff6b1a" stroke-width="1.6" stroke-dasharray="3 3"/>'),
 gsvg(SHEET+'<path d="M34 12v60M58 12v60M82 12v60M10 42h96" stroke="#ccc" stroke-dasharray="3 3"/><path d="M34 42h48" stroke="#ff6b1a" stroke-width="3"/><circle cx="30" cy="38" r="3" fill="none" stroke="#111" stroke-width="1.4"/><circle cx="30" cy="46" r="3" fill="none" stroke="#111" stroke-width="1.4"/><path d="M32.5 39.5L40 44M32.5 44.5L40 40" stroke="#111" stroke-width="1.4"/>'),
 gsvg('<path d="M58 14l26 28-26 28-26-28z" fill="#f2f2ee"/><path d="M58 14v56M32 42h52" stroke="#ccc"/><path d="M14 42h14M88 42h14" stroke="#ff6b1a" stroke-width="2"/><path d="M24 37l5 5-5 5M92 37l-5 5 5 5" fill="none" stroke="#ff6b1a" stroke-width="2"/>'),
 gsvg('<rect x="40" y="14" width="36" height="56" rx="2" fill="#ff6b1a"/><rect x="44" y="18" width="28" height="30" fill="#f2f2ee"/><path d="M48 58h20M48 63h12" stroke="#ffffff" stroke-width="2"/>')];
var GUIDE_BOOK=[
 gsvg(SHEET+'<path d="M58 12v60" stroke="#ccc" stroke-dasharray="3 3"/><text x="34" y="48" font-family="Zine UI,Archivo,sans-serif" font-weight="800" font-size="15" text-anchor="middle" fill="#999">8</text><text x="82" y="48" font-family="Zine UI,Archivo,sans-serif" font-weight="800" font-size="15" text-anchor="middle" fill="#ff6b1a">1</text><path d="M86 74c8 0 12-4 12-10" fill="none" stroke="#666" stroke-width="1.4"/><path d="M95 62l3 2 2-3" fill="none" stroke="#666" stroke-width="1.4"/>'),
 gsvg('<rect x="18" y="22" width="80" height="48" rx="2" fill="#d9d9d4"/><rect x="14" y="17" width="80" height="48" rx="2" fill="#e8e8e3"/><rect x="10" y="12" width="80" height="48" rx="2" fill="#f2f2ee"/>'),
 gsvg('<path d="M58 14L26 22v50l32-8z" fill="#e8e8e3"/><path d="M58 14l32 8v50l-32-8z" fill="#f2f2ee"/><path d="M58 14v50" stroke="#ff6b1a" stroke-width="2"/>'),
 gsvg('<path d="M58 14L26 22v50l32-8z" fill="#e8e8e3"/><path d="M58 14l32 8v50l-32-8z" fill="#f2f2ee"/><path d="M58 26v8M58 46v8" stroke="#111" stroke-width="3"/>'),
 gsvg('<rect x="40" y="14" width="36" height="56" rx="2" fill="#ff6b1a"/><rect x="44" y="18" width="28" height="30" fill="#f2f2ee"/><path d="M48 58h20M48 63h12" stroke="#ffffff" stroke-width="2"/>')];
function foldGuide(fmt){var tabs=fmt||'mini',wrap=el('div'),g3=null;
  function rd(){if(g3){g3.destroy();g3=null;}wrap.innerHTML='';wrap.appendChild(el('div',{class:'row'},[seg([['mini',t('gMini')],['booklet',t('gBook')]],tabs,function(v){tabs=v;rd();})]));
    if(tabs==='mini'){g3=guide3D(wrap);if(g3)return;}
    var g=el('div',{class:'guide'}),svgs=tabs==='mini'?GUIDE_MINI:GUIDE_BOOK,keys=tabs==='mini'?['g1','g2','g3','g4','g5','g6']:['b1','b2','b3','b4','b5'];
    keys.forEach(function(k,i){g.appendChild(el('div',{class:'gstep'},[el('span',{html:svgs[i]}),el('p',{html:'<b>'+(i+1)+'</b>'}) ]));g.lastChild.lastChild.appendChild(document.createTextNode(t(k)));});wrap.appendChild(g);}
  modal(t('gTitle'),[wrap],null,false,function(){if(g3)g3.destroy();});rd();}

/* ---------- štart ---------- */
async function init(){applyLang();cv=$('#cv');cx=cv.getContext('2d');
  ['eBack','eUndo','eRedo','ePreview'].forEach(function(id){$('#'+id).innerHTML=ic({eBack:'back',eUndo:'undo',eRedo:'redo',ePreview:'eye'}[id]);});
  try{await DB.open();}catch(e){toast(t('storeErr'));}
  $('#lang').onclick=function(){LANG=LANG==='sk'?'en':'sk';try{localStorage.setItem('zine_lang',LANG);}catch(e){}applyLang();renderHome();};
  $('#hNew').onclick=wizard;$('#matBtn').onclick=nextMat;heroInit();$('#hImport').onclick=function(){$('#fileProj').value='';$('#fileProj').click();};$('#hGuide').onclick=function(){foldGuide('mini');};
  $('#fileProj').onchange=function(e){var f=e.target.files[0];if(f)importProjectFile(f);};
  $('#fileMulti').onchange=function(e){var fs=Array.prototype.slice.call(e.target.files||[]);if(S.pickMode==='wizard'&&S.wiz){var w=S.wiz;S.wiz=null;if(fs.length)w(fs);return;}onFilesAdd(fs);};
  $('#fileOne').onchange=function(e){var f=e.target.files&&e.target.files[0];if(f)onFileOne(f);};
  $('#eBack').onclick=closeProject;$('#eName').onclick=editorMenu;$('#eUndo').onclick=function(){if(S.hi>0)restore(S.hi-1);};$('#eRedo').onclick=function(){if(S.hi<S.hist.length-1)restore(S.hi+1);};
  $('#ePreview').onclick=preview;$('#ePrint').onclick=printScreen;
  $('#eGuides').onclick=function(){S.showGuides=!S.showGuides;this.setAttribute('aria-pressed',String(S.showGuides));requestRender();};
  cv.addEventListener('pointerdown',onDown);cv.addEventListener('pointermove',onMove);cv.addEventListener('pointerup',onUp);cv.addEventListener('pointercancel',onUp);
  cv.addEventListener('wheel',function(ev){ev.preventDefault();var e=selEl(),f=Math.exp(-ev.deltaY*.0015);if(e&&!S.crop){applyScale(e,JSON.parse(JSON.stringify(e)),f);saveWheel();}else if(e&&S.crop){e.crop.z=clamp(e.crop.z*f,1,6);saveWheel();}else{S.view.z=clamp(S.view.z*f,1,5);if(S.view.z===1)S.view.px=S.view.py=0;}requestRender();},{passive:false});
  new ResizeObserver(function(){layout();}).observe($('#stage'));
  // editor textu
  var inp=$('#tedInput');inp.addEventListener('input',function(){if(!TE)return;TE.text=inp.value;BB.delete(TE.id);tedApply();requestRender();});
  $('#tedDone').onclick=closeTed;$('#tedAlign').onclick=function(){TE.al=TE.al==='center'?'left':TE.al==='left'?'right':'center';tedApply();requestRender();};
  $('#tedBg').onclick=function(){TE.bgm=(TE.bgm+1)%3;BB.delete(TE.id);tedApply();requestRender();};$('#tedOl').onclick=function(){TE.ol=TE.ol?0:1;tedApply();requestRender();};
  $('#tedShape').onclick=function(){var o=['line','arc','circle','wave'];TE.sh=o[(o.indexOf(TE.sh||'line')+1)%4];if(TE.cv==null||(TE.sh==='circle'&&TE.cv<0))TE.cv=TE.sh==='circle'?0:40;BB.delete(TE.id);tedApply();requestRender();};
  $$('[data-tpl]').forEach(function(b){b.onclick=function(){fromTemplate(b.dataset.tpl,b.querySelector('.cov img'));};});
  $('#tedSize').addEventListener('input',function(){TE.size=+this.value;BB.delete(TE.id);tedApply();requestRender();});
  $('#ted').addEventListener('pointerdown',function(ev){if(ev.target===this||ev.target.classList.contains('ted-mid'))closeTed();});
  document.addEventListener('keydown',function(ev){if($('#editor').hidden||TE||!$('#modal').hidden)return;var tag=(ev.target.tagName||'').toLowerCase();if(tag==='input'||tag==='textarea')return;
    var e=selEl();if((ev.key==='Delete'||ev.key==='Backspace')&&e){ev.preventDefault();delEl(e);}
    if((ev.metaKey||ev.ctrlKey)&&ev.key.toLowerCase()==='z'){ev.preventDefault();ev.shiftKey?$('#eRedo').click():$('#eUndo').click();}
    if(ev.key==='Escape'){if(S.crop)exitCrop();else if(S.sheet){closeSheet();renderDock();}else if(S.sel){S.sel=null;onSelChange();requestRender();}}});
  if(window.visualViewport){visualViewport.addEventListener('resize',vv);visualViewport.addEventListener('scroll',vv);}
  window.addEventListener('pagehide',function(){if(S.p)saveNow();});
  document.addEventListener('visibilitychange',function(){if(document.hidden&&S.p)saveNow();});
  await renderHome();
  var m=/#p=([\w]+)/.exec(location.hash);if(m){try{var p=await DB.get('projects',m[1]);if(p)openProject(p);}catch(e){}}
  if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(function(){});}
var saveWheel=deb(commit,400);
window.__zine=function(si,H){if(!S.p)return null;var g=geom(S.p),n=S.p.spreads[si].bgs.length,k=H/g.H,c=mkCanvas(g.W*n*k,H),x=c.getContext('2d');x.setTransform(k,0,0,k,0,0);drawSpread(x,S.p,si,{editor:false,unitPx:k,src:editorSrc});return c.toDataURL('image/png');};
/* správanie ako natívna appka: stránka sa nedá potiahnuť, odraziť ani priblížiť */
function canScroll(n,dx,dy){for(;n&&n!==document.documentElement;n=n.parentNode){if(n.nodeType!==1)continue;var tg=n.tagName;
  if(n.id==='cv'||tg==='INPUT'||tg==='TEXTAREA')return true;var cs=getComputedStyle(n);
  if(Math.abs(dy)>=Math.abs(dx)&&/(auto|scroll)/.test(cs.overflowY)&&n.scrollHeight>n.clientHeight+1){if((dy>0&&n.scrollTop>0)||(dy<0&&n.scrollTop+n.clientHeight<n.scrollHeight-1))return true;return false;}
  if(Math.abs(dx)>Math.abs(dy)&&/(auto|scroll)/.test(cs.overflowX)&&n.scrollWidth>n.clientWidth+1){if((dx>0&&n.scrollLeft>0)||(dx<0&&n.scrollLeft+n.clientWidth<n.scrollWidth-1))return true;return false;}}return false;}
var tY=0,tX=0;
document.addEventListener('touchstart',function(e){if(e.touches.length===1){tX=e.touches[0].clientX;tY=e.touches[0].clientY;}},{passive:true});
document.addEventListener('touchmove',function(e){if(e.touches.length>1){if(e.target!==cv)e.preventDefault();return;}var t=e.touches[0],dx=t.clientX-tX,dy=t.clientY-tY;if(!canScroll(e.target,dx,dy)&&e.cancelable)e.preventDefault();},{passive:false});
['gesturestart','gesturechange','gestureend'].forEach(function(n){document.addEventListener(n,function(e){e.preventDefault();},{passive:false});});
document.addEventListener('dblclick',function(e){var tg=e.target.tagName;if(tg!=='INPUT'&&tg!=='TEXTAREA')e.preventDefault();},{passive:false});
init();
})();
