# 3D scény a predmety pre durica.si

Všetko 3D na webe sa kreslí tu, v Blenderi cez Python (`pip install bpy numpy pillow`). Stačí procesor.

## Predmety pri článkoch (`img/brand/3d/`)

Každý predmet sú dva obrázky: `<meno>_a.webp` je vec, `<meno>_b.webp` malý doplnok pred ňou. Vďaka tomu majú pri scrollovaní hĺbku.

- Ku článku sa predmet vyberie sám podľa adresy a štítkov, pravidlá sú v `tools/blog/build.py` (zoznam `PREDMETY`).
- Ručne sa dá určiť v hlavičke článku: `"predmet": "robot"`.
- Mená: robot, megafon, cip, klapka, bublina, lupa, mikrofon, planeta, kocka, medaila, stit, kufrik, semafor, majak, domcek, bateria, banan, kazeta, oko, gamepad, sluchadla, zamok, telefon, koleso, sprej, stopky, darcek, skate, vysielacka, okno.
- Znaky častí článku a podstránok: hacik, zubac, fajka, otaznik, noviny, ziarovka, dokument, retaz, listok, usb.
- Malé spojené obrázky 192 px pre zoznamy a nadpisy sú v `img/brand/3d/m/`.

Nový predmet: dopíš funkciu do `nove.py` a pridaj ju do `ALL`, potom:

```
python3 nove.py 440 26 r/ meno        # vykreslí r/meno_a.png a r/meno_b.png
python3 post3d.py r/ ../../img/brand/3d meno   # pridá tieň a uloží webp
```

## Ikony appiek (`ikony.py`, `ikony_web.py`)

Appky so `si/` majú červený lakovaný predmet s bielym D na tmavom betóne. Hry a appky s vlastným menom majú ten istý betón a svetlo, ale vlastnú farbu a predmet. Red Bull logá sa na ikony nedávajú.

```
python3 ikony.py 640 64 r/i/ strelil      # vykreslí r/i/strelil_a.png a _b.png
python3 ikony_web.py r/i/                 # náhľad r/i/nahlad.png
python3 ikony_web.py r/i/ --ulozit        # zapíše všetky veľkosti, karty na titulku a obrázky na linky
```

Nová ikona: funkcia a riadok v `ALL` (`ikony.py`), cesty v `KDE` a farba steny vo `FARBA` (`ikony_web.py`). Názov appky sa píše všade rovnako: `si/nazov`, malými, bez medzery a bez diakritiky.

## Obrázky článkov (`img/blog/`)

Každý kreslený článok má malú 3D scénu z dvoch vrstiev: stena s podlahou (`<adresa>-b.webp`) a veci pred ňou (`<adresa>-f.webp`). Veci smú vyčnievať z rámu a pri scrollovaní sa hýbu inak než stena. Články s fotkou alebo záberom z hry majú svoj obrázok a pred ním 3D predmet.

Scény sú v zozname `SC` v `obalky.py`. Nálady: `b` betón, `t` tma s červeným svetlom, `s` svetlé štúdio, `c` červená stena.

```
python3 obalky.py 1120 22 r/c/ novy-clanok=robot+mikrofon:t   # rýchla scéna: hlavná vec + doplnok : nálada
python3 obalky.py 1120 22 r/c/ adresa-clanku                  # scéna zo zoznamu SC (asi minúta na obrázok)
python3 obalky_web.py r/c/                                    # uloží všetky veľkosti do img/blog/
```

Farbu podlahy si `obalky_web.py` zapíše do `obalky.json`, na titulke ňou pokračuje pozadie pod nadpisom. Potom stačí spustiť `python3 tools/blog/build.py`.

## Úvod na titulke (`img/brand/hero/`)

Šesť vrstiev tej istej scény, zvlášť pre mobil (`tall`) a počítač (`wide`). Vrstvy kresli po jednej, celá scéna si berie asi 5 GB pamäte:

```
for v in stena zem logo robo zadne veci; do KEEP=0 python3 layers.py tall 1 36 r/l_ $v; done
python3 crop.py tall     # orezanie vrstiev do webp
python3 heroc.py         # polohy vrstiev zapíše do assets/home.css, značky pre index.html uloží do r/hero.html
```

Dym na titulke nie je obrázok, kreslí ho naživo `assets/dym.js`.

## Písmeno D (`img/brand/D.glb`, `assets/d3d.js`)

Materiály (betón, lak, chróm, sklo) sú v `assets/d3d-src.js`, na začiatku súboru je príkaz na zostavenie. Steny modelu musia mať líce von, inak prehliadač kreslí vnútro a písmeno vyzerá priehľadné.

`logo3d.npz` sú písmená loga duriica prevedené do 3D (zjednodušená sieť), `tex/` sú textúry steny a betónu, `robo.webp` je vystrihnutá fotka.
