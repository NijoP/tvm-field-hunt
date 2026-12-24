import type { Data } from './data'

export type Target = { to: string } | { href: string } | { hash: string } | { off: string }

const PAGES = /^https?:\/\/nijop\.github\.io\/tvm-field-hunt\//i

/** Turns a link written for the repository into one that works in the app, or says why it cannot. */
export function resolveLink(href: string, docPath: string, data: Data): Target {
  if (href.startsWith('#')) return { hash: href.slice(1) }
  if (!PAGES.test(href) && /^[a-z][a-z\d+.-]*:/i.test(href)) return { href }

  const url = new URL(href.replace(PAGES, '/'), `http://repo/${docPath}`)
  const path = decodeURIComponent(url.pathname).replace(/^\//, '')

  const deck = /^decks\/([\w-]+)(?:\/(?:index\.html)?)?$/.exec(path)?.[1]
  if (deck && deck !== 'index') {
    return data.industryBySlug.get(deck)?.has_deck
      ? { to: `/present/${deck}${url.searchParams.get('prep') === '1' ? '?prep=1' : ''}` }
      : { off: 'Deck not built yet' }
  }
  if (/^decks\/?(index\.html)?$/.test(path)) return { to: '/present' }
  if (/^map\//.test(path)) return { to: '/map' }
  const doc = data.docs.find((d) => d.path === path || d.path === `${path.replace(/\/$/, '')}/README.md`)
  if (doc) return { to: `/playbook/${doc.id}${url.hash}` }
  if (/^businesses\/(README\.md)?$/.test(path)) return { to: '/businesses' }
  if (/^prospects\/(README\.md)?$/.test(path)) return { to: '/priorities' }
  const stop = data.byFolder.get(/^businesses\/([^/]+)/.exec(path)?.[1] ?? '')
    ?? data.byId.get(/^prospects\/([A-Z]\d+)-/.exec(path)?.[1] ?? '')
  if (stop) return { to: `/businesses/${stop.stop_id}` }
  return { off: 'Only in the repository, not in this app' }
}
