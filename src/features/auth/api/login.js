import { apiPost } from '../../../lib/apiClient.js'

// TODO(auth): switch to POST /api/auth/login once the backend issues JWTs.
export function login({ username, password }) {
  return apiPost('/tintin', { username, password })
}
