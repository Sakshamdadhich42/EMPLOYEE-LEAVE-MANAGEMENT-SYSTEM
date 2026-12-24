import { useState } from 'react'
import { Link } from 'react-router-dom'
import AuthLayout from '../components/AuthLayout.jsx'
import InputField from '../components/InputField.jsx'
import { validateRegister } from '../utils/validators.js'

const initialForm = {
  name: '',
  email: '',
  department: '',
  password: '',
  confirmPassword: '',
}

export default function Register() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [notice, setNotice] = useState('')

  function handleChange(event) {
    const { name, value } = event.target
    setForm((previous) => ({ ...previous, [name]: value }))
    setErrors((previous) => ({ ...previous, [name]: '' }))
    setNotice('')
  }

  function handleSubmit(event) {
    event.preventDefault()
    const validationErrors = validateRegister(form)
    setErrors(validationErrors)
    setNotice('')
    if (Object.keys(validationErrors).length > 0) return

    setSubmitting(true)
    // Public registration creates employees only. Never log passwords.
    console.info('Employee registration form ready for API integration:', {
      name: form.name.trim(),
      email: form.email.trim(),
      department: form.department.trim(),
    })
    setNotice('Your details look ready! Account creation will be connected on Day 4.')
    window.setTimeout(() => setSubmitting(false), 800)
  }

  return (
    <AuthLayout
      eyebrow="GET STARTED"
      title="Make room for better balance."
      description="Create your employee account and keep leave planning simple."
      footer={<>Already have an account?{' '}<Link className="font-semibold text-indigo-600 transition hover:text-indigo-700" to="/login">Sign in</Link></>}
    >
      <form className="space-y-4" noValidate onSubmit={handleSubmit}>
        <InputField
          autoComplete="name"
          error={errors.name}
          label="Full name"
          name="name"
          onChange={handleChange}
          placeholder="e.g. Alex Morgan"
          value={form.name}
        />
        <InputField
          autoComplete="email"
          error={errors.email}
          label="Work email"
          name="email"
          onChange={handleChange}
          placeholder="you@company.com"
          type="email"
          value={form.email}
        />
        <InputField
          autoComplete="organization"
          error={errors.department}
          label="Department"
          name="department"
          onChange={handleChange}
          placeholder="e.g. People & Culture"
          value={form.department}
        />
        <div className="grid gap-4 sm:grid-cols-2">
          <InputField
            autoComplete="new-password"
            error={errors.password}
            label="Password"
            name="password"
            onChange={handleChange}
            placeholder="At least 6 characters"
            type="password"
            value={form.password}
          />
          <InputField
            autoComplete="new-password"
            error={errors.confirmPassword}
            label="Confirm password"
            name="confirmPassword"
            onChange={handleChange}
            placeholder="Repeat password"
            type="password"
            value={form.confirmPassword}
          />
        </div>
        {notice && <p aria-live="polite" className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">{notice}</p>}
        <button
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/15 transition hover:bg-indigo-700 disabled:cursor-wait disabled:opacity-70"
          disabled={submitting}
          type="submit"
        >
          {submitting ? 'Creating your account…' : 'Create employee account'}
          {!submitting && <svg aria-hidden="true" className="size-4" fill="none" viewBox="0 0 20 20"><path d="M4.167 10h11.666m0 0L10 4.167M15.833 10 10 15.833" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" /></svg>}
        </button>
        <p className="text-center text-xs leading-5 text-slate-400">Registration is for employee accounts only. Admin accounts are created securely by an administrator.</p>
      </form>
    </AuthLayout>
  )
}
