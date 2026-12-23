# Blog na durica.si

Články sú v `tools/blog/posts/<dátum>-<adresa>.html`. Na začiatku súboru je hlavička, pod ňou text v jednoduchom HTML (`<p>`, `<h2>`, `<ul>`, `<blockquote>`). Stránky z nich skladá:

```
python3 tools/blog/build.py
```

## Hlavička

```
<!--meta {
 "title": "…", "date": "2026-12-22", "slug": "adresa-clanku", "lead": "…",
 "tags": ["AI", "súkromie"], "cover_alt": "čo je na obrázku",
 "sources": [["Názov zdroja", "https://…"]],
 "fakty": [["8 hodín", "zvuku naraz"], ["93", "jazykov"], ["2 zo 100", "slov zle"]],
 "veci": {"Presný nadpis v článku": "robot"},
 "moje": true
} -->
```

- `fakty`: tri dlaždice pod obrázkom. Veľký text do 13 znakov, pod ním krátke vysvetlenie. Len čísla a fakty, ktoré sú v článku.
- `veci` (nepovinné): 3D predmet pri konkrétnom nadpise. Mená predmetov sú v `tools/3d/README.md`. Hodnota `ja` spraví z úseku červenú kartu s fotkou.
- `moje` (nepovinné): článok sa ukáže v páse „Z môjho sveta“ na začiatku blogu.

## Čo sa spraví samo podľa nadpisu

| Nadpis začína | Vzhľad |
| --- | --- |
| Háčik, Férovo, Na rovinu, Poistka | tmavá karta s háčikom, body s výkričníkom |
| Čo môžeš spraviť, S čím mi môžeš | biela karta s odškrtnutými bodmi |
| Môj pohľad | červená karta s fotkou |
| Prečo ťa to má zaujímať | otáznik |
| Ako to funguje, Po ľudsky | ozubené koleso |
| Čo sa stalo | noviny |
| Čo si z toho vziať, Čo mi to dalo | žiarovka |
| 1. Názov (5 minút) | číslo v krúžku a štítok s časom |

- Zoznam, kde každý bod začína tučným heslom s bodkou, dostane heslá na vlastný riadok.
- Číslovaný zoznam alebo tabuľka s percentami na konci sa zmení na graf.
- `<blockquote>` je veľký citát. `<blockquote class="cp">` je prompt s tlačidlom Kopírovať.
- `<ul data-os="4">` je časová os, štvrtý bod je červený.
- Citát na konci karty sa vysunie pod ňu. Pri siedmich a viacerých nadpisoch pribudne obsah.

## Obrázkové vysvetlivky

Vkladajú sa komentárom medzi odseky. Údaje musia sedieť s textom článku.

```
<!--viz {"typ": "body", "n": 100, "zle": 2, "stlpce": 20, "popis": "Dve slová zo sto."}-->
<!--viz {"typ": "stlpce", "cervena": 1, "rady": [["Predtým", 3, "3 sekundy"], ["Teraz", 2, "2 sekundy"]]}-->
<!--viz {"typ": "os", "cervena": 1, "rady": [["2029", "Google"], ["2031", "NCSC"]]}-->
<!--viz {"typ": "vypinace", "rady": [["Tréning AI", "vysvetlenie", false]]}-->
<!--viz {"typ": "vyber", "nadpis": "Aký máš účet?", "rady": [["Zadarmo", "odpoveď"], ["Plus", "odpoveď"]]}-->
<!--viz {"typ": "chat", "rady": [["ja", "Zamkni mobil."], ["ai", "Hotovo."]]}-->
<!--viz {"typ": "cesta", "z": "jedna veta", "do": ["plagát", "web"]}-->
<!--viz {"typ": "cena", "cena": 0.08, "jednotka": "s", "mena": "$", "min": 4, "max": 30, "start": 30, "popisok": "Dĺžka"}-->
<!--viz {"typ": "minuty", "rady": [[2, "nástroj"], [5, "kontext"]]}-->
<!--viz {"typ": "vlna", "od": 42, "do": 64}-->   <!--viz {"typ": "vrstvy", "rady": ["Pozadie", "Predmet", "Text"]}-->
<!--viz {"typ": "kruhy", "rady": [["Pluto", 3, "text"], ["TNO-2", 1, "text"]]}-->
<!--viz {"typ": "hladanie", "otazka": "…", "rady": ["výsledok"], "prepinac": "Just the Links"}-->
<!--viz {"typ": "hra", "url": "…", "obr": "../../img/blog/….webp", "nadpis": "…", "popis": "…"}-->
```

Štýly sú v `assets/clanok.css`, farby a písma v `assets/brand.css`. Obrázok článku (3D scéna) popisuje `tools/3d/README.md`.

## Zoznam článkov

Každý článok má v hlavičke kľúč `"kratko"`: jedna krátka ľudská veta, čo sa v ňom dozvieš (voliteľne `"kratko_en"`). Zobrazí sa v riadku zoznamu pod názvom. Riadky robí `post_row` v `build.py`, štýly `.clr` sú v `assets/brand.css`, blog v `assets/blog3d.css`. Na blogu idú po piatich, prvý v pätici má obrázok. Videá v článkoch vkladaj s `preload="none"` a s obrázkom `poster`.
