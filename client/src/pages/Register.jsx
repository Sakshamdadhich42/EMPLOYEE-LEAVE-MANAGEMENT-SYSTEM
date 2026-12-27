import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import InputField from '../components/InputField.jsx'
import { validateRegister } from '../utils/validators.js'
import { apiRequest } from '../services/api.js'

const initialForm = {
  name: '',
  email: '',
  department: '',
  password: '',
  confirmPassword: '',
}

export default function Register() {
  const navigate = useNavigate()

  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [serverError, setServerError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    const validationErrors = validateRegister(form)
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length > 0) return

    setSubmitting(true)
    setServerError('')

    try {
      // confirmPassword backend ko nahi bhejte
      const { confirmPassword, ...payload } = form
      await apiRequest('/auth/register', { method: 'POST', body: payload })

      navigate('/login', {
        replace: true,
        state: { message: 'Registration successful. Ab aap login kar sakte ho.' },
      })
    } catch (err) {
      setServerError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-10">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
        <h1 className="mb-2 text-center text-2xl font-bold text-slate-800">
          Employee Registration
        </h1>
        <p className="mb-6 text-center text-slate-500">Create your employee account</p>

        {serverError && (
          <p className="mb-4 rounded bg-red-100 p-3 text-sm text-red-700">{serverError}</p>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <InputField label="Full Name" name="name" value={form.name}
            onChange={handleChange} error={errors.name} placeholder="Rahul Sharma" />
          <InputField label="Email" name="email" type="email" value={form.email}
            onChange={handleChange} error={errors.email} placeholder="rahul@company.com" />
          <InputField label="Department" name="department" value={form.department}
            onChange={handleChange} error={errors.department} placeholder="Engineering" />
          <InputField label="Password" name="password" type="password" value={form.password}
            onChange={handleChange} error={errors.password} placeholder="At least 6 characters" />
          <InputField label="Confirm Password" name="confirmPassword" type="password"
            value={form.confirmPassword} onChange={handleChange}
            error={errors.confirmPassword} placeholder="Re-enter password" />

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-lg bg-indigo-600 py-2 font-semibold text-white transition hover:bg-indigo-700 disabled:opacity-60"
          >
            {submitting ? 'Creating account...' : 'Register'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-600">
          Already registered?{' '}
          <Link to="/login" className="font-medium text-indigo-600 hover:underline">
            Login here
          </Link>
        </p>
      </div>
    </div>
  )
}