import { useMemo, useState } from 'react'
import { Link } from 'react-router'
import { Hud } from '../components/Hud'
import { Icon, type IconName } from '../components/Icon'
import { Flags, Page, PriorityMark, StopLink } from '../components/ui'
import { useData } from '../lib/data'
import { byPriority, isChain, isTop, parsePhones } from '../lib/format'
import { useHunt } from '../lib/hunt'

function Progress({ label, done, total }: { label: string; done: number; total: number }) {
  return (
    <div>
      <p className="flex justify-between gap-3"><span>{label}</span><strong>{done} of {total}</strong></p>
      <div role="progressbar" aria-label={label} aria-valuenow={done} aria-valuemin={0} aria-valuemax={total} className="mt-1 h-3 overflow-hidden rounded-full border border-edge bg-bg">
        <div className="h-full bg-accent" style={{ width: `${(100 * done) / total}%` }} />
      </div>
    </div>
  )
}

function Breakdown() {
  const { industries } = useData()
  const max = Math.max(...industries.map((i) => i.count))
  return (
    <section className="card p-4">
      <h2>Businesses by industry</h2>
      <p className="small mt-1 flex flex-wrap gap-x-4 text-muted">
        <span className="flex items-center gap-2"><i className="size-3 rounded-sm bg-accent" />Priority 4 and 5</span>
        <span className="flex items-center gap-2"><i className="size-3 rounded-sm bg-[var(--p2)]" />Priority 1 to 3</span>
      </p>
      <ul className="mt-2">
        {industries.map((i) => (
          <li key={i.slug}>
            <Link to={`/businesses?industry=${i.slug}`} className="block min-h-11 rounded-md py-1.5 hover:bg-tint"
              title={`${i.label}: ${i.count} businesses, ${i.top_count} at priority 4 or 5`}>
              <span className="small flex justify-between gap-3 leading-tight">
                <span>{i.label}</span>
                <span className="shrink-0"><strong>{i.count}</strong><span className="text-muted">, {i.top_count} top</span></span>
              </span>
              <span className="mt-1 flex h-2.5 gap-0.5" style={{ width: `${(100 * i.count) / max}%` }} aria-hidden="true">
                {i.top_count > 0 && <i className="min-w-1 rounded-sm bg-accent" style={{ flexGrow: i.top_count }} />}
                {i.count > i.top_count && <i className="rounded-sm bg-[var(--p2)]" style={{ flexGrow: i.count - i.top_count }} />}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function OverviewView() {
  const { businesses, industries, enrichment } = useData()
  const hunt = useHunt()
  const [all, setAll] = useState(false)
  const top = useMemo(() => businesses.filter(isTop), [businesses])
  const callFirst = useMemo(() => top.filter((b) => b.risk === 'High' || isChain(b)).sort(byPriority), [top])
  const count = (test: (b: (typeof businesses)[number]) => boolean) => businesses.filter(test).length

  const kpis: [string, number, string][] = [
    ['Businesses', businesses.length, '/businesses'],
    ['On the map', count((b) => b.lat !== null), '/map'],
    ['No map pin', count((b) => b.lat === null), '/businesses?pin=unmapped'],
    ['Priority 5', count((b) => b.priority === 5), '/businesses?priority=5'],
    ['Priority 4', count((b) => b.priority === 4), '/businesses?priority=4'],
    ['Industries', industries.length, '/industries'],
    ['High closure risk (estimate)', count((b) => b.risk === 'High'), '/businesses?risk=High'],
    ['Chain or corporate', count(isChain), '/businesses?decision=Chain+or+Corporate+Blocker'],
  ]
  const jumps: [string, string, string, IconName][] = [
    ['Top priorities', `${top.length} stops by segment`, '/priorities', 'star'],
    ['Industry decks', 'Open a pitch full screen', '/present', 'deck'],
    ['Map', 'Pins and directions', '/map', 'map'],
    ['Cheat sheet', 'Opening lines and call list', '/playbook/cheat-sheet', 'book'],
  ]
  return (
    <Page title="Overview" intro="Friday 25 December. Opening hours and owner presence are unconfirmed everywhere.">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-2 lg:items-start">
        <div className="min-w-0 space-y-5">
          {hunt.locked ? (
            <section className="card space-y-3 p-4">
              <h2>Hunt progress</h2>
              <p>{hunt.mode === 'out' ? 'Enter the PIN to see deals and visits.' : 'Checking sign-in.'}</p>
              <Link className="btn btn-primary" to="/hunt"><Icon name="lock" />Open live hunt</Link>
            </section>
          ) : (
            <>
              <Hud />
              <section className="card space-y-4 p-4">
                <h2>Stops logged</h2>
                <Progress label="Priority 4 and 5" done={top.filter((b) => hunt.latest.has(b.stop_id)).length} total={top.length} />
                <Progress label="All businesses" done={hunt.latest.size} total={businesses.length} />
                <Link className="btn btn-primary w-full" to="/hunt"><Icon name="hunt" />Open live hunt</Link>
              </section>
            </>
          )}
          <nav aria-label="Shortcuts" className="grid grid-cols-2 gap-3">
            {jumps.map(([title, text, to, icon]) => (
              <Link key={to} to={to} className="card p-4 hover:bg-tint">
                <span className="text-accent"><Icon name={icon} size={24} /></span>
                <strong className="mt-2 block">{title}</strong><span className="small text-muted">{text}</span>
              </Link>
            ))}
          </nav>
          <section className="card overflow-hidden">
            <h2 className="p-4 pb-3">The list</h2>
            <div className="grid grid-cols-2 gap-px border-t border-line bg-line sm:grid-cols-4 lg:grid-cols-4">
              {kpis.map(([label, n, to]) => (
                <Link key={label} to={to} className="bg-surface p-3 hover:bg-tint">
                  <strong className="block text-2xl leading-tight">{n}</strong><span className="small leading-tight text-muted">{label}</span>
                </Link>
              ))}
            </div>
          </section>
        </div>
        <div className="min-w-0 space-y-5">
          <section className="card p-4">
            <h2>Call first</h2>
            <p className="small mt-1 text-muted">Top stops that may be closed, or where a chain decides. Phone before riding there.</p>
            <ul className="mt-2">
              {(all ? callFirst : callFirst.slice(0, 6)).map((b) => {
                const phone = parsePhones(enrichment[b.stop_id]?.phone.value || b.phone)[0]
                return (
                  <li key={b.stop_id} className="flex items-center gap-3 border-t border-line py-2">
                    <div className="min-w-0 flex-1">
                      <StopLink id={b.stop_id} className="tap font-semibold underline decoration-edge underline-offset-4">{b.name}</StopLink>
                      <div className="flex flex-wrap gap-2"><PriorityMark n={b.priority} /><Flags b={b} /></div>
                    </div>
                    {phone ? <a className="btn" href={`tel:${phone.tel}`} aria-label={`Call ${b.name}`}><Icon name="phone" /></a> : <span className="small text-muted">No phone</span>}
                  </li>
                )
              })}
            </ul>
            {callFirst.length > 6 && <button className="btn mt-2 w-full" aria-expanded={all} onClick={() => setAll(!all)}>{all ? 'Show fewer' : `Show all ${callFirst.length}`}</button>}
          </section>
          <Breakdown />
        </div>
      </div>
    </Page>
  )
}
