import { useEffect, useRef } from 'react'
import { useLocation, useNavigate, useParams, useSearchParams } from 'react-router'
import { Icon } from '../components/Icon'
import { DeckButton, Page } from '../components/ui'
import { useData } from '../lib/data'
import { useTitle } from '../lib/hooks'

export function DecksView() {
  const { industries } = useData()
  const built = industries.filter((i) => i.has_deck).length
  return (
    <Page title="Pitch decks" intro={`${built} of ${industries.length} decks are built. They open in client mode, without the internal slide.`}>
      <ul className="grid gap-3 [grid-template-columns:repeat(auto-fill,minmax(min(100%,19rem),1fr))]">
        {industries.map((i) => (
          <li key={i.slug} className="card flex flex-col gap-3 p-4">
            <div><h2>{i.ai_factory_product}</h2><p className="text-muted">{i.label}</p></div>
            <DeckButton slug={i.slug} label="Open deck" className="btn-primary mt-auto" />
          </li>
        ))}
      </ul>
    </Page>
  )
}

export function PresentView() {
  const { slug = '' } = useParams()
  const { industries, industryBySlug } = useData()
  const [params] = useSearchParams()
  const { state } = useLocation()
  const navigate = useNavigate()
  const frame = useRef<HTMLIFrameElement>(null)
  const slide = useRef('')
  const industry = industryBySlug.get(slug)
  const prep = params.get('prep') === '1'
  useTitle(industry ? `${industry.label} deck` : 'Deck')
  const file = `/decks/${slug}/index.html${prep ? '?prep=1' : ''}`

  // Switching mode keeps the current slide; switching deck starts from the first.
  const src = file + slide.current
  useEffect(() => {
    slide.current = ''
  }, [src])
  function toggle() {
    try {
      slide.current = frame.current?.contentWindow?.location.hash ?? ''
    } catch {
      slide.current = ''
    }
    void navigate({ pathname: `/present/${slug}`, search: prep ? '' : '?prep=1' }, { replace: true, state })
  }
  return (
    <div className="flex h-dvh flex-col bg-bg">
      <header className="flex items-center gap-2 border-b border-line bg-surface p-1.5 pt-[max(0.375rem,env(safe-area-inset-top))]">
        <button className="btn border-0" aria-label="Back to dashboard"
          onClick={() => void ((state as { back?: boolean } | null)?.back ? navigate(-1) : navigate('/present'))}>
          <Icon name="back" /><span className="hidden sm:inline">Back to dashboard</span>
        </button>
        <label className="min-w-0 flex-1 sm:max-w-sm">
          <span className="sr-only">Industry deck</span>
          <select className="field truncate" value={industry ? slug : ''}
            onChange={(e) => void navigate({ pathname: `/present/${e.target.value}`, search: prep ? '?prep=1' : '' }, { replace: true, state })}>
            {!industry && <option value="">Choose a deck</option>}
            {industries.map((i) => <option key={i.slug} value={i.slug} disabled={!i.has_deck}>{i.label}{i.has_deck ? '' : ' (not built yet)'}</option>)}
          </select>
        </label>
        <span className="hidden flex-1 sm:block" />
        <button className="btn" role="switch" aria-checked={prep} aria-label="Prep mode" title="Prep mode shows the internal leads slide" onClick={toggle}>
          {prep ? 'Prep' : 'Client'}
        </button>
        {industry?.has_deck && (
          <a className="btn border-0" href={file} target="_blank" rel="noopener noreferrer" aria-label="Open standalone">
            <Icon name="external" /><span className="hidden sm:inline">Open standalone</span>
          </a>
        )}
      </header>
      {industry?.has_deck ? (
        // A new key replaces the frame, so switching decks adds nothing to the browser's history.
        <iframe key={file} ref={frame} src={src} title={`${industry.label} pitch deck`} allow="fullscreen" className="min-h-0 w-full flex-1 border-0"
          onLoad={(e) => e.currentTarget.contentWindow?.focus()} />
      ) : (
        <div className="p-8 text-center"><h1>Deck not built yet</h1><p className="mt-2 text-muted">Choose another industry above.</p></div>
      )}
    </div>
  )
}
