import { useState } from 'react'
import InputField from '../../components/InputField.jsx'
import SelectField from '../../components/SelectField.jsx'
import TextAreaField from '../../components/TextAreaField.jsx'
import {
  LEAVE_TYPES,
  calculateTotalDays,
  getTodayString,
  validateLeaveForm,
} from '../../utils/leaveValidator.js'

const initialForm = {
  leaveType: '',
  startDate: '',
  endDate: '',
  reason: '',
}

export default function ApplyLeave() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [successMessage, setSuccessMessage] = useState('')

  const totalDays = calculateTotalDays(form.startDate, form.endDate)

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((previous) => ({ ...previous, [name]: value }))
    setErrors((previous) => ({ ...previous, [name]: '' }))
    setSuccessMessage('')
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const validationErrors = validateLeaveForm(form)
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length > 0) return

    setSubmitting(true)
    console.log('Leave form (Day 7 placeholder):', { ...form, totalDays })
    setSuccessMessage(`Form valid hai (${totalDays} din). Backend save Day 8 mein connect hoga.`)
    setSubmitting(false)
  }

  const handleReset = () => {
    setForm(initialForm)
    setErrors({})
    setSuccessMessage('')
  }

  return (
    <div className="mx-auto max-w-xl rounded-2xl bg-white p-6 shadow-sm">
      <h1 className="text-2xl font-bold text-slate-800">Apply for Leave</h1>
      <p className="mb-6 mt-1 text-slate-500">Leave ki details bharo aur submit karo.</p>

      {successMessage && (
        <p className="mb-4 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-700">
          {successMessage}
        </p>
      )}

      <form onSubmit={handleSubmit} noValidate>
        <SelectField
          label="Leave Type"
          name="leaveType"
          value={form.leaveType}
          onChange={handleChange}
          error={errors.leaveType}
          options={LEAVE_TYPES}
          placeholder="Select leave type"
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <InputField
            label="Start Date"
            name="startDate"
            type="date"
            value={form.startDate}
            onChange={handleChange}
            error={errors.startDate}
            min={getTodayString()}
          />
          <InputField
            label="End Date"
            name="endDate"
            type="date"
            value={form.endDate}
            onChange={handleChange}
            error={errors.endDate}
            min={form.startDate || getTodayString()}
          />
        </div>

        {totalDays > 0 && (
          <p className="mb-4 rounded-xl bg-indigo-50 p-3 text-sm text-indigo-700">
            Total leave days: <span className="font-bold">{totalDays}</span>
          </p>
        )}

        <TextAreaField
          label="Reason"
          name="reason"
          value={form.reason}
          onChange={handleChange}
          error={errors.reason}
          placeholder="Leave ki wajah likho (kam se kam 10 characters)"
        />

        <div className="flex gap-3">
          <button
            type="submit"
            disabled={submitting}
            className="flex-1 rounded-xl bg-indigo-600 px-4 py-3 font-semibold text-white transition hover:bg-indigo-700 disabled:opacity-60"
          >
            Submit Leave
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="rounded-xl border border-slate-300 px-4 py-3 font-medium text-slate-600 transition hover:bg-slate-100"
          >
            Reset
          </button>
        </div>
      </form>
    </div>
  )
}
