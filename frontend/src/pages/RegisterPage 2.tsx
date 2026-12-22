import { useState } from "react"
import { Link } from "react-router-dom"

function RegisterPage() {
  
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  const [error, setError] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (password !== confirmPassword) {
      setError('Паролі не збігаються')
      return
    } 
    if (password.length < 8) {
      setError('Пароль має бути не менше 8 символів')
      return
    }

    setError('')
    console.log({ email, password })
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-sm mx-auto bg-white p-6 rounded-lg shadow flex flex-col gap-4">
      <h1 className="text-2xl font-bold">Реєстрація</h1>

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
      
      <input
        type="password"
        placeholder="Підтвердження пароля"
        value={confirmPassword}
        onChange={e => setConfirmPassword(e.target.value)}
        className="border border-slate-300 rounded px-3 py-2"
      />

      {error && <p className="text-red-600 text-sm">{error}</p>}

      <button type="submit" className="bg-blue-600 text-white rounded py-2 font-medium hover:bg-blue-700">
        Зареєструватися
      </button>

      <p className="text-center">Вже маєте акаунт?</p>
      <Link to="/login" className="text-blue-600 hover:underline text-center">Увійти</Link>

    </form>
  )
}


export default RegisterPage