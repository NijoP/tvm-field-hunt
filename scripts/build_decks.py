"""Build the industry slide decks and their launcher hub.
Run from the repo root:  python scripts/build_decks.py

Reads   decks/content/<slug>.json, data/all_businesses.csv, scripts/taxonomy.py,
        decks/template/deck.html, decks/assets/deck.css and deck.js
Writes  decks/<slug>/index.html (self-contained) and decks/index.html

A deck whose JSON is invalid is reported and skipped; the exit code is then 1.
Files starting with an underscore are skipped. To preview one file somewhere else:
        python scripts/build_decks.py --only decks/content/_draft.json --out C:/some/folder
"""
import argparse, csv, html, json, pathlib, re, sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from taxonomy import FACTORY, INDUSTRIES, TIERS

ROOT = pathlib.Path(__file__).resolve().parent.parent
DECKS = ROOT / "decks"
CHEATSHEET = "https://github.com/NijoP/tvm-field-hunt/blob/main/FRIDAY_CHEATSHEET.md"

TIER_INCLUDES = {
    "Foundation Storefront": "The storefront layer and the Monitor & Diagnosis Agent",
    "Growth Loop": "Everything in Foundation, plus the Growth & Ads Agent and WhatsApp follow-up for repeat customers",
    "Creative Loop": "Everything in Growth Loop, plus 4 Reels a month edited from footage you shoot",
    "Scale": "Several branches, chains and custom integrations",
    "Day-7 Pilot": "One working slice of your factory, shown in 7 days",
}
TIER_TERM = {"Scale": "quoted", "Day-7 Pilot": "one time"}  # everything else is a 12-month term
STAGES = ["Monitor", "Diagnosis", "Ads & scale", "Reels & retention"]

# ---------- validation ----------
# A string is an int: the word limit (0 = none). Over-long text is a warning, not an error.
# A list is (minimum items, maximum items, item schema).
SCHEMA = {
    "slug": 0, "label": 0, "factory_name": 0, "tagline": 12,
    "universal_link": {"heading": 10, "reality": (3, 3, 22), "seasons": (3, 5, 0), "leak": 25},
    "why_websites_fail": {"heading": 10, "points": (3, 3, 20), "pivot": 35},
    "factory": {"inputs": (3, 3, 4), "storefront": 18, "monitor": 16, "ads": 16, "creative": 16, "outputs": (3, 3, 4)},
    "loop_example": {"heading": 10, "steps": (4, 4, {"stage": 0, "text": 24})},
    "business_model": {"heading": 0, "steps": (5, 5, {"label": 4, "detail": 16}), "note": 25},
    "funnel": {"heading": 0, "stages": (5, 5, {"label": 3, "detail": 14}), "compounding": 30},
    "before_after": {"before": (4, 4, 12), "after": (4, 4, 12)},
    "pricing": {"lead_tier": 0, "why": 25, "cap_rule": 25},
    "payback": {"heading": 0, "assumptions": (3, 4, {"label": 0, "value": 0}),
                "rows": (1, 3, {"tier": 0, "fee": 0, "covers": 12}), "note": 25},
    "day7": {"deliverable": 25, "needs": (3, 3, 10), "day30": 20, "next_step": 20, "manglish": 20},
}


def check(value, schema, path, errors, warnings):
    if isinstance(schema, dict):
        if not isinstance(value, dict):
            errors.append(f"{path or 'top level'}: expected an object")
            return
        for key, sub in schema.items():
            where = f"{path}.{key}" if path else key
            if key not in value:
                errors.append(f"{where}: missing")
            else:
                check(value[key], sub, where, errors, warnings)
        for key in value.keys() - schema.keys():
            warnings.append(f"{path + '.' if path else ''}{key}: not in the schema, ignored")
    elif isinstance(schema, tuple):
        low, high, item = schema
        if not isinstance(value, list):
            errors.append(f"{path}: expected a list")
            return
        if not low <= len(value) <= high:
            want = f"exactly {low}" if low == high else f"{low} to {high}"
            errors.append(f"{path}: needs {want} items, has {len(value)}")
        for i, v in enumerate(value):
            check(v, item, f"{path}[{i}]", errors, warnings)
    elif not isinstance(value, str) or not value.strip():
        errors.append(f"{path}: expected non-empty text")
    elif schema and len(value.split()) > schema:
        warnings.append(f"{path}: {len(value.split())} words, limit {schema}")


def validate(d, stem):
    """Return (errors, warnings). stem is the expected slug, or None to accept any known one."""
    errors, warnings = [], []
    check(d, SCHEMA, "", errors, warnings)
    if errors:
        return errors, warnings
    slug = d["slug"]
    if slug not in INDUSTRIES:
        errors.append(f"slug: '{slug}' is not an industry in taxonomy.py")
    elif stem is not None and slug != stem:
        errors.append(f"slug: '{slug}' does not match the file name")
    elif d["factory_name"] != FACTORY[slug][1]:
        warnings.append(f"factory_name: '{d['factory_name']}' differs from taxonomy.py '{FACTORY[slug][1]}'")
    if d["pricing"]["lead_tier"] not in TIERS:
        errors.append(f"pricing.lead_tier: '{d['pricing']['lead_tier']}' is not one of {', '.join(TIERS)}")
    elif slug in INDUSTRIES and d["pricing"]["lead_tier"] != INDUSTRIES[slug][3]:
        warnings.append(f"pricing.lead_tier: differs from taxonomy.py '{INDUSTRIES[slug][3]}'")
    if [s["stage"] for s in d["loop_example"]["steps"]] != STAGES:
        errors.append(f"loop_example.steps: stages must be, in order, {', '.join(STAGES)}")
    for i, row in enumerate(d["payback"]["rows"]):
        if row["tier"] not in TIERS:
            errors.append(f"payback.rows[{i}].tier: '{row['tier']}' is not one of {', '.join(TIERS)}")
        elif rupees(TIERS[row["tier"]][0]) not in row["fee"]:
            warnings.append(f"payback.rows[{i}].fee: '{row['fee']}' differs from taxonomy.py "
                            f"{rupees(TIERS[row['tier']][0])}")
    if "estimate" not in d["payback"]["note"].lower():
        warnings.append("payback.note: must include the word 'estimate'")
    return errors, warnings


# ---------- helpers ----------
def esc(s):
    return html.escape(str(s), quote=True)


def sentence(s):
    s = s.strip()
    return s[:1].upper() + s[1:]


def rupees(n):
    """25000 -> ₹25,000 and 120000 -> ₹1,20,000 (Indian grouping)."""
    s = str(int(n))
    head, tail = s[:-3], s[-3:]
    groups = []
    while head:
        groups.insert(0, head[-2:])
        head = head[:-2]
    return "₹" + ",".join(groups + [tail])


def arrow(cls=""):
    return (f'<svg class="arr{" " + cls if cls else ""}" viewBox="0 0 24 24" aria-hidden="true">'
            '<path d="M2 12h19M14 5l7 7-7 7"/></svg>')


def items(values):
    return "".join(f"<li>{esc(v)}</li>" for v in values)


def fill(template, values):
    """One pass, so braces inside the content are never treated as placeholders."""
    return re.sub(r"\{\{(\w+)\}\}", lambda m: values[m.group(1)], template)


# ---------- slide parts ----------
MONTHS = "jan feb mar apr may jun jul aug sep oct nov dec".split()
# Only peaks with a settled time of year. Anything else is listed without a month.
PEAKS = [("onam", (8, 9)), ("vishu", (4,)), ("christmas", (12,)), ("new year", (1,)), ("reopening", (6,))]


def season_months(label):
    text = label.lower()
    if re.match(r"(before|after)\b", text):  # "After Onam" is not Onam's own months
        return [], False
    named = [MONTHS.index(m) + 1 for m in re.findall(r"\b(" + "|".join(MONTHS) + r")[a-z]*\b", text)]
    if len(named) == 2 and re.search(r"[a-z]\s*(-|–|to)\s*[a-z]", text):
        first, last = named
        return [(first - 1 + i) % 12 + 1 for i in range((last - first) % 12 + 1)], True
    if named:
        return named, True
    return [m for word, months in PEAKS if word in text for m in months], False


def year_strip(labels):
    peaks, lines = set(), []
    for label in labels:
        months, already_named = season_months(label)
        peaks.update(months)
        when = "" if already_named or not months else " " + "–".join(MONTHS[m - 1].title() for m in months)
        lines.append(f'<li><b>{esc(label)}</b><span class="muted">{when}</span></li>')
    cells = "".join(f'<span{" class=peak" if i + 1 in peaks else ""}>{m[0].upper()}</span>' for i, m in enumerate(MONTHS))
    return cells, "".join(lines)


def flow(steps, title, text, numbered=False):
    out = []
    for i, s in enumerate(steps):
        num = f'<span class="num">{i + 1}</span>' if numbered else ""
        out.append(f'<li>{arrow() if i else ""}<div class="box"><h3>{num}{esc(s[title])}</h3><p>{esc(s[text])}</p></div></li>')
    return "".join(out)


def tier_rows(lead):
    rows = []
    for name, (price, caps) in TIERS.items():
        pick = name == lead
        amount = ("from " if name == "Scale" else "") + rupees(price)
        rows.append(
            f'<tr role="row"{" class=pick" if pick else ""}>'
            f'<th scope="row" role="rowheader">{esc(name)}{"<span class=start>Where we would start</span>" if pick else ""}</th>'
            f'<td role="cell" class="price">{amount}<span class="term">{TIER_TERM.get(name, "for 12 months")}</span></td>'
            f'<td role="cell" class="wide">{esc(TIER_INCLUDES[name])}</td>'
            f'<td role="cell" class="wide"><span class="lbl muted">Caps: </span>{esc(sentence(caps))}</td></tr>')
    return "".join(rows)


def safe_note(note):
    """Audit notes may quote a rating or revenue figure. Those never go on a slide, so drop that clause."""
    private = re.compile(r"revenue|turnover|crore|\d(\.\d)?[- ]?(star|rating)|rat(ed|ing)\D{0,12}\d|\d+ reviews", re.I)
    kept = [c for c in re.split(r"(?<=[.;])\s+", note.strip()) if not private.search(c)]
    return sentence(" ".join(kept)) or "See the audit note in this stop's folder."


def priority(r):
    try:
        return int(float(r["priority"]))
    except ValueError:
        return 0


def lead_list(rows):
    """rows: every business in one industry. Returns (summary, list items)."""
    top = sorted((r for r in rows if priority(r) >= 4), key=lambda r: (-priority(r), r["stop_id"]))
    total = f"{len(rows)} businesses in this industry on the loop."
    if top:
        summary = f"{total} {len(top)} at priority 4 or 5."
    else:
        threes = sorted((r for r in rows if priority(r) == 3), key=lambda r: r["stop_id"])
        top = threes[:6]
        summary = f"{total} None at priority 4 or 5" + (
            f", so these are priority 3 stops ({len(top)} of {len(threes)})." if top else " and none at priority 3.")
    out = []
    for r in top:
        flags = []
        if r["decision_maker_flag"].startswith("Chain"):
            flags.append("Chain or corporate: the decision may not be made here.")
        if r["christmas_friday_risk"].startswith("High"):
            why = r["christmas_friday_risk"].partition(":")[2].strip()
            flags.append(f"High closing risk: {why}." if why else "High closing risk.")
        if r["audit_note"].strip():
            flags.append(safe_note(r["audit_note"]))
        out.append(f'<li><p><span class="id">{esc(r["stop_id"])}</span><b>{esc(r["name"])}</b></p>'
                   f'<p class="muted">{esc(r["landmark_or_address"] or "Area not recorded")}</p>'
                   + "".join(f'<p class="flag">{esc(f)}</p>' for f in flags) + "</li>")
    return summary, "".join(out)


def deck_values(d, rows, css, js):
    ul, web, fac = d["universal_link"], d["why_websites_fail"], d["factory"]
    model, fun, ba, pay, day = d["business_model"], d["funnel"], d["before_after"], d["payback"], d["day7"]
    year, seasons = year_strip(ul["seasons"])
    summary, leads = lead_list(rows)
    text = {  # plain text, escaped below
        "label": d["label"], "factory_name": d["factory_name"], "tagline": d["tagline"],
        "universal_heading": ul["heading"], "leak": ul["leak"],
        "websites_heading": web["heading"], "pivot": web["pivot"],
        "storefront": fac["storefront"], "monitor": fac["monitor"], "ads": fac["ads"], "creative": fac["creative"],
        "loop_heading": d["loop_example"]["heading"],
        "model_heading": model["heading"], "model_note": model["note"],
        "funnel_heading": fun["heading"], "compounding": fun["compounding"],
        "leads_summary": summary,
        "pricing_why": d["pricing"]["why"], "cap_rule": d["pricing"]["cap_rule"],
        "payback_heading": pay["heading"], "payback_note": pay["note"],
        "deliverable": day["deliverable"], "day30": day["day30"], "next_step": day["next_step"], "manglish": day["manglish"],
    }
    values = {k: esc(v) for k, v in text.items()}
    values.update({  # HTML fragments, built from escaped parts
        "css": css, "js": js,
        "arrow": arrow(), "arrow1": arrow("arr1"), "arrow2": arrow("arr2"), "arrow_back": arrow("back"),
        "foot": f'<footer class="slide-foot"><span>Tusk Innovation Global Pvt Ltd</span><span>{esc(d["factory_name"])}</span></footer>',
        "reality": items(ul["reality"]), "year": year, "seasons": seasons,
        "points": items(web["points"]), "inputs": items(fac["inputs"]), "outputs": items(fac["outputs"]),
        "loop_steps": flow(d["loop_example"]["steps"], "stage", "text", numbered=True),
        "model_steps": flow(model["steps"], "label", "detail"),
        "funnel_stages": "".join(f'<li><h3>{esc(s["label"])}</h3><p>{esc(s["detail"])}</p></li>' for s in fun["stages"]),
        "before_after": "".join(f"<tr><td>{esc(b)}</td><td>{esc(a)}</td></tr>" for b, a in zip(ba["before"], ba["after"])),
        "leads": leads,
        "tiers": tier_rows(d["pricing"]["lead_tier"]),
        "payback_rows": "".join(
            f'<li><h3>{esc(r["tier"])}</h3><p class="fee">{esc(r["fee"])}</p><p class="lead">{esc(r["covers"])}</p></li>'
            for r in pay["rows"]),
        "assumptions": "".join(f'<tr><th scope="row">{esc(a["label"])}</th><td>{esc(a["value"])}</td></tr>'
                               for a in pay["assumptions"]),
        "needs": items(day["needs"]),
    })
    return values


# ---------- hub ----------
HUB = """<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex">
<title>AI Factory decks | Tusk Innovation Global</title>
<link rel="icon" href="data:,">
<style>
{{css}}
</style>
<script>
try{var t=localStorage.getItem("tusk-theme");if(t==="dark"||t==="light")document.documentElement.setAttribute("data-theme",t)}catch(e){}
</script>
</head>
<body>
<main class="hub">
<header>
<p class="kicker">Tusk Innovation Global Pvt Ltd</p>
<h1>AI Factory decks</h1>
<p>An AI Factory is one system, built for one industry, that runs, markets and grows the business.</p>
<nav class="hub-links" aria-label="Field kit"><a href="../map/">Live map</a><a href="{{cheatsheet}}">Friday cheat sheet</a></nav>
</header>
<ul class="cards">{{cards}}</ul>
</main>
</body>
</html>
"""


def hub_card(slug, rows, ready):
    label = INDUSTRIES[slug][0]
    link, factory = FACTORY[slug]
    top = sum(priority(r) >= 4 for r in rows)
    if ready:
        go = (f'<div class="go"><a class="main" href="{slug}/index.html" aria-label="Open deck: {esc(label)}">Open deck</a>'
              f'<a href="{slug}/index.html?prep=1" aria-label="Prep mode: {esc(label)}">Prep mode</a></div>')
    else:
        go = '<p class="none">Deck not built</p>'
    return (f'<li class="card"><p class="tag">{esc(label)}</p><h2>{esc(factory)}</h2><p>{esc(link)}</p>'
            f'<p class="muted">{len(rows)} businesses, {top} at priority 4-5</p>{go}</li>')


# ---------- main ----------
def write(path, text):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(text, encoding="utf-8", newline="\n")


def main():
    for stream in (sys.stdout, sys.stderr):
        stream.reconfigure(encoding="utf-8")
    ap = argparse.ArgumentParser(description="Build the industry decks and the launcher hub.")
    ap.add_argument("--only", type=pathlib.Path, help="build just this JSON file (may start with an underscore)")
    ap.add_argument("--out", type=pathlib.Path, default=DECKS, help="output folder (default: decks)")
    args = ap.parse_args()

    if TIERS.keys() != TIER_INCLUDES.keys():
        sys.exit("ERROR taxonomy.py TIERS and build_decks.py TIER_INCLUDES list different tiers")

    css_all = (DECKS / "assets" / "deck.css").read_text(encoding="utf-8")
    css_deck = re.sub(r"/\* hub:start.*?hub:end \*/", "", css_all, flags=re.S)
    js = (DECKS / "assets" / "deck.js").read_text(encoding="utf-8")
    template = (DECKS / "template" / "deck.html").read_text(encoding="utf-8")

    by_slug = {slug: [] for slug in INDUSTRIES}
    with open(ROOT / "data" / "all_businesses.csv", encoding="utf-8-sig", newline="") as f:
        for r in csv.DictReader(f):
            if r["industry_slug"] in by_slug:
                by_slug[r["industry_slug"]].append(r)

    files = [args.only] if args.only else sorted(
        p for p in (DECKS / "content").glob("*.json") if not p.name.startswith("_"))
    ready, failed = set(), 0
    for path in files:
        try:
            data, errors, warnings = json.loads(path.read_text(encoding="utf-8-sig")), [], []
        except (OSError, ValueError) as e:  # ValueError covers bad JSON and bad UTF-8
            errors, warnings = [f"cannot be read as JSON: {e}"], []
        else:
            errors, warnings = validate(data, None if args.only else path.stem)
        for w in warnings:
            print(f"WARNING {path.name}: {w}")
        if errors:
            failed += 1
            for e in errors:
                print(f"ERROR {path.name}: {e}", file=sys.stderr)
            if (args.out / path.stem / "index.html").exists():
                ready.add(path.stem)
                print(f"SKIPPED {path.name}: the deck from the last good build was left in place", file=sys.stderr)
            else:
                print(f"SKIPPED {path.name}", file=sys.stderr)
            continue
        slug = data["slug"]
        page = fill(template, deck_values(data, by_slug[slug], css_deck, js))
        write(args.out / slug / "index.html", page)
        ready.add(slug)
        print(f"built {slug}/index.html ({len(page.encode('utf-8')) // 1024} KB)")

    cards = "".join(hub_card(slug, by_slug[slug], slug in ready) for slug in INDUSTRIES)
    write(args.out / "index.html", fill(HUB, {"css": css_all, "cheatsheet": CHEATSHEET, "cards": cards}))
    missing = [s for s in INDUSTRIES if s not in ready]
    print(f"built index.html (hub): {len(ready)} of {len(INDUSTRIES)} decks linked, {failed} failed")
    if missing:
        print("not built yet: " + ", ".join(missing))
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
