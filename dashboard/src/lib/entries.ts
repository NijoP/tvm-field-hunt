/** Hunt log entries: one per visit. Keep the lists in step with api/_lib/entries.js. */
export const STATUSES = [
  'Contacted',
  'Visited - No Owner',
  'Interested',
  'Follow-Up',
  'Demo Booked',
  'Deal Agreed',
  'Not Interested',
  'Closed Shop',
] as const
export type Status = (typeof STATUSES)[number]
export const NOT_VISITED = 'Not visited'

export const TIERS = ['Foundation Storefront', 'Growth Loop', 'Creative Loop', 'Scale', 'Day-7 Pilot'] as const
export const FEEDBACK = [
  'Already has website',
  'Budget concern',
  'Call after Christmas',
  'Head office decides',
  'Wants live demo',
  'Interested in Reels/Ads',
] as const
export const DEAL_TARGET = 3

export interface Entry {
  id: string
  stopId: string
  status: Status
  person: { name: string; role: string; phone: string }
  feedback: string[]
  note: string
  tier: string | null
  amount: number | null
  startDate: string | null
  followUpDate: string | null
  createdAt: string
  updatedAt: string
  deleted: boolean
}

export function newId() {
  const bytes = crypto.getRandomValues(new Uint8Array(16))
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('')
}

const str = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '')
const day = (v: unknown) => (typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v) ? v : null)

/** Reads an entry from storage, the server or an imported file. Returns null if it is not usable. */
export function parseEntry(input: unknown): Entry | null {
  if (!input || typeof input !== 'object') return null
  const e = input as Record<string, unknown>
  const person = (e.person ?? {}) as Record<string, unknown>
  const created = Date.parse(String(e.createdAt))
  const updated = Date.parse(String(e.updatedAt))
  if (typeof e.id !== 'string' || !/^[\w-]{8,64}$/.test(e.id)) return null
  if (typeof e.stopId !== 'string' || !STATUSES.includes(e.status as Status)) return null
  if (Number.isNaN(created) || Number.isNaN(updated)) return null
  return {
    id: e.id,
    stopId: e.stopId,
    status: e.status as Status,
    person: { name: str(person.name, 120), role: str(person.role, 80), phone: str(person.phone, 40) },
    feedback: Array.isArray(e.feedback) ? e.feedback.map((f) => str(f, 60)).filter(Boolean).slice(0, 20) : [],
    note: str(e.note, 2000),
    tier: (TIERS as readonly unknown[]).includes(e.tier) ? (e.tier as string) : null,
    amount: Number.isInteger(e.amount) && (e.amount as number) >= 0 ? (e.amount as number) : null,
    startDate: day(e.startDate),
    followUpDate: day(e.followUpDate),
    createdAt: new Date(created).toISOString(),
    updatedAt: new Date(updated).toISOString(),
    deleted: e.deleted === true,
  }
}

export const newer = (a: Entry, b: Entry | undefined) => !b || Date.parse(a.updatedAt) > Date.parse(b.updatedAt)

export function toCsv(entries: Entry[], nameOf: (stopId: string) => string) {
  const header = [
    'stop_id', 'name', 'status', 'visited_at', 'person', 'role', 'phone', 'feedback', 'note', 'package',
    'agreed_amount_inr', 'day7_start', 'next_follow_up', 'updated_at', 'entry_id',
  ]
  const cell = (value: string | number | null) => {
    let s = String(value ?? '')
    // Stop spreadsheets from running typed text as a formula. Phone numbers keep their plus sign.
    if (/^[=@\t\r]|^[+-](?![\d\s()-]+$)/.test(s)) s = `'${s}`
    return /[",\r\n]/.test(s) ? `"${s.replaceAll('"', '""')}"` : s
  }
  const rows = entries.map((e) => [
    e.stopId, nameOf(e.stopId), e.status, e.createdAt, e.person.name, e.person.role, e.person.phone,
    e.feedback.join('; '), e.note, e.tier, e.amount, e.startDate, e.followUpDate, e.updatedAt, e.id,
  ])
  // The byte order mark makes Excel read the file as UTF-8.
  return '\uFEFF' + [header, ...rows].map((r) => r.map(cell).join(',')).join('\r\n')
}
