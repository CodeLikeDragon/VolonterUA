import { Link, Outlet } from 'react-router-dom'


function Layout() {
  return (
    <div className="min-h-screen bg-slate-100">
      <header className="bg-slate-900 text-white p-4 flex justify-between">
        <Link to="/" className="font-bold">Volunteer UA</Link>
        <nav className="flex gap-4">
          <Link to="/login">Вхід</Link>
          <Link to="/register">Реєстрація</Link>
        </nav>
      </header>
      <main className="p-6">
        <Outlet />
      </main>
    </div>
  )
}

export default Layout
