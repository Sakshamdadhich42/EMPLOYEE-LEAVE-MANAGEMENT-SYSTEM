import { createContext, useContext, useEffect, useState } from 'react'
import { UNAUTHORIZED_EVENT } from '../services/api.js'

const AuthContext = createContext(null)

function readStoredSession() {
  const token = localStorage.getItem('token')
  const savedUser = localStorage.getItem('user')

  if (!token || !savedUser) {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    return { token: null, user: null }
  }

  try {
    const user = JSON.parse(savedUser)
    if (!user || typeof user !== 'object') {
      throw new Error('Stored user data is invalid')
    }
    return { token, user }
  } catch {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    return { token: null, user: null }
  }
}

export function AuthProvider({ children }) {
  const [session, setSession] = useState(readStoredSession)

  useEffect(() => {
    const handleUnauthorized = () => {
      sessionStorage.setItem('sessionExpired', '1')
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      setSession({ token: null, user: null })
    }

    window.addEventListener(UNAUTHORIZED_EVENT, handleUnauthorized)
    return () => window.removeEventListener(UNAUTHORIZED_EVENT, handleUnauthorized)
  }, [])

  const login = ({ token, user }) => {
    if (!token || !user) {
      throw new Error('The server returned an invalid login response')
    }

    localStorage.setItem('token', token)
    localStorage.setItem('user', JSON.stringify(user))
    setSession({ token, user })
  }

  const logout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setSession({ token: null, user: null })
  }

  return (
    <AuthContext.Provider
      value={{
        user: session.user,
        token: session.token,
        isAuthenticated: Boolean(session.token && session.user),
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
