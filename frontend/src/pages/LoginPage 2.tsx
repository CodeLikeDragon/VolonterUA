import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { apiPost } from '../api'
import type { TokenResponse } from '../types'


function LoginPage() {
  
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    try {
      const tokens = await apiPost<TokenResponse>('/auth/login-json', { email, password })
      localStorage.setItem('access_token', tokens.access_token)
      localStorage.setItem('refresh_token', tokens.refresh_token)
      navigate('/')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Помилка')
    }
  }

  const navigate = useNavigate()
  const [error, setError] = useState('')


  return (
    <form onSubmit={handleSubmit} className="max-w-sm mx-auto bg-white p-6 rounded-lg shadow flex flex-col gap-4">
      <h1 className="text-2xl font-bold">Вхід</h1>

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={e => setEmail(e.target.value)}
        className="border border-slate-300 rounded px-3 py-2"
      />

      <input
        type="password"
        placeholder="Пароль"
        value={password}
        onChange={e => setPassword(e.target.value)}
        className="border border-slate-300 rounded px-3 py-2"
      />

      {error && <p className="text-red-600 text-sm">{error}</p>}

      <button type="submit" className="bg-blue-600 text-white rounded py-2 font-medium hover:bg-blue-700">
        Увійти
      </button>

      <p className="text-center">Ще не маєте акаунту?</p>
      <Link to="/register" className="text-blue-600 hover:underline text-center">Зареєструватися</Link>

    </form>
  )
}

export default LoginPage