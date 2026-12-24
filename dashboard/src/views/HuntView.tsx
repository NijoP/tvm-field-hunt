import { useMemo } from 'react'
import { useLogVisit } from '../components/LogVisit'
import { Hud } from '../components/Hud'
import { Icon } from '../components/Icon'
import { PinGate } from '../components/PinGate'
import { StopCard } from '../components/StopCard'
import { Page, Segmented, StatusBadge, StopLink } from '../components/ui'
import { useData } from '../lib/data'
import { byPriority, byRoute, isTop } from '../lib/format'
import { useGrowing, useStored } from '../lib/hooks'
import { useHunt } from '../lib/hunt'

export function HuntView() {
  const { businesses } = useData()
  const hunt = useHunt()
  const logVisit = useLogVisit()
  const [order, setOrder] = useStored('tvm-hunt-order', 'top')
  const queue = useMemo(
    () => (order === 'route' ? [...businesses].sort(byRoute) : businesses.filter(isTop).sort(byPriority)),
    [businesses, order],
  )
  const { limit, marker } = useGrowing(queue.length, order)
  const left = queue.filter((b) => !hunt.latest.has(b.stop_id)).length
  return (
    <Page title="Live hunt">
      <PinGate>
        <div className="grid gap-5 grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start">
          <div className="lg:sticky lg:top-6 lg:order-2"><Hud /></div>
          <div className="min-w-0 space-y-4">
            <Segmented
              label="Queue order" value={order} onChange={setOrder}
              options={[{ value: 'top', label: 'Top priorities' }, { value: 'route', label: 'Riding order' }]}
            />
            <p className="text-muted">
              {left} of {queue.length} stops left, starting at PMG Junction.
              {order === 'route' ? ' Segment A to D, in the order you ride.' : ' Priority 5 first, then 4.'}
            </p>
            <ol className="space-y-3">
              {queue.slice(0, limit).map((b) => {
                const status = hunt.statusOf(b.stop_id)
                return (
                  <li key={b.stop_id}>
                    {status ? (
                      <div className="card flex items-center gap-2 py-1 pl-4 pr-1">
                        <div className="min-w-0 flex-1 py-1">
                          <StopLink id={b.stop_id} className="block truncate py-1 font-semibold">{b.stop_id} {b.name}</StopLink>
                          <StatusBadge status={status} />
                        </div>
                        <button className="btn border-0" onClick={() => logVisit(b)} aria-label={`Log another visit to ${b.name}`}><Icon name="edit" /></button>
                      </div>
                    ) : <StopCard b={b} />}
                  </li>
                )
              })}
            </ol>
            {marker && <div ref={marker} className="h-px" />}
          </div>
        </div>
      </PinGate>
    </Page>
  )
}
