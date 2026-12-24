import { Link } from 'react-router'
import { syncLabel, useHunt } from '../lib/hunt'
import { Icon } from './Icon'

export function SyncBadge() {
  const hunt = useHunt()
  const label = syncLabel(hunt)
  const look = label === 'Synced' ? 'badge-good' : label === 'Checking' ? '' : 'badge-warn'
  return (
    <Link to="/log" className="tap" title={hunt.problem ?? undefined}>
      <span role="status" className={`badge ${look}`}>
        <Icon name={hunt.mode === 'out' ? 'lock' : label === 'Synced' ? 'check' : 'cloud'} size={14} />{label}
      </span>
    </Link>
  )
}
