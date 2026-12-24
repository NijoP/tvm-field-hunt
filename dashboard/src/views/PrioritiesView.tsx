import { useMemo } from 'react'
import { StopCard } from '../components/StopCard'
import { Page } from '../components/ui'
import { useData } from '../lib/data'
import { byRoute, groupBy, isTop } from '../lib/format'
import { useHunt } from '../lib/hunt'

export function PrioritiesView() {
  const { businesses } = useData()
  const hunt = useHunt()
  const levels = useMemo(() => {
    const top = businesses.filter(isTop).sort(byRoute)
    return [5, 4].map((p) => ({ p, segments: groupBy(top.filter((b) => b.priority === p), (b) => b.segment) }))
  }, [businesses])
  return (
    <Page title="Top priorities" intro="Priority 5, then 4, in riding order. Opening on 25 Dec and owner presence are unconfirmed.">
      <nav aria-label="Jump to" className="flex flex-wrap gap-2">
        {levels.flatMap(({ p, segments }) => segments.map(([s]) => (
          <a key={`${p}${s}`} className="btn small" href={`#p${p}-${s}`}
            onClick={(e) => { e.preventDefault(); document.getElementById(`p${p}-${s}`)?.scrollIntoView() }}>
            P{p} {s}
          </a>
        )))}
      </nav>
      {levels.map(({ p, segments }) => segments.map(([segment, list]) => (
        <section key={`${p}${segment}`} id={`p${p}-${segment}`} className="scroll-mt-20 space-y-3">
          <h2>Priority {p}, segment {segment} <span className="font-normal text-muted">({list.length})</span></h2>
          <div className="grid gap-3 [grid-template-columns:repeat(auto-fill,minmax(min(100%,21rem),1fr))] items-start">
            {list.map((b) => <StopCard key={b.stop_id} b={b} status={hunt.statusOf(b.stop_id)} full />)}
          </div>
        </section>
      )))}
    </Page>
  )
}
