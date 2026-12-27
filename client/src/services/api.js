const API_URL = import.meta.env.VITE_API_URL

export const apiRequest = async (endpoint, { method = 'GET', body, token } = {}) => {
  if (!API_URL) {
    throw new Error('VITE_API_URL is not configured')
  }

  const headers = { 'Content-Type': 'application/json' }
  if (token) {
    headers.Authorization = `Bearer ${token}`
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  })

  let data
  try {
    data = await response.json()
  } catch {
    throw new Error(
      response.ok
        ? 'The server returned an invalid response'
        : `Request failed with status ${response.status}`
    )
  }

  if (!response.ok) {
    throw new Error(data.message || `Request failed with status ${response.status}`)
  }

  return data
}
