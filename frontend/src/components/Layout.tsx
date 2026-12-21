import { Link, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'
import { useEffect, useState } from 'react'
import type { User } from '../types'
import { apiGet } from '../api'

function Layout() {
  const { isLoggedIn, logout } = useAuth()
  const navigate = useNavigate()
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    if (!isLoggedIn) {
      setUser(null)
      return
    }
    apiGet<User>('/users/me').then(setUser)
  }, [isLoggedIn])


  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-slate-100">
      <header className="bg-slate-900 text-white p-4 flex justify-between">
        <Link to="/" className="font-bold">Volunteer UA</Link>
        <nav className="flex gap-4 items-center">
          {isLoggedIn ? (
            <>
              {user && <span className="text-sm">{user ? `${user.last_name} ${user.first_name[0]}` : ''}</span>}
              <button onClick={handleLogout}>Вийти</button>
            </>
          ) : (
            <>
              <Link to="/login">Вхід</Link>
              <Link to="/register">Реєстрація</Link>
            </>
          )}
        </nav>
      </header>
      <main className="p-6">
        <Outlet />
      </main>
    </div>
  )
}

export default Layout
