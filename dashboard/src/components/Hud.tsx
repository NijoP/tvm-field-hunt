import { DEAL_TARGET } from '../lib/entries'
import { useHunt } from '../lib/hunt'
import { Icon } from './Icon'

export function Hud() {
  const { countOf, latest } = useHunt()
  const deals = countOf('Deal Agreed')
  const reached = deals >= DEAL_TARGET
  const counts: [string, number][] = [
    ['Contacted', countOf('Contacted')],
    ['Interested', countOf('Interested')],
    ['Demo booked', countOf('Demo Booked')],
    ['Follow-up', countOf('Follow-Up')],
    ['No owner, revisit', countOf('Visited - No Owner')],
    ['Not interested or closed', countOf('Not Interested', 'Closed Shop')],
  ]
  return (
    <section aria-label="Mission" className="card overflow-hidden">
      <div className="bg-accent p-4 text-on-accent">
        <div className="flex items-end justify-between gap-3">
          <h2 className="text-lg">Deals agreed</h2>
          <p className="text-4xl font-extrabold leading-none tracking-tight">{deals} / {DEAL_TARGET}</p>
        </div>
        <div
          role="progressbar" aria-label="Deals agreed" aria-valuemin={0} aria-valuemax={DEAL_TARGET}
          aria-valuenow={Math.min(deals, DEAL_TARGET)} aria-valuetext={`${deals} of ${DEAL_TARGET}`}
          className="mt-3 grid h-4 gap-1" style={{ gridTemplateColumns: `repeat(${DEAL_TARGET}, 1fr)` }}
        >
          {Array.from({ length: DEAL_TARGET }, (_, i) => (
            <span key={i} className={`rounded-sm border-2 border-on-accent ${i < deals ? 'bg-on-accent' : ''}`} />
          ))}
        </div>
        <p className="mt-2 flex items-center gap-2 font-semibold">
          {reached ? <><Icon name="check" />Target reached</> : `${latest.size} ${latest.size === 1 ? 'business' : 'businesses'} logged so far`}
        </p>
      </div>
      <dl className="grid grid-cols-3 gap-px bg-line">
        {counts.map(([label, n]) => (
          <div key={label} className="flex flex-col-reverse justify-end bg-surface p-3">
            <dt className="small leading-tight text-muted">{label}</dt>
            <dd className="text-2xl font-bold leading-tight">{n}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
