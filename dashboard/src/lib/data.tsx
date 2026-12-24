import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { Business, DocMeta, Enrichment, Industry } from './types'

async function get(url: string, expect: 'json' | 'text') {
  let response: Response
  try {
    response = await fetch(url, { signal: AbortSignal.timeout(25000) })
  } catch {
    throw new Error(
      navigator.onLine
        ? 'The connection dropped before this loaded.'
        : 'You are offline and this has not been saved on this device yet.',
    )
  }
  if (!response.ok) throw new Error(`This file could not be loaded (error ${response.status}).`)
  // A host that answers a missing file with the app page would otherwise be shown as content.
  if (response.headers.get('content-type')?.includes('text/html')) throw new Error('This file is missing from the site.')
  return expect === 'json' ? response.json() : response.text()
}

export interface Data {
  businesses: Business[]
  byId: Map<string, Business>
  byFolder: Map<string, Business>
  industries: Industry[]
  industryBySlug: Map<string, Industry>
  tiers: Record<string, { price: string; caps: string }>
  docs: DocMeta[]
  enrichment: Record<string, Enrichment>
}

async function loadAll(): Promise<Data> {
  const [businesses, industries, tiers, docs, enrichment] = (await Promise.all([
    get('/data/businesses.json', 'json'),
    get('/data/industries.json', 'json'),
    get('/data/tiers.json', 'json'),
    get('/data/docs/index.json', 'json'),
    // Optional: the app is still useful without it.
    get('/data/enrichment.json', 'json').catch(() => ({})),
  ])) as [Business[], Industry[], Data['tiers'], DocMeta[], Data['enrichment']]
  return {
    businesses,
    byId: new Map(businesses.map((b) => [b.stop_id, b])),
    byFolder: new Map(businesses.map((b) => [b.folder, b])),
    industries,
    industryBySlug: new Map(industries.map((i) => [i.slug, i])),
    tiers,
    docs,
    enrichment,
  }
}

type State<T> = { value?: T; error?: string }

export function useAsync<T>(load: () => Promise<T>): State<T> & { retry: () => void } {
  const [state, setState] = useState<State<T>>({})
  const [attempt, setAttempt] = useState(0)
  useEffect(() => {
    let live = true
    setState({})
    load().then(
      (value) => live && setState({ value }),
      (e: unknown) => live && setState({ error: e instanceof Error ? e.message : 'Something went wrong.' }),
    )
    return () => {
      live = false
    }
  }, [load, attempt])
  const retry = useCallback(() => setAttempt((n) => n + 1), [])
  return { ...state, retry }
}

export function useText(url: string) {
  const load = useMemo(() => () => get(url, 'text') as Promise<string>, [url])
  return useAsync(load)
}

const Context = createContext<Data | null>(null)

export function DataProvider(props: {
  children: ReactNode
  fallback: (error: string | undefined, retry: () => void) => ReactNode
}) {
  const { value, error, retry } = useAsync(loadAll)
  if (!value) return props.fallback(error, retry)
  return <Context.Provider value={value}>{props.children}</Context.Provider>
}

export function useData(): Data {
  const data = useContext(Context)
  if (!data) throw new Error('useData outside DataProvider')
  return data
}
