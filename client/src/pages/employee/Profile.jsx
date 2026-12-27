import { useEffect, useState } from 'react'
import { useAuth } from '../../context/AuthContext.jsx'
import { apiRequest } from '../../services/api.js'

export default function Profile() {
  const { token } = useAuth()
  const [profile, setProfile] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError('')

    apiRequest('/employee/profile', { token })
      .then((response) => {
        if (!cancelled) setProfile(response.data)
      })
      .catch((requestError) => {
        if (!cancelled) {
          setError(requestError instanceof Error ? requestError.message : 'Unable to load profile')
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [token])

  if (loading) {
    return <p className="text-slate-500">Loading profile...</p>
  }

  if (error) {
    return <p className="rounded bg-red-100 p-4 text-red-700" role="alert">{error}</p>
  }

  if (!profile) {
    return <p className="text-slate-500">Profile data is unavailable.</p>
  }

  const fields = [
    ['Full Name', profile.name],
    ['Email', profile.email],
    ['Department', profile.department],
    ['Designation', profile.designation || '-'],
    ['Role', profile.role],
    ['Joined On', new Date(profile.createdAt).toLocaleDateString('en-IN')],
  ]

  return (
    <div className="max-w-xl rounded-xl bg-white p-6 shadow">
      <h1 className="mb-6 text-2xl font-bold text-slate-800">My Profile</h1>

      <dl className="divide-y divide-slate-200">
        {fields.map(([label, value]) => (
          <div key={label} className="flex justify-between py-3">
            <dt className="font-medium text-slate-500">{label}</dt>
            <dd className="text-slate-800">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
