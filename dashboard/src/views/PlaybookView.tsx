import { Link, useNavigate, useParams } from 'react-router'
import { Markdown } from '../components/Markdown'
import { Failure, Page } from '../components/ui'
import { useData, useText } from '../lib/data'
import { groupBy } from '../lib/format'
import type { DocMeta } from '../lib/types'

function Document({ doc }: { doc: DocMeta }) {
  const { value, error, retry } = useText(`/data/docs/${doc.path}`)
  if (error) return <Failure message={error} retry={retry} />
  if (value === undefined) return <p role="status" className="text-muted">Loading document</p>
  return <Markdown source={value} docPath={doc.path} />
}

export function PlaybookView() {
  const { docs } = useData()
  const navigate = useNavigate()
  const id = useParams()['*'] || docs[0]?.id
  const doc = docs.find((d) => d.id === id)
  const groups = groupBy(docs, (d) => d.group)
  return (
    <Page title="Playbook">
      <label className="block lg:hidden">
        <span className="label">Document</span>
        <select className="field" value={doc?.id ?? ''} onChange={(e) => void navigate(`/playbook/${e.target.value}`)}>
          {!doc && <option value="">Choose a document</option>}
          {groups.map(([group, list]) => (
            <optgroup key={group} label={group}>{list.map((d) => <option key={d.id} value={d.id}>{d.title}</option>)}</optgroup>
          ))}
        </select>
      </label>
      <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[16rem_minmax(0,1fr)] lg:items-start">
        <nav aria-label="Documents" className="hidden space-y-4 lg:block">
          {groups.map(([group, list]) => (
            <div key={group}>
              <h2 className="small px-3 text-muted">{group}</h2>
              {list.map((d) => (
                <Link key={d.id} to={`/playbook/${d.id}`} aria-current={d === doc ? 'page' : undefined}
                  className="flex min-h-11 items-center rounded-lg px-3 py-1.5 leading-tight hover:bg-tint aria-[current]:bg-tint aria-[current]:font-bold">
                  {d.title}
                </Link>
              ))}
            </div>
          ))}
        </nav>
        <article className="card min-w-0 p-4 lg:p-8">
          {doc ? <Document key={doc.id} doc={doc} /> : <p>There is no document at this address. Choose one from the list.</p>}
        </article>
      </div>
    </Page>
  )
}
