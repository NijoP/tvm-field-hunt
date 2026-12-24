import { memo, useMemo, useRef, useState } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router'
import { Detail } from '../components/Detail'
import { FilterBar } from '../components/FilterBar'
import { Flags, Page, PriorityMark, Segmented, StatusBadge, StopLink } from '../components/ui'
import { useData } from '../lib/data'
import type { Status } from '../lib/entries'
import { FILTER_KEYS, useFilters } from '../lib/filters'
import { byRoute } from '../lib/format'
import { useDesktop, useEscape, useGrowing, useModal, useStored } from '../lib/hooks'
import { useHunt } from '../lib/hunt'
import type { Business } from '../lib/types'

const Card = memo(function Card({ b, status, selected }: { b: Business; status?: Status; selected: boolean }) {
  return (
    <StopLink id={b.stop_id} className={`card block h-full p-4 hover:bg-tint ${selected ? 'outline-3 outline-accent' : ''}`}>
      <span className="flex flex-wrap items-center gap-2">
        <PriorityMark n={b.priority} /><span className="small font-semibold text-muted">{b.stop_id}</span>
        {status && <StatusBadge status={status} />}
      </span>
      <strong className="mt-1.5 block text-lg leading-snug">{b.name}</strong>
      <span className="small block text-muted">{b.industry_category}. {b.landmark_or_address}</span>
      <span className="mt-2 flex flex-wrap gap-2 empty:hidden"><Flags b={b} />{b.audit_note && <span className="badge badge-warn">Audit note</span>}</span>
    </StopLink>
  )
})

type Column = { key: string; label: string; value: (b: Business) => string | number }

function Table({ rows, statusOf, selected }: { rows: Business[]; statusOf: (id: string) => Status | undefined; selected?: string }) {
  const [sort, setSort] = useState<{ key: string; down: boolean }>({ key: 'stop', down: false })
  const columns: Column[] = [
    { key: 'stop', label: 'Stop', value: (b) => b.stop_id },
    { key: 'name', label: 'Name', value: (b) => b.name.toLowerCase() },
    { key: 'priority', label: 'Priority', value: (b) => b.priority },
    { key: 'industry', label: 'Industry', value: (b) => b.industry_category },
    { key: 'risk', label: 'Closure risk', value: (b) => ['Low', 'Medium', 'High'].indexOf(b.risk) },
    { key: 'status', label: 'Status', value: (b) => statusOf(b.stop_id) ?? '' },
  ]
  const column = columns.find((c) => c.key === sort.key) ?? columns[0]!
  const sorted = [...rows].sort((a, b) => {
    const [x, y] = [column.value(a), column.value(b)]
    return (x < y ? -1 : x > y ? 1 : 0) * (sort.down ? -1 : 1) || byRoute(a, b)
  })
  const { limit, marker } = useGrowing(sorted.length, rows, 80)
  return (
    <div className="card overflow-x-auto" tabIndex={0} role="region" aria-label="Businesses table, scrolls sideways">
      <table className="w-full min-w-[46rem] text-left">
        <thead>
          <tr>
            {columns.map((c) => (
              <th key={c.key} className="border-b border-line p-0" aria-sort={sort.key === c.key ? (sort.down ? 'descending' : 'ascending') : 'none'}>
                <button className="min-h-11 w-full px-3 text-left font-bold hover:bg-tint"
                  onClick={() => setSort({ key: c.key, down: sort.key === c.key ? !sort.down : c.key === 'priority' || c.key === 'risk' })}>
                  {c.label}<span aria-hidden="true" className="ml-1 text-accent">{sort.key === c.key ? (sort.down ? '↓' : '↑') : ''}</span>
                </button>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sorted.slice(0, limit).map((b) => {
            const status = statusOf(b.stop_id)
            return (
              <tr key={b.stop_id} className={`border-b border-line last:border-0 ${selected === b.stop_id ? 'bg-tint' : ''}`}>
                <td className="px-3">{b.stop_id}</td>
                <td className="px-3"><StopLink id={b.stop_id} className="link tap">{b.name}</StopLink></td>
                <td className="px-3"><PriorityMark n={b.priority} /></td>
                <td className="small px-3">{b.industry_category}</td>
                <td className="px-3">{b.risk}</td>
                <td className="px-3">{status ? <StatusBadge status={status} /> : <span className="small text-muted">Not visited</span>}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
      {marker && <div ref={marker} className="h-px" />}
    </div>
  )
}

function Panel({ b, onClose }: { b: Business; onClose: () => void }) {
  const desktop = useDesktop()
  const ref = useRef<HTMLDivElement>(null)
  useEscape(onClose)
  useModal(ref, !desktop)
  if (desktop) {
    return (
      <aside aria-labelledby="detail-title" className="sticky top-0 flex h-dvh w-[27rem] shrink-0 flex-col border-l border-line bg-surface xl:w-[31rem]">
        <Detail key={b.stop_id} b={b} onClose={onClose} />
      </aside>
    )
  }
  return (
    <div className="fixed inset-0 z-40 flex items-end">
      <div className="fade absolute inset-0 bg-black/55" onClick={onClose} />
      <div ref={ref} role="dialog" aria-modal="true" aria-labelledby="detail-title" tabIndex={-1} className="sheet relative flex h-[94dvh] w-full flex-col rounded-t-2xl bg-surface">
        <Detail key={b.stop_id} b={b} onClose={onClose} />
      </div>
    </div>
  )
}

export function BusinessesView() {
  const { stopId } = useParams()
  const { byId, businesses } = useData()
  const navigate = useNavigate()
  const { search, state } = useLocation()
  const filters = useFilters()
  const hunt = useHunt()
  const [layout, setLayout] = useStored('tvm-list-layout', 'cards')
  const rows = useMemo(() => [...filters.results].sort(byRoute), [filters.results])
  const { limit, marker } = useGrowing(rows.length, rows)
  const open = stopId ? byId.get(stopId.toUpperCase()) : undefined

  function close() {
    if ((state as { back?: boolean } | null)?.back) void navigate(-1)
    else {
      void navigate({ pathname: '/businesses', search }, { preventScrollReset: true })
      requestAnimationFrame(() => document.getElementById(`stop-${stopId}`)?.focus({ preventScroll: true }))
    }
  }

  return (
    <div className="flex items-start">
      <div className="min-w-0 flex-1">
        <Page
          title="Businesses"
          actions={
            <Segmented label="Layout" value={layout} onChange={setLayout}
              options={[{ value: 'cards', label: 'Cards', icon: 'grid' }, { value: 'table', label: 'Table', icon: 'table' }]} />
          }
        >
          {stopId && !open && <p role="alert" className="card p-4">There is no stop called {stopId}.</p>}
          <FilterBar state={filters} keys={FILTER_KEYS} />
          <p role="status" id="result-count" className="font-semibold">{rows.length} of {businesses.length} businesses</p>
          {rows.length === 0 ? (
            <div className="card space-y-3 p-4"><p>Nothing matches these filters.</p><button className="btn" onClick={filters.clear}>Clear all</button></div>
          ) : layout === 'table' ? (
            <Table rows={rows} statusOf={hunt.statusOf} selected={open?.stop_id} />
          ) : (
            <>
              <ul className="grid gap-3 [grid-template-columns:repeat(auto-fill,minmax(min(100%,18rem),1fr))]">
                {rows.slice(0, limit).map((b) => <li key={b.stop_id}><Card b={b} status={hunt.statusOf(b.stop_id)} selected={open === b} /></li>)}
              </ul>
              {marker && <div ref={marker} className="h-px" />}
            </>
          )}
        </Page>
      </div>
      {open && <Panel b={open} onClose={close} />}
    </div>
  )
}
