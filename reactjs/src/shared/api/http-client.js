export const BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api'

export async function http(path, { method = 'GET', params, body } = {}) {
  const query = params ? `?${new URLSearchParams(params)}` : ''
  const res = await fetch(`${BASE_URL}${path}${query}`, {
    method,
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  })

  if (!res.ok) {
    const data = await res.json().catch(() => null)

    const error = new Error(
      Array.isArray(data)
        ? data.join(', ')
        : data?.message || data?.detail || `Request failed (${res.status})`
    )

    error.response = {
      status: res.status,
      data,
    }

    throw error
  }

  return res.status === 204 ? null : res.json()
}
