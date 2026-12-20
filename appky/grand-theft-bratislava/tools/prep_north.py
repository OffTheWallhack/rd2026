#!/usr/bin/env python3
"""Rozšírenie mapy o pás na sever (Nové Mesto, Ružinov až po Galvaniho).

Vstup: hotová hra (world.json, far.jpg, t/*.json) + verejné dáta leumasdam/bratislava-3d
(buildings.pmtiles -> pm_north.json z pm_north.py, city_roads, land_green, water).
Výstup: OUT/ s novým world.json, far.jpg a t/ – celý svet je posunutý o DZ metrov na juh,
nové riadky dlaždíc j = 0..ROWS-1 sú na severe. Terén nového pásu je predĺžený z okraja (rovina).

Použitie:  python3 prep_north.py <priečinok hry> <pm_north.json> <leumasdam data> <OUT>
"""
import json, math, sys, os, base64, random, collections, shutil
import numpy as np
from PIL import Image, ImageDraw
from shapely.geometry import Polygon, LineString, Point, box
from shapely.ops import unary_union
from shapely.prepared import prep as sprep
from shapely.strtree import STRtree

APP, PMJ, LEU, OUT = sys.argv[1:5]
os.makedirs(OUT + 't', exist_ok=True)
random.seed(11)
ROWS = 4
wj = json.load(open(APP + 'world.json'))
m = wj['meta']
T = m['tile']; DZ = ROWS * T; W = m['w']; H0 = m['h']; H = H0 + DZ
MX, MY, LON0 = m['mx'], m['my'], m['lon0']
LAT1 = m['lat1'] + DZ / MY
CS = m['cs']; CNX = m['cnx']; CNZ0 = m['cnz']; CR = int(round(DZ / CS)); CNZ = CNZ0 + CR
WATER = m['water']; BASE = m['base']
def X(lon): return (lon - LON0) * MX
def Z(lat): return (LAT1 - lat) * MY
def q(v): return int(round(v * 10))
def plen(p): return sum(math.hypot(b[0] - a[0], b[1] - a[1]) for a, b in zip(p, p[1:]))
def area(r): return sum(r[k][0] * r[(k + 1) % len(r)][1] - r[(k + 1) % len(r)][0] * r[k][1] for k in range(len(r))) / 2
def centroid(r): return (sum(p[0] for p in r) / len(r), sum(p[1] for p in r) / len(r))
def to_shape(o, ins=()):
    try:
        p = Polygon(o, [i for i in ins if len(i) >= 3])
        if not p.is_valid: p = p.buffer(0)
        return p if not p.is_empty else None
    except Exception: return None
NEW = box(-40, -40, W + 40, DZ)          # nový pás (súradnice už posunuté)
def in_new(x, z, mg=0): return -mg <= x <= W + mg and -mg <= z < DZ

# ------------------------------------------------------------------ 1. posun pôvodného sveta
def sh(p): return [p[0], p[1] + DZ * 10]
for r in wj['road']: r['p'] = [sh(p) for p in r['p']]
for r in wj['tram']: r['p'] = [sh(p) for p in r['p']]
for r in wj['foot']: r['p'] = [sh(p) for p in r['p']]
wj['rail'] = [[sh(p) for p in r] for r in wj['rail']]
wj['cross'] = [[sh(p) for p in r] for r in wj['cross']]
wj['steps'] = [[sh(p) for p in r] for r in wj['steps']]
wj['signals'] = [sh(p) for p in wj['signals']]
wj['river'] = [[sh(p) for p in r] for r in wj['river']]
wj['pylon'] = [[sh(p) for p in r] for r in wj['pylon']]
for b in wj['tall']: b['o'] = [sh(p) for p in b['o']]
wj['zone']['z'] += DZ

# ------------------------------------------------------------------ 2. cesty a koľaje zo zoznamu mesta
def gj_lines(f):
    out = []
    for ft in json.load(open(f))['features']:
        g = ft.get('geometry')
        if not g: continue
        ls = [g['coordinates']] if g['type'] == 'LineString' else g['coordinates'] if g['type'] == 'MultiLineString' else []
        for l in ls: out.append(([(X(a), Z(b)) for a, b, *_ in l], ft.get('properties') or {}))
    return out
def runs(pts, keep):
    out, cur = [], None
    for k, kp in enumerate(keep):
        if kp:
            if cur is None: cur = [pts[k]]
            cur.append(pts[k + 1])
        elif cur is not None: out.append(cur); cur = None
    if cur is not None: out.append(cur)
    return out
city = gj_lines(LEU + 'city_roads.geojson')
# pôvodná mapa si nechala úseky do 60 m za okrajom -> nové berieme až za nimi (vrcholy sa presne zhodujú)
def new_runs(pts):
    keep = [in_new((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 60) and (a[1] + b[1]) / 2 < DZ - 60 for a, b in zip(pts, pts[1:])]
    return [r for r in runs(pts, keep) if plen(r) > 4]
RW = {4: 9.5, 3: 10.5, 2: 9.0, 1: 7.5, 0: 5.5}
RC = {4: 4, 3: 4, 2: 3, 1: 2, 0: 1}
roads, rails = [], []
for pts, p in city:
    for r in new_runs(pts):
        if p.get('k') == 'rail': rails.append(r)
        elif p.get('k') == 'road':
            rk = int(p.get('r') or 0)
            rec = {'p': r, 'c': RC.get(rk, 1), 'w': RW.get(rk, 5.5)}
            if rk >= 4: rec['o'] = 1
            roads.append(rec)
# spoločné vrcholy na križovatkách + napojenie koncov na najbližší úsek
rep = {}
def rep_find(p, tol=1.0):
    cx, cz = int(p[0] // 1.5), int(p[1] // 1.5); best, bd = None, tol
    for i in (cx - 1, cx, cx + 1):
        for j in (cz - 1, cz, cz + 1):
            for qq in rep.get((i, j), ()):
                d = math.hypot(qq[0] - p[0], qq[1] - p[1])
                if d < bd: bd, best = d, qq
    return best
def rep_add(p): rep.setdefault((int(p[0] // 1.5), int(p[1] // 1.5)), []).append(p)
old_seam = [tuple(np.array(pp) / 10) for r in wj['road'] for pp in r['p'] if pp[1] / 10 < DZ + 80]
for p in old_seam: rep_add(p)
for r in roads:
    np_ = []
    for p in r['p']:
        f = rep_find(p)
        if f is None: rep_add(p); f = p
        if not np_ or f != np_[-1]: np_.append(f)
    r['p'] = np_
roads = [r for r in roads if len(r['p']) >= 2 and plen(r['p']) > 3]
segs = [(ri, k) for ri, r in enumerate(roads) for k in range(len(r['p']) - 1)]
stree = STRtree([LineString([roads[ri]['p'][k], roads[ri]['p'][k + 1]]) for ri, k in segs])
vcnt = collections.Counter(p for r in roads for p in set(r['p']))
ins = collections.defaultdict(list); n_snap = 0
for wi, r in enumerate(roads):
    for end in (0, -1):
        p = r['p'][end]
        if vcnt[p] >= 2: continue
        best = None
        for i in stree.query(Point(p).buffer(2.5)):
            ri, k = segs[i]
            if ri == wi: continue
            a, b = roads[ri]['p'][k], roads[ri]['p'][k + 1]
            L2 = (b[0] - a[0]) ** 2 + (b[1] - a[1]) ** 2 or 1e-9
            t = max(0, min(1, ((p[0] - a[0]) * (b[0] - a[0]) + (p[1] - a[1]) * (b[1] - a[1])) / L2))
            c = (a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t); d = math.hypot(c[0] - p[0], c[1] - p[1])
            if d < 2.5 and (best is None or d < best[0]): best = (d, ri, k, t, c)
        if not best: continue
        d, ri, k, t, c = best
        a, b = roads[ri]['p'][k], roads[ri]['p'][k + 1]
        np2 = a if t < 0.02 else b if t > 0.98 else c
        if a is not np2 and b is not np2: ins[ri].append((k, t, np2))
        r['p'][end] = np2; n_snap += 1
for ri, lst in ins.items():
    for k, t, p in sorted(lst, reverse=True): roads[ri]['p'].insert(k + 1, p)
print('north roads', len(roads), 'km', round(sum(plen(r['p']) for r in roads) / 1000, 1), 'snaps', n_snap, 'rails', len(rails), file=sys.stderr)

# ------------------------------------------------------------------ 3. voda a zeleň
def gj_polys(f, minarea):
    out = []
    for ft in json.load(open(f))['features']:
        g = ft.get('geometry')
        if not g: continue
        ps = [g['coordinates']] if g['type'] == 'Polygon' else g['coordinates'] if g['type'] == 'MultiPolygon' else []
        for pc in ps:
            s = to_shape([(X(a), Z(b)) for a, b, *_ in pc[0]], [[(X(a), Z(b)) for a, b, *_ in r] for r in pc[1:]])
            if s is not None and s.area > minarea and s.intersects(NEW): out.append(s.intersection(NEW))
    return out
def polys(g): return [p for p in (g.geoms if hasattr(g, 'geoms') else [g]) if p.geom_type == 'Polygon' and not p.is_empty]
waters = [p for g in gj_polys(LEU + 'water.geojson', 60) for p in polys(g) if p.area > 60]
water_u = unary_union(waters) if waters else Polygon()
greens = [p for g in gj_polys(LEU + 'land_green.geojson', 20) for p in polys(g) if p.area > 12]
green_u = unary_union(greens).difference(water_u) if greens else Polygon()
print('north waters', len(waters), 'greens', len(greens), file=sys.stderr)

# ------------------------------------------------------------------ 4. budovy
pm = json.load(open(PMJ))
PANEL = ['#e8d9a8', '#d9c7a0', '#c9d6c2', '#b9cfe0', '#e6b98a', '#e9e4d6', '#d8a9a0', '#bcd0c0', '#f0e0b0', '#c7c2d6', '#e2e2e2', '#d4b483', '#e8c07a', '#a9c4c9']
buildings = []
for bi, b in enumerate(pm):
    o = [(X(lo), Z(la)) for lo, la in b['o']]
    c = centroid(o)
    if not in_new(c[0], c[1]): continue
    sp = to_shape(o, [[(X(lo), Z(la)) for lo, la in r] for r in b['i']])
    if sp is None or sp.geom_type != 'Polygon': continue
    sp = sp.simplify(0.25)
    if sp.is_empty or sp.geom_type != 'Polygon' or sp.area < 9: continue
    a = sp.area; h = b['h']; k = b['k']
    mrr = sp.minimum_rotated_rectangle; xs, ys = mrr.exterior.coords.xy
    e1 = math.hypot(xs[1] - xs[0], ys[1] - ys[0]); e2 = math.hypot(xs[2] - xs[1], ys[2] - ys[1])
    sw, lw = min(e1, e2), max(e1, e2); fill = a / (sw * lw + 1e-6)
    default_h = abs(h - 9.0) < 0.05
    rnd = ((bi * 2654435761) % 1000) / 1000.0
    kind = 'block'; rh = 0.0; sc = 'f'
    if k == 2: kind = 'modern'
    elif k == 4: kind = 'util'
    elif k == 5: kind = 'modern' if h > 12 else 'util'
    else:
        slab = 9 <= sw <= 18 and lw >= 42 and fill > 0.7
        if a < 34 and h <= 9.5: kind = 'util'; h = 3.0 if default_h else min(h, 4)
        elif a < 300 and h <= 10.5 and k in (0, 1):
            kind = 'house'; h = (5.4 + rnd * 2.2) if default_h else max(4.0, h - 2.0); rh = 2.4 + rnd * 1.2; sc = 'h'
        elif slab and k in (0, 1) and (default_h or h >= 13):
            kind = 'panel'
            if default_h: h = (4 + int(rnd * 5)) * 2.9 + 1.5
        elif k in (0, 1) and h >= 13.5: kind = 'panel'
        elif k == 3: kind = 'old'; rh = 3.5 if a < 1500 else 0; sc = 'h' if a < 1500 else 'f'
        else: kind = 'block'
    rec = {'o': list(sp.exterior.coords)[:-1], 'i': [list(i.coords)[:-1] for i in sp.interiors if Polygon(i).area > 4],
           'h': round(max(2.5, h), 1), 'm': round(b['m'], 1), 'r': round(rh, 1), 's': sc, 'k': kind}
    if kind == 'panel': rec['c'] = PANEL[int(rnd * 997) % len(PANEL)]
    buildings.append(rec)
print('north buildings', len(buildings), collections.Counter(b['k'] for b in buildings), file=sys.stderr)

# ------------------------------------------------------------------ 5. stromy: Poisson disk v zeleni (žiadne zhluky), aleje pri cestách
MW, MH = int(W / 3) + 1, int(DZ / 3) + 1
def mp(r): return [(x / 3, z / 3) for x, z in r]
occ = Image.new('L', (MW, MH), 0); od = ImageDraw.Draw(occ)
for b in buildings: od.polygon(mp(b['o']), fill=255)
for r in roads: od.line(mp(r['p']), fill=255, width=max(1, int((r['w'] + 3) / 3)))
for g in polys(water_u): od.polygon(mp(g.exterior.coords), fill=255)
occ = np.array(occ) > 0
def free(x, z):
    i, j = int(x / 3), int(z / 3)
    return 0 <= i < MW and 0 <= j < MH and not occ[j, i]
class Poisson:
    """jednoduché Poisson disk vzorkovanie s mriežkou (Bridson): body nikdy bližšie ako r"""
    def __init__(self, r): self.r = r; self.c = r / math.sqrt(2); self.g = {}
    def ok(self, x, z):
        gi, gj = int(x // self.c), int(z // self.c)
        for i in range(gi - 2, gi + 3):
            for j in range(gj - 2, gj + 3):
                p = self.g.get((i, j))
                if p and (p[0] - x) ** 2 + (p[1] - z) ** 2 < self.r * self.r: return False
        return True
    def add(self, x, z): self.g[(int(x // self.c), int(z // self.c))] = (x, z)
trees = []
pz = Poisson(6.5)
for s in polys(green_u):
    if s.area < 250: continue
    n = int(min(2500, s.area / (380 if s.area < 60000 else 520)))
    sp_ = sprep(s); x0, z0, x1, z1 = s.bounds; got = tries = 0
    active = []
    while got < n and tries < n * 30:
        tries += 1
        if active and random.random() < 0.85:
            ax, az = random.choice(active); a = random.random() * 6.283; d = pz.r * (1 + random.random())
            x, z = ax + math.cos(a) * d, az + math.sin(a) * d
        else:
            x = x0 + random.random() * (x1 - x0); z = z0 + random.random() * (z1 - z0)
        if in_new(x, z) and free(x, z) and pz.ok(x, z) and sp_.contains(Point(x, z)):
            pz.add(x, z); trees.append((x, z)); active.append((x, z)); got += 1
for ri, r in enumerate(roads):
    if r['c'] not in (1, 2, 3) or (ri * 7919) % 100 > 42: continue
    acc = 6.0; side = 1; pp = r['p']
    for (ax, az), (bx, bz) in zip(pp, pp[1:]):
        L = math.hypot(bx - ax, bz - az)
        if L < 0.5: continue
        while acc < L:
            t = acc / L; off = (r['w'] / 2 + 2.6) * side
            x = ax + (bx - ax) * t - (bz - az) / L * off; z = az + (bz - az) * t + (bx - ax) / L * off
            if in_new(x, z) and free(x, z) and pz.ok(x, z): trees.append((x, z)); pz.add(x, z)
            side = -side; acc += 13.0
        acc -= L
print('north trees', len(trees), file=sys.stderr)

# ------------------------------------------------------------------ 6. dlaždice: staré o ROWS riadkov nižšie, nové na severe
tiles = collections.defaultdict(lambda: {'bld': [], 'green': [], 'water': [], 'parea': [], 'walls': [], 'trees': [], 'lamps': []})
NTX = m['ntx']; NTZ = m['ntz'] + ROWS
def tkey(x, z): return (min(NTX - 1, max(0, int(x // T))), min(ROWS - 1, max(0, int(z // T))))
def loc(pts, ti, tj): return [[q(x - ti * T), q(z - tj * T)] for x, z in pts]
tall = []
for b in buildings:
    c = centroid(b['o']); ti, tj = tkey(*c)
    rec = {k: v for k, v in b.items() if k not in ('o', 'i')}
    rec['o'] = loc(b['o'], ti, tj)
    if b['i']: rec['i'] = [loc(r, ti, tj) for r in b['i'] if len(r) >= 3]
    tiles[(ti, tj)]['bld'].append(rec)
    if b['h'] >= 19 and b['m'] < 1 and abs(area(b['o'])) > 120:
        sp = to_shape(b['o']).simplify(1.2)
        if sp.geom_type == 'Polygon' and not sp.is_empty:
            t_ = {'o': [[q(x), q(z)] for x, z in list(sp.exterior.coords)[:-1]], 'h': b['h'], 'k': b['k']}
            if b.get('c'): t_['c'] = b['c']
            tall.append(t_)
def clip_to_tiles(shape, name, minarea=4.0, simp=0.3):
    x0, z0, x1, z1 = shape.bounds
    for ti in range(max(0, int(x0 // T)), min(NTX - 1, int(x1 // T)) + 1):
        for tj in range(max(0, int(z0 // T)), min(ROWS - 1, int(z1 // T)) + 1):
            g = shape.intersection(box(ti * T - 1.5, tj * T - 1.5, (ti + 1) * T + 1.5, min(DZ, (tj + 1) * T + 1.5)))
            for pg in polys(g):
                if pg.area < minarea: continue
                pg = pg.simplify(simp)
                if pg.is_empty or pg.geom_type != 'Polygon': continue
                tiles[(ti, tj)][name].append([loc(list(pg.exterior.coords)[:-1], ti, tj)] + [loc(list(i.coords)[:-1], ti, tj) for i in pg.interiors if Polygon(i).area > 6])
for g in polys(green_u):
    if g.area > 12: clip_to_tiles(g, 'green', 6.0, 0.5)
for g in polys(water_u): clip_to_tiles(g, 'water', 4.0, 0.4)
for x, z in trees:
    ti, tj = tkey(x, z); tiles[(ti, tj)]['trees'].append([q(x - ti * T), q(z - tj * T)])
have_new = []
for tj in range(ROWS):
    for ti in range(NTX):
        d = tiles.get((ti, tj))
        if not d or not any(d.values()): have_new.append('0'); continue
        if len(d['trees']) > 1400: random.shuffle(d['trees']); d['trees'] = d['trees'][:1400]
        open(OUT + 't/%d_%d.json' % (ti, tj), 'w').write(json.dumps(d, separators=(',', ':'), ensure_ascii=False)); have_new.append('1')
for f in os.listdir(APP + 't'):
    i, j = map(int, f[:-5].split('_'))
    shutil.copyfile(APP + 't/' + f, OUT + 't/%d_%d.json' % (i, j + ROWS))
print('new tiles', have_new.count('1'), 'tall', len(tall), file=sys.stderr)

# ------------------------------------------------------------------ 7. terén: nové riadky = okraj pôvodného terénu, voda zapustená
hc = np.frombuffer(base64.b64decode(wj['hc']), dtype='<i2').reshape(CNZ0, CNX).astype(np.float64) / 100.0
top = hc[0].copy()
new = np.tile(top, (CR, 1))
wimg = Image.new('L', (CNX, CR), 0); wd = ImageDraw.Draw(wimg)
rimg = Image.new('L', (CNX, CR), 0); rd = ImageDraw.Draw(rimg)
def cp(r): return [(x / CS, z / CS) for x, z in r]
for g in polys(water_u):
    wd.polygon(cp(g.exterior.coords), fill=255)
    for i in g.interiors: wd.polygon(cp(i.coords), fill=0)
for r in roads: rd.line(cp(r['p']), fill=255, width=max(1, int((r['w'] + 30) / CS)))
wm = np.array(wimg) > 0; rm = np.array(rimg) > 0
new[wm & ~rm & (new < WATER + 4.5)] = WATER - 3.0
new[~wm & (new < WATER + 1.2)] = WATER + 1.2
hc2 = np.vstack([new, hc])
wj['hc'] = base64.b64encode(np.round(hc2 * 100).astype('<i2').tobytes()).decode()

# ------------------------------------------------------------------ 8. world.json
wj['road'] = [{'p': [[q(x), q(z)] for x, z in r['p']], **{k: r[k] for k in ('c', 'w', 'o') if k in r}} for r in roads] + wj['road']
wj['rail'] = [[[q(x), q(z)] for x, z in r] for r in rails] + wj['rail']
wj['tall'] = tall + wj['tall']
wj['have'] = ''.join(have_new) + wj['have']
m.update({'lat1': LAT1, 'h': H, 'ntz': NTZ, 'fz': m['fz'] + DZ, 'oz': m['oz'] + DZ, 'cnz': CNZ, 'dz': m.get('dz', 0) + DZ})
m['rich'] = [m['rich'][0], m['rich'][1] + DZ, m['rich'][2], m['rich'][3] + DZ]
open(OUT + 'world.json', 'w').write(json.dumps(wj, separators=(',', ':'), ensure_ascii=False))

# ------------------------------------------------------------------ 9. far.jpg (4 m / px): pôvodný obrázok nižšie, nový pás navrchu
FS_ = m['far']
old = Image.open(APP + 'far.jpg').convert('RGB')
img = Image.new('RGB', (old.width, old.height + int(DZ / FS_)), '#7d8466')
img.paste(old, (0, int(DZ / FS_)))
fd = ImageDraw.Draw(img)
def fp(r): return [(x / FS_, z / FS_) for x, z in r]
for g in polys(green_u):
    fd.polygon(fp(g.exterior.coords), fill='#56703c' if g.area < 30000 else '#4b6534')
for g in polys(water_u): fd.polygon(fp(g.exterior.coords), fill='#26323a')
for r in rails: fd.line(fp(r), fill='#5a534c', width=1)
for r in roads: fd.line(fp(r['p']), fill='#a39a8a', width=max(2, int(round((r['w'] + 3.6) / FS_))))
for r in sorted(roads, key=lambda r: r['c']): fd.line(fp(r['p']), fill='#3a3b40', width=max(1, int(round(r['w'] / FS_))))
ROOFC = {'old': '#8f4a35', 'house': '#8a5240', 'panel': '#77736c', 'block': '#726d66', 'modern': '#5d5f63', 'util': '#6c6a66'}
for b in buildings: fd.polygon(fp(b['o']), fill=ROOFC.get(b['k'], '#6c6a66'))
img.save(OUT + 'far.jpg', quality=82)
print('done: world', W, 'x', H, 'tiles', NTX, 'x', NTZ, file=sys.stderr)
