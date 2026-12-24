import { useState } from 'react'
import { Link } from 'react-router-dom'
import AuthLayout from '../components/AuthLayout.jsx'
import InputField from '../components/InputField.jsx'
import { validateLogin } from '../utils/validators.js'

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' })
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
    const validationErrors = validateLogin(form)
    setErrors(validationErrors)
    setNotice('')
    if (Object.keys(validationErrors).length > 0) return

    setSubmitting(true)
    // Backend authentication is planned for Day 4. Never log a password.
    console.info('Login form ready for API integration:', { email: form.email.trim() })
    setNotice('Looks good! Login will be connected to the server on Day 4.')
    window.setTimeout(() => setSubmitting(false), 800)
  }

  return (
    <AuthLayout
      eyebrow="WELCOME BACK"
      title="Good to see you again."
      description="Sign in with your work account to manage your time away."
      footer={<>New employee?{' '}<Link className="font-semibold text-indigo-600 transition hover:text-indigo-700" to="/register">Create an account</Link></>}
    >
      <form className="space-y-5" noValidate onSubmit={handleSubmit}>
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
          autoComplete="current-password"
          error={errors.password}
          label="Password"
          name="password"
          onChange={handleChange}
          placeholder="Enter your password"
          type="password"
          value={form.password}
        />
        {notice && <p aria-live="polite" className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">{notice}</p>}
        <button
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/15 transition hover:bg-indigo-700 disabled:cursor-wait disabled:opacity-70"
          disabled={submitting}
          type="submit"
        >
          {submitting ? 'Signing in…' : 'Continue to workspace'}
          {!submitting && <svg aria-hidden="true" className="size-4" fill="none" viewBox="0 0 20 20"><path d="M4.167 10h11.666m0 0L10 4.167M15.833 10 10 15.833" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" /></svg>}
        </button>
        <p className="text-center text-xs leading-5 text-slate-400">Admin and employee accounts both sign in here. Your access is based on your account role.</p>
      </form>
    </AuthLayout>
  )
}
