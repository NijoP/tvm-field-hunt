import { useEffect, useRef } from 'react'
import { useData, useText } from '../lib/data'
import { parsePhones, sideLabel, when } from '../lib/format'
import { useHunt } from '../lib/hunt'
import type { Business } from '../lib/types'
import { Link } from 'react-router'
import { Contacts, Findings, Owner } from './Contacts'
import { Icon } from './Icon'
import { useLogVisit } from './LogVisit'
import { Markdown } from './Markdown'
import { DeckButton, DirectionsButton, Failure, Flags, PriorityMark, StatusBadge } from './ui'

function Dossier({ b }: { b: Business }) {
  const { value, error, retry } = useText(`/data/dossiers/${b.folder}.md`)
  if (error) return <Failure message={error} retry={retry} />
  if (value === undefined) return <p role="status" className="text-muted">Loading dossier</p>
  return (
    <>
      <p className="small mb-3 text-muted">
        Ratings, review counts and revenue figures are left out here. The full text is in the repository.
      </p>
      <Markdown source={value} docPath={`businesses/${b.folder}/README.md`} />
    </>
  )
}

export function AuditNote({ b }: { b: Business }) {
  if (!b.audit_note) return null
  return (
    <p className="flex gap-2 rounded-lg bg-warn-bg p-3 text-warn">
      <Icon name="warn" /><span className="min-w-0"><strong>Note:</strong> {b.audit_note}</span>
    </p>
  )
}

export function Detail({ b, onClose }: { b: Business; onClose: () => void }) {
  const { tiers, enrichment, industryBySlug } = useData()
  const hunt = useHunt()
  const logVisit = useLogVisit()
  const heading = useRef<HTMLHeadingElement>(null)
  useEffect(() => heading.current?.focus({ preventScroll: true }), [b.stop_id])

  const visits = hunt.visits.filter((v) => v.stopId === b.stop_id)
  const status = hunt.statusOf(b.stop_id)
  const call = parsePhones(enrichment[b.stop_id]?.phone.value || b.phone)[0]
  const tier = tiers[b.starting_offer]

  return (
    <>
      <div className="flex items-start gap-2 border-b border-line py-2 pl-4 pr-2">
        <div className="min-w-0 flex-1 py-1">
          <p className="small font-semibold text-muted">
            {b.stop_id}, segment {b.segment}, {sideLabel(b)}
          </p>
          <h2 ref={heading} tabIndex={-1} id="detail-title">{b.name}</h2>
        </div>
        <button className="btn border-0" aria-label="Close details" onClick={onClose}><Icon name="close" /></button>
      </div>

      <div className="min-h-0 flex-1 space-y-6 overflow-y-auto overscroll-contain p-4">
        <div className="flex flex-wrap gap-2">
          <PriorityMark n={b.priority} />
          {status && <StatusBadge status={status} />}
          <Flags b={b} />
          {b.audit_note && <span className="badge badge-warn">Has audit note</span>}
        </div>

        <section className="rounded-xl bg-tint p-4">
          <h3 className="small text-accent">Ask first</h3>
          <p className="mt-1 text-xl font-semibold leading-snug">{b.entry_question}</p>
        </section>

        <AuditNote b={b} />

        <section className="space-y-2">
          <p className="flex gap-2"><Icon name="pin" /><span className="min-w-0">{b.landmark_or_address || 'No address recorded'}</span></p>
          <a className="link tap" href={b.google_maps} target="_blank" rel="noopener noreferrer">Open in Google Maps</a>
          <Owner b={b} />
          <p className="small text-muted">
            Opening on 25 Dec: {b.open_dec25} (unconfirmed). Owner presence unconfirmed. {b.christmas_friday_risk}.
          </p>
        </section>

        <section className="space-y-2">
          <h3>Contacts</h3>
          <Contacts b={b} />
        </section>

        <section className="space-y-3">
          <h3>What to pitch</h3>
          <dl className="grid gap-3">
            <div><dt className="small text-muted">Industry</dt><dd><Link className="link" to={`/playbook/industries/${b.category_slug}`} state={{ back: true }}>{b.industry_category}</Link></dd></div>
            <div><dt className="small text-muted">Universal link</dt><dd>{b.universal_link}</dd></div>
            <div><dt className="small text-muted">AI Factory product</dt><dd className="font-semibold">{b.ai_factory_product}</dd></div>
            <div>
              <dt className="small text-muted">Starting offer</dt>
              <dd>
                <strong>{b.starting_offer}{tier && `, ${tier.price}`}</strong>
                {tier && <span className="block">Monthly caps: {tier.caps}</span>}
                <Link className="link tap" to="/playbook/packages" state={{ back: true }}>Packages and prices</Link>
              </dd>
            </div>
            <div><dt className="small text-muted">Decision-maker (estimate)</dt><dd>{b.decision_maker_flag}</dd></div>
          </dl>
          {industryBySlug.get(b.category_slug)?.has_deck && <DeckButton slug={b.category_slug} label="Open pitch deck" className="btn-primary w-full" />}
        </section>

        {enrichment[b.stop_id] && (
          <section className="space-y-2">
            <h3>What we found</h3>
            <Findings b={b} />
          </section>
        )}

        <section className="space-y-2">
          <h3>Visits</h3>
          {hunt.locked ? (
            <p>Enter the PIN to see visits. <Link className="link tap" to="/hunt">Open the hunt log</Link></p>
          ) : visits.length === 0 ? (
            <p className="text-muted">Not visited yet.</p>
          ) : (
            <ul className="space-y-2">
              {visits.map((v) => (
                <li key={v.id} className="rounded-lg border border-line p-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <StatusBadge status={v.status} /><span className="small text-muted">{when(v.createdAt)}</span>
                    <button className="btn small" onClick={() => logVisit(b, v)}><Icon name="edit" size={16} />Edit</button>
                  </div>
                  {v.feedback.length > 0 && <p className="small mt-1">{v.feedback.join(', ')}</p>}
                  {v.note && <p className="mt-1 whitespace-pre-wrap">{v.note}</p>}
                </li>
              ))}
            </ul>
          )}
        </section>

        <section>
          <h3 className="mb-2">Dossier</h3>
          <Dossier b={b} />
        </section>
      </div>

      <div className="grid grid-cols-2 gap-2 border-t border-line bg-surface p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        <button className={`btn btn-primary ${call ? '' : 'col-span-2'}`} onClick={() => logVisit(b)}><Icon name="edit" />Log visit</button>
        {call && <a className="btn" href={`tel:${call.tel}`}><Icon name="phone" />Call</a>}
        <DirectionsButton b={b} />
        <DeckButton slug={b.category_slug} />
      </div>
    </>
  )
}
