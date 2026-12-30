import { useEffect, useState } from 'react'
import { apiRequest } from '../../services/api.js'
import { useAuth } from '../../context/AuthContext.jsx'

function StatCard({ title, value, colorClass }) {
  return (
    <div className="rounded-xl bg-white p-6 shadow">
      <p className="text-sm text-slate-500">{title}</p>
      <p className={`mt-2 text-3xl font-bold ${colorClass}`}>{value}</p>
    </div>
  )
}

export default function AdminDashboard() {
  const { token, user } = useAuth()
  const [stats, setStats] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    apiRequest('/admin/dashboard', { token })
      .then((res) => setStats(res.data))
      .catch((err) => setError(err.message))
  }, [token])

  if (error) {
    return <p className="rounded bg-red-100 p-4 text-red-700">{error}</p>
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-800">Welcome, {user?.name}</h1>
      <p className="mb-6 text-slate-500">Company ki leave requests ka overview.</p>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <StatCard title="Total Employees" value={stats?.totalEmployees ?? '-'} colorClass="text-indigo-600" />
        <StatCard title="Pending" value={stats?.leaves.pending ?? '-'} colorClass="text-amber-600" />
        <StatCard title="Approved" value={stats?.leaves.approved ?? '-'} colorClass="text-green-600" />
        <StatCard title="Rejected" value={stats?.leaves.rejected ?? '-'} colorClass="text-red-600" />
        <StatCard title="Cancelled" value={stats?.leaves.cancelled ?? '-'} colorClass="text-slate-500" />
      </div>
    </div>
  )
}
