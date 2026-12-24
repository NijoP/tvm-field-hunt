import L from 'leaflet'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router'
import { FilterBar } from '../components/FilterBar'
import { Icon } from '../components/Icon'
import { useLogVisit } from '../components/LogVisit'
import { DeckButton, DirectionsButton, Flags, PriorityMark, StatusBadge, StopLink } from '../components/ui'
import { useData } from '../lib/data'
import { NOT_VISITED, STATUSES } from '../lib/entries'
import { useFilters, type FilterKey } from '../lib/filters'
import { useDesktop, useEscape, useOnline, useStored, useTitle } from '../lib/hooks'
import { useHunt } from '../lib/hunt'
import type { Business } from '../lib/types'

type Look = { color: string; hollow?: boolean }
const KEYS: FilterKey[] = ['priority', 'industry', 'segment', 'status']
// Seven hues, each solid or hollow: fourteen separate hues could not be told apart.
const HUES = ['#2370cd', '#d9541e', '#008a72', '#b87a00', '#c93a76', '#007515', '#6a4ce2']
const PRIORITY: Record<number, string> = { 1: '#8fa39e', 2: '#6d958d', 3: '#3f8277', 4: '#0b6459', 5: '#032723' }
const STATUS: Record<string, Look> = {
  [NOT_VISITED]: { color: '#6c7976', hollow: true },
  Contacted: { color: '#2a78d6' },
  'Visited - No Owner': { color: '#a86f00', hollow: true },
  'Follow-Up': { color: '#a86f00' },
  Interested: { color: '#4a3aa7', hollow: true },
  'Demo Booked': { color: '#4a3aa7' },
  'Deal Agreed': { color: '#12805a' },
  'Not Interested': { color: '#1c2324' },
  'Closed Shop': { color: '#1c2324', hollow: true },
}

function Dot({ look, size = 14 }: { look: Look; size?: number }) {
  return <i className="inline-block shrink-0 rounded-full border-[3px]" style={{ width: size, height: size, borderColor: look.color, background: look.hollow ? '#fff' : look.color }} />
}

function Preview({ b, onClose }: { b: Business; onClose: () => void }) {
  const status = useHunt().statusOf(b.stop_id)
  const logVisit = useLogVisit()
  useEscape(onClose)
  return (
    <section aria-label={`Preview of ${b.name}`} className="card sheet absolute inset-x-2 bottom-2 z-20 space-y-3 p-3 shadow-xl sm:left-auto sm:w-96">
      <div className="flex items-start gap-2">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2"><PriorityMark n={b.priority} /><span className="small text-muted">{b.stop_id}</span>{status && <StatusBadge status={status} />}</div>
          <h2 className="mt-1">{b.name}</h2>
          <p className="small text-muted">{b.industry_category}</p>
        </div>
        <button className="btn border-0" aria-label="Close preview" onClick={onClose}><Icon name="close" /></button>
      </div>
      <div className="flex flex-wrap gap-2 empty:hidden"><Flags b={b} /></div>
      <div className="grid grid-cols-2 gap-2">
        <button className="btn btn-primary" onClick={() => logVisit(b)}><Icon name="edit" />Log visit</button>
        <StopLink id={b.stop_id} className="btn">Open details</StopLink>
        <DirectionsButton b={b} />
        <DeckButton slug={b.category_slug} />
      </div>
    </section>
  )
}

export function MapView() {
  useTitle('Map')
  const { businesses, industries } = useData()
  const filters = useFilters()
  const hunt = useHunt()
  const desktop = useDesktop()
  const online = useOnline()
  const [stored, setMode] = useStored('tvm-map-colour', 'priority')
  const mode = stored === 'status' && hunt.locked ? 'priority' : stored
  const [picked, setPicked] = useState<Business | null>(null)
  const [legend, setLegend] = useState(desktop)
  const holder = useRef<HTMLDivElement>(null)
  const map = useRef<L.Map | null>(null)
  const pins = useRef<L.LayerGroup | null>(null)

  const looks = useMemo(() => new Map<string, Look>(industries.map((i, n) => [i.slug, { color: HUES[n % 7]!, hollow: n >= 7 }])), [industries])
  const shown = useMemo(() => filters.results.filter((b) => b.lat !== null), [filters.results])
  const unmapped = businesses.filter((b) => b.lat === null).length

  useEffect(() => {
    if (!holder.current) return
    // The extra tolerance makes small pins easy to hit with a thumb.
    const m = L.map(holder.current, { renderer: L.canvas({ tolerance: 12 }), zoomControl: false })
    L.control.zoom({ position: 'topright' }).addTo(m)
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(m)
    m.setView([8.51, 76.95], 13)
    m.on('click', () => setPicked(null))
    pins.current = L.layerGroup().addTo(m)
    map.current = m
    const observer = new ResizeObserver(() => m.invalidateSize({ pan: false }))
    observer.observe(holder.current)
    return () => {
      observer.disconnect()
      m.remove()
      map.current = null
    }
  }, [])

  useEffect(() => {
    const group = pins.current
    if (!group) return
    group.clearLayers()
    // Draw the best stops last, so they sit on top.
    for (const b of [...shown].sort((x, y) => x.priority - y.priority)) {
      const status = hunt.statusOf(b.stop_id)
      const look = (mode === 'industry' ? looks.get(b.category_slug) : mode === 'status' ? STATUS[status ?? NOT_VISITED] : { color: PRIORITY[b.priority] ?? '#6c7976' })!
      const selected = picked === b
      L.circleMarker([b.lat!, b.lon!], {
        radius: (b.priority >= 4 ? 9 : 6.5) + (selected ? 5 : 0),
        color: selected ? '#d9241e' : look.hollow ? look.color : '#ffffff',
        weight: selected ? 4 : look.hollow ? 3 : 1.5,
        fillColor: look.hollow ? '#ffffff' : look.color,
        fillOpacity: 1,
        bubblingMouseEvents: false,
      })
        .on('click', () => setPicked(b))
        .bindTooltip(`${b.stop_id} ${b.name.replace(/[<>&]/g, ' ')}`, { direction: 'top', offset: [0, -8] })
        .addTo(group)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shown, mode, picked, looks, hunt.latest])

  useEffect(() => {
    if (shown.length) map.current?.fitBounds(L.latLngBounds(shown.map((b) => [b.lat!, b.lon!])), { padding: [24, 24], maxZoom: 17 })
  }, [shown])

  const legendItems: { label: string; look: Look }[] =
    mode === 'industry'
      ? industries.map((i) => ({ label: i.label, look: looks.get(i.slug)! }))
      : mode === 'status'
        ? [NOT_VISITED, ...STATUSES].map((s) => ({ label: s, look: STATUS[s]! }))
        : [5, 4, 3, 2, 1].map((p) => ({ label: `Priority ${p}`, look: { color: PRIORITY[p]! } }))

  return (
    <div className="flex h-[calc(100dvh-var(--bars))] flex-col lg:h-dvh">
      <div className="space-y-2 px-4 py-3">
        <h1 className="sr-only lg:not-sr-only">Map</h1>
        <FilterBar
          state={filters} keys={KEYS}
          lead={
            <label className="flex min-w-0 flex-1 items-center gap-2 lg:max-w-xs">
              <span className="small shrink-0 font-semibold">Colour by</span>
              <select className="field" value={mode} onChange={(e) => setMode(e.target.value)}>
                <option value="priority">Priority</option>
                <option value="industry">Industry</option>
                {!hunt.locked && <option value="status">Visit status</option>}
              </select>
            </label>
          }
        />
        <p role="status" className="small">
          <strong>{shown.length}</strong> on the map.{' '}
          <Link className="link inline-block py-2" to="/businesses?pin=unmapped">{unmapped} have no pin</Link>
          {!online && <span className="text-warn"> Offline: streets may be blank, pins still work.</span>}
        </p>
      </div>
      <div className="relative min-h-0 flex-1">
        <div ref={holder} className="absolute inset-0" role="application" aria-label="Map of businesses. The Businesses page lists the same stops." />
        <div className="card absolute left-2 top-2 z-10 max-w-[65%] overflow-hidden">
          <button className="flex min-h-11 w-full items-center gap-2 px-3 font-semibold" aria-expanded={legend} onClick={() => setLegend(!legend)}>
            Key<Icon name="down" size={16} />
          </button>
          {legend && (
            <ul className="small max-h-60 space-y-1.5 overflow-y-auto px-3 pb-3">
              {legendItems.map((i) => <li key={i.label} className="flex items-center gap-2 leading-tight"><Dot look={i.look} />{i.label}</li>)}
            </ul>
          )}
        </div>
        {picked && <Preview b={picked} onClose={() => setPicked(null)} />}
      </div>
    </div>
  )
}
