import { useCallback, useEffect, useState } from 'react'
import StatusBadge from '../../components/StatusBadge.jsx'
import { apiRequest } from '../../services/api.js'
import { useAuth } from '../../context/AuthContext.jsx'
import { LEAVE_TYPE_LABELS, formatLeaveDate } from '../../utils/leaveStatus.js'

const FILTERS = ['all', 'pending', 'approved', 'rejected', 'cancelled']

export default function LeaveHistory() {
  const { token } = useAuth()
  const [statusFilter, setStatusFilter] = useState('all')
  const [leaves, setLeaves] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [actionMessage, setActionMessage] = useState('')
  const [cancellingId, setCancellingId] = useState(null)

  const fetchLeaves = useCallback(async () => {
    setLoading(true)
    setError('')

    try {
      const query = statusFilter === 'all' ? '' : `?status=${statusFilter}`
      const response = await apiRequest(`/leaves/my${query}`, { token })
      setLeaves(response.data)
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'Unable to load leaves')
    } finally {
      setLoading(false)
    }
  }, [token, statusFilter])

  useEffect(() => {
    fetchLeaves()
  }, [fetchLeaves])

  const handleCancel = async (leaveId) => {
    if (!window.confirm('Kya aap yeh leave request cancel karna chahte ho?')) return

    setCancellingId(leaveId)
    setActionMessage('')
    setError('')

    try {
      await apiRequest(`/leaves/${leaveId}/cancel`, { method: 'PATCH', token })
      setActionMessage('Leave request cancel ho gayi.')
      await fetchLeaves()
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'Unable to cancel leave')
    } finally {
      setCancellingId(null)
    }
  }

  return (
    <div>
      <h1 className="mb-2 text-2xl font-bold text-slate-800">Leave History</h1>
      <p className="mb-6 text-slate-500">Aapki saari leave requests aur unka status.</p>

      <div className="mb-6 flex flex-wrap gap-2">
        {FILTERS.map((filter) => (
          <button
            key={filter}
            type="button"
            onClick={() => setStatusFilter(filter)}
            className={`rounded-full px-4 py-1.5 text-sm font-medium capitalize transition ${
              statusFilter === filter
                ? 'bg-indigo-600 text-white'
                : 'bg-white text-slate-600 shadow hover:bg-slate-50'
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      {actionMessage && (
        <p className="mb-4 rounded bg-green-100 p-3 text-sm text-green-700">
          {actionMessage}
        </p>
      )}
      {error && (
        <p className="mb-4 rounded bg-red-100 p-3 text-sm text-red-700" role="alert">
          {error}
        </p>
      )}

      {loading ? (
        <p className="text-slate-500">Loading leaves...</p>
      ) : leaves.length === 0 ? (
        <div className="rounded-xl bg-white p-10 text-center shadow">
          <p className="text-slate-500">
            {statusFilter === 'all'
              ? 'Abhi tak koi leave apply nahi ki gayi hai.'
              : `"${statusFilter}" status ki koi leave nahi hai.`}
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl bg-white shadow">
          <table className="min-w-full divide-y divide-slate-200 text-sm">
            <thead className="bg-slate-50 text-left text-slate-600">
              <tr>
                <th className="px-4 py-3 font-semibold">Type</th>
                <th className="px-4 py-3 font-semibold">Dates</th>
                <th className="px-4 py-3 font-semibold">Days</th>
                <th className="px-4 py-3 font-semibold">Reason</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {leaves.map((leave) => (
                <tr key={leave._id} className="align-top">
                  <td className="px-4 py-3">{LEAVE_TYPE_LABELS[leave.leaveType]}</td>
                  <td className="whitespace-nowrap px-4 py-3">
                    {formatLeaveDate(leave.startDate)} – {formatLeaveDate(leave.endDate)}
                  </td>
                  <td className="px-4 py-3">{leave.totalDays}</td>
                  <td className="max-w-xs px-4 py-3">
                    <p className="text-slate-700">{leave.reason}</p>
                    {leave.adminComment && (
                      <p
                        className={`mt-1 text-xs ${
                          leave.status === 'rejected' ? 'text-red-600' : 'text-slate-500'
                        }`}
                      >
                        Admin comment: {leave.adminComment}
                      </p>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge status={leave.status} />
                  </td>
                  <td className="px-4 py-3">
                    {leave.status === 'pending' ? (
                      <button
                        type="button"
                        onClick={() => handleCancel(leave._id)}
                        disabled={cancellingId === leave._id}
                        className="rounded-lg bg-red-500 px-3 py-1.5 text-xs font-medium text-white hover:bg-red-600 disabled:opacity-60"
                      >
                        {cancellingId === leave._id ? 'Cancelling...' : 'Cancel'}
                      </button>
                    ) : (
                      <span className="text-xs text-slate-400">-</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
