"""Spoločný základ PDF na stiahnutie: písma, farby, 3D predmety, QR a export. Používajú ho prirucka.py, listy.py a tools/cv/cv.py."""
import base64, io, os, sys
from PIL import Image
KOREN = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
P = lambda *a: os.path.join(KOREN, *a)
b64 = lambda b, t: f"data:{t};base64," + base64.b64encode(b).decode()
def subor(rel, t="image/png"): return b64(open(P(rel), "rb").read(), t)
def jpg(im, q=88):
    o = io.BytesIO(); im.convert("RGB").save(o, "JPEG", quality=q, subsampling=0, optimize=True); return b64(o.getvalue(), "image/jpeg")
def vec(k, bg="#FFFFFF", px=420):
    """3D predmet zlúčený na farbu podkladu (v PDF je to malý JPEG bez priehľadnosti)"""
    c = Image.new("RGBA", (440, 440), bg)
    for v in "ab": c.alpha_composite(Image.open(P("img/brand/3d", f"{k}_{v}.webp")).convert("RGBA"))
    return jpg(c.resize((px, px), Image.LANCZOS))
def obr(rel, w=None, q=86):
    im = Image.open(rel if os.path.isabs(rel) else P(rel))
    if w: im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
    return jpg(im, q)
def qr(url, dark="#09090E", light=None):
    import segno
    o = io.BytesIO(); segno.make(url, error="m").save(o, kind="svg", border=0, dark=dark, light=light, xmldecl=False, svgns=True); return b64(o.getvalue(), "image/svg+xml")
def pismo(fam, f, w): return f'@font-face{{font-family:"{fam}";font-weight:{w};src:url({b64(open(P("assets/fonts", f), "rb").read(), "font/woff2")}) format("woff2")}}'
CSS = "".join([pismo("Big Shoulders", "big-shoulders.woff2", "100 900"), pismo("Barlow", "barlow-400.woff2", 400), pismo("Barlow", "barlow-600.woff2", 600), pismo("Barlow", "barlow-700.woff2", "700 900")]) + """
@page{size:A4;margin:0}*{box-sizing:border-box}html,body{margin:0;-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{font:400 11.1pt/1.47 Barlow,sans-serif;color:#1C1B21;background:#fff}
.p{position:relative;width:210mm;height:297mm;overflow:hidden;padding:24mm 16mm 18mm;break-after:page;background:#fff}.p:last-child{break-after:auto}
.hd{position:absolute;left:16mm;right:16mm;top:9.5mm;display:flex;align-items:center;gap:2.4mm;font:600 9pt/1 Barlow;color:#55535B}.hd i{display:grid;place-items:center;min-width:6.4mm;height:6.4mm;border-radius:3.2mm;background:#E30406;color:#fff;font:700 9pt/1 Barlow}.hd img{margin-left:auto;height:7.4mm}
.ft{position:absolute;left:16mm;right:16mm;bottom:8.5mm;display:flex;justify-content:space-between;font:400 8.4pt/1 Barlow;color:#77757E}.ft a{color:inherit;text-decoration:none}
h1{font:750 31pt/1 "Big Shoulders";margin:0 0 4mm;color:#09090E;max-width:135mm;text-wrap:balance}h2,h3{text-wrap:balance}p{text-wrap:pretty}h2{font:750 17pt/1.05 "Big Shoulders";margin:0 0 2mm;color:#09090E}h3{font:700 12.2pt/1.2 Barlow;margin:0 0 1mm;color:#09090E}p{margin:0 0 2.4mm}b{color:#09090E}
.uv{font-size:12.4pt;line-height:1.45;max-width:134mm;margin-bottom:6mm}.hd{z-index:2}.ob{position:absolute;right:12mm;top:13mm;width:39mm;height:39mm}
.g{display:grid;gap:3mm}.g2{grid-template-columns:1fr 1fr}.g3{grid-template-columns:repeat(3,1fr)}.g4{grid-template-columns:repeat(4,1fr)}
.k{border-radius:4.6mm;background:#F2F0EB;padding:4.2mm 4.6mm 4.4mm;break-inside:avoid}.k p:last-child,.k ul:last-child{margin-bottom:0}.k small{display:block;font:600 8.2pt/1.2 Barlow;color:#C00305;margin-bottom:.8mm}
.k.t{background:#17171C;color:#DEDDE3}.k.t :is(b,h2,h3){color:#fff}.k.t small{color:#FF7A76}.k.c{background:linear-gradient(150deg,#EC0B0D,#A90204);color:#fff}.k.c :is(b,h2,h3,small){color:#fff}
.lu{color:#8E0204;font-weight:600}.lu b{color:inherit}
.no{display:grid;place-items:center;width:7.4mm;height:7.4mm;border-radius:50%;background:#E30406;color:#fff;font:700 10.4pt/1 Barlow}
ul{list-style:none;margin:0 0 2.4mm;padding:0}li{position:relative;padding-left:4.6mm;margin:0 0 1.5mm}li::before{content:"";position:absolute;left:.4mm;top:1.75mm;width:1.9mm;height:1.9mm;background:#E30406;border-radius:.5mm;transform:rotate(45deg)}
table{width:100%;border-collapse:separate;border-spacing:0;border-radius:4.6mm;overflow:hidden;background:#F2F0EB}th,td{text-align:left;vertical-align:top;padding:2.7mm 3.8mm;font-size:10pt;line-height:1.36;border-top:.3mm solid #DCD8CF}thead th{background:#17171C;color:#fff;border:0;font-weight:700}tbody th{font-weight:700;color:#09090E;white-space:nowrap}
.obal{padding:0;color:#fff;background:#09090E}.obal>img.bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
"""
def pevne(h):
    """pevné medzery: predložky, tisíce a percentá neostanú na konci riadka"""
    import re
    def f(m):
        if m[1]: return m[1]
        m = [0, 0, m[2].replace("lient A", "lient\u00a0A")]; t = re.sub(r"(?<![\w&;])([AIKOSUVZaikosuvz]) (?=\S)", "\\1\u00a0", m[2]); t = re.sub(r"(?<=\d) (?=\d{3}(?!\d))", "\u00a0", t)
        return re.sub(r"(?<=\d) (?=(?:%|€|\$|min|dní|hod)(?!\w))", "\u00a0", t)
    return re.sub(r"(<style.*?</style>|<[^>]+>)|([^<]+)", f, h, flags=re.S)
def strany(telo, titul, jazyk="sk", css=""):
    if jazyk == "sk": telo = pevne(telo)
    return f'<!doctype html><html lang="{jazyk}"><head><meta charset="utf-8"><title>{titul}</title><style>{CSS}{css}</style></head><body>{telo}</body></html>'
def export(html, pdf, nahlad=None, w=600, strana=0, autor="Robert Ďurica"):
    """HTML → PDF cez Chrome, kontrola pretečenia, obrázok náhľadu prvej strany"""
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path=os.environ.get("CHROME", "/usr/bin/google-chrome"), args=["--no-sandbox"]); pg = b.new_page(viewport={"width": 794, "height": 1123}, device_scale_factor=2)
        pg.set_content(html, wait_until="load"); pg.evaluate("document.fonts.ready"); pg.wait_for_timeout(400)
        zle = pg.evaluate("""()=>[...document.querySelectorAll('.p')].flatMap((s,i)=>{const r=s.getBoundingClientRect(),f=s.querySelector('.ft'),d=(f?f.getBoundingClientRect().top-6:r.bottom+1),o=[];for(const e of s.querySelectorAll('*')){if(e.closest('.ft,.hd,.volne,svg')||e.matches('.bg'))continue;const q=e.getBoundingClientRect();if(q.width&&(q.bottom>d||q.right>r.right+1||e.scrollWidth>e.clientWidth+2&&getComputedStyle(e).display!='inline'))o.push((i+1)+' '+e.tagName+'.'+e.className+' '+e.textContent.trim().slice(0,30)+' '+Math.round(q.bottom-d))}return o.slice(0,3)})""")
        pg.pdf(path=P(pdf), prefer_css_page_size=True, print_background=True, tagged=True, outline=False)
        if nahlad:
            el = pg.query_selector_all(".p")[strana]; Image.open(io.BytesIO(el.screenshot(type="png"))).convert("RGB").resize((w, round(w * 297 / 210)), Image.LANCZOS).save(P(nahlad), quality=84, method=6)
        b.close()
    import pikepdf
    with pikepdf.open(P(pdf), allow_overwriting_input=True) as d: d.docinfo["/Author"] = autor; n = len(d.pages); d.save(P(pdf), compress_streams=True, object_stream_mode=pikepdf.ObjectStreamMode.generate)
    print(pdf, n, "strán,", os.path.getsize(P(pdf)) // 1024, "KB"); print("PRETEKÁ:", zle) if zle else None
