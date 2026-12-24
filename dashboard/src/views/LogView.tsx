import { useMemo, useRef, useState } from 'react'
import { useLogVisit } from '../components/LogVisit'
import { Icon } from '../components/Icon'
import { PinGate } from '../components/PinGate'
import { SyncBadge } from '../components/SyncBadge'
import { Confirm, Page, StatusBadge, StopLink } from '../components/ui'
import { useData } from '../lib/data'
import { STATUSES, toCsv, type Entry, type Status } from '../lib/entries'
import { dayLabel, inr, parsePhones, when } from '../lib/format'
import { deleteEntry, eraseDevice, importEntries, signOut, sync, useHunt } from '../lib/hunt'

function download(name: string, type: string, content: string) {
  const url = URL.createObjectURL(new Blob([content], { type }))
  const a = document.createElement('a')
  a.href = url
  a.download = name
  document.body.append(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 10_000)
}

function Visit({ v, onDelete }: { v: Entry; onDelete: () => void }) {
  const { byId } = useData()
  const { outbox } = useHunt()
  const logVisit = useLogVisit()
  const b = byId.get(v.stopId)
  const phone = parsePhones(v.person.phone)[0]
  const who = [v.person.name, v.person.role].filter(Boolean).join(', ')
  return (
    <li className="card space-y-2 p-4">
      <div className="flex flex-wrap items-center gap-2">
        <StatusBadge status={v.status} />
        <span className="small text-muted">{when(v.createdAt)}</span>
        {outbox.includes(v.id) && <span className="badge badge-warn">Not sent yet</span>}
      </div>
      <h3><StopLink id={v.stopId} className="tap underline decoration-edge underline-offset-4">{v.stopId} {b?.name ?? 'Unknown stop'}</StopLink></h3>
      {(v.tier || v.amount !== null) && (
        <p className="font-semibold">{[v.tier, v.amount !== null && inr(v.amount)].filter(Boolean).join(', ')}</p>
      )}
      {(who || v.person.phone) && (
        <p className="flex flex-wrap items-center gap-x-3"><span className="flex items-center gap-2"><Icon name="person" size={18} />{who || 'Contact'}</span>
          {phone ? <a className="link tap" href={`tel:${phone.tel}`}>{v.person.phone}</a> : v.person.phone}
        </p>
      )}
      {v.feedback.length > 0 && <p className="flex flex-wrap gap-2">{v.feedback.map((f) => <span key={f} className="badge">{f}</span>)}</p>}
      {v.note && <p className="whitespace-pre-wrap">{v.note}</p>}
      {(v.startDate || v.followUpDate) && (
        <p className="small">
          {v.startDate && <span className="mr-4"><strong>Day-7 start:</strong> {dayLabel(v.startDate)}</span>}
          {v.followUpDate && <span><strong>Follow up:</strong> {dayLabel(v.followUpDate)}</span>}
        </p>
      )}
      <div className="flex gap-2">
        {b && <button className="btn small" onClick={() => logVisit(b, v)}><Icon name="edit" size={16} />Edit</button>}
        <button className="btn small" onClick={onDelete}><Icon name="trash" size={16} />Delete</button>
      </div>
    </li>
  )
}

function Log() {
  const { byId } = useData()
  const hunt = useHunt()
  const [stage, setStage] = useState<Status | null>(null)
  const [removing, setRemoving] = useState<Entry | null>(null)
  const [erasing, setErasing] = useState(false)
  const [message, setMessage] = useState('')
  const file = useRef<HTMLInputElement>(null)
  const shown = useMemo(() => hunt.visits.filter((v) => !stage || v.status === stage), [hunt.visits, stage])
  const agreed = [...hunt.latest.values()].filter((v) => v.status === 'Deal Agreed')
  const nameOf = (id: string) => byId.get(id)?.name ?? ''
  const stamp = () => new Date().toISOString().slice(0, 16).replace(/[:T]/g, '-')

  const exportJson = () =>
    download(`hunt-log-${stamp()}.json`, 'application/json', JSON.stringify(
      { version: 1, exportedAt: new Date().toISOString(), entries: hunt.visits.map((v) => ({ ...v, name: nameOf(v.stopId) })) }, null, 2))

  async function load(list: FileList | null) {
    const chosen = list?.[0]
    if (!chosen) return
    try {
      const { added, skipped } = importEntries(await chosen.text())
      setMessage(`Added or updated: ${added}. Skipped, because not newer or not valid: ${skipped}.`)
    } catch (e) {
      setMessage(e instanceof SyntaxError ? 'That file is not valid JSON. Nothing was changed.' : (e as Error).message)
    }
    if (file.current) file.current.value = ''
  }

  return (
    <div className="grid gap-6 grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start">
      <section className="min-w-0 space-y-4">
        <h2>Pipeline</h2>
        <div role="group" aria-label="Filter by stage" className="flex flex-wrap gap-2">
          <button className="btn small" aria-pressed={!stage} onClick={() => setStage(null)}>All visits {hunt.visits.length}</button>
          {STATUSES.map((s) => {
            const n = hunt.visits.filter((v) => v.status === s).length
            return n > 0 && (
              <button key={s} className="btn small" aria-pressed={stage === s} onClick={() => setStage(stage === s ? null : s)}>{s} {n}</button>
            )
          })}
        </div>
        {agreed.length > 0 && (
          <p><strong>Agreed so far:</strong> {inr(agreed.reduce((sum, v) => sum + (v.amount ?? 0), 0))} from {agreed.length} {agreed.length === 1 ? 'deal' : 'deals'}
            {agreed.some((v) => v.amount === null) && ' (some have no amount yet)'}</p>
        )}
        {shown.length === 0
          ? <p className="card p-4">{hunt.visits.length ? 'No visits at this stage.' : 'No visits logged yet. Use "Log visit" on any stop.'}</p>
          : <ol className="space-y-3">{shown.map((v) => <Visit key={v.id} v={v} onDelete={() => setRemoving(v)} />)}</ol>}
      </section>

      <aside className="space-y-5">
        <section className="card space-y-3 p-4">
          <h2>Sync</h2>
          <SyncBadge />
          {hunt.storageFailed && <p role="alert" className="font-semibold text-bad">This browser is not letting the app save. Export now and do not close this page.</p>}
          {hunt.problem && <p className="text-warn">{hunt.problem}</p>}
          {hunt.lastSynced && <p className="small text-muted">Last synced {when(new Date(hunt.lastSynced).toISOString())}</p>}
          <button className="btn w-full" disabled={hunt.busy} onClick={() => void sync()}>{hunt.busy ? 'Syncing' : 'Sync now'}</button>
          <p className="small text-muted">
            {hunt.mode === 'local'
              ? 'These notes live only in this browser on this device. Export before clearing browser data.'
              : 'Visits are saved in this browser first, then sent. Until the badge says Synced they exist only on this device, so export before clearing browser data.'}
          </p>
        </section>
        <section className="card space-y-2 p-4">
          <h2>Export and restore</h2>
          <button className="btn w-full" disabled={!hunt.visits.length} onClick={() => download(`hunt-log-${stamp()}.csv`, 'text/csv', toCsv(hunt.visits, nameOf))}><Icon name="down_tray" />Export CSV</button>
          <button className="btn w-full" disabled={!hunt.visits.length} onClick={exportJson}><Icon name="down_tray" />Export JSON</button>
          <button className="btn w-full" onClick={() => file.current?.click()}><Icon name="up_tray" />Import JSON</button>
          <input ref={file} type="file" accept=".json,application/json" className="hidden" aria-label="Import JSON file" onChange={(e) => void load(e.target.files)} />
          <p role="status">{message}</p>
          <button className="btn btn-bad w-full" onClick={() => setErasing(true)}>Erase from this device</button>
          {hunt.mode !== 'local' && (
            <button className="btn w-full" onClick={() => signOut().catch(() => setMessage('Could not sign out: the server cannot be reached.'))}>Sign out</button>
          )}
        </section>
      </aside>

      {removing && (
        <Confirm title="Delete this visit?" action="Delete visit" onConfirm={() => deleteEntry(removing.id)} onClose={() => setRemoving(null)}>
          <p>{removing.status} at {nameOf(removing.stopId) || removing.stopId}, {when(removing.createdAt)}. It is removed on every device.</p>
        </Confirm>
      )}
      {erasing && (
        <Confirm title="Erase the log from this device?" action="Erase from device" onConfirm={eraseDevice} onClose={() => setErasing(false)}>
          <p>This removes {hunt.visits.length} visits from this browser.</p>
          {hunt.mode === 'local'
            ? <p className="font-semibold text-bad">There is no other copy. Export JSON first, or they are gone for good.</p>
            : <p>Visits already synced come back the next time this device syncs. To remove a visit everywhere, delete it from the list.</p>}
          {hunt.mode !== 'local' && hunt.outbox.length > 0 && (
            <p className="font-semibold text-bad">{hunt.outbox.length} not sent yet will be lost for good.</p>
          )}
          <button className="btn w-full" onClick={exportJson}><Icon name="down_tray" />Export JSON first</button>
        </Confirm>
      )}
    </div>
  )
}

export function LogView() {
  return (
    <Page title="History and pipeline" intro="Every visit, newest first. A business's status is its latest visit.">
      <PinGate><Log /></PinGate>
    </Page>
  )
}
