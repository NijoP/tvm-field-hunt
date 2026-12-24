/**
 * Copies the sales kit from the repository root into public/. The repository is the only source of business data.
 * Run by `npm run sync`, and automatically before `dev` and `build`.
 */
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { withholdDossier, withholdFigures } from './withhold.mjs'

const here = dirname(fileURLToPath(import.meta.url))
const repo = resolve(here, '../..')
const pub = resolve(here, '../public')
const out = join(pub, 'data')

const read = (p) => readFileSync(join(repo, p), 'utf8').replace(/^\uFEFF/, '')
const write = (p, text) => {
  const target = join(out, p)
  mkdirSync(dirname(target), { recursive: true })
  writeFileSync(target, text)
}
const writeJson = (p, value) => write(p, JSON.stringify(value))
function fail(message) {
  console.error(`sync-data: ${message}`)
  process.exit(1)
}

/** RFC 4180: quoted fields may hold commas, newlines and doubled quotes. */
function parseCsv(text) {
  const rows = []
  let row = []
  let field = ''
  let quoted = false
  for (let i = 0; i < text.length; i++) {
    const c = text[i]
    if (quoted) {
      if (c !== '"') field += c
      else if (text[i + 1] === '"') {
        field += '"'
        i++
      } else quoted = false
    } else if (c === '"') quoted = true
    else if (c === ',') {
      row.push(field)
      field = ''
    } else if (c === '\n') {
      row.push(field)
      rows.push(row)
      row = []
      field = ''
    } else if (c !== '\r') field += c
  }
  if (quoted) fail('all_businesses.csv ends inside a quoted field')
  if (field || row.length) rows.push([...row, field])
  const [header, ...body] = rows
  return body
    .filter((r) => r.length > 1)
    .map((r, i) => {
      if (r.length !== header.length) fail(`CSV record ${i + 2} has ${r.length} fields, expected ${header.length}`)
      return Object.fromEntries(header.map((h, j) => [h, r[j].trim()]))
    })
}

rmSync(out, { recursive: true, force: true })
rmSync(join(pub, 'decks'), { recursive: true, force: true })

// Decks: whatever is built right now. Unbuilt ones are flagged, not linked.
const deckRoot = join(repo, 'decks')
if (existsSync(deckRoot)) {
  cpSync(deckRoot, join(pub, 'decks'), {
    recursive: true,
    filter: (src) => !/^(content|template)([\\/]|$)/.test(relative(deckRoot, src)),
  })
}
// The founder brochure: one self-contained page.
rmSync(join(pub, 'brochure'), { recursive: true, force: true })
if (existsSync(join(repo, 'brochure', 'index.html'))) {
  cpSync(join(repo, 'brochure', 'index.html'), join(pub, 'brochure', 'index.html'))
}
const deckBuilt = (slug) => {
  const file = join(pub, 'decks', slug, 'index.html')
  return existsSync(file) && statSync(file).size > 0
}

// Businesses. Only these columns are published; the legacy offer columns never leave the repository.
const KEEP = [
  'stop_id', 'segment', 'name', 'industry_category', 'category_slug', 'category', 'side', 'open_dec25',
  'landmark_or_address', 'phone', 'website', 'what_they_do', 'likely_blockers', 'confidence', 'universal_link',
  'ai_factory_product', 'ecosystem_model', 'entry_question', 'decision_maker_flag', 'christmas_friday_risk',
  'audit_note', 'starting_offer', 'google_maps', 'pin', 'folder',
]
const rows = parseCsv(read('data/all_businesses.csv'))
for (const column of [...KEEP, 'seq', 'priority', 'lat', 'lon']) {
  if (rows.length && !(column in rows[0])) fail(`all_businesses.csv has no "${column}" column`)
}
const businesses = rows.map((r) => {
  const b = Object.fromEntries(KEEP.map((k) => [k, r[k]]))
  const risk = /^(High|Medium|Low)/.exec(r.christmas_friday_risk)?.[1]
  if (!risk) fail(`${r.stop_id}: christmas_friday_risk must start with High, Medium or Low`)
  if (!/^[\w-]+$/.test(r.folder)) fail(`${r.stop_id}: unsafe folder name "${r.folder}"`)
  const lat = r.lat === '' ? NaN : Number(r.lat)
  const lon = r.lon === '' ? NaN : Number(r.lon)
  const mapped = Number.isFinite(lat) && Number.isFinite(lon)
  return {
    ...b,
    audit_note: withholdFigures(r.audit_note),
    likely_blockers: withholdFigures(r.likely_blockers),
    seq: Number(r.seq),
    priority: Number(r.priority),
    lat: mapped ? lat : null,
    lon: mapped ? lon : null,
    risk,
  }
})
const ids = new Set(businesses.map((b) => b.stop_id))
if (businesses.length < 400) fail(`only ${businesses.length} businesses, expected at least 400`)
if (ids.size !== businesses.length) fail(`${businesses.length - ids.size} duplicate stop_id values`)
writeJson('businesses.json', businesses)

// Stats
const stats = JSON.parse(read('data/stats.json'))
if (stats.total !== businesses.length) {
  console.warn(`sync-data: warning, stats.json says ${stats.total} businesses but the CSV has ${businesses.length}`)
}
writeJson('stats.json', stats)

// Industries, derived from the rows
const bySlug = Map.groupBy(businesses, (b) => b.category_slug)
const industries = [...bySlug]
  .map(([slug, list]) => {
    const top = list.filter((b) => b.priority >= 4)
    return {
      slug,
      label: list[0].industry_category,
      universal_link: list[0].universal_link,
      ai_factory_product: list[0].ai_factory_product,
      entry_question: list[0].entry_question,
      count: list.length,
      top_count: top.length,
      sample_stops: top
        .sort((a, b) => b.priority - a.priority || a.stop_id.localeCompare(b.stop_id))
        .slice(0, 3)
        .map((b) => ({ stop_id: b.stop_id, name: b.name })),
      has_deck: deckBuilt(slug),
      has_brief: existsSync(join(repo, 'playbook/industries', `${slug}.md`)),
    }
  })
  .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label))
writeJson('industries.json', industries)

// Tier prices, only if every tier used in the CSV is found in the packages table
const tiers = {}
for (const line of read('playbook/packages.md').split('\n')) {
  const cells = line.split('|').map((c) => c.trim())
  const name = /^\*\*(.+)\*\*$/.exec(cells[1] ?? '')?.[1]
  if (name && cells.length === 6 && /₹[\d,]+/.test(cells[2])) tiers[name] ??= { price: cells[2], caps: cells[4] }
}
const missingTiers = [...new Set(businesses.map((b) => b.starting_offer))].filter((t) => !tiers[t])
if (missingTiers.length) console.warn(`sync-data: no price found for ${missingTiers.join(', ')}; prices will not be shown`)
writeJson('tiers.json', missingTiers.length ? {} : tiers)

// Contact enrichment: optional, and rebuilt field by field so an empty value is always null.
const text = (v) => (typeof v === 'string' && v.trim() ? withholdFigures(v.trim()) : null)
const raw = (v) => (typeof v === 'string' && v.trim() ? v.trim() : null)
const STATUSES = ['Verified', 'Listed, not verified', 'Not publicly listed', 'Not verified']
const status = (v) => (STATUSES.includes(v) ? v : 'Not verified')
const enrichment = {}
if (existsSync(join(repo, 'data/enrichment.json'))) {
  for (const [id, e] of Object.entries(JSON.parse(read('data/enrichment.json')))) {
    if (!ids.has(id) || !e || typeof e !== 'object') {
      console.warn(`sync-data: warning, enrichment for unknown stop ${id} ignored`)
      continue
    }
    const contact = (c) => ({ value: raw(c?.value), status: status(c?.status), source: text(c?.source) })
    enrichment[id] = {
      phone: contact(e.phone),
      whatsapp: contact(e.whatsapp),
      email: contact(e.email),
      website: contact(e.website),
      instagram: contact(e.instagram),
      owner: {
        name: text(e.owner?.name),
        role: text(e.owner?.role),
        status: status(e.owner?.status),
        source: text(e.owner?.source),
        ask_for: text(e.owner?.ask_for),
      },
      current_offering: text(e.current_offering),
      digital_footprint: text(e.digital_footprint),
      limitations: (Array.isArray(e.limitations) ? e.limitations : [])
        .filter((l) => text(l?.text))
        .map((l) => ({
          text: text(l.text),
          basis: l.basis === 'observed' ? 'observed' : 'hypothesis',
          source: text(l.source),
        })),
      trading_status: text(e.trading_status),
      sources: (Array.isArray(e.sources) ? e.sources : []).map(raw).filter(Boolean),
    }
  }
}
writeJson('enrichment.json', enrichment)

// Dossiers
let dossiers = 0
for (const entry of readdirSync(join(repo, 'businesses'), { withFileTypes: true })) {
  const file = join('businesses', entry.name, 'README.md')
  if (!entry.isDirectory() || !existsSync(join(repo, file))) continue
  write(`dossiers/${entry.name}.md`, withholdDossier(read(file)))
  dossiers++
}
const noDossier = businesses.filter((b) => !existsSync(join(out, 'dossiers', `${b.folder}.md`)))
if (noDossier.length) console.warn(`sync-data: warning, ${noDossier.length} businesses have no dossier`)

// Documents
const labels = new Map(industries.map((i) => [i.slug, i.label]))
const docs = []
function addDoc(id, path, group, title) {
  if (!existsSync(join(repo, path))) return console.warn(`sync-data: warning, ${path} is missing`)
  const text = withholdFigures(read(path))
  write(`docs/${path}`, text)
  docs.push({ id, path, group, title: title ?? /^# (.+)$/m.exec(text)?.[1]?.trim() ?? id })
}
const markdownIn = (dir) => readdirSync(join(repo, dir)).filter((f) => f.endsWith('.md')).sort()
addDoc('cheat-sheet', 'FRIDAY_CHEATSHEET.md', 'Field guide', 'Cheat sheet')
const order = ['pitch', 'objections', 'packages']
const rank = (id) => (order.includes(id) ? order.indexOf(id) : order.length)
for (const id of markdownIn('playbook').map((f) => f.slice(0, -3)).sort((a, b) => rank(a) - rank(b))) {
  addDoc(id, `playbook/${id}.md`, 'Field guide')
}
addDoc('findings', 'FINDINGS.md', 'Field guide')
addDoc('readme', 'README.md', 'Field guide', 'About this kit')
for (const file of markdownIn('playbook/industries')) {
  const slug = file.slice(0, -3)
  if (slug === 'README') addDoc('industries', `playbook/industries/${file}`, 'Industry briefs', 'All industry briefs')
  else addDoc(`industries/${slug}`, `playbook/industries/${file}`, 'Industry briefs', labels.get(slug))
}
writeJson('docs/index.json', docs)

console.log(
  [
    `businesses  ${businesses.length} (${businesses.filter((b) => b.lat === null).length} without coordinates)`,
    `industries  ${industries.length}`,
    `enriched    ${Object.keys(enrichment).length}`,
    `dossiers    ${dossiers}`,
    `documents   ${docs.length}`,
    `decks       ${industries.filter((i) => i.has_deck).length} of ${industries.length} built`,
  ].join('\n'),
)
