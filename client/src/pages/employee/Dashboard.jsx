import { useAuth } from '../../context/AuthContext.jsx'

function StatCard({ title, colorClass }) {
  return (
    <div className="rounded-xl bg-white p-6 shadow">
      <p className="text-sm text-slate-500">{title}</p>
      <p className={`mt-2 text-3xl font-bold ${colorClass}`}>-</p>
    </div>
  )
}

export default function Dashboard() {
  const { user } = useAuth()

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-800">Welcome, {user?.name}</h1>
      <p className="mb-6 text-slate-500">
        {user?.department}
        {user?.designation ? ` · ${user.designation}` : ''}
      </p>

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard title="Pending Leaves" colorClass="text-amber-600" />
        <StatCard title="Approved Leaves" colorClass="text-green-600" />
        <StatCard title="Rejected Leaves" colorClass="text-red-600" />
      </div>

      <p className="mt-4 text-sm text-slate-500">Leave counts will be connected when leave requests are available.</p>
    </div>
  )
}
