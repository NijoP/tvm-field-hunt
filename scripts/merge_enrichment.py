"""Merge data/enrichment/part_*.json into data/enrichment.json, write flat contact columns for the
builders, and refresh the contact block in every business folder. Run from the repo root, after build.py."""
import csv, json, pathlib, re, collections

ROOT = pathlib.Path(__file__).resolve().parent.parent
DATA = ROOT / "data"
OK = {"Verified", "Listed, not verified", "Not publicly listed", "Not verified"}
FIELDS = ["phone", "whatsapp", "email", "website", "instagram"]
START, END = "<!-- enrichment:start -->", "<!-- enrichment:end -->"

def clean(v):
    return re.sub(r"\s+", " ", str(v or "")).strip()

def field(d, key):
    f = d.get(key) if isinstance(d.get(key), dict) else {}
    status = clean(f.get("status"))
    value = clean(f.get("value"))
    if status not in OK:
        status = "Not verified"
    if status in ("Not publicly listed",) or not value:
        value = ""
        if status in ("Verified", "Listed, not verified"):
            status = "Not verified"
    return {"value": value, "status": status, "source": clean(f.get("source"))}

rows = list(csv.DictReader(open(DATA / "all_businesses.csv", encoding="utf-8-sig")))
ids = {r["stop_id"] for r in rows}
merged, problems = {}, []
for part in sorted((DATA / "enrichment").glob("part_*.json")):
    try:
        blob = json.loads(part.read_text(encoding="utf-8-sig"))
    except Exception as e:
        problems.append(f"{part.name}: {e}")
        continue
    for sid, d in blob.items():
        if sid not in ids or not isinstance(d, dict):
            problems.append(f"{part.name}: unknown or bad entry {sid}")
            continue
        o = d.get("owner") if isinstance(d.get("owner"), dict) else {}
        ostatus = clean(o.get("status")) if clean(o.get("status")) in OK else "Not verified"
        # A person's name is published only when verified; a single unconfirmed listing is not enough.
        oname = clean(o.get("name")) if ostatus == "Verified" else ""
        if not oname:
            ostatus = "Not verified" if ostatus == "Listed, not verified" else ("Not publicly listed" if ostatus == "Verified" else ostatus)
        lims = [{"text": clean(l.get("text")), "basis": "observed" if clean(l.get("basis")) == "observed" and clean(l.get("source")) else "hypothesis",
                 "source": clean(l.get("source"))}
                for l in (d.get("limitations") or []) if isinstance(l, dict) and clean(l.get("text"))][:3]
        merged[sid] = {**{k: field(d, k) for k in FIELDS},
                       "owner": {"name": oname, "role": clean(o.get("role")) if oname else "", "status": ostatus,
                                 "source": clean(o.get("source")), "ask_for": clean(o.get("ask_for")) or "the owner or the manager on duty"},
                       "current_offering": clean(d.get("current_offering")),
                       "digital_footprint": clean(d.get("digital_footprint")),
                       "limitations": lims,
                       "trading_status": clean(d.get("trading_status")),
                       "sources": [clean(s) for s in (d.get("sources") or []) if clean(s)][:12]}
(DATA / "enrichment.json").write_text(json.dumps(dict(sorted(merged.items())), ensure_ascii=False, indent=1), encoding="utf-8")

# ---- summary ----
summary = {"businesses": len(rows), "enriched": len(merged), "not_enriched": len(rows) - len(merged)}
for k in FIELDS:
    c = collections.Counter(m[k]["status"] for m in merged.values())
    summary[k] = {s: c.get(s, 0) for s in sorted(OK)}
c = collections.Counter(m["owner"]["status"] for m in merged.values())
summary["owner"] = {s: c.get(s, 0) for s in sorted(OK)}
summary["limitations_observed"] = sum(any(l["basis"] == "observed" for l in m["limitations"]) for m in merged.values())
summary["limitations_hypothesis_only"] = sum(bool(m["limitations"]) and all(l["basis"] == "hypothesis" for l in m["limitations"]) for m in merged.values())
(DATA / "enrichment_summary.json").write_text(json.dumps(summary, indent=2), encoding="utf-8")

# ---- flat columns in all_businesses.csv / top_prospects.csv ----
EXTRA = ["phone_verified", "phone_status", "whatsapp", "whatsapp_status", "email", "email_status", "website_verified", "website_status",
         "instagram", "instagram_status", "owner_name", "owner_status", "ask_for", "current_offering", "digital_footprint",
         "current_limitations", "trading_status"]
def flat(sid):
    m = merged.get(sid)
    if not m:
        return dict.fromkeys(EXTRA, "") | {k: "Not verified" for k in EXTRA if k.endswith("_status") and k != "trading_status"}
    return {"phone_verified": m["phone"]["value"], "phone_status": m["phone"]["status"],
            "whatsapp": m["whatsapp"]["value"], "whatsapp_status": m["whatsapp"]["status"],
            "email": m["email"]["value"], "email_status": m["email"]["status"],
            "website_verified": m["website"]["value"], "website_status": m["website"]["status"],
            "instagram": m["instagram"]["value"], "instagram_status": m["instagram"]["status"],
            "owner_name": m["owner"]["name"], "owner_status": m["owner"]["status"], "ask_for": m["owner"]["ask_for"],
            "current_offering": m["current_offering"], "digital_footprint": m["digital_footprint"],
            "current_limitations": " | ".join(f"{l['text']} ({l['basis']})" for l in m["limitations"]),
            "trading_status": m["trading_status"]}
for name in ("all_businesses.csv", "top_prospects.csv"):
    rs = list(csv.DictReader(open(DATA / name, encoding="utf-8-sig")))
    cols = [c for c in rs[0] if c not in EXTRA] + EXTRA
    for r in rs:
        r.update(flat(r["stop_id"]))
    with open(DATA / name, "w", newline="", encoding="utf-8-sig") as fh:
        w = csv.DictWriter(fh, fieldnames=cols); w.writeheader(); w.writerows(rs)

# ---- contact block in every business folder ----
def line(label, f):
    return f"| {label} | {f['value'] or '-'} | {f['status']} |"
def block(r):
    m = merged.get(r["stop_id"])
    if not m:
        return f"{START}\n## Contact and decision-maker\n\nNot enriched yet. Ask for the owner or the manager on duty.\n{END}"
    o = m["owner"]
    owner = f"{o['name']}{' (' + o['role'] + ')' if o['role'] else ''}: {o['status']}" if o["name"] else o["status"]
    lims = "\n".join(f"- {l['text']} ({l['basis']})" for l in m["limitations"]) or "- None recorded."
    return f"""{START}
## Contact and decision-maker

Checked 24 Dec 2026 from public sources. "Verified" means the business's own page or two listings that agree. Nobody was contacted.

| | Value | Status |
|---|---|---|
{line('Phone', m['phone'])}
{line('WhatsApp', m['whatsapp'])}
{line('Email', m['email'])}
{line('Website', m['website'])}
{line('Instagram', m['instagram'])}

- **Owner / decision-maker:** {owner}
- **Ask for:** {o['ask_for']}
- **Riding order:** stop {r['stop_id']} in segment {r['segment']}, {r['side']} side. [Pin]({r['pin'] or r['google_maps']}) | [Directions](https://www.google.com/maps/dir/?api=1&travelmode=two-wheeler&destination={(r['lat'] + ',' + r['lon']) if r['lat'] else r['google_maps'].split('query=')[-1]})
- **What they do now:** {m['current_offering'] or 'Not verified'}
- **Digital footprint:** {m['digital_footprint'] or 'Not checked'}
- **Trading status:** {m['trading_status'] or 'Not verified'}

**Current limitations:**
{lims}
{END}"""
n = 0
for r in rows:
    f = ROOT / "businesses" / r["folder"] / "README.md"
    t = f.read_text(encoding="utf-8")
    b = block(r)
    if START in t and END in t:
        t = t[:t.index(START)] + b + t[t.index(END) + len(END):]
    else:
        m2 = re.search(r"\n## (AI Factory fit|Ecosystem fit)", t)
        pos = m2.start() + 1 if m2 else len(t)
        t = t[:pos] + b + "\n\n" + t[pos:]
    f.write_text(t, encoding="utf-8"); n += 1
print(json.dumps(summary)); print("folders updated", n, "problems", problems[:5])
