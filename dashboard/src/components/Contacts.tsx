import { useData } from '../lib/data'
import { instagramUrl, parsePhones, safeUrl } from '../lib/format'
import type { Business, Contact } from '../lib/types'
import { Icon, type IconName } from './Icon'

function SourceBadge({ status }: { status: string }) {
  const look = status === 'Verified' ? 'badge badge-good' : status === 'Listed, not verified' ? 'badge badge-warn' : 'badge'
  return <span className={look}>{status}</span>
}

type LinkOut = { text: string; href: string }

function Row({ icon, label, links, value, status }: {
  icon: IconName
  label: string
  links: LinkOut[]
  value: string | null
  status: string
}) {
  return (
    <li className="border-t border-line py-2 first:border-t-0">
      <span className="flex flex-wrap items-center gap-2">
        <Icon name={icon} size={18} /><span className="text-muted">{label}</span><SourceBadge status={status} />
      </span>
      {links.map((l) => (
        <a key={l.href} className="link tap mr-5" href={l.href}
          {...(l.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
          {l.text}
        </a>
      ))}
      {!links.length && value && <span className="block pt-1">{value}</span>}
    </li>
  )
}

const webText = (url: string) => new URL(url).hostname.replace(/^www\./, '')

export function Contacts({ b }: { b: Business }) {
  const { enrichment } = useData()
  const e = enrichment[b.stop_id]
  const listed = (value: string): Contact => ({ value: value || null, status: 'Listed, not verified', source: null })
  // Where enrichment found nothing, the original listing may still hold a number or a site.
  const phone = e?.phone.value || !b.phone ? e?.phone : listed(b.phone)
  const website = e?.website.value || !b.website ? e?.website : listed(b.website)

  const web = (c: Contact, url: string | null, text?: string): LinkOut[] =>
    c.value && url ? [{ text: text ?? webText(url), href: url }] : []
  const rows = [
    phone && {
      icon: 'phone' as const, label: 'Phone', c: phone,
      links: parsePhones(phone.value).map((p) => ({ text: p.text, href: `tel:${p.tel}` })),
    },
    e && {
      icon: 'chat' as const, label: 'WhatsApp', c: e.whatsapp,
      links: /^https:/i.test(e.whatsapp.value ?? '')
        ? web(e.whatsapp, safeUrl(e.whatsapp.value), 'Open chat')
        : parsePhones(e.whatsapp.value).map((p) => ({
            text: p.text, href: `https://wa.me/${p.wa ?? p.tel.replace(/\D/g, '')}`,
          })),
    },
    e && {
      icon: 'mail' as const, label: 'Email', c: e.email,
      links: (e.email.value?.match(/[^\s;,<>()]+@[^\s;,<>()]+\.[a-z]+/gi) ?? []).map((m) => ({ text: m, href: `mailto:${m}` })),
    },
    website && { icon: 'globe' as const, label: 'Website', c: website, links: web(website, safeUrl(website.value)) },
    e && {
      icon: 'camera' as const, label: 'Instagram', c: e.instagram,
      links: web(e.instagram, e.instagram.value ? instagramUrl(e.instagram.value) : null, 'Open profile'),
    },
  ].filter((r) => !!r)

  return (
    <div className="space-y-2">
      {rows.length > 0 && (
        <ul>
          {rows.map((r) => (
            <Row key={r.label} icon={r.icon} label={r.label} links={r.links} value={r.c.value} status={r.c.status} />
          ))}
        </ul>
      )}
      {!e && <p><span className="badge">Not enriched yet</span></p>}
    </div>
  )
}

export function Owner({ b }: { b: Business }) {
  const e = useData().enrichment[b.stop_id]
  if (!e) return null
  const { name, role, status, ask_for } = e.owner
  return (
    <div className="space-y-1">
      <p className="flex flex-wrap items-center gap-2">
        <Icon name="person" size={18} />
        <strong>Owner:</strong>
        {name ? <span>{name}{role && `, ${role}`}</span> : null}
        <SourceBadge status={name ? status : status === 'Not verified' ? status : 'Not publicly listed'} />
      </p>
      {ask_for && <p><strong>Ask for:</strong> {ask_for}</p>}
    </div>
  )
}

export function Findings({ b }: { b: Business }) {
  const e = useData().enrichment[b.stop_id]
  if (!e) return null
  const facts: [string, string | null][] = [
    ['Trading status', e.trading_status],
    ['Current offering', e.current_offering],
    ['Digital footprint', e.digital_footprint],
  ]
  return (
    <div className="space-y-3">
      {facts.map(([label, value]) => value && <p key={label}><strong className="block">{label}</strong>{value}</p>)}
      {e.limitations.length > 0 && (
        <div>
          <strong>Limitations</strong>
          <ul className="mt-1 space-y-2">
            {e.limitations.map((l) => (
              <li key={l.text}>
                <span className={`badge mr-2 ${l.basis === 'observed' ? 'badge-accent' : ''}`}>
                  {l.basis === 'observed' ? 'Observed' : 'Hypothesis'}
                </span>
                {l.text}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
