import { useCallback, useMemo, useState } from 'react'
import { AuthContext } from './authContext.js'
import { clearSession, readSession, saveSession } from './authStorage.js'

export default function AuthProvider({ children }) {
  const [session, setSession] = useState(() => readSession())

  const signIn = useCallback((username) => {
    saveSession(username)
    setSession({ username })
  }, [])

  const signOut = useCallback(() => {
    clearSession()
    setSession(null)
  }, [])

  const value = useMemo(
    () => ({
      user: session,
      isAuthenticated: session !== null,
      signIn,
      signOut,
    }),
    [session, signIn, signOut],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
