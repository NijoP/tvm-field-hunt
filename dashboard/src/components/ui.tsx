import { Component, useId, useRef, type ReactNode } from 'react'
import { Link, useLocation } from 'react-router'
import { useData } from '../lib/data'
import type { Status } from '../lib/entries'
import { directionsUrl, isChain } from '../lib/format'
import { useEscape, useModal, useTitle } from '../lib/hooks'
import type { Business } from '../lib/types'
import { Icon, type IconName } from './Icon'

export function Page({ title, intro, actions, children }: {
  title: string
  intro?: ReactNode
  actions?: ReactNode
  children: ReactNode
}) {
  useTitle(title)
  return (
    <div className="mx-auto w-full max-w-6xl space-y-5 px-4 py-5 lg:px-8 lg:py-8">
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <h1>{title}</h1>
          {intro && <p className="mt-1 max-w-2xl text-muted">{intro}</p>}
        </div>
        {actions}
      </header>
      {children}
    </div>
  )
}

export function Failure({ message, retry }: { message: string; retry?: () => void }) {
  return (
    <div role="alert" className="card space-y-3 p-4">
      <p className="flex gap-2 font-semibold"><Icon name="warn" /> Could not load this</p>
      <p>{message}</p>
      {retry && <button className="btn btn-primary" onClick={retry}>Try again</button>}
    </div>
  )
}

export class Boundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  override state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  override render() {
    if (!this.state.failed) return this.props.children
    return (
      <div className="mx-auto max-w-lg p-4 pt-16">
        <Failure
          message="This screen stopped working. Your saved visits are still on this device. Reload to continue."
          retry={() => location.reload()}
        />
      </div>
    )
  }
}

/** A sheet that slides up on a phone and a centred dialog on a laptop. */
export function Sheet({ title, onClose, children, footer }: {
  title: ReactNode
  onClose: () => void
  children: ReactNode
  footer?: ReactNode
}) {
  const ref = useRef<HTMLDivElement>(null)
  const id = useId()
  useEscape(onClose)
  useModal(ref, true)
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center lg:items-center lg:p-6">
      <div className="fade absolute inset-0 bg-black/55" onClick={onClose} />
      <div
        ref={ref} role="dialog" aria-modal="true" aria-labelledby={id} tabIndex={-1}
        className="sheet relative flex max-h-[92dvh] w-full max-w-xl flex-col rounded-t-2xl bg-surface lg:rounded-2xl"
      >
        <div className="flex items-center justify-between gap-3 border-b border-line py-2 pl-4 pr-2">
          <h2 id={id} className="min-w-0">{title}</h2>
          <button className="btn border-0" aria-label="Close" onClick={onClose}><Icon name="close" /></button>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-4">{children}</div>
        {footer && (
          <div className="border-t border-line p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">{footer}</div>
        )}
      </div>
    </div>
  )
}

export function Confirm({ title, children, action, onConfirm, onClose }: {
  title: string
  children: ReactNode
  action: string
  onConfirm: () => void
  onClose: () => void
}) {
  return (
    <Sheet
      title={title}
      onClose={onClose}
      footer={
        <div className="grid grid-cols-2 gap-2">
          <button className="btn" onClick={onClose}>Cancel</button>
          <button className="btn btn-bad" onClick={() => { onConfirm(); onClose() }}>{action}</button>
        </div>
      }
    >
      <div className="space-y-3">{children}</div>
    </Sheet>
  )
}

export function PriorityMark({ n }: { n: number }) {
  return (
    <span className={`badge ${n === 5 ? 'bg-accent! text-on-accent!' : n === 4 ? 'badge-accent' : ''}`}>
      <span className="sr-only">Priority {n}</span><span aria-hidden="true">P{n}</span>
    </span>
  )
}

const STATUS_LOOK: Record<Status, [string, IconName]> = {
  Contacted: ['badge', 'chat'],
  'Visited - No Owner': ['badge badge-warn', 'history'],
  Interested: ['badge badge-accent', 'star'],
  'Follow-Up': ['badge badge-warn', 'phone'],
  'Demo Booked': ['badge badge-accent', 'deck'],
  'Deal Agreed': ['badge badge-good', 'check'],
  'Not Interested': ['badge', 'close'],
  'Closed Shop': ['badge', 'lock'],
}
export function StatusBadge({ status }: { status: Status }) {
  const [look, icon] = STATUS_LOOK[status]
  return <span className={look}><Icon name={icon} size={14} />{status}</span>
}

/** Things to know before walking in. */
export function Flags({ b }: { b: Business }) {
  return (
    <>
      {b.risk === 'High' && <span className="badge badge-bad"><Icon name="warn" size={14} />High closure risk</span>}
      {isChain(b) && <span className="badge badge-warn">Chain or corporate</span>}
      {b.confidence === 'hypothesis' && <span className="badge badge-warn">Map data may be stale</span>}
      {b.lat === null && <span className="badge badge-warn">No pin: location approximate</span>}
    </>
  )
}

export function DirectionsButton({ b, className = '' }: { b: Business; className?: string }) {
  return (
    <a className={`btn ${className}`} href={directionsUrl(b)} target="_blank" rel="noopener noreferrer"
      aria-label={`${b.lat === null ? 'Search on Google Maps for' : 'Directions to'} ${b.name}`}>
      <Icon name="route" />{b.lat === null ? 'Find' : 'Directions'}
    </a>
  )
}

export function DeckButton({ slug, label = 'Pitch deck', className = '' }: { slug: string; label?: string; className?: string }) {
  const { industryBySlug } = useData()
  if (!industryBySlug.get(slug)?.has_deck) return <span className={`btn btn-off ${className}`}>Deck not built yet</span>
  return <Link className={`btn ${className}`} to={`/present/${slug}`} state={{ back: true }}><Icon name="deck" />{label}</Link>
}

/** Opens a stop's details. "Back" and "Close" return to the page it was opened from. */
export function StopLink({ id, className, children }: { id: string; className?: string; children: ReactNode }) {
  const { pathname, search } = useLocation()
  const inList = pathname.startsWith('/businesses')
  return (
    <Link
      id={`stop-${id}`} className={className} preventScrollReset={inList} replace={/^\/businesses\/./.test(pathname)}
      to={{ pathname: `/businesses/${id}`, search: inList ? search : '' }} state={inList ? null : { back: true }}
    >
      {children}
    </Link>
  )
}

export function Segmented<T extends string>({ label, value, options, onChange }: {
  label: string
  value: T
  options: { value: T; label: string; icon?: IconName }[]
  onChange: (v: T) => void
}) {
  return (
    <div role="group" aria-label={label} className="flex rounded-lg border-[1.5px] border-edge bg-surface p-0.5">
      {options.map((o) => (
        <button
          key={o.value} aria-pressed={value === o.value} onClick={() => onChange(o.value)}
          className="flex min-h-11 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-md px-3 text-[0.9375rem] font-semibold leading-tight aria-pressed:bg-accent aria-pressed:text-on-accent"
        >
          {o.icon && <Icon name={o.icon} />}{o.label}
        </button>
      ))}
    </div>
  )
}
