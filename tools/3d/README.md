# 3D scény a predmety pre durica.si

Všetko 3D na webe sa kreslí tu, v Blenderi cez Python (`pip install bpy numpy pillow`). Stačí procesor.

## Predmety pri článkoch (`img/brand/3d/`)

Každý predmet sú dva obrázky: `<meno>_a.webp` je vec, `<meno>_b.webp` malý doplnok pred ňou. Vďaka tomu majú pri scrollovaní hĺbku.

- Ku článku sa predmet vyberie sám podľa adresy a štítkov, pravidlá sú v `tools/blog/build.py` (zoznam `PREDMETY`).
- Ručne sa dá určiť v hlavičke článku: `"predmet": "robot"`.
- Mená: robot, megafon, cip, klapka, bublina, lupa, mikrofon, planeta, kocka, medaila, stit, kufrik, semafor, majak, domcek, bateria, banan, kazeta, oko, gamepad, sluchadla, zamok, telefon, koleso, sprej, stopky, darcek, skate, vysielacka, okno.

Nový predmet: dopíš funkciu do `nove.py` a pridaj ju do `ALL`, potom:

```
python3 nove.py 440 26 r/ meno        # vykreslí r/meno_a.png a r/meno_b.png
python3 post3d.py r/ ../../img/brand/3d meno   # pridá tieň a uloží webp
```

## Úvod na titulke (`img/brand/hero/`)

Šesť vrstiev tej istej scény, zvlášť pre mobil (`tall`) a počítač (`wide`). Vrstvy kresli po jednej, celá scéna si berie asi 5 GB pamäte:

```
for v in stena zem logo robo zadne veci; do KEEP=0 python3 layers.py tall 1 36 r/l_ $v; done
python3 crop.py tall     # orezanie vrstiev do webp
python3 heroc.py         # polohy vrstiev zapíše do assets/home.css, značky pre index.html uloží do r/hero.html
```

`logo3d.npz` sú písmená loga duriica prevedené do 3D (zjednodušená sieť), `tex/` sú textúry steny a betónu, `robo.webp` je vystrihnutá fotka.
