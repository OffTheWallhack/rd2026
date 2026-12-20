# Grand Theft Bratislava

3D hra v prehliadači podľa skutočnej mapy Bratislavy: Staré Mesto, Nové Mesto, Petržalka, Ružinov (až po Galvaniho), Nivy, Vrakuňa, Podunajské Biskupice.
Jedna hra – pôvodná verzia zo znakov ASCII a samostatná „3D“ verzia sú zlúčené sem.

## Súbory

- `src/` – čitateľný zdroják. **Upravuje sa tu.** `./build.sh` z neho vyrobí `game.js`.
- `game.js` – zmenšená verzia, ktorú načíta `index.html`.
- `world.json` – celé mesto: terén, cesty, koľaje, mosty, maska pešej zóny.
- `t/<i>_<j>.json` – dlaždice 576 × 576 m (budovy, zeleň, voda, stromy). Načítavajú sa počas hry okolo hráča.
- `far.jpg` – prehľadový obrázok mesta (zem v diaľke a veľká mapa).
- `models.json` – 3D modely áut a ľudí.
- `tools/` – skripty, ktoré z mapových dát vyrobili `world.json`, dlaždice a `far.jpg` (potrebujú stiahnuté zdrojové dáta, v repe nie sú).

## Kde čo v zdrojáku je

- `game.js` – hra: štart, ovládanie, autá, chodci, polícia, misie, kamera, deň a noc.
- `world.js` – svet: terén, postupné načítavanie dlaždíc, budovy a fasády, mosty, značenie ciest, fontány, cestná sieť.
- `hd.js` – vykresľovanie: HDR, vyhladzovanie hrán, žiara, farby.
- `hdglsl.js` – shadery: zem, voda, fasády, strechy, obloha.
- `x3.js` – život Bratislavy: električky, pešia zóna, polepy polície, ŠPZ, taxíky, terasy, Stará radnica, Čumil, pamiatky.
- `venues.js` – miesta podľa skutočnosti: nápisy, terasy, vchody (Prior, Hotel Kyjev, Kácečko, Ost Block, zelená strecha Nív s bežeckým okruhom, promenáda River Parku). Nové miesta sa pridávajú sem; vzhľad konkrétnych budov (farba, výška, typ fasády) je v `tools/prep2.py` vo funkcii `restyle`.
- Mosty podľa fotiek sú v `world.js` (`buildBridgeMeshes`, `buildPylon`): Most SNP so šikmým pylónom, UFO, lanami a spodným chodníkom; Starý most (zeleno-sivá priehradovina s oblúkovými poliami); Most Apollo (biely oblúk 231 m); Prístavný most (dvojpodlažná priehradovina). Konce mostov, ktoré nenadväzujú na iný most, sa pripnú k zemi, aby na nájazdoch nebol schod. Most Lafranconi je mimo mapy.
- Vzhľad budov priamo v hre: tabuľka `STYLE` vo `world.js` (River Park, Nivy, Nivy Tower, Eurovea Tower) – typy fasád `glass` (sklenená obvodová stena) a `mall` (Nivy: lamely a zelené steny).
- `actors.js`, `carmodels.js` – autá, ľudia, umelá inteligencia vodičov.
- `ui.js`, `sound.js`, `util.js` – HUD a mapa, zvuk, pomocné funkcie.

## Rozšírenie na sever

`tools/prep_north.py` pridal nad pôvodnú mapu 4 riadky dlaždíc (2304 m): Nové Mesto a Ružinov až po Galvaniho. Budovy sú z `buildings.pmtiles`, cesty, zeleň a voda z verejných dát [leumasdam/bratislava-3d](https://github.com/leumasdam/bratislava-3d) (`tools/pm_north.py` vytiahne budovy). Terén nového pásu je predĺžený z okraja (rovina) a ulice tam zatiaľ nemajú mená.

Celý svet sa tým posunul o 2304 m na juh (`meta.dz` vo `world.json`). Súradnice napísané priamo v kóde (`venues.js`, `STYLE` a `CLEAR` vo `world.js`, `LOC`, `STARTS`, `XY_LM` v `game.js`) ostali v pôvodnom rámci a posúvajú sa pri štarte o `world.dz`.

## Miesto štartu

Na úvodnej obrazovke sa dá vybrať, kde hráč začne (zoznam `STARTS` v `src/game.js`). Voľba sa pamätá v prehliadači (`localStorage` kľúč `gtb-start`). Zubor a Sugga sa zaparkujú na najbližšej ceste; v pešej zóne a pri hrade na najbližšom chodníku. Pri hrade, UFO, Nivách a Eurovei sa hráč na začiatku pozerá priamo na ne.

## Skúšanie

`window.__gtb` má pomocné funkcie: `tp(x, z)`, `ll(lon, lat)`, `tod = 22`, `spawn(...)`, `x3()`.

## Dáta

Mapa © prispievatelia OpenStreetMap (ODbL) · Terén DMR 5.0 © ÚGKK SR · 3D modely CC0: Quaternius, Kay Lousberg

## Grafika podľa videa (fraktály, lúče, častice)
- Stromy: fraktálne vetvenie (`makeTree` vo world.js) + listy cez alfa masku (`leafTexture`), hýbu sa vo vetre.
- Mäkké tiene (PCFSoft) na počítači, na telefóne ostré kvôli výkonu.
- Dlažba a kocky majú reliéf (bump mapping v GROUND_BODY), fasády tieň pri zemi a svetlo odrazené od ulice (FACADE_BODY).
- Lúče slnka (hd.js, `rayMat`): obloha zapisuje alfa 0, z toho maska a radiálne rozmazanie smerom od slnka.
- Častice (src/fx.js): prach v slnku, svetlušky v noci, dym spod kolies pri šmyku, sprej z fontán.
- Detail: Vysoký = všetko, Stredný = častice (lúče len na počítači), Nízky = lúče aj častice vypnuté.
