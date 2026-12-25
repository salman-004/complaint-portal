import { Link } from 'react-router-dom'
import ComplaintItem from '../components/ComplaintItem'
import { useComplaints, STATUSES, CATEGORIES } from '../ComplaintContext'

export default function Dashboard() {
  const { complaints } = useComplaints()
  const counts = STATUSES.map((status) => ({
    status,
    count: complaints.filter((c) => c.status === status).length,
  }))
  const total = complaints.length
  const resolved = complaints.filter((c) => c.status === 'Resolved').length
  const rate = total ? Math.round((resolved / total) * 100) : 0

  return (
    <>
      <div className="top">
        <h1>Dashboard</h1>
        <Link to="/new" className="button">File a complaint</Link>
      </div>
      <div className="stats">
        {[{ status: 'Total', count: total }, ...counts].map(({ status, count }) => (
          <div key={status} className={`stat ${status.replace(' ', '-')}-card`}>
            <b>{count}</b>{status}
          </div>
        ))}
      </div>
      <section className="overview">
        <h2>{rate}% of complaints resolved</h2>
        <progress value={rate} max="100" />
        <h2>By category</h2>
        <div className="legend">
          {CATEGORIES.map((category) => (
            <p key={category}><b>{complaints.filter((c) => c.category === category).length}</b>{category}</p>
          ))}
        </div>
      </section>
      <h2>Recent complaints</h2>
      {complaints.length === 0 ? <p>No complaints yet. File the first one.</p> : (
        <ul className="list">
          {complaints.slice(0, 4).map((c) => <ComplaintItem key={c.id} complaint={c} />)}
        </ul>
      )}
    </>
  )
}
