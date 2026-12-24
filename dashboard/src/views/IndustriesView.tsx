import { Link } from 'react-router'
import { Icon } from '../components/Icon'
import { DeckButton, Page, StopLink } from '../components/ui'
import { useData } from '../lib/data'

export function IndustriesView() {
  const { industries } = useData()
  return (
    <Page title="Industries" intro={`${industries.length} trades on the route, each with its own question, product and deck.`}>
      <ul className="grid gap-4 [grid-template-columns:repeat(auto-fill,minmax(min(100%,22rem),1fr))]">
        {industries.map((i) => (
          <li key={i.slug} className="card flex flex-col gap-3 p-4">
            <div>
              <h2>{i.label}</h2>
              <p className="text-muted">{i.count} businesses, {i.top_count} at priority 4 or 5</p>
            </div>
            <p className="rounded-lg bg-tint p-3 font-semibold">{i.entry_question}</p>
            <div><p className="small text-muted">Universal link</p><p>{i.universal_link}</p></div>
            <div><p className="small text-muted">AI Factory product</p><p className="font-semibold">{i.ai_factory_product}</p></div>
            {i.sample_stops.length > 0 && (
              <div>
                <p className="small text-muted">Top stops</p>
                {i.sample_stops.map((s) => <StopLink key={s.stop_id} id={s.stop_id} className="link tap mr-4">{s.name}</StopLink>)}
              </div>
            )}
            <div className="mt-auto grid grid-cols-2 gap-2">
              <Link className="btn" to={`/businesses?industry=${i.slug}`}><Icon name="filter" />See all {i.count}</Link>
              <DeckButton slug={i.slug} className="btn-primary" />
              {i.has_brief && <Link className="btn col-span-2" to={`/playbook/industries/${i.slug}`}><Icon name="book" />Industry brief</Link>}
            </div>
          </li>
        ))}
      </ul>
    </Page>
  )
}
