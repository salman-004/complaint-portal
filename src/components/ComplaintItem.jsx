import { Link } from 'react-router-dom'
import StatusBadge from './StatusBadge'

export default function ComplaintItem({ complaint }) {
  const { id, title, name, category, priority, status } = complaint
  return (
    <li>
      <Link to={`/complaints/${id}`} className="row">
        <span className="ticket">#{id}</span>
        <span>
          <b>{title}</b>
          <small>{name}, {category}, {priority} priority</small>
        </span>
        <StatusBadge status={status} />
      </Link>
    </li>
  )
}
