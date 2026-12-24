import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useFilterDefs, type FilterDef, type FilterKey, type FilterState } from '../lib/filters'
import { useDesktop, useEscape } from '../lib/hooks'
import { useHunt } from '../lib/hunt'
import { Icon } from './Icon'
import { Sheet } from './ui'

function Options({ def, state, column }: { def: FilterDef; state: FilterState; column?: boolean }) {
  return (
    <div className={column ? 'flex flex-col items-stretch gap-1' : 'flex flex-wrap gap-2'}>
      {def.options.map((o) => (
        <button
          key={o.value} aria-pressed={state.filters[def.key].includes(o.value)}
          className={`btn small ${column ? 'justify-start! border-transparent! text-left!' : ''}`}
          onClick={() => state.toggle(def.key, o.value)}
        >
          {o.label}
        </button>
      ))}
    </div>
  )
}

function Dropdown({ def, state }: { def: FilterDef; state: FilterState }) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  useEscape(() => {
    setOpen(false)
    trigger.current?.focus()
  }, open)
  useEffect(() => {
    if (!open) return
    const outside = (e: Event) => !ref.current?.contains(e.target as Node) && setOpen(false)
    document.addEventListener('pointerdown', outside)
    document.addEventListener('focusin', outside)
    return () => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('focusin', outside)
    }
  }, [open])
  const count = state.filters[def.key].length
  return (
    <div ref={ref} className="relative">
      <button ref={trigger} className={`btn small ${count ? 'bg-tint!' : ''}`} aria-expanded={open} onClick={() => setOpen(!open)}>
        {def.label}{count > 0 && ` (${count})`}<Icon name="down" size={16} />
      </button>
      {open && (
        <div className="card fade absolute left-0 top-full z-30 mt-1 max-h-96 w-72 overflow-y-auto p-2 shadow-xl">
          <Options def={def} state={state} column />
        </div>
      )}
    </div>
  )
}

export function FilterBar({ state, keys, lead }: {
  state: FilterState
  keys: readonly FilterKey[]
  /** Shown in place of the search box. */
  lead?: ReactNode
}) {
  const desktop = useDesktop()
  const { locked } = useHunt()
  const [open, setOpen] = useState(false)
  const defs = useFilterDefs().filter((d) => keys.includes(d.key) && !(d.key === 'status' && locked))
  const chosen = defs.flatMap((d) =>
    d.options.filter((o) => state.filters[d.key].includes(o.value)).map((o) => ({ ...o, key: d.key })),
  )
  return (
    <div className="space-y-2">
      <div className="flex gap-2">
        {lead ?? (
          <label className="relative min-w-0 flex-1">
            <span className="sr-only">Search businesses</span>
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted"><Icon name="search" /></span>
            <input
              type="search" data-search className="field pl-10!" value={state.q} onChange={(e) => state.setQ(e.target.value)}
              placeholder={desktop ? 'Name, stop, address, product, note. Press / to search' : 'Name, stop, address, note'}
              enterKeyHint="search" autoComplete="off"
            />
          </label>
        )}
        {!desktop && (
          <button className="btn" onClick={() => setOpen(true)}>
            <Icon name="filter" />Filters{state.activeCount > 0 && ` (${state.activeCount})`}
          </button>
        )}
      </div>
      {desktop && (
        <div className="flex flex-wrap gap-2">
          {defs.map((d) => <Dropdown key={d.key} def={d} state={state} />)}
        </div>
      )}
      {(chosen.length > 0 || state.q) && (
        <div className="flex flex-wrap gap-2">
          {chosen.map((c) => (
            <button key={c.key + c.value} className="btn small bg-tint!" onClick={() => state.toggle(c.key, c.value)}
              aria-label={`Remove filter ${c.label}`}>
              {c.label}<Icon name="close" size={16} />
            </button>
          ))}
          <button className="btn small border-transparent! bg-transparent! underline" onClick={state.clear}>Clear all</button>
        </div>
      )}
      {open && !desktop && (
        <Sheet
          title="Filters" onClose={() => setOpen(false)}
          footer={
            <div className="grid grid-cols-[auto_1fr] gap-2">
              <button className="btn" onClick={state.clear}>Clear all</button>
              <button className="btn btn-primary" onClick={() => setOpen(false)}>Show {state.results.length}</button>
            </div>
          }
        >
          <div className="space-y-5">
            {defs.map((d) => (
              <section key={d.key} className="space-y-2">
                <h3>{d.label}</h3>
                <Options def={d} state={state} />
              </section>
            ))}
          </div>
        </Sheet>
      )}
    </div>
  )
}
