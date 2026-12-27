#!/usr/bin/env python3
"""Obrázky rastlín pre widgety počítadla (ka7x2m/img/<druh>-<fáza>.png).

Spusti po každej zmene ka7x2m/rastliny.js a zvýš VER v skripte widgetu
(ka7x2m/index.html), aby si telefón stiahol nové. Treba: pip install playwright pillow
"""
import base64, io, os
from pathlib import Path
from PIL import Image
from playwright.sync_api import sync_playwright

SRC = Path(__file__).resolve().parent.parent / "ka7x2m"
OUT = SRC / "img"
OUT.mkdir(exist_ok=True)
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=os.environ.get("CHROME") or None, args=["--no-sandbox"])
    pg = b.new_page()
    pg.add_script_tag(path=str(SRC / "rastliny.js"))
    data = pg.evaluate("""()=>{const o={};for(const t of RASTLINY.TYPES)RASTLINY.STAGES.forEach((_,i)=>{const c=document.createElement('canvas');RASTLINY.draw(c,t[0],i,0);o[t[0]+'-'+i]=c.toDataURL().split(',')[1]});return o}""")
    b.close()
for name, d in data.items():
    im = Image.open(io.BytesIO(base64.b64decode(d))).convert("RGBA")
    im = im.quantize(255, method=Image.Quantize.FASTOCTREE).resize((640, 640), Image.NEAREST)
    im.save(OUT / f"{name}.png")
print(len(data), "obrázkov")
