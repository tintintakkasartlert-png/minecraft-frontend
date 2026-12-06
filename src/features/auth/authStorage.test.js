import { beforeEach, describe, expect, it } from 'vitest'
import { clearSession, readSession, saveSession } from './authStorage.js'

function createMemoryStorage() {
  const map = new Map()
  return {
    getItem: (key) => (map.has(key) ? map.get(key) : null),
    setItem: (key, value) => map.set(key, String(value)),
    removeItem: (key) => map.delete(key),
  }
}

describe('authStorage', () => {
  let storage

  beforeEach(() => {
    storage = createMemoryStorage()
  })

  it('returns null when nothing is stored', () => {
    expect(readSession(storage)).toBeNull()
  })

  it('saves and reads a session', () => {
    saveSession('Steve', storage)
    expect(readSession(storage)).toEqual({ username: 'Steve' })
  })

  it('clears a session', () => {
    saveSession('Steve', storage)
    clearSession(storage)
    expect(readSession(storage)).toBeNull()
  })

  it('ignores corrupted data', () => {
    storage.setItem('mc-portal-session', '{not json')
    expect(readSession(storage)).toBeNull()
  })

  it('ignores data without a username', () => {
    storage.setItem('mc-portal-session', JSON.stringify({ username: '' }))
    expect(readSession(storage)).toBeNull()
  })

  it('is safe when storage is unavailable', () => {
    expect(readSession(null)).toBeNull()
    expect(() => saveSession('Steve', null)).not.toThrow()
    expect(() => clearSession(null)).not.toThrow()
  })
})
