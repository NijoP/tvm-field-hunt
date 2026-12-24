import { useEffect, useState } from 'react'
import { NavLink, Outlet, ScrollRestoration, useLocation, useNavigate } from 'react-router'
import { useDesktop, useOnline, useStored } from '../lib/hooks'
import { Icon, type IconName } from './Icon'
import { LogVisitProvider } from './LogVisit'
import { SyncBadge } from './SyncBadge'
import { Boundary, Sheet } from './ui'

type Item = { to: string; label: string; icon: IconName; file?: boolean }
const MAIN: Item[] = [
  { to: '/hunt', label: 'Hunt', icon: 'hunt' },
  { to: '/', label: 'Overview', icon: 'overview' },
  { to: '/businesses', label: 'Businesses', icon: 'shop' },
  { to: '/map', label: 'Map', icon: 'map' },
]
const REST: Item[] = [
  { to: '/priorities', label: 'Top priorities', icon: 'star' },
  { to: '/log', label: 'History and pipeline', icon: 'history' },
  { to: '/industries', label: 'Industries', icon: 'industry' },
  { to: '/present', label: 'Pitch decks', icon: 'deck' },
  { to: '/playbook', label: 'Playbook', icon: 'book' },
  // A standalone page outside the app, so it is a plain link.
  { to: '/brochure/index.html', label: 'My brochure', icon: 'person', file: true },
]

function ThemeButton() {
  const [theme, setTheme] = useStored('tvm-theme', 'light')
  useEffect(() => {
    document.documentElement.dataset.theme = theme === 'dark' ? 'dark' : 'light'
  }, [theme])
  const next = theme === 'dark' ? 'light' : 'dark'
  return (
    <button className="btn w-full" onClick={() => setTheme(next)}>
      <Icon name={next === 'dark' ? 'moon' : 'sun'} />Use {next} theme
    </button>
  )
}

function SideLink({ item, onClick }: { item: Item; onClick?: () => void }) {
  if (item.file) {
    return (
      <a href={item.to} target="_blank" rel="noopener" onClick={onClick}
        className="flex min-h-11 items-center gap-3 rounded-lg px-3 font-semibold hover:bg-tint">
        <Icon name={item.icon} />{item.label}
      </a>
    )
  }
  return (
    <NavLink to={item.to} end={item.to === '/'} onClick={onClick}
      className="flex min-h-11 items-center gap-3 rounded-lg px-3 font-semibold hover:bg-tint aria-[current=page]:bg-accent aria-[current=page]:text-on-accent">
      <Icon name={item.icon} />{item.label}
    </NavLink>
  )
}

export function Layout() {
  const desktop = useDesktop()
  const online = useOnline()
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const [more, setMore] = useState(false)
  const inRest = REST.some((i) => !i.file && pathname.startsWith(i.to))

  useEffect(() => setMore(false), [pathname])
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== '/' || e.ctrlKey || e.metaKey || e.altKey) return
      if ((e.target as Element).closest?.('input,textarea,select,[role=dialog]')) return
      e.preventDefault()
      if (!document.querySelector('[data-search]')) void navigate('/businesses')
      // The search box may need a few frames to appear after changing page.
      const focus = (tries: number) => {
        const box = document.querySelector<HTMLElement>('[data-search]')
        if (box) box.focus()
        else if (tries > 0) requestAnimationFrame(() => focus(tries - 1))
      }
      focus(60)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [navigate])

  return (
    <LogVisitProvider>
      <a href="#main" className="btn btn-primary fixed left-2 top-2 z-50 -translate-y-20 focus:translate-y-0">Skip to content</a>
      <div className="flex min-h-dvh flex-col lg:flex-row" style={{ '--bars': 'calc(7.25rem + env(safe-area-inset-bottom))' } as React.CSSProperties}>
        {desktop ? (
          <aside className="sticky top-0 flex h-dvh w-60 shrink-0 flex-col gap-4 overflow-y-auto border-r border-line bg-surface p-4">
            <p className="px-3 text-xl font-extrabold tracking-tight">Field hunt</p>
            <nav aria-label="Main" className="space-y-1">{[...MAIN, ...REST].map((i) => <SideLink key={i.to} item={i} />)}</nav>
            <div className="mt-auto space-y-2"><SyncBadge /><ThemeButton /></div>
          </aside>
        ) : (
          <header className="sticky top-0 z-30 flex h-13 items-center justify-between border-b border-line bg-surface px-4">
            <p className="text-lg font-extrabold tracking-tight">Field hunt</p><SyncBadge />
          </header>
        )}
        <main id="main" tabIndex={-1} className="min-w-0 flex-1 pb-[calc(4rem+env(safe-area-inset-bottom))] lg:pb-0">
          {!online && <p role="status" className="bg-warn-bg px-4 py-2 font-semibold text-warn">Offline. Showing data saved on this device.</p>}
          <Boundary key={pathname.split('/')[1]}><Outlet /></Boundary>
        </main>
        {!desktop && (
          <nav aria-label="Main" className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-5 border-t border-line bg-surface pb-[env(safe-area-inset-bottom)]">
            {MAIN.map((i) => (
              <NavLink key={i.to} to={i.to} end={i.to === '/'}
                className="flex h-16 flex-col items-center justify-center gap-1 text-xs font-semibold text-muted aria-[current=page]:bg-tint aria-[current=page]:text-accent">
                <Icon name={i.icon} size={24} />{i.label}
              </NavLink>
            ))}
            <button aria-expanded={more} onClick={() => setMore(true)}
              className={`flex h-16 flex-col items-center justify-center gap-1 text-xs font-semibold ${inRest ? 'bg-tint text-accent' : 'text-muted'}`}>
              <Icon name="more" size={24} />More
            </button>
          </nav>
        )}
      </div>
      {more && !desktop && (
        <Sheet title="More" onClose={() => setMore(false)}>
          <nav aria-label="More" className="space-y-1">{REST.map((i) => <SideLink key={i.to} item={i} onClick={() => setMore(false)} />)}</nav>
          <div className="mt-4"><ThemeButton /></div>
        </Sheet>
      )}
      <ScrollRestoration />
    </LogVisitProvider>
  )
}
