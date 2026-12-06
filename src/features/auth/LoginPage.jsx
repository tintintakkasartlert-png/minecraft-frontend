import { useMutation } from '@tanstack/react-query'
import { Navigate, useLocation, useNavigate } from 'react-router'
import { useAuth } from './authContext.js'
import { login } from './api/login.js'
import NightSky from './components/NightSky.jsx'

const inputClass =
  'w-full border-2 border-input-border bg-input px-3.5 py-3 text-base text-text outline-none transition focus:border-accent focus:shadow-[0_0_0_3px_rgba(95,191,74,0.25)]'
const labelClass = 'mt-2.5 text-xs font-semibold uppercase tracking-widest text-muted'

export default function LoginPage() {
  const { isAuthenticated, signIn } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const redirectTo = location.state?.from?.pathname || '/'

  const mutation = useMutation({
    mutationFn: login,
    onSuccess: (_result, { username }) => {
      signIn(username)
      navigate(redirectTo, { replace: true })
    },
  })

  if (isAuthenticated) {
    return <Navigate to={redirectTo} replace />
  }

  function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    mutation.mutate({
      username: form.elements.username.value.trim(),
      password: form.elements.password.value,
    })
  }

  let message = ''
  let messageClass = 'text-muted'
  if (mutation.isPending) {
    message = 'Signing in...'
  } else if (mutation.isError) {
    message = mutation.error?.message || 'Login failed'
    messageClass = 'text-error'
  }

  return (
    <div className="relative flex min-h-svh items-center justify-center overflow-hidden p-4">
      <NightSky />

      <main className="login-rise relative z-10 w-full max-w-[380px] rounded border-[3px] border-card-border bg-card px-8 pb-8 pt-9 shadow-[0_0_0_3px_#0a0d1a,0_20px_50px_rgba(0,0,0,0.5)] backdrop-blur-sm max-[420px]:px-5 max-[420px]:pb-6 max-[420px]:pt-7">
        <div className="grass-block mx-auto mb-5 size-12" aria-hidden="true" />
        <h1 className="mb-2 text-center font-pixel text-xl tracking-wide [text-shadow:3px_3px_0_#000] max-[420px]:text-base">
          Login
        </h1>
        <p className="mb-7 text-center text-sm text-muted">Welcome back, adventurer</p>

        <form className="flex flex-col gap-1.5" onSubmit={handleSubmit}>
          <label htmlFor="username" className={labelClass}>
            Username
          </label>
          <input
            id="username"
            name="username"
            type="text"
            autoComplete="username"
            required
            className={inputClass}
          />

          <label htmlFor="password" className={labelClass}>
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            className={inputClass}
          />

          <button type="submit" disabled={mutation.isPending} className="mc-button mt-6 p-3.5 text-xs">
            Login
          </button>
        </form>

        <p
          className={`mt-4.5 min-h-[1.4em] text-center text-sm ${messageClass}`}
          role="status"
          aria-live="polite"
        >
          {message}
        </p>

        {/* DEV ONLY: stripped from production builds via import.meta.env.DEV */}
        {import.meta.env.DEV && (
          <button
            type="button"
            onClick={() => {
              signIn('dev')
              navigate(redirectTo, { replace: true })
            }}
            className="mt-2 w-full border border-dashed border-input-border px-3 py-2 text-xs text-muted hover:border-accent hover:text-text"
          >
            Skip login (dev)
          </button>
        )}
      </main>
    </div>
  )
}
