const API_URL = import.meta.env.VITE_API_URL

export const UNAUTHORIZED_EVENT = 'auth:unauthorized'

export const apiRequest = async (endpoint, { method = 'GET', body, token } = {}) => {
  const headers = { 'Content-Type': 'application/json' }
  if (token) {
    headers.Authorization = `Bearer ${token}`
  }

  let response
  try {
    response = await fetch(`${API_URL}${endpoint}`, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    })
  } catch {
    throw new Error('Server se connection nahi ho pa raha. Kya backend chal raha hai?')
  }

  const data = await response.json().catch(() => ({}))

  if (!response.ok) {
    if (response.status === 401 && token) {
      window.dispatchEvent(new Event(UNAUTHORIZED_EVENT))
    }
    throw new Error(data.message || 'Something went wrong')
  }

  return data
}
