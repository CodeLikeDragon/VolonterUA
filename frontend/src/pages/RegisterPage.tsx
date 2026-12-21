import { useEffect, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { apiGet, apiPost } from "../api"
import type { City, Country } from "../types"

function RegisterPage() {

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [birthDate, setBirthDate] = useState('')
  const [gender, setGender] = useState('')
  const [about, setAbout] = useState('')
  const [loading, setLoading] = useState(false)
  const [countries, setCountries] = useState<Country[]>([])
  const [cities, setCities] = useState<City[]>([])
  const [countryId, setCountryId] = useState('')
  const [cityId, setCityId] = useState('')

  const [error, setError] = useState('')

  const navigate = useNavigate()

  useEffect(() => {
    apiGet<Country[]>('/geo/countries').then(setCountries)
  }, [])

  useEffect(() => {
    setCityId('')
    if (!countryId) {
      setCities([])
      return
    }
    apiGet<City[]>(`/geo/countries/${countryId}/cities`).then(setCities)
  }, [countryId])


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (password !== confirmPassword) {
      setError('Паролі не збігаються')
      return
    }
    if (password.length < 8) {
      setError('Пароль має бути не менше 8 символів')
      return
    }
    if (!cityId) {
      setError('Оберіть місто')
      return
    }

    setError('')
    setLoading(true)

    try {
      await apiPost('/auth/register', {
        email,
        password,
        first_name: firstName,
        last_name: lastName,
        birth_date: birthDate,
        city_id: cityId,
        gender,
        about,
      })
      navigate('/login')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Помилка')
    } finally {
      setLoading(false)
    }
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

      <input
        type="text"
        placeholder="Ім'я"
        value={firstName}
        onChange={e => setFirstName(e.target.value)}
        className="border border-slate-300 rounded px-3 py-2"
      />

      <input
        type="text"
        placeholder="Прізвище"
        value={lastName}
        onChange={e => setLastName(e.target.value)}
        className="border border-slate-300 rounded px-3 py-2"
      />

      <input
        type="date"
        placeholder="Дата народження"
        value={birthDate}
        onChange={e => setBirthDate(e.target.value)}
        className="border border-slate-300 rounded px-3 py-2"
      />

      <select
        value={gender}
        onChange={e => setGender(e.target.value)}
        className="border border-slate-300 rounded px-3 py-2"
      >
        <option value="">Стать</option>
        <option value="MALE">Чоловіча</option>
        <option value="FEMALE">Жіноча</option>
      </select>

      <select
        value={countryId}
        onChange={e => setCountryId(e.target.value)}
        className="border border-slate-300 rounded px-3 py-2"
      >
        <option value="">Оберіть країну</option>
        {countries.map(c => (
          <option key={c.id} value={c.id}>{c.name}</option>
        ))}
      </select>

      <select
        value={cityId}
        onChange={e => setCityId(e.target.value)}
        className="border border-slate-300 rounded px-3 py-2"
      >
        <option value="">Оберіть місто</option>
        {cities.map(c => (
          <option key={c.id} value={c.id}>{c.name}</option>
        ))}
      </select>

      <textarea
        placeholder="Наприклад, хто ви і чим займаєтесь"
        value={about}
        onChange={e => setAbout(e.target.value)}
        maxLength={500}
        className="border border-slate-300 rounded px-3 py-2"
      />

      {error && <p className="text-red-600 text-sm">{error}</p>}

      <button
        type="submit"
        disabled={loading}
        className="bg-blue-600 text-white rounded py-2 font-medium hover:bg-blue-700 disabled:opacity-50">
        {loading ? 'Реєстрація...' : 'Зареєструватися'}
      </button>

      <p className="text-center">Вже маєте акаунт?</p>
      <Link to="/login" className="text-blue-600 hover:underline text-center">Увійти</Link>

    </form>
  )
}


export default RegisterPage