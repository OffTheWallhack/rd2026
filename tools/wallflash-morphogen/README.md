# Wallflash · Morphogen

Režim, v ktorom logo „prerastie“ do živého reaction-diffusion vzoru (inšpirácia Morphogen 2.0).

- `morpho.js` – simulácia (Gray-Scott na GPU, float32), 3 looky (Chrome, Paper, Psy), mic reakcie, maľovanie prstom
- `patch.py` – vloží modul do zbuildovaného bundla Wallflash

Build: `python3 patch.py <pôvodný index-*.js> morpho.js out.js`, potom out.js nahraď v `appky/wallflash/assets/`, zmeň názov v `index.html` a `sw.js`.
Pôvodný bundle pred zmenou: git história, súbor `appky/wallflash/assets/index-DCyxgbh3.js`.
