import { Link, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'
import NavItem from './NavItem'


function Layout() {

  const { isLoggedIn, logout, user } = useAuth()
  const navigate = useNavigate()
  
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
              <NavItem to="/" label="Головна" />
              <NavItem to="/requests/me" label="Мої запити" />

              <Link to="/profile">
                {user && <span className="text-sm">{user.last_name} {user.first_name[0]}.</span>}
              </Link>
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
