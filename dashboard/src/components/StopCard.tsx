import { memo } from 'react'
import { useData } from '../lib/data'
import type { Status } from '../lib/entries'
import { sideLabel } from '../lib/format'
import type { Business } from '../lib/types'
import { Contacts, Findings, Owner } from './Contacts'
import { AuditNote } from './Detail'
import { Icon } from './Icon'
import { useLogVisit } from './LogVisit'
import { DeckButton, DirectionsButton, Flags, PriorityMark, StatusBadge, StopLink } from './ui'

/** The working card for the road: used on Live Hunt and Top Priorities. */
export const StopCard = memo(function StopCard({ b, status, full }: { b: Business; status?: Status; full?: boolean }) {
  const { enrichment } = useData()
  const logVisit = useLogVisit()
  return (
    <article className="card lazy space-y-3 p-4">
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <PriorityMark n={b.priority} />
          <span className="small font-semibold text-muted">{b.stop_id}, {sideLabel(b)}</span>
          {status && <StatusBadge status={status} />}
        </div>
        <h3 className="text-lg">
          <StopLink id={b.stop_id} className="tap underline decoration-edge decoration-1 underline-offset-4">{b.name}</StopLink>
        </h3>
        <p className="small text-muted">{b.industry_category}. {b.landmark_or_address}</p>
      </div>
      <div className="flex flex-wrap gap-2 empty:hidden"><Flags b={b} /></div>
      <p className="font-semibold">{b.entry_question}</p>
      {full && <AuditNote b={b} />}
      {full ? (
        <>
          {enrichment[b.stop_id] ? <Owner b={b} /> : null}
          <details>
            <summary className="link min-h-11 py-2.5">Contacts and findings</summary>
            <div className="space-y-4 pt-1"><Contacts b={b} /><Findings b={b} /></div>
          </details>
        </>
      ) : (
        enrichment[b.stop_id]?.owner.ask_for && <p className="small"><strong>Ask for:</strong> {enrichment[b.stop_id]?.owner.ask_for}</p>
      )}
      <div className="grid grid-cols-2 gap-2">
        <button className="btn btn-primary col-span-2" onClick={() => logVisit(b)}><Icon name="edit" />Log visit</button>
        <DirectionsButton b={b} />
        <DeckButton slug={b.category_slug} />
      </div>
    </article>
  )
})
