import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import AuthLayout from '../components/AuthLayout.jsx'
import InputField from '../components/InputField.jsx'
import { validateLogin } from '../utils/validators.js'
import { apiRequest } from '../services/api.js'
import { useAuth } from '../context/AuthContext.jsx'

export default function Login() {
  const navigate = useNavigate()
  const location = useLocation()
  const { login } = useAuth()
  const [form, setForm] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [serverError, setServerError] = useState('')
  const successMessage = location.state?.message
  const [sessionMessage] = useState(() =>
    sessionStorage.getItem('sessionExpired')
      ? 'Session expire ho gaya. Dobara login karo.'
      : ''
  )

  useEffect(() => {
    sessionStorage.removeItem('sessionExpired')
  }, [])

  function handleChange(event) {
    const { name, value } = event.target
    setForm((previous) => ({ ...previous, [name]: value }))
    setErrors((previous) => ({ ...previous, [name]: '' }))
    setServerError('')
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const validationErrors = validateLogin(form)
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length > 0) return

    setSubmitting(true)
    setServerError('')

    try {
      const response = await apiRequest('/auth/login', { method: 'POST', body: form })
      login({ token: response.token, user: response.data })
      navigate(response.data.role === 'admin' ? '/admin/dashboard' : '/employee/dashboard', {
        replace: true,
      })
    } catch (error) {
      setServerError(error instanceof Error ? error.message : 'Login failed')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <AuthLayout
      eyebrow="WELCOME BACK"
      title="Good to see you again."
      description="Sign in with your work account to manage your time away."
      footer={<>New employee?{' '}<Link className="font-semibold text-indigo-600 transition hover:text-indigo-700" to="/register">Create an account</Link></>}
    >
      <form className="space-y-5" noValidate onSubmit={handleSubmit}>
        {sessionMessage && (
          <p className="mb-4 rounded bg-amber-100 p-3 text-sm text-amber-800">
            {sessionMessage}
          </p>
        )}
        {successMessage && <p aria-live="polite" className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">{successMessage}</p>}
        {serverError && <p aria-live="assertive" className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{serverError}</p>}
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
