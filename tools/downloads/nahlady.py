"""Náhľady všetkých strán PDF pre stránku Na stiahnutie (na-stiahnutie/n/<meno>-01.webp malý, -01v.webp veľký). Potrebuje pdftoppm.
Spustenie po zmene PDF: python3 tools/downloads/nahlady.py"""
import glob, os, subprocess, tempfile
from PIL import Image
K = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); O = os.path.join(K, "na-stiahnutie", "n"); os.makedirs(O, exist_ok=True); s = 0
for meno, pdf in (("prirucka", "stiahni/ai-prirucka.pdf"), ("checklist", "na-stiahnutie/checklist-automatizacia.pdf"), ("bezpecne", "na-stiahnutie/bezpecne-s-ai.pdf"), ("cv", "cv-robert-durica-sk.pdf")):
    with tempfile.TemporaryDirectory() as t:
        subprocess.run(["pdftoppm", "-r", "145", "-png", os.path.join(K, pdf), os.path.join(t, "s")], check=True, stderr=subprocess.DEVNULL)
        for i, f in enumerate(sorted(glob.glob(t + "/*.png"))):
            im = Image.open(f).convert("RGB")
            for w, k, q in ((300, "", 72), (1000, "v", 74)): p = os.path.join(O, f"{meno}-{i+1:02d}{k}.webp"); im.resize((w, round(w * im.height / im.width)), Image.LANCZOS).save(p, quality=q, method=6); s += os.path.getsize(p)
print(len(os.listdir(O)), "súborov", s // 1024, "KB")
