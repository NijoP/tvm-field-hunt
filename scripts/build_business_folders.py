"""Create one folder per business under businesses/ with a README.md profile.
Folders whose README.md contains the marker <!-- deep-research --> were written by hand
or by a research pass and are never overwritten. Run from the repo root.
"""
import csv, json, pathlib, re, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "businesses"
MARK = "<!-- deep-research -->"
BATCH_DIR = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else None

AREA = {
    "A": "PMG, Plamoodu, Pattom and Kesavadasapuram: a main arterial road with government offices, coaching centres, apartments and steady commuter traffic.",
    "B": "Kesavadasapuram, Ulloor and Medical College: dominated by the Government Medical College campus and the hospitals around it, so patients, attendants, students and medical staff are the main footfall.",
    "C": "Kuravankonam, Kowdiar, Vellayambalam and Sasthamangalam: the city's higher-income residential belt, with boutiques, salons, clinics and cafes serving households that spend more per visit.",
    "D": "Museum, Palayam, Statue, MG Road and Thampanoor: the old commercial centre, with the Secretariat, the railway and bus stations, tourists, office workers and heavy walk-in retail traffic.",
}
# (keywords, system name, build effort, what it needs)
MODELS = [
    (("book", "remind", "appointment", "salon", "clinic", "dental", "lab", "scan", "spa", "recall"),
     "WhatsApp booking and reminder agent", "35-45 hours",
     "the business's WhatsApp number, service list with durations and prices, working hours"),
    (("order", "restaurant", "cafe", "bakery", "menu", "table", "parcel", "food"),
     "WhatsApp ordering and repeat-customer agent", "30-40 hours",
     "menu with prices, delivery or pickup rules, the business's WhatsApp number"),
    (("lead", "follow", "enquiry", "showroom", "dealer", "quote", "admission", "room", "hotel", "lodg"),
     "Lead capture and follow-up agent", "40-50 hours",
     "current enquiry sources, price list or tariff, the person who closes sales"),
    (("crm", "broadcast", "stock", "billing", "customer list", "loyalty", "retail", "shop"),
     "Customer list and broadcast agent", "30-40 hours",
     "billing export or customer register, product categories, offer calendar"),
    (("website", "google", "profile", "review", "presence", "listing"),
     "Website, Google profile and review-reply agent", "15-25 hours",
     "photos, service list, owner access to the Google Business Profile"),
]

def slug(s):
    return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")[:50]

def model_for(r):
    text = (r["offer"] + " " + r["ai_fix"] + " " + r["category"]).lower()
    for keys, name, hours, needs in MODELS:
        if any(k in text for k in keys):
            return name, hours, needs
    return "Custom automation (scope first)", "to be scoped", "a 30-minute walkthrough of how the work is done today"

def inr(v):
    try:
        return f"₹{int(float(v)):,}"
    except ValueError:
        return "to be quoted"

rows = list(csv.DictReader(open(ROOT / "data" / "all_businesses.csv", encoding="utf-8-sig")))
OUT.mkdir(exist_ok=True)
index, seen, deep_n = [], set(), 0
for r in rows:
    folder = f"{r['stop_id']}-{slug(r['name'])}"
    assert folder not in seen, folder
    seen.add(folder)
    r["folder"] = folder
    d = OUT / folder
    d.mkdir(exist_ok=True)
    f = d / "README.md"
    deep = f.exists() and MARK in f.read_text(encoding="utf-8")
    deep_n += deep
    index.append((r, deep))
    if deep:
        continue
    name, hours, needs = model_for(r)
    f.write_text(f"""# {r['name']}

> **Research depth: baseline.** This profile is built from a map entry and reasoning about this type of business. It was not individually researched. Confirm every point in the shop before quoting it.

| | |
|---|---|
| Stop | {r['stop_id']}, {r['side']} side of the road |
| Category | {r['category']} |
| Where | {r['landmark_or_address'] or 'see map pin'} |
| Phone | {r['phone'] or 'not found'} |
| Website | {r['website'] or 'none found'} |
| Open 25 Dec | {r['open_dec25']} |
| Owner on site | {r['decision_maker_on_site']} |
| Priority | {r['priority']}/5 |
| Confidence | {r['confidence']} |
| Map | [Google Maps]({r['google_maps']}){' / [pin](' + r['pin'] + ')' if r['pin'] else ''} |

## 1. The business
{r['what_they_do']}

## 2. Its market
Area: {AREA[r['segment']]}

Who buys from this specific business, and who it competes with, was not researched. Ask the owner: "Ningalude customers kooduthalum evide ninnaanu varunnath?"

## 3. Finances
Not researched. No public figures were found or looked for. Do not quote a revenue number. Get the three numbers that matter from the owner: customers per day, average bill, and how many enquiries go unanswered.

## 4. Current bottlenecks (hypothesis)
{r['likely_blockers']}

Growth levers: {r['growth_levers']}

## 5. The fix: {name}
{r['ai_fix']}

What it needs from the owner: {needs}.

## 6. Cost of building it
| | |
|---|---|
| Build effort | {hours} of your own time |
| Cash outlay to build | Low: mostly your time. Budget for a domain or hosting if a site is included. |
| Running cost | WhatsApp Business messaging fees, hosting and AI usage. Price these at current rates before you quote a 12-month term. |
| Price to the client | {inr(r['price_inr'])} for 12 months ({r['offer']}) |

## 7. How it helps and grows the business (estimate)
{r['expected_outcome']}

## Opening line
> {r['pitch_line_manglish']}

## Sources
{r['source']}

{r['evidence_notes']}
""", encoding="utf-8")

lines = ["# Businesses\n",
         f"{len(rows)} folders, one per business, in riding order. **Deep** profiles were individually researched; "
         "**baseline** profiles come from a map entry and category reasoning.\n",
         "| Stop | Business | Category | Priority | Depth |", "|---|---|---|---|---|"]
for r, deep in index:
    lines.append(f"| {r['stop_id']} | [{r['name']}]({r['folder']}/README.md) | {r['category']} | {r['priority']} | {'deep' if deep else 'baseline'} |")
(OUT / "README.md").write_text("\n".join(lines) + "\n", encoding="utf-8")
print("folders", len(rows), "deep", deep_n)

if BATCH_DIR:
    BATCH_DIR.mkdir(parents=True, exist_ok=True)
    top = [r for r in rows if int(r["priority"]) >= 4]
    n = 8
    for i in range(n):
        part = top[i::n]
        for r in part:
            r["readme_path"] = str((OUT / r["folder"] / "README.md")).replace("\\", "/")
        (BATCH_DIR / f"batch_{i+1}.json").write_text(json.dumps(part, ensure_ascii=False, indent=1), encoding="utf-8")
        print("batch", i + 1, len(part))
