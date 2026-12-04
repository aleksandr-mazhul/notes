import { Link, Navigate, Outlet } from 'react-router'
import ThemeToggle from '../components/ThemeToggle.tsx'
import { useAuthState } from '../stores/auth.state.ts'

export default function Layout() {
  const isLoggedIn = useAuthState((state) => state.user !== null)
  const logout = useAuthState((state) => state.logout)

  if (!isLoggedIn) {
    return <Navigate to="/login" />
  }

  return (
    <div>
      <header className="mx-auto flex max-w-160 flex-wrap items-center justify-between gap-3 px-5 pt-6">
        <div className="flex gap-4 text-sm font-medium">
          <Link
            className="text-muted transition-colors hover:text-ink"
            to="/notes"
          >
            Notes
          </Link>
          <Link
            className="text-muted transition-colors hover:text-ink"
            to="/notes/new"
          >
            New note
          </Link>
        </div>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <button
            className="cursor-pointer text-sm text-muted transition-colors hover:text-ink hover:underline"
            onClick={logout}
          >
            Logout
          </button>
        </div>
      </header>

      <Outlet />
    </div>
  )
}
