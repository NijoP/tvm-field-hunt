import { useMemo, useSyncExternalStore } from 'react'
import { newer, newId, parseEntry, type Entry, type Status } from './entries'

/**
 * The hunt log on this device. Every change is saved here first and queued in `outbox`,
 * then sent to /api/hunt-log. Entries are merged by id: the latest updatedAt wins.
 */
const KEY = 'tvm-hunt:v1'
const INTERVAL_MS = 60_000
const BATCH = 100

/**
 * checking  first load, before the server has answered
 * in        signed in
 * out       the server wants the PIN
 * offline   signed in earlier, but the server cannot be reached now
 * local     this site has no working hunt log server
 */
export type Mode = 'checking' | 'in' | 'out' | 'offline' | 'local'

interface State {
  entries: Record<string, Entry>
  outbox: string[]
  mode: Mode
  busy: boolean
  lastSynced: number | null
  /** What went wrong last time, in words for the person using the app. */
  problem: string | null
  storageFailed: boolean
}

function readStorage(): { entries: Record<string, Entry>; outbox: string[]; known: boolean; out: boolean } {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? '{}') as Record<string, unknown>
    const entries: Record<string, Entry> = {}
    for (const value of Object.values((saved.entries ?? {}) as object)) {
      const entry = parseEntry(value)
      if (entry) entries[entry.id] = entry
    }
    const outbox = Array.isArray(saved.outbox) ? saved.outbox.filter((id): id is string => id in entries) : []
    return { entries, outbox, known: saved.known === true, out: saved.out === true }
  } catch {
    return { entries: {}, outbox: [], known: false, out: false }
  }
}

const initial = readStorage()
/** True once this device has signed in, so a dead connection means "offline", not "no server". */
let known = initial.known
let state: State = {
  entries: initial.entries,
  outbox: initial.outbox,
  mode: initial.out ? 'out' : known ? 'in' : 'checking',
  busy: false,
  lastSynced: null,
  problem: null,
  storageFailed: false,
}

const listeners = new Set<() => void>()
function set(patch: Partial<State>) {
  state = { ...state, ...patch }
  for (const listener of listeners) listener()
}

function persist() {
  let storageFailed = false
  try {
    localStorage.setItem(KEY, JSON.stringify({ entries: state.entries, outbox: state.outbox, known, out: state.mode === 'out' }))
  } catch {
    storageFailed = true
  }
  if (storageFailed !== state.storageFailed) set({ storageFailed })
}

function mergeIn(list: Iterable<Entry>) {
  const entries = { ...state.entries }
  const changed: string[] = []
  for (const entry of list) {
    if (!newer(entry, entries[entry.id])) continue
    entries[entry.id] = entry
    changed.push(entry.id)
  }
  if (changed.length) set({ entries })
  return changed
}

const queue = (ids: string[]) => set({ outbox: [...new Set([...state.outbox, ...ids])] })

// ---- Changes made by the person ----

export type Draft = Omit<Entry, 'id' | 'createdAt' | 'updatedAt' | 'deleted'>

export function saveEntry(draft: Draft, id?: string) {
  const previous = id ? state.entries[id] : undefined
  const now = new Date().toISOString()
  put({ ...draft, id: previous?.id ?? newId(), createdAt: previous?.createdAt ?? now, updatedAt: now, deleted: false })
}

export function deleteEntry(id: string) {
  const entry = state.entries[id]
  if (entry) put({ ...entry, deleted: true })
}

function put(entry: Entry) {
  // An edit must win over what it replaces even if this device's clock runs behind.
  const previous = state.entries[entry.id]
  const floor = previous ? Date.parse(previous.updatedAt) + 1 : 0
  const updatedAt = new Date(Math.max(Date.now(), floor)).toISOString()
  mergeIn([{ ...entry, updatedAt }])
  queue([entry.id])
  persist()
  void sync()
}

export function importEntries(json: string): { added: number; skipped: number } {
  const parsed = JSON.parse(json) as { entries?: unknown }
  const list = Array.isArray(parsed) ? parsed : parsed?.entries
  if (!Array.isArray(list)) throw new Error('This is not a hunt log export: it has no list of entries.')
  const good = list.map(parseEntry).filter((e): e is Entry => e !== null)
  const added = mergeIn(good)
  queue(added)
  persist()
  void sync()
  return { added: added.length, skipped: list.length - added.length }
}

export function eraseDevice() {
  set({ entries: {}, outbox: [] })
  persist()
  void sync()
}

// ---- Server ----

class SignedOut extends Error {}
class NoServer extends Error {}

async function api(path: string, method = 'GET', body?: unknown): Promise<Record<string, unknown>> {
  let response: Response
  try {
    response = await fetch(path, {
      method,
      cache: 'no-store',
      signal: AbortSignal.timeout(30000),
      ...(body === undefined ? {} : { headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }),
    })
  } catch {
    throw new NoServer(known ? 'The server cannot be reached.' : 'The hunt log server cannot be reached.')
  }
  const json = (await response.json().catch(() => null)) as Record<string, unknown> | null
  // A static host answers with its own page, not with JSON.
  if (!json) {
    if (response.status >= 500) throw new Error(`The server answered with an error (${response.status}).`)
    throw new NoServer('This site has no hunt log server.')
  }
  const message = typeof json.error === 'string' ? json.error : `The server answered with an error (${response.status}).`
  if (response.status === 401) throw new SignedOut(message)
  if (response.status === 503 && !known) throw new NoServer(message)
  if (!response.ok && !Array.isArray(json.rejected)) throw new Error(message)
  return json
}

let running: Promise<void> | null = null
let again = false

export function sync(): Promise<void> {
  if (running) {
    again = true
    return running
  }
  running = run().finally(() => {
    running = null
    if (again) {
      again = false
      void sync()
    }
  })
  return running
}

async function run() {
  if (state.mode === 'out') return
  set({ busy: true })
  try {
    if (!known) {
      const { authenticated } = await api('/api/auth')
      if (!authenticated) return set({ mode: 'out', problem: null })
      known = true
    }
    let problem: string | null = null
    const refused = new Set<string>()
    do {
      const batch = state.outbox
        .filter((id) => !refused.has(id))
        .slice(0, BATCH)
        .flatMap((id) => state.entries[id] ?? [])
      const reply = batch.length ? await api('/api/hunt-log', 'POST', { entries: batch }) : await api('/api/hunt-log')
      const rejected = Array.isArray(reply.rejected) ? (reply.rejected as { id: string; reason: string }[]) : []
      for (const r of rejected) {
        refused.add(r.id)
        problem = `${rejected.length} not accepted by the server: ${r.reason}. Edit and save again.`
      }
      // Keep an entry queued if it was edited again while it was being sent.
      const sent = new Map(batch.map((e) => [e.id, e.updatedAt]))
      const outbox = state.outbox.filter((id) => refused.has(id) || sent.get(id) !== state.entries[id]?.updatedAt)
      if (batch.length && outbox.length === state.outbox.length && !refused.size) break
      set({ outbox })
      if (Array.isArray(reply.entries)) {
        mergeIn(reply.entries.map(parseEntry).filter((e): e is Entry => e !== null))
      }
    } while (state.outbox.some((id) => !refused.has(id)))
    set({ mode: 'in', problem, lastSynced: Date.now() })
  } catch (error) {
    if (error instanceof SignedOut) set({ mode: 'out', problem: null })
    else if (error instanceof NoServer) set({ mode: known ? 'offline' : 'local', problem: error.message })
    else set({ mode: 'in', problem: error instanceof Error ? error.message : 'Sync failed.' })
  } finally {
    set({ busy: false })
    persist()
  }
}

/** Returns an error message, or null when signed in. */
export async function signIn(pin: string): Promise<string | null> {
  try {
    await api('/api/auth', 'POST', { pin })
  } catch (error) {
    if (error instanceof NoServer) return 'The server cannot be reached. Check the connection and try again.'
    return error instanceof Error ? error.message : 'Sign-in failed.'
  }
  known = true
  set({ mode: 'in', problem: null })
  persist()
  void sync()
  return null
}

export async function signOut() {
  await api('/api/auth', 'DELETE')
  set({ mode: 'out', problem: null })
  persist()
}

export function startSync() {
  void sync()
  window.addEventListener('online', () => void sync())
  window.addEventListener('offline', () => {
    if (state.mode === 'in') set({ mode: 'offline', problem: 'No internet connection.' })
  })
  window.addEventListener('focus', () => void sync())
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') void sync()
  })
  setInterval(() => {
    if (document.visibilityState === 'visible') void sync()
  }, INTERVAL_MS)
  // Another tab saved something.
  window.addEventListener('storage', (event) => {
    if (event.key !== KEY) return
    const other = readStorage()
    mergeIn(Object.values(other.entries))
    queue(other.outbox)
  })
}

// ---- Reading ----

function useStore() {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
    () => state,
  )
}

export interface Hunt extends State {
  /** The PIN is needed (or not yet checked), so nothing from the log may be shown. */
  locked: boolean
  /** Visits, newest first, without deleted ones. */
  visits: Entry[]
  /** The latest visit for each stop. Its status is the status of the business. */
  latest: Map<string, Entry>
  statusOf: (stopId: string) => Status | undefined
  countOf: (...statuses: Status[]) => number
}

export function useHunt(): Hunt {
  const s = useStore()
  const locked = s.mode === 'out' || s.mode === 'checking'
  const view = useMemo(() => {
    const visits = locked
      ? []
      : Object.values(s.entries)
          .filter((e) => !e.deleted)
          .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    const latest = new Map<string, Entry>()
    for (const v of visits) if (!latest.has(v.stopId)) latest.set(v.stopId, v)
    return {
      visits,
      latest,
      statusOf: (stopId: string) => latest.get(stopId)?.status,
      countOf: (...statuses: Status[]) => [...latest.values()].filter((e) => statuses.includes(e.status)).length,
    }
  }, [s.entries, locked])
  return { ...s, ...view, locked }
}

export function syncLabel(h: Pick<Hunt, 'mode' | 'outbox' | 'busy' | 'problem'>): string {
  const pending = h.outbox.length
  if (h.mode === 'checking') return 'Checking'
  if (h.mode === 'out') return 'Sign-in needed'
  if (h.mode === 'local') return 'Local only: not syncing'
  if (h.mode === 'offline') return pending ? `Offline, ${pending} to send` : 'Offline'
  if (pending) return `Pending sync (${pending})`
  if (h.problem) return 'Sync problem'
  return 'Synced'
}
