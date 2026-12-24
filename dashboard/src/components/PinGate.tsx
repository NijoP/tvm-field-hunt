import { useState, type FormEvent, type ReactNode } from 'react'
import { signIn, useHunt } from '../lib/hunt'
import { Icon } from './Icon'

export function PinForm() {
  const { outbox } = useHunt()
  const [pin, setPin] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  async function submit(e: FormEvent) {
    e.preventDefault()
    setBusy(true)
    setError(await signIn(pin))
    setBusy(false)
  }
  return (
    <form onSubmit={submit} className="mx-auto w-full max-w-sm space-y-4 py-6">
      <div className="flex items-center gap-3">
        <span className="rounded-full bg-tint p-3 text-accent"><Icon name="lock" size={24} /></span>
        <h2>Enter the PIN to open the hunt log</h2>
      </div>
      {outbox.length > 0 && (
        <p className="rounded-lg bg-warn-bg p-3 text-warn">
          {outbox.length} unsent {outbox.length === 1 ? 'visit is' : 'visits are'} safe on this device and will be sent after you sign in.
        </p>
      )}
      <div>
        <label className="label" htmlFor="pin">PIN</label>
        <input id="pin" className="field text-xl! tracking-widest" type="password" inputMode="numeric" autoComplete="current-password"
          value={pin} onChange={(e) => setPin(e.target.value)} aria-describedby={error ? 'pin-error' : undefined} required />
        {error && <p id="pin-error" role="alert" className="mt-1 font-semibold text-bad">{error}</p>}
      </div>
      <button className="btn btn-primary w-full" disabled={busy}>{busy ? 'Checking' : 'Open hunt log'}</button>
      <p className="small text-muted">
        Only visits, contacts you collect, history and export need the PIN. The business list, map, decks and playbook stay
        open because that data is already public in the repository.
      </p>
    </form>
  )
}

export function PinGate({ children }: { children: ReactNode }) {
  const { mode } = useHunt()
  if (mode === 'checking') return <p role="status" className="p-8 text-center text-muted">Checking sign-in</p>
  if (mode === 'out') return <div className="px-4"><PinForm /></div>
  return children
}
