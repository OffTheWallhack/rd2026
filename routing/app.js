(() => {
/* ================= setup ================= */
const { url, key } = window.TRASY_CONFIG;
// Dočasne bez loginu: PIN ide v hlavičke každej požiadavky a overuje ho databáza (RLS). PIN nie je v kóde.
let sb = null;
const makeClient = (pin) => (sb = supabase.createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false }, global: { headers: { "x-trasy-pin": pin } } }));
const LSK = "trasy-pin";
const lsGet = () => { try { return localStorage.getItem(LSK); } catch (_) { return null; } };
const lsSet = (v) => { try { v ? localStorage.setItem(LSK, v) : localStorage.removeItem(LSK); } catch (_) {} };
const DEF = { start: { label: "Bratislava", lat: 48.1486, lng: 17.1077 }, maxPerDay: 8, radiusKm: 12, foundPerDay: 2, wd: [1, 2, 3, 4, 5] };
const CATS = { bar: "Bar", resto: "Reštaurácia", kava: "Kaviareň", fit: "Fitness", klub: "Klub", hotel: "Hotel", pumpa: "Čerpačka", ine: "Iné" };
const PURP = { navsteva: "Návšteva", meeting: "Meeting", deal: "Deal", chladnicky: "Chladničky", ine: "Iné" };
const DSTAT = { navrh: "Návrh", odoslane: "Odoslané", schvalene: "Schválené" };
const DN = ["Ne", "Po", "Ut", "St", "Št", "Pi", "So"], DNL = ["nedeľa", "pondelok", "utorok", "streda", "štvrtok", "piatok", "sobota"];
const $ = (s) => document.querySelector(s);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const pad = (n) => String(n).padStart(2, "0");
const ds = (d) => d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
const pd = (s) => { const [a, b, c] = s.split("-").map(Number); return new Date(a, b - 1, c); };
const addD = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const monday = (d) => addD(d, -((d.getDay() + 6) % 7));
const fmt = (s) => { const d = pd(s); return DN[d.getDay()] + " " + d.getDate() + ". " + (d.getMonth() + 1) + "."; };
const norm = (s) => String(s || "").trim().toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
const km = (a, b) => { const r = Math.PI / 180, x = Math.sin((b[0] - a[0]) * r / 2) ** 2 + Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.sin((b[1] - a[1]) * r / 2) ** 2; return 2 * 6371 * Math.asin(Math.sqrt(x)); };
const segKm = (a, b, p) => { const k = Math.cos(a[0] * Math.PI / 180), ax = a[1] * k, ay = a[0], bx = b[1] * k, by = b[0], px = p[1] * k, py = p[0], dx = bx - ax, dy = by - ay, L = dx * dx + dy * dy, t = L ? Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / L)) : 0; return km(p, [ay + t * dy, (ax + t * dx) / k]); };
const hm = (m) => (m == null ? "" : m >= 60 ? Math.floor(m / 60) + " h " + pad(m % 60) + " min" : m + " min");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const D = { venues: [], visits: [], days: {}, settings: { ...DEF }, members: [] };
const V = { anchor: ds(monday(new Date())), sel: null, q: "", fcity: "", ftype: "" };
let me = null, role = null, booted = false;
const canW = () => role === "admin" || role === "editor";
const byId = (id) => D.venues.find((v) => v.id === id);
const hasPt = (v) => v && v.lat != null && v.lng != null;
const pt = (v) => [v.lat, v.lng];
const startPt = () => [D.settings.start.lat, D.settings.start.lng];
const kind = (v, visit) => (visit?.found || v?.source === "po_ceste" ? "found" : v?.is_top ? "top" : "db");
const KIND = { top: "TOP", db: "zo zoznamu", found: "nájdené po ceste" };

/* ================= helpers ================= */
let tT = 0;
function toast(m, act, ms) { $("#tmsg").textContent = m; const b = $("#tbtn"); b.hidden = !act; if (act) { b.textContent = act.label; b.onclick = () => { act.fn(); $("#toast").style.display = "none"; }; } $("#toast").style.display = "flex"; clearTimeout(tT); tT = setTimeout(() => ($("#toast").style.display = "none"), ms || (act ? 6000 : 3000)); }
const status = (t) => ($("#status").textContent = t);
async function run(p, okMsg) { const { error } = await p; if (error) { toast("Chyba: " + error.message); return false; } ping(); if (okMsg) toast(okMsg); return true; }
function confirmBtn(btn, label, fn) { if (btn.dataset.armed) { delete btn.dataset.armed; fn(); return; } const old = btn.textContent; btn.dataset.armed = 1; btn.textContent = label; setTimeout(() => { if (btn.dataset.armed) { delete btn.dataset.armed; btn.textContent = old; } }, 3500); }
const weekDays = () => { const m = pd(V.anchor); return [0, 1, 2, 3, 4, 5, 6].map((i) => addD(m, i)).filter((d) => D.settings.wd.includes(d.getDay())).map(ds); };
const monthOf = (date) => { const d = pd(date); return [ds(new Date(d.getFullYear(), d.getMonth(), 1)), ds(new Date(d.getFullYear(), d.getMonth() + 1, 0))]; };
const weekMonth = () => monthOf(ds(addD(pd(V.anchor), 3)));
const stopsOf = (date) => D.visits.filter((x) => x.date === date).sort((a, b) => a.position - b.position);

/* ================= external map services (free, OpenStreetMap) ================= */
let geoLast = 0;
async function geocode(q) {
  const wait = 1100 - (Date.now() - geoLast); if (wait > 0) await sleep(wait); geoLast = Date.now();
  try { const r = await fetch("https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&countrycodes=sk&accept-language=sk&q=" + encodeURIComponent(q)); const j = await r.json(); return j[0] ? { lat: +(+j[0].lat).toFixed(6), lng: +(+j[0].lon).toFixed(6), type: j[0].addresstype || j[0].type } : null; }
  catch (_) { return null; }
}
const catFromTags = (t) => (t.leisure === "fitness_centre" ? "fit" : { bar: "bar", pub: "bar", nightclub: "klub", cafe: "kava", restaurant: "resto", fast_food: "resto", fuel: "pumpa" }[t.amenity] || "ine");
async function findNearby(lat, lng, radiusM) {
  const a = `(around:${radiusM},${lat},${lng})`;
  const q = `[out:json][timeout:25];(nwr["amenity"~"^(bar|pub|cafe|restaurant|fast_food|nightclub|fuel)$"]["name"]${a};nwr["leisure"="fitness_centre"]["name"]${a};);out center tags 120;`;
  const r = await fetch("https://overpass-api.de/api/interpreter", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: "data=" + encodeURIComponent(q) });
  if (!r.ok) throw new Error("Overpass " + r.status);
  const j = await r.json();
  return j.elements.map((e) => ({ osm_id: e.type + "/" + e.id, name: e.tags.name, lat: e.lat ?? e.center?.lat, lng: e.lon ?? e.center?.lon, category: catFromTags(e.tags), address: [e.tags["addr:street"] || e.tags["addr:place"], e.tags["addr:housenumber"]].filter(Boolean).join(" ") || null, city: e.tags["addr:city"] || null })).filter((x) => x.lat != null);
}
function nnOrder(pts) { const idx = pts.map((_, i) => i), out = []; let p = startPt(); while (idx.length) { let bi = 0, bd = 1e9; idx.forEach((i, j) => { const d = km(p, pts[i]); if (d < bd) { bd = d; bi = j; } }); p = pts[idx[bi]]; out.push(idx.splice(bi, 1)[0]); } return out; }
async function trip(pts) {
  if (!pts.length) return { order: [], km: 0, min: 0, line: [] };
  try {
    const coords = [startPt(), ...pts].map((p) => p[1].toFixed(5) + "," + p[0].toFixed(5)).join(";");
    const r = await fetch(`https://router.project-osrm.org/trip/v1/driving/${coords}?roundtrip=true&source=first&geometries=geojson&overview=simplified`);
    const j = await r.json(); if (j.code !== "Ok") throw new Error(j.code);
    const order = j.waypoints.map((w, i) => ({ i, k: w.waypoint_index })).sort((a, b) => a.k - b.k).map((x) => x.i).filter((i) => i > 0).map((i) => i - 1);
    return { order, km: Math.round(j.trips[0].distance / 100) / 10, min: Math.round(j.trips[0].duration / 60), line: j.trips[0].geometry.coordinates.map((c) => [+c[1].toFixed(5), +c[0].toFixed(5)]) };
  } catch (_) {
    const order = nnOrder(pts); let p = startPt(), t = 0; order.forEach((i) => { t += km(p, pts[i]); p = pts[i]; }); t += km(p, startPt());
    return { order, km: Math.round(t * 1.3 * 10) / 10, min: Math.round(t * 1.3 / 60 * 60 * 1.1), line: [startPt(), ...order.map((i) => pts[i]), startPt()], approx: true };
  }
}

/* ================= data ================= */
function range() { const w = weekDays(), m = weekMonth(), all = [...w, ...m, V.anchor, ds(addD(pd(V.anchor), 6))].sort(); return [all[0], all[all.length - 1]]; }
async function loadVenues() { const { data } = await sb.from("rt_venues").select("*").order("name"); D.venues = data || []; }
async function loadSettings() { const { data } = await sb.from("rt_settings").select("data").eq("id", 1).maybeSingle(); D.settings = { ...DEF, ...(data?.data || {}) }; if (!D.settings.start?.lat) D.settings.start = DEF.start; }
async function loadVisits() { const [f, t] = range(); const { data } = await sb.from("rt_visits").select("*").gte("date", f).lte("date", t).order("date").order("position"); D.visits = data || []; }
async function loadDays() { const [f, t] = range(); const { data } = await sb.from("rt_day_plans").select("*").gte("date", f).lte("date", t); D.days = {}; (data || []).forEach((d) => (D.days[d.date] = d)); }
async function loadMembers() { if (role !== "admin") return; const { data } = await sb.from("rt_members").select("*").order("created_at"); D.members = data || []; renderMembers(); }
const loaders = { rt_venues: loadVenues, rt_visits: loadVisits, rt_day_plans: loadDays, rt_settings: loadSettings };
const pendT = {};
function refetch(t) { clearTimeout(pendT[t]); pendT[t] = setTimeout(async () => { await loaders[t](); renderAll(); }, 300); }
// Živé zmeny: po každom zápise pošle appka signál „zmenilo sa“, ostatné otvorené zariadenia si dáta hneď načítajú znova.
let live = null, pingT = 0;
function ping() { clearTimeout(pingT); pingT = setTimeout(() => live && live.send({ type: "broadcast", event: "changed", payload: { at: Date.now() } }), 400); }
const refetchAll = () => Object.keys(loaders).forEach(refetch);
function subscribe() {
  live = sb.channel("trasy-live", { config: { broadcast: { self: false } } });
  live.on("broadcast", { event: "changed" }, refetchAll);
  live.subscribe((s) => { const on = s === "SUBSCRIBED"; $("#live").classList.toggle("on", on); status(on ? "Live – zmeny sa ukazujú hneď" : "Spojenie sa obnovuje…"); });
  document.addEventListener("visibilitychange", () => { if (!document.hidden) refetchAll(); });
  setInterval(() => { if (!document.hidden) refetchAll(); }, 60000);
}
async function saveDay(date, patch) { D.days[date] = { ...(D.days[date] || { date }), ...patch }; const { error } = await sb.from("rt_day_plans").upsert({ date, ...patch }); if (error) toast("Chyba: " + error.message); else ping(); }

/* ================= routing ================= */
async function routeDay(date) {
  const st = stopsOf(date).filter((s) => hasPt(byId(s.venue_id)));
  const r = await trip(st.map((s) => pt(byId(s.venue_id))));
  const ordered = r.order.map((i) => st[i]);
  ordered.forEach((s, i) => (s.position = i));
  for (const s of ordered) await sb.from("rt_visits").update({ position: s.position, updated_by: me }).eq("id", s.id);
  await saveDay(date, { km: r.km, minutes: r.min, route: { line: r.line, approx: !!r.approx } });
  return r;
}
const rerouteT = {};
function rerouteSoon(date) { clearTimeout(rerouteT[date]); rerouteT[date] = setTimeout(async () => { await routeDay(date); renderWeek(); }, 700); }

async function planDay(date, quiet) {
  const S = D.settings, dp = D.days[date];
  if (!dp?.area) { if (!quiet) toast("Najprv napíš, kam ideš (mesto)"); return null; }
  let ac = dp.area_lat != null ? [dp.area_lat, dp.area_lng] : null;
  if (!ac) { const g = await geocode(dp.area + ", Slovensko"); if (!g) { toast(`Nenašiel som miesto „${dp.area}“`); return null; } ac = [g.lat, g.lng]; await saveDay(date, { area_lat: g.lat, area_lng: g.lng }); }
  const [mS, mE] = monthOf(date), mv = D.visits.filter((x) => x.date >= mS && x.date <= mE);
  const doneM = new Set(mv.filter((x) => x.done).map((x) => x.venue_id));
  const elsewhere = new Set(mv.filter((x) => x.date !== date).map((x) => x.venue_id));
  const keep = stopsOf(date).filter((s) => s.done), keepIds = new Set(keep.map((s) => s.venue_id));
  const slots = Math.max(0, S.maxPerDay - keep.length), st = startPt();
  const usable = D.venues.filter((v) => hasPt(v) && v.status !== "pozastaveny" && !keepIds.has(v.id) && !elsewhere.has(v.id) && !(v.is_top && doneM.has(v.id)));
  const dA = (v) => km(ac, pt(v)), dL = (v) => segKm(st, ac, pt(v));
  const near = usable.filter((v) => dA(v) <= S.radiusKm).sort((a, b) => dA(a) - dA(b));
  const way = usable.filter((v) => dA(v) > S.radiusKm && dL(v) <= 3).sort((a, b) => dL(a) - dL(b));
  const pick = [], add = (list, max) => { for (const v of list) { if (pick.length >= max) break; if (!pick.includes(v)) pick.push(v); } };
  add(near.filter((v) => v.is_top), slots); add(way.filter((v) => v.is_top), slots);
  const dbMax = Math.max(pick.length, slots - S.foundPerDay);
  const rest = (l) => l.filter((v) => !v.is_top).sort((a, b) => (a.source === "po_ceste") - (b.source === "po_ceste") || b.priority - a.priority);
  add(rest(near), dbMax); add(rest(way), dbMax);
  // nájdené po ceste (OpenStreetMap)
  const found = [];
  const need = Math.min(S.foundPerDay, slots - pick.length);
  if (need > 0) {
    try {
      const known = new Set(D.venues.map((v) => v.osm_id).filter(Boolean)), names = new Set(D.venues.map((v) => norm(v.name)));
      const W = { fit: 3, bar: 3, klub: 3, pumpa: 2, kava: 2, resto: 1, ine: 0 };
      const cands = (await findNearby(ac[0], ac[1], Math.min(S.radiusKm, 5) * 1000)).filter((c) => !known.has(c.osm_id) && !names.has(norm(c.name)))
        .sort((a, b) => W[b.category] - W[a.category] || km(ac, [a.lat, a.lng]) - km(ac, [b.lat, b.lng])).slice(0, need);
      if (cands.length) {
        const rows = cands.map((c) => ({ ...c, city: c.city || dp.area, district: c.city || dp.area, source: "po_ceste", geo: "address", status: "lead", priority: 1, freq: "m", note: "Nájdené po ceste (OpenStreetMap)" }));
        const { data, error } = await sb.from("rt_venues").upsert(rows, { onConflict: "osm_id" }).select();
        if (error) throw error; (data || []).forEach((v) => { D.venues.push(v); found.push(v); });
      }
    } catch (e) { toast("Nové miesta po ceste sa nepodarilo načítať, plánujem zo zoznamu"); }
  }
  pick.push(...found);
  if (pick.length < slots) add(rest(near.concat(way)), slots);
  // poradie a uloženie
  const keepV = keep.map((s) => byId(s.venue_id)).filter(Boolean), all = keepV.concat(pick);
  const r = await trip(all.map(pt));
  const del = await sb.from("rt_visits").delete().eq("date", date).eq("done", false); if (del.error) { toast("Chyba: " + del.error.message); return null; }
  const foundIds = new Set(found.map((v) => v.id)), rows = [];
  r.order.forEach((i, pos) => { const v = all[i], k = keep.find((s) => s.venue_id === v.id); if (k) sb.from("rt_visits").update({ position: pos }).eq("id", k.id).then(() => {}); else rows.push({ venue_id: v.id, date, position: pos, found: foundIds.has(v.id), purpose: "navsteva", updated_by: me }); });
  if (rows.length) { const ins = await sb.from("rt_visits").insert(rows); if (ins.error) { toast("Chyba: " + ins.error.message); return null; } }
  await saveDay(date, { km: r.km, minutes: r.min, route: { line: r.line, approx: !!r.approx }, status: "navrh" });
  return { n: all.length, top: pick.filter((v) => v.is_top).length, found: found.length, km: r.km };
}

/* ================= maps ================= */
let map, vmap, wLayer, vLayer;
const tiles = () => L.tileLayer("https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png", { attribution: "© OpenStreetMap, © CARTO", subdomains: "abcd", maxZoom: 19 });
const icon = (cls, txt) => L.divIcon({ className: "", html: `<span class="pin ${cls}">${esc(txt)}</span>`, iconSize: cls.includes("off") ? [12, 12] : [24, 24], iconAnchor: cls.includes("off") ? [6, 6] : [12, 12] });
const popup = (v, extra) => `<b>${esc(v.name)}</b><br>${esc([v.address, v.city].filter(Boolean).join(", "))}<br><small>${KIND[kind(v)]}${v.geo === "approx" ? " · poloha približná" : ""}</small>${extra || ""}`;
function initMaps() {
  map = L.map("map", { zoomSnap: 0.5 }).setView([48.3, 17.5], 9); tiles().addTo(map); wLayer = L.layerGroup().addTo(map);
  vmap = L.map("vmap", { zoomSnap: 0.5 }).setView([48.3, 17.5], 8.5); tiles().addTo(vmap); vLayer = L.layerGroup().addTo(vmap);
}
function drawWeekMap() {
  if (!map) return; wLayer.clearLayers();
  const days = weekDays(), sel = V.sel && days.includes(V.sel) ? V.sel : null, used = new Set(D.visits.filter((x) => days.includes(x.date)).map((x) => x.venue_id));
  D.venues.filter((v) => hasPt(v) && !used.has(v.id)).forEach((v) => L.marker(pt(v), { icon: icon("off", ""), zIndexOffset: -500 }).bindPopup(popup(v)).addTo(wLayer));
  const b = [startPt()];
  days.forEach((d, di) => {
    if (sel && d !== sel) return;
    const dp = D.days[d], line = dp?.route?.line;
    if (line?.length) { L.polyline(line, { color: sel ? "#0e1630" : ["#d6002a", "#1f4bb5", "#08916b", "#c46a00", "#7b3fc4", "#0a8fb8", "#555"][di], weight: sel ? 5 : 3, opacity: 0.75, dashArray: dp.route.approx ? "6 8" : null }).addTo(wLayer); line.forEach((p) => b.push(p)); }
    stopsOf(d).forEach((s, j) => { const v = byId(s.venue_id); if (!hasPt(v)) return; b.push(pt(v)); L.marker(pt(v), { icon: icon(kind(v, s) + (s.done ? " done" : ""), sel ? j + 1 : DN[pd(d).getDay()]) }).bindPopup(popup(v, `<br>${fmt(d)} · ${j + 1}. zastávka`)).addTo(wLayer); });
  });
  L.marker(startPt(), { icon: icon("start", "Š"), zIndexOffset: 1000 }).bindPopup("Štart: " + esc(D.settings.start.label)).addTo(wLayer);
  if (b.length > 1) map.fitBounds(b, { padding: [30, 30], maxZoom: 13 });
}
function drawVenueMap(list) {
  if (!vmap) return; vLayer.clearLayers(); const b = [];
  list.filter(hasPt).forEach((v) => { b.push(pt(v)); v._m = L.marker(pt(v), { icon: icon(kind(v), v.is_top ? "★" : "") }).bindPopup(popup(v)).addTo(vLayer); });
  if (b.length) vmap.fitBounds(b, { padding: [24, 24], maxZoom: 13 });
}

/* ================= render: week ================= */
function renderWeek() {
  const days = weekDays(), m = pd(V.anchor), e = addD(m, 6);
  $("#per").textContent = `${m.getDate()}. ${m.getMonth() + 1}. – ${e.getDate()}. ${e.getMonth() + 1}. ${e.getFullYear()}`;
  // TOP mesiac
  const [mS, mE] = weekMonth(), tops = D.venues.filter((v) => v.is_top), mv = D.visits.filter((x) => x.date >= mS && x.date <= mE);
  const done = tops.filter((v) => mv.some((x) => x.venue_id === v.id && x.done)).length, plan = tops.filter((v) => mv.some((x) => x.venue_id === v.id && !x.done) && !mv.some((x) => x.venue_id === v.id && x.done)).length, n = tops.length || 1;
  $("#topbar").innerHTML = `<span><b>${done}</b> / ${tops.length} TOP navštívených</span><span class="note">${plan} naplánovaných · ${tops.length - done - plan} ešte bez termínu (${["január", "február", "marec", "apríl", "máj", "jún", "júl", "august", "september", "október", "november", "december"][pd(mS).getMonth()]})</span><span class="meter" aria-hidden="true"><i style="width:${done / n * 100}%;background:var(--green)"></i><i style="width:${plan / n * 100}%;background:var(--red);opacity:.45"></i></span>`;
  const cities = [...new Set(D.venues.map((v) => v.city).filter(Boolean))].sort((a, b) => a.localeCompare(b, "sk"));
  $("#cities").innerHTML = cities.map((c) => `<option value="${esc(c)}">`).join("");
  const w = canW(), dis = w ? "" : "disabled", opts = days.map((d) => `<option value="${d}">${fmt(d)}</option>`).join("");
  $("#days").innerHTML = days.map((d) => {
    const dp = D.days[d] || {}, st = stopsOf(d), ac = dp.area_lat != null ? [dp.area_lat, dp.area_lng] : null, used = new Set(st.map((s) => s.venue_id));
    const addList = D.venues.filter((v) => !used.has(v.id) && v.status !== "pozastaveny" && hasPt(v)).sort((a, b) => (ac ? km(ac, pt(a)) - km(ac, pt(b)) : a.name.localeCompare(b.name, "sk")));
    return `<div class="day ${V.sel === d ? "sel" : ""}" data-d="${d}">
      <div class="dh"><h3 data-act="sel" data-d="${d}">${fmt(d)}</h3><input data-act="area" data-d="${d}" list="cities" placeholder="Kam? napr. Trnava" value="${esc(dp.area || "")}" ${dis} aria-label="Kam ide v ${DNL[pd(d).getDay()]}">
      ${w ? `<button class="btn sm pri" data-act="plan" data-d="${d}">Navrhni</button>` : ""}
      <select class="st ${dp.status || "navrh"}" data-act="status" data-d="${d}" ${dis} aria-label="Stav dňa">${Object.entries(DSTAT).map(([k, l]) => `<option value="${k}" ${(dp.status || "navrh") === k ? "selected" : ""}>${l}</option>`).join("")}</select></div>
      <div class="meta note">${st.length ? `${st.length} zastávok · ${dp.km ?? "?"} km · ${hm(dp.minutes)} jazdy${dp.route?.approx ? " (odhad)" : ""}` : dp.area ? "Daj Navrhni a trasa sa poskladá sama." : "Voľný deň – napíš mesto alebo oblasť."}</div>
      ${st.map((s, j) => { const v = byId(s.venue_id); if (!v) return ""; const k = kind(v, s); return `<div class="stop ${s.done ? "done" : ""}"><input type="checkbox" aria-label="Hotovo" data-act="done" data-id="${s.id}" ${s.done ? "checked" : ""} ${dis}><div><div class="n">${j + 1}. ${esc(v.name)} <span class="tag ${k}">${KIND[k]}</span></div><div class="m">${esc([v.address, v.city].filter(Boolean).join(", "))}</div></div>
        <div class="ctl"><select data-act="purpose" data-id="${s.id}" ${dis} aria-label="Účel">${Object.entries(PURP).map(([pk, pl]) => `<option value="${pk}" ${(s.purpose || "navsteva") === pk ? "selected" : ""}>${pl}</option>`).join("")}</select>${w ? `<select class="mv" data-act="move" data-id="${s.id}" data-d="${d}" aria-label="Presunúť na iný deň"><option value="">⇄</option>${opts}</select><button class="ic" data-act="rm" data-id="${s.id}" data-d="${d}" aria-label="Odobrať">✕</button>` : ""}</div></div>`; }).join("")}
      ${w && (dp.area || st.length) ? `<div class="dfoot"><select data-act="add" data-d="${d}"><option value="">+ Pridať prevádzku${ac ? " (najbližšie hore)" : ""}…</option>${addList.slice(0, 150).map((v) => `<option value="${v.id}">${v.is_top ? "★ " : ""}${esc(v.name)} · ${esc(v.city || "")}${ac ? " · " + Math.round(km(ac, pt(v))) + " km" : ""}</option>`).join("")}</select></div>` : ""}
    </div>`; }).join("");
  drawWeekMap();
}
function renderSettings() {
  const S = D.settings;
  $("#settings").innerHTML = `<div class="grid3">
    <label>Štart a koniec dňa<input id="s-start" value="${esc(S.start.label)}"></label>
    <label>Max. zastávok za deň<input id="s-max" type="number" min="1" max="25" value="${S.maxPerDay}"></label>
    <label>Okruh okolo mesta (km)<input id="s-rad" type="number" min="1" max="60" value="${S.radiusKm}"></label>
    <label>Nové miesta po ceste za deň<input id="s-found" type="number" min="0" max="10" value="${S.foundPerDay}"></label></div>
    <div class="note" style="margin:10px 0 6px">Pracovné dni</div><div class="chips">${[1, 2, 3, 4, 5, 6, 0].map((i) => `<button class="chip ${S.wd.includes(i) ? "on" : ""}" data-wd="${i}">${DN[i]}</button>`).join("")}</div>
    <p class="note">TOP prevádzky v okruhu idú vždy prvé. Zvyšok doplní zo zoznamu a z nových miest po ceste. Poradie zastávok počíta podľa ciest (OpenStreetMap).</p>`;
}

/* ================= render: venues ================= */
function renderVenues() {
  const q = norm(V.q), cities = [...new Set(D.venues.map((v) => v.city).filter(Boolean))].sort((a, b) => a.localeCompare(b, "sk"));
  const fc = $("#fcity"); fc.innerHTML = '<option value="">Všetky mestá</option>' + cities.map((c) => `<option ${c === V.fcity ? "selected" : ""}>${esc(c)}</option>`).join("");
  const list = D.venues.filter((v) => (!q || norm([v.name, v.address, v.city, v.note].join(" ")).includes(q)) && (!V.fcity || v.city === V.fcity) &&
    (!V.ftype || (V.ftype === "top" ? v.is_top : V.ftype === "nogeo" ? v.geo === "none" || v.geo === "approx" || !hasPt(v) : v.source === V.ftype)));
  const tops = D.venues.filter((v) => v.is_top).length;
  $("#vcount").textContent = `${list.length} z ${D.venues.length} prevádzok · TOP: ${tops}`;
  const w = canW(), G = { address: "presná", manual: "ručne", approx: "približná", none: "chýba" };
  $("#vt").innerHTML = list.map((v) => `<tr data-id="${v.id}"><td><button class="star ${v.is_top ? "on" : ""}" data-top="${v.id}" ${w ? "" : "disabled"} aria-label="TOP tento mesiac">${v.is_top ? "★" : "☆"}</button></td>
    <td><b>${esc(v.name)}</b><small>${esc(v.address || "bez adresy")} · ${CATS[v.category] || esc(v.category)}</small>${v.note ? `<small>${esc(v.note)}</small>` : ""}</td><td>${esc(v.city || "")}</td>
    <td><span class="tag ${kind(v)}">${KIND[kind(v)]}</span></td><td class="geo-${hasPt(v) ? v.geo : "none"}">${hasPt(v) ? G[v.geo] || v.geo : "chýba"}</td>
    <td style="white-space:nowrap">${w ? `<button class="btn sm" data-ed="${v.id}">Upraviť</button> <button class="btn sm" data-del="${v.id}">Zmazať</button>` : ""}</td></tr>`).join("") || '<tr><td colspan="6" class="note">Nič sa nenašlo.</td></tr>';
  drawVenueMap(list);
}
function renderMembers() { $("#mlist").innerHTML = D.members.map((m) => `<li><b>${esc(m.email)}</b> – ${{ admin: "admin", editor: "upravuje", viewer: "len číta" }[m.role] || esc(m.role)} ${m.email !== me ? `<button class="btn sm" data-mdel="${esc(m.email)}">Odobrať</button>` : ""}</li>`).join(""); }
let curTab = "week";
function renderAll() { renderWeek(); if (curTab === "venues") renderVenues(); }

/* ================= events: week ================= */
document.querySelectorAll(".tabs button").forEach((b) => (b.onclick = () => { curTab = b.dataset.t; document.querySelectorAll(".tabs button").forEach((x) => x.classList.toggle("on", x === b)); document.querySelectorAll(".tab").forEach((t) => t.classList.toggle("on", t.id === "t-" + curTab));
  setTimeout(() => { if (curTab === "week") { map.invalidateSize(); drawWeekMap(); } else { vmap.invalidateSize(); renderVenues(); } }, 30); }));
const reweek = async () => { V.sel = null; await Promise.all([loadVisits(), loadDays()]); renderWeek(); };
$("#prev").onclick = () => { V.anchor = ds(addD(pd(V.anchor), -7)); reweek(); };
$("#next").onclick = () => { V.anchor = ds(addD(pd(V.anchor), 7)); reweek(); };
$("#today").onclick = () => { V.anchor = ds(monday(new Date())); reweek(); };
$("#planall").onclick = (e) => { const go = async () => { const b = $("#planall"); b.disabled = true; let n = 0;
    for (const d of weekDays()) { if (!D.days[d]?.area) continue; b.textContent = "Plánujem " + fmt(d) + "…"; const r = await planDay(d, true); if (r) n++; await loadVisits(); await loadVenues(); }
    b.disabled = false; b.textContent = "Navrhni celý týždeň"; await loadDays(); renderWeek(); toast(n ? `Hotovo: ${n} dní naplánovaných` : "Najprv pri dňoch napíš, kam ideš"); };
  D.visits.some((x) => weekDays().includes(x.date) && !x.done) ? confirmBtn(e.target, "Prepíše nehotové – naozaj?", go) : go(); };
$("#days").onclick = async (e) => { const t = e.target.closest("[data-act]"); if (!t) return; const a = t.dataset.act, d = t.dataset.d;
  if (a === "sel") { V.sel = V.sel === d ? null : d; renderWeek(); }
  if (a === "plan") { const go = async () => { t.disabled = true; t.textContent = "Počítam…"; const r = await planDay(d); await Promise.all([loadVisits(), loadVenues(), loadDays()]); V.sel = d; renderWeek();
      if (r) toast(`${fmt(d)}: ${r.n} zastávok (${r.top} TOP, ${r.found} nové po ceste) · ${r.km} km`); };
    stopsOf(d).some((s) => !s.done) ? confirmBtn(t, "Prepísať?", go) : go(); }
  if (a === "rm") { const v = D.visits.find((x) => x.id === t.dataset.id); if (!v) return; D.visits = D.visits.filter((x) => x.id !== v.id); renderWeek();
    if (await run(sb.from("rt_visits").delete().eq("id", v.id))) { rerouteSoon(d); toast("Odobraté", { label: "Späť", fn: async () => { await run(sb.from("rt_visits").insert({ venue_id: v.venue_id, date: v.date, position: v.position, done: v.done, found: v.found, purpose: v.purpose })); rerouteSoon(d); } }); } }
};
$("#days").onchange = async (e) => { const t = e.target, a = t.dataset.act, d = t.dataset.d; if (!a) return;
  if (a === "area") { const area = t.value.trim(); await saveDay(d, { area: area || null, area_lat: null, area_lng: null }); renderWeek(); return; }
  if (a === "status") { await saveDay(d, { status: t.value }); renderWeek(); return; }
  if (a === "done") { const v = D.visits.find((x) => x.id === t.dataset.id); if (v) { v.done = t.checked; renderWeek(); await run(sb.from("rt_visits").update({ done: v.done, updated_by: me }).eq("id", v.id)); } return; }
  if (a === "purpose") { await run(sb.from("rt_visits").update({ purpose: t.value, updated_by: me }).eq("id", t.dataset.id)); return; }
  if (a === "move" && t.value) { await run(sb.from("rt_visits").update({ date: t.value, position: 99, updated_by: me }).eq("id", t.dataset.id), "Presunuté na " + fmt(t.value)); await loadVisits(); rerouteSoon(d); rerouteSoon(t.value); }
  if (a === "add" && t.value) { await run(sb.from("rt_visits").insert({ venue_id: t.value, date: d, position: 99, purpose: "navsteva", updated_by: me }), "Pridané"); await loadVisits(); rerouteSoon(d); }
  renderWeek(); };
$("#copy").onclick = () => {
  const rows = [["Dátum", "Deň", "Oblasť", "#", "Prevádzka", "Adresa", "Mesto", "Typ", "Účel", "Hotovo", "Stav dňa", "km dňa", "Jazda dňa"]];
  weekDays().forEach((d) => { const dp = D.days[d] || {}, st = stopsOf(d);
    if (!st.length && !dp.area) return;
    if (!st.length) rows.push([pd(d).toLocaleDateString("sk-SK"), DNL[pd(d).getDay()], dp.area || "", "", "", "", "", "", "", "", DSTAT[dp.status || "navrh"], "", ""]);
    st.forEach((s, j) => { const v = byId(s.venue_id) || {}; rows.push([pd(d).toLocaleDateString("sk-SK"), DNL[pd(d).getDay()], dp.area || "", j + 1, v.name, v.address || "", v.city || "", KIND[kind(v, s)], PURP[s.purpose || "navsteva"], s.done ? "áno" : "", DSTAT[dp.status || "navrh"], j === 0 ? dp.km ?? "" : "", j === 0 ? hm(dp.minutes) : ""]); }); });
  const tsv = rows.map((r) => r.map((c) => String(c ?? "").replace(/[\t\n]/g, " ")).join("\t")).join("\n");
  navigator.clipboard.writeText(tsv).then(() => toast("Skopírované – vlož do Excelu (Ctrl+V) a pošli šéfovi"), () => toast("Kopírovanie zablokované prehliadačom")); };
/* settings */
let setT = 0;
function saveSettings() { clearTimeout(setT); setT = setTimeout(() => run(sb.from("rt_settings").upsert({ id: 1, data: D.settings })), 500); }
$("#settings").onclick = (e) => { const i = e.target.dataset.wd; if (i == null) return; const wd = D.settings.wd, n = +i; wd.includes(n) ? wd.splice(wd.indexOf(n), 1) : wd.push(n); wd.sort(); renderSettings(); saveSettings(); reweek(); };
$("#settings").onchange = async (e) => { const S = D.settings, id = e.target.id;
  if (id === "s-max") S.maxPerDay = Math.max(1, +e.target.value || 8); if (id === "s-rad") S.radiusKm = Math.max(1, +e.target.value || 12); if (id === "s-found") S.foundPerDay = Math.max(0, +e.target.value || 0);
  if (id === "s-start") { const g = await geocode(e.target.value + ", Slovensko"); if (!g) return toast("Štart som nenašiel"); S.start = { label: e.target.value, lat: g.lat, lng: g.lng }; toast("Štart nastavený"); drawWeekMap(); }
  saveSettings(); };

/* ================= events: venues ================= */
$("#f-cat").innerHTML = Object.entries(CATS).map(([k, l]) => `<option value="${k}">${l}</option>`).join("");
$("#q").oninput = (e) => { V.q = e.target.value; renderVenues(); };
$("#fcity").onchange = (e) => { V.fcity = e.target.value; renderVenues(); };
$("#ftype").onchange = (e) => { V.ftype = e.target.value; renderVenues(); };
let editId = null;
function openForm(v) { editId = v ? v.id : null; $("#f-name").value = v?.name || ""; $("#f-addr").value = v?.address || ""; $("#f-city").value = v?.city || ""; $("#f-cat").value = v?.category || "bar"; $("#f-st").value = v?.status || "aktivny"; $("#f-top").checked = !!v?.is_top; $("#f-note").value = v?.note || ""; $("#vf").hidden = false; $("#f-name").focus(); }
async function locate(o) { let g = o.address ? await geocode(`${o.address}, ${o.city}, Slovensko`) : null; if (g) return { lat: g.lat, lng: g.lng, geo: "address" }; g = await geocode(`${o.name}, ${o.city}, Slovensko`); if (g && g.type !== "city" && g.type !== "town" && g.type !== "village") return { lat: g.lat, lng: g.lng, geo: "address" }; g = await geocode(`${o.city}, Slovensko`); return g ? { lat: g.lat, lng: g.lng, geo: "approx" } : { geo: "none" }; }
$("#addv").onclick = () => openForm(null);
$("#fcancel").onclick = () => ($("#vf").hidden = true);
$("#vf").onsubmit = async (e) => { e.preventDefault(); const o = { name: $("#f-name").value.trim(), address: $("#f-addr").value.trim() || null, city: $("#f-city").value.trim(), category: $("#f-cat").value, status: $("#f-st").value, is_top: $("#f-top").checked, note: $("#f-note").value.trim() || null };
  if (!o.name || !o.city) return; o.district = o.city; const old = editId && byId(editId);
  if (!old || old.address !== o.address || old.city !== o.city) { toast("Hľadám na mape…"); Object.assign(o, await locate(o)); }
  if (!old) o.source = "manual";
  if (await run(editId ? sb.from("rt_venues").update(o).eq("id", editId) : sb.from("rt_venues").insert(o), o.geo === "none" ? "Uložené, ale polohu som nenašiel" : "Uložené")) { $("#vf").hidden = true; await loadVenues(); renderAll(); renderVenues(); } };
$("#vt").onclick = async (e) => { const t = e.target;
  if (t.dataset.top) { const v = byId(t.dataset.top); v.is_top = !v.is_top; renderVenues(); renderWeek(); await run(sb.from("rt_venues").update({ is_top: v.is_top }).eq("id", v.id)); return; }
  if (t.dataset.ed) return openForm(byId(t.dataset.ed));
  if (t.dataset.del) return confirmBtn(t, "Naozaj?", async () => { if (await run(sb.from("rt_venues").delete().eq("id", t.dataset.del), "Zmazané")) { await Promise.all([loadVenues(), loadVisits()]); renderAll(); renderVenues(); } });
  const tr = t.closest("tr[data-id]"); if (tr) { const v = byId(tr.dataset.id); if (hasPt(v) && v._m) { vmap.setView(pt(v), 15); v._m.openPopup(); } } };
async function geoBatch(list) { let ok = 0; for (const [i, v] of list.entries()) { toast(`Hľadám polohy ${i + 1}/${list.length}…`, null, 4000); const g = await locate(v); if (g.lat != null) { await sb.from("rt_venues").update(g).eq("id", v.id); if (g.geo === "address") ok++; } } ping(); await loadVenues(); renderAll(); renderVenues(); toast(`Hotovo: ${ok} presne, ${list.length - ok} len približne alebo vôbec`, null, 6000); }
$("#geoall").onclick = () => { const list = D.venues.filter((v) => (v.geo === "none" || v.geo === "approx" || !hasPt(v)) && (v.address || v.city)); if (!list.length) return toast("Všetky prevádzky majú polohu"); geoBatch(list); };
$("#untop").onclick = (e) => confirmBtn(e.target, "Naozaj zrušiť všetky TOP?", async () => { if (await run(sb.from("rt_venues").update({ is_top: false }).eq("is_top", true), "TOP zrušené – označ nové hviezdičkou")) { await loadVenues(); renderAll(); renderVenues(); } });
$("#imp").onclick = async () => { const out = [];
  $("#csv").value.split(/\r?\n/).forEach((r) => { if (!r.trim()) return; const c = r.split(r.includes("\t") ? "\t" : ";").map((x) => x.trim()); if (!c[0] || norm(c[0]) === "nazov") return;
    const cat = Object.keys(CATS).find((k) => norm(k) === norm(c[3]) || norm(CATS[k]) === norm(c[3])) || "ine";
    out.push({ name: c[0], address: c[1] || null, city: c[2] || null, district: c[2] || null, category: cat, is_top: /^(a|ano|áno|x|1|top|yes)$/i.test(c[4] || ""), source: "db", geo: "none", status: "aktivny" }); });
  if (!out.length) return toast("Nenašiel som žiadne riadky");
  const { data, error } = await sb.from("rt_venues").insert(out).select(); if (error) return toast("Chyba: " + error.message);
  $("#csv").value = ""; await loadVenues(); renderVenues(); geoBatch(data); };
$("#exp").onclick = () => { const t = ["názov\tadresa\tmesto\tkategória\ttop"].concat(D.venues.map((v) => [v.name, v.address, v.city, CATS[v.category] || v.category, v.is_top ? "áno" : ""].map((x) => String(x ?? "")).join("\t"))).join("\n");
  navigator.clipboard.writeText(t).then(() => toast("Skopírované – vlož do Excelu"), () => { $("#csv").value = t; toast("Zoznam je v poli vyššie"); }); };
$("#mf").onsubmit = async (e) => { e.preventDefault(); const email = $("#m-email").value.trim().toLowerCase(); if (await run(sb.from("rt_members").upsert({ email, role: $("#m-role").value }), "Prístup pridaný")) { $("#m-email").value = ""; loadMembers(); } };
$("#mlist").onclick = (e) => { const t = e.target; if (t.dataset.mdel) confirmBtn(t, "Naozaj?", async () => { if (await run(sb.from("rt_members").delete().eq("email", t.dataset.mdel), "Odobraté")) loadMembers(); }); };

/* ================= PIN ================= */
function showLogin(msg) { $("#app").hidden = true; $("#login").hidden = false; $("#lmsg").textContent = msg || ""; $("#lpin").focus(); }
async function tryPin(pin) {
  makeClient(pin);
  const { data, error } = await sb.rpc("rt_pin_ok");
  if (error) { showLogin("Nedá sa pripojiť: " + error.message); return false; }
  if (!data) { lsSet(null); showLogin("Nesprávny PIN"); return false; }
  lsSet(pin); return true;
}
$("#lf").onsubmit = async (e) => { e.preventDefault(); $("#lbtn").disabled = true; if (await tryPin($("#lpin").value.trim())) boot(); $("#lbtn").disabled = false; };
$("#logout").onclick = () => { lsSet(null); location.reload(); };
async function boot() {
  if (booted) return; booted = true; me = "web"; role = "editor";
  $("#login").hidden = true; $("#app").hidden = false;
  $("#me").textContent = "";
  document.querySelectorAll(".wr").forEach((el) => (el.hidden = !canW()));
  $("#members-box").hidden = true;
  initMaps();
  await Promise.all([loadVenues(), loadSettings()]); await Promise.all([loadVisits(), loadDays()]);
  renderSettings(); renderWeek(); subscribe();
}
(async () => { const saved = lsGet(); if (saved && (await tryPin(saved))) boot(); else showLogin(); })();
})();
