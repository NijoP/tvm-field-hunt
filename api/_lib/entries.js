'use strict'

const { badRequest } = require('./http')

// Keep these lists in step with dashboard/src/lib/entries.ts.
const STATUSES = [
  'Contacted', 'Visited - No Owner', 'Interested', 'Follow-Up',
  'Demo Booked', 'Deal Agreed', 'Not Interested', 'Closed Shop',
]
const TIERS = ['Foundation Storefront', 'Growth Loop', 'Creative Loop', 'Scale', 'Day-7 Pilot']
const MAX_PER_REQUEST = 200
const CLOCK_SKEW_MS = 24 * 60 * 60 * 1000

function text(value, max, field) {
  if (value === undefined || value === null) return ''
  if (typeof value !== 'string') throw new Error(`${field} must be text`)
  return value.trim().slice(0, max)
}

function timestamp(value, field) {
  const ms = typeof value === 'string' ? Date.parse(value) : NaN
  if (Number.isNaN(ms)) throw new Error(`${field} must be an ISO date and time`)
  if (ms > Date.now() + CLOCK_SKEW_MS) throw new Error(`${field} is in the future: check the clock on the device`)
  return new Date(ms).toISOString()
}

function day(value, field) {
  if (value === undefined || value === null || value === '') return null
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value) || Number.isNaN(Date.parse(value))) {
    throw new Error(`${field} must be a date`)
  }
  return value
}

/** Returns a clean entry holding only known fields, or throws with the reason. */
function cleanEntry(input) {
  if (!input || typeof input !== 'object') throw new Error('entry must be an object')
  if (typeof input.id !== 'string' || !/^[\w-]{8,64}$/.test(input.id)) throw new Error('id is missing or invalid')
  if (typeof input.stopId !== 'string' || !/^[A-Z]\d{3,4}$/.test(input.stopId)) throw new Error('stopId is invalid')
  if (!STATUSES.includes(input.status)) throw new Error('unknown status')
  if (input.tier && !TIERS.includes(input.tier)) throw new Error('unknown package tier')
  const amount = input.amount ?? null
  if (amount !== null && !(Number.isInteger(amount) && amount >= 0 && amount <= 1e8)) {
    throw new Error('amount must be a whole number of rupees')
  }
  const feedback = input.feedback ?? []
  if (!Array.isArray(feedback) || feedback.length > 20) throw new Error('feedback must be a short list')
  const person = input.person ?? {}
  return {
    id: input.id,
    stopId: input.stopId,
    status: input.status,
    person: {
      name: text(person.name, 120, 'name'),
      role: text(person.role, 80, 'role'),
      phone: text(person.phone, 40, 'phone'),
    },
    feedback: feedback.map((f) => text(f, 60, 'feedback')).filter(Boolean),
    note: text(input.note, 2000, 'note'),
    tier: input.tier || null,
    amount,
    startDate: day(input.startDate, 'startDate'),
    followUpDate: day(input.followUpDate, 'followUpDate'),
    createdAt: timestamp(input.createdAt, 'createdAt'),
    updatedAt: timestamp(input.updatedAt, 'updatedAt'),
    deleted: input.deleted === true,
  }
}

/** One bad entry must not block the good ones queued behind it, so failures are reported one by one. */
function cleanBatch(list) {
  if (!Array.isArray(list)) throw badRequest('Send {"entries": [...]}.')
  if (list.length > MAX_PER_REQUEST) throw badRequest(`Send at most ${MAX_PER_REQUEST} entries at a time.`)
  const accepted = []
  const rejected = []
  for (const input of list) {
    try {
      accepted.push(cleanEntry(input))
    } catch (error) {
      rejected.push({ id: typeof input?.id === 'string' ? input.id.slice(0, 64) : null, reason: error.message })
    }
  }
  return { accepted, rejected }
}

/** Last write wins, per entry id. Returns null when nothing changes. */
function merge(current, incoming) {
  const byId = new Map(current.map((e) => [e.id, e]))
  let changed = false
  for (const entry of incoming) {
    const existing = byId.get(entry.id)
    if (existing && Date.parse(existing.updatedAt) >= Date.parse(entry.updatedAt)) continue
    byId.set(entry.id, entry)
    changed = true
  }
  return changed ? [...byId.values()] : null
}

module.exports = { cleanBatch, merge, STATUSES, TIERS }
