import { createContext, useCallback, useContext, useId, useMemo, useRef, useState, type ReactNode } from 'react'
import { useData } from '../lib/data'
import { FEEDBACK, STATUSES, TIERS, type Entry, type Status } from '../lib/entries'
import { saveEntry, useHunt, type Draft } from '../lib/hunt'
import type { Business } from '../lib/types'
import { PinForm } from './PinGate'
import { Sheet } from './ui'

type Form = Omit<Draft, 'status' | 'amount' | 'stopId'> & { status: Status | null; amount: string }

const blank = (): Form => ({
  status: null, person: { name: '', role: '', phone: '' }, feedback: [], note: '',
  tier: null, amount: '', startDate: null, followUpDate: null,
})
const fromEntry = (e: Entry): Form => ({ ...e, amount: e.amount === null ? '' : String(e.amount) })
const hasTerms = (s: Status | null) => s === 'Interested' || s === 'Deal Agreed'

/** Half-filled forms survive an accidental close until they are saved or the page is reloaded. */
const drafts = new Map<string, Form>()

function LogSheet({ business, entry, onClose, onSaved }: {
  business: Business
  entry?: Entry
  onClose: () => void
  onSaved: () => void
}) {
  const { locked } = useHunt()
  const { tiers } = useData()
  const id = useId()
  const key = entry?.id ?? business.stop_id
  const [form, setForm] = useState<Form>(() => drafts.get(key) ?? (entry ? fromEntry(entry) : blank()))
  // Read from a ref, so two quick taps before a repaint both count.
  const latest = useRef(form)
  const change = (patch: Partial<Form>) => {
    latest.current = { ...latest.current, ...patch }
    drafts.set(key, latest.current)
    setForm(latest.current)
  }
  const person = (patch: Partial<Form['person']>) => change({ person: { ...latest.current.person, ...patch } })

  function save() {
    if (!form.status) return
    const terms = hasTerms(form.status)
    const digits = form.amount.replace(/\D/g, '').slice(0, 8)
    saveEntry(
      {
        ...form,
        person: { name: form.person.name.trim(), role: form.person.role.trim(), phone: form.person.phone.trim() },
        note: form.note.trim(),
        status: form.status,
        stopId: business.stop_id,
        tier: terms ? form.tier : null,
        amount: terms && digits ? Number(digits) : null,
        startDate: terms ? form.startDate : null,
      },
      entry?.id,
    )
    drafts.delete(key)
    onSaved()
  }

  return (
    <Sheet
      title={<><span className="block text-sm font-semibold text-muted">{entry ? 'Edit visit' : 'Log visit'} {business.stop_id}</span>{business.name}</>}
      onClose={onClose}
      footer={!locked && (
        <button className="btn btn-primary w-full" disabled={!form.status} onClick={save}>
          {form.status ? `Save: ${form.status}` : 'Choose a result to save'}
        </button>
      )}
    >
      {locked ? <PinForm /> : (
        <div className="space-y-5">
          <fieldset>
            <legend className="label">Result</legend>
            <div role="radiogroup" className="grid grid-cols-2 gap-2">
              {STATUSES.map((s) => (
                <button key={s} role="radio" aria-checked={form.status === s} className="btn" onClick={() => change({ status: s })}>{s}</button>
              ))}
            </div>
          </fieldset>
          {hasTerms(form.status) && (
            <fieldset className="space-y-3 rounded-lg bg-tint p-3">
              <legend className="sr-only">Package and terms</legend>
              <div>
                <label className="label" htmlFor={`${id}tier`}>Package</label>
                <select id={`${id}tier`} className="field" value={form.tier ?? ''} onChange={(e) => change({ tier: e.target.value || null })}>
                  <option value="">Not decided</option>
                  {TIERS.map((t) => <option key={t} value={t}>{t}{tiers[t] ? `, ${tiers[t].price}` : ''}</option>)}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="label" htmlFor={`${id}amount`}>Agreed amount, ₹</label>
                  <input id={`${id}amount`} className="field" inputMode="numeric" value={form.amount}
                    onChange={(e) => change({ amount: e.target.value.replace(/[^\d,]/g, '') })} />
                </div>
                <div>
                  <label className="label" htmlFor={`${id}start`}>Day-7 start</label>
                  <input id={`${id}start`} type="date" className="field" value={form.startDate ?? ''}
                    onChange={(e) => change({ startDate: e.target.value || null })} />
                </div>
              </div>
            </fieldset>
          )}
          <fieldset>
            <legend className="label">What they said</legend>
            <div className="flex flex-wrap gap-2">
              {FEEDBACK.map((f) => {
                const on = form.feedback.includes(f)
                return (
                  <button key={f} type="button" aria-pressed={on} className="btn small"
                    onClick={() => change({ feedback: on ? latest.current.feedback.filter((x) => x !== f) : [...latest.current.feedback, f] })}>
                    {f}
                  </button>
                )
              })}
            </div>
          </fieldset>
          <div>
            <label className="label" htmlFor={`${id}note`}>Note</label>
            <textarea id={`${id}note`} className="field" rows={3} maxLength={2000} value={form.note} onChange={(e) => change({ note: e.target.value })} />
          </div>
          <fieldset className="space-y-3">
            <legend className="label">Person you spoke to</legend>
            <div className="grid grid-cols-2 gap-3">
              <input aria-label="Name" placeholder="Name" className="field" maxLength={120} autoComplete="off" value={form.person.name} onChange={(e) => person({ name: e.target.value })} />
              <input aria-label="Role" placeholder="Role" className="field" maxLength={80} autoComplete="off" value={form.person.role} onChange={(e) => person({ role: e.target.value })} />
            </div>
            <input aria-label="Phone or WhatsApp" placeholder="Phone or WhatsApp" type="tel" className="field" maxLength={40} autoComplete="off" value={form.person.phone} onChange={(e) => person({ phone: e.target.value })} />
          </fieldset>
          <div>
            <label className="label" htmlFor={`${id}next`}>Next follow-up</label>
            <input id={`${id}next`} type="date" className="field" value={form.followUpDate ?? ''} onChange={(e) => change({ followUpDate: e.target.value || null })} />
          </div>
        </div>
      )}
    </Sheet>
  )
}

const Context = createContext<(b: Business, entry?: Entry) => void>(() => {})
export const useLogVisit = () => useContext(Context)

export function LogVisitProvider({ children }: { children: ReactNode }) {
  const [target, setTarget] = useState<{ business: Business; entry?: Entry } | null>(null)
  const [toast, setToast] = useState(0)
  const open = useCallback((business: Business, entry?: Entry) => setTarget({ business, entry }), [])
  const close = useCallback(() => setTarget(null), [])
  const message = useMemo(() => (toast ? 'Visit saved on this device' : ''), [toast])
  return (
    <Context.Provider value={open}>
      {children}
      {target && (
        <LogSheet key={target.entry?.id ?? target.business.stop_id} {...target} onClose={close}
          onSaved={() => {
            close()
            setToast(Date.now())
            setTimeout(() => setToast(0), 2500)
          }} />
      )}
      <div role="status" className="pointer-events-none fixed inset-x-0 bottom-24 z-50 flex justify-center lg:bottom-8">
        {message && <span className="fade rounded-lg bg-fg px-4 py-2.5 font-semibold text-bg shadow-lg">{message}</span>}
      </div>
    </Context.Provider>
  )
}
