import { useEffect, useState } from 'react'
import { LEAVE_TYPE_LABELS } from '../utils/leaveStatus.js'

export default function RejectLeaveModal({ leave, onClose, onConfirm, submitting, serverError }) {
  const [comment, setComment] = useState('')
  const [localError, setLocalError] = useState('')

  useEffect(() => {
    setComment('')
    setLocalError('')
  }, [leave])

  const handleSubmit = (event) => {
    event.preventDefault()

    const trimmed = comment.trim()
    if (trimmed.length < 5) {
      setLocalError('Rejection comment kam se kam 5 characters ka hona chahiye')
      return
    }
    if (trimmed.length > 300) {
      setLocalError('Comment 300 characters se zyada nahi ho sakta')
      return
    }

    setLocalError('')
    onConfirm(trimmed)
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reject-modal-title"
    >
      <form onSubmit={handleSubmit} noValidate className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
        <h2 id="reject-modal-title" className="mb-1 text-xl font-bold text-slate-800">
          Reject Leave Request
        </h2>
        <p className="mb-4 text-sm text-slate-500">
          {leave.employee?.name} · {LEAVE_TYPE_LABELS[leave.leaveType]} · {leave.totalDays} din
        </p>

        <textarea
          rows={4}
          value={comment}
          onChange={(event) => {
            setComment(event.target.value)
            setLocalError('')
          }}
          placeholder="Reject karne ki wajah likho"
          className={`w-full rounded-lg border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-red-500 ${
            localError ? 'border-red-500' : 'border-slate-300'
          }`}
        />

        <div className="mb-4 flex justify-between text-sm">
          <span className="text-red-600">{localError || serverError}</span>
          <span className="text-slate-400">{comment.trim().length}/300</span>
        </div>

        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            disabled={submitting}
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 disabled:opacity-60"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={submitting}
            className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-60"
          >
            {submitting ? 'Rejecting...' : 'Reject Leave'}
          </button>
        </div>
      </form>
    </div>
  )
}
