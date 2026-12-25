import { createContext, useContext, useEffect, useState } from 'react'

const ComplaintContext = createContext()
export const useComplaints = () => useContext(ComplaintContext)
export const STATUSES = ['Pending', 'In Progress', 'Resolved']
export const CATEGORIES = ['Internet', 'Electricity', 'Classroom', 'Hostel', 'Other']

// Demo API users are shown with local staff names
const STAFF_NAMES = ['Ahmed Khan', 'Ayesha Malik', 'Bilal Hussain', 'Fatima Noor', 'Usman Tariq', 'Hina Shah', 'Hamza Iqbal', 'Sadia Aslam', 'Imran Qureshi', 'Zainab Ali']

const sample = [
  { id: 101, name: 'Ali Raza', title: 'Wi-Fi not working in Lab 2', category: 'Internet', priority: 'High', description: 'No connection since Monday.', status: 'Pending', staff: '', date: '2026-12-21' },
  { id: 102, name: 'Sana Khan', title: 'Broken fan in Room 14', category: 'Classroom', priority: 'Low', description: 'The ceiling fan does not turn on.', status: 'Resolved', staff: '', date: '2026-12-18' },
]

export function ComplaintProvider({ children }) {
  const [complaints, setComplaints] = useState(
    () => JSON.parse(localStorage.getItem('complaints')) || sample
  )
  const [staff, setStaff] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    localStorage.setItem('complaints', JSON.stringify(complaints))
  }, [complaints])

  useEffect(() => {
    const loadStaff = async () => {
      try {
        const res = await fetch('https://jsonplaceholder.typicode.com/users')
        if (!res.ok) throw new Error()
        const users = await res.json()
        setStaff(users.map((user, i) => ({ ...user, name: STAFF_NAMES[i % STAFF_NAMES.length] })))
      } catch {
        setError('Could not load staff list. Refresh to try again.')
      } finally {
        setLoading(false)
      }
    }
    loadStaff()
  }, [])

  const addComplaint = (data) => {
    const id = Math.max(100, ...complaints.map((c) => c.id)) + 1
    const date = new Date().toISOString().slice(0, 10)
    setComplaints([{ ...data, id, date, status: 'Pending', staff: '' }, ...complaints])
  }
  const updateComplaint = (id, changes) =>
    setComplaints(complaints.map((c) => (c.id === id ? { ...c, ...changes } : c)))
  const deleteComplaint = (id) => setComplaints(complaints.filter((c) => c.id !== id))

  const value = { complaints, staff, loading, error, addComplaint, updateComplaint, deleteComplaint }
  return <ComplaintContext.Provider value={value}>{children}</ComplaintContext.Provider>
}
