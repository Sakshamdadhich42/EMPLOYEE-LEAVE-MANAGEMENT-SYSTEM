import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import StatusBadge from '../../components/StatusBadge.jsx'
import RejectLeaveModal from '../../components/RejectLeaveModal.jsx'
import { apiRequest } from '../../services/api.js'
import { useAuth } from '../../context/AuthContext.jsx'
import { LEAVE_TYPE_LABELS, STATUS_CONFIG, formatLeaveDate } from '../../utils/leaveStatus.js'
import { LEAVE_TYPES } from '../../utils/leaveValidator.js'

const EMPTY_FILTERS = { status: '', leaveType: '', from: '', to: '', search: '' }

export default function AllLeaves() {
  const { token } = useAuth()
  const [filters, setFilters] = useState(EMPTY_FILTERS)
  const [searchInput, setSearchInput] = useState('')
  const [leaves, setLeaves] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [actionMessage, setActionMessage] = useState('')
  const [actingId, setActingId] = useState(null)
  const [rejectTarget, setRejectTarget] = useState(null)
  const [rejecting, setRejecting] = useState(false)
  const [rejectError, setRejectError] = useState('')

  useEffect(() => {
    const timer = setTimeout(() => {
      const trimmed = searchInput.trim()
      setFilters((prev) => (prev.search === trimmed ? prev : { ...prev, search: trimmed }))
    }, 400)
    return () => clearTimeout(timer)
  }, [searchInput])

  const fetchLeaves = useCallback(async () => {
    const params = new URLSearchParams()
    Object.entries(filters).forEach(([key, value]) => {
      if (value) params.set(key, value)
    })

    setLoading(true)
    setError('')

    try {
      const res = await apiRequest(`/admin/leaves?${params.toString()}`, { token })
      setLeaves(res.data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [token, filters])

  useEffect(() => {
    fetchLeaves()
  }, [fetchLeaves])

  const handleFilterChange = (e) => {
    const { name, value } = e.target
    setFilters((prev) => ({ ...prev, [name]: value }))
  }

  const clearFilters = () => {
    setSearchInput('')
    setFilters(EMPTY_FILTERS)
  }

  const handleApprove = async (leave) => {
    if (!window.confirm(`${leave.employee?.name || 'This employee'} ki leave approve karni hai?`)) return

    setActingId(leave._id)
    setActionMessage('')
    setError('')

    try {
      await apiRequest(`/admin/leaves/${leave._id}/approve`, {
        method: 'PATCH',
        token,
        body: {},
      })
      setActionMessage('Leave approve ho gayi.')
      await fetchLeaves()
    } catch (err) {
      setError(err.message)
    } finally {
      setActingId(null)
    }
  }

  const handleReject = async (comment) => {
    setRejecting(true)
    setRejectError('')

    try {
      await apiRequest(`/admin/leaves/${rejectTarget._id}/reject`, {
        method: 'PATCH',
        token,
        body: { comment },
      })
      setRejectTarget(null)
      setActionMessage('Leave reject ho gayi aur comment save ho gaya.')
      await fetchLeaves()
    } catch (err) {
      setRejectError(err.message)
    } finally {
      setRejecting(false)
    }
  }

  const inputClass =
    'w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-500'

  return (
    <div>
      <h1 className="mb-2 text-2xl font-bold text-slate-800">All Leave Requests</h1>
      <p className="mb-6 text-slate-500">Sabhi employees ki leave requests, filter aur search ke saath.</p>

      <div className="mb-6 grid gap-4 rounded-xl bg-white p-4 shadow sm:grid-cols-2 lg:grid-cols-5">
        <input
          type="text"
          placeholder="Name ya email se search"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          className={inputClass}
        />

        <select name="status" value={filters.status} onChange={handleFilterChange} className={inputClass}>
          <option value="">All Status</option>
          {Object.entries(STATUS_CONFIG).map(([value, config]) => (
            <option key={value} value={value}>{config.label}</option>
          ))}
        </select>

        <select name="leaveType" value={filters.leaveType} onChange={handleFilterChange} className={inputClass}>
          <option value="">All Types</option>
          {LEAVE_TYPES.map((type) => (
            <option key={type.value} value={type.value}>{type.label}</option>
          ))}
        </select>

        <input type="date" name="from" value={filters.from} onChange={handleFilterChange}
          className={inputClass} title="Is date se shuru hone wali leaves" />
        <input type="date" name="to" value={filters.to} onChange={handleFilterChange}
          className={inputClass} title="Is date tak shuru hone wali leaves" />

        <button
          type="button"
          onClick={clearFilters}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 sm:col-span-2 lg:col-span-5"
        >
          Clear Filters
        </button>
      </div>

      {actionMessage && (
        <p className="mb-4 rounded bg-green-100 p-3 text-sm text-green-700">{actionMessage}</p>
      )}
      {error && <p className="mb-4 rounded bg-red-100 p-3 text-sm text-red-700">{error}</p>}

      {loading ? (
        <p className="text-slate-500">Loading leave requests...</p>
      ) : leaves.length === 0 ? (
        <div className="rounded-xl bg-white p-10 text-center shadow">
          <p className="text-slate-500">Is filter se koi leave request nahi mili.</p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl bg-white shadow">
          <table className="min-w-full divide-y divide-slate-200 text-sm">
            <thead className="bg-slate-50 text-left text-slate-600">
              <tr>
                <th className="px-4 py-3 font-semibold">Employee</th>
                <th className="px-4 py-3 font-semibold">Type</th>
                <th className="px-4 py-3 font-semibold">Dates</th>
                <th className="px-4 py-3 font-semibold">Days</th>
                <th className="px-4 py-3 font-semibold">Reason</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {leaves.map((leave) => (
                <tr key={leave._id} className="align-top">
                  <td className="px-4 py-3">
                    <p className="font-medium text-slate-800">{leave.employee?.name || 'Deleted employee'}</p>
                    <p className="text-xs text-slate-500">
                      {leave.employee?.email} · {leave.employee?.department}
                    </p>
                  </td>
                  <td className="px-4 py-3">{LEAVE_TYPE_LABELS[leave.leaveType]}</td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    {formatLeaveDate(leave.startDate)} – {formatLeaveDate(leave.endDate)}
                  </td>
                  <td className="px-4 py-3">{leave.totalDays}</td>
                  <td className="max-w-xs px-4 py-3">
                    <p className="text-slate-700">{leave.reason}</p>
                    {leave.adminComment && (
                      <p className="mt-1 text-xs text-slate-500">Admin comment: {leave.adminComment}</p>
                    )}
                  </td>
                  <td className="px-4 py-3"><StatusBadge status={leave.status} /></td>
                  <td className="px-4 py-3">
                    <div className="flex flex-col gap-2">
                      {leave.status === 'pending' ? (
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => handleApprove(leave)}
                            disabled={actingId === leave._id}
                            className="rounded-lg bg-green-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-green-700 disabled:opacity-60"
                          >
                            {actingId === leave._id ? 'Approving...' : 'Approve'}
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setRejectError('')
                              setRejectTarget(leave)
                            }}
                            className="rounded-lg bg-red-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-red-700"
                          >
                            Reject
                          </button>
                        </div>
                      ) : (
                        <span className="text-xs text-slate-400">Reviewed</span>
                      )}
                      {leave.employee && (
                        <Link
                          to={`/admin/employees/${leave.employee._id}`}
                          className="text-xs text-indigo-600 hover:underline"
                        >
                          View employee
                        </Link>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {rejectTarget && (
        <RejectLeaveModal
          leave={rejectTarget}
          onClose={() => setRejectTarget(null)}
          onConfirm={handleReject}
          submitting={rejecting}
          serverError={rejectError}
        />
      )}
    </div>
  )
}
