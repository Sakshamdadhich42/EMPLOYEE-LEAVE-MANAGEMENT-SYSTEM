import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function GuestRoute({ children }) {
  const { isAuthenticated, user } = useAuth()

  if (isAuthenticated) {
    const home = user?.role === 'admin' ? '/admin/dashboard' : '/employee/dashboard'
    return <Navigate to={home} replace />
  }

  return children
}
