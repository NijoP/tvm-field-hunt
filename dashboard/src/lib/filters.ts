import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'react-router'
import { useData } from './data'
import { NOT_VISITED, STATUSES } from './entries'
import { useHunt, type Hunt } from './hunt'
import type { Business } from './types'

export const FILTER_KEYS = ['segment', 'priority', 'industry', 'confidence', 'decision', 'risk', 'status', 'pin'] as const
export type FilterKey = (typeof FILTER_KEYS)[number]
export type Filters = Record<FilterKey, string[]>

const VALUE: Record<FilterKey, (b: Business, h: Hunt) => string> = {
  segment: (b) => b.segment,
  priority: (b) => String(b.priority),
  industry: (b) => b.category_slug,
  confidence: (b) => b.confidence,
  decision: (b) => b.decision_maker_flag,
  risk: (b) => b.risk,
  status: (b, h) => h.statusOf(b.stop_id) ?? NOT_VISITED,
  pin: (b) => (b.lat === null ? 'unmapped' : 'mapped'),
}

export interface FilterDef {
  key: FilterKey
  label: string
  options: { value: string; label: string }[]
}

export function useFilterDefs(): FilterDef[] {
  const { businesses, industries } = useData()
  return useMemo(() => {
    const distinct = (key: FilterKey, value: (b: Business) => string) =>
      [...new Set(businesses.map(value))].sort().map((v) => ({
        value: v,
        label: key === 'confidence' ? v.charAt(0).toUpperCase() + v.slice(1) : v,
      }))
    return [
      { key: 'segment', label: 'Segment', options: distinct('segment', (b) => b.segment) },
      {
        key: 'priority',
        label: 'Priority',
        options: distinct('priority', (b) => String(b.priority)).reverse().map((o) => ({ ...o, label: `P${o.value}` })),
      },
      { key: 'industry', label: 'Industry', options: industries.map((i) => ({ value: i.slug, label: i.label })) },
      { key: 'status', label: 'Visit status', options: [NOT_VISITED, ...STATUSES].map((v) => ({ value: v, label: v })) },
      { key: 'risk', label: 'Closure risk', options: ['High', 'Medium', 'Low'].map((v) => ({ value: v, label: v })) },
      { key: 'decision', label: 'Decision-maker', options: distinct('decision', (b) => b.decision_maker_flag) },
      { key: 'confidence', label: 'Verification', options: distinct('confidence', (b) => b.confidence) },
      {
        key: 'pin',
        label: 'Map pin',
        options: [
          { value: 'mapped', label: 'Has a pin' },
          { value: 'unmapped', label: 'No pin' },
        ],
      },
    ]
  }, [businesses, industries])
}

/** Filters live in the URL, so any filtered view can be linked. Values never contain "~". */
export function useFilters() {
  const [params, setParams] = useSearchParams()
  const { businesses } = useData()
  const hunt = useHunt()
  const urlQuery = params.get('q') ?? ''
  const [q, setQ] = useState(urlQuery)
  const written = useRef(urlQuery)

  // Follow links and the back button, but not our own delayed writes.
  useEffect(() => {
    if (urlQuery !== written.current) {
      written.current = urlQuery
      setQ(urlQuery)
    }
  }, [urlQuery])

  const update = useCallback(
    (change: (p: URLSearchParams) => void) =>
      setParams(
        (previous) => {
          const next = new URLSearchParams(previous)
          change(next)
          return next
        },
        { replace: true, preventScrollReset: true },
      ),
    [setParams],
  )

  useEffect(() => {
    if (q === written.current) return
    const timer = setTimeout(() => {
      written.current = q
      update((p) => (q ? p.set('q', q) : p.delete('q')))
    }, 300)
    return () => clearTimeout(timer)
  }, [q, update])

  const search = params.toString()
  const filters = useMemo(() => {
    const p = new URLSearchParams(search)
    return Object.fromEntries(FILTER_KEYS.map((k) => [k, p.get(k)?.split('~').filter(Boolean) ?? []])) as Filters
  }, [search])

  const toggle = useCallback(
    (key: FilterKey, value: string) =>
      update((p) => {
        const now = p.get(key)?.split('~').filter(Boolean) ?? []
        const next = now.includes(value) ? now.filter((v) => v !== value) : [...now, value]
        if (next.length) p.set(key, next.join('~'))
        else p.delete(key)
      }),
    [update],
  )
  const clear = useCallback(() => {
    written.current = ''
    setQ('')
    update((p) => ['q', ...FILTER_KEYS].forEach((k) => p.delete(k)))
  }, [update])

  const notes = useMemo(() => {
    const map = new Map<string, string>()
    for (const v of hunt.visits) {
      map.set(v.stopId, [map.get(v.stopId) ?? '', v.note, v.person.name, ...v.feedback].join(' '))
    }
    return map
  }, [hunt.visits])

  const results = useMemo(() => {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean)
    const active = FILTER_KEYS.filter((k) => filters[k].length && !(k === 'status' && hunt.locked))
    return businesses.filter((b) => {
      if (!active.every((k) => filters[k].includes(VALUE[k](b, hunt)))) return false
      if (!words.length) return true
      const text = [
        b.stop_id, b.name, b.landmark_or_address, b.industry_category, b.category, b.ai_factory_product, b.audit_note,
        notes.get(b.stop_id) ?? '',
      ]
        .join(' ')
        .toLowerCase()
      return words.every((w) => text.includes(w))
    })
    // `hunt` changes on every sync tick; only the statuses matter here.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [businesses, filters, q, notes, hunt.latest, hunt.locked])

  const activeCount = FILTER_KEYS.reduce((n, k) => n + filters[k].length, 0)
  return { filters, q, setQ, toggle, clear, results, activeCount, search: search ? `?${search}` : '' }
}
export type FilterState = ReturnType<typeof useFilters>
