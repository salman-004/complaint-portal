import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useComplaints, CATEGORIES } from '../ComplaintContext'

const empty = { name: '', title: '', category: 'Internet', priority: 'Medium', description: '' }

export default function NewComplaint() {
  const { addComplaint } = useComplaints()
  const [form, setForm] = useState(empty)
  const [message, setMessage] = useState('')
  const navigate = useNavigate()

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })
  const handleSubmit = (e) => {
    e.preventDefault()
    const { name, title, description } = form
    if (![name, title, description].every((v) => v.trim())) {
      return setMessage('Fill in your name, title and description.')
    }
    addComplaint(form)
    navigate('/complaints', { state: { message: 'Complaint submitted.' } })
  }

  return (
    <>
      <h1>New complaint</h1>
      <form onSubmit={handleSubmit}>
        <label>Your name<input name="name" value={form.name} onChange={handleChange} /></label>
        <label>Title<input name="title" value={form.title} onChange={handleChange} /></label>
        <label>Category
          <select name="category" value={form.category} onChange={handleChange}>
            {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </label>
        <label>Priority
          <select name="priority" value={form.priority} onChange={handleChange}>
            <option>Low</option><option>Medium</option><option>High</option>
          </select>
        </label>
        <label>Description<textarea name="description" rows="4" value={form.description} onChange={handleChange} /></label>
        {message && <p className="error">{message}</p>}
        <button>Submit complaint</button>
      </form>
    </>
  )
}
