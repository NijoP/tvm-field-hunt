"""Add the industry and risk columns to data/segment_*.csv. Idempotent. Run from the repo root."""
import csv, pathlib
import sys, pathlib as _p; sys.path.insert(0, str(_p.Path(__file__).resolve().parent))
from taxonomy import INDUSTRIES, CATEGORY_RULES, TEXT_RULES, OVERRIDES, NEW_COLS, FACTORY

DATA = pathlib.Path(__file__).resolve().parent.parent / "data"
VAGUE = {"retail", "retail (franchise)"}

def classify(r):
    cat = r["category"].lower().strip()
    text = (r["name"] + " " + r["what_they_do"]).lower()
    if "theatre" in text:
        return "general-specialty-retail"
    if cat in VAGUE:
        for keys, slug in TEXT_RULES:
            if any(k in text for k in keys):
                return slug
        return "general-specialty-retail"
    if cat == "auto" and "taxi" in text:
        return "hotels-stays-travel"
    for keys, slug in CATEGORY_RULES:
        if any(k in cat for k in keys):
            return slug
    return "general-specialty-retail"

def dm_flag(r):
    cat = r["category"].lower()
    if any(k in cat for k in ("franchise", "branded outlet", "hospital")) or r["decision_maker_on_site"] == "unlikely":
        return "Chain or Corporate Blocker"
    return "Likely Owner On-Site" if r["decision_maker_on_site"] == "likely" else "Independent"

def xmas(r):
    return {"unlikely": "High: likely closed on Christmas Day",
            "unknown": "Medium: opening not confirmed"}.get(r["open_dec25"], "Low: this type of business is usually open, but nobody confirmed it")

# A researched dossier's own starting offer wins over the category default.
BIZ = DATA.parent / "businesses"
def dossier_offer(sid):
    for d in BIZ.glob(sid + "-*"):
        t = (d / "README.md").read_text(encoding="utf-8")
        if "<!-- deep-research -->" not in t or "**Starting offer:**" not in t:
            return None
        line = t.split("**Starting offer:**", 1)[1].strip().split("\n", 1)[0].lower()[:160]
        hits = [(line.find(k), v) for k, v in (("pilot", "Day-7 Pilot"), ("scale", "Scale"), ("contact", "Scale"),
                                               ("creative", "Creative Loop"), ("growth", "Growth Loop"),
                                               ("foundation", "Foundation Storefront")) if k in line]
        return min(hits)[1] if hits else None
    return None

total = 0
for f in sorted(DATA.glob("segment_?.csv")):
    seg = f.stem[-1]
    rows = list(csv.DictReader(open(f, encoding="utf-8-sig")))
    base = [c for c in rows[0] if c not in NEW_COLS]
    for r in rows:
        try:
            sid = f"{seg}{int(float(r['seq'])):03d}"
        except ValueError:
            sid = ""
        ov = OVERRIDES.get(sid, {})
        if "name" in ov:
            r["name"] = ov["name"]
        slug = classify(r)
        label, model, question, tier = INDUSTRIES[slug]
        r.update(industry_category=label, industry_slug=slug, ecosystem_model=model, entry_question=question,
                 decision_maker_flag=ov.get("decision_maker_flag", dm_flag(r)),
                 christmas_friday_risk=ov.get("christmas_friday_risk", xmas(r)),
                 audit_note=ov.get("audit_note", ""), starting_offer=tier)
        r["starting_offer"] = dossier_offer(sid) or r["starting_offer"]
        r["category_slug"] = slug
        r["universal_link"], r["ai_factory_product"] = FACTORY[slug]
        r["deck_path"] = f"decks/{slug}/index.html"
    with open(f, "w", newline="", encoding="utf-8-sig") as fh:
        w = csv.DictWriter(fh, fieldnames=base + NEW_COLS)
        w.writeheader(); w.writerows(rows)
    total += len(rows)
print("categorized", total)
