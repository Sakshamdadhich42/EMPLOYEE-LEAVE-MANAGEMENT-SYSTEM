import { useAuth } from '../../context/AuthContext.jsx'
import { apiRequest } from '../../services/api.js'
import { useEffect, useState } from 'react'

function StatCard({ title, value, colorClass }) {
  return (
    <div className="rounded-xl bg-white p-6 shadow">
      <p className="text-sm text-slate-500">{title}</p>
      <p className={`mt-2 text-3xl font-bold ${colorClass}`}>{value}</p>
    </div>
  )
}

export default function Dashboard() {
  const { user, token } = useAuth()
  const [counts, setCounts] = useState({ pending: '-', approved: '-', rejected: '-' })
  const [error, setError] = useState('')

  useEffect(() => {
    let cancelled = false
    setError('')

    apiRequest('/leaves/my', { token })
      .then((response) => {
        if (cancelled) return

        const totals = { pending: 0, approved: 0, rejected: 0 }
        response.data.forEach((leave) => {
          if (totals[leave.status] !== undefined) {
            totals[leave.status] += 1
          }
        })
        setCounts(totals)
      })
      .catch((requestError) => {
        if (!cancelled) {
          setError(requestError instanceof Error ? requestError.message : 'Unable to load leave counts')
        }
      })

    return () => {
      cancelled = true
    }
  }, [token])

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-800">Welcome, {user?.name}</h1>
      <p className="mb-6 text-slate-500">
        {user?.department}
        {user?.designation ? ` · ${user.designation}` : ''}
      </p>

      {error && (
        <p className="mb-4 rounded bg-red-100 p-3 text-sm text-red-700" role="alert">
          {error}
        </p>
      )}

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard title="Pending Leaves" value={counts.pending} colorClass="text-amber-600" />
        <StatCard title="Approved Leaves" value={counts.approved} colorClass="text-green-600" />
        <StatCard title="Rejected Leaves" value={counts.rejected} colorClass="text-red-600" />
      </div>
    </div>
  )
}
