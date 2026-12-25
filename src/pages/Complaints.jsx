import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import ComplaintItem from '../components/ComplaintItem'
import { useComplaints, STATUSES, CATEGORIES } from '../ComplaintContext'

export default function Complaints() {
  const { complaints } = useComplaints()
  const { state } = useLocation()
  const [sort, setSort] = useState('newest')
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('')
  const [category, setCategory] = useState('')

  const results = complaints.filter((c) =>
    `${c.title} ${c.name} ${c.id}`.toLowerCase().includes(search.toLowerCase()) &&
    (!status || c.status === status) &&
    (!category || c.category === category)
  )
  const rank = { High: 3, Medium: 2, Low: 1 }
  const sorted = [...results].sort((a, b) =>
    sort === 'priority' ? rank[b.priority] - rank[a.priority] : b.id - a.id
  )

  return (
    <>
      <h1>All complaints</h1>
      {state?.message && <p className="success">{state.message}</p>}
      <div className="filters">
        <select value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="newest">Newest first</option>
          <option value="priority">High priority first</option>
        </select>
        <input placeholder="Search title, name or number" value={search} onChange={(e) => setSearch(e.target.value)} />
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">All statuses</option>
          {STATUSES.map((s) => <option key={s}>{s}</option>)}
        </select>
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">All categories</option>
          {CATEGORIES.map((s) => <option key={s}>{s}</option>)}
        </select>
      </div>
      {results.length ? (
        <ul className="list">{sorted.map((c) => <ComplaintItem key={c.id} complaint={c} />)}</ul>
      ) : <p>No matching complaints. Change the search or filters.</p>}
    </>
  )
}
