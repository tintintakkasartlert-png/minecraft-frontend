// TODO(auth): TEMPORARY client-side session flag. This is NOT security —
// anyone can set it in devtools. Replace with a backend-issued JWT
// (ideally an httpOnly cookie) once the backend implements auth.
const STORAGE_KEY = 'mc-portal-session'

function defaultStorage() {
  return typeof sessionStorage === 'undefined' ? null : sessionStorage
}

/** @returns {{ username: string } | null} */
export function readSession(storage = defaultStorage()) {
  if (!storage) return null
  try {
    const value = JSON.parse(storage.getItem(STORAGE_KEY))
    return typeof value?.username === 'string' && value.username
      ? { username: value.username }
      : null
  } catch {
    return null
  }
}

export function saveSession(username, storage = defaultStorage()) {
  storage?.setItem(STORAGE_KEY, JSON.stringify({ username }))
}

export function clearSession(storage = defaultStorage()) {
  storage?.removeItem(STORAGE_KEY)
}
