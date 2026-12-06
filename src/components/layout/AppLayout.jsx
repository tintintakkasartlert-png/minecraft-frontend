import { useQueryClient } from '@tanstack/react-query'
import { NavLink, Outlet } from 'react-router'
import { useAuth } from '../../features/auth/authContext.js'

const NAV_ITEMS = [{ to: '/', label: 'Dashboard' }]

export default function AppLayout() {
  const { user, signOut } = useAuth()
  const queryClient = useQueryClient()

  function handleLogout() {
    // Drop cached server data so nothing leaks into the next session.
    queryClient.clear()
    signOut()
  }

  return (
    <div className="flex min-h-svh flex-col md:flex-row">
      <aside className="flex flex-col border-b-2 border-card-border bg-card md:w-60 md:shrink-0 md:border-b-0 md:border-r-2">
        <div className="flex items-center gap-3 px-5 py-4">
          <span className="grass-block size-6 border-2" aria-hidden="true" />
          <span className="font-pixel text-[0.65rem] leading-relaxed">MC Portal</span>
        </div>
        <nav aria-label="Main" className="md:flex-1">
          <ul className="flex gap-1 px-3 pb-3 md:flex-col">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end
                  className={({ isActive }) =>
                    `block px-3 py-2 text-sm ${
                      isActive
                        ? 'bg-accent/20 text-success'
                        : 'text-muted hover:bg-input hover:text-text'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center justify-between gap-3 border-t-2 border-card-border px-5 py-3">
          <span className="truncate text-sm text-muted" title={user?.username}>
            {user?.username}
          </span>
          <button
            type="button"
            onClick={handleLogout}
            className="shrink-0 border border-input-border px-3 py-1.5 text-xs text-muted hover:border-error hover:text-error"
          >
            Logout
          </button>
        </div>
      </aside>
      <main className="flex-1 p-4 sm:p-6 lg:p-8">
        <Outlet />
      </main>
    </div>
  )
}
