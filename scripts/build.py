"""Merge segment CSVs and generate ROUTE.md, top prospects, prospect cards and the map.
Run from the repo root:  python scripts/build.py
"""
import csv, json, pathlib, re, urllib.parse as up

ROOT = pathlib.Path(__file__).resolve().parent.parent
DATA = ROOT / "data"
SEGMENTS = [
    ("A", "PMG Junction -> Plamoodu -> Pattom -> Kesavadasapuram"),
    ("B", "Kesavadasapuram -> Ulloor -> Medical College -> Kumarapuram"),
    ("C", "Kumarapuram -> Kuravankonam -> Kowdiar -> Vellayambalam -> Sasthamangalam"),
    ("D", "Sasthamangalam -> Museum -> Palayam -> Statue -> MG Road -> Thampanoor -> PMG"),
]
CITY = "Thiruvananthapuram"

def num(v, default=0):
    try:
        return float(str(v).replace(",", "").strip())
    except ValueError:
        return default

def gmaps_place(r):
    q = f"{r['name']}, {CITY}"
    return "https://www.google.com/maps/search/?api=1&query=" + up.quote(q)

def gmaps_pin(r):
    if r["lat"] and r["lon"]:
        return f"https://www.google.com/maps/search/?api=1&query={r['lat']},{r['lon']}"
    return ""

def gmaps_dir(points):
    """points: list of 'lat,lon' or place strings. Max 9 waypoints between origin and destination."""
    o, d, mid = points[0], points[-1], points[1:-1][:9]
    url = ("https://www.google.com/maps/dir/?api=1&travelmode=two-wheeler"
           f"&origin={up.quote(o)}&destination={up.quote(d)}")
    if mid:
        url += "&waypoints=" + up.quote("|".join(mid))
    return url

def slug(s):
    return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")[:60]

rows = []
for seg, _ in SEGMENTS:
    f = DATA / f"segment_{seg}.csv"
    if not f.exists():
        print("missing", f.name)
        continue
    for r in csv.DictReader(open(f, encoding="utf-8-sig")):
        r = {k.strip(): (v or "").strip() for k, v in r.items() if k}
        r["segment"] = seg
        r["_seq"] = num(r.get("seq"), 9999)
        r["_prio"] = int(num(r.get("priority"), 0))
        rows.append(r)

# Drop repeats: same name, and either within ~300 m or one copy has no coordinates. Keep the better-researched row.
import math
def near(a, b):
    if not (a["lat"] and a["lon"] and b["lat"] and b["lon"]):
        return True
    dy = (num(a["lat"]) - num(b["lat"])) * 111000
    dx = (num(a["lon"]) - num(b["lon"])) * 110000
    return math.hypot(dx, dy) < 300
kept = []
for r in rows:
    twin = next((k for k in kept if k["name"].lower() == r["name"].lower() and near(k, r)), None)
    if twin is None:
        kept.append(r)
    elif (r["_prio"], bool(r["lat"])) > (twin["_prio"], bool(twin["lat"])):
        kept[kept.index(twin)] = r
print("removed repeats:", len(rows) - len(kept))
rows = kept

order = {s: i for i, (s, _) in enumerate(SEGMENTS)}
rows.sort(key=lambda r: (order[r["segment"]], r["_seq"]))
for i, r in enumerate(rows, 1):
    r["stop_id"] = f"{r['segment']}{int(r['_seq']):03d}" if r["_seq"] != 9999 else f"{r['segment']}xxx"
    r["google_maps"] = gmaps_place(r)
    r["pin"] = gmaps_pin(r)

cols = [c for c in rows[0] if not c.startswith("_")]
front = ["stop_id", "segment", "seq", "name", "category", "side", "priority", "open_dec25"]
cols = front + [c for c in cols if c not in front]
with open(DATA / "all_businesses.csv", "w", newline="", encoding="utf-8-sig") as fh:
    w = csv.DictWriter(fh, fieldnames=cols, extrasaction="ignore")
    w.writeheader(); w.writerows(rows)

top = [r for r in rows if r["_prio"] >= 4]
with open(DATA / "top_prospects.csv", "w", newline="", encoding="utf-8-sig") as fh:
    w = csv.DictWriter(fh, fieldnames=cols, extrasaction="ignore")
    w.writeheader(); w.writerows(top)

# ---------- prospect cards ----------
pdir = ROOT / "prospects"
for old in pdir.glob("*.md"):
    old.unlink()
index = ["# Prospect cards (priority 4 and 5)\n",
         "One card per business, in riding order. Everything under *Blockers* and *Expected outcome* "
         "is an estimate unless the card says verified. Check it against what you see in the shop before you say it.\n"]
for r in top:
    fn = f"{r['stop_id']}-{slug(r['name'])}.md"
    index.append(f"- [{r['stop_id']} {r['name']}]({fn}): {r['category']}, {r['side']} side, priority {r['_prio']}")
    price = f"Rs {int(num(r['price_inr'])):,}" if num(r["price_inr"]) else "to be quoted"
    card = f"""# {r['name']}

- **Stop:** {r['stop_id']} (segment {r['segment']}), **{r['side']}** side of the road
- **Category:** {r['category']}
- **Where:** {r['landmark_or_address'] or 'see pin'}
- **Phone:** {r['phone'] or 'not found'}
- **Website:** {r['website'] or 'none found'}
- **Open on 25 Dec:** {r['open_dec25']} | **Owner on site:** {r['decision_maker_on_site']}
- **Priority:** {r['_prio']}/5 | **Confidence:** {r['confidence']}
- [Open in Google Maps]({r['google_maps']}){' | [Exact pin](' + r['pin'] + ')' if r['pin'] else ''}

## What they do
{r['what_they_do']}

## How this business grows
{r['growth_levers']}

## Likely blockers
{r['likely_blockers']}

## The fix
{r['ai_fix']}

## Offer
{r['offer']} at **{price}**

## Expected outcome (estimate)
{r['expected_outcome']}

## Opening line
> {r['pitch_line_manglish']}

## Evidence
{r['evidence_notes']}

Sources: {r['source']}
"""
    (pdir / fn).write_text(card, encoding="utf-8")
(pdir / "README.md").write_text("\n".join(index) + "\n", encoding="utf-8")

# ---------- ROUTE.md ----------
out = ["# Route sheet\n",
       "Generated by `scripts/build.py` from the segment data. Stops are in riding order. "
       "**L/R** is the side of the road in the direction of travel.\n"]
for seg, title in SEGMENTS:
    srows = [r for r in rows if r["segment"] == seg]
    if not srows:
        continue
    geo = [r for r in srows if r["lat"] and r["lon"]]
    stops = [r for r in geo if r["_prio"] >= 4] or geo
    pts = [f"{r['lat']},{r['lon']}" for r in stops]
    if len(pts) > 11:  # origin + 9 waypoints + destination
        step = (len(pts) - 1) / 10
        pts = [pts[round(i * step)] for i in range(11)]
    out.append(f"## Segment {seg}: {title}\n")
    out.append(f"{len(srows)} businesses, {sum(r['_prio'] >= 4 for r in srows)} at priority 4 or 5.\n")
    if len(pts) >= 2:
        out.append(f"[Open this segment in Google Maps (two-wheeler)]({gmaps_dir(pts)})\n")
    out.append("| Stop | Business | Category | Side | Prio | Open 25 Dec | Offer | Price (Rs) | Map |")
    out.append("|---|---|---|---|---|---|---|---|---|")
    for r in srows:
        if r["_prio"] < 3:
            continue
        price = f"{int(num(r['price_inr'])):,}" if num(r["price_inr"]) else ""
        name = f"**{r['name']}**" if r["_prio"] >= 4 else r["name"]
        side = {"left": "L", "right": "R"}.get(r["side"], "?")
        offer = r["offer"].split(":")[0]
        out.append(f"| {r['stop_id']} | {name} | {r['category']} | {side} | {r['_prio']} | {r['open_dec25']} | {offer} | {price} | [map]({r['google_maps']}) |")
    out.append("")
    low = sum(r["_prio"] < 3 for r in srows)
    out.append(f"{low} lower-priority businesses on this stretch are in `data/segment_{seg}.csv` and on the map.\n")
(ROOT / "ROUTE.md").write_text("\n".join(out), encoding="utf-8")

# ---------- map ----------
pts = [{k: r[k] for k in ("stop_id", "name", "category", "side", "open_dec25", "offer", "price_inr",
                           "likely_blockers", "ai_fix", "expected_outcome", "pitch_line_manglish",
                           "google_maps", "segment", "confidence")}
       | {"lat": num(r["lat"]), "lon": num(r["lon"]), "p": r["_prio"]}
       for r in rows if r["lat"] and r["lon"]]
tpl = (ROOT / "scripts" / "map_template.html").read_text(encoding="utf-8")
(ROOT / "map" / "index.html").write_text(tpl.replace("/*DATA*/[]", json.dumps(pts, ensure_ascii=False)), encoding="utf-8")

# ---------- stats ----------
stats = {"total": len(rows), "by_segment": {}, "by_priority": {}, "mapped": len(pts)}
for r in rows:
    stats["by_segment"][r["segment"]] = stats["by_segment"].get(r["segment"], 0) + 1
    stats["by_priority"][str(r["_prio"])] = stats["by_priority"].get(str(r["_prio"]), 0) + 1
(DATA / "stats.json").write_text(json.dumps(stats, indent=2), encoding="utf-8")
print(json.dumps(stats))
