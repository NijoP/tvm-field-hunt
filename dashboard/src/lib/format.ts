import type { Business } from './types'

export interface Phone {
  text: string
  tel: string
  /** Digits for wa.me; null for landlines and toll-free numbers. */
  wa: string | null
}

/** A phone field may hold several numbers, such as "0471 403 3333; 9847000000". */
export function parsePhones(field: string | null): Phone[] {
  const found = field?.match(/\+?\d[\d\s()-]{6,}\d/g) ?? []
  return found.map((text) => {
    const digits = text.replace(/\D/g, '')
    const local = digits.replace(/^(?:0091|91)?0?(?=\d{10}$)/, '')
    if (local.length !== 10 || /^1[89]00/.test(digits)) return { text, tel: digits, wa: null }
    return { text, tel: `+91${local}`, wa: /^[6-9]/.test(local) ? `91${local}` : null }
  })
}

export function safeUrl(value: string | null): string | null {
  if (!value) return null
  const first = value.trim().split(/[\s;,]+/)[0] ?? ''
  try {
    const url = new URL(/^https?:\/\//i.test(first) ? first : `https://${first}`)
    return url.hostname.includes('.') ? url.href : null
  } catch {
    return null
  }
}

export const instagramUrl = (value: string) =>
  /^@?[\w.]+$/.test(value) && !/instagram\.com/i.test(value)
    ? `https://www.instagram.com/${value.replace(/^@/, '')}/`
    : safeUrl(value)

export const directionsUrl = (b: Business) =>
  b.lat === null || b.lon === null
    ? b.google_maps
    : `https://www.google.com/maps/dir/?api=1&destination=${b.lat},${b.lon}&travelmode=two-wheeler`

export const sideLabel = (b: Business) => (b.side === 'unknown' ? 'side of road not known' : `${b.side} side`)
export const isChain = (b: Business) => b.decision_maker_flag.startsWith('Chain')
export function groupBy<T>(list: T[], key: (item: T) => string): [string, T[]][] {
  const groups = new Map<string, T[]>()
  for (const item of list) {
    const group = groups.get(key(item))
    if (group) group.push(item)
    else groups.set(key(item), [item])
  }
  return [...groups]
}
export const isTop = (b: Business) => b.priority >= 4
export const byRoute = (a: Business, b: Business) => a.segment.localeCompare(b.segment) || a.seq - b.seq
export const byPriority = (a: Business, b: Business) => b.priority - a.priority || byRoute(a, b)

const rupees = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 })
export const inr = (n: number) => rupees.format(n)
const time = new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' })
export const when = (iso: string) => time.format(new Date(iso))
const date = new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
export const dayLabel = (d: string) => date.format(new Date(`${d}T00:00:00`))
