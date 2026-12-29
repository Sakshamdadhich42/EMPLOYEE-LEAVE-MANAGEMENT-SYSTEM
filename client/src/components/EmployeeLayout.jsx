import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

const linkClass = ({ isActive }) =>
  `rounded-lg px-3 py-2 text-sm font-medium transition ${
    isActive ? 'bg-indigo-100 text-indigo-700' : 'text-slate-600 hover:bg-slate-100'
  }`

export default function EmployeeLayout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <div className="min-h-screen bg-slate-100">
      <nav className="flex flex-wrap items-center justify-between gap-4 bg-white px-6 py-4 shadow">
        <span className="text-lg font-bold text-indigo-700">Leave Management</span>

        <div className="flex items-center gap-2">
          <NavLink to="/employee/dashboard" className={linkClass}>Dashboard</NavLink>
          <NavLink to="/employee/profile" className={linkClass}>Profile</NavLink>
          <NavLink to="/employee/apply-leave" className={linkClass}>Apply Leave</NavLink>
          <NavLink to="/employee/leaves" className={linkClass}>Leave History</NavLink>
        </div>

        <div className="flex items-center gap-4">
          <span className="text-sm text-slate-600">{user?.name}</span>
          <button
            onClick={handleLogout}
            className="rounded-lg bg-red-500 px-3 py-2 text-sm font-medium text-white hover:bg-red-600"
            type="button"
          >
            Logout
          </button>
        </div>
      </nav>

      <main className="mx-auto max-w-5xl p-6">
        <Outlet />
      </main>
    </div>
  )
}
