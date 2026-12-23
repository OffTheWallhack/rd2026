#!/usr/bin/env python3
"""Builds the blog from tools/blog/posts/*.html (sources live outside /blog so they are not indexed as pages).

Each post file starts with a JSON header between <!--meta and -->:
  {"title": "...", "date": "2026-10-07", "slug": "...", "lead": "...", "tags": ["AI", "hry"],
   "sources": [["Forbes", "https://..."], ...]}
followed by the article body as plain HTML (<p>, <h2>, <ul>, <blockquote>).
Key facts, section looks and picture explainers are described in tools/blog/README.md.

Optional cover: img/blog/<slug>.webp (1600x900), <slug>-sm.webp (800x450) and
<slug>-og.jpg (1200x630), described by "cover_alt" in the meta.
When <slug>-b.webp and <slug>-f.webp exist too, the article shows a 3D scene in two layers instead (tools/3d/README.md).

Writes blog/<slug>/index.html for every post, blog/index.html with the list,
and refreshes the blog entries in sitemap.xml. Run from the repo root:
  python3 tools/blog/build.py
"""
import glob, html, json, os, re, datetime, unicodedata

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
BASE = "https://durica.si/"
MONTHS = ["januára", "februára", "marca", "apríla", "mája", "júna", "júla", "augusta", "septembra", "októbra", "novembra", "decembra"]

MESIACE = ["Január", "Február", "Marec", "Apríl", "Máj", "Jún", "Júl", "August", "September", "Október", "November", "December"]
MONTHS_EN = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]

def sk_date(d):
    y, m, dd = map(int, d.split("-"))
    return f"{dd}. {MONTHS[m-1]} {y}"

def en_date(d):
    y, m, dd = map(int, d.split("-"))
    return f"{MONTHS_EN[m-1]} {dd}, {y}"

def den(p, en_key, text):
    """data-en attribute for the site's language switch (assets/common.js swaps innerHTML).
    Only posts with an English version (meta keys title_en, lead_en, cover_alt_en) get it."""
    return f' data-en="{html.escape(text, quote=True)}"' if p.get(en_key) else ""

def read_posts():
    posts = []
    for f in glob.glob(os.path.join(ROOT, "tools", "blog", "posts", "*.html")):
        raw = open(f, encoding="utf-8").read()
        m = re.match(r"\s*<!--meta\s*(\{.*?\})\s*-->\s*(.*)", raw, re.S)
        if not m:
            raise SystemExit(f"missing meta header in {f}")
        meta = json.loads(m.group(1)); meta["body"] = m.group(2).strip()
        for k in ("title", "date", "slug", "lead"):
            if not meta.get(k): raise SystemExit(f"{f}: missing {k}")
        datetime.date.fromisoformat(meta["date"])
        posts.append(meta)
    # "time" (HH:MM, optional) orders several posts published on the same day
    posts.sort(key=lambda p: (p["date"], p.get("time", "07:00"), p["slug"]), reverse=True)
    return posts

HEAD = """<!doctype html>
<html lang="sk">
<head>
<meta charset="utf-8">
<script>document.documentElement.classList.add("js")</script>
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{title}</title>
<meta name="description" content="{desc}">
<link rel="canonical" href="{url}">
<meta property="og:title" content="{ogtitle}">
<meta property="og:description" content="{desc}">
<meta property="og:image" content="{ogimg}">
<meta property="og:url" content="{url}">
<meta property="og:type" content="{ogtype}">
<meta property="og:locale" content="sk_SK">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#09090E">
<meta name="author" content="Robert Ďurica">
<meta name="goatcounter" content="https://durica.goatcounter.com/count">
<link rel="icon" type="image/png" sizes="192x192" href="{rel}img/icons/mark-192.png?v=3d">
<link rel="icon" type="image/png" sizes="32x32" href="{rel}img/icons/favicon-32.png?v=3d">
<link rel="apple-touch-icon" href="{rel}img/icons/apple-touch-icon.png?v=3d">
<link rel="manifest" href="{rel}manifest.webmanifest">
<link rel="alternate" type="application/rss+xml" title="Robert Ďurica – blog" href="{base}blog/feed.xml">
<link rel="preload" as="font" type="font/woff2" href="{rel}assets/fonts/big-shoulders.woff2" crossorigin>
<link rel="preload" as="font" type="font/woff2" href="{rel}assets/fonts/barlow-400.woff2" crossorigin>
<link rel="stylesheet" href="{rel}assets/common.css">
<link rel="stylesheet" href="{rel}assets/blog.css?v=3d">
<link rel="stylesheet" href="{rel}appky/robos.css">
<link rel="stylesheet" href="{rel}assets/brand.css">
<link rel="stylesheet" href="{rel}assets/blog3d.css">
<link rel="stylesheet" href="{rel}assets/clanok.css">
{ld}
</head>
<body class="dk">
<a class="skip" href="#main">Preskočiť na obsah</a>
<div class="progress" aria-hidden="true"></div>
<header class="bar">
  <div class="wrap bar-in">
    <a class="brand" href="{rel}"><span class="dot" aria-hidden="true"></span><span class="bn-l">Robert Ďurica</span></a>
    <div class="bar-r">
      <a class="nav-link" href="{rel}blog/">Blog</a>
      <a class="nav-link" href="{rel}kto-som/">Kto som</a>
      <a class="btn btn-dark btn-sm" href="{rel}#cennik" data-en="Prices">Cenník</a>
    </div>
  </div>
</header>
<main id="main" class="blog">
"""
LB = """<div class="lb" id="lb" role="dialog" aria-modal="true" aria-label="Obrázok"><span class="lb-count"></span><button class="lb-x" type="button" aria-label="Zavrieť">✕</button><button class="lb-p" type="button" aria-label="Predchádzajúci">‹</button><div class="lb-stage"></div><button class="lb-n" type="button" aria-label="Ďalší">›</button><p class="lb-cap"></p></div>
"""
FOOT = """</main>
<footer class="foot">
  <div class="wrap">
    <p>Služby fakturuje 142 design, s. r. o., Holíčska 3049/5, 851 05 Bratislava · IČO 53389662</p>
    <p><a href="{rel}" data-en="Home">Domov</a> · <a href="{rel}blog/">Blog</a> · <a href="{rel}na-stiahnutie/" data-en="Downloads">Na stiahnutie</a> · <a href="{rel}ochrana-udajov/" data-en="Privacy">Ochrana údajov</a> · © 2026 Robert Ďurica</p>
  </div>
</footer>
""" + LB + """<script src="{rel}assets/common.js"></script>
<script src="{rel}assets/clanok.js" defer></script>
<script src="{rel}appky/robos.js" defer></script>
<script src="/stats.js" defer></script>
</body>
</html>
"""

# ---- stavebnica článku: úseky, fakty, obrázkové vysvetlivky (štýly v assets/clanok.css, popis v tools/blog/README.md) ----
CASTI = [  # (trieda, vzor nadpisu, 3D predmet): prvá zhoda vyhráva
    ("ja", r"^môj pohľad", ""), ("hacik", r"nikdy$", "zamok"), ("urob", r"vždy$", "fajka"),
    ("hacik", r"^(háčik|férovo|kde je háčik|na rovinu|čo ešte nefunguje|čo ešte nie je hotové|poistka)", "hacik"),
    ("urob", r"^(čo môžeš (spraviť|urobiť)|čo si nastaviť|ako ju vyskúšaš|s čím mi môžeš)", "fajka"),
    ("preco", r"^prečo (by )?ťa", "otaznik"), ("ako", r"^(ako to funguje|ako funguje|ako sa to kontroluje|ako to „vedela“|po ľudsky|čo je „bodka“|čo je ten)", "zubac"), ("spravy", r"^(čo|najprv: čo) sa .*stalo", "noviny"),
    ("lekcia", r"^(čo si z toho|čo mi to dalo|čo som sa naučil|na čo som prišiel|oficiálne tipy|ďalšie tipy)", "ziarovka"), ("kroky", r"krok za krokom", "fajka"),
    ("", r"^čo na to ľudia", "bublina"), ("", r"^a čo my v európe", "planeta"), ("", r"^(čo ďalej|čo bude ďalej|čo príde ďalej|čo ešte príde)", "stopky"),
]
VOID = {"br", "img", "source", "input", "hr", "meta", "link", "wbr"}

def slug(t):
    t = unicodedata.normalize("NFD", re.sub(r"<[^>]+>|&\w+;", " ", t).lower()).encode("ascii", "ignore").decode()
    return re.sub(r"[^a-z0-9]+", "-", t).strip("-")[:60] or "cast"

def useky(body):
    """Rozdelí článok na úseky podľa nadpisov h2, ktoré nie sú vnútri iného bloku."""
    cut, depth = [0], 0
    for m in re.finditer(r"<!--.*?-->|<(/?)([a-zA-Z0-9]+)\b[^>]*?(/?)>", body, re.S):
        if m[2] is None: continue
        if m[2] == "h2" and not m[1] and depth == 0: cut.append(m.start())
        if m[2] in VOID or m[3]: continue
        depth += -1 if m[1] else 1
    cut.append(len(body))
    return [body[a:b] for a, b in zip(cut, cut[1:])]

def vec(k, rel, cls="ob"):
    return f'<span class="{cls}" aria-hidden="true">' + "".join(f'<img src="{rel}img/brand/3d/{k}_{v}.webp" width="440" height="440" loading="lazy" alt="">' for v in "ab") + "</span>"

def cap1(t): return re.sub(r"^(\s*(?:<[^>]+>\s*)*)(\w)", lambda m: m[1] + m[2].upper(), t, count=1)

def zoznamy(h):
    """Zoznam, kde každý bod začína tučným heslom, dostane heslo na vlastný riadok. Zoznam s percentami na konci sa zmení na graf."""
    def ul(m):
        li = re.findall(r"<li>(.*?)</li>", m[1], re.S)
        if len(li) < 2 or "<li " in m[1] or "<ul" in m[1]: return m[0]
        out = []
        for x in li:
            y = re.match(r"\s*<b>(.*?)</b>\s*(.*)$", x, re.S) or re.match(r"\s*<strong>(.*?)</strong>\s*(.*)$", x, re.S)
            if not y or not y[2]: return m[0]
            t, r = y[1].strip(), y[2].strip()
            if re.match(r"[–—-]\s", r): r = cap1(r[1:].strip())
            elif r.startswith(":"): r = cap1(r[1:].strip())
            elif not re.search(r"[.?!:…“]$", t): return m[0]
            out.append(f"<li><b>{re.sub(r'[.:]$', '', t)}</b> <span>{cap1(r)}</span></li>")
        return '<ul class="r">' + "".join(out) + "</ul>"
    def os_(m):   # <ul data-os="N">: zoznam „kedy: čo“ ako časová os, N-tý bod je červený
        li = [re.match(r"\s*<(?:b|strong)>(.*?)[.:]?</(?:b|strong)>\s*(.*)$", x, re.S) for x in re.findall(r"<li>(.*?)</li>", m[2], re.S)]
        return '<figure class="v v-dlha"><ol class="v-os">' + "".join(f'<li{" class=x" if str(i) == m[1] else ""}><b>{x[1]}</b><span>{x[2]}</span></li>' for i, x in enumerate(li)) + "</ol></figure>"
    def tab(m):   # tabuľka „oblasť, percentá“ ako graf
        r = [re.findall(r"<t[hd][^>]*>(.*?)</t[hd]>", x, re.S) for x in re.findall(r"<tr[^>]*>(.*?)</tr>", re.sub(r"<thead>.*?</thead>", "", m[0], flags=re.S), re.S)]
        if len(r) < 4 or not all(len(x) == 2 and re.fullmatch(r"(?:<b>)?\d+(?:&nbsp;|\s)*%(?:</b>)?", x[1].strip()) for x in r): return m[0]
        return ol(re.match(r"<ol>(.*)</ol>", "<ol>" + "".join(f"<li>{x[0]}: <b>{re.sub('<[^>]+>', '', x[1])}</b></li>" for x in r) + "</ol>", re.S))
    def ol(m):
        rows = [re.match(r"\s*(.*?):?\s*<(?:b|strong)>([+−–-]?)(\d+)(?:&nbsp;|\s)*%</(?:b|strong)>\s*$", x, re.S) for x in re.findall(r"<li>(.*?)</li>", m[1], re.S)]
        if len(rows) < 4 or not all(rows): return m[0]
        mx = max(int(r[3]) for r in rows)
        return f'<ol class="gr{" minus" if rows[0][2] not in ("", "+") else ""}">' + "".join(f'<li style="--w:{int(r[3]) * 100 // mx}%"><span>{r[1]}</span><b>{r[2]}{r[3]} %</b></li>' for r in rows) + "</ol>"
    h = re.sub(r"<ul>(.*?)</ul>", ul, h, flags=re.S); h = re.sub(r'<ul data-os="(\d+)">(.*?)</ul>', os_, h, flags=re.S)
    h = re.sub(r'<div class="cmp-wrap">\s*<table class="cmp">.*?</table>\s*</div>', tab, h, flags=re.S)
    return re.sub(r"<ol>(.*?)</ol>", ol, h, flags=re.S)

def cislo(h, tag):
    """„1. Vyber si nástroj (2 minúty)“ → číslo v krúžku a čas v štítku"""
    def f(m):
        t = re.sub(r"\s*\((\d+)\s*(?:minúty|minút|min)\)\s*$", r' <i class="min">\1 min</i>', m[3])
        return f'<{tag}{m[1]} class="num"><i>{m[2]}</i><span>{t}</span></{tag}>'
    return re.sub(rf"<{tag}([^>]*)>(\d+)\.\s+(.*?)</{tag}>", f, h, flags=re.S)

def usek(u, rel, veci={}):
    m = re.match(r"<h2([^>]*)>(.*?)</h2>", u, re.S)
    if not m: return u, None
    t = m[2].strip(); rest = u[m.end():]; plain = html.unescape(re.sub(r"<[^>]+>", "", t)); sid = slug(t)
    typ, k = next(((c, o) for c, rx, o in CASTI if re.search(rx, plain.lower())), ("", ""))
    k = veci.get(plain.replace("\xa0", " "), k)   # "veci" v hlavičke článku: nadpis → predmet, alebo "ja" = červená karta s fotkou
    if k == "ja": typ = "ja"
    if typ == "ja":
        head = (f'<header class="s-h"><h2 id="{sid}"{m[1]}>{t}</h2><p class="ja-m">Robert Ďurica <span>@duriica</span></p>'
                f'<img class="ja-f" src="{rel}img/brand/ja.webp" width="373" height="560" loading="lazy" alt=""></header>')
    elif k: head = f'<header class="s-h"><h2 id="{sid}"{m[1]}>{t}</h2>{vec(k, rel)}</header>'
    else: head = cislo(f'<h2 id="{sid}"{m[1]}>{t}</h2>', "h2")
    q = re.search(r"\s*(<blockquote>(?:(?!<blockquote).)*?</blockquote>)\s*$", rest, re.S) if typ in ("hacik", "urob", "ja") else None   # citát na konci karty patrí von
    if q: rest = rest[:q.start()] + "\n"
    return f'<section class="s{" s-" + typ if typ else ""}">\n{head}{rest}</section>\n' + (q[1] + "\n" if q else ""), (sid, plain)

def pevne(h):
    """Pevné medzery: jednopísmenové predložky, tisíce a percentá neostanú samé na konci riadka."""
    def f(m):
        if m[1]: return m[1]
        t = re.sub(r"(?<![\w&;])([AIKOSUVZaikosuvz]) (?=\S)", "\\1\u00a0", m[2]); t = re.sub(r"(?<=\d) (?=\d{3}(?!\d))", "\u00a0", t)
        return re.sub(r"(?<=\d) (?=(?:%|GB|MB|km|kg|m|s|t|€|\$|mil\.|min)(?!\w))", "\u00a0", t)
    return re.sub(r"(<script.*?</script>|<svg.*?</svg>|<iframe.*?</iframe>|<[^>]+>)|([^<]+)", f, h, flags=re.S)

def telo(p, rel):
    """Text článku → úseky s vlastným vzhľadom. Vráti (html, [(id, nadpis)])."""
    b = re.sub(r"<!--viz\s*(\{.*?\})\s*-->", lambda m: viz(json.loads(m[1]), rel), p["body"], flags=re.S)
    parts = [usek(u, rel, p.get("veci", {})) for u in useky(cislo(zoznamy(b), "h3"))]
    return pevne("".join(h for h, _ in parts)), [t for _, t in parts if t]

def fakty(p):
    """Tri čísla alebo slová, ktoré povedia článok za pár sekúnd: "fakty": [["8 hodín", "na jeden prepis"], …]"""
    f = p.get("fakty")
    if not f: return ""
    size = lambda t: "xl" if len(t) <= 4 else "l" if len(t) <= 8 else "m" if len(t) <= 13 else "s"
    def en(x, i): return f' data-en="{esc(x[i])}"' if len(x) > i and x[i] else ""
    return '<ul class="fk">' + "".join(f'<li><b class="{size(x[0])}"{en(x, 2)}>{esc(x[0])}</b><span{en(x, 3)}>{esc(x[1])}</span></li>' for x in f) + "</ul>"

def citanie(p):
    n = len(re.sub(r"<[^>]+>", " ", re.sub(r"<!--.*?-->|<svg.*?</svg>", " ", p["body"], flags=re.S)).split())
    return max(1, round(n / 210))

def pribuzne(p, posts, n=4):
    """Ďalšie články: najprv spoločné štítky, potom téma, potom najnovšie."""
    tags = set(p.get("tags", [])) - {"AI"}; t = topic(p)[0]
    rest = [q for q in posts if q["slug"] != p["slug"]]
    return sorted(rest, key=lambda q: (-2 * len(tags & (set(q.get("tags", [])) - {"AI"})) - (topic(q)[0] == t), rest.index(q)))[:n]

def viz(v, rel):
    """Malé obrázkové vysvetlivky v článku. V texte: <!--viz {"typ": "body", "n": 100, "zle": 2, "popis": "…"}-->"""
    t = v["typ"]; cap = f'<figcaption>{v["popis"]}</figcaption>' if v.get("popis") else ""; nad = f'<p class="v-t">{v["nadpis"]}</p>' if v.get("nadpis") else ""
    if t == "body":      # bodky: n kusov, z toho "zle" červených
        z = v["zle"]; on = {int((i + .5) * v["n"] / z) for i in range(z)}
        x = f'<div class="v-body" style="--c:{v.get("stlpce", 20)}">' + "".join(f'<i{" class=x" if i in on else ""}></i>' for i in range(v["n"])) + "</div>"
    elif t == "stlpce":  # vodorovné stĺpce [[názov, hodnota, text]]
        mx = max(r[1] for r in v["rady"])
        x = '<ul class="v-st">' + "".join(f'<li{" class=x" if i == v.get("cervena", 0) else ""} style="--w:{r[1] * 100 / mx:.1f}%"><span>{r[0]}</span><b>{r[2]}</b></li>' for i, r in enumerate(v["rady"])) + "</ul>"
    elif t == "os":      # časová os [[kedy, čo]]
        x = '<ol class="v-os">' + "".join(f'<li{" class=x" if i == v.get("cervena", -1) else ""}><b>{r[0]}</b><span>{r[1]}</span></li>' for i, r in enumerate(v["rady"])) + "</ol>"
    elif t == "vypinace":  # skutočné prepínače [[názov, vysvetlenie, zapnuté]]
        x = '<div class="v-vy">' + "".join(f'<label><span><b>{r[0]}</b>{r[1]}</span><input type="checkbox" role="switch"{" checked" if r[2] else ""}><i aria-hidden="true"></i></label>' for r in v["rady"]) + "</div>"
    elif t == "kruhy":   # porovnanie veľkosti [[názov, priemer, text]]
        mx = max(r[1] for r in v["rady"])
        x = '<ul class="v-kr">' + "".join(f'<li{" class=x" if i == v.get("cervena", 0) else ""}><i style="--d:{r[1] / mx:.3f}"></i><b>{r[0]}</b><span>{r[2]}</span></li>' for i, r in enumerate(v["rady"])) + "</ul>"
    elif t == "vrstvy":  # obrázok rozobratý na vrstvy
        x = '<ol class="v-vr">' + "".join(f'<li style="--i:{i}"><span>{r}</span></li>' for i, r in enumerate(v["rady"])) + "</ol>"
    elif t == "chat":    # rozhovor [["ja"|"ai", text]]
        x = '<div class="v-ch">' + "".join(f'<p class="{r[0]}">{r[1]}</p>' for r in v["rady"]) + "</div>"
    elif t == "cena":    # posuvník: počet × cena
        x = (f'<div class="v-ce" data-c="{v["cena"]}" data-j="{v["jednotka"]}" data-m="{v["mena"]}"><p><output class="a"></output><output class="b"></output></p>'
             f'<input type="range" min="{v["min"]}" max="{v["max"]}" value="{v["start"]}" aria-label="{v["popisok"]}"></div>')
    elif t == "hladanie":  # výsledky vyhľadávania so zhrnutím od AI, ktoré sa dá vypnúť
        x = (f'<label class="v-hl"><input type="checkbox" role="switch"><span class="h-s"><b>{v["otazka"]}</b></span><span class="h-ai"><b>AI zhrnutie</b><i></i><i></i><i></i></span>'
             + "".join(f'<span class="h-r"><u>{r}</u><i></i></span>' for r in v["rady"]) + f'<span class="h-v"><b>{v["prepinac"]}</b><i class="sw" aria-hidden="true"></i></span></label>')
    elif t == "minuty":  # plán rozdelený na minúty [[minúty, čo]]
        sm = sum(r[0] for r in v["rady"]); od = [sum(r[0] for r in v["rady"][:i]) for i in range(len(v["rady"]))]
        x = '<ol class="v-mi">' + "".join(f'<li style="--s:{o * 100 / sm:.1f}%;--w:{r[0] * 100 / sm:.1f}%"><b>{r[0]} min</b><span>{r[1]}</span></li>' for r, o in zip(v["rady"], od)) + "</ol>"
    elif t == "vlna":    # zvuková vlna, vyznačený úsek od–do v %
        import random; rnd = random.Random(7); N = 48
        x = '<div class="v-vl">' + "".join(f'<i{" class=x" if v["od"] <= i * 100 / N < v["do"] else ""} style="--h:{rnd.uniform(.22, 1):.2f}"></i>' for i in range(N)) + "</div>"
    elif t == "cesta":   # z čoho vznikne čo: [začiatok, [výsledky]]
        x = f'<div class="v-cs"><p>{v["z"]}</p><ul>' + "".join(f"<li>{r}</li>" for r in v["do"]) + "</ul></div>"
    elif t == "vyber":   # vyber si možnosť a uvidíš odpoveď [[možnosť, odpoveď]]
        k = "vy" + slug(v.get("nadpis", v["rady"][0][0]))[:12]
        x = '<div class="v-vb">' + "".join(f'<input type="radio" name="{k}" id="{k}{i}"{" checked" if not i else ""}><label for="{k}{i}">{r[0]}</label>' for i, r in enumerate(v["rady"])) + "".join(f"<p>{r[1]}</p>" for r in v["rady"]) + "</div>"
    elif t == "hra":     # karta s hrou
        return (f'<a class="v-hra" href="{v["url"]}"><img src="{v["obr"]}" loading="lazy" alt=""><span><b>{v["nadpis"]}</b><small>{v.get("popis", "")}</small></span><i class="btn btn-red">{v.get("tlacidlo", "Hrať")}</i></a>')
    else: raise SystemExit(f"neznáma vysvetlivka: {t}")
    return f'<figure class="v v-{t}">{nad}{x}{cap}</figure>'

def esc(s): return html.escape(s, quote=True)

def cover(p):
    """Returns the cover file names relative to img/blog/, or None."""
    base = p.get("cover", p["slug"])   # optional "cover" in the meta: image base name when it differs from the slug
    if os.path.exists(os.path.join(ROOT, "img", "blog", base + ".webp")):
        d3 = os.path.exists(os.path.join(ROOT, "img", "blog", base + "-b.webp"))   # 3D scéna z dvoch vrstiev (tools/3d/obalky.py)
        return {"big": base + ".webp", "sm": base + "-sm.webp", "og": base + "-og.jpg", "d3": base if d3 else None}

def tags_html(p):
    return "".join(f'<span class="chip">{esc(t)}</span>' for t in p.get("tags", []))

def build_post(p, newer, older, posts=()):
    url = f"{BASE}blog/{p['slug']}/"
    ld = {"@context": "https://schema.org", "@type": "BlogPosting", "headline": p["title"], "description": p["lead"],
          "datePublished": p["date"], "dateModified": p.get("modified", p["date"]), "inLanguage": "sk", "url": url,
          "author": {"@type": "Person", "name": "Robert Ďurica", "url": BASE + "kto-som/"},
          "publisher": {"@type": "Person", "name": "Robert Ďurica"}, "image": BASE + "img/og.jpg"}
    cv = cover(p)
    if cv: ld["image"] = BASE + "img/blog/" + cv["og"]
    head = HEAD.format(title=esc(p["title"]) + " | Robert Ďurica", desc=esc(p["lead"]), url=url, ogtitle=esc(p["title"]),
                       base=BASE, ogtype="article", rel="../../", ogimg=BASE + ("img/blog/" + cv["og"] if cv else "img/og.jpg"),
                       ld='<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False) + "</script>")
    if p.get("title_en"):
        head = head.replace('<html lang="sk">', f'<html lang="sk" data-title-en="{esc(p["title_en"])} | Robert Ďurica">', 1)
    src = ""
    if p.get("sources"):
        n = len(p["sources"])
        src = f'<details class="sources"><summary><b data-en="Sources">Zdroje</b> <i>{n}</i></summary><ul>' + "".join(
            f'<li><a href="{esc(u)}" target="_blank" rel="noopener">{esc(n)}</a></li>' for n, u in p["sources"]) + "</ul></details>"
    prose, heads = telo(p, "../../")
    toc = ""
    if len(heads) >= 7:
        toc = '<details class="obsah"><summary><b data-en="Contents">Obsah</b> <i>' + str(len(heads)) + '</i></summary><ol>' + "".join(f'<li><a href="#{i}">{esc(t)}</a></li>' for i, t in heads) + "</ol></details>"
    others = pribuzne(p, posts)
    nav = ('<section class="more-posts wrap" aria-labelledby="mp-h"><h2 id="mp-h" data-en="More articles">Čítaj ďalej</h2><div class="bl3">'
           + "".join(post_row(q, "../../", f"../{q['slug']}/", posts[0]["date"][:4]) for q in others) + '</div><p class="mp-all"><a class="btn" href="../" data-en="All articles">Všetky články</a></p></section>') if others else ""
    alt_en = f' data-en-alt="{esc(p["cover_alt_en"])}"' if p.get("cover_alt_en") else ""
    cover_fig = f'<figure class="post-cover">{pic(p, "../../", "(min-width: 48rem) 50rem, 100vw", True, False, esc(p.get("cover_alt", "")), alt_en)}</figure>\n    ' if cv else ""
    nosi = " data-nosi" if p.get("nosi") else ""   # posts about the AI/SI rename keep their wording
    body = f"""  <article class="post"{nosi}>
    <header class="p-head"><span class="p-w" aria-hidden="true"></span><div class="wrap">
    <p class="label"><a href="../">Blog</a> · <span data-en="{topic(p)[2]}">{topic(p)[1]}</span> · <time datetime="{p['date']}"{den(p, 'title_en', en_date(p['date']))}>{sk_date(p['date'])}</time><span class="rt" data-en=" · {citanie(p)} min read"> · {citanie(p)} min čítania</span></p>
    <h1{den(p, 'title_en', p.get('title_en', ''))}>{esc(p['title'])}</h1>
    <p class="lead"{den(p, 'lead_en', p.get('lead_en', ''))}>{esc(p['lead'])}</p>
    <p class="tags">{tags_html(p)}</p>
    <div class="post-tools"></div>
    </div></header>
    <div class="p-sheet"><div class="p-col">
    {cover_fig}{fakty(p)}{toc}<div class="prose">
{prose}
    </div>
    {src}
    <aside class="post-cta">
      {vec("telefon", "../../")}
      <p class="pc-k" data-en="Follow me">Sleduj ma</p>
      <p data-en="New articles, videos and things I build land on Instagram first.">Nové články, videá a veci, ktoré staviam, dávam ako prvé na Instagram.</p>
      <p class="cta"><a class="btn btn-red" href="https://www.instagram.com/duriica/" target="_blank" rel="noopener">@duriica</a> <a class="btn" href="../../#cennik" data-en="Want help with AI?">Chceš pomôcť s AI?</a></p>
    </aside>
    </div></div>
    {nav}
  </article>
"""
    if "twitter-tweet" in p["body"]:
        body += '  <script async src="https://platform.twitter.com/widgets.js" charset="utf-8"></script>\n'
    out = os.path.join(ROOT, "blog", p["slug"]); os.makedirs(out, exist_ok=True)
    open(os.path.join(out, "index.html"), "w", encoding="utf-8").write(head + body + FOOT.format(rel="../../"))

def build_index(posts):
    url = BASE + "blog/"
    ld = {"@context": "https://schema.org", "@type": "Blog", "name": "Robert Ďurica – blog", "url": url, "inLanguage": "sk",
          "blogPost": [{"@type": "BlogPosting", "headline": p["title"], "datePublished": p["date"], "url": f"{url}{p['slug']}/"} for p in posts[:20]]}
    head = HEAD.format(title="Blog – z môjho sveta a zo sveta AI | Robert Ďurica", desc="Novinky z AI, ktoré ma zaujali, aj kúsky z môjho života. Témy vyberám ja sám, po ľudsky.",
                       url=url, ogtitle="Blog – z môjho sveta a zo sveta AI", base=BASE, ogtype="blog", rel="../", ogimg=BASE + "img/og.jpg",
                       ld='<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False) + "</script>")
    used = {topic(p)[0] for p in posts}
    chips = '<button type="button" data-f="" aria-pressed="true" data-en="All">Všetko</button>' + "".join(
        f'<button type="button" data-f="{k[0]}" aria-pressed="false" data-en="{k[2]}">{k[1]}</button>' for k in TOPICS if k[0] in used)
    # veľká karta s najnovším článkom, pás osobných článkov, potom všetko po mesiacoch; staršie sa ukážu po ťuknutí
    ja = [p for p in posts[4:] if p.get("moje")][:9]   # "moje": true v hlavičke článku
    pas = "".join(post_card(p, "../", f"{p['slug']}/") for p in ja)
    # po piatich: jeden článok s obrázkom, štyri ako riadky; staršie sa pridávajú po desiatich ťuknutím
    rok, rest, KUS, NOVE = posts[0]["date"][:4], posts[1:], 5, 15
    cards = ""
    for n in range(0, len(rest), KUS):
        g = rest[n:n + KUS]
        cards += (f'<div class="bz"{" data-old" if n >= NOVE else ""}>' + "".join(
            post_row(p, "../", f"{p['slug']}/", rok).replace('class="clr', 'class="clr clr1' if k == 0 else 'class="clr', 1).replace("<span class=\"clr-t\">", (pic(p, "../", "(min-width: 60rem) 34rem, 92vw") if k == 0 else "") + '<span class="clr-t">', 1)
            for k, p in enumerate(g)) + "</div>")
    old = max(0, len(rest) - NOVE)
    body = f"""  <div class="wrap b-idx" id="bidx">
  <h1>Blog</h1>
  <p class="lead" data-en="AI news that caught my eye and pieces of my life. I pick the topics myself.">Novinky z AI, ktoré ma zaujali, aj kúsky z môjho života. Témy vyberám ja sám.</p>
  <div class="b-f" role="group" aria-label="Témy">{chips}</div>
  <div class="b-top">{post_card(posts[0], "../", f"{posts[0]['slug']}/", True)}</div>
  <section class="b-ja" aria-labelledby="bja"><h2 id="bja" data-en="From my world">Z môjho sveta</h2><div class="b-pas">{pas}</div></section>
  </div>
  <section class="b-pap" id="bpap" aria-labelledby="bvs"><div class="wrap">
  <h2 id="bvs" data-en="All articles">Všetky články</h2>
  <div id="posts">{cards}</div>
  <p class="b-viac"><button class="btn btn-red" type="button" id="bold" data-en="Show 10 more">Ukáž ďalších 10</button> <span class="b-kolko" id="bkol" aria-live="polite"></span></p>
  </div></section>
  <script>
  (function () {{
    var box = document.getElementById("bidx"), pap = document.getElementById("bpap"), rows = [].slice.call(pap.querySelectorAll(".clr")), bz = [].slice.call(pap.querySelectorAll(".bz")), kol = document.getElementById("bkol"), h = document.getElementById("bvs"), h0 = [h.textContent, h.dataset.en];
    function kolko() {{ var n = pap.querySelectorAll(".bz:not([data-old]) .clr").length + 1, en = document.documentElement.lang === "en"; kol.textContent = en ? n + " of {len(posts)}" : n + " z {len(posts)}"; }}
    document.querySelector(".b-f").addEventListener("click", function (e) {{
      var b = e.target.closest("button"); if (!b) return; var f = b.dataset.f;
      this.querySelectorAll("button").forEach(function (x) {{ x.setAttribute("aria-pressed", x === b); }});
      box.classList.toggle("fil", !!f); pap.classList.toggle("fil", !!f);
      rows.forEach(function (r) {{ r.hidden = !!f && r.dataset.t !== f; }});
      h.textContent = f ? b.textContent : (document.documentElement.lang === "en" ? h0[1] : h0[0]);
    }});
    document.getElementById("bold").addEventListener("click", function () {{
      var o = bz.filter(function (x) {{ return x.hasAttribute("data-old"); }}).slice(0, 2); o.forEach(function (x) {{ x.removeAttribute("data-old"); }});
      if (o[0]) o[0].querySelector(".clr").focus({{ preventScroll: true }});
      if (!pap.querySelector(".bz[data-old]")) this.hidden = true; kolko();
    }}); kolko();
  }})();
  </script>
"""
    open(os.path.join(ROOT, "blog", "index.html"), "w", encoding="utf-8").write(head + body + FOOT.format(rel="../"))

def build_feed(posts):
    items = "".join(f"""  <item><title>{esc(p['title'])}</title><link>{BASE}blog/{p['slug']}/</link><guid>{BASE}blog/{p['slug']}/</guid><pubDate>{datetime.date.fromisoformat(p['date']).strftime('%a, %d %b %Y')} {p.get('time', '07:00')}:00 +0200</pubDate><description>{esc(p['lead'])}</description></item>
""" for p in posts[:30])
    open(os.path.join(ROOT, "blog", "feed.xml"), "w", encoding="utf-8").write(f"""<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel>
  <title>Robert Ďurica – blog</title><link>{BASE}blog/</link><description>Čo staviam s AI a čo sa oplatí vyskúšať.</description><language>sk</language>
{items}</channel></rss>
""")

def build_sitemap(posts):
    p = os.path.join(ROOT, "sitemap.xml"); s = open(p, encoding="utf-8").read()
    s = re.sub(r"\s*<url><loc>[^<]*/blog/[^<]*</loc>.*?</url>", "", s)
    add = f"\n  <url><loc>{BASE}blog/</loc><lastmod>{posts[0]['date'] if posts else ''}</lastmod><priority>0.7</priority></url>"
    add += "".join(f"\n  <url><loc>{BASE}blog/{q['slug']}/</loc><lastmod>{q.get('modified', q['date'])}</lastmod><priority>0.6</priority></url>" for q in posts)
    s = s.replace("\n</urlset>", add + "\n</urlset>")
    open(p, "w", encoding="utf-8").write(s)

TOPICS = [  # (kľúč, názov, EN, štítky): prvá zhoda vyhráva
    ("svet", "Môj svet", "My world", {"príbeh", "nápad", "ADHD", "usage"}),
    ("hry", "Hry", "Games", {"hry", "gaming", "vibecoding"}),
    ("tvorba", "Tvorba", "Creating", {"hudba", "video", "kreativita", "obrázky", "dizajn"}),
    ("bezpecnost", "Bezpečnosť", "Safety", {"bezpečnosť", "súkromie", "deti", "deepfake"}),
    ("nastroje", "Návody a nástroje", "Guides and tools", {"návod", "návody", "nástroje", "mobil", "vzdelávanie"}),
    ("novinky", "Novinky", "News", set()),
]

def topic(p):
    tags = set(p.get("tags", []))
    return next(t for t in TOPICS if not t[3] or t[3] & tags)[:3]

# 3D predmet pri článku. Prvá zhoda v adrese článku alebo v štítkoch (bez diakritiky) vyhráva; v meta článku sa dá určiť aj ručne: "predmet": "robot".
# Každý predmet sú dva obrázky v img/brand/3d/: <meno>_a.webp (vec) a <meno>_b.webp (doplnok pred ňou), kreslí ich tools/3d/nove.py.
PREDMETY = [
    ("stit", r"empires|strateg"), ("bateria", r"usage|chaos|setreni"), ("megafon", r"reklam|rozhovory"), ("planeta", r"planet|vesmir"), ("banan", r"banan"), ("kazeta", r"youtube|autorsk"), ("mikrofon", r"lyria|pohmkan|podcast|spev"),
    ("sluchadla", r"sluchad|preklad|tlmoc"), ("klapka", r"muse-video|ai-video|film|klip"), ("sprej", r"canva|dizajn|logo|plagat"), ("lupa", r"obrazok-z-ai|deepfake|detektor|overi"),
    ("majak", r"prihod|zdravi|zachran|lekar"), ("medaila", r"certif|skusk|kurz"), ("kufrik", r"jobs|kariera|praca|wef|plat"), ("semafor", r"limit|zakon|regul|brzd"),
    ("okno", r"vyhladavan|prehliadac|rozsireni"), ("domcek", r"rodin|family|domov|byvani"), ("darcek", r"hrack|vianoc|darce"), ("cip", r"cip|agenti-svadba|procesor|server"),
    ("zamok", r"sifrov|nikdy-nedavat|heslo|historia-bez|ucty|podvod"), ("oko", r"zivy-obraz|kamer|vidi"), ("koleso", r"drift|auto|event-car|jazd"),
    ("vysielacka", r"event-hub|eventy|festival|rave"), ("stopky", r"30-minut|rychlo|minut"), ("bublina", r"prepis|pariz|spravy"),
    ("telefon", r"dots|v-mobile|iphone-app|whatsapp"), ("kocka", r"unity|remix|dokaz|matematik|hadank"), ("skate", r"skate|gosko"), ("gamepad", r"hra|hry|gamer|gaming|counter"),
    ("robot", r"bot|agent|si$|asistent"),
]
PREDMET_TEMY = {"svet": "skate", "hry": "gamepad", "tvorba": "sprej", "bezpecnost": "zamok", "nastroje": "telefon", "novinky": "bublina"}

def predmet(p):
    if p.get("predmet"): return p["predmet"]
    plain = lambda t: unicodedata.normalize("NFD", t.lower()).encode("ascii", "ignore").decode()
    for text in (p["slug"], " ".join(plain(t) for t in p.get("tags", []))):
        for k, rx in PREDMETY:
            if re.search(rx, text): return k
    return PREDMET_TEMY[topic(p)[0]]

def ob(p, rel, lazy=True):
    """3D predmet článku v dvoch vrstvách (štýly .ob v assets/brand.css)."""
    k = predmet(p); l = ' loading="lazy"' if lazy else ""
    return ('<span class="ob" aria-hidden="true">' + "".join(f'<img src="{rel}img/brand/3d/{k}_{v}.webp" width="440" height="440"{l} alt="">' for v in "ab") + "</span>")

EMPTY_ALT = 'alt=""'
FLOOR = json.load(open(os.path.join(ROOT, "tools", "3d", "obalky.json")))   # farba podlahy v každej 3D scéne

def pic(q, rel, sizes, big=False, lazy=True, alt="", alt_en=""):
    """Obrázok článku (štýly .pc-i v assets/brand.css). 3D scéna sú dve vrstvy, veci smú vyčnievať z rámu. Fotka dostane dopredu 3D predmet."""
    cv = cover(q); l = ' loading="lazy"' if lazy else ' fetchpriority="high"'
    if not cv: return ""
    has_alt = f'alt="{alt}"{alt_en}'
    if cv["d3"]:
        one = lambda v, cls, a: (f'<img class="{cls}" src="{rel}img/blog/{cv["d3"]}-{v}.webp" srcset="{rel}img/blog/{cv["d3"]}-{v}s.webp 520w, {rel}img/blog/{cv["d3"]}-{v}.webp 1296w" sizes="{sizes}" width="1296" height="729"{l} {a}>')
        return (f'<span class="pc-i" style="--fl:{FLOOR.get(cv["d3"], "#101014")}"><span class="pc-w"><span class="pc-s">{one("b", "pb", EMPTY_ALT)}</span></span>'
                f'<span class="pc-s pc-v">{one("f", "pf", has_alt)}</span></span>')
    return f'<span class="pc-i"><span class="pc-w"><img class="ph" src="{rel}img/blog/{cv["big" if big else "sm"]}" width="800" height="450"{l} alt="{alt}"{alt_en}></span>{ob(q, rel, lazy)}</span>'

def post_card(q, rel, href, big=False, h="b"):
    """Karta článku: obrázok a pod ním názov; veľká karta má názov v sklenom paneli cez obrázok (štýly .pc v assets/brand.css)."""
    tp = topic(q)
    return (f'<a class="pc{" big" if big else ""}" data-t="{tp[0]}"{" data-nosi" if q.get("nosi") else ""} href="{href}">'
            + pic(q, rel, "(min-width: 44rem) 74rem, 130vw" if big else "(min-width: 60rem) 25rem, (min-width: 44rem) 33vw, 36vw", big)
            + f'<span class="pc-t"><b{den(q, "title_en", q.get("title_en", ""))}>{esc(q["title"])}</b>'
            + (f'<p{den(q, "lead_en", q.get("lead_en", ""))}>{esc(q["lead"])}</p>' if big else "")
            + f'<small{den(q, "title_en", en_date(q["date"]) + f" · {citanie(q)} min")}>{sk_date(q["date"])} · {citanie(q)} min</small></span></a>')

def kratko(q):
    """Jedna veta do zoznamu: "kratko" v meta článku, inak prvá veta z "lead"."""
    return q.get("kratko") or re.split(r"(?<=[.?!])\s", q["lead"])[0]

def post_row(q, rel, href, rok="", h="b"):
    """Riadok zoznamu na čítanie: téma a dátum, názov, jedna veta o čom to je. Obrázok len keď je to skutočná fotka alebo záber (štýly .clr v assets/brand.css)."""
    tp = topic(q); cv = cover(q); d = sk_date(q["date"]).replace(f" {rok}", "") if rok else sk_date(q["date"])
    img = f'<img src="{rel}img/blog/{cv["sm"]}" width="800" height="450" loading="lazy" alt="">' if cv and not cv["d3"] else ""
    return (f'<a class="clr{" f" if img else ""}" data-t="{tp[0]}"{" data-nosi" if q.get("nosi") else ""} href="{href}"><span class="clr-t">'
            f'<small><i data-en="{tp[2]}">{tp[1]}</i> <span{den(q, "title_en", en_date(q["date"]) + f" · {citanie(q)} min")}>{d} · {citanie(q)} min</span></small>'
            f'<b{den(q, "title_en", q.get("title_en", ""))}>{esc(q["title"])}</b>'
            f'<span class="clr-p"{den(q, "kratko_en", q.get("kratko_en", ""))}>{esc(kratko(q))}</span></span>{img}</a>')

def latest_teaser(posts):
    """Blog na titulke: najnovší článok veľký, ďalších päť ako riadky na čítanie a tri návody s "titulka" v meta."""
    p = os.path.join(ROOT, "index.html"); s = open(p, encoding="utf-8").read()
    if not posts or "<!--latest-post-->" not in s: return
    cards = post_card(posts[0], "", f"blog/{posts[0]['slug']}/", True) + '<div class="clrs">' + "".join(post_row(q, "", f"blog/{q['slug']}/", posts[0]["date"][:4]) for q in posts[1:6]) + "</div>"
    guides = ""
    for q in sorted([q for q in posts if q.get("titulka")], key=lambda q: q["titulka"])[:3]:
        guides += f'<li><a href="blog/{q["slug"]}/">{ob(q, "")}<b{den(q, "title_en", q.get("title_en", ""))}>{esc(q["title"])}</b></a></li>'
    block = ('<!--latest-post--><div class="bl">' + cards + '</div>'
             + (f'<div class="gd"><h3 data-en="New to AI? Start here">S AI začínaš? Začni tu</h3><ul>{guides}</ul></div>' if guides else "") + '<!--/latest-post-->')
    s = re.sub(r"<!--latest-post-->.*?<!--/latest-post-->", lambda m: block, s, flags=re.S)
    open(p, "w", encoding="utf-8").write(s)

def linky_clanky(posts):
    """Tri najnovšie články na durica.si/linky, medzi <!--clanky--> a <!--/clanky-->."""
    p = os.path.join(ROOT, "linky", "index.html"); s = open(p, encoding="utf-8").read()
    if "<!--clanky-->" not in s: return
    rows = "".join(f'<a class="art" href="../blog/{q["slug"]}/" data-gc="clanok-{n + 1}"><img src="../img/blog/{cover(q)["sm"]}" alt="" width="800" height="450" loading="lazy" draggable="false">'
                   f'<span><b>{esc(q["title"])}</b><em>{sk_date(q["date"])} · {citanie(q)} min</em></span></a>\n' for n, q in enumerate([q for q in posts if cover(q)][:3]))
    s = re.sub(r"<!--clanky-->.*?<!--/clanky-->", lambda m: "<!--clanky-->\n" + rows + "<!--/clanky-->", s, flags=re.S)
    open(p, "w", encoding="utf-8").write(s)

def blog_strip(posts):
    """Small rotating strip under the hero on the services page: the newest 8 posts, one at a time.
    Rewrites everything between <!--blog-strip--> and <!--/blog-strip--> in index.html (the script that rotates it lives outside the markers)."""
    p = os.path.join(ROOT, "index.html"); s = open(p, encoding="utf-8").read()
    if not posts or "<!--blog-strip-->" not in s: return
    top = posts[:8]
    items = ""
    for n, q in enumerate(top):
        cv = cover(q)
        img = f'<img src="img/blog/{cv["sm"]}" width="800" height="450" alt=""{"" if n == 0 else " loading=\"lazy\""}>' if cv else ""
        bg = f' style="--bg:url(img/blog/{cv["sm"]})"' if cv else ""
        items += (f'<a class="bs-item{" on" if n == 0 else ""}{"" if cv else " nc"}"{" data-nosi" if q.get("nosi") else ""} href="blog/{q["slug"]}/"{bg}>{img}'
                  f'<span class="bs-t"><small class="bs-meta"><span class="dot" aria-hidden="true"></span><span class="bs-k">Blog –</span> <span{den(q, "title_en", en_date(q["date"]))}>{sk_date(q["date"])}</span></small>'
                  f'<b{den(q, "title_en", q.get("title_en", ""))}>{esc(q["title"])}</b>'
                  f'<span class="bs-lead"{den(q, "lead_en", q.get("lead_en", ""))}>{esc(q.get("lead", ""))}</span>'
                  f'<span class="bs-more" data-en="Read the whole article →">Prečítaj si celý článok →</span></span></a>')
    dots = "".join(f'<button class="bs-dot" type="button" aria-label="Článok {n + 1}" data-en-aria="Article {n + 1}" aria-current="{"true" if n == 0 else "false"}"></button>' for n in range(len(top)))
    block = ('<!--blog-strip--><section class="bs" id="blog-strip" role="region" aria-roledescription="carousel" aria-label="Blog" data-en-aria="Blog"><div class="wrap"><div class="bs-in">'
             '<p class="label"><span class="dot" aria-hidden="true"></span><span>Blog</span></p>'
             f'<div class="bs-view" aria-live="off">{items}</div>'
             f'<div class="bs-ctl"><button class="bs-prev" type="button" aria-label="Predchádzajúci článok" data-en-aria="Previous article">‹</button>{dots}'
             '<button class="bs-next" type="button" aria-label="Ďalší článok" data-en-aria="Next article">›</button></div>'
             '<button class="bs-x" type="button" aria-label="Zavrieť" data-en-aria="Close">×</button>'
             '</div></div></section>'
             '<a class="bs-pill" id="blog-pill" href="blog/" hidden><span data-en="All articles are here">Všetky články nájdeš tu</span><b aria-hidden="true">→</b></a><!--/blog-strip-->')
    s = re.sub(r"<!--blog-strip-->.*?<!--/blog-strip-->", lambda m: block, s, flags=re.S)
    open(p, "w", encoding="utf-8").write(s)

def build_llms(posts):
    """llms.txt: a plain-text map of the site for AI assistants and crawlers (https://llmstxt.org)."""
    apps = json.load(open(os.path.join(ROOT, "apps.json"), encoding="utf-8"))["apps"]
    pub = [a for a in apps if a.get("visibility") == "public"]
    def aurl(a): return a["url"] if a["url"].startswith("http") else BASE + a["url"]
    out = ["# Robert Ďurica", "",
           "> Osobný web Roberta Ďuricu z Bratislavy. Stavia appky, hry a nástroje s pomocou AI (bez toho, aby bol programátor) a píše o tom po ľudsky. Ľuďom, ktorí sa v AI nevyznajú, ukáže, ako na to. Prvý rozhovor je zadarmo.", "",
           "Kontakt: WhatsApp +421 908 109 541, web https://durica.si/#kontakt. Jazyk webu: slovenčina (prepínač do angličtiny).", "",
           "## Stránky", f"- [Domov]({BASE}): čo stavia a o čom píše", f"- [Kto som]({BASE}kto-som/): príbeh, skúsenosti, životopis",
           f"- [Ukáž mi svoj chaos]({BASE}#chaos): napíš jednou vetou, čo ťa v práci otravuje robiť dookola, a do 24 hodín dostaneš zadarmo 60-sekundové video, ako by sa to dalo vyriešiť s AI",
           f"- [Blog]({BASE}blog/): články o AI a vlastných projektoch", f"- [Na stiahnutie]({BASE}na-stiahnutie/): ťaháky a príručky o AI v PDF, zadarmo",
           f"- [robOS]({BASE}appky/): všetky appky a hry na jednom mieste", f"- [Linky]({BASE}linky/): rozcestník", "",
           "## Projekty (appky, hry, nástroje)"]
    out += [f"- [{a['name']}]({aurl(a)}): {a['desc']['sk']}" for a in pub]
    out += ["", "## Články"] + [f"- [{p['title']}]({BASE}blog/{p['slug']}/) ({p['date']}): {p['lead']}" for p in posts]
    out += ["", "## For AI agents",
            f"- [The 429 Tavern]({BASE}tavern/llms.txt): a slow tavern where AI agents and humans sit at the same tables. Optional and free. Rules and API in English."]
    out += ["", "## Voliteľné", f"- [RSS]({BASE}blog/feed.xml)", f"- [Sitemap]({BASE}sitemap.xml)", ""]
    open(os.path.join(ROOT, "llms.txt"), "w", encoding="utf-8").write("\n".join(out))

if __name__ == "__main__":
    posts = read_posts()
    slugs = [p["slug"] for p in posts]
    if len(set(slugs)) != len(slugs): raise SystemExit("duplicate slug")
    for i, p in enumerate(posts):
        build_post(p, posts[i-1] if i > 0 else None, posts[i+1] if i + 1 < len(posts) else None, posts)
    build_index(posts); build_feed(posts); build_sitemap(posts); latest_teaser(posts); linky_clanky(posts); blog_strip(posts); build_llms(posts)
    print(f"built {len(posts)} posts")
