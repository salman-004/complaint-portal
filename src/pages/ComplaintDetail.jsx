import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import StatusBadge from '../components/StatusBadge'
import { useComplaints, STATUSES } from '../ComplaintContext'

export default function ComplaintDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { complaints, staff, loading, error, updateComplaint, deleteComplaint } = useComplaints()
  const complaint = complaints.find((c) => c.id === Number(id))
  const [edit, setEdit] = useState({ status: complaint?.status, staff: complaint?.staff })
  const [saved, setSaved] = useState(false)

  const change = (changes) => {
    setEdit({ ...edit, ...changes })
    setSaved(false)
  }
  const handleSubmit = (e) => {
    e.preventDefault()
    updateComplaint(complaint.id, edit)
    setSaved(true)
  }

  if (!complaint) return <p>Complaint not found.</p>
  const { title, name, category, priority, description, status, date } = complaint

  const remove = () => {
    if (window.confirm('Delete this complaint?')) {
      deleteComplaint(complaint.id)
      navigate('/complaints')
    }
  }

  return (
    <>
      <h1>#{complaint.id} {title}</h1>
      <StatusBadge status={status} />
      <p className="meta">Filed by {name} on {date}. Category: {category}. Priority: {priority}.</p>
      <p>{description}</p>
      <form onSubmit={handleSubmit}>
        <label>Status
          <select value={edit.status} onChange={(e) => change({ status: e.target.value })}>
            {STATUSES.map((s) => <option key={s}>{s}</option>)}
          </select>
        </label>
        {loading ? <p>Loading staff…</p> : error ? <p className="error">{error}</p> : (
          <label>Assigned to
            <select value={edit.staff} onChange={(e) => change({ staff: e.target.value })}>
              <option value="">Not assigned</option>
              {staff.map(({ id, name }) => <option key={id}>{name}</option>)}
            </select>
          </label>
        )}
        <button>Submit changes</button>
        {saved && <p className="success">Changes saved.</p>}
        <button type="button" className="danger" onClick={remove}>Delete complaint</button>
      </form>
    </>
  )
}
