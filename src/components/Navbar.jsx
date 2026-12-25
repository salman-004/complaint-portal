import { NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'Dashboard' },
  { to: '/complaints', label: 'Complaints' },
  { to: '/new', label: 'New complaint' },
]

export default function Navbar() {
  return (
    <header>
      <strong>Complaint Portal</strong>
      <nav>
        {links.map(({ to, label }) => (
          <NavLink key={to} to={to} end={to === '/'}>{label}</NavLink>
        ))}
      </nav>
    </header>
  )
}
