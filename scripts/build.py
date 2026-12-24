"""Merge segment CSVs and generate ROUTE.md, top prospects, prospect cards and the map.
Run from the repo root:  python scripts/build.py
"""
import csv, json, pathlib, re, sys, urllib.parse as up
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from taxonomy import INDUSTRIES, TIERS, FACTORY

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

existing = {d.name.split("-")[0]: d.name for d in (ROOT / "businesses").iterdir() if d.is_dir()} if (ROOT / "businesses").exists() else {}
for r in rows:
    r["folder"] = existing.get(r["stop_id"], f"{r['stop_id']}-{slug(r['name'])[:50].strip('-')}")
    price, caps = TIERS[r["starting_offer"]]
    r["_tier"] = f"{r['starting_offer']} (₹{price:,})"
    r["_flags"] = "; ".join(x for x in (
        "chain/corporate" if r["decision_maker_flag"].startswith("Chain") else "",
        "closure risk" if r["christmas_friday_risk"].startswith("High") else "",
        "see note" if r["audit_note"] else "") if x)

cols = [c for c in rows[0] if not c.startswith("_")]
front = ["stop_id", "segment", "seq", "name", "industry_category", "category", "side", "priority", "open_dec25"]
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
         "One short card per business, in riding order. The full dossier is in the linked business folder. "
         "Opening on 25 December and owner presence are unconfirmed for every stop.\n"]
for r in top:
    fn = f"{r['stop_id']}-{slug(r['name'])}.md"
    index.append(f"- [{r['stop_id']} {r['name']}]({fn}): {r['industry_category']}, {r['side']} side, priority {r['_prio']}"
                 + (f" ({r['_flags']})" if r["_flags"] else ""))
    price, caps = TIERS[r["starting_offer"]]
    card = f"""# {r['name']}

- **Stop:** {r['stop_id']} (segment {r['segment']}), **{r['side']}** side of the road
- **Industry:** {r['industry_category']} ([blueprint](../playbook/industries/{r['industry_slug']}.md))
- **Universal link:** {r['universal_link']}
- **AI Factory product:** {r['ai_factory_product']} ([pitch deck](../{r['deck_path']}) | [prep mode](../{r['deck_path']}?prep=1))
- **Where:** {r['landmark_or_address'] or 'see pin'}
- **Phone:** {r['phone'] or 'not found'}
- **Decision-maker:** {r['decision_maker_flag']}
- **Christmas / Friday risk:** {r['christmas_friday_risk']}
- **Priority:** {r['_prio']}/5 | **Confidence:** {r['confidence']}
- [Full dossier](../businesses/{r['folder']}/README.md) | [Google Maps]({r['google_maps']}){' | [Exact pin](' + r['pin'] + ')' if r['pin'] else ''}

## Ask first
> {r['entry_question']}

The dossier has a question written for this business. Use that one if you have read it.

## What they do
{r['what_they_do']}

## Audit note
{r['audit_note'] or 'None recorded. Still confirm the name on the signboard and that the owner is in.'}

## Starting offer
{r['starting_offer']} at **₹{price:,}** for 12 months. Caps: {caps}. Ad spend is paid by the client directly. Or the ₹10,000 Day-7 Pilot.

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
    out.append("| Stop | Business | Industry | Side | Prio | Open 25 Dec | Flags | Start with | Deck | Map |")
    out.append("|---|---|---|---|---|---|---|---|---|---|")
    for r in srows:
        if r["_prio"] < 3:
            continue
        name = f"**[{r['name']}](businesses/{r['folder']}/README.md)**" if r["_prio"] >= 4 else r["name"]
        side = {"left": "L", "right": "R"}.get(r["side"], "?")
        out.append(f"| {r['stop_id']} | {name} | {r['industry_category']} | {side} | {r['_prio']} | {r['open_dec25']} | {r['_flags']} | {r['_tier']} | [deck]({r['deck_path']}) | [map]({r['google_maps']}) |")
    out.append("")
    low = sum(r["_prio"] < 3 for r in srows)
    out.append(f"{low} lower-priority businesses on this stretch are in `data/segment_{seg}.csv` and on the map.\n")
(ROOT / "ROUTE.md").write_text("\n".join(out), encoding="utf-8")

# ---------- map ----------
pts = [{k: r[k] for k in ("stop_id", "name", "side", "open_dec25", "segment", "confidence", "google_maps",
                           "industry_category", "ecosystem_model", "entry_question", "decision_maker_flag",
                           "christmas_friday_risk", "audit_note", "folder",
                           "universal_link", "ai_factory_product", "category_slug")}
       | {"lat": num(r["lat"]), "lon": num(r["lon"]), "p": r["_prio"], "tier": r["_tier"]}
       for r in rows if r["lat"] and r["lon"]]
tpl = (ROOT / "scripts" / "map_template.html").read_text(encoding="utf-8")
(ROOT / "map" / "index.html").write_text(tpl.replace("/*DATA*/[]", json.dumps(pts, ensure_ascii=False)), encoding="utf-8")

# ---------- stats ----------
import collections
stats = {"total": len(rows), "mapped": len(pts), "priority_4_5": len(top),
         "by_segment": dict(collections.Counter(r["segment"] for r in rows)),
         "by_priority": dict(sorted(collections.Counter(str(r["_prio"]) for r in rows).items())),
         "by_industry": dict(collections.Counter(r["industry_category"] for r in rows).most_common()),
         "by_decision_maker_flag": dict(collections.Counter(r["decision_maker_flag"] for r in rows)),
         "christmas_friday_high_risk": sum(r["christmas_friday_risk"].startswith("High") for r in rows),
         "with_audit_note": sum(bool(r["audit_note"]) for r in rows),
         "industries": len(INDUSTRIES),
         "decks_built": sum((ROOT / "decks" / sl / "index.html").exists() for sl in INDUSTRIES)}
(DATA / "stats.json").write_text(json.dumps(stats, indent=2, ensure_ascii=False), encoding="utf-8")

# ---------- industry table for the README ----------
lines = ["| Industry | Businesses | P4-5 | Universal link | AI Factory product | Deck | Brief |", "|---|---|---|---|---|---|---|"]
for sl, (label, model, q, tier) in INDUSTRIES.items():
    n = sum(r["industry_slug"] == sl for r in rows)
    t = sum(r["industry_slug"] == sl and r["_prio"] >= 4 for r in rows)
    lines.append(f"| {label} | {n} | {t} | {FACTORY[sl][0]} | {FACTORY[sl][1]} | [deck](https://nijop.github.io/tvm-field-hunt/decks/{sl}/) | [brief](playbook/industries/{sl}.md) |")
table = "\n".join(lines)
readme = (ROOT / "README.md").read_text(encoding="utf-8")
a, b = "<!-- industries:start -->", "<!-- industries:end -->"
if a in readme and b in readme:
    readme = readme[:readme.index(a) + len(a)] + "\n" + table + "\n" + readme[readme.index(b):]
    (ROOT / "README.md").write_text(readme, encoding="utf-8")

# ---------- FRIDAY_CHEATSHEET.md ----------
c = ["# Friday cheat sheet: 25 December 2026\n",
     "Skim before each door. Nobody was phoned: opening and owner presence are unconfirmed everywhere.\n",
     "**Flow:** ask the question, name their universal link back to them, open the deck (slides 2, 4, 5, 11, 12), their numbers, close on the tier or the ₹10,000 Day-7 Pilot. "
     "[All decks](https://nijop.github.io/tvm-field-hunt/decks/) | "
     "[Pitch](playbook/pitch.md) | [Objections](playbook/objections.md) | [Packages](playbook/packages.md)\n",
     "## Opener by industry\n"]
for sl, (label, model, q, tier) in INDUSTRIES.items():
    c.append(f"- **{label}** ([deck](https://nijop.github.io/tvm-field-hunt/decks/{sl}/) | [brief](playbook/industries/{sl}.md)): {q}")
c.append("\n## Call first or skip\n")
for r in top:
    if r["christmas_friday_risk"].startswith("High") or r["decision_maker_flag"].startswith("Chain"):
        why = r["christmas_friday_risk"] if r["christmas_friday_risk"].startswith("High") else "Chain or corporate: get the decision-maker's contact, do not pitch for a close"
        c.append(f"- **{r['stop_id']} {r['name']}:** {why}")
for seg, title in SEGMENTS:
    c.append(f"\n## Segment {seg}: {title}\n")
    for r in sorted((r for r in top if r["segment"] == seg), key=lambda r: (-r["_prio"], r["_seq"])):
        side = {"left": "L", "right": "R"}.get(r["side"], "?")
        flag = f" **[{r['_flags']}]**" if r["_flags"] else ""
        c.append(f"- **{r['stop_id']}** P{r['_prio']} {side} [{r['name']}](businesses/{r['folder']}/README.md): {r['ai_factory_product']} ([deck](https://nijop.github.io/tvm-field-hunt/decks/{r['category_slug']}/)), {r['_tier']}{flag}")
(ROOT / "FRIDAY_CHEATSHEET.md").write_text("\n".join(c) + "\n", encoding="utf-8")
print(json.dumps(stats, ensure_ascii=False))
