import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import StatusBadge from '../../components/StatusBadge.jsx'
import { apiRequest } from '../../services/api.js'
import { useAuth } from '../../context/AuthContext.jsx'
import { LEAVE_TYPE_LABELS, formatLeaveDate } from '../../utils/leaveStatus.js'

function SummaryCard({ title, value, colorClass }) {
  return (
    <div className="rounded-xl bg-white p-4 shadow">
      <p className="text-xs text-slate-500">{title}</p>
      <p className={`mt-1 text-2xl font-bold ${colorClass}`}>{value}</p>
    </div>
  )
}

export default function EmployeeDetails() {
  const { id } = useParams()
  const { token } = useAuth()
  const [data, setData] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    apiRequest(`/admin/employees/${id}`, { token })
      .then((res) => setData(res.data))
      .catch((err) => setError(err.message))
  }, [id, token])

  if (error) {
    return (
      <div>
        <p className="mb-4 rounded bg-red-100 p-3 text-red-700">{error}</p>
        <Link to="/admin/leaves" className="text-indigo-600 hover:underline">Back to all leaves</Link>
      </div>
    )
  }

  if (!data) return <p className="text-slate-500">Loading employee details...</p>

  const { employee, summary, leaves } = data
  const profileFields = [
    ['Name', employee.name],
    ['Email', employee.email],
    ['Department', employee.department],
    ['Designation', employee.designation || '-'],
    ['Joined On', new Date(employee.createdAt).toLocaleDateString('en-IN')],
  ]

  return (
    <div className="space-y-6">
      <Link to="/admin/leaves" className="text-sm text-indigo-600 hover:underline">
        ← Back to all leaves
      </Link>

      <div className="rounded-xl bg-white p-6 shadow">
        <h1 className="mb-4 text-2xl font-bold text-slate-800">{employee.name}</h1>
        <dl className="grid gap-3 sm:grid-cols-2">
          {profileFields.map(([label, value]) => (
            <div key={label}>
              <dt className="text-sm text-slate-500">{label}</dt>
              <dd className="font-medium text-slate-800">{value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <SummaryCard title="Total Leaves" value={summary.total} colorClass="text-indigo-600" />
        <SummaryCard title="Pending" value={summary.pending} colorClass="text-amber-600" />
        <SummaryCard title="Approved" value={summary.approved} colorClass="text-green-600" />
        <SummaryCard title="Rejected" value={summary.rejected} colorClass="text-red-600" />
        <SummaryCard title="Cancelled" value={summary.cancelled} colorClass="text-slate-500" />
      </div>

      <div className="overflow-x-auto rounded-xl bg-white shadow">
        <h2 className="px-4 pt-4 text-lg font-semibold text-slate-800">Leave History</h2>
        {leaves.length === 0 ? (
          <p className="p-6 text-slate-500">Is employee ne abhi tak koi leave apply nahi ki.</p>
        ) : (
          <table className="mt-2 min-w-full divide-y divide-slate-200 text-sm">
            <thead className="bg-slate-50 text-left text-slate-600">
              <tr>
                <th className="px-4 py-3 font-semibold">Type</th>
                <th className="px-4 py-3 font-semibold">Dates</th>
                <th className="px-4 py-3 font-semibold">Days</th>
                <th className="px-4 py-3 font-semibold">Reason</th>
                <th className="px-4 py-3 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {leaves.map((leave) => (
                <tr key={leave._id}>
                  <td className="px-4 py-3">{LEAVE_TYPE_LABELS[leave.leaveType]}</td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    {formatLeaveDate(leave.startDate)} – {formatLeaveDate(leave.endDate)}
                  </td>
                  <td className="px-4 py-3">{leave.totalDays}</td>
                  <td className="max-w-xs px-4 py-3 text-slate-700">{leave.reason}</td>
                  <td className="px-4 py-3"><StatusBadge status={leave.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}
