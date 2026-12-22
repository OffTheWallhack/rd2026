#!/usr/bin/env python3
"""Builds the blog from tools/blog/posts/*.html (sources live outside /blog so they are not indexed as pages).

Each post file starts with a JSON header between <!--meta and -->:
  {"title": "...", "date": "2026-10-07", "slug": "...", "lead": "...", "tags": ["AI", "hry"],
   "sources": [["Forbes", "https://..."], ...]}
followed by the article body as plain HTML (<p>, <h2>, <ul>, <blockquote>).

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
<script src="{rel}appky/robos.js" defer></script>
<script src="/stats.js" defer></script>
</body>
</html>
"""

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
        src = '<aside class="sources"><p class="label">Zdroje</p><ul>' + "".join(
            f'<li><a href="{esc(u)}" target="_blank" rel="noopener">{esc(n)}</a></li>' for n, u in p["sources"]) + "</ul></aside>"
    others = [q for q in posts if q["slug"] != p["slug"]][:4]
    nav = ('<section class="more-posts wrap" aria-labelledby="mp-h"><h2 id="mp-h" data-en="More articles">Ďalšie články</h2><div class="bl3">'
           + "".join(post_card(q, "../../", f"../{q['slug']}/") for q in others) + '</div><p class="mp-all"><a class="btn" href="../" data-en="All articles">Všetky články</a></p></section>') if others else ""
    alt_en = f' data-en-alt="{esc(p["cover_alt_en"])}"' if p.get("cover_alt_en") else ""
    cover_fig = f'<figure class="post-cover">{pic(p, "../../", "(min-width: 48rem) 50rem, 100vw", True, False, esc(p.get("cover_alt", "")), alt_en)}</figure>\n    ' if cv else ""
    nosi = " data-nosi" if p.get("nosi") else ""   # posts about the AI/SI rename keep their wording
    body = f"""  <article class="post"{nosi}>
    <header class="p-head"><span class="p-w" aria-hidden="true"></span><div class="wrap">
    <p class="label"><a href="../">Blog</a> · <time datetime="{p['date']}"{den(p, 'title_en', en_date(p['date']))}>{sk_date(p['date'])}</time></p>
    <h1{den(p, 'title_en', p.get('title_en', ''))}>{esc(p['title'])}</h1>
    <p class="lead"{den(p, 'lead_en', p.get('lead_en', ''))}>{esc(p['lead'])}</p>
    <p class="tags">{tags_html(p)}</p>
    </div></header>
    <div class="p-sheet"><div class="p-col">
    {cover_fig}<div class="prose">
{p['body']}
    </div>
    {src}
    <div class="post-cta">
      <p><b data-en="Want to try something like this yourself?">Chceš si niečo také vyskúšať sám?</b> <span data-en="I’ll show you on your own stuff. The first chat is free.">Ukážem ti to na tvojich vlastných veciach. Prvý rozhovor je zadarmo.</span></p>
      <a class="btn btn-red" href="../../#cennik" data-en="See prices">Pozri cenník</a>
    </div>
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
    cards = "".join(post_card(p, "../", f"{p['slug']}/", n == 0) for n, p in enumerate(posts))
    body = f"""  <div class="wrap b-idx">
  <h1>Blog</h1>
  <p class="lead" data-en="AI news that caught my eye and pieces of my life. I pick the topics myself.">Novinky z AI, ktoré ma zaujali, aj kúsky z môjho života. Témy vyberám ja sám.</p>
  <div class="b-f" role="group" aria-label="Témy">{chips}</div>
  <div class="bl3" id="posts">{cards}</div>
  </div>
  <script>
  document.querySelector(".b-f").addEventListener("click", function (e) {{
    var b = e.target.closest("button"); if (!b) return; var f = b.dataset.f;
    this.querySelectorAll("button").forEach(function (x) {{ x.setAttribute("aria-pressed", x === b); }});
    var first = true;
    document.querySelectorAll("#posts .pc").forEach(function (c) {{ var on = !f || c.dataset.t === f; c.hidden = !on; }});
  }});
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
            + f'<small{den(q, "title_en", en_date(q["date"]))}>{sk_date(q["date"])}</small></span></a>')

def latest_teaser(posts):
    """Blog na titulke: najnovší článok veľký, ďalších šesť pod ním a tri návody s "titulka" v meta."""
    p = os.path.join(ROOT, "index.html"); s = open(p, encoding="utf-8").read()
    if not posts or "<!--latest-post-->" not in s: return
    cards = "".join(post_card(q, "", f"blog/{q['slug']}/", n == 0) for n, q in enumerate(posts[:7]))
    guides = ""
    for q in sorted([q for q in posts if q.get("titulka")], key=lambda q: q["titulka"])[:3]:
        guides += f'<li><a href="blog/{q["slug"]}/">{ob(q, "")}<b{den(q, "title_en", q.get("title_en", ""))}>{esc(q["title"])}</b></a></li>'
    block = ('<!--latest-post--><div class="bl">' + cards + '</div>'
             + (f'<div class="gd"><h3 data-en="New to AI? Start here">S AI začínaš? Začni tu</h3><ul>{guides}</ul></div>' if guides else "") + '<!--/latest-post-->')
    s = re.sub(r"<!--latest-post-->.*?<!--/latest-post-->", lambda m: block, s, flags=re.S)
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
    build_index(posts); build_feed(posts); build_sitemap(posts); latest_teaser(posts); blog_strip(posts); build_llms(posts)
    print(f"built {len(posts)} posts")
