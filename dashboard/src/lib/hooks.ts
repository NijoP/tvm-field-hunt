import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type RefObject } from 'react'

export function useMedia(query: string) {
  return useSyncExternalStore(
    (notify) => {
      const m = matchMedia(query)
      m.addEventListener('change', notify)
      return () => m.removeEventListener('change', notify)
    },
    () => matchMedia(query).matches,
  )
}
export const useDesktop = () => useMedia('(min-width: 1024px)')

export function useOnline() {
  return useSyncExternalStore(
    (notify) => {
      window.addEventListener('online', notify)
      window.addEventListener('offline', notify)
      return () => {
        window.removeEventListener('online', notify)
        window.removeEventListener('offline', notify)
      }
    },
    () => navigator.onLine,
  )
}

export function useTitle(title: string) {
  useEffect(() => {
    document.title = `${title} | Field hunt`
  }, [title])
}

// Esc closes only the topmost open layer.
const layers: (() => void)[] = []
window.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape' || e.defaultPrevented) return
  const top = layers.at(-1)
  if (top) {
    e.preventDefault()
    top()
  }
})
export function useEscape(onClose: () => void, active = true) {
  const latest = useRef(onClose)
  latest.current = onClose
  useEffect(() => {
    if (!active) return
    const layer = () => latest.current()
    layers.push(layer)
    return () => {
      layers.splice(layers.indexOf(layer), 1)
    }
  }, [active])
}

/** Keeps focus and scrolling inside a modal, and gives focus back when it closes. */
export function useModal(ref: RefObject<HTMLElement | null>, active: boolean) {
  useEffect(() => {
    const node = ref.current
    if (!active || !node) return
    const opener = document.activeElement as HTMLElement | null
    const root = document.documentElement
    const before = root.style.overflow
    root.style.overflow = 'hidden'
    if (!node.contains(document.activeElement)) node.focus({ preventScroll: true })
    const trap = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return
      const items = [...node.querySelectorAll<HTMLElement>('a[href],button:not(:disabled),input,select,textarea,summary')]
        .filter((el) => el.offsetParent !== null)
      const first = items[0]
      const last = items.at(-1)
      if (!first || !last) return
      const at = document.activeElement
      if (e.shiftKey ? at === first || at === node : at === last) {
        e.preventDefault()
        ;(e.shiftKey ? last : first).focus()
      }
    }
    node.addEventListener('keydown', trap)
    return () => {
      node.removeEventListener('keydown', trap)
      root.style.overflow = before
      if (opener?.isConnected) opener.focus({ preventScroll: true })
    }
  }, [active, ref])
}

export function useStored(key: string, fallback: string): [string, (v: string) => void] {
  const [value, setValue] = useState(() => {
    try {
      return localStorage.getItem(key) ?? fallback
    } catch {
      return fallback
    }
  })
  const save = useCallback(
    (v: string) => {
      setValue(v)
      try {
        localStorage.setItem(key, v)
      } catch {
        /* The choice lasts for this visit. */
      }
    },
    [key],
  )
  return [value, save]
}

/** Renders long lists in steps: more items appear as the end marker comes near the screen. */
export function useGrowing(total: number, resetKey: unknown, step = 40) {
  const [limit, setLimit] = useState(step)
  useEffect(() => setLimit(step), [resetKey, step])
  const [marker, setMarker] = useState<HTMLElement | null>(null)
  useEffect(() => {
    if (!marker) return
    const observer = new IntersectionObserver(
      (seen) => seen.some((s) => s.isIntersecting) && setLimit((n) => n + step),
      { rootMargin: '1200px' },
    )
    observer.observe(marker)
    return () => observer.disconnect()
  }, [marker, step, limit])
  return { limit, marker: limit < total ? setMarker : null }
}
