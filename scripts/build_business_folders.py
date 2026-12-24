"""Create one folder per business under businesses/ with a README.md profile.
Folders whose README.md contains the marker <!-- deep-research --> were written by hand
or by a research pass and are never overwritten. Run from the repo root.
"""
import csv, json, pathlib, re, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from taxonomy import TIERS, LOOPS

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
def slug(s):
    return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")[:50]

def inr(v):
    try:
        return f"₹{int(float(v)):,}"
    except ValueError:
        return "to be quoted"

rows = list(csv.DictReader(open(ROOT / "data" / "all_businesses.csv", encoding="utf-8-sig")))
OUT.mkdir(exist_ok=True)
index, seen, deep_n = [], set(), 0
for r in rows:
    folder = r["folder"]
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
    price, caps = TIERS[r["starting_offer"]]
    store, mon, ads, creative, conv = LOOPS[r["industry_slug"]]
    chain = r["decision_maker_flag"].startswith("Chain")
    offer = (f"Do not pitch for a close. Get the decision-maker's name and number; a chain or group needs the Scale tier (from ₹{TIERS['Scale'][0]:,}), by appointment."
             if chain else
             f"{r['starting_offer']} at ₹{price:,} for 12 months, or the ₹10,000 Day-7 Pilot if the owner will not commit today. Caps: {caps}.")
    risks = [x for x in (r["audit_note"],
                         "Christmas/Friday: " + r["christmas_friday_risk"],
                         "Stale data risk: this rests on a map entry that may be years old. Confirm the signboard." if r["confidence"] == "hypothesis" else "",
                         f"Has a website on record ({r['website']}): pitch the agent loop, not a site." if r["website"] else "") if x]
    f.write_text(f"""# {r['name']}

> **Research depth: baseline.** Built from a map entry and reasoning about this type of business. Not individually researched. Confirm every point in the shop before saying it.

| | |
|---|---|
| Stop | {r['stop_id']}, {r['side']} side of the road |
| Industry | {r['industry_category']} |
| Ecosystem model | {r['ecosystem_model']} |
| Universal link | {r['universal_link']} |
| AI Factory product | {r['ai_factory_product']} |
| Pitch deck | [open deck](../../{r['deck_path']}) / [prep mode](../../{r['deck_path']}?prep=1) |
| Type | {r['category']} |
| Where | {r['landmark_or_address'] or 'see map pin'} |
| Phone | {r['phone'] or 'not found'} |
| Website | {r['website'] or 'none found'} |
| Decision-maker | {r['decision_maker_flag']} |
| Christmas / Friday risk | {r['christmas_friday_risk']} |
| Priority | {r['priority']}/5 |
| Confidence | {r['confidence']} |
| Map | [Google Maps]({r['google_maps']}){' / [pin](' + r['pin'] + ')' if r['pin'] else ''} |

## AI Factory fit

**Universal link here:** {r['universal_link']}. That is what the {r['ai_factory_product']} is built to do for this business.

**Revenue leak (hypothesis):** {r['likely_blockers']}

**Walk-in question:** {r['entry_question']}

This is the category question. Adapt it to what you see on the shelves or the board before you ask.

**Storefront:** {store}

**Factory loop (example for this type of business):**
- **Storefront layer:** {store}
- **Monitor & Diagnosis:** {mon}
- **Growth & Ads:** {ads}
- **Creative & Content Loop: Reels:** {creative}
- **Creative & Content Loop: retention:** {conv}

**Key risk:**
{chr(10).join('- ' + x for x in risks)}

**Starting offer:** {offer} Ad spend is always paid by the client directly.

**Blueprint:** [{r['industry_category']}](../../playbook/industries/{r['industry_slug']}.md)

## 1. The business
{r['what_they_do']}

## 2. Its market
Area: {AREA[r['segment']]}

Who buys from this specific business, and who it competes with, was not researched.

## 3. Finances
Not researched. Do not quote a revenue number. Get the owner's own figures with the walk-in question and the two follow-ups in the blueprint.

## 4. Likely bottlenecks (hypothesis)
{r['likely_blockers']}

Growth levers: {r['growth_levers']}

## 5. Cost and payback
See the blueprint for running cost at the caps and the payback arithmetic for this industry. Replace its assumptions with the owner's numbers.

## Sources
{r['source']}

{r['evidence_notes']}
""", encoding="utf-8")

lines = ["# Businesses\n",
         f"{len(rows)} folders, one per business, in riding order. **Deep** profiles were individually researched; "
         "**baseline** profiles come from a map entry and category reasoning.\n",
         "| Stop | Business | Industry | Priority | Depth | Flags |", "|---|---|---|---|---|---|"]
for r, deep in index:
    lines.append(f"| {r['stop_id']} | [{r['name']}]({r['folder']}/README.md) | {r['industry_category']} | {r['priority']} | {'deep' if deep else 'baseline'} | {'chain/corporate ' if r['decision_maker_flag'].startswith('Chain') else ''}{'closure risk ' if r['christmas_friday_risk'].startswith('High') else ''}{'see note' if r['audit_note'] else ''} |")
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
