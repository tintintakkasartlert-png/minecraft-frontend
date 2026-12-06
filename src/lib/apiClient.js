export class ApiError extends Error {
  constructor(message, status) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

/**
 * Minimal fetch wrapper for the backend's `{ success, data, message }` envelope.
 * Requests go to the relative `/api` path; in development Vite proxies them
 * to the backend (see vite.config.js).
 * Returns the full parsed body.
 */
async function request(path, { method = 'GET', body, signal } = {}) {
  const headers = { Accept: 'application/json' }
  if (body !== undefined) headers['Content-Type'] = 'application/json'

  let response
  try {
    response = await fetch(`/api${path}`, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
      signal,
    })
  } catch (error) {
    if (error.name === 'AbortError') throw error
    throw new ApiError('Unable to reach the backend server.', 0)
  }

  let json = null
  try {
    json = await response.json()
  } catch {
    // Non-JSON response (e.g. proxy error page)
  }

  // Dev proxy returns 502/504 without a JSON body when the backend is down.
  if (!json && (response.status === 502 || response.status === 504)) {
    throw new ApiError('Unable to reach the backend server.', response.status)
  }

  if (!response.ok || json?.success === false) {
    throw new ApiError(
      json?.message || `Request failed (${response.status})`,
      response.status,
    )
  }

  return json
}

export async function apiGet(path, { signal } = {}) {
  const json = await request(path, { signal })
  return json?.data
}

export async function apiPost(path, body, { signal } = {}) {
  return request(path, { method: 'POST', body, signal })
}
